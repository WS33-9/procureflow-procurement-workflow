const fs = require('node:fs');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const html = fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
new vm.Script(script);
function extract(name,next,bindings={}) {
 const start=script.indexOf('function '+name+'(');
 const end=script.indexOf('function '+next+'(',start+1);
 assert(start>=0 && end>start);
 return vm.runInNewContext(script.slice(start,end)+';'+name,bindings);
}
const transition=extract('transitionError','historyMarkup');
const r=(status,done=true)=>({status,requirements:[{done}]});
assert.equal(transition(r('Submitted'),'Assigned','Demo Officer A'),'');
assert.ok(transition(r('Submitted'),'In Progress','Demo Officer A'));
assert.ok(transition(r('Submitted'),'Assigned',''));
assert.ok(transition(r('Submitted'),'Submitted','Demo Officer A'));
assert.ok(transition(r('In Progress',false),'Completed','Demo Officer A'));
assert.equal(transition(r('In Progress'),'Completed','Demo Officer A'),'');
assert.ok(transition(r('Completed'),'In Progress','Demo Officer A'));
assert.equal(transition(r('Assigned'),'Cancelled','Demo Officer A'),'');
const rules={threshold:25000,security:true,software:['Software specifications','Licensing requirements'],services:['Statement of work','Acceptance criteria'],goods:['Equipment specifications']};
const requirements=extract('requirements','ruleSettings',{rules});
assert.equal(requirements('software',1000,false).length,4);
assert.ok(requirements('services',25000,false).includes('Additional review evidence'));
assert.ok(!requirements('goods',24999,false).includes('Additional review evidence'));
assert.ok(requirements('goods',1000,true).includes('Security assessment'));
const result={};
let doc='';
const review=extract('reviewDocument','documentPanel',{document:{getElementById:id=>id==='docText'?{value:doc}:result},esc:String});
for(const [input,expected] of [['CAD $48,000; 6 months','matches request value'],['CAD $45,000','Value discrepancy'],['$40,000 plus $8,000','Multiple currency amounts'],['Six months','No value found']]){
 doc=input;review({estimated_value:48000});assert.ok(result.innerHTML.includes(expected));
}
console.log('16 targeted regression assertions passed; browser and database integration tests still required.');
