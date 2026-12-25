/* Lecture du compteur, entierement dans le telephone. Modeles PP-OCRv4 (PaddleOCR, licence Apache 2.0),
   vocabulaire reduit ; moteur ONNX Runtime Web (licence MIT). Aucune image n'est envoyee. */
'use strict';
const CH=["", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "A", "B", "C", "D", "E", "F", "G", "H", "I", "K", "L", "M", "N", "O", "P", "R", "S", "T", "U", "V", "X", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "r", "s", "t", "u", "v", "w", "x", "y", "z", ".", ",", ":", ";", "/", "-", "+", "°", "%", "(", ")", "=", " "];
let PADX=0,GR=0;let D=null,R=null,cv=null;
const TOT=8561287;let got=0;
/* fichiers compresses, decompresses ici ; la progression compte les octets recus */
async function get(u){const r=await fetch(u);if(!r.ok||!r.body)throw new Error('reseau');const c=new TransformStream({transform(x,k){got+=x.length;postMessage({t:'p',k:Math.min(1,got/TOT)});k.enqueue(x)}});
  const b=await new Response(r.body.pipeThrough(c)).arrayBuffer(),h=new Uint8Array(b,0,2);if(h[0]!==31||h[1]!==139)return b;
  return new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()}
let iP=null;const init=()=>iP||(iP=init0().catch(e=>{iP=null;throw e}));
async function init0(){if(R)return;got=0;importScripts('ort.wasm.min.js');ort.env.wasm.numThreads=1;ort.env.wasm.wasmPaths=new URL('.',location.href).href;
  const[w,d,r]=await Promise.all([get('ort-wasm-simd.wasm.gz'),get('km-det.onnx.gz'),get('km-rec.onnx.gz')]);const u=URL.createObjectURL(new Blob([w],{type:'application/wasm'}));ort.env.wasm.wasmPaths={'ort-wasm-simd.wasm':u};
  D=await ort.InferenceSession.create(d,{executionProviders:['wasm']});R=await ort.InferenceSession.create(r,{executionProviders:['wasm']});cv=new OffscreenCanvas(8,8)}
function pix(bm,sx,sy,sw,sh,w,h){cv.width=w;cv.height=h;const x=cv.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(bm,sx,sy,sw,sh,0,0,w,h);return x.getImageData(0,0,w,h).data}
async function det(bm,side){const w=bm.width,h=bm.height,s=side/Math.max(w,h),W=Math.max(32,Math.round(w*s/32)*32),H=Math.max(32,Math.round(h*s/32)*32),p=pix(bm,0,0,w,h,W,H),n=W*H,a=new Float32Array(3*n);
  for(let i=0;i<n;i++){a[i]=(p[4*i+2]/255-.485)/.229;a[n+i]=(p[4*i+1]/255-.456)/.224;a[2*n+i]=(p[4*i]/255-.406)/.225}
  const o=(await D.run({[D.inputNames[0]]:new ort.Tensor('float32',a,[1,3,H,W])}))[D.outputNames[0]].data,m=new Uint8Array(n),st=new Int32Array(n),B=[];
  for(let i=0;i<n;i++)if(!m[i]&&o[i]>.3){let q=0,e=0,x0=W,y0=H,x1=0,y1=0,c=0;st[e++]=i;m[i]=1;while(q<e){const j=st[q++],x=j%W,y=(j-x)/W;c+=o[j];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(const k of[x>0?j-1:-1,x<W-1?j+1:-1,y>0?j-W:-1,y<H-1?j+W:-1])if(k>=0&&!m[k]&&o[k]>.3){m[k]=1;st[e++]=k}}
    const bw=x1-x0+1,bh=y1-y0+1;if(bh<4||bw<8||c/e<.45||bw/bh<1.3)continue;const d=Math.max(e*1.7/(2*(bw+bh)),bh*.25);
    const g=d+bh*PADX;B.push({x:Math.max(0,(x0-g)*w/W),y:Math.max(0,(y0-d)*h/H),X:Math.min(w,(x1+1+g)*w/W),Y:Math.min(h,(y1+1+d)*h/H)})}
  return B}
async function rec(bm,b){const bw=b.X-b.x,bh=b.Y-b.y,H=48,W=Math.min(480,Math.max(48,Math.round(H*bw/bh))),P=Math.max(W,120),p=pix(bm,b.x,b.y,bw,bh,W,H),n=P*H,a=new Float32Array(3*n);
  if(GR){const g=new Float32Array(W*H),q=[];for(let i=0;i<g.length;i++){g[i]=Math.max(p[4*i],p[4*i+1],p[4*i+2])*.5+(p[4*i]+p[4*i+1]+p[4*i+2])/6;q.push(g[i])}q.sort((u,v)=>u-v);const lo=q[q.length*.03|0],hi=q[q.length*.97|0],k=255/Math.max(20,hi-lo);for(let i=0;i<g.length;i++)p[4*i]=p[4*i+1]=p[4*i+2]=(g[i]-lo)*k}
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const i=4*(y*W+x),j=y*P+x;a[j]=p[i+2]/127.5-1;a[n+j]=p[i+1]/127.5-1;a[2*n+j]=p[i]/127.5-1}
  const t=(await R.run({[R.inputNames[0]]:new ort.Tensor('float32',a,[1,3,H,P])}))[R.outputNames[0]],o=t.data,[,T,C]=t.dims;let s='',c=0,k=0,l=0,mi=1;
  for(let i=0;i<T;i++){let v=0,z=-1;for(let q=0;q<C;q++){const x=o[i*C+q];if(x>z){z=x;v=q}}if(v&&v!==l){s+=CH[v]||'';c+=z;k++;if(z<mi&&v<11)mi=z}l=v}
  return{s,c:k?c/k:0,mi:k?mi:0}}
/* premier calcul fait d'avance : le moteur est alors optimise avant la premiere image */
let hot=false;
async function chauffe(){if(hot)return;hot=true;const bm=new OffscreenCanvas(384,296);bm.getContext('2d').fillRect(0,0,384,296);for(let i=0;i<2;i++){await det(bm,384);await rec(bm,{x:0,y:0,X:300,Y:48})}}
/* une demande a la fois, dans l'ordre */
let file=Promise.resolve();onmessage=e=>{file=file.then(()=>trait(e))};
const trait=async e=>{const{id,t,bm,side,pl}=e.data;if(e.data.px!=null){PADX=e.data.px;GR=e.data.gr}try{await init();if(t==='i')return postMessage({id,ok:1});if(t==='c'){await chauffe();return postMessage({id,ok:1})}hot=true;const t0=performance.now(),B=await det(bm,side||640),out=[];
    for(const b of B.sort((p,q)=>(q.Y-q.y)*(q.X-q.x)-(p.Y-p.y)*(p.X-p.x)).slice(0,pl?6:14)){const r=await rec(bm,b);if(/\d/.test(r.s)&&r.c>.4)out.push({...r,...b});if(pl){const n=r.s.replace(/\D/g,'').length;if(n>9&&n<15&&r.c>.8)break}}
    if(bm.close)bm.close();postMessage({id,ok:1,l:out,ms:performance.now()-t0})}catch(x){postMessage({id,err:String(x&&x.message||x)})}};
