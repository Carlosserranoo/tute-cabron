import {winner,suits} from './engine.mjs';
export function lastTrickOwner(history,first=0){let trump=null,owner=first;for(const raw of history||[]){const trick=Object.values(raw||{});if(!trick.length)continue;owner=winner(trick,trump).i;if(!trump)trump=suits.find(s=>[11,12].every(r=>trick.some(x=>x.c.s===s&&x.c.r===r)))||null;}return owner;}
