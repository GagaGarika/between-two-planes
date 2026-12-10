(function(root){
"use strict";
function run({n=1600,steps=240,width=12,seed=4317}={}){
 if(![n,steps,width,seed].every(Number.isInteger)||n<1||steps<0||width<1||n>5000||steps>600||width>120)throw new RangeError("Invalid simulation parameters");
 let z=seed>>>0||1;
 function bit(){z^=z<<13;z^=z>>>17;z^=z<<5;return z&1;}
 const free=new Int16Array(n),band=new Int16Array(n);
 const out=[];
 function snapshot(){
  const dist=new Uint16Array(2*width+1);let a=0,b=0;
  for(let i=0;i<n;i++){dist[band[i]+width]++;a+=band[i]*band[i];b+=free[i]*free[i];}
  out.push({dist,bandRms:Math.sqrt(a/n),freeRms:Math.sqrt(b/n)});
 }
 snapshot();
 for(let t=1;t<=steps;t++){
  for(let i=0;i<n;i++){
   const k=bit()?1:-1;free[i]+=k;
   const next=band[i]+k;
   if(next >= -width && next <= width)band[i]=next; // reject outward jumps: reflecting, no flux
  }
  snapshot();
 }
 return out;
}
if(typeof module==="object"&&module.exports)module.exports={run};
else root.ShearModel={run};
})(typeof globalThis==="object"?globalThis:this);
