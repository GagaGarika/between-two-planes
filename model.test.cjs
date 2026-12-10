const test=require("node:test");
const assert=require("node:assert/strict");
const {run}=require("./model.js");
test("same seed yields identical trajectories",()=>assert.deepEqual(run(),run()));
test("walkers remain accounted for within both boundaries",()=>{
 const frames=run({n:1500,steps:360,width:8});
 assert.equal(frames[0].dist[8],1500);
 for(const frame of frames){
  assert.equal(frame.dist.reduce((a,b)=>a+b,0),1500);
  assert.ok(frame.bandRms<=8);
 }
});
test("bounded and unbounded profiles separate while a wider band spreads more",()=>{
 const a=run({steps:360,width:4}).at(-1);
 const b=run({steps:360,width:12}).at(-1);
 assert.ok(a.bandRms<b.bandRms);
 assert.ok(b.bandRms<b.freeRms);
 assert.ok(Math.abs(b.freeRms-Math.sqrt(360))<1.5);
 assert.equal(a.freeRms,b.freeRms);
});

