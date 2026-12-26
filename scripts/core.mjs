import { createHash } from 'node:crypto';
export const TOKEN='0xe6013abc2afedfa1846af1efe3ee4dbe63047777';
export const SENDER='0x74a7d3198905c3b4ba53574c2dffef3aa4e569aa';
export const BATCH=200, INTERVAL=180000;
export const digest=s=>createHash('sha256').update(s).digest('hex');
export function parseList(text){
 const lines=text.replace(/^\uFEFF/,'').trim().split(/\r?\n/);
 if(lines.shift()!=='address') throw Error('CSV header must be address');
 const addresses=lines.map(x=>x.trim().toLowerCase());
 if(!addresses.length||addresses.some(x=>!/^0x[0-9a-f]{40}$/.test(x)||/^0x0{40}$/.test(x)||x===SENDER||x===TOKEN))throw Error('Invalid recipient');
 if(new Set(addresses).size!==addresses.length)throw Error('Duplicate recipient');
 return addresses;
}
export function batchAt(addresses,offset){return addresses.slice(offset,offset+BATCH);}
export function remainingDelay(start,now){return Math.max(0,start+INTERVAL-now);}
export function requireMatchingState(s,id){if(s.id!==id)throw Error('Manifest changed: refusing to reuse state');if(s.halted)throw Error('Campaign halted: inspect state.json before continuing');}
