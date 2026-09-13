import test from 'node:test';
import assert from 'node:assert/strict';
import {createTouchQueue} from '../public/touch_queue.mjs';
const touch=(down,x=10)=>({x,y:20,down,valid:true});
const turn=()=>new Promise(resolve=>setImmediate(resolve));

test('two fast taps preserve both releases while the first request is pending',async()=>{
 const delivered=[];let releaseFirst;
 const first=new Promise(resolve=>releaseFirst=resolve);
 const queue=createTouchQueue(async value=>{delivered.push(value);if(delivered.length===1)await first;return value;});
 const pending=[queue.submit(touch(true)),queue.submit(touch(false)),queue.submit(touch(true,50)),queue.submit(touch(false,50))];
 releaseFirst();await Promise.all(pending);await turn();
 assert.deepEqual(delivered.map(x=>x.down),[true,false,true,false]);
 assert.equal(delivered[2].x,50);
});

test('a failed request still allows queued release and the next gesture',async()=>{
 const delivered=[];let rejectFirst;
 const first=new Promise((_,reject)=>rejectFirst=reject);
 const queue=createTouchQueue(async value=>{delivered.push(value.down);if(delivered.length===1)await first;return value;});
 const failed=queue.submit(touch(true));const failure=assert.rejects(failed,/offline/);
 const released=queue.submit(touch(false));rejectFirst(new Error('offline'));
 await failure;await released;await queue.submit(touch(true));
 assert.deepEqual(delivered,[true,false,true]);
});

test('coalescing motion retains the newest coordinates and resolves its callers',async()=>{
 const delivered=[];let resolveFirst;
 const first=new Promise(resolve=>resolveFirst=resolve);
 const queue=createTouchQueue(async value=>{delivered.push(value);if(delivered.length===1)await first;return value;});
 const requests=[queue.submit(touch(true,1)),queue.submit(touch(true,2)),queue.submit(touch(true,3)),queue.submit(touch(false,3))];
 resolveFirst();const replies=await Promise.all(requests);
 assert.deepEqual(delivered.map(x=>[x.down,x.x]),[[true,1],[true,3],[false,3]]);
 assert.equal(replies[1].x,3);assert.equal(replies[2].x,3);
});

test('reset is ordered between outstanding touch and the next gesture',async()=>{
 const delivered=[];let releaseFirst;
 const first=new Promise(resolve=>releaseFirst=resolve);
 const queue=createTouchQueue(async(value,type)=>{delivered.push(type);if(delivered.length===1)await first;return value;});
 const operations=[queue.submit(touch(true)),queue.reset(),queue.submit(touch(true,99))];
 releaseFirst();await Promise.all(operations);assert.deepEqual(delivered,['touch','reset','touch']);
});
