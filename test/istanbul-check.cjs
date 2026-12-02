// Uses system TypeScript (or local copy) to test the pure parser without a network call.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const src = fs.readFileSync(path.join(__dirname, '../src/services/valhallaParser.ts'), 'utf8');
const code = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText;
const mod = { exports: {} };
new Function('module', 'exports', code)(mod, mod.exports);
const { parseValhallaRoutes, isIstanbulCoordinate } = mod.exports;
assert(isIstanbulCoordinate([41.17, 29.61])); // Şile
assert(isIstanbulCoordinate([40.99, 29.03])); // Kadıköy
assert(isIstanbulCoordinate([41.07, 28.25])); // Silivri
assert(!isIstanbulCoordinate([39, 25]));
const first = { geometry: { coordinates: [[29.023,40.99],[29.025,40.992],[29.03,40.995]] }, distance: 850, duration: 720, legs: [{steps:[{name:'Yaya sokağı', distance:850}]}] };
const second = { geometry: { coordinates: [[29.023,40.99],[29.026,40.993],[29.03,40.995]] }, distance: 920, duration: 780, legs: [{steps:[]}] };
const routes = parseValhallaRoutes({ routes: [first,second] }, [40.99,29.023], [40.995,29.03]);
assert.equal(routes.length, 2);
assert.equal(routes[0].distanceMeters, 850);
assert.deepEqual(routes[0].coordinates[0], [40.99,29.023]);
assert.equal(routes[0].segments[0].name, 'Yaya sokağı');
assert.deepEqual(parseValhallaRoutes({ routes: [{geometry:{coordinates: [[29,41]]}, distance:200, duration:300}] },[41,29],[42,30]), []);
assert.deepEqual(parseValhallaRoutes({routes:[]},[41,29],[41,29]),[]);
console.log('İstanbul koordinat, rota geometrisi, alternatif ve geçersiz veri testleri başarılı.');
