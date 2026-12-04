export const suits=['Oros','Copas','Espadas','Bastos'];
export const ranks=[2,4,5,6,7,10,11,12,3,1];
export const points=c=>({1:11,3:10,12:4,11:3,10:2}[c.r]||0);
export const strength=c=>ranks.indexOf(c.r);
export function deck(n){return suits.flatMap(s=>ranks.filter(r=>n!==3||r!==2).map(r=>({s,r})));}
export function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
export function beats(a,b,lead,trump){if(a.s===b.s)return strength(a)>strength(b);return a.s===trump|| (b.s!==trump&&a.s===lead);}
export function winner(t,trump){return t.reduce((b,a)=>beats(a.c,b.c,t[0].c.s,trump)?a:b);}
export function legal(hand,t,trump){if(!t.length)return hand;let lead=t[0].c.s,w=winner(t,trump).c,follow=hand.filter(c=>c.s===lead);if(follow.length){let higher=follow.filter(c=>beats(c,w,lead,trump));return higher.length?higher:follow;}let tr=hand.filter(c=>c.s===trump);if(tr.length){if(w.s!==trump)return tr;let higher=tr.filter(c=>strength(c)>strength(w));if(higher.length)return higher;return hand;}return hand;}
export function losers(scores,bazas){let ids=scores.map((_,i)=>i),none=ids.filter(i=>!bazas[i]);if(none.length)return none;let over=ids.filter(i=>scores[i]>100);if(over.length)return over;let min=Math.min(...scores),max=Math.max(...scores);return ids.filter(i=>(scores[i]>min&&scores[i]<max)||scores.filter(s=>s===scores[i]).length>1);}
export function newHand(n,first=0){let d=shuffle(deck(n)),hands=Array.from({length:n},()=>[]);d.forEach((c,i)=>hands[i%n].push(c));return {n,hands,turn:first,trick:[],trump:null,scores:Array(n).fill(0),bazas:Array(n).fill(0),done:false};}
export function play(g,i,c){if(g.done||g.turn!==i||g.trick.length===g.n||!g.hands[i].includes(c)||!legal(g.hands[i],g.trick,g.trump).includes(c))throw Error('Jugada inválida');g.hands[i].splice(g.hands[i].indexOf(c),1);g.trick.push({i,c});g.turn=(i+1)%g.n;}
export function resolve(g){if(g.trick.length!==g.n)throw Error('Baza incompleta');let w=winner(g.trick,g.trump).i,pts=g.trick.reduce((s,x)=>s+points(x.c),0),cantes=[];for(let s of suits){if([11,12].every(r=>g.trick.some(x=>x.c.s===s&&x.c.r===r))){let p=g.trump?20:40;if(!g.trump)g.trump=s;pts+=p;cantes.push(p+' de '+s);}}g.done=g.hands.every(h=>!h.length);if(g.done)pts+=10;g.scores[w]+=pts;g.bazas[w]++;g.turn=w;g.trick=[];return {w,pts,cantes};}
