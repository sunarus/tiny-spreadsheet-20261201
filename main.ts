// Zeronom
import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E='#VALUE!|#DIV/0!|#REF!|#NAME?|#N/A|#NUM!|#CIRC!'.split('|');
const T=n=>{throw n.e!==undefined?n:{e:n}};
const e=n=>({e:n});
const iE=v=>v&&typeof v=='object';
const tr=Math.trunc,fin=x=>isFinite(x)?x:T(5);
const NT=/^\s*([+-]?(?:\d*\.?\d+|\d+\.)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:iE(v)?T(v):typeof v=='boolean'?+v:(m=>m?m[2]?+m[1]/100:+m[1]:T(0))(NT.exec(v));
const S=v=>typeof v=='string'?v:v===null?'':iE(v)?T(v):typeof v=='boolean'?v?'TRUE':'FALSE':''+ +v.toPrecision(15);
const B=v=>typeof v=='boolean'?v:iE(v)?T(v):v===null?!1:typeof v=='number'?v!==0:(v=v.toUpperCase())=='TRUE'?true:v=='FALSE'?!1:T(0);
const rk=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Z=v=>typeof v=='number'?0:typeof v=='string'?'':!1;
const ord=(a,b)=>{if(iE(a))T(a);if(iE(b))T(b);a??=Z(b);b??=Z(a);let x=rk(a),y=rk(b);if(x-y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const EP=Date.UTC(1899,11,30);
const RX=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const P=src=>{
  const ts=[];let m;while(m=RX.exec(src))ts.push(m);
  let i=0;
  const d=[];
  const op=v=>ts[i]?.[5]===v;
  const bin=(nx,ops)=>()=>{let a=nx();while(ops.includes(ts[i]?.[5]))a=['b',ts[i++][5],a,nx()];return a};
  const prim=()=>{
    const t=ts[i++];
    if(t[1]!==undefined)return['n',+t[1]];
    if(t[2]!==undefined)return['n',t[2].slice(1,-1).replaceAll('""','"')];
    if(t[3]!==undefined){
      const[p,r]=t[3].replaceAll('$','').split(':').map(at);
      const n=r?['R',Math.min(p[0],r[0]),Math.min(p[1],r[1]),Math.max(p[0],r[0]),Math.max(p[1],r[1])]:['r',p[0],p[1]];
      d.push(r?n:[0,p[0],p[1],p[0],p[1]]);
      return n;
    }
    if(t[4]!==undefined){
      const w=t[4].toUpperCase();
      if(op('(')){i++;const a=[];if(!op(')')){a.push(cmp());for(;op(',');a.push(cmp()))i++;}i++;return['f',w,a]}
      return w==='TRUE'||w==='FALSE'?['n',w==='TRUE']:['x',w];
    }
    return[cmp(),i++][0];
  };
  const un=()=>op('-')||op('+')?['u',ts[i++][5],un()]:prim();
  const pct=()=>{let a=un();for(;op('%');a=['p',a])i++;return a};
  const cmp=bin(bin(bin(bin(bin(pct,'^'),'*/'),'+-'),'&'),'=<> < > <= >=');
  return[cmp(),d];
};
const W=text=>{
  const C={},o=[];
  for(const line of text.split('\n')){
    if(!line)continue;
    const j=line.indexOf('\t'),r2=line.slice(0,j),s=line.slice(j+1),[cc,rr]=at(r2),x={c:cc,r:rr,ref:r2};
    if(s[0]==='='){x.f=1;[x.a,x.d]=P(s.slice(1));o.push(x)}
    else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
    C[rr*32+cc]=x;
  }
  for(const f of o){
    const out=new Set();
    for(const n of f.d)for(const y of o)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])out.add(y);
    f.dp=out;
  }
  o.forEach(f=>{const s=[f],q=[...f.dp];while(q.length){const x=q.pop();if(x===f){f.y=1;break}if(!s.includes(x)){s.push(x);q.push(...x.dp)}}});
  const V=(c,r)=>{
    const x=C[r*32+c];
    if(!x||!x.f)return x?x.v:null;
    if(x.y)return e(6);
    if(x.v==null){try{x.v=ev(x.a)}catch(er){x.v=er}x.v??=0}
    return x.v;
  };
  const R=n=>n[0]==='R'?n:n[0]==='r'?['R',n[1],n[2],n[1],n[2]]:null;
  const A=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(V(c,r));return o};
  const ag=(a,f)=>{const o=[];for(const n of a){const q=R(n);if(q)for(const v of A(q)){if(iE(v))T(v);if(typeof v=='number')o.push(v)}else o.push(N(ev(n)))}return f(o)};
  const K=(v,l,t)=>{let f=-1,j=-1;for(const x of l){j++;if(x===null||v===null||iE(x)||iE(v)||rk(x)!==rk(v))continue;const p=ord(x,v);if(!t){if(!p)return j}else if(t<0?p>=0:p<=0)f=j;else break}return f};
  const sm=x=>fin(x.reduce((a,b)=>a+b,0));
  const sd=(a,l)=>{const t=S(ev(a[0]));const n=a.length===2?tr(N(ev(a[1]))):1;if(n<0)T(0);return l?t.slice(0,n):n?t.slice(-n):''};
  const pt=(a,k)=>{let n=Math.floor(N(ev(a[0])));if(n<61||n>2958465)T(5);const d=new Date(EP+n*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
  const F={
    SUM:a=>ag(a,sm),
    AVERAGE:a=>ag(a,x=>x.length?sm(x)/x.length:T(1)),
    MIN:a=>ag(a,x=>x.length?Math.min(...x):0),
    MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
    COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of A(q))if(typeof v=='number')n++}else{let v;try{v=ev(x)}catch(er){continue}if(v!==null&&(typeof v!='string'||NT.test(v)))n++}}return n},
    IF:a=>{const c=B(ev(a[0]));return c?ev(a[1]):a.length===3?ev(a[2]):false},
    VLOOKUP:a=>{const v=ev(a[0]);if(iE(v))T(v);if(v===null)T(4);const q=R(a[1]);if(!q)T(0);const col=tr(N(ev(a[2])));const ap=a.length===4?B(ev(a[3])):true;if(col<1)T(0);if(col>q[3]-q[1]+1)T(2);const k=K(v,A([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?e(4):V(q[1]+col-1,q[2]+k)},
    INDEX:a=>{const q=R(a[0]);if(!q)T(0);let row=tr(N(ev(a[1]))),col=a.length===3?tr(N(ev(a[2]))):1;if(a.length!==3&&q[2]===q[4]&&q[3]>q[1]){col=row;row=1}if(row<1||col<1)T(0);if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)T(2);return V(q[1]+col-1,q[2]+row-1)},
    MATCH:a=>{const v=ev(a[0]);if(iE(v))T(v);if(v===null)T(4);const q=R(a[1]);if(!q)T(0);let t=1;if(a.length===3)t=Math.sign(tr(N(ev(a[2]))));if(q[2]!==q[4]&&q[1]!==q[3])T(4);const k=K(v,A(q),t);return k<0?e(4):k+1},
    CONCAT:a=>{let s='';for(const x of a){const q=R(x);for(const v of q?A(q):[ev(x)])s+=S(v)}return s},
    LEFT:a=>sd(a,1),
    RIGHT:a=>sd(a,0),
    LEN:a=>S(ev(a[0])).length,
    DATE:a=>{const[y,m,d]=a.map(x=>tr(N(ev(x))));if(y<1900||y>9999)T(5);const s=(Date.UTC(y,m-1,d)-EP)/864e5;return!(s>=61&&s<=2958465)?T(5):s},
    YEAR:a=>pt(a,0),
    MONTH:a=>pt(a,1),
    DAY:a=>pt(a,2),
  };
  const bn=(op,a,b)=>{
    if(op==='&')return S(a)+S(b);
    if('=<>'.includes(op[0])){
      const o=ord(a,b);
      return op==='='?o===0:op==='<>'?o!==0:op[0]==='<'?(op[1]==='='?o<=0:o<0):(op[1]==='='?o>=0:o>0);
    }
    const x=N(a),y=N(b);
    if(op==='+')return fin(x+y);
    if(op==='-')return fin(x-y);
    if(op==='*')return fin(x*y);
    if(op==='/')return y===0?T(1):fin(x/y);
    if(x===0&&y===0)T(5);
    if(x===0&&y<0)T(1);
    const p=x**y;
    return isNaN(p)?T(5):fin(p);
  };
  const ev=n=>{
    const k=n[0];
    if(k==='n')return n[1];
    if(k==='r')return V(n[1],n[2]);
    if(k==='R')return e(0);
    if(k==='x')return e(3);
    if(k==='u'){
      const v=ev(n[2]);
      if(n[1]==='+')return v;
      const x=N(v);
      return x&&-x;
    }
    if(k==='p')return N(ev(n[1]))/100;
    if(k==='f'){const f=F[n[1]];return f?f(n[2]):T(3)}
    return bn(n[1],ev(n[2]),ev(n[3]));
  };
  const fm=v=>iE(v)?E[v.e]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0);
  return o.map(x=>`${x.ref}\t${fm(V(x.c,x.r))}\n`).join('');
};
for(const id of fs.readdirSync(I)){
  fs.mkdirSync(O+'/'+id,{recursive:true});
  fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
