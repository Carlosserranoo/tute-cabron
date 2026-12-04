import assert from 'node:assert/strict';import {deck,newHand,legal,play,resolve,losers} from './engine.mjs';
assert.equal(deck(3).length,36);assert.equal(deck(4).length,40);assert.deepEqual(losers([20,50,60],[1,1,1]),[1]);assert.deepEqual(losers([0,105,25],[0,2,2]),[0]);
for(let n of [3,4])for(let j=0;j<200;j++){let g=newHand(n);let total=0;while(!g.done){while(g.trick.length<n){let i=g.turn,a=legal(g.hands[i],g.trick,g.trump);assert.ok(a.length);play(g,i,a[Math.floor(Math.random()*a.length)]);}let r=resolve(g);total+=r.cantes.reduce((s,c)=>s+parseInt(c),0);}assert.equal(g.scores.reduce((a,b)=>a+b),130+total);assert.equal(g.bazas.reduce((a,b)=>a+b),n===3?12:10);assert.ok(losers(g.scores,g.bazas).length);}
console.log('400 manos simuladas correctamente');
