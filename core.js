const CFG=window.CFG,$=id=>document.getElementById(id);
const Store=(()=>{
 if(CFG.firebase){firebase.initializeApp(CFG.firebase);const db=firebase.database();
  return{mode:'cloud',all:()=>db.ref().once('value').then(s=>s.val()||{}),on:(p,cb)=>db.ref(p).on('value',s=>cb(s.val())),set:(p,v)=>db.ref(p).set(v),
   push:(p,v)=>db.ref(p).push(v),tx:(p,fn)=>db.ref(p).transaction(fn)};}
 const K='eggfair_v1',ch=new BroadcastChannel(K),L=[];
 const load=()=>JSON.parse(localStorage.getItem(K)||'{}');
 const fire=()=>L.forEach(f=>f());
 const save=s=>{localStorage.setItem(K,JSON.stringify(s));ch.postMessage(1);fire();};
 ch.onmessage=fire;
 const get=(s,p)=>p.split('/').reduce((o,k)=>o&&o[k],s)??null;
 const put=(s,p,v)=>{const k=p.split('/');let o=s;k.slice(0,-1).forEach(x=>o=o[x]=o[x]||{});o[k.pop()]=v;};
 return{mode:'local',all:()=>Promise.resolve(load()),
  on:(p,cb)=>{const f=()=>cb(get(load(),p));L.push(f);f();},
  set:(p,v)=>{const s=load();put(s,p,v);save(s);return Promise.resolve();},
  push:(p,v)=>{const s=load();put(s,p+'/'+Date.now()+Math.random().toString(36).slice(2,5),v);save(s);return Promise.resolve();},
  tx:(p,fn)=>{const s=load(),v=fn(get(s,p));if(v!==undefined){put(s,p,v);save(s);}return Promise.resolve();}};
})();
async function claimEgg(n){let ok=false;
 await Store.tx('opened/'+n,c=>{ok=!c;return c?c:1;});return ok;}
async function drawPrize(){let picked=null;
 await Store.tx('prizes',cur=>{picked=null;if(!cur)return cur;
  const ids=Object.keys(cur).filter(i=>cur[i].on&&cur[i].qty>0);
  const tot=ids.reduce((a,i)=>a+cur[i].qty,0);if(!tot)return cur;
  let r=Math.random()*tot;const id=ids.find(i=>(r-=cur[i].qty)<0)||ids[ids.length-1];
  cur[id].qty--;picked=cur[id].name;return cur;});
 if(picked){Store.push('draws',{prize:picked,t:Date.now()});Backup.soon();}return picked;}

const Backup={_t:0,ok:()=>!!CFG.BACKUP_URL,
 async data(){const a=await Store.all();return{t:Date.now(),prizes:a.prizes||{},draws:a.draws||{},opened:a.opened||{}};},
 async send(){const d=await this.data();
  await fetch(CFG.BACKUP_URL,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain'},body:JSON.stringify(d)});
  localStorage.lastBackup=d.t;return d.t;},
 async restore(){const r=await fetch(CFG.BACKUP_URL);const d=await r.json();
  if(!d.prizes&&!d.draws)throw new Error('empty');
  await Store.set('prizes',d.prizes||null);await Store.set('draws',d.draws||null);await Store.set('opened',d.opened||null);},
 soon(){if(!this.ok())return;clearTimeout(this._t);this._t=setTimeout(()=>this.send().catch(()=>{}),4000);}};
