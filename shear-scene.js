"use strict";
(() => {
 const $=id=>document.getElementById(id);
 const W=1000,M=145, DURATION=8500;
 const tiles=[...$("quasi-tiles").children].map(el=>{
  const vertices=el.getAttribute("points").split(" ").map(p=>p.split(",").map(Number));
  return {el,vertices,fill:el.getAttribute("fill"),x:vertices.reduce((v,p)=>v+p[0],0)/4,y:vertices.reduce((v,p)=>v+p[1],0)/4};
 });
 const steps=[
  ["01  Apply shear","Opposite loads act on the two sides. The marked defect is already present."],
  ["02  A defect leaves a wake","The marked dislocation glides. Local rearrangements remain behind it: the phason wall."],
  ["03  The wake widens","In the higher-temperature scenario, rearrangements spread across the wake. The two ordered regions glide past each other along the broader layer."]
 ];
 const rail=$("shear-time"),play=$("shear-play");
 const smooth=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u);};
 let frame=null,start=0,lastStage=-1,lastTime=-1;
 function draw(t){
  if(t===lastTime)return;lastTime=t;
  const phase=t<.18?0:t<.60?1:2,drive=smooth(0,.35,t),core=160+635*smooth(.17,.79,t);
  const reach=smooth(.14,.28,t),wide=smooth(.56,.98,t);
  const height=x=>reach*(4+32*wide*(.30+.70*smooth(0,310,core-x)))*smooth(0,30,core-x);
  const points=[];for(let x=0;x<=W;x+=10)points.push(x);
  const band=points.map(x=>[x,M-height(x)]).concat([...points].reverse().map(x=>[x,M+height(x)]));
  $("shear-wake").setAttribute("points",band.map(p=>p.join(",")).join(" "));
  $("shear-wake").setAttribute("opacity",String(reach*.56));
  $("shear-core").setAttribute("transform","translate("+core+" "+M+")");
  $("shear-load").setAttribute("opacity",String(.6+.4*drive));
  $("shear-guides").setAttribute("opacity",String(.65*wide));
  for(const a of tiles){
   const h=height(a.x),inWake=h>0&&Math.abs(a.y-M)<h+4;
   a.el.setAttribute("fill",inWake?"#4469ac":a.fill);
   a.el.setAttribute("points",a.vertices.map(([x,y])=>{
    const f=Math.tanh((M-y)/27),spread=height(x);
    const local=spread>0?Math.exp(-((y-M)**2)/Math.max(10,spread**2))*(spread/36):0;
    const dx=f*(14*drive+21*wide)+local*4*Math.sin(x*.31+y*.20+wide*3);
    const dy=local*5*Math.sin(x*.22-y*.26-wide*4);
    return (x+dx).toFixed(2)+","+(y+dy).toFixed(2);
   }).join(" "));
  }
  $("shear-progress").textContent=Math.round(t*100)+"%";
  if(phase!==lastStage){
   $("shear-stage").textContent=steps[phase][0];
   $("shear-explain").textContent=steps[phase][1];
   lastStage=phase;
  }
 }
 function pause(){
  if(frame!==null)cancelAnimationFrame(frame);
  frame=null;play.textContent="Play sequence";
 }
 function tick(now){
  const t=Math.min(1,(now-start)/DURATION);
  rail.value=Math.round(t*100);draw(+rail.value/100);
  if(t<1)frame=requestAnimationFrame(tick);
  else {pause();play.textContent="Replay sequence";}
 }
 play.addEventListener("click",()=>{
  if(frame!==null){pause();return;}
  if(+rail.value===100){rail.value=0;draw(0);}
  start=performance.now()-(+rail.value/100)*DURATION;
  play.textContent="Pause";frame=requestAnimationFrame(tick);
 });
 rail.addEventListener("input",()=>{pause();draw(+rail.value/100);});
 draw(0);
})();
