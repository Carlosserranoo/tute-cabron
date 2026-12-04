import {deck,legal,play,resolve,losers,points,strength,winner} from './engine.mjs';
export function chooseBot({n,hand,trick,trump,scores,bazas,history,marks,limit,counts,seat},difficulty,random=Math.random){
 const options=legal(hand,trick,trump);
 if(options.length===1)return options[0];
 if(difficulty==='easy')return options[Math.floor(random()*options.length)];
 const key=c=>c.s+':'+c.r;
 const seen=new Set([...hand,...trick.map(x=>x.c),...history.flatMap(t=>t.map(x=>x.c))].map(key));
 const unknown=deck(n).filter(c=>!seen.has(key(c)));
 const voids=Array.from({length:n},()=>new Set());
 for(const t of [...history,trick])if(t.length)for(const x of t.slice(1))if(x.c.s!==t[0].c.s)voids[x.i].add(t[0].c.s);
 const mix=a=>{a=[...a];for(let j=a.length-1;j>0;j--){const k=Math.floor(random()*(j+1));[a[j],a[k]]=[a[k],a[j]];}return a;};
 function sample(){
  for(let tries=0;tries<30;tries++){
   const h=Array.from({length:n},()=>[]);h[seat]=[...hand];
   const pool=mix(unknown).sort((a,b)=>voids.filter(v=>v.has(b.s)).length-voids.filter(v=>v.has(a.s)).length);
   let ok=true;for(const c of pool){const ids=mix(Array.from({length:n},(_,i)=>i).filter(i=>i!==seat&&h[i].length<counts[i]&&!voids[i].has(c.s)));if(!ids.length){ok=false;break;}h[ids[0]].push(c);}
   if(ok&&h.every((a,i)=>a.length===counts[i]))return h;
  }
  const h=Array.from({length:n},()=>[]);h[seat]=[...hand];let pool=mix(unknown);for(let i=0;i<n;i++)if(i!==seat)h[i]=pool.splice(0,counts[i]);return h;
 }
 function policy(g,i){
  const a=legal(g.hands[i],g.trick,g.trump);
  if(a.length===1||random()<.18)return a[Math.floor(random()*a.length)];
  const low=Math.min(...g.scores),high=Math.max(...g.scores),remaining=g.hands[i].length;
  const need=g.bazas[i]===0;
  let best=-Infinity,chosen=a[0];
  for(const c of a){
   const t=[...g.trick,{i,c}],win=winner(t,g.trump).i===i;
   const pot=t.reduce((v,x)=>v+points(x.c),0)+(remaining===1?10:0);
   const risk=need?(remaining<=3?16:9):g.scores[i]+pot>100?-18:g.scores[i]>=high&&g.scores[i]+pot<101?5:g.scores[i]<=low?-5:-1;
   let value=(win?risk:0)+(win?-points(c)*.14:points(c)*.18)+(need&&win?strength(c)*.25:-strength(c)*.08)+random()*1.7;
   if(value>best){best=value;chosen=c;}
  }return chosen;
 }
 const trials=difficulty==='hard'?48:12, totals=options.map(()=>0);
 for(let t=0;t<trials;t++){
  const h=sample();
  for(let k=0;k<options.length;k++){
   const g={n,hands:h.map(a=>[...a]),turn:seat,trick:trick.map(x=>({...x})),trump,scores:[...scores],bazas:[...bazas],done:false};
   play(g,seat,options[k]);
   while(!g.done){if(g.trick.length===n)resolve(g);else{const i=g.turn;play(g,i,policy(g,i));}}
   const l=losers(g.scores,g.bazas);
   totals[k]+=(l.includes(seat)?-1-(marks[seat]+1>=limit?1.5:0):1)+l.filter(i=>i!==seat).reduce((v,i)=>v+.08+(marks[i]+1>=limit?.25:0),0);
  }
 }
 let best=0;for(let i=1;i<options.length;i++)if(totals[i]>totals[best])best=i;
 return options[best];
}
