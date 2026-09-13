import {$,api,connect,safe,poll,coordinates,error} from './common.mjs';let ready=false,touch={x:427,y:240,down:false,valid:true},stop,activePointer=null;
import {createTouchQueue} from './touch_queue.mjs';
function draw(s){$('state').textContent=JSON.stringify(s,null,2);for(const id of ['tv','pad']){const c=$(id),g=c.getContext('2d');g.fillStyle=id==='tv'?'#142b42':'#244838';g.fillRect(0,0,c.width,c.height);g.fillStyle='#ffffff';g.font='28px system-ui';g.fillText(id==='tv'?'TV WORLD':'TOUCH CONTROLLER',24,46);g.fillStyle=id==='tv'?'#f3c875':'#a7e5cf';g.fillRect(s.x*(c.width-32)/10000,s.y*(c.height-32)/10000,32,32);}}
const touches=createTouchQueue((value,type)=>api(type==='reset'?'/api/reset':'/api/touch',value??{}),draw);
function send(){return ready?touches.submit(touch):Promise.resolve();}
connect(async()=>{draw(await api('/api/state'));ready=true;stop?.();stop=poll(async()=>{if(touch.down)await send();else draw(await api('/api/state'));},80);});
const p=$('pad');function update(e,down){const n=coordinates(e,p);touch={x:Math.round(n.x*853),y:Math.round(n.y*479),down,valid:true};}
p.onpointerdown=safe(e=>{if(activePointer!==null)return;activePointer=e.pointerId;p.setPointerCapture(e.pointerId);update(e,true);return send();});
p.onpointermove=e=>{if(e.pointerId===activePointer&&touch.down)update(e,true);};
function release(e){if(e?.pointerId!==undefined&&e.pointerId!==activePointer)return;activePointer=null;touch.down=false;send().catch(error);}
p.onpointerup=release;p.onpointercancel=release;p.onlostpointercapture=release;
window.addEventListener('blur',()=>release());
document.addEventListener('visibilitychange',()=>{if(document.hidden)release();});
$('reset').onclick=safe(()=>{activePointer=null;touch.down=false;return touches.reset();});
