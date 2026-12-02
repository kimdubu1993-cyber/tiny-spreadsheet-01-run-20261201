(async()=>{
let F=await import('node:fs'),M=Math;
let DV=[3,'#DIV/0!'],VA=[3,'#VALUE!'],RF=[3,'#REF!'],NM=[3,'#NAME?'],NA=[3,'#N/A'],NU=[3,'#NUM!'],CI=[3,'#CIRC!'],EP=-2209161600000;
let tn=v=>{if(v[0]!=1)return[0,v[0]==0?v[1]:v[0]==2?(v[1]?1:0):0];let s=v[1].trim();if(!/^[+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?%?$/.test(s))throw VA;let n=parseFloat(s);if(s.slice(-1)=='%')n/=100;return[0,n]};
let tt=v=>v[0]==1?v:[1,v[0]==4?'':v[0]==2?(v[1]?'TRUE':'FALSE'):String(Number(v[1].toPrecision(15)))];
let tb=v=>{if(v[0]==2)return v;if(v[0]!=1)return[2,v[0]==0?v[1]!=0:false];let s=v[1].toUpperCase();if(s=='TRUE'||s=='FALSE')return[2,s=='TRUE'];throw VA};
let cmp=(a,b)=>{let z=v=>v[0]==0?[0,0]:v[0]==1?[1,'']:[2,false];if(a[0]==4)a=z(b);if(b[0]==4)b=z(a);if(a[0]!=b[0])return M.sign(a[0]-b[0]);if(a[0]==0)return M.sign(a[1]-b[1]);if(a[0]==1){let x=a[1].toLowerCase(),y=b[1].toLowerCase();return x<y?-1:x>y?1:0}return(a[1]?1:0)-(b[1]?1:0)};
let pr=s=>{let t=s.match(/"([^"]|"")*"|[\d.]+|[\w$]+|<>|<=|>=|\S/g)||[],p=0,op=o=>t[p]==o,ac=o=>{if(op(o)){p++;return 1}};
let L=[' = <> < > <= >= ','&','+-','*/','^'];
let cm=i=>{i=i||0;if(i==5)return sg();let l=cm(i+1);while(L[i].includes(t[p])){let o=t[p++];l=[8,o,l,cm(i+1)]}return l};
let sg=()=>{if(op('-')||op('+'))return[7,t[p++],sg()];return po()};
let po=()=>{let x=pm();while(ac('%'))x=[7,'%',x];return x};
let rf=w=>{let m=/^\$?([A-Za-z])\$?(\d+)$/.exec(w);if(!m)return 0;let r=+m[2];return r>=1&&r<=999?[3,(m[1].charCodeAt(0)&95)-64,r]:0};
let pm=()=>{let k=t[p++];if(k=='('){let e=cm();p++;return e}if(k[0]=='"')return[1,k.slice(1,-1).replace(/""/g,'"')];if(/[\d.]/.test(k[0]))return[0,parseFloat(k)];let u=k.toUpperCase();if(op('(')){p++;let a=[];if(!op(')')){a.push(cm());while(ac(','))a.push(cm())}p++;return[6,u,a]}if(u=='TRUE'||u=='FALSE')return[2,u=='TRUE'];let r=rf(k);if(!r)return[5];if(ac(':')){let r2=rf(t[p++]);return[4,M.min(r[1],r2[1]),M.min(r[2],r2[2]),M.max(r[1],r2[1]),M.max(r[2],r2[2])]}return r};
return cm()};
let run=txt=>{
let lit={},frm={};
for(let ln of txt.split('\n')){if(!ln)continue;let q=ln.indexOf('\t'),rs=ln.slice(0,q),co=ln.slice(q+1),k=((rs.charCodeAt(0)&95)-64)*1000+ +rs.slice(1);
if(co[0]=='=')frm[k]=[co.slice(1),rs];
else lit[k]=co[0]=="'"?[1,co.slice(1)]:co=='TRUE'||co=='FALSE'?[2,co=='TRUE']:/^-?\d+(\.\d+)?$/.test(co)?[0,+co]:[1,co]}
for(let k in frm){let o=frm[k];try{o[2]=pr(o[0])}catch(e){o[2]=[5]}}
let wk=(n,cb)=>{let t=n[0];if(t==3)cb(n[1],n[2]);else if(t==4){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)cb(c,r)}else if(t>5)(t==6?n[2]:t==7?[n[2]]:[n[2],n[3]]).forEach(x=>wk(x,cb))};
let adj={};
for(let k in frm){let s=[];wk(frm[k][2],(c,r)=>{let kk=c*1000+r;if(frm[kk])s.push(kk)});adj[k]=s}
let cyc={};
for(let k in frm){let sn={},st=[...adj[k]];while(st.length){let x=st.pop();if(x==k){cyc[k]=1;break}if(sn[x])continue;sn[x]=1;st.push(...adj[x])}}
let memo={};
let cell=(c,r)=>{let k=c*1000+r;if(!frm[k])return lit[k]||[4];if(cyc[k])return CI;let v=memo[k];if(v)return v;try{v=ev(frm[k][2])}catch(e){v=Array.isArray(e)?e:VA}memo[k]=v;return v};
let gv=v=>{if(v[0]==3)throw v;return v},co=n=>{if(n[0]==3)return[cell(n[1],n[2])];let o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(cell(c,r));return o},wd=n=>n[0]==3?1:n[3]-n[1]+1;
let lk=(v,cs,t)=>{let b=-1;for(let i in cs){let x=cs[i];if(x[0]==4||x[0]==3||x[0]!=v[0])continue;let c=cmp(x,v);if(t==0){if(c==0)return i}else if(c*t>0)break;else b=i}return b};
let ei=n=>M.trunc(tn(ev(n))[1]),ra=g=>g[0]==3||g[0]==4,ag=(a,fr,fv)=>{for(let g of a)if(ra(g))co(g).forEach(fr);else fv(g)};
let ev=n=>{let t=n[0];
if(t<3)return n;
if(t==3)return gv(cell(n[1],n[2]));
if(t==4)throw VA;
if(t==5)throw NM;
if(t==7){let a=ev(n[2]),o=n[1];if(o=='+')return a;let x=tn(a)[1],r=o=='%'?x/100:-x;if(!isFinite(r))throw NU;return[0,r]}
if(t==8){let o=n[1],a=ev(n[2]),b=ev(n[3]);
if(o=='&')return[1,tt(a)[1]+tt(b)[1]];
if(!'+-*/^'.includes(o)){let c=cmp(a,b);return[2,o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0]}
let x=tn(a)[1],y=tn(b)[1],r;
if(o=='+')r=x+y;else if(o=='-')r=x-y;else if(o=='*')r=x*y;
else if(o=='/'){if(y==0)throw DV;r=x/y}
else{if(x==0&&y==0)throw NU;if(x==0&&y<0)throw DV;r=M.pow(x,y)}
if(!isFinite(r))throw NU;return[0,r]}
return fn(n[1],n[2])};
let fn=(nm,a)=>{
let fi='SUM AVERAGE MIN MAX COUNT CONCAT IF VLOOKUP INDEX MATCH LEFT RIGHT LEN DATE YEAR MONTH DAY'.split(' ').indexOf(nm);
if(fi<0)throw NM;
let mn='11111123221113111'[fi],mx='99999934332213111'[fi];
if(a.length<mn||mx!='9'&&a.length>mx)throw VA;
if(fi<4){let ns=[];ag(a,v=>{if(v[0]==3)throw v;if(v[0]==0)ns.push(v[1])},g=>ns.push(tn(ev(g))[1]));
if(fi==2)return[0,ns.length?M.min(...ns):0];
if(fi==3)return[0,ns.length?M.max(...ns):0];
let s=0;for(let x of ns)s+=x;
if(fi==0){if(!isFinite(s))throw NU;return[0,s]}
if(!ns.length)throw DV;let r=s/ns.length;if(!isFinite(r))throw NU;return[0,r]}
if(fi==4){let c=0;ag(a,v=>{if(v[0]==0)c++},g=>{try{let v=ev(g);if(v[0]==0||v[0]==2)c++;else if(v[0]==1){tn(v);c++}}catch(e){}});return[0,c]}
if(fi==5){let s='';ag(a,v=>{if(v[0]==3)throw v;s+=tt(v)[1]},g=>s+=tt(ev(g))[1]);return[1,s]}
if(fi==6){let b=tb(ev(a[0]));return b[1]?ev(a[1]):a.length>2?ev(a[2]):[2,false]}
if(fi==7||fi==9){let v=ev(a[0]);if(v[0]==4)throw NA;if(!ra(a[1]))throw VA;let cs=co(a[1]),w=wd(a[1]);
if(fi==9){let t=a.length>2?M.sign(ei(a[2])):1;if(w>1&&cs.length>w)throw NA;let ix=lk(v,cs,t);if(ix<0)throw NA;return[0,+ix+1]}
let ci=ei(a[2]),ap=a.length>3?tb(ev(a[3]))[1]:true;if(ci<1)throw VA;if(ci>w)throw RF;let fc=cs.filter((x,i)=>i%w==0),ix=lk(v,fc,ap?1:0);if(ix<0)throw NA;return gv(cs[ix*w+ci-1])}
if(fi==8){if(!ra(a[0]))throw VA;let cs=co(a[0]),w=wd(a[0]),h=cs.length/w,rw,cl,x=ei(a[1]);
if(a.length==2){if(h==1&&w>1){rw=1;cl=x}else{rw=x;cl=1}}else{rw=x;cl=ei(a[2])}
if(rw<1||cl<1)throw VA;if(rw>h||cl>w)throw RF;return gv(cs[(rw-1)*w+cl-1])}
if(fi==10||fi==11){let s=tt(ev(a[0]))[1],n=a.length>1?ei(a[1]):1;if(n<0)throw VA;return[1,fi==10?s.slice(0,n):n==0?'':s.slice(-n)]}
if(fi==12)return[0,tt(ev(a[0]))[1].length];
if(fi==13){let y=ei(a[0]),m=ei(a[1]),d=ei(a[2]);if(y<1900||y>9999)throw NU;let s=(Date.UTC(y,m-1,d)-EP)/864e5;if(!(s>60&&s<2958466))throw NU;return[0,s]}
let s=M.floor(tn(ev(a[0]))[1]);if(s<61||s>2958465)throw NU;let dt=new Date(EP+s*864e5);return[0,fi==14?dt.getUTCFullYear():fi==15?dt.getUTCMonth()+1:dt.getUTCDate()]};
let out='';
for(let k in frm){let v=cell(M.floor(k/1000),k%1000);out+=frm[k][1]+'\t'+(v[0]==0?String(v[1]):v[0]==1?JSON.stringify(v[1]):v[0]==2?(v[1]?'TRUE':'FALSE'):v[0]==3?v[1]:'0')+'\n'}
return out};
for(let id of F.readdirSync('/input')){
let out='';try{out=run(F.readFileSync('/input/'+id+'/workbook.txt','utf8'))}catch(e){}
try{F.mkdirSync('/output/'+id,{recursive:true});F.writeFileSync('/output/'+id+'/values.txt',out)}catch(e){}}
})();
