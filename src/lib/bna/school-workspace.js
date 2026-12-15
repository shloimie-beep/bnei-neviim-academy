'use strict';

const SCHOOL_KEY = 'toras_emes';
const SCHOOL_SLUG = 'toras-emes';
const SCHOOL_LAUNCH_PATH = '/operations/school/toras-emes';
const ACADEMY_STAFF_URL = 'https://learning.bneineviimacademy.org/school/toras-emes';

function isTorasWorkspace(value) {
  return typeof value === 'string' && [SCHOOL_KEY, SCHOOL_SLUG].includes(value.trim().toLowerCase());
}

function requestsSchoolWorkspace(req) {
  return [req.query, req.body].some(input => input && [input.workspace_key, input.workspace, input.project_key, input.project].some(isTorasWorkspace));
}

function protectSchoolData(req, res, next) {
  const selection = req.method === 'POST' && req.path === '/session/workspace';
  if (selection || !requestsSchoolWorkspace(req) && !/^\/workspaces\/toras[-_]emes\/?$/i.test(req.path)) return next();
  return res.status(403).set('Cache-Control', 'private, no-store').json({
    error: 'Open the school workspace to access school records.',
    launch_path: SCHOOL_LAUNCH_PATH,
  });
}

// Registration is idempotent and never grants a membership or revives a retired school.
// A pre-existing record with the same school identity must be reconciled in place.
const registerSchoolSQL = `
  INSERT INTO bna_projects (project_key, slug, name, short_name, workspace_type, visibility)
  SELECT 'toras_emes', 'toras-emes', 'Toras Emes', 'Toras Emes', 'school', 'private'
  WHERE NOT EXISTS (
    SELECT 1 FROM bna_projects
    WHERE lower(project_key) IN ('toras_emes', 'toras-emes')
       OR lower(slug) IN ('toras-emes', 'toras_emes')
       OR lower(name) = 'toras emes'
  )
  ON CONFLICT DO NOTHING;
`;

// Only active, unambiguous canonical identities qualify. Do not accept a project hint,
// display name, default workspace, or another provider's session as evidence of access.
async function getSchoolRegistration(db, identity) {
  const platformOwner = identity?.scope?.type === 'all' && identity?.role === 'super_admin';
  const schoolRoles = ['project_owner', 'project_manager', 'owner', 'admin', 'workspace_owner', 'workspace_admin', 'teacher', 'rabbi'];
  const schoolActor = identity?.scope?.type === 'project' && isTorasWorkspace(identity.scope.projectKey) && schoolRoles.includes(identity.role);
  if ((!platformOwner && !schoolActor) || !identity.username) return null;
  const { rows } = await db.query(`
    WITH matched_projects AS (
      SELECT id, project_key, slug, status, workspace_type FROM bna_projects
      WHERE lower(project_key) IN ('toras_emes', 'toras-emes')
         OR lower(slug) IN ('toras-emes', 'toras_emes')
         OR lower(name) = 'toras emes'
    ), matched_people AS (
      SELECT DISTINCT person.id FROM bna_logins login
      JOIN bna_people person ON person.id = login.person_id
      WHERE (lower(login.username) = lower($1) OR lower(login.login_email) = lower($1))
        AND login.status = 'active' AND person.status = 'active'
    )
    SELECT school.id, school.project_key, member.metadata ->> 'expires_at' AS expires_at
    FROM matched_projects school
    JOIN bna_workspace_memberships member ON member.active = TRUE
    JOIN bna_projects member_project ON member_project.id = member.workspace_id AND member_project.status = 'active'
    JOIN matched_people actor ON actor.id = member.person_id
    WHERE (SELECT COUNT(*) FROM matched_projects) = 1
      AND (SELECT COUNT(*) FROM matched_people) = 1
      AND school.status = 'active' AND school.workspace_type = 'school'
      AND (school.project_key IN ('toras_emes', 'toras-emes') OR school.slug = 'toras-emes')
      AND (
        (member.workspace_id = school.id
          AND member.role IN ('owner', 'admin', 'workspace_owner', 'workspace_admin', 'teacher', 'rabbi'))
        OR ($2::boolean AND member_project.project_key = 'super_admin'
          AND member.role IN ('owner', 'super_admin', 'platform_super_admin') AND member.access_level = 'owner')
      )
  `, [identity.username, platformOwner]);
  const school = rows.find(row => row.expires_at == null || Date.parse(row.expires_at) > Date.now());
  return school ? { id: school.id, project_key: school.project_key } : null;
}

async function schoolLaunch(req, res, db) {
  res.set('Cache-Control', 'private, no-store');
  res.set('Referrer-Policy', 'no-referrer');
  const unavailable = (status, message) => {
    if (!req.accepts('html')) return res.status(status).json({ error: message });
    // The messages are fixed operator-safe strings. No request or database text enters the HTML.
    return res.status(status).type('html').send('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>School workspace unavailable</title><main><h1>School workspace unavailable</h1><p>' + message + '</p><a href="/operations">Return to Operations</a></main></html>');
  };
  if (req.params.schoolKey !== SCHOOL_SLUG) return unavailable(404, 'This school workspace is unavailable.');
  try {
    if (!await getSchoolRegistration(db, req.opsIdentity)) return unavailable(403, 'Your current account cannot open this school workspace.');
    return res.redirect(303, ACADEMY_STAFF_URL);
  } catch {
    return unavailable(503, 'School access could not be checked. Please try again.');
  }
}

module.exports = { SCHOOL_KEY, SCHOOL_SLUG, SCHOOL_LAUNCH_PATH, registerSchoolSQL, isTorasWorkspace, requestsSchoolWorkspace, protectSchoolData, getSchoolRegistration, schoolLaunch };
