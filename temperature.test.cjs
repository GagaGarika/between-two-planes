const {test}=require("node:test");
const assert=require("node:assert/strict");
const {cases,width,stress,traceWidth,born}=require("./temperature.js");
test("wake starts when the defect moves and warmth changes rate, not its cap",()=>{
 for(const r of cases)assert.equal(traceWidth(r.d,born),0);
 const vals=cases.map(r=>traceWidth(r.d,.54));
 assert.ok(vals[0]<vals[1] && vals[1]<vals[2]);
 for(const r of cases)assert.equal(width(r.d,100),1);
});
test("stress starts at zero and the warm assumed viscosity reduces stress at matched strain",()=>{
 for(const r of cases)assert.equal(stress(r.eta,0),0);
 for(const t of [.01,.1,.5,1]){
  const values=cases.map(r=>stress(r.eta,t));
  assert.ok(values[0]>values[1] && values[1]>values[2]);
 }
});
