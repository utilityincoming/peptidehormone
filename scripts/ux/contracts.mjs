// Check declared component APIs separately from browser journeys. Native markup
// and CSS can implement a state without exposing a component API for it.
import ts from "typescript";
import {readdirSync,readFileSync,mkdirSync,writeFileSync} from "node:fs";
import {join} from "node:path";
const states = ["default","hover","focus-visible","disabled","empty"];
const rows=[];
function visit(dir){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const file=join(dir,entry.name);
    if(entry.isDirectory()) {visit(file);continue;}
    if(!file.endsWith(".tsx")) continue;
    const source=ts.createSourceFile(file,readFileSync(file,"utf8"),ts.ScriptTarget.Latest,true,ts.ScriptKind.TSX);
    function inspect(fn){
      if(!ts.isFunctionDeclaration(fn) && !ts.isArrowFunction(fn) && !ts.isFunctionExpression(fn)) return;
      const name=fn.name?.getText(source) || (ts.isVariableDeclaration(fn.parent) ? fn.parent.name.getText(source) : "");
      if(!/^[A-Z]/.test(name)) return;
      const body=fn.body?.getText(source) || "";
      if(!/<(?:button|input|select|textarea|summary|dialog|GlossaryDisclosure)\b|\bon(?:Click|Change|KeyDown|Submit|PointerEnter|Focus)=/.test(body)) return;
      const fetches=/\bfetch\s*\(/.test(body);
      const required=fetches ? [...states,"loading","error"] : states;
      // Accept a typed union or an exported per-component contract. Searching only
      // the parameter type also avoids counting incidental text elsewhere in JSX.
      const parameter=fn.parameters[0]?.type;
      const api=[parameter?.getText(source)||""];
      if(parameter && ts.isTypeReferenceNode(parameter)){
        const declaration=source.statements.find(node=>node.name?.getText(source)===parameter.typeName.getText(source));
        if(declaration) api.push(declaration.getText(source));
      }
      const contract=source.statements.flatMap(node=>ts.isVariableStatement(node) ? [...node.declarationList.declarations] : [])
        .find(d=>d.name.getText(source)===name+"States");
      if(contract) api.push(contract.initializer?.getText(source)||"");
      const missing=required.filter(state=>!api.some(part=>new RegExp('["\']'+state+'["\']').test(part)));
      rows.push({file,name,required,missing});
    }
    function walk(node){inspect(node);ts.forEachChild(node,walk);}
    walk(source);
  }
}
visit("src/components");
const dir=process.env.AUDIT_OUT || "test-results/ux";
mkdirSync(dir,{recursive:true});
writeFileSync(join(dir,"contracts.json"),JSON.stringify(rows,null,2));
console.log(rows.length+" interactive component APIs inspected");
if(!rows.length || rows.some(row=>row.missing.length)) process.exitCode=1;
