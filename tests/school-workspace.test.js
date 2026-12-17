'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const { getSchoolRegistration, isTorasWorkspace, protectSchoolData, registerSchoolSQL, schoolLaunch } = require('../src/lib/bna/school-workspace');
const owner = { username: 'operator', role: 'super_admin', scope: { type: 'all' } };
const teacher = { username: 'classroom', role: 'teacher', scope: { type: 'project', projectKey: 'toras_emes' } };
const provider = { username: 'operator', role: 'project_owner', scope: { type: 'project', projectKey: 'other_provider' } };

function response() {
  return {
    headers: {}, set(k, v) { this.headers[k] = v; return this; },
    status(code) { this.code = code; return this; }, type() { return this; },
    send(body) { this.body = body; return this; }, json(body) { this.body = body; return this; },
    redirect(code, url) { this.code = code; this.location = url; return this; },
  };
}

test('school identities, source-only CRM routes and other workspaces stay separate', () => {
  assert.equal(isTorasWorkspace('Toras-Emes'), true);
  assert.equal(isTorasWorkspace('unregistered'), false);
  const cases = [
    ['GET','/crm/contacts',{workspace:'toras-emes'}, {},403],
    ['GET','/workspaces/toras_emes',{}, {},403],
    ['POST','/crm/contacts',{}, {project_key:'toras_emes'},403],
    ['POST','/session/workspace',{}, {workspace_key:'toras_emes'},200],
    ['GET','/crm/contacts',{workspace:'other_provider'}, {},200],
  ];
  for (const [method, path, query, body, expected] of cases) {
    const res = response();
    protectSchoolData({ method, path, query, body }, res, () => { res.code = 200; });
    assert.equal(res.code, expected);
  }
});

test('launch verifies authorization each time and never transfers the source session or query', async () => {
  const db = { query: async () => ({ rows: [{id:7,project_key:'toras_emes'}] }) };
  const req = { params: {schoolKey:'toras-emes'}, opsIdentity:owner, accepts:() => false, query:{student:'private',next:'https://unrelated.invalid/'} };
  for (let attempt = 0; attempt < 2; attempt++) {
    const res = response();
    await schoolLaunch(req, res, db);
    assert.equal(res.code, 303);
    assert.equal(res.location, 'https://learning.bneineviimacademy.org/school/toras-emes');
    assert.equal(res.headers['Referrer-Policy'], 'no-referrer');
    assert.equal(res.headers['Cache-Control'], 'private, no-store');
  }
  const unavailableDb = {query:async () => { throw new Error('internal detail'); }};
  const cases = [
    [{...req,params:{schoolKey:'unknown-school'}},db,404],
    [{...req,opsIdentity:provider},unavailableDb,403],
    [{...req,opsIdentity:null},unavailableDb,403],
    [req,{query:async () => ({rows:[]})},403],
    [req,unavailableDb,503],
  ];
  for (const [request, source, expected] of cases) {
    const res = response();
    await schoolLaunch(request, res, source);
    assert.equal(res.code, expected);
    assert.equal(res.location, undefined);
    assert.equal(JSON.stringify(res.body).includes('internal detail'), false);
  }
});

test('PostgreSQL registration preserves identities and enforces current staff or platform membership', {skip:!process.env.BNA_SCHOOL_TEST_DATABASE_URL}, async () => {
  const { Client } = require('pg');
  const db = new Client({connectionString:process.env.BNA_SCHOOL_TEST_DATABASE_URL});
  await db.connect();
  try {
    // TEMP tables shadow the application schema for every query on this connection.
    await db.query(`
      CREATE TEMP TABLE bna_projects(id SERIAL PRIMARY KEY, project_key text UNIQUE, name text UNIQUE, short_name text, slug text UNIQUE, workspace_type text, visibility text, status text DEFAULT 'active');
      CREATE TEMP TABLE bna_people(id int PRIMARY KEY, status text);
      CREATE TEMP TABLE bna_logins(person_id int, username text, login_email text, status text);
      CREATE TEMP TABLE bna_workspace_memberships(workspace_id int,person_id int,role text,active boolean,access_level text,metadata jsonb DEFAULT '{}');
      INSERT INTO bna_projects(project_key,name,workspace_type) VALUES ('super_admin','Platform','super_admin'),('other_provider','Provider','service_provider');
      INSERT INTO bna_people VALUES (1,'active'),(2,'active'),(3,'active');
      INSERT INTO bna_logins VALUES (1,'operator',NULL,'active'),(2,'classroom',NULL,'active');
      INSERT INTO bna_workspace_memberships SELECT id,1,'owner',true,'owner' FROM bna_projects WHERE project_key='super_admin';
    `);
    await db.query(registerSchoolSQL);
    const originalId = (await getSchoolRegistration(db,owner)).id;
    await db.query(registerSchoolSQL);
    assert.equal((await getSchoolRegistration(db,owner)).id,originalId);
    assert.equal(await getSchoolRegistration(db,teacher),null);
    assert.equal(await getSchoolRegistration(db,provider),null);
    await db.query('INSERT INTO bna_workspace_memberships VALUES ($1,2,\'teacher\',true,\'member\')',[originalId]);
    assert.equal((await getSchoolRegistration(db,teacher)).id,originalId);
    await db.query("UPDATE bna_workspace_memberships SET metadata = '{\"expires_at\":\"2000-01-01T00:00:00Z\"}' WHERE person_id=2");
    assert.equal(await getSchoolRegistration(db,teacher),null);
    await db.query("UPDATE bna_workspace_memberships SET metadata = '{\"expires_at\":\"invalid\"}' WHERE person_id=2");
    assert.equal(await getSchoolRegistration(db,teacher),null);
    await db.query("UPDATE bna_workspace_memberships SET metadata='{}', active=false WHERE person_id=2");
    assert.equal(await getSchoolRegistration(db,teacher),null);
    await db.query("UPDATE bna_logins SET status='inactive' WHERE username='operator'");
    assert.equal(await getSchoolRegistration(db,owner),null);
    await db.query("UPDATE bna_logins SET status='active'; INSERT INTO bna_logins VALUES(3,'different','operator','active')");
    assert.equal(await getSchoolRegistration(db,owner),null);
    await db.query("DELETE FROM bna_logins WHERE person_id=3; UPDATE bna_projects SET status='paused' WHERE project_key='toras_emes'");
    await db.query(registerSchoolSQL);
    assert.equal(await getSchoolRegistration(db,owner),null);
    await db.query("UPDATE bna_projects SET status='active',project_key='existing_school_7' WHERE project_key='toras_emes'");
    await db.query(registerSchoolSQL);
    assert.equal((await getSchoolRegistration(db,owner)).id,originalId);
    await db.query("INSERT INTO bna_projects(project_key,name,workspace_type) VALUES('toras_emes','Ambiguous candidate','school')");
    assert.equal(await getSchoolRegistration(db,owner),null);
    assert.equal((await db.query('SELECT COUNT(*) FROM bna_workspace_memberships')).rows[0].count,'2');
  } finally { await db.end(); }
});
