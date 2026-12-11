"use strict";
(() => {
 const body=document.getElementById("quasi-tiles");
 const ns="http://www.w3.org/2000/svg";
 const normals=Array.from({length:5},(_,i)=>[Math.cos(2*Math.PI*i/5),Math.sin(2*Math.PI*i/5)]);
 const gamma=[.11,.27,-.32,.08,-.14];
 const drawn=document.createDocumentFragment(),fills=["#25334c","#2b3c58","#34476a","#3c5681","#304262"];
 const project=k=>k.reduce(([x,y],v,j)=>[x+v*normals[j][0],y+v*normals[j][1]],[0,0]);
 const size=19,limit=28;
 for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){
  const [ax,ay]=normals[a],[bx,by]=normals[b],d=ax*by-ay*bx;
  for(let i=-limit;i<=limit;i++)for(let j=-limit;j<=limit;j++){
   const h=i-gamma[a],k=j-gamma[b],x=(h*by-ay*k)/d,y=(ax*k-h*bx)/d;
   const cell=normals.map(([nx,ny],l)=>Math.ceil(nx*x+ny*y+gamma[l]));
   cell[a]=i;cell[b]=j;
   const [u,v]=project(cell),px=500+size*u,py=145-size*v;
   if(px < -2*size||px > 1000+2*size||py < -2*size||py > 290+2*size)continue;
   const q=[[0,0],[ax,ay],[ax+bx,ay+by],[bx,by]];
   const poly=document.createElementNS(ns,"polygon");
   poly.setAttribute("points",q.map(([dx,dy])=>(px+dx*size).toFixed(2)+","+(py-dy*size).toFixed(2)).join(" "));
   poly.setAttribute("fill",fills[(a+b+(Math.abs(a-b)===1||Math.abs(a-b)===4?0:2))%5]);
   drawn.append(poly);
  }
 }
 body.append(drawn);
})();
