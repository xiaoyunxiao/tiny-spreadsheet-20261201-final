import{mkdirSync as a,readdirSync as b,readFileSync as c,writeFileSync as d}from'node:fs'
const p=process.env,I=p.MAKEFUN_INPUT_DIR||'/input',O=p.MAKEFUN_OUTPUT_DIR||'/output'
const EC='#VALUE! #N/A #NUM! #REF! #DIV/0! #NAME? #CIRC!'.split(' '),E=i=>({e:EC[i]})
const e=v=>v&&v.e,n=v=>v===+v,S=v=>typeof v=='string',B=v=>v===!!v
const RC=s=>[s.charCodeAt(0)-64,+s.slice(1)]
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
function parse(src,L){
const t=[];let m
while(m=RX.exec(src)){
if(m[1])t.push([0,+m[1]])
else if(m[2])t.push([0,m[2].slice(1,-1).replaceAll('""','"')])
else if(m[3]){const p=m[3].replaceAll('$','').split(':').map(RC),u=p[0],w=p[1]||u,q=[p[1]?2:1,Math.min(u[0],w[0]),Math.min(u[1],w[1]),Math.max(u[0],w[0]),Math.max(u[1],w[1])];L.push(q);t.push(q)}
else if(m[4])t.push([3,m[4].toUpperCase()])
else t.push(m[5])}
let i=0
const op=v=>t[i]===v
const bi=(x,o)=>()=>{let a=x();for(;o.includes(t[i]);a=[6,t[i-1],a,x()])i++;return a}
const prim=()=>{const x=t[i++]
if(x[0]<=2)return x
if(x[0]===3){if(op('(')){i++;const a=[];for(;!op(')');a.push(cmp()))if(op(','))i++;i++;return[7,x[1],a]}
return{TRUE:[0,true],FALSE:[0,false]}[x[1]]||[3,x[1]]}
const q=cmp();return i++,q}
const un=()=>op('-')||op('+')?[4,t[i++],un()]:prim()
const pc=()=>{let a=un();for(;op('%');a=[5,a])i++;return a}
const cmp=bi(bi(bi(bi(bi(pc,'^'),'*/'),'+-'),'&'),'<>=<=>')
return cmp()}
function run(text){
const cells={}
for(const l of text.split('\n')){
if(!l)continue
const[f,s]=l.split('\t'),[c,r]=RC(f),x={c,r,f}
if(s[0]==='='){x.L=[];x.a=parse(s.slice(1),x.L)}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
cells[r*32+c]=x}
const F=Object.values(cells).filter(x=>x.a)
for(const x of F){const d=new Set()
for(const s of x.L)if(s[0]===1){const g=cells[s[2]*32+s[1]];g&&g.a&&d.add(g)}else for(const g of F)if(g.c>=s[1]&&g.c<=s[3]&&g.r>=s[2]&&g.r<=s[4])d.add(g)
x.d=[...d]}
const Y=new Set()
for(const x of F){
const v=new Set([x]),st=[...x.d]
while(st.length){const u=st.pop();if(u===x){Y.add(x);break}v.has(u)||(v.add(u),st.push(...u.d))}}
const NT=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const G=x=>isFinite(x)?x:E(2)
const N=v=>n(v)?v:v==null?0:e(v)?v:B(v)?v?1:0:(m=>m?m[2]?+m[1]/100:+m[1]:E(0))(NT.exec(v))
const T=v=>S(v)?v:v==null?'':e(v)?v:B(v)?v?'TRUE':'FALSE':''+ +v.toPrecision(15)
const U=v=>{if(B(v)||e(v))return v;if(v==null)return false;if(n(v))return v!==0;const u=v.toUpperCase();return{TRUE:true,FALSE:false}[u]??E(0)}
const z=v=>n(v)?0:S(v)?'':false
const r=v=>n(v)?0:S(v)?1:2
const C=(a,b)=>{
if(a==null)a=z(b)
if(b==null)b=z(a)
const x=r(a),y=r(b);if(x!==y)return x<y?-1:1
if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0
return a<b?-1:a>b?1:0}
const V=(c,r)=>{const x=cells[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return E(6);x.v??=ev(x.a)??0;return x.v}
const R=a=>a[0]===2?a:a[0]===1?[2,a[1],a[2],a[1],a[2]]:null
const L=q=>{const o=[];for(let r=q[2],c;r<=q[4];r++)for(c=q[1];c<=q[3];c++)o.push(V(c,r));return o}
const J=(a,i)=>{const v=N(ev(a[i]));return e(v)?v:Math.trunc(v)}
const M=a=>{const o=[];for(const u of a){const q=R(u);if(q){for(const v of L(q)){if(e(v))return v;n(v)&&o.push(v)}}else{const v=N(ev(u));if(e(v))return v;o.push(v)}}return o}
const K=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||e(x)||r(x)!==r(v))continue;const o=C(x,v);if(!t&&!o)return k;if(t&&(t>0?o:-o)<=0)f=k;else if(t)break}return f}
const W=(a,l)=>{if(!a.length||a.length>2)return E(0);const y=T(ev(a[0]));if(e(y))return y;const m=a.length===2?J(a,1):1;if(e(m))return m;if(m<0)return E(0);return l?y.slice(0,m):m===0?'':y.slice(-m)}
const P=(a,j)=>{if(a.length-1)return E(0);let n=N(ev(a[0]));if(e(n))return n;n-=n%1;if(n<61||n>2958465)return E(2);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][j]}
const sm=x=>{let s=0;for(const v of x)s+=v;return s}
const ex=(a,h)=>{const x=M(a);if(e(x))return x;let m=x[0]||0;for(const v of x)if(h?v>m:v<m)m=v;return m}
const FN={
SUM:a=>{const x=M(a);return e(x)?x:G(sm(x))},
AVERAGE:a=>{const x=M(a);if(e(x))return x;return x.length?G(sm(x)/x.length):E(4)},
MIN:a=>ex(a,0),
MAX:a=>ex(a,1),
COUNT:a=>{let m=0;for(const u of a){const q=R(u);if(q){for(const v of L(q))n(v)&&m++;continue}const v=ev(u);if(n(v))m++;else if(B(v)||S(v)&&!e(N(v)))m++}return m},
IF:a=>{if(a.length<2||a.length>3)return E(0);const c=U(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E(0);const v=ev(a[0]);if(e(v))return v;if(v==null)return E(1);const q=R(a[1]);if(!q)return E(0);const col=J(a,2);if(e(col))return col;const ap=a[3]?U(ev(a[3])):true;if(e(ap))return ap;if(col<1||col>q[3]-q[1]+1)return E(col<1?0:3);const k=K(v,L([2,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?E(1):V(q[1]+col-1,q[2]+k)},
INDEX:a=>{if(a.length<2||a.length>3)return E(0);const q=R(a[0]);if(!q)return E(0);let r=J(a,1);if(e(r))return r;let c=1;if(a.length===3){c=J(a,2);if(e(c))return c}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return E(0);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(3);return V(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E(0);const v=ev(a[0]);if(e(v))return v;if(v==null)return E(1);const q=R(a[1]);if(!q)return E(0);let t=1;if(a.length===3){t=J(a,2);if(e(t))return t;t=Math.sign(t)}if(q[2]!==q[4]&&q[1]!==q[3])return E(1);const k=K(v,L(q),t);return k<0?E(1):k+1},
CONCAT:a=>{let s='';for(const u of a){const q=R(u);for(const v of q?L(q):[ev(u)]){const x=T(v);if(e(x))return x;s+=x}}return s},
LEFT:a=>W(a,1),
RIGHT:a=>W(a,0),
LEN:a=>{if(a.length-1)return E(0);const y=T(ev(a[0]));return e(y)?y:y.length},
DATE:a=>{if(a.length-3)return E(0);const p=a.map((u,i)=>J(a,i));for(const x of p)if(e(x))return x;if(p[0]<1900||p[0]>9999)return E(2);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return!isFinite(s)||s<61||s>2958465?E(2):s},
YEAR:a=>P(a,0),
MONTH:a=>P(a,1),
DAY:a=>P(a,2)}
const EV=[n=>n[1],n=>V(n[1],n[2]),()=>E(0),()=>E(5),n=>{const v=ev(n[2]),x=N(v);return n[1]==='+'?v:e(x)?x:-x||0},n=>{const x=N(ev(n[1]));return e(x)?x:x/100},n=>bin(n[1],ev(n[2]),ev(n[3])),n=>{const f=FN[n[1]];return f?f(n[2]):E(5)}]
function ev(n){return EV[n[0]](n)}
function bin(o,a,b){
if(o==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t}
if('<>=<=>'.includes(o)){if(e(a))return a;if(e(b))return b;const x=C(a,b);return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y
if(o==='/')return y===0?E(4):G(x/y)
if(o==='^'){if(x===0&&y===0)return E(2);if(x===0&&y<0)return E(4);const p=Math.pow(x,y);return p!==p?E(2):G(p)}
return G(o==='+'?x+y:o==='-'?x-y:x*y)}
return F.map(x=>{const v=V(x.c,x.r);return x.f+'\t'+(e(v)?v.e:B(v)?v?'TRUE':'FALSE':S(v)?JSON.stringify(v):''+v)+'\n'}).join('')}
for(const i of b(I))a(O+'/'+i,{recursive:true}),d(O+'/'+i+'/values.txt',run(c(I+'/'+i+'/workbook.txt','utf8')))