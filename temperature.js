"use strict";
(() => {
  const cases=[
    {label:"Cold", d:.105, eta:.68, color:"#a8bbeb", dash:"7 5"},
    {label:"Medium", d:.32, eta:.38, color:"#83a8ff", dash:"3 4"},
    {label:"Warm", d:.78, eta:.19, color:"#507dff", dash:""}
  ];
  // Normalized units: G = 1 and strain rate = 1. Independent illustrative models.
  const born=.10;
  const width=(d,age)=>Math.min(1,Math.sqrt(Math.max(0,2*d*age)));
  const stress=(eta,strain)=>eta*(-Math.expm1(-strain/eta));
  const traceWidth=(d,strain)=>width(d,strain-born);
  if(typeof module!=="undefined"&&module.exports)module.exports={cases,born,width,stress,traceWidth};
  if(typeof document==="undefined")return;
  const $=id=>document.getElementById(id);
  const xStart=34,y=65,half=26;
  const limLabel=(n,yy)=>'<text x="226" y="'+yy+'" fill="#d3deff" font-size="9">Plane '+n+'</text>';
  const escapeDash=r=>r.dash?' stroke-dasharray="'+r.dash+'"':'';
  const traces=cases.map((r,i)=>{
    const card=document.createElement("article");
    card.className="temp-card";
    card.innerHTML='<h3 style="color:'+r.color+'">'+r.label+'</h3><svg viewBox="0 0 290 130" role="img" aria-label="'+r.label+' schematic: two sliding halves and a widening wake"><defs><clipPath id="tc'+i+'"><rect width="290" height="130"/></clipPath></defs><rect width="290" height="130" fill="#141a26"/><g clip-path="url(#tc'+i+')"><g class="slab upper"></g><g class="slab lower"></g><polygon class="wake" fill="'+r.color+'" fill-opacity=".72"/><path d="M0 39H290 M0 91H290" stroke="#bccbf2" stroke-opacity=".7" stroke-dasharray="4 4"/><path d="M18 15h36l-6-4m6 4-6 4M54 115H18l6-4m-6 4 6 4" stroke="#d3deff" fill="none" stroke-width="1.5"/><circle class="tip" cy="65" r="4.3" fill="#111214" stroke="white" stroke-width="1.8"/>'+limLabel(1,34)+limLabel(2,104)+'</g></svg><p><output></output></p>';
    $("temp-cards").append(card);
    // Geometry from the existing illustrative Penrose tiling, on a shared scale.
    for(const [side,sign] of [["upper",-1],["lower",1]]){
      const target=card.querySelector("."+side);
      for(const src of $("quasi-tiles").children){
        const pts=src.getAttribute("points").split(" ").map(p=>p.split(",").map(Number));
        const cx=pts.reduce((a,[x])=>a+x,0)/4,cy=pts.reduce((a,[,y])=>a+y,0)/4;
        if(cx<142||cx>858||(cy-145)*sign<0)continue;
        const el=document.createElementNS("http://www.w3.org/2000/svg","polygon");
        el.setAttribute("points",pts.map(([xx,yy])=>[(xx-500)*.46+145,(yy-145)*.46+65].join(",")).join(" "));
        el.setAttribute("fill",src.getAttribute("fill"));
        el.setAttribute("stroke","#131b2b");
        target.append(el);
      }
    }
    return {card,r,upper:card.querySelector(".upper"),lower:card.querySelector(".lower"),wake:card.querySelector(".wake"),tip:card.querySelector(".tip"),out:card.querySelector("output")};
  });
  const charts=[[ $("temp-width"),1,(r,t)=>traceWidth(r.d,t),"Relative width"],[$("temp-stress"),.6,(r,t)=>stress(r.eta,t),"Normalized stress"]];
  const chartX=t=>44+299*t,chartY=(v,max)=>155-120*v/max;
  charts.forEach(([svg,max,fn,label])=>{
    let html='<path d="M44 32V155H344 M44 95H344 M44 35H344" fill="none" stroke="#46516a"/>';
    html+='<text x="44" y="17">'+label+'</text><text x="46" y="181">0</text><text x="293" y="181">1.0 strain</text><text x="34" y="40" text-anchor="end">'+max.toFixed(1)+'</text>';
    html+=cases.map((r,i)=>{
      const points=Array.from({length:101},(_,j)=>chartX(j/100)+","+chartY(fn(r,j/100),max)).join(" ");
      return '<polyline points="'+points+'" fill="none" stroke="'+r.color+'" stroke-width="2.6"'+escapeDash(r)+'/>'+
      '<circle class="chart-point" r="3.5" fill="'+r.color+'"/>'+
      '<text x="'+(111+i*70)+'" y="181" style="fill:'+r.color+'">'+r.label+'</text>';
    }).join("");
    svg.innerHTML='<g fill="#c6cedd" font-size="11">'+html+'<line class="cursor" y1="31" y2="155" stroke="#fff" opacity=".34"/></g>';
  });
  const rail=$("temp-time"),button=$("temp-play");
  let frame=null,start=0;
  function draw(){
    const t=+rail.value/100, tip=xStart+220*Math.max(0,t-born)/(1-born);
    $("temp-strain").value=t.toFixed(2)+" (normalized)";
    for(const {r,upper,lower,wake,tip:dot,out} of traces){
      upper.setAttribute("transform","translate("+(16*t)+" 0)");
      lower.setAttribute("transform","translate("+(-16*t)+" 0)");
      dot.setAttribute("cx",tip);
      const points=Array.from({length:41},(_,i)=>{
        const fraction=i/40, w=half*width(r.d,(t-born)*(1-fraction));
        return [xStart+(tip-xStart)*fraction,w];
      });
      wake.setAttribute("points",points.map(([x,w])=>x+","+(y-w)).concat(points.reverse().map(([x,w])=>x+","+(y+w))).join(" "));
      out.value="Width "+traceWidth(r.d,t).toFixed(2)+" / 1.00  ·  Stress "+stress(r.eta,t).toFixed(2);
    }
    charts.forEach(([svg,max,fn])=>{
      const x=chartX(t),cursor=svg.querySelector(".cursor");
      cursor.setAttribute("x1",x); cursor.setAttribute("x2",x);
      svg.querySelectorAll(".chart-point").forEach((el,i)=>{el.setAttribute("cx",x);el.setAttribute("cy",chartY(fn(cases[i],t),max));});
    });
  }
  function stop(label="Play comparison"){if(frame!==null)cancelAnimationFrame(frame);frame=null;button.textContent=label;}
  function tick(now){
    const t=Math.min(100,Math.floor((now-start)/85));rail.value=t;draw();
    if(t===100)stop("Replay comparison");else frame=requestAnimationFrame(tick);
  }
  rail.addEventListener("input",()=>{stop();draw();});
  button.addEventListener("click",()=>{
    if(frame!==null){stop();return;}
    if(+rail.value===100){rail.value=0;draw();}
    start=performance.now()-85*Number(rail.value);
    button.textContent="Pause";frame=requestAnimationFrame(tick);
  });
  draw();
})();
