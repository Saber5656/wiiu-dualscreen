// Keep press/release edges in order; only consecutive motion samples may merge.
export function createTouchQueue(request,onState=()=>{}) {
 const pending=[];let running=false;
 async function drain(){
  if(running)return;
  running=true;
  try{
   while(pending.length){
    const item=pending.shift();
    try{const state=await request(item.value,item.type);onState(state);for(const waiter of item.waiters)waiter.resolve(state);}
    catch(error){for(const waiter of item.waiters)waiter.reject(error);}
   }
  }finally{running=false;}
 }
 function enqueue(type,value){
  return new Promise((resolve,reject)=>{
   const last=pending.at(-1),waiter={resolve,reject};
   if(type==='touch'&&last?.type==='touch'&&last.value.down===value.down&&last.value.valid===value.valid){last.value={...value};last.waiters.push(waiter);}
   else pending.push({type,value:value?{...value}:null,waiters:[waiter]});
   void drain();
  });
 }
 return {submit:touch=>enqueue('touch',touch),reset:()=>enqueue('reset',null)};
}
