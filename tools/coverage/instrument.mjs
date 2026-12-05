import {readdirSync,readFileSync} from "node:fs";
import {join,relative,resolve,sep} from "node:path";
import {createInstrumenter} from "istanbul-lib-instrument";

function walk(dir) {
  return readdirSync(dir,{withFileTypes:true}).flatMap(e =>
    e.isDirectory() ? walk(join(dir,e.name)) : [join(dir,e.name)]);
}
export const files = walk(resolve("src")).filter(p => p.endsWith(".ts") && !/\.(?:test|d)\.ts$/.test(p));
export function instrument(code,path) {
  const ins=createInstrumenter({esModules:true,parserPlugins:["typescript"],compact:false,
    coverageGlobalScope:"globalThis",coverageGlobalScopeFunc:false});
  const name=relative(process.cwd(),path).split(sep).join("/");
  const source=ins.instrumentSync(code,name);
  return {source,zero:ins.lastFileCoverage()};
}
export function instrumentAuthored() {
  const owned=new Set(files);
  return {name:"instrument-authored-tidebound",enforce:"pre",transform(code,id) {
    const f=resolve(id.split("?")[0]); if (owned.has(f)) return instrument(code,f).source;
  }};
}
export const zero = () => files.map(p=>instrument(readFileSync(p,"utf8"),p).zero)
  .filter(row=>Object.keys(row.statementMap).length || Object.keys(row.branchMap).length);
