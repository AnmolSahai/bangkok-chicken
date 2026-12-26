// Execute each set of checks against a fresh copy of the browser's simulation.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const core = ['core', 'moves', 'gadgets', 'encounters'].map(n => read(`../src/${n}.js`)).join('\n');
for (const suite of ['controls.js', 'courses.js', 'moves.js', 'contact.js', 'gadgets.js', 'flow.js', 'levels.js']) {
  Function('require', core + '\n' + read(suite))(require);
}
// The camera needs a stand-in for the renderer's depth lookup.
const view = ['camera', 'motion'].map(n => read(`../src/${n}.js`)).join('\n');
Function('require', core + '\nconst routeZ=()=>0,smooth7=x=>(x=clamp(x,0,1),x*x*(3-2*x));let reduced=false;\n' + view + '\n' + read('camera.js'))(require);
require('./flat.js');
const api = Function(core + '\n' + read('duel.js') +
  '\nreturn {level, advance, press, release, crown, STEP}')();
const assert = require('node:assert/strict');
const routes = read('routes.jsonl').trim().split('\n').map(JSON.parse);
assert.equal(routes.length, 5);
const noop = () => {};
for (const [i, route] of routes.entries()) {
  assert.equal(route.stage, i + 1);
  const state = api.level(i);
  let budget = 0, index = 0;
  for (let frame = 0; frame < 7800 && !state.boss && state.state !== 'clear'; frame++) {
    const input = route.presses[index];
    if (input && input[0] === frame) api.press(state, noop);
    if (input && input[1] === frame) {
      api.release(state);
      index++;
    }
    budget += 1 / 60;
    while (budget >= api.STEP) {
      api.advance(state, api.STEP, noop);
      budget -= api.STEP;
    }
  }
  if (state.boss) {
    api.release(state);
    api.crown(state, noop);
  }
  assert.equal(state.state, 'clear', 'Failed stage ' + route.stage);
  assert.equal(state.hearts, 3);
  assert.equal(state.found, 31); // Each of the five egg bits must be set.
  console.log('Stage ' + route.stage + ' cleared with all five eggs and three hearts');
}
