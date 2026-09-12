import test from 'node:test';import assert from 'node:assert/strict';import {createCore} from '../src/core.mjs';
test('WASM core: 原点と終端を実機Cロジックで処理',async()=>{const c=await createCore();assert.equal(c.view().x,5000);c.apply({x:853,y:479,down:true,valid:true});assert.equal(c.view().x,10000);assert.equal(c.view().y,10000);});
test('WASM core: ドラッグ中のpress重複を防止',async()=>{const c=await createCore();for(let x=0;x<100;x++)c.apply({x,y:0,down:true,valid:true});assert.equal(c.view().presses,1);c.apply({x:0,y:0,down:false,valid:true});c.apply({x:0,y:0,down:true,valid:true});assert.equal(c.view().presses,2);});
test('WASM core: 無効touchを無視',async()=>{const c=await createCore();c.apply({x:0,y:0,down:true,valid:false});assert.equal(c.view().x,5000);});
test('WASM core: 入力型と範囲、reset',async()=>{const c=await createCore();assert.throws(()=>c.apply({x:854,y:0,down:true,valid:true}));c.apply({x:0,y:0,down:true,valid:true});c.reset();assert.equal(c.view().presses,0);assert.equal(c.view().down,false);});
