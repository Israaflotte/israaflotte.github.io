{
const LOGO='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFAAAABICAYAAABhlHJbAAATdElEQVR42u1caZgV1bXddW83yAwyiIA0k7GJzaRAQAIah2CMBoIQYxQMaHjyjIpBQJEYxQhGPxNjfOpD1CQmEmVSQUVw4AlEcEqLOKDAExCQQZChh9t3WPnhOrjcVjcYIHGgvq+/urduDeess8e1d7XZF3ADkOT+VgC99Nihbe/g5XF/Kj7elgLIA5AAEB1CaN8krwDALgCPAFgL4P4A7iEQKwcvwX1dAMsArARwBoDNlMSrVUIPbfHg1QDwNAHrBeA5fi7l/pJDIFautjUAzCZQ5xJAAEgBqODfp0D82quzgFcPwFME6EYemwIgB6CM4KX4BwBXheu/tiCKtz0KwAsEZlJQaQALeKzcARhAvInnRsEEfF2Ai0TyvgVgNQG5hseO4X4Jj5cRtDJR5wDifQDyvzZxokoKgMECxBAemw7gCX5+ViQw6+xhRq6dD6DhV965iMpWB/B7Tn4DpbCOeN/36SDu4vccgNcBvOQAzQqIrwPo8JUEkfYshCkdRDXnAjgcQHcA/+/ClQ4AzsMn2zsACgGs4PcKApgT7/whgAH+mV8JL8vPwwGkOdlf8NiVop5lAuBoOpcMv2f4vY0DMedABIBr457/ZZa65gBmcHLLAHQE0BLAMw64lAD4NK99TYA5lceaAljEY2mCG1Q6LNAsAE2+lCrtpO7HAHZwUuMB1AJwMYASHtsFYDf/yglgBsA2AIcB+JXYweEARgKoJXEinEpnRRpXAOj9pVFpJ3XNADzEiSwB0J527XmZ8A4AO0WFy50a9wHQVmzd9Tz+BoBufM55kisHaVSVTgO48guv0k7qBhOEIDWNAEzk9yB1JSI9awG8yclXCIATeb+/89ozASwWsMfz98MBTHPSmJE9yOo0/8JlL5oF0Mg/xgE/zO/9ALznJCxsr9FZHA6gr0hMkJ4FvO9F/N4IwH8LSADwsqjp9wC8JfdPCZAhPBrwhZFGJ3U/5UC3Afg+Q47HxH4pcM8AGASgmlzfAMBGB856ADUJ8MM8rzGfkeWChO3PAJrynFEAtsqzK5yX/oPY0bz/NAlwBIBHObA7SYSOkQC3TMKQmQBO8sG1BNgzRHKC3esq59bh/hanqmHbAeA63rMOg/Uwjqw7/zUAPf/tubTS6iQ7d3K1TwHQm2EK3MCnAjjW58JynwDgpQJMkJif8tyLAKwD8BMATWhDs3z+Ynx6ex/AcN6zpTizYCJS8pxxMo7kv0vqIgC/4SD+AqA1gJvx2e1xcnoJAK1kAfLcQgQb2lViugDgzfxtDL9f50KYDIDzGS69757/NoBBPL+7RAA+v34KQMuD6mAEvMZCMw3mwJY72/U6gH5ybVcev6ESic7jotSUlC7YtwcA9ATQGUArxoYRgKPpzQHgRTEndwkwYXsRwMk8ZwCAVTG2+QMAA0VAooMBXnuq0QcAugC4zA20BMANAGoLOOHaCxievEtp6gCgesyz5jgAZwO4n4H2aTynGvd3iBT2knucKPm2gvkEnVsCwLWiyqVyzsQ45uhAMCi9OaklANpRddXWPQugMOa6fNqx9gCOBHAjiYFdZGL+j7YvOIibnfNZCOAameBYkZKWtL853jcKi0KpHitSWi5SdxvLB21EmyrkmY8BaLDfdlFAOFmk4RhZ3QyN8jgOvgYL4YNE8q7guRe5e7djjHgrw5di0vrDnFQUA/gvTjws1u/Efo6RbCepZC1/LwIwLwakjQDOlrAnmJ+dkrO3+5dBFAB684YzqXarnbc7Ra45P+SgcuxCTv7be3neeubK3ZxkrxBaSz3ogwCq0SYu5/HmIn1JEYCIIJVKuBNU+28AatPGviu/hwzpuM8NooBXxIfOI4OyTsBbKp41GPaI9NT5NPJhArcL//djqk5dxmqtSS5kWIn7poAVABwg9kwD6Jm0Z8cRwBNiHFQ1GUcHIWVLZTHWAOhBJ/a0k8QtAL61zyAKEA2Zgi2n/XpHwJsDoG6wcXLdD1ijWMnBXS/3PUsGDzqFnQQqDWACz+tGiU1LwHu6mAx1WAAwndf1ANCMn8cDOCcmYD+HYdVkUemU2MZhPHeq5Oygne28VxBdsWcu7UVnKW6D2UI1V9sYIHYRQhr8Rr0mPx8N4GwAl5Oa6g/gCPm9h2NTFooNzlEi33aqdr8G+ZIvz2N2NFA04Q1+nuiC9rA4v+Tvf3ULtRZAQZXeWcAbx4v602BDnEi+qERrqpEGp7s40Y2ktKIQzlQVW0locprzmo+Q1grbk/TmLzgQb3AacSLDnL8xtmwpDq0fz7k+hr1REOc7h7aE5uqzcxHwOvHkyVRJiCTUkqzhHACbZLLKtJRI4JqIC5w1TiTI4dhQN+hJAE6Qcbxin/TPPOWk5EdxBAFtbR6A/6UNnSLzuFVATMvCDSFY77mA+87PqLKjpBZT5wslK1gdmA6eM1YmVCaFb/CaPpUxHRJ+dOUAEy5kuskBOIhqHbZVEqjXoKkJXnsbHVRCnyWVwOBln3FCM9vVn1MEs4hZkKfZBnwKRBl88HY/I6sRJtJTBnK1DLjcGfY/hjpEJXXghNQ0ygCcL8F25GrBwbm0FACzVNkWcn4dAK+K3Z0vkrwEwFn8rlnTQgdgcwpNUOMghcv5+2SZc45eu/6efD6oEMnI1XT327V6xhudKzdKi2ecBqBIkvECSnDdGO9eTeivdS57OcrFaMU83kUIhiyA7s7eFQL4SMbUj9kGmOV0p9cPVbxZMVTaZa62EqRtBLnKXS6Yn+Cl8Lv8Ybg4kbliq45k7SErK7GYcV1n2oyp9JA7eM46Mdh5/AvU0kjm1FsBtHV01m7nGMKzg7QPiwHgXPHUq0l5nclMZSePB8ka7es4DKbXilBkxBkmaT+VxdlGTYrCjWbRGB/NAZQwqE24lEnJzlViV/wWVnCWSGA9gnY3j/VlPnwSfy+WVS5l/Jnkn3J+94i051FKWolkBxZnjoBaLtW+kLE0c6p8m1NVleiOAm5wKKMCeE148AHpyZvgjP50sRE5sTmeNs84Kf2Vs7P1fDeqlD/VeTzibOmv5VnLARzG42fy+GJOVGvDkFJpOBaI1pHUlMtkgfuL/c3KXB/kOdo9kWM9Jl8H/z0Spdso1j8B0IUX/1YuTouYZ4RU0AJ3lt87i7Qk3KJob+AqSdNy7JdpStWpTY+YkXw43PdVCT82uNpw2hWYRslYxvL3sbJIHUW7dCFWEuAZDoMKAD0NwL28qDnTrYsZe5XQsEfcL8PeNzXA8ySQjqpge+518dzjPH4xAMj5T8pzLiX3qIYfMYv7IW3z8TGhTVu3oO1Fc9QOljLuvNaFbh+35LEmu5ZlwzmMz94EcK+baH3mmUtpy0po8DeS19vq0rA+Tl3bScaRL/0yQdXSHGwRQW9LxudRLm43sjYzWC5QwCpcZBDsXncBrCmD7zvElGj62lXAS4tJylGAhrmGz49tPBGdR0r8AqZoIZWL4lIXgt2W6VpNsjAlYsPucSnaEA7mPhnw2TLQsKKhWB6I0TYA7qZ65TP9Ko4BL2zbnPqdzPE3ZF78D3r0S6ScEEoK57nFrBB7eJT8rmHcWyapWx8C8W1e1DOmmJTnCMvaUuAJILzKAFfTth8ynLhDUsHgGcN1z3man6AVAZggXVkKHsSJ9KWGxHX1F/L8DSRom4hmJF2hSgHMMQasLQX+Mlm0zQHAm2lTHiDrDA4oSGDCUzkAfkQDq+C9IOGBl9qGwlLnHLe3Tn5vBGAgi+XvxYRHQTJylKbT5Rm3O3uqMd+p9LwjlQMQ+m6TmCAlb1fy3AkCYJDMkgDg3cwoFnPV9/B5mtNSAs8QpkK93G0Aajq7p/Xfw8kkw7Xobqc5aMWugY3u3hm36iqFu4U1znMtc9qHGEzJSZSoBwHUiElRyyWNLCOgU3nOo65lZA+AO0kbzQWwXSpeW8U+nMXq2Ho3gZU8t5OL7pPO4w2WSD8lkreZqeMIyUA0eU+5mHMRW0eul7hwFZmi+kzpNOsYojQ/P7egM3mLixZSSJVuZWbOJgZrYmzg5hBLFUsvyzEc0CaqdkSe7joSkaOZOnULzIjYK08lnSYEgTIeoKdvIxlATkKSjNi4LAP577jceobc968Afu4a0RFqMQKe2u9efP7zMdIXMq51jEpOcOpdsYdwoHf6kORoDsCFksRfug8lgGruWE06iQUOOG0wmkbDPEkGn3EeNEvTclQMPR+5GgacR89RABqKRiRd/pwvsaWCp9J3Oc+9z9m/1J6SAg12jvkwAMx0A55AVe1LXq1GDFFagyzw71x+XO4K12sADJU6iebXCt660IjEmm9vl80kZLGmC3ApWajJVSz8GeLVyyoB7yWyRy1oGrIxEjjauEpbyTpvpy1qzgHnC4NyjlLwAI6la/+TCzECo6ISt4kmoLFU8t6QpF2j/y2SqgXP16kKfjHBPDUrIGbpUM6jqenAMO0KJ7VlzvaVSzWuyHVAlEmQHZ51XBjMQ0T5jUA3yUCb0Al8n10C00hblTtCocwdC4Xx0YEBEc88sIrXFUbIecUAFsW9XOi4vJwY93QlZIePGlRttej+kWRR3ZyEZsSx/V35wFOkWB7KiYXsJ1ku9Y+9bWleewtDhmQl+e805zTSUhKoLaHJHADjqiiAHc0Je0IjHQNW6L8ukzpOuVv0ZZI3HwbgFRe6aPj1c9+vt9TxYbe4erASBuV0PCupKjexJFAQE0An6dVbCfuy3lH3ZRKPfoOhVT1GBn1oMnq5UKm6VOfU877EFHO8awaoatvERKKOPOMPzsFkZME3MK6NdDX7ywU5gnME7UcvOokTSZEX0rjWlEbG0wEcL0FrUjzgXD68M//Ua6r6DGfSH9KzTfTmcwjqVWL77qtEOrrS3HSjFPUlGAtJFm9msL6MTM3P5J2ScO9LYryzSt+oTyUZUpT2kfwd+9DNMNalc+8C6CsgJhmof0TKaESMAQ/S812hsnZztXdLVjDFdXGl3DtzkwD8j4RKzQB805U4G7HOke/mEUjagXLPCgEvmIXlIRJRSj8hpGKpi3UGSGkw6diSBrz5XRTpAq7sFteFmhc6EISK0veAs0yxCmRCjSntDZjHXs2oYHwl4M2WtowKMsYhLezoHFDClQXyhSHSXFi5xaC+fWLbPAScMTEFlCKxl73orccxDtOA80I+7MZKCutNaTuzInnl4rjyqupBkZYMD97zUpaF88JrZPEO4wKuYBqnTaBDHeutTqncvdOcrLQ3hvvZTpXflmLMEFe1m0H1HEP7Mloi/aQjUK8SuqlCCkg5IXCTPsuhyvzJtWKkRKXqsJEzdIG9x/MWhP5nCbxDi+9xcvwGZ5czMeA9uC8NRsEW1hcKP2QS/wDQQnpPGvHcIyX7uKoK6r6Aqp12/0hiT9LuKKYAZCsy3uowUvKizREcwwber5hSvpusyySqZp44vE5SMn3MtXdkY95Hnh2aqvbaPy32oXXMe7zvOpo8X96Nmy4q83t2YPUXCVoU00IRVHEN6w6Ro8/6iR1LufrHQ1LVO6mScEu3zu7eAx1DlHEFsZS8+Vk9juPclybLb4jIl8j+Cu/FpB34XsZii+hxC4SRKZXgtSKGt6suzUO3u2C4QhbgShdn5tOEPEsVftG9dzdPzEErEsdxb3pm3SJNFiwSlfX67A3ElhKwlshEljDFa1TJ9TVolz5wYYsHb3GIJ4UC01cnyh0f2KUK+ixBqu1lueZhGc8oGU/aqaxKXSqks/v12oOAWFs689PSAgvanllkTa5hVvKovIaac9G8Zh6rxDk1B3CP3FdZnA9YyoyTgjyGKeMF+JBdDCVwQ92LiF7qNH8uBtDDv5l1oP7Txgh5ka/Uve8bt5WKfVGiMvRZN6AKXi62rtxV2Sa4FKsmM4UpNO4+3VzHRezNAtI7MW9wZl0uHrTr1/Ii4oF79cv1ELaRgDWs5i588vZ5iSTs/p/lBIBCDPlDKVPmnPTcQvPRkGTvFZSIfHYuPExv+xHDrGl8w/0SOrENboxpUdUKeV6OnazHHtCXbPbhFdc+nFhJjOTlYo5tYUdoBzqb52LOWUagtKHzAunYj2IW9njms3eSPck6iYsrvgdTNNORFJ/7XbnoX1XpKIpyoeZqZqeb2YlmdoyZNTazGmaWMrP1ZvaymT1uZm+aWXszG2lmveWWa8zsaTN7yMwWRFGUjnnmADN7y8xWmllrMysys15m1sXMCs3sSDk9y7+EmYXWkDyZ6yYzm2VmU6IoeiVuTgcVQCeN0IcyDKnFge+IoihHGmuQmQ3jZEEwF5rZk2a2MIqi7XKPWmZW18yamFkzMyvg505mdqyZteAzdKswsxznExE89dDlZrbIzKaa2ZwoijbvL3D7DaCTyATBzJLVKDSz08zsB2bWQyazwszuNLMHAmgAOprZOEpnHTOrLvtqMY+sMLMgpUneO+7N842U/qfMbH4URe9Utfj/MQBdQNnOzAab2SlUs7oxp2fMbLWZzTezv0RRtIR83EAzO9nMOlLyan2OIXxoZhso2UvN7FUzez2Kom1ujAkzy0VRhAPlF6KD8M/FEEURKIlNzawNJbKzmXXgd21GX2xmE6MoekImGlS3mZnVN7N6ZhaC7ZSZlZjZDgK3keBt8cBwPNGBkraDDuA+gtyUzqY9bVo3OoGXzOzaKIre3E+7HNHOHlBJq2z7J2/piq/RU8HVAAAAAElFTkSuQmCC';
const KEY='fleetMobile.v1';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const DEF={fuel:[],maint:[],veh:[],docs:[],stock:[],bk:null,set:{soc:'SARL M S EL ISRAA',sta:'',prest:'',carb:'Gasoil',saut:1500,seuilC:15,dj:30,du:7,prix:{'Gasoil':31,'Essence':47,'GPL-c':12},
  int:8000,tol:300,t1:1000,t2:500,huiles:['5W30','5W40','10W40','15W40','20W50'],types:['Vidange','Filtre à huile','Filtre à carburant','Filtre à air','Pneus','Batterie','Freins','Autre']}};
let S=JSON.parse(JSON.stringify(DEF)),memOnly=false,anC=null,lgC=null,myMats=null;
const isMine=m=>!myMats||myMats.has(key(m));
const DT=['Assurance','Contrôle technique','Carte grise','Vignette / Taxe','Autre'];
const FL=[['fh','Filtre à huile'],['fc','Filtre à carburant'],['fa','Filtre à air'],['fx','Autres filtres']];
const MOIS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];

/* ---------- utilitaires ---------- */
const pad=n=>String(n).padStart(2,'0');
const iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const today=()=>iso(new Date());
const nowHM=()=>{const d=new Date();return pad(d.getHours())+':'+pad(d.getMinutes())};
const fd=s=>s?s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4):'';
const fmt=(n,d=0)=>n==null||isNaN(n)?'':Number(n).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/[\u202f\u00a0]/g,' ');
const pn=s=>{s=String(s??'').replace(/[\s\u00a0\u202f]/g,'').replace(',','.');if(s==='')return null;const n=Number(s);return isFinite(n)?n:NaN};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nm=s=>String(s||'').toUpperCase().trim().replace(/\s+/g,' ');
const key=s=>nm(s).replace(/[\s\-_.\/]/g,'');
const putR=(c,old,r)=>{let i=c.indexOf(old);if(i<0)i=c.findIndex(x=>x.id===r.id);if(i>=0)c[i]=r;else c.push(r)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const sum=(a,f)=>a.reduce((t,r)=>t+(f(r)||0),0);
const sk=r=>r.date+' '+(r.heure||'00:00');
const aComp=()=>S.fuel.filter(r=>r.mnt==null);
const ordF=r=>sk(r)+' '+String(Math.round((+r.km||0)*10)).padStart(11,'0');
const ordM=r=>r.date+' '+String(Math.round(+r.km||0)).padStart(9,'0')+' '+(r.ts||0);
const lit=r=>r.lit!=null?r.lit:(r.mnt!=null&&r.prix?r.mnt/r.prix:null);
const isVid=t=>String(t||'').toLowerCase()==='vidange';
/* huile ajoutée entre deux vidanges : ne change jamais l'échéance */
const APT="Appoint d'huile",isApt=t=>/^appoint/i.test(String(t||'')),oilR=r=>isVid(r.type)||isApt(r.type),typL=()=>{const l=S.set.types.filter(t=>t!=='Panne'&&!isApt(t)),i=l.findIndex(isVid);l.splice(i+1,0,APT);return l};
const APC={n:'Baisse normale',f:'Fuite',r:'Après réparation',i:'Inconnue'};
const isPan=r=>r.type==='Panne',panOpen=r=>isPan(r)&&!r.rem;
const mLabT=r=>r.type==='Autre'&&r.op?r.op:isPan(r)&&r.op?'Panne : '+r.op:r.type;
const kmA=r=>!!r.kmAtt&&r.km==null;
const nextKm=r=>r.pkm!=null?r.pkm:(isVid(r.type)&&r.km!=null&&r.int?r.km+r.int:null);
const filtTxt=(r,sep)=>{const a=FL.filter(([k])=>r[k]).map(([,l])=>l);return a.length?a.join(sep||', '):'—'};
const daysTo=s=>{if(!s)return null;const a=new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10)),b=new Date();b.setHours(0,0,0,0);return Math.round((a-b)/864e5)};
const carbs=()=>Object.keys(S.set.prix);

function load(){
  try{const t=localStorage.getItem(KEY);if(t){const o=JSON.parse(t);
    S={...DEF,...o,set:{...DEF.set,...(o.set||{}),prix:{...DEF.set.prix,...((o.set||{}).prix||{})}}};
    for(const k of['fuel','maint','veh','docs','stock'])if(!Array.isArray(S[k]))S[k]=[]}}
  catch(e){memOnly=true}
  try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
}
function persist(){anC=lgC=null;try{localStorage.setItem(KEY,JSON.stringify(S));memOnly=false;return true}catch(e){memOnly=true;toast('Stockage indisponible : exportez vos données',true);return false}}
function save(){stZ();ancFix();const ok=persist();if(typeof schedule==='function')schedule();return ok}

/* ---------- modale / toast ---------- */
function ask(title,msg,btns,extra){return new Promise(res=>{
  $('#mdT').textContent=title;$('#mdM').textContent=msg;$('#mdX').innerHTML=extra||'';
  $('#mdB').innerHTML=btns.map((b,i)=>`<button type="button" class="${b[2]==='primary'?'primary':b[2]==='red'?'btn red':'btn'}" data-i="${i}">${esc(b[0])}</button>`).join('');
  const m=$('#modal');m.hidden=false;m._c=['cancel','no'].map(v=>btns.findIndex(b=>b[1]===v)).find(i=>i>=0)??btns.length-1;navSoon();
  m._no=()=>{const b=$('#mdB').querySelector(`[data-i="${m._c}"]`);if(b)b.click();else{m.hidden=true;navSoon();res({v:'no'})}};$('#mdC').onclick=m._no;m.onclick=e=>{if(e.target===m&&m._c<0)m._no()};m.querySelector('.sheet').scrollTop=0;
  $('#mdB').onclick=e=>{const b=e.target.closest('button');if(!b)return;const vals={};$$('#mdX input,#mdX select').forEach(i=>vals[i.id]=i.value);m.hidden=true;navSoon();res({v:btns[+b.dataset.i][1],...vals})};
  setTimeout(()=>{const i=$('#mdX input');(i||$('#mdB .primary')||$('#mdB button')).focus()},40)})}
let tT=null;
function toast(msg,bad,undo){const t=$('#toast');$('#tM').textContent=msg;t.className='toast'+(bad?' bad':'');t.hidden=false;
  const u=$('#tU');u.hidden=!undo;u.onclick=()=>{t.hidden=true;undo&&undo()};clearTimeout(tT);tT=setTimeout(()=>t.hidden=true,undo?6000:3200)}
const snapshot=()=>JSON.stringify({fuel:S.fuel,maint:S.maint,veh:S.veh,docs:S.docs,stock:S.stock});
const restore=s=>{const o=JSON.parse(s);S.fuel=o.fuel;S.maint=o.maint;S.veh=o.veh;S.docs=o.docs||[];S.stock=o.stock||[];save();renderAll()};


/* ---------- photos justificatives ---------- */
const BK='justificatifs',PHMAX=4;
const PH={p:null,open(){return this.p||(this.p=new Promise((res,rej)=>{try{const q=indexedDB.open('fleetMobile.ph',1);q.onupgradeneeded=()=>q.result.createObjectStore('ph');q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}}))},
  async run(m,f){const db=await this.open();return new Promise((res,rej)=>{const t=db.transaction('ph',m),q=f(t.objectStore('ph'));t.oncomplete=()=>res(q&&q.result);t.onerror=t.onabort=()=>rej(t.error)})},
  get(k){return this.run('readonly',s=>s.get(k))},put(k,v){return this.run('readwrite',s=>s.put(v,k))},del(k){return this.run('readwrite',s=>s.delete(k))},keys(){return this.run('readonly',s=>s.getAllKeys())},
  clear(){return this.run('readwrite',s=>s.clear())}};
/* ---------- numérisation : bords, redressement, nettoyage (tout sur le téléphone) ---------- */
function dsBox(s,w,h,r){const n=w*h,t=new Float32Array(n),o=new Float32Array(n);
  for(let y=0;y<h;y++){let a=0,b=y*w;for(let x=-r;x<=r;x++)a+=s[b+Math.min(w-1,Math.max(0,x))];for(let x=0;x<w;x++){t[b+x]=a/(2*r+1);a+=s[b+Math.min(w-1,x+r+1)]-s[b+Math.max(0,x-r)]}}
  for(let x=0;x<w;x++){let a=0;for(let y=-r;y<=r;y++)a+=t[Math.min(h-1,Math.max(0,y))*w+x];for(let y=0;y<h;y++){o[y*w+x]=a/(2*r+1);a+=t[Math.min(h-1,y+r+1)*w+x]-t[Math.max(0,y-r)*w+x]}}return o}
/* px : RGBA d'une petite copie (~360 px). Renvoie {q:[hg,hd,bd,bg],s:confiance} ou null */
function dsDetect(px,w,h){const n=w*h,C=[0,1,2].map(k=>{const a=new Float32Array(n);for(let i=0;i<n;i++)a[i]=px[i*4+k];return dsBox(a,w,h,1)}),
  G=new Float32Array(n),A=new Float32Array(n);let mx=0;
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=y*w+x;let bx=0,by=0,bm=0;for(const c of C){const gx=c[i+2]-c[i-2]+(c[i+2-w]-c[i-2-w]+c[i+2+w]-c[i-2+w])/2,gy=c[i+2*w]-c[i-2*w]+(c[i+2*w-1]-c[i-2*w-1]+c[i+2*w+1]-c[i-2*w+1])/2,m=gx*gx+gy*gy;if(m>bm){bm=m;bx=gx;by=gy}}G[i]=Math.sqrt(bm);A[i]=Math.atan2(by,bx);if(G[i]>mx)mx=G[i]}
  if(mx<14)return null;
  const smp=[];for(let i=0;i<n;i+=3)smp.push(G[i]);smp.sort((a,b)=>a-b);const thr=Math.max(8,Math.min(mx*.16,smp[Math.floor(smp.length*.8)]));
  const TH=180,D=Math.ceil(Math.hypot(w,h)),H=new Float32Array(TH*(2*D+1)),co=[],si=[];for(let t=0;t<TH;t++){co.push(Math.cos(t*Math.PI/TH));si.push(Math.sin(t*Math.PI/TH))}
  for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=y*w+x,g=G[i];if(g<thr)continue;
    const a=A[i],dx=Math.cos(a),dy=Math.sin(a),i1=Math.round(y+dy)*w+Math.round(x+dx),i2=Math.round(y-dy)*w+Math.round(x-dx);if(G[i1]>g||G[i2]>g)continue;
    let t0=Math.round(a*TH/Math.PI);const v=Math.min(1.3,.7+g/90);for(let d=-3;d<=3;d++){const t=((t0+d)%TH+TH)%TH;H[t*(2*D+1)+Math.round(x*co[t]+y*si[t])+D]+=v}}
  const peaks=cls=>{const c=[];for(let t=0;t<TH;t++){const vert=t<45||t>135;if(vert!==cls)continue;for(let r=0;r<=2*D;r++){const v=H[t*(2*D+1)+r];if(v>14)c.push([v,t,r-D])}}c.sort((a,b)=>b[0]-a[0]);
    const o=[];for(const p of c){const cx=w/2,cy=h/2;const pos=q=>cls?(q[2]-cy*si[q[1]])/co[q[1]]:(q[2]-cx*co[q[1]])/si[q[1]];
      if(o.some(q=>{const dt=Math.min(Math.abs(q[1]-p[1]),TH-Math.abs(q[1]-p[1]));return dt<9&&Math.abs(pos(q)-pos(p))<Math.min(w,h)*.022}))continue;o.push(p);if(o.length>=20)break}
    return o.map(p=>({t:p[1],r:p[2],p:cls?(p[2]-h/2*si[p[1]])/co[p[1]]:(p[2]-w/2*co[p[1]])/si[p[1]]})).sort((a,b)=>a.p-b.p)};
  const V=peaks(true),Z=peaks(false);
  /* les bords de l'image comptent comme côtés possibles (feuille qui dépasse) */
  V.unshift({t:0,r:1,p:1,e:1});V.push({t:0,r:w-2,p:w-2,e:1});Z.unshift({t:90,r:1,p:1,e:1});Z.push({t:90,r:h-2,p:h-2,e:1});
  const X=(a,b)=>{const d=co[a.t]*si[b.t]-si[a.t]*co[b.t];if(Math.abs(d)<.2)return null;return[(a.r*si[b.t]-b.r*si[a.t])/d,(co[a.t]*b.r-co[b.t]*a.r)/d]};
  const mem=new Map(),px3=(x,y,o)=>{x=Math.min(w-1,Math.max(0,Math.round(x)));y=Math.min(h-1,Math.max(0,Math.round(y)));const i=y*w+x;o[0]=C[0][i];o[1]=C[1][i];o[2]=C[2][i]},pi=[0,0,0],po=[0,0,0];
  const side=(a,b,cx,cy,e)=>{if(e)return{s:.76,l:0};const L=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.max(12,Math.min(60,Math.round(L/4))),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L,sg=((cx-a[0])*nx+(cy-a[1])*ny)>0?1:-1;let ok=0,li=0;
    for(let k=0;k<m;k++){const f=(k+.5)/m,x=a[0]+(b[0]-a[0])*f,y=a[1]+(b[1]-a[1])*f;let g=0;for(let d=-2;d<=2;d++){const X_=Math.round(x+nx*d),Y_=Math.round(y+ny*d);if(X_>1&&Y_>1&&X_<w-2&&Y_<h-2)g=Math.max(g,G[Y_*w+X_])}
      px3(x+nx*sg*5,y+ny*sg*5,pi);px3(x-nx*sg*5,y-ny*sg*5,po);const df=Math.abs(pi[0]-po[0])+Math.abs(pi[1]-po[1])+Math.abs(pi[2]-po[2]);
      if(g>7&&df>16)ok+=1;else if(g>7)ok+=.2;li+=Math.max(-60,Math.min(60,(pi[0]+pi[1]+pi[2]-po[0]-po[1]-po[2])/3))}
    return{s:ok/m,l:li/m}};
  let best=null;const M=3;
  for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){if(V[j].p-V[i].p<w*.18)continue;for(let k=0;k<Z.length;k++)for(let l=k+1;l<Z.length;l++){if(Z[l].p-Z[k].p<h*.18)continue;
    const ed=(V[i].e||0)+(V[j].e||0)+(Z[k].e||0)+(Z[l].e||0);if(ed>2)continue;
    const q=[X(V[i],Z[k]),X(V[j],Z[k]),X(V[j],Z[l]),X(V[i],Z[l])];if(q.some(p=>!p||p[0]<-M||p[1]<-M||p[0]>w+M||p[1]>h+M))continue;
    let ar=0;for(let a=0;a<4;a++){const b=(a+1)%4;ar+=q[a][0]*q[b][1]-q[b][0]*q[a][1]}ar=Math.abs(ar)/2/n;if(ar<.1)continue;
    let bad=false;for(let a=0;a<4;a++){const p=q[(a+3)%4],c=q[a],r=q[(a+1)%4],u=[p[0]-c[0],p[1]-c[1]],v=[r[0]-c[0],r[1]-c[1]],cs=(u[0]*v[0]+u[1]*v[1])/(Math.hypot(...u)*Math.hypot(...v)||1);if(Math.abs(cs)>.5)bad=true}if(bad)continue;
    const cx=(q[0][0]+q[2][0])/2,cy=(q[0][1]+q[2][1])/2,S=[[0,1,Z[k],k,i,j,'h'],[1,2,V[j],j,k,l,'v'],[2,3,Z[l],l,i,j,'H'],[3,0,V[i],i,k,l,'V']].map(([a,b,L,u,v1,v2,c])=>{const ky=c+u+','+v1+','+v2;let r=mem.get(ky);if(!r){r=side(q[a],q[b],cx,cy,L.e);mem.set(ky,r)}return r});
    const mn=Math.min(...S.map(s=>s.s)),av=(S[0].s+S[1].s+S[2].s+S[3].s)/4,li=S.reduce((a,s)=>a+Math.max(-20,Math.min(20,s.l)),0)/80;
    const sc=av*.6+mn*.4+li*.12+Math.sqrt(ar)*.5-ed*.03;if(!best||sc>best.sc)best={sc,q,s:av*.5+mn*.5,ar}}}
  if(!best||best.s<.5)return null;return{q:best.q.map(p=>[Math.min(w,Math.max(0,p[0])),Math.min(h,Math.max(0,p[1]))]),s:best.s,ar:best.ar}}
function dsSolve(A,b){const n=b.length;for(let i=0;i<n;i++){let p=i;for(let r=i+1;r<n;r++)if(Math.abs(A[r][i])>Math.abs(A[p][i]))p=r;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];for(let r=0;r<n;r++){if(r===i)continue;const f=A[r][i]/A[i][i];if(!f)continue;for(let c=i;c<n;c++)A[r][c]-=f*A[i][c];b[r]-=f*b[i]}}return b.map((v,i)=>v/A[i][i])}
/* proportions de la feuille d'après la perspective (A4 si très proche) */
function dsSize(q,max){const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);let W=Math.max(d(q[0],q[1]),d(q[3],q[2])),H=Math.max(d(q[0],q[3]),d(q[1],q[2]));const r=H/W;for(const t of[1.4142,.7071])if(Math.abs(r/t-1)<.125)H=W*t;const k=Math.min(1,max/Math.max(W,H));return[Math.max(8,Math.round(W*k)),Math.max(8,Math.round(H*k))]}
function dsWarp(src,sw,sh,q,W,H){const mxx=(q[0][0]+q[1][0]+q[2][0]+q[3][0])/4,myy=(q[0][1]+q[1][1]+q[2][1]+q[3][1])/4;q=q.map(p=>[p[0]+(mxx-p[0])*.013,p[1]+(myy-p[1])*.013]);const A=[],b=[],to=[[0,0],[W,0],[W,H],[0,H]];for(let i=0;i<4;i++){const[x,y]=to[i],[u,v]=q[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}
  const h=dsSolve(A,b),o=new Uint8ClampedArray(W*H*4);
  for(let y=0,p=0;y<H;y++)for(let x=0;x<W;x++,p+=4){const X=x+.5,Y=y+.5,z=h[6]*X+h[7]*Y+1;let u=(h[0]*X+h[1]*Y+h[2])/z-.5,v=(h[3]*X+h[4]*Y+h[5])/z-.5;u=u<0?0:u>sw-1.001?sw-1.001:u;v=v<0?0:v>sh-1.001?sh-1.001:v;
    const x0=u|0,y0=v|0,fx=u-x0,fy=v-y0,i=(y0*sw+x0)*4,j=i+sw*4,a=(1-fx)*(1-fy),b1=fx*(1-fy),c=(1-fx)*fy,d=fx*fy;
    o[p]=src[i]*a+src[i+4]*b1+src[j]*c+src[j+4]*d;o[p+1]=src[i+1]*a+src[i+5]*b1+src[j+1]*c+src[j+5]*d;o[p+2]=src[i+2]*a+src[i+6]*b1+src[j+2]*c+src[j+6]*d;o[p+3]=255}
  return o}
/* mode : 'c' couleur nette, 'g' gris, 'n' noir et blanc */
function dsClean(s,W,H,mode){const n=W*H,B=Math.max(8,Math.round(Math.max(W,H)/64)),bw=Math.ceil(W/B),bh=Math.ceil(H/B),bg=[0,1,2].map(()=>new Float32Array(bw*bh));
  const hi=new Uint32Array(256);
  for(let by=0;by<bh;by++)for(let bx=0;bx<bw;bx++){const x1=Math.min(W,bx*B+B),y1=Math.min(H,by*B+B);for(let k=0;k<3;k++){hi.fill(0);let c=0;for(let y=by*B;y<y1;y+=2)for(let x=bx*B;x<x1;x+=2){hi[s[(y*W+x)*4+k]]++;c++}let t=c*.12,v=255;while(v>0&&(t-=hi[v])>0)v--;bg[k][by*bw+bx]=v}}
  /* fermeture : une zone foncée (tampon, photo, en-tête) ne doit pas passer pour du papier */
  const ext=(a,r,f)=>{const o=new Float32Array(bw*bh),t=new Float32Array(bw*bh);for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let v=a[y*bw+x];for(let d=Math.max(0,x-r);d<=Math.min(bw-1,x+r);d++)v=f(v,a[y*bw+d]);t[y*bw+x]=v}for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let v=t[y*bw+x];for(let d=Math.max(0,y-r);d<=Math.min(bh-1,y+r);d++)v=f(v,t[d*bw+x]);o[y*bw+x]=v}return o};
  const R=5,cl=bg.map(a=>ext(ext(a,R,Math.max),R,Math.min));
  /* ombre douce et neutre : on suit la lumière réelle ; zone vraiment foncée ou colorée : on garde le papier autour */
  for(let i=0;i<bw*bh;i++){const r=[0,1,2].map(k=>bg[k][i]/Math.max(1,cl[k][i])),lo=Math.min(...r),df=Math.max(...r)-lo;let f=(.66-lo)/.18+(df-.07)/.07*(df>.07?1:0);f=f<0?0:f>1?1:f;for(let k=0;k<3;k++)bg[k][i]=bg[k][i]*(1-f)+cl[k][i]*f}
  for(let k=0;k<3;k++){bg[k]=dsBox(bg[k],bw,bh,1);for(let i=0;i<bw*bh;i++)bg[k][i]=Math.max(45,bg[k][i])}
  const o=new Uint8ClampedArray(n*4),L=new Float32Array(n),LO=mode==='c'?28:22,HI=mode==='c'?232:226;
  const lut=new Float32Array(1024);for(let i=0;i<1024;i++){const v=i/4;let t=(v-LO)/(HI-LO);t=t<0?0:t>1?1:t;lut[i]=255*(t*.55+t*t*(3-2*t)*.45)}
  for(let y=0;y<H;y++){const gy=Math.min(bh-1,Math.max(0,(y+.5)/B-.5)),y0=Math.min(bh-1,gy|0),y1=Math.min(bh-1,y0+1),fy=gy-y0;
    for(let x=0;x<W;x++){const gx=Math.min(bw-1,Math.max(0,(x+.5)/B-.5)),x0=gx|0,x1=Math.min(bw-1,x0+1),fx=gx-x0,p=(y*W+x)*4,a=y0*bw+x0,b=y0*bw+x1,c=y1*bw+x0,d=y1*bw+x1,w0=(1-fx)*(1-fy),w1=fx*(1-fy),w2=(1-fx)*fy,w3=fx*fy;
      let r=s[p]*248/(bg[0][a]*w0+bg[0][b]*w1+bg[0][c]*w2+bg[0][d]*w3),g=s[p+1]*248/(bg[1][a]*w0+bg[1][b]*w1+bg[1][c]*w2+bg[1][d]*w3),l=s[p+2]*248/(bg[2][a]*w0+bg[2][b]*w1+bg[2][c]*w2+bg[2][d]*w3);
      r=r>255?255:r;g=g>255?255:g;l=l>255?255:l;L[y*W+x]=.3*r+.59*g+.11*l;
      if(mode==='c'){o[p]=lut[r*4|0];o[p+1]=lut[g*4|0];o[p+2]=lut[l*4|0];o[p+3]=255}}}
  /* netteté légère */
  const bl=dsBox(L,W,H,1);
  if(mode==='c'){for(let i=0;i<n;i++){const d=(L[i]-bl[i])*.7;if(d>1.5||d<-1.5){const p=i*4;o[p]=o[p]+d;o[p+1]=o[p+1]+d;o[p+2]=o[p+2]+d}}}
  else if(mode==='g'){for(let i=0;i<n;i++){const v=L[i]+(L[i]-bl[i])*.7,p=i*4;o[p]=o[p+1]=o[p+2]=lut[Math.max(0,Math.min(1023,v*4|0))];o[p+3]=255}}
  else{const mean=dsBox(L,W,H,Math.max(8,Math.round(Math.max(W,H)/70)));for(let i=0;i<n;i++){const t=Math.min(212,Math.max(95,mean[i]*.86)),v=127+(L[i]+(L[i]-bl[i])*.8-t)*7,p=i*4;o[p]=o[p+1]=o[p+2]=v<0?0:v>255?255:v;o[p+3]=255}}
  dsSpeck(o,L,W,H);
  /* liseré foncé resté au bord après la coupe */
  const edge=(len,cross,at)=>{const m=Math.max(3,Math.round(cross*.014));let last=-1;for(let e=0;e<m;e++){let d=0,c=0;for(let u=0;u<len;u+=3){c++;if(L[at(u,e)]<150)d++}if(d/c>.4)last=e}if(last>=0)for(let e=0;e<=Math.min(m,last+2);e++)for(let u=0;u<len;u++){const p=at(u,e)*4;o[p]=o[p+1]=o[p+2]=255}};
  edge(W,H,(u,e)=>e*W+u);edge(W,H,(u,e)=>(H-1-e)*W+u);edge(H,W,(u,e)=>u*W+e);edge(H,W,(u,e)=>u*W+W-1-e);return o}
/* points isolés seulement : jamais ceux proches d'une lettre (points arabes, accents, virgules) */
function dsSpeck(o,L,W,H){const n=W*H,k=Math.max(W,H)/1600,mxA=Math.max(5,Math.round(24*k*k)),gap=Math.round(20*k),id=new Int32Array(n),st=[],sm=[],ar=[0];let c=0;
  const dark=i=>L[i]<205;
  for(let i=0;i<n;i++){if(id[i]||!dark(i))continue;c++;id[i]=c;st.length=0;st.push(i);const px=[];let a=0;while(st.length){const j=st.pop();a++;if(px.length<=mxA)px.push(j);const x=j%W,y=j/W|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=W||Y>=H)continue;const m=Y*W+X;if(!id[m]&&dark(m)){id[m]=c;st.push(m)}}}ar[c]=a;if(a<=mxA)sm.push([c,px])}
  let rm=0;for(const[q,px]of sm){const x=px[0]%W,y=px[0]/W|0;let near=false;for(let Y=Math.max(0,y-gap);Y<=Math.min(H-1,y+gap)&&!near;Y++)for(let X=Math.max(0,x-gap);X<=Math.min(W-1,x+gap);X++){const m=id[Y*W+X];if(m&&m!==q){near=true;break}}
    if(near)continue;rm++;for(const j of px){const X=j%W,Y=j/W|0;for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){const a=X+dx,b=Y+dy;if(a<0||b<0||a>=W||b>=H)continue;const p=(b*W+a)*4;o[p]=o[p+1]=o[p+2]=255}}}return rm}
/* fenêtre de numérisation. Renvoie un Blob JPEG, ou null si la personne annule */
const DSM=[['c','Couleur nette'],['o','Original'],['g','Gris'],['n','Noir et blanc']];
const DSR='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8 8 0 1 0-2.3 6.3"/><path d="M20 5v6h-6"/></svg>';
async function dsLoad(f){const u=URL.createObjectURL(f);try{const im=await new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ko(new Error('image illisible'));i.src=u});
  const k=Math.min(1,2400/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));c.getContext('2d',{willReadFrequently:true}).drawImage(im,0,0,c.width,c.height);return c}finally{URL.revokeObjectURL(u)}}
function dsTurn(c){const o=document.createElement('canvas');o.width=c.height;o.height=c.width;const x=o.getContext('2d',{willReadFrequently:true});x.translate(o.width,0);x.rotate(Math.PI/2);x.drawImage(c,0,0);return o}
function dsFind(c){const k=360/Math.max(c.width,c.height),s=document.createElement('canvas');s.width=Math.max(8,Math.round(c.width*k));s.height=Math.max(8,Math.round(c.height*k));const x=s.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(c,0,0,s.width,s.height);
  let r=null;try{r=dsDetect(x.getImageData(0,0,s.width,s.height).data,s.width,s.height)}catch(e){}return r&&r.q.map(p=>[p[0]/s.width,p[1]/s.height])}
const dsJpg=(c,q)=>new Promise((ok,ko)=>c.toBlob(b=>b?ok(b):ko(new Error('compression impossible')),'image/jpeg',q));
const dsPause=()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,20)));
async function dsScan(file,opt={}){const src0=await dsLoad(file);let src=src0,mode=opt.plain?'o':'c',q,auto,turn=0;
  const full=()=>[[0,0],[1,0],[1,1],[0,1]],near=()=>[[.06,.06],[.94,.06],[.94,.94],[.06,.94]];
  const v=document.createElement('div');v.className='dsc';v.setAttribute('role','dialog');v.setAttribute('aria-label','Numériser');
  v.innerHTML=`<div class="dt"><button type="button" data-a="x" aria-label="Annuler">✕</button><b></b><button type="button" data-a="raw">Sans retouche</button></div>
  <div class="dv"><canvas></canvas><svg><path class="m"/><path class="q"/></svg><canvas class="lp" width="132" height="132" hidden></canvas><div class="dw" hidden><i></i><span>Traitement…</span></div></div>
  <p class="dh" aria-live="polite"></p><div class="dm" hidden>${DSM.map(m=>`<button type="button" data-m="${m[0]}">${m[1]}</button>`).join('')}</div>
  <div class="db"><button type="button" data-a="l"></button><button type="button" data-a="r">${DSR}<span>Pivoter</span></button><button type="button" class="ok" data-a="ok"></button></div>`;
  document.body.appendChild(v);navSoon();
  const E=s=>v.querySelector(s),st=E('.dv'),cv=E('canvas'),sv=E('svg'),lp=E('.lp'),W=(t)=>{E('.dw').hidden=!t};
  let step=1,box={x:0,y:0,w:1,h:1},warp=null,WH=null,out=null,busy=false,cache={};
  const fit=(w,h)=>{const r=st.getBoundingClientRect(),p=step===1?18:4,k=Math.min((r.width-2*p)/w,(r.height-2*p)/h);box={w:w*k,h:h*k,x:(r.width-w*k)/2,y:(r.height-h*k)/2};cv.style.cssText=`left:${box.x}px;top:${box.y}px;width:${box.w}px;height:${box.h}px`;sv.setAttribute('viewBox',`0 0 ${r.width} ${r.height}`)};
  const P=i=>[box.x+q[i][0]*box.w,box.y+q[i][1]*box.h],mid=i=>{const a=P(i),b=P((i+1)%4);return[(a[0]+b[0])/2,(a[1]+b[1])/2]};
  const quad=()=>{const l=[0,1,2,3].map(P).map(p=>p.map(z=>z.toFixed(1)).join(' '));E('svg .q').setAttribute('d','M'+l.join('L')+'Z');E('svg .m').setAttribute('d',`M${box.x} ${box.y}h${box.w}v${box.h}h${-box.w}Z M`+l.join('L')+'Z');
    sv.querySelectorAll('circle,rect').forEach(e=>e.remove());const N='http://www.w3.org/2000/svg';for(let i=0;i<4;i++){const p=P(i),c=document.createElementNS(N,'circle');c.setAttribute('cx',p[0]);c.setAttribute('cy',p[1]);c.setAttribute('r',11);c.dataset.i=i;sv.appendChild(c);
      const m=mid(i),n=P((i+1)%4),g=document.createElementNS(N,'rect');g.setAttribute('x',-13);g.setAttribute('y',-4);g.setAttribute('width',26);g.setAttribute('height',8);g.setAttribute('rx',4);g.setAttribute('transform',`translate(${m[0]} ${m[1]}) rotate(${Math.atan2(n[1]-p[1],n[0]-p[0])*180/Math.PI})`);sv.appendChild(g)}};
  const show1=()=>{step=1;E('.dt b').textContent=opt.n||'Bords du document';E('.dm').hidden=true;sv.style.display='';E('[data-a=raw]').hidden=false;E('[data-a=l]').textContent=isFull()?'Trouver les bords':'Page entière';E('[data-a=ok]').textContent='Suivant';
    E('.dh').textContent=auto?'Bords trouvés : corrigez les coins si besoin.':'Placez les 4 coins sur les bords du document.';
    const k=Math.min(1,1400/Math.max(src.width,src.height));cv.width=Math.round(src.width*k);cv.height=Math.round(src.height*k);cv.getContext('2d').drawImage(src,0,0,cv.width,cv.height);fit(src.width,src.height);quad()};
  const isFull=()=>q.every((p,i)=>Math.hypot(p[0]-full()[i][0],p[1]-full()[i][1])<.02);
  const cvx=q=>{let s=0;for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],c=q[(i+2)%4],z=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(z)<.002)return false;if(s&&Math.sign(z)!==s)return false;s=Math.sign(z)}return s>0};
  const render=async()=>{W(1);await dsPause();let o=cache[mode];if(!o){o=mode==='o'?warp:dsClean(warp,WH[0],WH[1],mode);cache[mode]=o}
    let c=document.createElement('canvas');c.width=WH[0];c.height=WH[1];c.getContext('2d').putImageData(new ImageData(o,WH[0],WH[1]),0,0);for(let i=0;i<turn;i++)c=dsTurn(c);out=c;
    cv.width=c.width;cv.height=c.height;cv.getContext('2d').drawImage(c,0,0);fit(c.width,c.height);v.querySelectorAll('.dm button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===mode));W(0)};
  const show2=async()=>{step=2;sv.style.display='none';E('.dt b').textContent=opt.n||'Aperçu';E('.dm').hidden=false;E('[data-a=raw]').hidden=true;E('[data-a=l]').textContent='Bords';E('[data-a=ok]').textContent='Valider';
    E('.dh').textContent='Vérifiez que tout est lisible avant de valider.';W(1);await dsPause();cache={};turn=0;const p=q.map(p=>[p[0]*src.width,p[1]*src.height]);
    if(isFull()){const k=Math.min(1,1600/Math.max(src.width,src.height));WH=[Math.round(src.width*k),Math.round(src.height*k)];const c=document.createElement('canvas');c.width=WH[0];c.height=WH[1];const x=c.getContext('2d',{willReadFrequently:true});x.imageSmoothingQuality='high';x.drawImage(src,0,0,WH[0],WH[1]);warp=x.getImageData(0,0,WH[0],WH[1]).data}
    else{WH=dsSize(p,1600);warp=dsWarp(src.getContext('2d',{willReadFrequently:true}).getImageData(0,0,src.width,src.height).data,src.width,src.height,p,WH[0],WH[1])}
    await render()};
  /* déplacement des coins et des côtés, avec loupe */
  let g=null;const loupe=(x,y)=>{lp.hidden=false;const k=src.width/box.w,r=22*k,X=(x-box.x)*k,Y=(y-box.y)*k,c=lp.getContext('2d');c.fillStyle='#0b1220';c.fillRect(0,0,132,132);c.drawImage(src,X-r,Y-r,2*r,2*r,0,0,132,132);c.strokeStyle='#22c55e';c.lineWidth=2;c.beginPath();c.moveTo(66,46);c.lineTo(66,86);c.moveTo(46,66);c.lineTo(86,66);c.stroke();lp.classList.toggle('rt',x<st.clientWidth/2)};
  st.addEventListener('pointerdown',e=>{if(step!==1||busy)return;const r=st.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b=null;for(let i=0;i<4;i++){const p=P(i),d=Math.hypot(p[0]-x,p[1]-y);if(d<44&&(!b||d<b.d))b={d,c:i}}
    if(!b)for(let i=0;i<4;i++){const p=mid(i),d=Math.hypot(p[0]-x,p[1]-y);if(d<34&&(!b||d<b.d))b={d,s:i}}if(!b)return;e.preventDefault();g={...b,x,y,q:q.map(p=>[...p]),id:e.pointerId};try{st.setPointerCapture(e.pointerId)}catch(_){}if(g.c!=null)loupe(...P(g.c))});
  st.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const r=st.getBoundingClientRect(),dx=(e.clientX-r.left-g.x)/box.w,dy=(e.clientY-r.top-g.y)/box.h,n=g.q.map(p=>[...p]),mv=i=>{n[i]=[Math.min(1,Math.max(0,g.q[i][0]+dx)),Math.min(1,Math.max(0,g.q[i][1]+dy))]};if(g.c!=null)mv(g.c);else{mv(g.s);mv((g.s+1)%4)}if(cvx(n)){q=n;auto=false;quad();if(g.c!=null)loupe(...P(g.c))}});
  const end=()=>{if(!g)return;g=null;lp.hidden=true;E('[data-a=l]').textContent=isFull()?'Trouver les bords':'Page entière'};st.addEventListener('pointerup',end);st.addEventListener('pointercancel',end);
  const rs=()=>{if(step===1){fit(src.width,src.height);quad()}else if(out)fit(out.width,out.height)};addEventListener('resize',rs);
  const start=()=>{const d=opt.plain?null:dsFind(src);auto=!!d;q=d||(opt.plain?full():near())};
  start();show1();if(opt.plain)E('.dh').textContent='Photo entière. Pour une facture, touchez « Trouver les bords ».';
  return new Promise((ok,ko)=>{const fin=r=>{removeEventListener('resize',rs);v.remove();src0.width=src.width=1;navSoon();ok(r)};
    v._close=()=>{if(busy)return navSoon();if(step===2){show1();navSoon()}else fin(null)};
    v.addEventListener('click',async e=>{const m=e.target.closest('[data-m]'),a=e.target.closest('[data-a]');if(busy||(!m&&!a))return;busy=true;try{
      if(m){mode=m.dataset.m;await render()}
      else switch(a.dataset.a){case'x':busy=false;return fin(null);
        case'raw':{W(1);await dsPause();const k=Math.min(1,1600/Math.max(src.width,src.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(src.width*k));c.height=Math.max(1,Math.round(src.height*k));c.getContext('2d').drawImage(src,0,0,c.width,c.height);return fin(await dsJpg(c,.74))}
        case'l':if(step===2){show1();break}if(isFull()){const d=dsFind(src);auto=!!d;q=d||near();if(!d)toast('Bords non trouvés : placez les coins à la main',true);if(d&&mode==='o')mode='c'}else{q=full();auto=false}show1();if(isFull())E('.dh').textContent='Photo entière, sans coupe.';break;
        case'r':if(step===1){src=dsTurn(src);q=[3,0,1,2].map(i=>[1-q[i][1],q[i][0]]);show1()}else{turn=(turn+1)%4;await render()}break;
        case'ok':if(step===1){await show2();break}W(1);return fin(await dsJpg(out,mode==='n'?.7:.76))}
    }catch(x){W(0);toast('Traitement impossible : '+(x&&x.message||x),true);if(step===2)show1()}finally{busy=false}})})}
const phU=new Map();
function phSrc(kind,id,k){if(phU.has(k))return phU.get(k);
  const p=(async()=>{let e=null;try{e=await PH.get(k)}catch(x){}
    if(!e&&user&&sb&&navigator.onLine&&id){try{const{data,error}=await sb.storage.from(BK).download(`${kind}/${id}/${k}.jpg`);if(!error&&data){e={b:data,up:1,t:Date.now()};try{await PH.put(k,e)}catch(x){}}}catch(x){}}
    return e?URL.createObjectURL(e.b):null})();
  phU.set(k,p);p.then(u=>{if(!u)phU.delete(k)});return p}
const ICC='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
const ICG='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/></svg>';
const ICP='<svg class="ico" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-label="photo"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
function phMount(box,label,plain){box.innerHTML=`<span class="lab">${label}</span><div class="pht"></div><div class="phb"><label>${ICC}<input type="file" accept="image/*" capture="environment" hidden>Photo</label><label>${ICG}<input type="file" accept="image/*" multiple hidden>Galerie</label></div>`;
  box._st={kind:'',id:null,keys:[],add:[]};
  box.addEventListener('change',async e=>{const i=e.target;if(i.type!=='file')return;const st=box._st,fs=[...i.files];i.value='';
    if(box._bz)return;box._bz=1;let z=0;for(const f of fs){z++;if(st.keys.length>=PHMAX){toast(`${PHMAX} photos au maximum`,true);break}
      try{const b=await dsScan(f,{plain,n:fs.length>1?`Photo ${z} sur ${fs.length}`:''});if(!b)continue;if(box._st!==st||!box.isConnected){toast('Photo non enregistrée : la fiche a changé',true);break}const k=uid();await PH.put(k,{b,up:0,t:Date.now()});st.keys.push(k);st.add.push(k)}catch(x){toast('Photo impossible : '+(x&&x.message||x),true)}}
    box._bz=0;if(box._st===st)phDraw(box)});
  box.addEventListener('click',e=>{const x=e.target.closest('[data-rm]');if(x){const st=box._st,k=x.dataset.rm;st.keys=st.keys.filter(y=>y!==k);if(st.add.includes(k)){st.add=st.add.filter(y=>y!==k);PH.del(k).catch(()=>{})}phDraw(box);return}
    const im=e.target.closest('.th img');if(im&&im.getAttribute('src'))phView(im.src)})}
function phDraw(box,ro){const st=box._st,t=box.querySelector('.pht');if(ro!==undefined)st.ro=ro;
  t.innerHTML=st.keys.map(k=>`<span class="th" data-k="${esc(k)}"><img alt="Photo justificative">${st.ro?'':`<button type="button" class="x" data-rm="${esc(k)}" aria-label="Retirer la photo">×</button>`}</span>`).join('');
  box.querySelector('.phb').hidden=!!st.ro||st.keys.length>=PHMAX;
  for(const k of st.keys)phSrc(st.kind,st.id,k).then(u=>{const s=t.querySelector(`[data-k="${CSS.escape(k)}"]`);if(!s)return;if(u)s.querySelector('img').src=u;else s.classList.add('na')})}
function phSet(box,kind,id,keys,ro){box._st={kind,id,keys:[...(keys||[])],add:[],ro:!!ro};phDraw(box)}
function phDiscard(box){const st=box&&box._st;if(st){for(const k of st.add)PH.del(k).catch(()=>{});st.add=[]}}
function phTake(box){const st=box._st;st.add=[];return[...st.keys]}
function phView(src){const v=document.createElement('div');v.className='phv';v.innerHTML='<div class="pb"><button type="button">Fermer</button></div><img alt="Photo justificative">';v.querySelector('img').src=src;
  v.onclick=e=>{if(e.target.tagName!=='IMG'){v.remove();navSoon()}};document.body.appendChild(v);navSoon()}
async function phUpload(){for(const[k,c]of[['mf','fuel'],['mm','maint'],['md','docs']])for(const r of S[c]){if(!r.ph||!r.ph.length||!canEdit(r))continue;
  for(const p of r.ph){let e;try{e=await PH.get(p)}catch(x){return}if(!e||e.up||(e.ko||0)>=3)continue;
    const{error}=await sb.storage.from(BK).upload(`${k}/${r.id}/${p}.jpg`,e.b,{contentType:'image/jpeg',upsert:false});
    if(error&&!/exist|duplicate/i.test(error.message||'')&&String(error.statusCode||error.status||'')!=='409'){if(isNet(error))throw error;e.ko=(e.ko||0)+1}else e.up=1;
    try{await PH.put(p,e)}catch(x){}}}}
async function phGC(){try{const used=new Set();for(const c of['fuel','maint','docs'])for(const r of S[c])for(const p of r.ph||[])used.add(p);
  for(const k of await PH.keys()){if(used.has(k))continue;const e=await PH.get(k);if(e&&(e.up||Date.now()-(e.t||0)>864e5))await PH.del(k)}}catch(e){}}

/* ---------- véhicules ---------- */
const findVeh=m=>S.veh.find(v=>key(v.mat)===key(m))||ancDe(m);
/* marque et modèle : écriture unique (Toyota Hilux), choix dans une liste */
const MB={Toyota:['Coaster','Hiace','Hilux','Hilux Revo','Fortuner','Land Cruiser','Corolla','Yaris'],Fiat:['Doblo','Tipo','Titano','Ducato','Scudo','500'],Peugeot:['Expert','Partner','Boxer','208','301','2008','3008'],Tata:['Xenon','Xenon XT'],Higer:[],Hyundai:['Elantra','Accent','i10','i20','H1','Tucson'],Renault:['Clio','Symbol','Kangoo','Express','Trafic','Master'],'Citroën':['Berlingo','Jumpy','Jumper','C3'],Isuzu:['D-Max','NPR'],Mitsubishi:['L200','Pajero'],Nissan:['Navara','Patrol'],Ford:['Ranger','Transit'],Volkswagen:['Caddy','Golf','Transporter'],'Mercedes-Benz':['Sprinter','Actros','Vito'],Kia:['Picanto','Rio','K2700'],Chevrolet:['Aveo','Optra'],Dacia:['Logan','Sandero','Duster'],Skoda:['Octavia'],Seat:['Ibiza'],Iveco:['Daily'],Hino:[],MAN:[],DFSK:[],JAC:[],Chery:[],Geely:[],Opel:[],'Land Rover':['Defender'],'Great Wall':['Wingle'],JMC:[],Hafei:[],Suzuki:['Alto','Swift']};
const MW=new Map();for(const[b,l]of Object.entries(MB))for(const w of[b,...l].flatMap(x=>x.split(' ')))MW.set(key(w),w);
for(const w of['XT','4x4','GX','TDI','HDI','BMW','GMC','BYD','MG','FAW'])MW.set(key(w),w);for(const[a,b]of[['HYNDAI','Hyundai'],['HUNDAI','Hyundai'],['HYUNDAY','Hyundai'],['TOYOTTA','Toyota'],['PEUGOT','Peugeot'],['DMAX','D-Max'],['MERCEDES','Mercedes-Benz'],['VW','Volkswagen'],['CITROEN','Citroën']])MW.set(a,b);
const modF=t=>{t=String(t||'').trim().replace(/\s+/g,' ');if(!t)return'';const o=t.split(' ').map(w=>MW.get(key(w))||(/\d/.test(w)?w.toUpperCase():w.charAt(0).toUpperCase()+w.slice(1).toLowerCase())).join(' ').replace(/^Toyota Revo\b/,'Toyota Hilux Revo');return o};
const modOf=m=>{const v=findVeh(m);return modF(v&&v.mod)};
function modS(t){t=modF(t);const b=mpB().filter(x=>t===x||t.startsWith(x+' ')).sort((a,c)=>c.length-a.length)[0]||t.split(' ')[0]||'';return[b,t.slice(b.length).trim()]}
const mpUsed=()=>{const m=new Map();for(const v of S.veh){const t=modF(v.mod);if(t)m.set(t,(m.get(t)||0)+1)}return m};
const mpB=()=>{const u=[...mpUsed()].sort((a,b)=>b[1]-a[1]),k=Object.keys(MB),o=[];for(const[t]of u){const b=k.filter(x=>t===x||t.startsWith(x+' ')).sort((a,c)=>c.length-a.length)[0]||t.split(' ')[0];if(!o.includes(b))o.push(b)}return[...o,...k.filter(x=>!o.includes(x)).sort((a,b)=>a.localeCompare(b))]};
const mpM=b=>[...new Set([...[...mpUsed()].sort((x,y)=>y[1]-x[1]).map(x=>x[0]).filter(t=>t.startsWith(b+' ')).map(t=>t.slice(b.length+1)),...(MB[b]||[])])];
const mpO=(l,v,none,oth)=>`<option value="">${none}</option>`+l.map(x=>`<option${x===v?' selected':''}>${esc(x)}</option>`).join('')+`<option value="*">${oth}</option>`;
function mpHtml(id,t){const[b,m]=modS(t);return`<div class="row2 mp" id="${id}"><div class="fld"><label for="${id}B">Marque</label><select id="${id}B">${mpO(mpB(),b,'Choisir…','Autre marque…')}</select><input id="${id}Bt" autocomplete="off" placeholder="Nom de la marque" aria-label="Nom de la marque" hidden style="margin-top:8px"></div>
  <div class="fld"><label for="${id}M">Modèle</label><select id="${id}M">${mpO(m&&!mpM(b).includes(m)?[m,...mpM(b)]:mpM(b),m,'Non précisé','Autre modèle…')}</select><input id="${id}Mt" autocomplete="off" placeholder="Nom du modèle" aria-label="Nom du modèle" hidden style="margin-top:8px"></div></div>`}
document.addEventListener('change',e=>{const w=e.target.closest('.mp');if(!w||e.target.tagName!=='SELECT')return;const i=w.id,b=$(`#${i}B`),m=$(`#${i}M`),bt=$(`#${i}Bt`),mt=$(`#${i}Mt`);
  if(e.target===b){const o=b.value==='*';bt.hidden=!o;m.innerHTML=mpO(o||!b.value?[]:mpM(b.value),'','Non précisé','Autre modèle…');if(o){m.value='*';bt.focus()}mt.hidden=m.value!=='*';if(!o)mt.value=''}
  else{mt.hidden=m.value!=='*';if(!mt.hidden)mt.focus()}});
const mpVal=(a,i)=>{const b=a[i+'B']==='*'?a[i+'Bt']:a[i+'B'],m=a[i+'M']==='*'?a[i+'Mt']:a[i+'M'];return modF([b,b?m:''].filter(Boolean).join(' '))};
/* huile / quantité / intervalle : fiche du véhicule > sa dernière vidange > même modèle */
const nOil=h=>nm(h).replace(/^0(\d)W/,'$1W');
/* quantité sans filtre à huile : le filtre ajoute toujours un demi-litre */
const bQ=r=>r.fh?Math.max(.5,Math.round((+r.qte-OILF())*100)/100):+r.qte;
/* même modèle, deux moteurs : litres d'huile sans filtre selon le nombre de cylindres. v.cyl, sinon le dernier choix fait à la saisie */
const CYL_={'Toyota Coaster':{4:5.5,6:8}},cylT=m=>CYL_[modOf(m)]||null;
function cylOf(m){const T=cylT(m);if(!T)return null;const v=findVeh(m);if(v&&T[v.cyl])return+v.cyl;const r=recsM(m).filter(x=>T[x.cyl]).pop();return r?+r.cyl:null}
const cylQ=m=>{const c=cylOf(m);return c?cylT(m)[c]:null};
function modRef(m){const k=modOf(m);if(!k)return null;const T={huile:new Map(),qte:new Map(),int:new Map()};let n=0;
  for(const v of S.veh){if(modF(v.mod)!==k||key(v.mat)===key(m))continue;const l=recsM(v.mat).filter(r=>isVid(r.type)).reverse();let any=0;
    for(const f in T){let x=v[f]||(f==='qte'?cylQ(v.mat):null);if(x==null||x===''){const r=l.find(r=>r[f]!=null&&r[f]!=='');x=r?f==='qte'?bQ(r):r[f]:null}if(x!=null&&x!==''){if(f==='huile')x=nOil(x);T[f].set(x,(T[f].get(x)||0)+1);any=1}}n+=any}
  if(!n)return null;const o={n,mod:k};for(const f in T)o[f]=[...T[f]].sort((a,b)=>b[1]-a[1]);return o}
function vRef(m){const v=findVeh(m)||{},l=recsM(m).filter(r=>isVid(r.type)).reverse(),mr=modRef(m),o={mr};
  for(const f of['huile','qte','int']){let x=v[f],s='v';if((x==null||x==='')&&f==='qte'&&(x=cylQ(m))!=null)s='c';if(x==null||x===''){const r=l.find(r=>r[f]!=null&&r[f]!=='');x=r?f==='qte'?bQ(r):r[f]:null;s='l';
      if(x==null){const c=mr?mr[f]:[];if(c.length===1||(f==='int'&&c.length)){x=c[0][0];s='m'}else{x=null;s=c.length?'?':''}}}
    o[f]={x:f==='huile'&&x?nOil(x):x,s}}
  return o}
/* chauffeurs : deux équipes, rotation 28 jours */
const ROT=28;
const addD=(d,n)=>{const x=dObj(d);x.setDate(x.getDate()+n);return iso(x)};
const drvL=v=>v&&v.drv?v.drv.map((d,i)=>({...d,i})).filter(d=>d.n):v&&v.cond?[{n:v.cond,t:'',i:0}]:[];
function rotAt(v,day){const a=v&&v.rel;if(!a||!a.length||drvL(v).length<2)return null;let k=a[0];for(const x of a)if(x.d<=day)k=x;
  const q=Math.floor(dDiff(k.d,day)/ROT),w=(((k.w+q)%2)+2)%2,since=addD(k.d,q*ROT),next=addD(since,ROT);return{w,since,next,left:dDiff(day,next)}}
function drvAt(v,day){const l=drvL(v);if(l.length<2)return l.length?l[0].n:'';const r=rotAt(v,day);return r?v.drv[r.w].n:''}
const drvOf=r=>r.drv||drvAt(findVeh(r.mat),r.date);
const condT=v=>{const l=drvL(v);if(l.length<2)return l.length?l[0].n:'';return drvAt(v,today())||l.map(d=>d.n).join(' / ')};
const setRel=(v,d,w)=>{v.rel=(v.rel||[]).filter(x=>x.d<d).concat({d,w}).slice(-60)};
const telN=t=>{t=String(t||'').replace(/[^\d+]/g,'');return/^[5-7]\d{8}$/.test(t)?'0'+t:t};
const telF=t=>/^0\d{9}$/.test(t)?t.replace(/(\d{4})(\d\d)(\d\d)(\d\d)/,'$1 $2 $3 $4'):t;
function allMats(){const m=new Map();for(const v of S.veh)m.set(key(v.mat),v.mat);for(const r of[...S.fuel,...S.maint])if(!m.has(key(r.mat)))m.set(key(r.mat),r.mat);if(myMats)for(const k of myMats)if(!m.has(k))m.set(k,k);return[...m.values()].filter(isMine)}
function kmAct(m,exF,exM){let k=null,d=null;const up=(km,dt)=>{if(km!=null&&!isNaN(km)&&(k==null||km>k)){k=km;d=dt}};
  for(const r of S.fuel)if(r.id!==exF&&key(r.mat)===key(m))up(r.km,r.date);
  for(const r of S.maint)if(r.id!==exM&&key(r.mat)===key(m))up(r.km,r.date);
  const v=findVeh(m);if(v)up(v.km,v.kmDate);return{km:k,date:d}}
/* kilometrage impossible = refuse ; saut inhabituel = a retaper. {e:message} refuse, {no:1} a corriger, {} correct */
const KMX=2e6;
function kmNb(m,date,ex){let p=null,n=null;const up=(km,dt)=>{if(km==null||isNaN(km)||!dt||km>=KMX)return;if(dt<=date){if(!p||km>p.km)p={km,date:dt}}else if(!n||km<n.km)n={km,date:dt}};
  for(const r of[...S.fuel,...S.maint])if(r.id!==ex&&key(r.mat)===key(m))up(r.km,r.date);const v=findVeh(m);if(v)up(v.km,v.kmDate);return{p,n}}
async function kmChk(m,km,date,{ex,mnt,old}={}){if(km==null||old===km)return{};
  const{p,n}=kmNb(m,date,ex),s=String(km),g=x=>x>0&&(!p||x>=p.km&&x-p.km<=6e4),t=[];
  if(mnt!=null&&!isNaN(mnt)&&s.length>String(mnt).length&&s.endsWith(String(mnt)))t.push(+s.slice(0,-String(mnt).length));if(p&&s.length>String(p.km).length)t.push(+s.slice(0,String(p.km).length));
  const c=t.find(g),tip=c?` Vouliez-vous écrire ${fmt(c)} km ?`:'',av=p?` Dernier relevé : ${fmt(p.km)} km le ${fd(p.date)}.`:'';
  if(km>=KMX)return{e:`Kilométrage impossible : ${fmt(km)} km.${tip||av}`};
  const j=p?Math.max(0,daysTo(date)-daysTo(p.date)):0,ec=p?km-p.km:0,why=p&&ec>1500*(j+1)?`${fmt(km)} km, soit +${fmt(ec)} km ${j?'en '+j+' jour'+(j>1?'s':''):'le même jour'} (relevé du ${fd(p.date)} : ${fmt(p.km)} km).${tip}`:n&&km>n.km?`${fmt(km)} km dépasse un relevé plus récent : ${fmt(n.km)} km le ${fd(n.date)}.`:!p&&km>=1e6?`${fmt(km)} km : c'est beaucoup pour un premier relevé.`:'';
  if(!why)return{};
  const a=await ask('Kilométrage inhabituel',`${m}\n${why}\n\nRegardez le compteur et retapez le kilométrage pour confirmer.`,[['Confirmer','ok','primary'],['Corriger','no']],'<div class="fld"><label for="rkm">Kilométrage lu au compteur</label><div class="unit"><input id="rkm" inputmode="numeric" autocomplete="off"><span>km</span></div></div>');
  if(a.v!=='ok')return{no:1};if(pn(a.rkm)!==km){toast('Les deux kilométrages sont différents : rien n\'est enregistré',true);return{no:1}}return{ok:1}}
function lastF(m,ex){let b=null;for(const r of S.fuel)if(r.id!==ex&&key(r.mat)===key(m)&&(!b||ordF(r)>ordF(b)))b=r;return b}
function neighF(m,k,ex){let p=null,n=null;for(const r of S.fuel){if(r.id===ex||key(r.mat)!==key(m))continue;const s=ordF(r);if(s<=k){if(!p||s>ordF(p))p=r}else{if(!n||s<ordF(n))n=r}}return{prev:p,next:n}}
const recsM=(m,ex)=>S.maint.filter(r=>r.id!==ex&&key(r.mat)===key(m)).sort((a,b)=>ordM(a).localeCompare(ordM(b)));
function lastVid(m){const a=recsM(m).filter(r=>nextKm(r)!=null||r.pdate);return a.length?a[a.length-1]:null}
/* huile ajoutée depuis la dernière vidange. Après une réparation, l'huile remplacée n'est pas une consommation. */
const AP1=()=>S.set.ap1==null?.3:+S.set.ap1,AP2=()=>S.set.ap2==null?.5:+S.set.ap2;
function aptOf(m,ex){const l=recsM(m,ex),i=l.map(r=>isVid(r.type)).lastIndexOf(true),lv=i>=0?l[i]:null,lim=addD(today(),-90),a=(lv?l.slice(i+1):l.filter(r=>r.date>=lim)).filter(r=>isApt(r.type)&&+r.qte>0),c=a.filter(r=>r.cau!=='r'),q=Math.round(sum(a,r=>+r.qte)*100)/100,qc=sum(c,r=>+r.qte),ks=c.map(r=>r.km!=null?+r.km:kmAt_(m,r.date)).filter(k=>k!=null),km=lv&&lv.km!=null&&ks.length?Math.max(...ks)-lv.km:null,rate=km!=null&&km>=1000?Math.round(qc/km*1e5)/100:null;
  let lvl=0;if(rate!=null&&rate>=AP1())lvl=1;if(c.some(r=>r.cau==='f'))lvl=1;if(c.length>1||rate!=null&&rate>AP2())lvl=2;return{a,n:a.length,q,rate,km,lvl,lv,fu:c.some(r=>r.cau==='f')}}
const aptTx=A=>[`+${qTx(A.q)} L en ${pl_(A.n,'appoint')}`,A.rate!=null?`${qTx(A.rate)} L pour 1 000 km`:'',A.fu?'fuite signalée':''].filter(Boolean).join(' · ');
const aptAl=()=>[...new Set(S.maint.filter(r=>isApt(r.type)).map(r=>key(r.mat)))].map(k=>(S.maint.find(r=>key(r.mat)===k)||{}).mat).filter(m=>m&&isMine(m)).map(m=>({m,A:aptOf(m)})).filter(x=>x.A.lvl).sort((x,y)=>y.A.lvl-x.A.lvl||y.A.q-x.A.q);
const aptLn=m=>{const A=aptOf(m);return A.n?`<div class="apl_${A.lvl>1?' r':A.lvl?' w':''}">${esc(aptTx(A))}<small>${A.lvl>1?'Faites contrôler les fuites et le moteur':A.lvl?'À surveiller':A.lv?"Huile ajoutée depuis la dernière vidange":"Huile ajoutée en 90 jours"}</small></div>`:''};
function intOf(m){return vRef(m).int.x||S.set.int}
function carbOf(m){const v=findVeh(m);if(v&&v.carb&&S.set.prix[v.carb]!=null)return v.carb;const l=lastF(m);return l&&S.set.prix[l.carb]!=null?l.carb:S.set.carb}
/* compteur actuel : dernier relevé, prolongé par la distance du boîtier GPS s'il y en a un */
function gpKE(m,k){const g=GP.length?gpOf(m):null;if(!g||k.km==null||!k.date||g.km_total==null)return null;const j=(GPJ.get(g.car_id)||[]).find(x=>x.jour>=k.date&&x.km_total!=null);if(!j)return null;const d=+g.km_total-+j.km_total;return d>0&&d<6e4?Math.round(k.km+d):k.km}
const fvKm=m=>S.set.pv||intOf(m),OLD_=30;
/* fst : véhicule neuf, première vidange comptée depuis zéro ; unk : dernière vidange inconnue, aucun calcul possible ; old : jours depuis le dernier relevé */
let stC=new Map(),stN=0;
/* le même calcul sert plusieurs fois pendant un affichage : gardé jusqu'à la fin de la tâche, oublié à chaque enregistrement */
function stZ(){stC=new Map()}
function state(m){const k=key(m);let s=stC.get(k);if(!s){if(!stN){stN=1;setTimeout(()=>{stN=0;stZ()},0)}stC.set(k,s=state_(m))}return s}
function state_(m){const lv=lastVid(m),ka=kmAct(m),vv=recsM(m).filter(r=>isVid(r.type));let lvl=0,rest=null,next=null,why='';
  {const lx=vv[vv.length-1];if(lx&&lx!==lv&&nextKm(lx)==null&&!lx.pdate)return{lv:lx,ka,kc:ka.km,lvl:1,rest:null,next:null,why:'Km de la vidange à saisir',kmw:1}}
  const ge=gpKE(m,ka),kc=ge??ka.km,est=ge!=null&&ge>ka.km?1:0,fst=!lv&&kc!=null&&ka.km<=Math.max(fvKm(m),intOf(m))*1.5?1:0,unk=!lv&&!fst?1:0,old=unk||ge!=null?0:ka.date?Math.max(0,-daysTo(ka.date)):lv?999:0;
  if(lv||fst){next=fst?fvKm(m):nextKm(lv);
    if(next!=null&&kc!=null){rest=next-kc;if(rest<-S.set.tol){lvl=4;why='En retard'}else if(rest<=0){lvl=3;why='Échéance atteinte'}else if(rest<=S.set.t2){lvl=2;why='Alerte importante'}else if(rest<=S.set.t1){lvl=1;why='Avertissement'}}
    if(lv&&lv.pdate){const dd=daysTo(lv.pdate);let l2=dd<0?4:dd===0?3:dd<=7?2:dd<=30?1:0;if(l2>lvl){lvl=l2;why=['','Avertissement','Alerte importante','Échéance atteinte','En retard'][l2]}}}
  return{lv,ka,kc,est,fst,unk,old,lvl,rest,next,why:why||(unk?'Vidange inconnue':'À jour')}}
const kOld=s=>!s.unk&&!s.kmw&&s.old>OLD_;
/* =============== SITES : v.site = affectation actuelle, v.sh = [{s,d}] historique des affectations =============== */
const SI0=['HASSI MESSAOUD','HESP','DFSP','TFT','EL GASSI','SONATRACH IRARA','SONATRACH HASSI EL AGREB'],siN=x=>nm(x).slice(0,40),siOf=m=>{const v=findVeh(m);return v&&v.site||''},siU=()=>[...new Set(S.veh.filter(v=>isMine(v.mat)&&v.site).map(v=>v.site))].sort((a,b)=>a.localeCompare(b)),siL=()=>[...new Set([...SI0,...siU()])];
const mqS=(m,q)=>key(m).includes(q)||!!siOf(m)&&key(siOf(m)).includes(q);
function siSet(v,n,d){n=siN(n);if((v.site||'')===n)return 0;v.sh=[...(v.sh||[]).filter(x=>x.d<=d&&!(x.d===d)),{s:n,d}].slice(-40);if(n)v.site=n;else delete v.site;return 1}
const siH=v=>(v&&v.sh||[]).slice().reverse();
const MFS={e:'',c:'',v:''},siHit=(k,m)=>!MFS[k]||(MFS[k]==='-'?!siOf(m):siOf(m)===MFS[k]);
const siCh=k=>{const l=siU();if(!l.length)return'';const n=new Map();let z=0;for(const m of allMats()){const x=siOf(m);x?n.set(x,(n.get(x)||0)+1):z++}return`<div class="chips sc sif_"><button type="button" data-sif="${k}|"${MFS[k]?'':' class="on"'}>Tous les sites</button>${l.map(x=>`<button type="button" data-sif="${k}|${esc(x)}"${MFS[k]===x?' class="on"':''}><bdi translate="no">${esc(x)}</bdi> <i>${n.get(x)}</i></button>`).join('')}${z?`<button type="button" data-sif="${k}|-"${MFS[k]==='-'?' class="on"':''}>Sans site <i>${z}</i></button>`:''}</div>`};
const siTg=m=>{const x=siOf(m);return x?`<span class="sit_" translate="no">${esc(x)}</span>`:''};
async function newVehicle(mat,carb){
  const a=await ask('Nouveau matricule',`« ${mat} » n'est pas dans la liste des véhicules.\nVoulez-vous l'ajouter ?`,[['Oui, ajouter le véhicule','yes','primary'],['Non, enregistrer seulement','no'],['Annuler','cancel']],
   `${mpHtml('nvMod','')}<div><div class="fld"><label for="nvCarb">Carburant</label><select id="nvCarb">${carbs().map(c=>`<option${c===carb?' selected':''}>${esc(c)}</option>`).join('')}</select></div></div>`);
  if(a.v==='yes')S.veh.push({mat,mod:mpVal(a,'nvMod'),carb:a.nvCarb||carb,int:null});
  return a.v;
}
function acSetup(inp,box,after){let idx=[];
  const show=()=>{const q=key(inp.value);if(!q){box.hidden=true;return}
    const all=allMats().filter(m=>key(m)!==q&&(key(m).includes(q)||((findVeh(m)||{}).anc||[]).some(a=>key(a.m).includes(q)))).sort((a,b)=>(key(b).startsWith(q)-key(a).startsWith(q))||a.localeCompare(b));
    idx=all.slice(0,50);if(!idx.length){box.hidden=true;return}
    box.innerHTML=(all.length>3?`<div class="ah">${all.length} véhicule${all.length>1?'s':''}${all.length>50?' · 50 premiers, précisez la saisie':' · faites défiler'}</div>`:'')+
      idx.map((m,i)=>{const v=findVeh(m),k=kmAct(m);return`<button type="button" tabindex="-1" data-i="${i}">${carS(m)}<b>${pM(m)}</b><small>${esc(modF(v&&v.mod))}${k.km!=null?'<br>'+fmt(k.km)+' km':''}</small></button>`}).join('');
    box.scrollTop=0;box.hidden=false};
  box.addEventListener('mousedown',e=>e.preventDefault());
  box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;inp.value=idx[+b.dataset.i];box.hidden=true;after()});
  inp.addEventListener('input',show);inp.addEventListener('focus',show);
  inp.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==inp)box.hidden=true},200));
}
const ICF='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v15M3 20h12M6 8h6"/><path d="M14 10h2a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8l-3-3"/></svg>';
const ICM='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/></svg>';
const ICD='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/></svg>';
document.addEventListener('click',e=>{const a=e.target.closest('[data-f]'),b=e.target.closest('[data-m]');if(a&&a.classList.contains('it'))editF(a.dataset.f);if(b&&b.classList.contains('it'))editM(b.dataset.m)});
function range(p){const d=new Date(),t=today();
  if(p==='j')return[t,t];if(p==='h'){const a=new Date(d);a.setDate(a.getDate()-1);return[iso(a),iso(a)]}if(p==='s'){const a=new Date(d);a.setDate(a.getDate()-a.getDay());return[iso(a),t]}if(p==='7'){const a=new Date(d);a.setDate(a.getDate()-6);return[iso(a),t]}
  if(p==='m')return[iso(new Date(d.getFullYear(),d.getMonth(),1)),t];
  if(p==='pm')return[iso(new Date(d.getFullYear(),d.getMonth()-1,1)),iso(new Date(d.getFullYear(),d.getMonth(),0))];
  if(p==='3m')return[iso(new Date(d.getFullYear(),d.getMonth()-2,1)),t];
  if(p==='y')return[d.getFullYear()+'-01-01',t];return['0000','9999']}
function chipsBind(id,cb){$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;$$(id+' button').forEach(x=>x.classList.toggle('on',x===b));cb(b.dataset)}}
function segBind(id,cb){$(id).onclick=e=>{const b=e.target.closest('button');if(!b)return;$$(id+' button').forEach(x=>x.classList.toggle('on',x===b));cb(b.dataset)}}
function hint(id,t,c){const h=$(id);h.textContent=t||'';h.className='hint'+(c?' '+c:'')}
function err(id,m,el,more){const e=$(id);e.textContent=m;e.hidden=false;if(el){if(more)$(more).open=true;{const d=el.closest('details');if(d)d.open=true}el.focus();el.scrollIntoView({block:'center'})}}

/* =============== CARBURANT =============== */
const FF={mat:$('#fMat'),km:$('#fKm'),mnt:$('#fMnt'),date:$('#fDate'),bon:$('#fBon'),sta:$('#fSta'),heure:$('#fHeure'),lit:$('#fLit'),carb:$('#fCarb'),obs:$('#fObs'),fac:$('#fFac')};
let fTyp='Plein',fId=null,fCarbT=false,fSub='saisie';
const fCarb=()=>fCarbT?FF.carb.value:carbOf(FF.mat.value);
function fSetTyp(v){fTyp=v;{const b=$('#fSum');if(b)b.textContent=b.textContent.replace(/(Plein|Partiel)$/,v)}$$('#fTyp button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))}
function fReset(){$('#fMore').open=false;navSoon();fId=null;fCarbT=false;$('#fEdit').hidden=true;$('#fGo').textContent='Enregistrer le plein';
  for(const k of['mat','km','mnt','bon','lit','obs'])FF[k].value='';FF.date.value=today();FF.heure.value='';FF.sta.value=S.set.sta||'';fSetTyp('Plein');FF.carb.value=S.set.carb;FF.fac.value='';if(myMats&&myMats.size===1)FF.mat.value=allMats()[0]||'';$('#fMore').open=false;$('#fErr').hidden=true;phDiscard($('#fPh'));phSet($('#fPh'),'mf',null,[]);fHints()}
function fHints(){const m=nm(FF.mat.value);if(!fCarbT)FF.carb.value=fCarb();
  if(!m){hint('#fMatH','');hint('#fKmH','')}else{
    const l=lastF(m,fId),v=findVeh(m);
    if(l)hint('#fMatH',`${v&&v.mod?modF(v.mod)+' · ':''}${l.carb||fCarb()} · dernier plein ${fmt(l.km)} km le ${fd(l.date)}`);
    else if(v)hint('#fMatH',`${v.mod?modF(v.mod)+' · ':''}${v.carb||fCarb()} · aucun plein enregistré`);
    else hint('#fMatH',m.length>=3?'Nouveau matricule':'',m.length>=3?'warn':'');
    const km=pn(FF.km.value);
    if(km==null||isNaN(km))hint('#fKmH','');
    else{const o={date:FF.date.value||today(),heure:FF.heure.value||nowHM(),km};const{prev,next}=neighF(m,fId?ordF(o):sk(o)+' ~',fId);
      if(prev&&km<prev.km)hint('#fKmH',`Inférieur au relevé du ${fd(prev.date)} (${fmt(prev.km)} km)`,'bad');
      else if(next&&km>next.km)hint('#fKmH',`Supérieur au relevé suivant du ${fd(next.date)} (${fmt(next.km)} km)`,'bad');
      else if(km>=KMX)hint('#fKmH','Kilométrage impossible','bad');
      else if(prev){const d=km-prev.km;hint('#fKmH',`+${fmt(d)} km depuis le ${fd(prev.date)}`,d>S.set.saut?'warn':'ok')}
      else hint('#fKmH','Premier plein de ce véhicule')}}
  const mnt=pn(FF.mnt.value),c=fCarb(),p=S.set.prix[c];
  if(mnt==null)hint('#fMntH',"Laissez vide si le montant n'est pas encore connu");
  else if(isNaN(mnt)||mnt<=0)hint('#fMntH','Montant invalide','bad');
  else hint('#fMntH',p?`≈ ${fmt(mnt/p,1)} L de ${c} à ${fmt(p)} DA/L`:'','ok');fUp();grp(FF.km);grp(FF.mnt);$('#fPu').textContent=p?fmt(p,p%1?2:0)+' DA/L':'';{const d=FF.date.value;$('#fSum').textContent=`${!d||d===today()?"Aujourd'hui":fd(d)}${FF.heure.value?' à '+FF.heure.value:''} · ${fTyp}`}}
acSetup(FF.mat,$('#fAc'),()=>{fCarbT=false;fHints();FF.km.focus()});
FF.mat.addEventListener('input',fHints);FF.mat.addEventListener('blur',()=>{FF.mat.value=cM(FF.mat.value);fHints()});
for(const k of['km','mnt','lit','date','heure'])FF[k].addEventListener('input',fHints);
FF.carb.addEventListener('change',()=>{fCarbT=true;fHints()});
$('#fTyp').onclick=e=>{const b=e.target.closest('button');b&&fSetTyp(b.dataset.v)};
FF.mat.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#fAc').hidden=true;FF.km.focus()}});
FF.km.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();FF.mnt.focus()}});
$('#ff').addEventListener('submit',async e=>{e.preventDefault();$('#fErr').hidden=true;$('#fAc').hidden=true;
  const old=fId?S.fuel.find(x=>x.id===fId):null;
  const r={id:fId||uid(),mat:cM(FF.mat.value),km:pn(FF.km.value),mnt:pn(FF.mnt.value),date:FF.date.value||today(),heure:FF.heure.value||(old?old.heure:nowHM()),
    type:fTyp,bon:FF.bon.value.trim(),sta:FF.sta.value.trim(),lit:pn(FF.lit.value),carb:fCarb(),obs:FF.obs.value.trim()};
  if(!canWrite())return err('#fErr','Votre compte est en lecture seule.');
  if(old&&!canEdit(old))return err('#fErr','Ce plein a été saisi par un autre utilisateur : seul le responsable peut le modifier.');
  if(!r.mat)return err('#fErr','Saisissez le matricule.',FF.mat);
  if(!isMine(r.mat))return err('#fErr',"Ce véhicule ne vous est pas affecté. Demandez au responsable.",FF.mat);
  if(r.km==null||isNaN(r.km)||r.km<0)return err('#fErr','Saisissez un kilométrage valide.',FF.km);
  if(r.mnt!=null&&(isNaN(r.mnt)||r.mnt<=0))return err('#fErr',"Montant invalide (laissez vide s'il n'est pas connu).",FF.mnt);
  if(r.lit!=null&&(isNaN(r.lit)||r.lit<=0))return err('#fErr','Nombre de litres invalide.',FF.lit,'#fMore');
  if(r.date>today())return err('#fErr','La date ne peut pas être dans le futur.',FF.date);
  if(r.km>=KMX)return err('#fErr',(await kmChk(r.mat,r.km,r.date,{ex:r.id,mnt:r.mnt})).e,FF.km);
  const{prev,next}=neighF(r.mat,old?ordF(r):sk(r)+' ~',r.id);
  if(prev&&r.km<prev.km)return err('#fErr',`Kilométrage refusé : inférieur au relevé du ${fd(prev.date)} (${fmt(prev.km)} km).`,FF.km);
  if(next&&r.km>next.km)return err('#fErr',`Kilométrage refusé : supérieur au relevé suivant du ${fd(next.date)} (${fmt(next.km)} km).`,FF.km);
  const kk=await kmChk(r.mat,r.km,r.date,{ex:r.id,mnt:r.mnt,old:old?old.km:null});if(kk.no){FF.km.focus();FF.km.select();return}
  const w=[];if(!kk.ok&&prev&&r.km-prev.km>S.set.saut)w.push(`Écart de ${fmt(r.km-prev.km)} km depuis le relevé du ${fd(prev.date)}.`);
  if(r.bon&&S.fuel.some(x=>x.id!==r.id&&x.bon===r.bon))w.push(`Le bon n° ${r.bon} est déjà enregistré.`);
  {const v=findVeh(r.mat),xl=r.lit!=null?r.lit:(r.mnt!=null&&S.set.prix[r.carb]?r.mnt/S.set.prix[r.carb]:null);if(v&&v.cap&&xl!=null&&xl>v.cap*1.05)w.push(`${fmt(xl,1)} L : plus que la capacité du réservoir (${fmt(v.cap)} L).`)}
  if(w.length&&(await ask('À vérifier',w.join('\n'),[['Enregistrer quand même','yes','primary'],['Corriger','no']])).v!=='yes')return;
  const snap=snapshot();
  if(!findVeh(r.mat)&&!allMats().some(m=>key(m)===key(r.mat)&&!(old&&key(old.mat)===key(r.mat)))){const a=await newVehicle(r.mat,r.carb);if(a==='cancel')return}
  r.prix=old&&old.carb===r.carb&&old.prix?old.prix:(S.set.prix[r.carb]??null);r.ts=old?old.ts:Date.now();
  r.fac=FF.fac.value.trim();if(!r.fac)delete r.fac;
  {const dn=old&&old.drv&&key(old.mat)===key(r.mat)&&old.date===r.date?old.drv:drvAt(findVeh(r.mat),r.date);if(dn)r.drv=dn}
  r.ph=phTake($('#fPh'));if(old)putR(S.fuel,old,r);else S.fuel.push(r);
  save();const wasEdit=!!old;fReset();renderAll();if(!wasEdit)okFx('Plein enregistré',r.mat+(r.mnt!=null?' · '+fmt(r.mnt)+' DA':' · montant en attente'));
  const cs=r.type==='Plein'?vStat(r.mat):null,ci=cs&&cs.last&&cs.last.b.id===r.id?cs.last:null;
  toast(wasEdit?'Modification enregistrée':ci&&cs.lvl?`${r.mat} · consommation ${cs.lvl>1?'très ':''}élevée : ${fmt(ci.c,1)} L/100 km (réf. ${fmt(cs.ref,1)})`:`Enregistré · ${r.mat}${r.mnt==null?' · montant en attente':ci?' · '+fmt(ci.c,1)+' L/100 km':''}`,!wasEdit&&!!(ci&&cs.lvl),()=>restore(snap));
  if(wasEdit)fShow('hist');else FF.mat.focus()});
function editF(id){$('#fMore').open=true;const r=S.fuel.find(x=>x.id===id);if(!r)return;go('fuel');fShow('saisie');fId=id;fCarbT=true;
  FF.mat.value=r.mat;FF.km.value=r.km;FF.mnt.value=r.mnt??'';FF.date.value=r.date;FF.heure.value=r.heure||'';FF.bon.value=r.bon||'';FF.sta.value=r.sta||'';FF.lit.value=r.lit??'';FF.obs.value=r.obs||'';FF.fac.value=r.fac||'';$('#fMore').open=$('#fMore').open||!!r.fac;fSetTyp(r.type||'Plein');phDiscard($('#fPh'));phSet($('#fPh'),'mf',r.id,r.ph);
  if(S.set.prix[r.carb]==null)FF.carb.insertAdjacentHTML('beforeend',`<option>${esc(r.carb)}</option>`);FF.carb.value=r.carb;
  $('#fEditT').textContent=`Modification · ${r.mat} du ${fd(r.date)}`;$('#fEdit').hidden=false;$('#fGo').textContent='Enregistrer la modification';$('#fErr').hidden=true;fHints();scrollTo(0,0)}
$('#fCancel').onclick=()=>{fReset();fShow('hist')};
$('#fDel').onclick=async()=>{const r=S.fuel.find(x=>x.id===fId);if(!r)return;if(!canEdit(r)){toast('Seul le responsable peut supprimer ce plein',true);return}
  if((await ask('Supprimer ce plein ?',`${r.mat} · ${fmt(r.km)} km · ${fd(r.date)}`,[['Supprimer','yes','red'],['Garder','no']])).v!=='yes')return;
  const snap=snapshot();S.fuel=S.fuel.filter(x=>x.id!==r.id);save();fReset();renderAll();fShow('hist');toast('Plein supprimé',false,()=>restore(snap))};
function fShow(s){navSoon();fSub=s;$$('#fSub button').forEach(b=>b.classList.toggle('on',b.dataset.s===s));for(const k of['saisie','att','conso','hist'])$('#f-'+k).hidden=k!==s;tabV('#fSub');if(s==='att')fRenderAtt();if(s==='conso')fRenderConso();if(s==='hist')fRenderHist();scrollTo(0,0)}
segBind('#fSub',d=>{if(fId&&d.s!=='saisie')fReset();fShow(d.s)});
function fRenderToday(){const t=S.fuel.filter(r=>r.date===today()).sort((a,b)=>ordF(b).localeCompare(ordF(a)));
  $('#fTdS').textContent=t.length?`${t.length} · ${fmt(sum(t,r=>r.mnt))} DA`:'';
  $('#fToday').innerHTML=t.length?`<div class="k_ l_">${t.map(r=>hrF(r)).join('')}</div>`:'<div class="k_"><p class="mu_" style="margin:0;text-align:center">Aucun plein aujourd\'hui.</p></div>'}
function fRenderAtt(){const keep={};let foc=null;$$('#fAtt input').forEach(i=>{const k=i.dataset.id+'|'+i.dataset.k;if(i.value)keep[k]=i.value;if(i===document.activeElement)foc=k});
  const a=aComp().sort((x,y)=>sk(x).localeCompare(sk(y))||(x.ts||0)-(y.ts||0));$('#fAttA').hidden=!a.length;$('#fAttN').textContent=a.length||'';$('#fAttGo').textContent='Valider les montants';
  $('#fAtt').innerHTML=a.length?a.map(r=>`<li class="att2"><div class="hd">${carS(r.mat)}<span><b>${pM(r.mat)}</b><small>Plein du ${fd(r.date).slice(0,5)} · ${esc(r.heure||'')} · ${fmt(r.km)} km${r.mnt!=null?' · '+fmt(r.mnt)+' DA':''}${r.bon?' · bon '+esc(r.bon):''}${r.sta?' · '+esc(r.sta):''}</small></span></div>
    <div class="g2">${r.mnt==null?`<div class="unit"><input inputmode="decimal" data-id="${esc(r.id)}" data-k="m" placeholder="Montant" aria-label="Montant pour ${esc(r.mat)}"><span>DA</span></div>`:''}</div></li>`).join('')
    :'<li class="empty">Rien à compléter : tous les pleins ont leur montant.</li>';
  $$('#fAtt input').forEach(i=>{const k=i.dataset.id+'|'+i.dataset.k;if(keep[k])i.value=keep[k];if(k===foc)i.focus()})}
$('#fAttGo').onclick=async()=>{const ch=new Map(),bad=[],bons=new Map();
  for(const i of $$('#fAtt input')){const t=i.value.trim();if(!t)continue;const r=S.fuel.find(x=>x.id===i.dataset.id);if(!r)continue;
    if(!canEdit(r)){bad.push(`${r.mat} : saisi par un autre utilisateur`);continue}
    const c=ch.get(r.id)||{};if(i.dataset.k==='m'){const v=pn(t);if(v==null||isNaN(v)||v<=0){bad.push(`${r.mat} : montant invalide`);continue}c.mnt=v}else{c.bon=t;bons.set(t,(bons.get(t)||0)+1)}ch.set(r.id,c)}
  if(!ch.size){toast(bad.length?bad[0]:'Saisissez au moins un montant',true);return}
  const w=[...bad];for(const[t,n]of bons){if(n>1)w.push(`Le bon n° ${t} est saisi ${n} fois.`);const o=S.fuel.find(x=>x.bon===t);if(o)w.push(`Le bon n° ${t} existe déjà (${o.mat} du ${fd(o.date)}).`)}
  if(w.length&&(await ask('À vérifier',w.slice(0,6).join('\n'),[['Enregistrer quand même','yes','primary'],['Corriger','no']])).v!=='yes')return;
  const snap=snapshot();let nb=0,nm_=0;for(const[id,c]of ch){const r=S.fuel.find(x=>x.id===id);if(c.bon){r.bon=c.bon;delete r.bonAtt;nb++}if(c.mnt!=null){r.mnt=c.mnt;nm_++}}
  save();renderAll();fRenderAtt();
  toast([nb?`${nb} bon${nb>1?'s':''}`:'',nm_?`${nm_} montant${nm_>1?'s':''}`:''].filter(Boolean).join(' et ')+` enregistré${nb+nm_>1?'s':''}`,false,()=>{restore(snap);fRenderAtt()})};
$('#fAtt').addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target.matches('input'))return;e.preventDefault();const l=$$('#fAtt input'),i=l.indexOf(e.target);if(i<l.length-1)l[i+1].focus();else $('#fAttGo').click()});
let fP='m';
function kF(l){const att=l.filter(r=>r.mnt==null).length;return`<div class="kpi g"><small>Total</small><b>${fmt(sum(l,r=>r.mnt))} DA</b></div><div class="kpi"><small>Pleins</small><b>${l.length}</b></div><div class="kpi"><small>${att?'En attente':'Litres'}</small><b>${att?att:fmt(sum(l,lit))+' L'}</b></div>`}
chipsBind('#fPer',d=>{HX.f.d=null;fP=d.p;fRenderHist()});$('#fQ').addEventListener('input',fRenderHist);


/* =============== CONSOMMATION =============== */
const dDiff=(a,b)=>Math.round((dObj(b)-dObj(a))/864e5);
const lim60=()=>{const d=new Date();d.setDate(d.getDate()-60);return iso(d)};
function consoOf(m){const l=S.fuel.filter(r=>key(r.mat)===key(m)&&r.km!=null&&!isNaN(r.km)).sort((a,b)=>ordF(a).localeCompare(ordF(b))),iv=[];let st=-1;
  for(let i=0;i<l.length;i++){if(l[i].type!=='Plein')continue;
    if(st>=0){const d=l[i].km-l[st].km;let L=0,ok=true;for(let j=st+1;j<=i;j++){const x=lit(l[j]);if(x==null||isNaN(x)){ok=false;break}L+=x}
      if(ok&&d>=20&&L>0)iv.push({a:l[st],b:l[i],km:d,L,c:L/d*100})}
    st=i}
  return{l,iv}}
/* Le reservoir n'est pas rempli a ras bord : un plein isole ne dit rien. On additionne tous les litres
   sur au moins CKM km (le niveau inconnu du reservoir pese alors peu) et on compare aux vehicules du meme modele. */
const CKM=1500;
function longC(l,end=l.length-1){if(end<1)return null;const b=l[end];let L=0,i=end;while(i>0){const x=lit(l[i]);if(x==null||isNaN(x)||x<=0)break;L+=x;i--;if(b.km-l[i].km>=CKM)break}
  const km=b.km-l[i].km;return i<end&&km>0?{a:l[i],b,km,L,c:L/km*100,n:end-i,i}:null}
const medN=a=>{const x=[...a].sort((p,q)=>p-q),n=x.length;return n?n%2?x[(n-1)/2]:(x[n/2-1]+x[n/2])/2:null};
function lgAll(){if(lgC)return lgC;lgC=new Map();const by=new Map();for(const r of S.fuel){if(r.km==null||isNaN(r.km))continue;const k=key(r.mat);(by.get(k)||by.set(k,[]).get(k)).push(r)}
  for(const[k,l]of by){l.sort((a,b)=>ordF(a).localeCompare(ordF(b)));const v=findVeh(l[0].mat),w=longC(l);lgC.set(k,{l,w,mod:v&&v.mod?key(modF(v.mod)):'',ok:!!w&&w.km>=CKM})}return lgC}
function vStat(m){const v=findVeh(m),{l,iv}=consoOf(m),seuil=v&&v.seuil!=null?v.seuil:S.set.seuilC,lim=lim60(),A=lgAll(),me=A.get(key(m)),W=me&&me.w;
  const last=me&&me.ok?W:null,part=me&&!me.ok?W:null,rec=iv.filter(x=>x.b.date>=lim),win=rec.length>0,w=win?rec:iv.slice(-3);
  const wL=sum(w,x=>x.L),wK=sum(w,x=>x.km),avg=wK?wL/wK*100:null;
  const mk=v&&v.mod?key(modF(v.mod)):'',ot=mk?[...A].filter(([k,x])=>k!==key(m)&&x.ok&&x.mod===mk).map(([,x])=>x.w.c):[],old=last?longC(l,last.i):null;
  const ref=v&&v.cons?v.cons:ot.length>=2?medN(ot):old&&old.km>=CKM?old.c:null,refT=v&&v.cons?'constructeur':ref==null?'':ot.length>=2?ot.length+' autres '+modF(v.mod):'historique';
  const ecart=last&&ref?(last.c/ref-1)*100:null,lvl=ecart==null?0:ecart>2*seuil?2:ecart>seuil?1:0;
  const pre=l.filter(r=>r.date<lim).pop(),w60=l.filter(r=>r.date>=lim);let km60=0,dz=0;
  if(w60.length){const s0=pre||w60[0];km60=Math.max(0,w60[w60.length-1].km-s0.km);dz=sum(pre?w60:w60.slice(1),r=>r.mnt)}
  return{m,v,iv,last,part,avg,win,wL,wK,ref,refT,seuil,ecart,lvl,km60,dz,cpk:km60>0&&dz>0?dz/km60:null}}
function anomalies(){const lim=lim60(),out=[];
  for(const m of allMats()){const s=vStat(m),cap=s.v&&s.v.cap;
    if(s.lvl&&s.last.b.date>=lim)out.push({m,lvl:s.lvl,id:s.last.b.id,date:s.last.b.date,t:`Consommation ${s.lvl>1?'très ':''}élevée`,d:`${fmt(s.last.c,1)} L/100 km au lieu de ${fmt(s.ref,1)} (+${fmt(s.ecart)} %) · sur ${fmt(s.last.km)} km, ${s.last.n} pleins`});
    const l=consoOf(m).l.filter(r=>r.date>=lim);
    for(let i=0;i<l.length;i++){const r=l[i],x=lit(r),p=l[i-1];
      if(cap&&x!=null&&x>cap*1.05)out.push({m,lvl:2,id:r.id,date:r.date,t:'Plein supérieur au réservoir',d:`${fmt(x,1)} L pour un réservoir de ${fmt(cap)} L · ${fd(r.date)}`});
      if(p&&r.km-p.km<50&&dDiff(p.date,r.date)<=1)out.push({m,lvl:1,id:r.id,date:r.date,t:'Deux pleins rapprochés',d:`${fmt(r.km-p.km)} km entre les pleins du ${fd(p.date)} et du ${fd(r.date)}`})}}
  return out.sort((a,b)=>b.lvl-a.lvl||b.date.localeCompare(a.date))}
const anom=()=>anC||(anC=anomalies());
function fleetK(st){const ok=st.filter(s=>s.wK),L=sum(ok,s=>s.wL),K=sum(ok,s=>s.wK),c=st.filter(s=>s.cpk!=null),dz=sum(c,s=>s.dz),km=sum(c,s=>s.km60);return{avg:K?L/K*100:null,cpk:km?dz/km:null}}
$('#cQ').addEventListener('input',fRenderConso);
document.addEventListener('click',e=>{const a=e.target.closest('[data-anf]'),c=e.target.closest('[data-evc]');
  if(a)editF(a.dataset.anf);
  if(c){const m=c.dataset.evc;let v=findVeh(m);if(!v){v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}vehDialog(v)}});

/* =============== ENTRETIEN =============== */
const MF={mat:$('#mMat'),km:$('#mKm'),date:$('#mDate'),int:$('#mInt'),qte:$('#mQte'),hui:$('#mHui'),cout:$('#mCout'),op:$('#mOp'),ref:$('#mRef'),prest:$('#mPrest'),pkm:$('#mPkm'),pdate:$('#mPdate'),desc:$('#mDesc')};
let mTyp='Vidange',mHui='',mId=null,mFl={fh:false,fc:false,fa:false,fx:false},mIntT=false,mSub='ech',mEF='all',mP='all',mHT='';
function mRenderTypes(){$('#mTyp').innerHTML=typL().map(t=>`<button type="button" data-v="${esc(t)}"${t===mTyp?' class="on"':''}>${esc(t)}</button>`).join('');
  $('#mHT').innerHTML='<button type="button" data-t="" class="on">Tous types</button>'+[...typL(),'Panne'].map(t=>`<button type="button" data-t="${esc(t)}">${esc(t)}</button>`).join('');mHT=''}
function mRenderHuis(){$('#mHuis').innerHTML=S.set.huiles.map(h=>`<button type="button" data-v="${esc(h)}"${h===mHui?' class="on"':''}>${esc(h)}</button>`).join('')}
function mSetTyp(t){const was=mTyp;mTyp=t;$$('#mTyp button').forEach(b=>b.classList.toggle('on',b.dataset.v===t));$('#mVid').hidden=!isVid(t)&&!isApt(t);
  {const A=isApt(t);$('#mf').classList.toggle('apt_',A);$('#mVidT').textContent=A?'Huile ajoutée':'Huile moteur';$('#mAq').hidden=$('#mAc_').hidden=$('#mApI').hidden=!A;if(!mId)$('#mGo').textContent=A?"Enregistrer l'appoint":"Enregistrer l'intervention";
    if(A&&!isApt(was)){for(const[k]of FL)mSetF(k,false);if(!mId){if(MF.qte.value===mAuto.q)MF.qte.value='';mQH('');mAuto.q=null}}else if(!A&&isApt(was)&&!mId){MF.qte.value='';mCau='';mAuto.m=null;if(isVid(t))mPrefill()}apUp()}$('#mOpW').hidden=t!=='Autre';
  if(t==='Autre'){$('#mOpL').innerHTML=[...new Set(S.maint.filter(r=>r.op).map(r=>r.op))].slice(-40).map(o=>`<option value="${esc(o)}">`).join('');if(!mId&&!MF.op.value)setTimeout(()=>MF.op.focus(),50)}
  if(!mId){if(t==='Filtre à huile'&&!mFl.fh){mSetF('fh',true);oilF(true)}if(t==='Filtre à carburant')mSetF('fc',true);if(t==='Filtre à air')mSetF('fa',true)}mHints()}
function mSetHui(h){setTimeout(mStkUp,0);mHui=h;$$('#mHuis button').forEach(b=>b.classList.toggle('on',b.dataset.v===h));if(S.set.huiles.includes(h))MF.hui.value=''}
let mAirS='',mFcq='',mCau='';
function apUp(){if(!isApt(mTyp))return;const q=pn(MF.qte.value);$('#mAq div').innerHTML=[.5,1,1.5,2].map(x=>`<button type="button" data-aq="${x}"${q===x?' class="on"':''}>${qTx(x)} L</button>`).join('');$('#mAc_ div').innerHTML=Object.entries(APC).map(([k,l])=>`<button type="button" data-ac="${k}"${mCau===k?' class="on"':''}>${l}</button>`).join('');
  const m=nm(MF.mat.value),e=$('#mApI');let t='',c='';if(m&&allMats().some(x=>key(x)===key(m))){const o=vRef(m).huile.x,h=(MF.hui.value.trim()||mHui||'');if(o&&h&&nOil(h)!==nOil(o)){t=`Attention : le moteur contient de la ${o}. Évitez de mélanger.`;c='warn'}else{const A=aptOf(m,mId);t=A.n?`Déjà ${qTx(A.q)} L ajoutés ${A.lv?'depuis la dernière vidange':'en 90 jours'}`:"La prochaine vidange ne change pas";}}hint('#mApI',t,c);if(c==='warn')hint('#mRefH','')}
$('#mVid').addEventListener('click',e=>{const a=e.target.closest('[data-aq]'),c=e.target.closest('[data-ac]');if(a){MF.qte.value=qTx(+a.dataset.aq);mStkUp()}if(c)mCau=mCau===c.dataset.ac?'':c.dataset.ac;if(a||c||isApt(mTyp))setTimeout(apUp,0)});
function faUp(){const V=isVid(mTyp)&&polOn(),A=$('#mAir'),Q=$('#mFq'),st=mFl.fa?'c':mAirS;$('#mFilt').classList.toggle('noa_',V);A.hidden=!V;A.innerHTML=V?`<b>Filtre à air, contrôlé ?</b><div>${[['b','Bon'],['n','Nettoyé'],['c','Changé']].map(([k,t])=>`<button type="button" data-air="${k}"${st===k?' class="on"':''}>${t}</button>`).join('')}</div>`:'';
  Q.hidden=!mFl.fc;const m=nm(MF.mat.value);let q=mFcq;if(!q&&mFl.fc&&m&&!mId){const f=polF(m).fu;q=f?f.q:'n'}Q.innerHTML=mFl.fc?`<b>Qualité du filtre à carburant</b><div style="grid-template-columns:1fr 1fr!important">${['n','x'].map(k=>`<button type="button" data-fcq="${k}"${(q||'n')===k?' class="on"':''}>${k==='n'?'Ordinaire':'Excellente'}<br><small>${fmt(FCK_[k])} km</small></button>`).join('')}</div>`:''}
document.addEventListener('click',e=>{const a=e.target.closest('[data-air]'),q=e.target.closest('[data-fcq]');if(a){const k=a.dataset.air;if(k==='c'){mAirS='';mSetF('fa',!mFl.fa)}else{const o=mAirS===k&&!mFl.fa;mAirS=o?'':k;if(mFl.fa)mSetF('fa',false)}faUp()}if(q){mFcq=q.dataset.fcq;faUp()}});
function mSetF(k,v){setTimeout(mStkUp,0);mFl[k]=v;if(k==='fa'&&v)mAirS='';if(k==='fa'||k==='fc')setTimeout(faUp,0);$(`#mFilt [data-k=${k}]`).classList.toggle('on',v)}
$('#mTyp').onclick=e=>{const b=e.target.closest('button');b&&mSetTyp(b.dataset.v)};
$('#mHuis').onclick=e=>{const b=e.target.closest('button');b&&mSetHui(mHui===b.dataset.v?'':b.dataset.v)};
MF.hui.addEventListener('input',()=>{mHui=MF.hui.value.trim().toUpperCase();$$('#mHuis button').forEach(b=>b.classList.toggle('on',b.dataset.v===mHui))});
$('#mFilt').onclick=e=>{const b=e.target.closest('.tile');if(!b)return;const k=b.dataset.k;mSetF(k,!mFl[k]);polM=polC?key(MF.mat.value):null;if(k==='fh')oilF(mFl.fh);polUp()};
MF.int.addEventListener('input',()=>{mIntT=true;mHints()});
let mAuto={};
/* Coaster : 4 ou 6 cylindres, la quantité suit tant qu'elle n'a pas été tapée */
let mCyl=null;
const cyNow=()=>{const m=nm(MF.mat.value),k=key(m);if(!m||mId||!isVid(mTyp)||!cylT(m)||!allMats().some(x=>key(x)===k))return null;const c=cylOf(m);return{m,k,c,n:mCyl&&mCyl.m===k?mCyl.n:c,fix:!!c&&!!(findVeh(m)||{}).cyl&&!canEdit(findVeh(m))}};
function cyUp(){const b=$('#mCy'),c=cyNow();b.hidden=!c;const h=c?`<b>Moteur</b><div>${[4,6].map(n=>`<button type="button" data-mcy="${n}"${c.n===n?' class="on"':''}${c.fix?' disabled':''}>${n} cylindres</button>`).join('')}</div>`:'';if(b._h!==h){b._h=h;b.innerHTML=h}
  if(c&&c.n&&mAuto.m===c.k&&(MF.qte.value===''||MF.qte.value===mAuto.q)&&(findVeh(c.m)||{}).qte==null){const q=qTx(cylT(c.m)[c.n]+(mFl.fh?OILF():0));if(q!==mAuto.q||q!==MF.qte.value){MF.qte.value=q;mAuto.q=q;mQH(mFl.fh&&OILF()?`+${qTx(OILF())} L pour le filtre à huile`:OILF()?`+${qTx(OILF())} L si filtre à huile`:'',mFl.fh?'ok':'')}}}
function cySet(n){const c=cyNow();if(!c)return;mCyl={m:c.k,n};mAuto.m=c.k;if(mAuto.q==null)mAuto.q='';cyUp();mStkUp()}
$('#mCy').onclick=e=>{const b=e.target.closest('[data-mcy]');if(b&&!b.disabled)cySet(+b.dataset.mcy)};
function mPrefill(){const m=nm(MF.mat.value);if(!m||mId)return;const R=vRef(m);if(!mIntT)MF.int.value=R.int.x||S.set.int||'';
  if(mAuto.m===key(m))return;
  /* filtres cochés pour un autre véhicule : on ne les garde pas */
  if(polM&&polM!==key(m)&&allMats().some(x=>key(x)===key(m))){for(const k of['fh','fc','fa'])mSetF(k,false);polM=null}
  if(!mHui||mHui===mAuto.h){const h=R.huile.x||'';mSetHui(h);MF.hui.value=h&&!S.set.huiles.includes(h)?h:'';mAuto.h=h}
  if(!isApt(mTyp)&&(!MF.qte.value||MF.qte.value===mAuto.q)){const q=R.qte.x!=null?qTx(R.qte.x+(mFl.fh?OILF():0)):'';MF.qte.value=q;mAuto.q=q;mQH(q&&!mFl.fh&&OILF()?`+${qTx(OILF())} L si filtre à huile`:'')}
  mAuto.m=key(m);mRefHint(R)}
function mRefHint(R){if(!R)return hint('#mRefH','');const c=l=>l.map(([x,n])=>`${typeof x==='number'?fmt(x,x%1?1:0)+' L':x} (${n} véh.)`).join(' ou '),mr=R.mr;
  if(R.huile.s==='v')hint('#mRefH','Huile de la fiche de ce véhicule','ok');
  else if(R.huile.s==='l')hint('#mRefH','Reprise de la dernière vidange de ce véhicule','ok');
  else if(R.huile.s==='m')hint('#mRefH',`Proposé d'après ${mr.n} autre${mr.n>1?'s':''} ${mr.mod} : à vérifier${R.qte.s==='?'?' · quantités : '+c(mr.qte):''}`,'warn');
  else if(R.huile.s==='?')hint('#mRefH',`Huile variable chez les ${mr.mod} : ${c(mr.huile)}. Choisissez celle de ce véhicule.`,'warn');
  else hint('#mRefH','Aucune huile connue pour ce véhicule')}
function mReset(){navSoon();mId=null;mHr=null;mCyl=null;mAirS='';mFcq='';mCau='';polM=null;mQH('');mIntT=false;mAuto={};$('#mNst').checked=true;hint('#mRefH','');$('#mEdit').hidden=true;$('#mGo').textContent="Enregistrer l'intervention";
  for(const k of['mat','km','qte','hui','cout','op','ref','pkm','pdate','desc'])MF[k].value='';MF.date.value=today();MF.prest.value=S.set.prest||'';MF.int.value=S.set.int||'';
  mHui='';mRenderHuis();for(const[k]of FL)mSetF(k,false);mSetTyp('Vidange');if(myMats&&myMats.size===1){MF.mat.value=allMats()[0]||'';mPrefill()}$('#mMore').open=false;$('#mErr').hidden=true;phDiscard($('#mPh'));phSet($('#mPh'),'mm',null,[]);mHints()}
function mHints(){cyUp();mStkUp();apUp();const m=nm(MF.mat.value),km=pn(MF.km.value);
  if(!m){hint('#mMatH','');hint('#mKmH','')}else{const v=findVeh(m),s=state(m);
    if(s.lv)hint('#mMatH',`${v&&v.mod?modF(v.mod)+' · ':''}dernière intervention le ${fd(s.lv.date)} à ${fmt(s.lv.km)} km`);
    else if(v||allMats().some(x=>key(x)===key(m)))hint('#mMatH',`${v&&v.mod?modF(v.mod)+' · ':''}aucune vidange enregistrée`);
    else hint('#mMatH',m.length>=3?'Nouveau matricule':'',m.length>=3?'warn':'');
    const ka=kmAct(m,null,mId);
    if(km==null||isNaN(km))hint('#mKmH',ka.km!=null?`Dernier kilométrage connu : ${fmt(ka.km)} km (${fd(ka.date)})`:'');
    else if(km>=KMX)hint('#mKmH','Kilométrage impossible','bad');
    else if(ka.km!=null&&km<ka.km&&!mId)hint('#mKmH',`Inférieur au dernier kilométrage connu (${fmt(ka.km)} km)`,'warn');
    else hint('#mKmH',ka.km!=null?`+${fmt(km-ka.km)} km depuis le ${fd(ka.date)}`:'','ok')}
  const it=pn(MF.int.value),pk=pn(MF.pkm.value);const n=pk!=null&&!isNaN(pk)?pk:(km!=null&&!isNaN(km)&&it?km+it:null);
  $('#mNext').textContent=n!=null?fmt(n)+' km':'Saisissez le kilométrage';{const h=viCard(m);if($('#mVi').innerHTML!==h)$('#mVi').innerHTML=h;$('#mMatH').style.display=h?'none':''}polUp();grp(MF.km)}
acSetup(MF.mat,$('#mAc'),()=>{mPrefill();mHints();MF.km.focus()});
MF.mat.addEventListener('input',mHints);MF.mat.addEventListener('blur',()=>{MF.mat.value=cM(MF.mat.value);mPrefill();mHints()});
MF.mat.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#mAc').hidden=true;MF.km.focus()}});
for(const k of['km','pkm','date'])MF[k].addEventListener('input',mHints);
$('#mf').addEventListener('submit',async e=>{e.preventDefault();$('#mErr').hidden=true;$('#mAc').hidden=true;
  const old=mId?S.maint.find(x=>x.id===mId):null,huile=(MF.hui.value.trim()||mHui||'').toUpperCase();
  const r={id:mId||uid(),date:MF.date.value||today(),mat:cM(MF.mat.value),type:mTyp,km:pn(MF.km.value),int:isVid(mTyp)?pn(MF.int.value):null,pkm:isApt(mTyp)?null:pn(MF.pkm.value),pdate:isApt(mTyp)?'':MF.pdate.value||'',
    huile:oilR({type:mTyp})?huile:'',qte:oilR({type:mTyp})?pn(MF.qte.value):null,fh:mFl.fh,fc:mFl.fc,fa:mFl.fa,fx:mFl.fx,cout:pn(MF.cout.value),prest:MF.prest.value.trim(),ref:MF.ref.value.trim(),desc:MF.desc.value.trim(),op:mTyp==='Autre'?MF.op.value.trim():''};if(!r.op)delete r.op;if(isApt(mTyp)&&mCau)r.cau=mCau;if(!$('#mStk').hidden?!$('#mNst').checked:old&&old.nst)r.nst=true;
  if(!canWrite())return err('#mErr','Votre compte est en lecture seule.');
  if(old&&!canEdit(old))return err('#mErr','Cette intervention a été saisie par un autre utilisateur : seul le responsable peut la modifier.');
  if(!r.mat)return err('#mErr','Saisissez le matricule.',MF.mat);
  if(!isMine(r.mat))return err('#mErr',"Ce véhicule ne vous est pas affecté. Demandez au responsable.",MF.mat);
  if(r.type==='Autre'&&!r.op)return err('#mErr',"Précisez l'opération effectuée (ex. Réparation roue).",MF.op);
  if(r.km!=null&&(isNaN(r.km)||r.km<0))return err('#mErr','Kilométrage invalide.',MF.km);
  if(r.int!=null&&(isNaN(r.int)||r.int<=0))return err('#mErr','Intervalle invalide.',MF.int);
  if(r.qte!=null&&(isNaN(r.qte)||r.qte<=0))return err('#mErr',"Quantité d'huile invalide.",MF.qte);
  if(isApt(r.type)){if(r.qte==null)return err('#mErr',"Saisissez la quantité d'huile ajoutée.",MF.qte);if(!r.huile)return err('#mErr',"Choisissez l'huile ajoutée.",MF.hui)}
  if(r.cout!=null&&(isNaN(r.cout)||r.cout<0))return err('#mErr','Coût invalide.',MF.cout);
  if(r.pkm!=null&&(isNaN(r.pkm)||(r.km!=null&&r.pkm<=r.km)))return err('#mErr','Le prochain km doit être supérieur au kilométrage.',MF.pkm,'#mMore');
  if(r.date>today())return err('#mErr','La date ne peut pas être dans le futur.',MF.date);
  const kk=await kmChk(r.mat,r.km,r.date,{ex:r.id,mnt:r.cout,old:old?old.km:null});if(kk.e)return err('#mErr',kk.e,MF.km);if(kk.no){MF.km.focus();MF.km.select();return}
  const w=[],ka=kmAct(r.mat,null,r.id);
  if(!old&&!kk.ok&&r.km!=null&&ka.km!=null&&r.km<ka.km)w.push(`Kilométrage inférieur au dernier connu (${fmt(ka.km)} km le ${fd(ka.date)}).`);
  if(S.maint.some(x=>x.id!==r.id&&key(x.mat)===key(r.mat)&&x.date===r.date&&x.type===r.type&&(x.op||'')===(r.op||'')))w.push(`Une intervention « ${mLabT(r)} » existe déjà pour ce véhicule à cette date.`);
  {const vo=findVeh(r.mat);if(isVid(r.type)&&r.huile&&vo&&vo.huile&&nOil(vo.huile)!==nOil(r.huile))w.push(`Huile ${r.huile} différente de celle de la fiche du véhicule (${vo.huile}).`)}
  if(isApt(r.type)){const o=vRef(r.mat).huile.x;if(o&&nOil(o)!==nOil(r.huile))w.push(`Le moteur contient de la ${o} et vous ajoutez de la ${r.huile}.`);if(r.qte>4)w.push(`${qTx(r.qte)} L ajoutés : c'est beaucoup pour un appoint. Vérifiez la quantité, ou enregistrez une vidange.`)}
  if(r.km==null&&(!old||old.kmAtt)&&!old)w.push(isVid(r.type)?'Kilométrage non saisi : la vidange sera enregistrée « km en attente ». La prochaine vidange sera calculée quand vous le compléterez (Entretien › Échéances).':'Kilométrage non saisi : il restera « en attente » dans Entretien › Échéances.');
  if(w.length&&(await ask('À vérifier',w.join('\n'),[['Enregistrer quand même','yes','primary'],['Corriger','no']])).v!=='yes')return;
  if(r.fc)r.fcq=($('#mFq .on')||{dataset:{fcq:'n'}}).dataset.fcq;
  if(isVid(r.type)&&polOn()){if(!r.fa&&!mAirS&&!mId){const a=await ask('Filtre à air ?',`${r.mat}\nIl se contrôle à chaque vidange.`,[['Bon','b','primary'],['Nettoyé','n'],['Changé','c'],['Non contrôlé','x']]);if(a.v==='c')r.fa=true;else if(a.v!=='x')mAirS=a.v}if(!r.fa&&mAirS)r.fan=mAirS}
  {const c=cyNow();if(c&&!c.n){const a=await ask('Moteur de ce Coaster ?',`${r.mat}\nLa quantité d'huile en dépend.`,[['4 cylindres','4','primary'],['6 cylindres','6','primary'],['Je ne sais pas','x']]);if(a.v==='4'||a.v==='6'){const vide=!MF.qte.value||MF.qte.value===mAuto.q;cySet(+a.v);c.n=+a.v;if(vide)r.qte=pn(MF.qte.value)}else if(a.v!=='x')return}
    if(c&&c.n)r.cyl=c.n;else if(old&&old.cyl)r.cyl=old.cyl}
  {const po=await polAsk(r);if(po.no)return;if(po.fno)r.fno=po.fno;else if(old&&old.fno)r.fno=old.fno;const ho=await hrAsk(r);if(ho.no)return;if(ho.hr)r.hr=ho.hr;else if(old&&old.hr)r.hr=old.hr}
  const snap=snapshot();
  if(!findVeh(r.mat)&&!allMats().some(m=>key(m)===key(r.mat)&&!(old&&key(old.mat)===key(r.mat)))){const a=await newVehicle(r.mat,carbOf(r.mat));if(a==='cancel')return;
    const v=findVeh(r.mat);if(v&&r.int&&r.int!==S.set.int)v.int=r.int}
  {const v=findVeh(r.mat);if(!old&&r.cyl&&v&&v.cyl!==r.cyl&&canEdit(v))v.cyl=r.cyl}
  r.ts=old?old.ts:Date.now();if(r.km==null&&(old?old.kmAtt:true))r.kmAtt=true;r.ph=phTake($('#mPh'));if(old)putR(S.maint,old,r);else S.maint.push(r);
  save();const wasEdit=!!old;mReset();renderAll();scrollTo(0,0);const n=nextKm(r);if(!wasEdit)okFx(isVid(r.type)?'Vidange enregistrée':isApt(r.type)?'Appoint enregistré':'Intervention enregistrée',n&&r.km!=null?'Prochaine à '+fmt(n)+' km':r.mat);
  if(!wasEdit&&isApt(r.type)){const A=aptOf(r.mat);if(A.lvl)setTimeout(()=>ask(A.lvl>1?"Consommation d'huile anormale":"Consommation d'huile à surveiller",`${r.mat}\n${aptTx(A)}\n${A.lvl>1?'Faites contrôler les fuites et le moteur.':'Contrôlez le niveau plus souvent.'}`,[['Compris','no','primary']]),1500)}
  toast(wasEdit?'Modification enregistrée':`Enregistré · ${r.mat}${kmA(r)?' · km en attente':n?' · prochaine à '+fmt(n)+' km':''}`,false,()=>restore(snap));if(wasEdit)mShow('hist')});
function editM(id){const r=S.maint.find(x=>x.id===id);if(!r)return;if(isPan(r)){panDialog(r);return}hint('#mRefH','');$('#mNst').checked=!r.nst;go('maint');mShow('saisie');mId=id;
  MF.mat.value=r.mat;MF.km.value=r.km??'';MF.date.value=r.date;MF.int.value=r.int??'';MF.qte.value=r.qte!=null?String(r.qte).replace('.',','):'';MF.cout.value=r.cout??'';MF.ref.value=r.ref||'';
  MF.prest.value=r.prest||'';MF.op.value=r.op||'';MF.pkm.value=r.pkm??'';MF.pdate.value=r.pdate||'';MF.desc.value=r.desc||'';
  if(!typL().includes(r.type)){S.set.types.push(r.type);mRenderTypes()}mSetTyp(r.type);mHui=r.huile||'';mRenderHuis();MF.hui.value=S.set.huiles.includes(mHui)?'':mHui;
  mCau=r.cau||'';apUp();mAirS=r.fan||'';mFcq=r.fcq||'';for(const[k]of FL)mSetF(k,!!r[k]);$('#mMore').open=!!(r.pkm!=null||r.pdate||r.desc);phDiscard($('#mPh'));phSet($('#mPh'),'mm',r.id,r.ph);
  $('#mEditT').textContent=`Modification · ${r.mat} du ${fd(r.date)}`;$('#mEdit').hidden=false;$('#mGo').textContent='Enregistrer la modification';$('#mErr').hidden=true;mHints();scrollTo(0,0)}
$('#mCancel').onclick=()=>{mReset();mShow('hist')};
$('#mDel').onclick=async()=>{const r=S.maint.find(x=>x.id===mId);if(!r)return;if(!canEdit(r)){toast('Seul le responsable peut supprimer cette intervention',true);return}
  if((await ask('Supprimer cette intervention ?',`${r.mat} · ${mLabT(r)} · ${fd(r.date)}`,[['Supprimer','yes','red'],['Garder','no']])).v!=='yes')return;
  const snap=snapshot();S.maint=S.maint.filter(x=>x.id!==r.id);save();mReset();renderAll();mShow('hist');toast('Intervention supprimée',false,()=>restore(snap))};
function mShow(s){navSoon();mSub=s;$$('#mSub button').forEach(b=>b.classList.toggle('on',b.dataset.s===s));for(const k of['saisie','ech','docs','pan','stk','hist'])$('#m-'+k).hidden=k!==s;if(s==='ech')mRenderEch();if(s==='docs')mRenderDocs();if(s==='pan')panRender();if(s==='stk')skRender();tabV('#mSub');if(s==='hist')mRenderHist();scrollTo(0,0)}
segBind('#mSub',d=>{if(mId&&d.s!=='saisie')mReset();mShow(d.s)});

/* ---------- kilométrages en attente (entretien) ---------- */
function mRenderKmA(){const box=$('#mKmA'),keep={};$$('#mKmA input').forEach(i=>{if(i.value)keep[i.dataset.id]=i.value});
  const l=S.maint.filter(kmA).sort((a,b)=>a.date.localeCompare(b.date)||(a.ts||0)-(b.ts||0));box.hidden=!l.length;if(!l.length){box.innerHTML='';return}
  box.innerHTML=`<h3>Kilométrage à compléter (${l.length})</h3><p class="sub">Interventions enregistrées sans kilométrage. Saisissez le compteur relevé ce jour-là.</p>`+
    l.map(r=>{const ka=kmAct(r.mat,null,r.id);return`<div class="row"><span><b>${pM(r.mat)}</b> · ${esc(mLabT(r))}<small>${fd(r.date)}${ka.km!=null?' · dernier connu '+fmt(ka.km)+' km':''}</small><button type="button" data-nokm="${esc(r.id)}">Sans km</button></span><div class="unit"><input inputmode="numeric" data-id="${esc(r.id)}" placeholder="Km" aria-label="Kilométrage pour ${esc(r.mat)}"><span>km</span></div></div>`}).join('')+
    '<button class="primary" type="button" id="mKmGo" style="margin-top:12px">Valider les kilométrages</button>';
  $$('#mKmA input').forEach(i=>{if(keep[i.dataset.id])i.value=keep[i.dataset.id]})}
$('#mKmA').addEventListener('click',async e=>{const nb=e.target.closest('[data-nokm]');
  if(nb){const r=S.maint.find(x=>x.id===nb.dataset.nokm);if(!r)return;if(!canEdit(r)){toast('Seul le responsable peut modifier cette intervention',true);return}const snap=snapshot();delete r.kmAtt;save();renderAll();toast(`${r.mat} : intervention sans kilométrage`,false,()=>restore(snap));return}
  if(!e.target.closest('#mKmGo'))return;const ch=[],w=[];
  for(const i of $$('#mKmA input')){const t=i.value.trim();if(!t)continue;const r=S.maint.find(x=>x.id===i.dataset.id);if(!r)continue;
    if(!canEdit(r)){w.push(`${r.mat} : saisi par un autre utilisateur`);continue}const v=pn(t);if(v==null||isNaN(v)||v<0){toast(`${r.mat} : kilométrage invalide`,true);i.focus();return}
    {const kk=await kmChk(r.mat,v,r.date,{ex:r.id});if(kk.e)toast(kk.e,true);if(kk.e||kk.no){i.focus();return}}
    const p=recsM(r.mat,r.id).concat(S.fuel.filter(x=>key(x.mat)===key(r.mat))).filter(x=>x.km!=null&&x.date<r.date).sort((a,b)=>b.date.localeCompare(a.date))[0];
    if(p&&v<p.km)w.push(`${r.mat} : ${fmt(v)} km est inférieur au relevé du ${fd(p.date)} (${fmt(p.km)} km).`);ch.push([r,v])}
  if(!ch.length){toast(w[0]||'Saisissez au moins un kilométrage',true);return}
  if(w.length&&(await ask('À vérifier',w.slice(0,6).join('\n'),[['Enregistrer quand même','yes','primary'],['Corriger','no']])).v!=='yes')return;
  const snap=snapshot();for(const[r,v]of ch){r.km=v;delete r.kmAtt}save();renderAll();
  toast(`${ch.length} kilométrage${ch.length>1?'s':''} enregistré${ch.length>1?'s':''}`,false,()=>restore(snap))});
$('#mKmA').addEventListener('keydown',e=>{if(e.key!=='Enter'||!e.target.matches('input'))return;e.preventDefault();const l=$$('#mKmA input'),i=l.indexOf(e.target);if(i<l.length-1)l[i+1].focus();else $('#mKmGo').click()});
function ech(){return allMats().map(m=>({m,s:state(m),v:findVeh(m)})).sort((a,b)=>b.s.lvl-a.s.lvl||(a.s.rest??1e9)-(b.s.rest??1e9))}
$('#eQ').addEventListener('input',mRenderEch);
chipsBind('#mEF',d=>{mEF=d.f;mRenderEch()});
document.addEventListener('click',async e=>{const k=e.target.closest('[data-ukm]'),vd=e.target.closest('[data-vid]');
  if(k){const m=k.dataset.ukm,ka=kmAct(m);
    const a=await ask('Kilométrage actuel',`${m}${ka.km!=null?'\nDernier connu : '+fmt(ka.km)+' km':''}`,[['Enregistrer','ok','primary'],['Annuler','no']],'<div class="fld"><div class="scw kmw"><div class="unit"><input id="ukm" inputmode="numeric" placeholder="Compteur"><span>km</span></div>'+camB('ukm',m)+'</div></div>');
    if(a.v!=='ok')return;const v=pn(a.ukm);if(v==null||isNaN(v)||v<0){toast('Kilométrage invalide',true);return}if(ka.km!=null&&v<ka.km){toast(`Inférieur au dernier connu (${fmt(ka.km)} km)`,true);return}{const kk=await kmChk(m,v,today());if(kk.e)toast(kk.e,true);if(kk.e||kk.no)return}
    let veh=findVeh(m);if(veh&&!canEdit(veh)){toast('Seul le responsable peut modifier cette fiche véhicule',true);return}if(!veh){veh={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(veh)}veh.km=v;veh.kmDate=today();save();renderAll();toast('Kilométrage mis à jour')}
  if(vd){NV.fw=true;mReset();go('maint');mShow('saisie');MF.mat.value=vd.dataset.vid;mSetTyp('Vidange');mPrefill();const ka=kmAct(vd.dataset.vid);if(ka.km!=null)MF.km.value=ka.km;mHints();for(const f of(vd.dataset.fs||'').split(',').filter(Boolean))if(!mFl[f])$(`#mFilt [data-k=${f}]`).click();MF.km.focus();MF.km.select()}});
function kM(l){return`<div class="kpi g"><small>Coût total</small><b>${fmt(sum(l,r=>r.cout))} DA</b></div><div class="kpi"><small>Interventions</small><b>${l.length}</b></div><div class="kpi"><small>Vidanges</small><b>${l.filter(r=>isVid(r.type)).length}</b></div>`}
chipsBind('#mPer',d=>{HX.m.d=null;mP=d.p;mRenderHist()});chipsBind('#mHT',d=>{mHT=d.t;mRenderHist()});$('#mQ').addEventListener('input',mRenderHist);


/* =============== DOCUMENTS =============== */
const ICDOC='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M9 14l2 2 4-4"/></svg>';
const dLab=d=>d.type==='Autre'&&d.lib?d.lib:d.type;
const dKey=d=>key(d.mat)+'|'+d.type+'|'+(d.type==='Autre'?nm(d.lib):'');
function docCur(){const m=new Map();for(const d of S.docs){const k=dKey(d),o=m.get(k);if(!o||(d.dexp||'')>(o.dexp||'')||((d.dexp||'')===(o.dexp||'')&&(d.dem||'')>(o.dem||'')))m.set(k,d)}return m}
function dLvl(d){const n=daysTo(d.dexp);return n==null?0:n<0?4:n===0?3:n<=S.set.du?2:n<=S.set.dj?1:0}
const DST=['À jour','À renouveler','Urgent',"Expire aujourd'hui",'Expiré'];
const dTxt=n=>n==null?'':n<0?`expiré depuis ${-n} j`:n===0?"expire aujourd'hui":`expire dans ${n} j`;
function docAlerts(){return[...docCur().values()].map(d=>({d,lvl:dLvl(d),n:daysTo(d.dexp)})).filter(x=>x.lvl>0).sort((a,b)=>a.n-b.n)}
const addYear=s=>{const y=+s.slice(0,4)+1;return s.slice(5)==='02-29'?y+'-02-28':y+s.slice(4)};
let dF='cur';
const docForm=(v,e)=>`${e?`<p class="err">${esc(e)}</p>`:''}<div class="fld"><label for="ddMat">Matricule</label><input id="ddMat" list="ddMl" autocapitalize="characters" spellcheck="false" value="${esc(v.mat)}"><datalist id="ddMl">${allMats().map(m=>`<option value="${esc(m)}">`).join('')}</datalist></div>
  <div class="row2"><div class="fld"><label for="ddType">Type</label><select id="ddType">${(DT.includes(v.type)?DT:[...DT,v.type]).map(t=>`<option${t===v.type?' selected':''}>${esc(t)}</option>`).join('')}</select></div><div class="fld"><label for="ddLib">Libellé (si « Autre »)</label><input id="ddLib" value="${esc(v.lib||'')}"></div></div>
  <div class="row2"><div class="fld"><label for="ddRef">N° / référence</label><input id="ddRef" spellcheck="false" value="${esc(v.ref||'')}"></div><div class="fld"><label for="ddOrg">Organisme / assureur</label><input id="ddOrg" value="${esc(v.org||'')}"></div></div>
  <div class="row2"><div class="fld"><label for="ddDem">Date d'émission</label><input type="date" id="ddDem" value="${esc(v.dem||'')}"></div><div class="fld"><label for="ddExp">Date d'expiration</label><input type="date" id="ddExp" value="${esc(v.dexp||'')}"></div></div>
  <div class="row2"><div class="fld"><label for="ddCout">Coût</label><div class="unit"><input id="ddCout" inputmode="decimal" value="${esc(v.cout??'')}"><span>DA</span></div></div><div class="fld"><label for="ddObs">Observations</label><input id="ddObs" value="${esc(v.obs||'')}"></div></div>
  <div class="ph maint" id="ddPh"></div>`;
async function docDialog(d,renew,pm,pt){const isNew=!d||!!renew,ro=!isNew&&!canEdit(d);
  if(isNew&&!canWrite()){toast('Votre compte est en lecture seule',true);return}
  let v=!d?{mat:pm||'',type:pt||'Assurance',lib:'',ref:'',org:'',dem:'',dexp:'',cout:null,obs:'',ph:[]}
    :renew?{mat:d.mat,type:d.type,lib:d.lib||'',ref:'',org:d.org||'',dem:today(),dexp:d.dexp?addYear(d.dexp):'',cout:null,obs:'',ph:[]}:{...d,ph:[...(d.ph||[])]};
  let e='';
  for(;;){
    const p=ask(isNew?(renew?'Renouveler le document':'Nouveau document'):`${dLab(d)} · ${d.mat}`,ro?'Saisi par un autre utilisateur : consultation seulement.':renew?`Remplace le document qui expire le ${fd(d.dexp)}.`:'',
      ro?[['Fermer','no','primary']]:isNew?[['Enregistrer','ok','primary'],['Annuler','no']]:[['Enregistrer','ok','primary'],['Supprimer','del','red'],['Annuler','no']],docForm(v,e));
    const box=$('#ddPh');phMount(box,'Photo du document');phSet(box,'md',isNew?null:d.id,v.ph,ro);if(ro)$$('#mdX input,#mdX select').forEach(i=>{if(i.type!=='file')i.disabled=true});
    const a=await p;
    if(a.v==='no'){phDiscard(box);return}
    if(a.v==='del'){phDiscard(box);if((await ask('Supprimer ce document ?',`${d.mat} · ${dLab(d)} · expire le ${fd(d.dexp)}`,[['Supprimer','yes','red'],['Garder','no']])).v!=='yes')return;
      const snap=snapshot();S.docs=S.docs.filter(x=>x.id!==d.id);save();renderAll();toast('Document supprimé',false,()=>restore(snap));return}
    v={...v,mat:cM(a.ddMat),type:a.ddType,lib:a.ddType==='Autre'?(a.ddLib||'').trim():'',ref:(a.ddRef||'').trim(),org:(a.ddOrg||'').trim(),dem:a.ddDem||'',dexp:a.ddExp||'',cout:pn(a.ddCout),obs:(a.ddObs||'').trim(),ph:phTake(box)};
    e=!v.mat?'Saisissez le matricule.':!isMine(v.mat)?"Ce véhicule ne vous est pas affecté.":!v.dexp?"Saisissez la date d'expiration.":v.dem&&v.dem>v.dexp?"La date d'expiration doit être après la date d'émission.":v.cout!=null&&(isNaN(v.cout)||v.cout<0)?'Coût invalide.':v.type==='Autre'&&!v.lib?'Précisez le libellé du document (type « Autre »).':'';
    if(e)continue;
    const snap=snapshot();
    if(!findVeh(v.mat)&&!allMats().some(m=>key(m)===key(v.mat))){const r=await newVehicle(v.mat,carbOf(v.mat));if(r==='cancel')return}
    if(isNew){v.id=uid();v.ts=Date.now();delete v.by;delete v.upd;S.docs.push(v)}else{const i=S.docs.findIndex(x=>x.id===d.id);if(i>=0)S.docs[i]=v;else S.docs.push(v)}
    save();renderAll();const n=daysTo(v.dexp);
    toast(isNew?`Document enregistré · ${v.mat} · ${dTxt(n)}`:'Modification enregistrée',false,()=>restore(snap));return}}
$('#dNew').onclick=()=>docDialog(null);
chipsBind('#dF',x=>{dF=x.f;mRenderDocs()});$('#dQ').addEventListener('input',mRenderDocs);
document.addEventListener('click',e=>{const a=e.target.closest('[data-ed]'),b=e.target.closest('[data-rd]');
  if(a){const d=S.docs.find(x=>x.id===a.dataset.ed);if(d)docDialog(d)}if(b){const d=S.docs.find(x=>x.id===b.dataset.rd);if(d)docDialog(d,true)}});


/* =============== PANNES =============== */
const ICW='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3zM12 10v4M12 17h.01"/></svg>';
let pnF='all';
const pans=()=>S.maint.filter(isPan),panCur=m=>S.maint.find(r=>panOpen(r)&&key(r.mat)===key(m));
const panJ=r=>Math.max(0,dDiff(r.date,r.rem||today())),jT=n=>n<=0?"aujourd'hui":n+' jour'+(n>1?'s':'');
function kP(l){return`<div class="kpi g"><small>Coût total</small><b>${fmt(sum(l,r=>r.cout))} DA</b></div><div class="kpi"><small>Pannes</small><b>${l.length}${l.filter(panOpen).length?' ('+l.filter(panOpen).length+')':''}</b></div><div class="kpi"><small>Jours d'arrêt</small><b>${fmt(sum(l,panJ))}</b></div>`}
const camB=(f,x)=>`<button type="button" class="scanb" data-cam="${f}" data-x="${esc(x||'')}" aria-label="Lire le compteur avec la caméra"><svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l1.6-2.5h6.8L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.4"/></svg></button>`;
const panForm=(v,e)=>`${e?`<p class="err">${esc(e)}</p>`:''}<div class="fld"><label for="pnMat">Matricule</label><div class="scw"><input id="pnMat" list="pnMl" autocapitalize="characters" spellcheck="false" value="${esc(v.mat)}"><button type="button" class="scanb" data-scan="p" aria-label="Scanner le QR ou la plaque du véhicule"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/><path d="M8 8h3v3H8zM13 13h3v3h-3zM13 8h3M8 13v3"/></svg></button></div><datalist id="pnMl">${allMats().map(m=>`<option value="${esc(m)}">`).join('')}</datalist></div>
  <div class="fld"><label for="pnOp">Nature de la panne</label><input id="pnOp" dir="auto" value="${esc(v.op||'')}" placeholder="ex. embrayage, démarreur, fuite d'huile"></div>
  <div class="fld"><label for="pnDate">Date de la panne</label><input type="date" id="pnDate" value="${esc(v.date)}"></div><div class="fld"><label for="pnKm">Kilométrage</label><div class="scw kmw"><div class="unit"><input id="pnKm" inputmode="numeric" value="${esc(typeof v.km==='number'&&isNaN(v.km)?'':v.km??'')}" placeholder="Facultatif"><span>km</span></div>${camB('pnKm',v.id)}</div></div>
  <div class="row2"><div class="fld"><label for="pnPrest">Garage / réparateur</label><input id="pnPrest" dir="auto" value="${esc(v.prest||'')}"></div><div class="fld"><label for="pnCout">Coût</label><div class="unit"><input id="pnCout" inputmode="decimal" value="${esc(typeof v.cout==='number'&&isNaN(v.cout)?'':v.cout??'')}"><span>DA</span></div></div></div>
  <div class="fld"><label for="pnRem">Remis en service le (vide = toujours en panne)</label><input type="date" id="pnRem" value="${esc(v.rem||'')}"></div>
  <div class="fld"><label for="pnDesc">Description</label><input id="pnDesc" dir="auto" value="${esc(v.desc||'')}"></div><div class="ph maint" id="pnPh"></div>`;
async function panDialog(r,pm){const isNew=!r,ro=!isNew&&!canEdit(r);if(isNew&&!canWrite()){toast('Votre compte est en lecture seule',true);return}
  let v=isNew?{mat:pm||(myMats&&myMats.size===1?allMats()[0]||'':''),type:'Panne',op:'',date:today(),km:null,prest:'',cout:null,rem:'',desc:'',ph:[]}:{...r,ph:[...(r.ph||[])]},e='';
  for(;;){const p=ask(isNew?'Signaler une panne':`Panne · ${r.mat}`,ro?'Saisi par un autre utilisateur : consultation seulement.':'',ro?[['Fermer','no','primary']]:isNew?[['Enregistrer','ok','primary'],['Annuler','no']]:[['Enregistrer','ok','primary'],['Supprimer','del','red'],['Annuler','no']],panForm(v,e));
    const box=$('#pnPh');phMount(box,'Photo (panne ou facture)',true);phSet(box,'mm',isNew?null:r.id,v.ph,ro);if(ro){$$('#mdX input').forEach(i=>{if(i.type!=='file')i.disabled=true});$$('#mdX .scanb').forEach(b=>b.remove())};
    const a=await p;if(a.v==='no'){phDiscard(box);return}
    if(a.v==='del'){phDiscard(box);if((await ask('Supprimer cette panne ?',`${r.mat} · ${r.op||''} · ${fd(r.date)}`,[['Supprimer','yes','red'],['Garder','no']])).v!=='yes')return;
      const sn=snapshot();S.maint=S.maint.filter(x=>x.id!==r.id);save();renderAll();toast('Panne supprimée',false,()=>restore(sn));return}
    v={...v,mat:cM(a.pnMat),op:(a.pnOp||'').trim(),date:a.pnDate||today(),km:pn(a.pnKm),prest:(a.pnPrest||'').trim(),cout:pn(a.pnCout),rem:a.pnRem||'',desc:(a.pnDesc||'').trim(),ph:phTake(box)};
    const dup=S.maint.find(x=>x.id!==v.id&&panOpen(x)&&key(x.mat)===key(v.mat));
    e=!v.mat?'Saisissez le matricule.':!isMine(v.mat)?'Ce véhicule ne vous est pas affecté.':!v.op?'Précisez la nature de la panne.':v.date>today()?'La date ne peut pas être dans le futur.':v.km!=null&&(isNaN(v.km)||v.km<0)?'Kilométrage invalide.':v.cout!=null&&(isNaN(v.cout)||v.cout<0)?'Coût invalide.':v.rem&&v.rem<v.date?'La remise en service doit être après la panne.':v.rem>today()?'La remise en service ne peut pas être dans le futur.':!v.rem&&dup?`Ce véhicule a déjà une panne en cours (${dup.op}, ${fd(dup.date)}).`:'';
    if(e)continue;
    {const kk=await kmChk(v.mat,v.km,v.date,{ex:v.id,mnt:v.cout,old:isNew?null:r.km});if(kk.e||kk.no){e=kk.e||'Vérifiez le kilométrage.';continue}}
    const sn=snapshot();if(!findVeh(v.mat)&&!allMats().some(m=>key(m)===key(v.mat))){const x=await newVehicle(v.mat,carbOf(v.mat));if(x==='cancel')continue}
    if(isNew){v.id=uid();v.ts=Date.now();S.maint.push(v)}else{const i=S.maint.findIndex(x=>x.id===r.id);if(i>=0)S.maint[i]=v;else S.maint.push(v)}
    save();renderAll();if(isNew)okFx('Panne signalée',v.mat);toast(isNew?`Panne enregistrée · ${v.mat}`:'Modification enregistrée',false,()=>restore(sn));return}}
async function panDone(r){if(!canEdit(r)){toast('Seul le responsable peut modifier cette panne',true);return}
  const a=await ask('Remise en service',`${r.mat} · ${r.op||''}\nEn panne depuis le ${fd(r.date)}.`,[['Confirmer','ok','primary'],['Annuler','no']],`<div class="row2"><div class="fld"><label for="prD">Remis en service le</label><input type="date" id="prD" value="${today()}"></div><div class="fld"><label for="prC">Coût</label><div class="unit"><input id="prC" inputmode="decimal" value="${esc(r.cout??'')}"><span>DA</span></div></div></div>`);
  if(a.v!=='ok')return;const c=pn(a.prC),d=a.prD||today();if(d<r.date||d>today()){toast('Date de remise en service invalide',true);return}if(c!=null&&(isNaN(c)||c<0)){toast('Coût invalide',true);return}
  const sn=snapshot(),x=S.maint.find(y=>y.id===r.id);if(!x)return;x.rem=d;x.cout=c;save();renderAll();toast(`${x.mat} remis en service · ${panJ(x)?jT(panJ(x)):'moins d\'un jour'} d'arrêt`,false,()=>restore(sn))}
chipsBind('#pnF',d=>{pnF=d.f;panRender()});$('#pnQ').addEventListener('input',panRender);
document.addEventListener('click',e=>{const n=e.target.closest('[data-newpan]'),o=e.target.closest('[data-pn]'),d=e.target.closest('[data-pr]');
  if(n)panDialog(null,n.dataset.newpan!=='1'?n.dataset.newpan:'');if(o){const r=S.maint.find(x=>x.id===o.dataset.pn);if(r)panDialog(r)}if(d){const r=S.maint.find(x=>x.id===d.dataset.pr);if(r)panDone(r)}
  if(e.target.closest('[data-gopan]')){go('maint');mShow('pan')}
  if(e.target.closest('#hEq,[data-goeq]')){vhTab='e';openVeh(null)}});

/* =============== ÉQUIPES 28/28 =============== */
const ICT='<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>';
let vhTab='v';
const relT=r=>r.left<=0?"relève aujourd'hui":r.left===1?'relève demain':`relève dans ${r.left} jours`;
function relevs(max){return S.veh.filter(v=>isMine(v.mat)).map(v=>({v,r:rotAt(v,today())})).filter(x=>x.r&&x.r.left<=max).sort((a,b)=>a.r.left-b.r.left)}
function eqRender(){const q=key($('#vhQ').value),all=S.veh.filter(v=>isMine(v.mat)&&drvL(v).length),l=all.filter(v=>!q||key(v.mat).includes(q)||key(v.mod).includes(q)||drvL(v).some(d=>key(d.n).includes(q)||telN(d.t).includes(q)))
    .map(v=>({v,r:rotAt(v,today())})).sort((a,b)=>(a.r?a.r.left:1e6)-(b.r?b.r.left:1e6)||a.v.mat.localeCompare(b.v.mat)),two=all.filter(v=>drvL(v).length>1),no=two.filter(v=>!rotAt(v,today())).length,adm=canEdit(null)&&canWrite()&&(!user||role==='admin');
  $('#vhLs').textContent=`${sum(all,v=>drvL(v).length)} chauffeurs · ${all.length} véhicule${all.length>1?'s':''} · ${relevs(7).length} relève${relevs(7).length>1?'s':''} dans 7 jours`;
  $('#eqB').innerHTML=eqHead(all)
    +(l.length?l.map(x=>teamCard(x.v)).join(''):`<div class="empty">${all.length?'Aucun résultat.':'Aucun chauffeur. Ouvrez la fiche d\'un véhicule puis « Modifier » pour ajouter ses deux chauffeurs.'}</div>`)}
async function relDialog(v){if(!canEdit(v)||!canWrite()){toast('Seul le responsable peut modifier les équipes',true);return}const r=rotAt(v,today()),nx=r?1-r.w:0,opt=[0,1].map(i=>`<option value="${i}"${i===nx?' selected':''}>${'AB'[i]} · ${esc(v.drv[i].n)}</option>`).join('');
  const a=await ask('Relève des chauffeurs',v.mat,[['Enregistrer','ok','primary'],['Annuler','no']],`<div class="fld"><label for="rlW">Prend le service</label><select id="rlW">${opt}</select></div><div class="fld"><label for="rlD">À partir du</label><input type="date" id="rlD" value="${today()}"></div>`);
  if(a.v!=='ok'||!a.rlD)return;const sn=snapshot(),x=findVeh(v.mat);if(!x)return;setRel(x,a.rlD,+a.rlW);save();renderAll();toast(`${x.mat} : prochaine relève le ${fd(rotAt(x,a.rlD).next)}`,false,()=>restore(sn))}
/* saisie rapide : une date par véhicule */
let rqD=null;const rqL=()=>S.veh.filter(v=>isMine(v.mat)&&drvL(v).length>1);
const rqNow=v=>{const r=rotAt(v,today());return r?{w:r.w,d:r.since}:{w:null,d:''}};
const rqV=v=>({...rqNow(v),...((rqD||{})[key(v.mat)]||{})}),rqCh=v=>{const n=rqNow(v),x=rqV(v);return x.w!==n.w||x.d!==n.d};
const rqErr=x=>x.d&&x.d>today()?'La date ne peut pas être dans le futur.':'';
function rqHint(v){const x=rqV(v),e=rqErr(x);if(e)return[e,'bad'];if(x.w==null&&!x.d)return['À remplir',''];if(x.w==null)return['Choisissez le chauffeur','warn'];if(!x.d)return['Saisissez la date','warn'];
  const r=rotAt({...v,rel:[{d:x.d,w:x.w}]},today()),t=`En service : ${v.drv[r.w].n} · prochaine relève le ${fd(r.next)}`;return[t,dDiff(x.d,today())>=ROT?'warn':'ok']}
function rqBar(){const l=rqL().filter(rqCh),n=l.filter(v=>{const x=rqV(v);return x.w!=null&&x.d&&!rqErr(x)}).length,b=$('#rqGo');if(b){b.disabled=!n;b.style.opacity=n?1:.55;b.textContent=n?`Enregistrer ${n} véhicule${n>1?'s':''}`:'Rien à enregistrer'}}
function rqRender(){if(!rqD)rqD=S.rqD&&typeof S.rqD==='object'?S.rqD:{};const q=key($('#vhQ').value),all=rqL().sort((a,b)=>(!!rotAt(a,today()))-(!!rotAt(b,today()))||nm(a.mod).localeCompare(nm(b.mod))||a.mat.localeCompare(b.mat)),l=all.filter(v=>!q||key(v.mat).includes(q)||key(v.mod).includes(q)||drvL(v).some(d=>key(d.n).includes(q)));
  $('#vhLs').textContent=`Dernière relève de chaque véhicule · ${all.filter(v=>rotAt(v,today())).length} sur ${all.length} saisies`;
  $('#rqB').innerHTML='<p class="note" style="margin:0 2px 12px">Touchez le chauffeur qui a pris le service à la dernière relève, puis sa date. Remplissez ceux que vous connaissez, le reste peut attendre.</p>'+
    (l.length?l.map(v=>{const x=rqV(v),h=rqHint(v),k=key(v.mat);return`<div class="veh" data-rq="${esc(k)}"><div class="top"><div><b>${pM(v.mat)}</b><div class="md">${esc(modF(v.mod))}</div></div>${rotAt(v,today())&&!rqCh(v)?'<span class="st">Saisie</span>':''}</div>
      <div class="rqs">${[0,1].map(i=>`<button type="button" data-w="${i}" aria-pressed="${x.w===i}"${x.w===i?' class="on"':''}><bdi>${esc(v.drv[i].n)}</bdi></button>`).join('')}</div>
      <div class="rqd"><label for="rq_${esc(k)}">A pris le service le</label><input type="date" id="rq_${esc(k)}" max="${today()}" value="${esc(x.d)}"></div><div class="hint ${h[1]}"><bdi>${esc(h[0])}</bdi></div></div>`}).join(''):`<div class="empty">${all.length?'Aucun résultat.':'Aucun véhicule avec deux chauffeurs.'}</div>`)
    +(all.length?'<div class="rqb"><button class="primary" type="button" id="rqGo"></button></div>':'');rqBar()}
function rqSet(k,o){const v=findVeh(k);if(!v)return;rqD[k]={...rqV(v),...o};S.rqD=rqD;persist();const c=$(`#rqB [data-rq="${k}"]`),x=rqV(v),h=rqHint(v);c.querySelectorAll('[data-w]').forEach(b=>{const on=x.w===+b.dataset.w;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});const e=c.querySelector('.hint');e.className='hint '+h[1];e.innerHTML='<bdi>'+esc(h[0])+'</bdi>';const t=c.querySelector('.st');if(t&&rqCh(v))t.remove();rqBar()}
$('#rqB').addEventListener('click',e=>{const b=e.target.closest('[data-w]');if(b)rqSet(b.closest('[data-rq]').dataset.rq,{w:+b.dataset.w});
  if(e.target.closest('#rqGo')){const l=rqL().filter(v=>{const x=rqV(v);return rqCh(v)&&x.w!=null&&x.d&&!rqErr(x)&&canEdit(v)});if(!l.length)return;const sn=snapshot(),d0={...rqD};for(const v of l){const x=rqV(v);setRel(v,x.d,x.w);delete rqD[key(v.mat)]}S.rqD=rqD;save();const inc=rqL().filter(rqCh).length;renderAll();scrollTo(0,0);
    toast(`${l.length} véhicule${l.length>1?'s':''} enregistré${l.length>1?'s':''}${inc?` · ${inc} incomplet${inc>1?'s':''}`:''}`,false,()=>{rqD=d0;S.rqD=d0;restore(sn)})}});
$('#rqB').addEventListener('change',e=>{const c=e.target.closest('[data-rq]');if(c&&e.target.type==='date')rqSet(c.dataset.rq,{d:e.target.value})});
segBind('#vhS',d=>{vhTab=d.s;$('#vhQ').value='';vhList();navSoon()});
document.addEventListener('click',e=>{const a=e.target.closest('[data-eqe]'),b=e.target.closest('[data-eqr]');if(a)vehDialog(findVeh(a.dataset.eqe));if(b)relDialog(findVeh(b.dataset.eqr));if(e.target.closest('#eqAll')){vhTab='r';$('#vhQ').value='';vhList();navSoon();scrollTo(0,0)}});

/* =============== FICHES À COMPLÉTER =============== */
const CPL={mod:'Modèle',km:'Km',huile:'Huile',int:'Intervalle',drv:'Chauffeur'};let cpF='';
const cpAdm=()=>canWrite()&&(!user||role==='admin')||(!user);
function cpMiss(m){const v=findVeh(m),R=vRef(m),o=[];if(!modF(v&&v.mod))o.push('mod');if(kmAct(m).km==null)o.push('km');if(!['v','l'].includes(R.huile.s))o.push('huile');if(!['v','l'].includes(R.int.s))o.push('int');if(!drvL(v).length)o.push('drv');return{m,v,R,o}}
const cpAll=()=>allMats().map(cpMiss).filter(x=>x.o.length).sort((a,b)=>b.o.length-a.o.length||a.m.localeCompare(b.m));
function cpRender(){if(PC()){pcCp();return}const keep={};$$('#cpB [data-cp]').forEach(i=>{if(i.value)keep[i.dataset.m+'|'+i.dataset.cp]=i.value});const q=key($('#vhQ').value),all=cpAll(),l=all.filter(x=>(!cpF||x.o.includes(cpF))&&(!q||key(x.m).includes(q)||key(x.v&&x.v.mod).includes(q))),tot=allMats().length,mods=[...mpUsed()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
  $('#vhLs').textContent=all.length?`${tot-all.length} fiches complètes sur ${tot}`:`Les ${tot} fiches sont complètes`;
  const F=(x,k,ph,ex)=>`<div class="fld"><label for="cp_${k}_${key(x.m)}">${{mod:'Marque et modèle',km:'Kilométrage actuel',huile:'Huile',int:'Intervalle (km)'}[k]}</label><input id="cp_${k}_${key(x.m)}" data-cp="${k}" data-m="${esc(key(x.m))}" value="${esc(keep[key(x.m)+'|'+k]||'')}" placeholder="${esc(ph)}" ${ex||''}></div>`;
  $('#cpB').innerHTML=`<div class="chips sc" id="cpC" style="margin-bottom:12px"><button type="button" data-k=""${cpF?'':' class="on"'}>Tout (${all.length})</button>${Object.entries(CPL).map(([k,t])=>`<button type="button" data-k="${k}"${cpF===k?' class="on"':''}>${t} (${all.filter(x=>x.o.includes(k)).length})</button>`).join('')}</div>
   <datalist id="cpHl">${S.set.huiles.map(h=>`<option value="${esc(h)}">`).join('')}</datalist>`+
   (l.length?'<div class="k_ l_">'+l.map(x=>{const mr=x.R.mr,sg=x.o.includes('huile')&&mr?mr.huile.slice(0,3):[],si=x.o.includes('int')&&mr?mr.int.slice(0,2):[],f=x.o.filter(k=>k!=='drv');
    return qR('p|'+x.m,`<span>${pM(x.m)}<small>${esc(modF(x.v&&x.v.mod)||'')}${x.v&&x.v.mod?' · ':''}${esc(x.o.map(k=>CPL[k].toLowerCase()).join(', '))}</small></span><span class="lk_">Compléter</span>`,`
     ${f.length?`<div class="cpg">${f.map(k=>k==='mod'?`<div class="fld"><label for="cp_mod_${key(x.m)}">Marque et modèle</label><select id="cp_mod_${key(x.m)}" data-cp="mod" data-m="${esc(key(x.m))}"><option value="">Choisir…</option>${mods.map(o=>`<option${keep[key(x.m)+'|mod']===o?' selected':''}>${esc(o)}</option>`).join('')}<option value="*">Autre…</option></select></div>`:k==='km'?F(x,k,'Compteur','inputmode="numeric"'):k==='huile'?F(x,k,'ex. 10W40','list="cpHl" autocapitalize="characters"'):F(x,k,String(S.set.int),'inputmode="numeric"')).join('')}</div>`:''}
     ${sg.length||si.length?`<div>${sg.map(h=>`<button type="button" class="sg" data-sg="huile" data-m="${esc(key(x.m))}" data-x="${esc(h[0])}">${esc(h[0])} (${h[1]} véh.)</button>`).join('')}${si.map(h=>`<button type="button" class="sg" data-sg="int" data-m="${esc(key(x.m))}" data-x="${h[0]}">${fmt(h[0])} km (${h[1]} véh.)</button>`).join('')}</div>`:''}
     <div class="va">${x.o.includes('drv')?`<button type="button" data-cpd="${esc(x.m)}">Ajouter les chauffeurs</button>`:''}${f.length?`<button type="button" class="g" data-cps="${esc(x.m)}">Enregistrer</button>`:''}</div>`,1)}).join('')+'</div>':`<div class="empty">${all.length?'Aucun véhicule pour ce filtre.':'Toutes les fiches sont complètes.'}</div>`)}
$('#cpB').addEventListener('change',e=>{const i=e.target;if(i.dataset.cp==='mod'&&i.value==='*'){i.value='';const v=S.veh.find(x=>key(x.mat)===i.dataset.m),m=v?v.mat:allMats().find(x=>key(x)===i.dataset.m);vehDialog(v||{mat:m,mod:'',carb:carbOf(m),int:null,_new:1})}});
$('#cpB').addEventListener('click',async e=>{const c=e.target.closest('#cpC button'),g=e.target.closest('[data-sg]'),d=e.target.closest('[data-cpd]'),sv=e.target.closest('[data-cps]');
  if(c){cpF=c.dataset.k;cpRender()}if(g)$(`#cp_${g.dataset.sg}_${g.dataset.m}`).value=g.dataset.x;
  const vOf=m=>{let v=findVeh(m);if(!v){v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}return v};
  if(d)vehDialog(findVeh(d.dataset.cpd)||{mat:d.dataset.cpd,mod:'',carb:carbOf(d.dataset.cpd),int:null,_new:1});
  if(sv){const m=sv.dataset.cps,k=key(m),g=x=>{const i=$(`#cp_${x}_${k}`);return i?i.value.trim():''},mo=modF(g('mod')),h=nOil(g('huile')),km=pn(g('km')),it=pn(g('int'));
    if(!mo&&!h&&km==null&&it==null){toast('Remplissez au moins une case',true);return}if(km!=null&&(isNaN(km)||km<0)){toast('Kilométrage invalide',true);return}if(it!=null&&(isNaN(it)||it<500||it>60000)){toast('Intervalle invalide (500 à 60 000 km)',true);return}
    if(km!=null){const kk=await kmChk(m,km,today());if(kk.e)toast(kk.e,true);if(kk.e||kk.no)return}
    const sn=snapshot(),v=vOf(m);if(mo)v.mod=mo;if(h)v.huile=h;if(km!=null){v.km=km;v.kmDate=today()}if(it!=null)v.int=it;$$(`#cpB [data-m="${k}"]`).forEach(i=>{if(i.dataset.cp)i.value=''});save();renderAll();toast(`${m} : fiche mise à jour`,false,()=>restore(sn))}});

/* =============== WHATSAPP =============== */
const ICWA='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.3-4A8 8 0 1 1 8.2 18.8z"/><path d="M9 9.5c.3 3 2.5 5.2 5.5 5.5l1-1.6-2-1-1 .8c-.9-.4-1.5-1-1.9-1.9l.8-1-1-2z"/></svg>',ICS='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8"/></svg>',ICB='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M8 11l4 4 4-4M5 20h14"/></svg>';
/* dans une phrase arabe, 000303-423-16 et 213 581 se retournent : une marque invisible de chaque côté garde l'ordre, dans WhatsApp aussi */
const waN=t=>/[\u0600-\u06ff]/.test(t)?t.replace(/\u200e/g,'').replace(/[+\d](?:[\d .,:\/\-\u202f\u00a0]*\d)?/g,x=>/\d/.test(x)?'\u200e'+x+'\u200e':x):t;
const waMsg=(...a)=>waN(waTx(...a));
function waTx(t,L,n,v){const m=v.mat,s=state(m),r=rotAt(v,today()),ar=L==='ar',d=[...docCur().values()].filter(x=>key(x.mat)===key(m)&&dLvl(x)>0).sort((a,b)=>(a.dexp||'').localeCompare(b.dexp||''))[0];
  const H=ar?`السلام عليكم ${n}،\n`:`Bonjour ${n},\n`,E=ar?'\nشكراً.':'\nMerci.';
  if(t==='rel'&&r)return H+(ar?`نذكّرك بأنك تستلم المركبة ${m} يوم ${fd(r.next)}.`:`rappel : vous prenez le service du véhicule ${m} le ${fd(r.next)}.`)+E;
  if(t==='vid'&&s.next!=null)return H+(ar?`المركبة ${m} ${s.rest!=null&&s.rest<0?`تجاوزت موعد تغيير الزيت بـ ${fmt(-s.rest)} كم`:`تحتاج إلى تغيير الزيت عند ${fmt(s.next)} كم${s.rest!=null?`، وبقي ${fmt(s.rest)} كم`:''}`}. من فضلك أحضرها إلى الورشة.`:`le véhicule ${m} ${s.rest!=null&&s.rest<0?`a dépassé sa vidange de ${fmt(-s.rest)} km`:`doit faire sa vidange à ${fmt(s.next)} km${s.rest!=null?` (reste ${fmt(s.rest)} km)`:''}`}. Merci de l'amener à l'atelier.`)+(polOn()&&polF(m).f.length?(ar?`\nالمطلوب مع الزيت: ${polF(m).f.map(k=>({fh:'فلتر الزيت',fc:'فلتر الوقود',fa:'فلتر الهواء'})[k]).join('، ')}.`:`\nÀ faire avec la vidange : ${polF(m).f.map(k=>FN[k].toLowerCase()).join(', ')}.`):'')+(ar?E:'');
  if(t==='doc'&&d)return H+(ar?`وثيقة «${DTA[d.type]||dLab(d)}» للمركبة ${m} تنتهي يوم ${fd(d.dexp)}.`:`le document « ${dLab(d)} » du véhicule ${m} expire le ${fd(d.dexp)}.`)+E;
  if(t==='km')return H+(ar?`من فضلك أرسل لي صورة عدّاد الكيلومترات للمركبة ${m}.`:`merci de m'envoyer une photo du compteur du véhicule ${m}.`)+(ar?E:'');
  return H}
async function waDialog(m,i){const v=findVeh(m),d=v&&drvL(v).find(x=>x.i===i);if(!d)return;const t=telN(d.t).replace(/^\+|^00/,'').replace(/^0/,'213');if(t.length<11){toast('Numéro de téléphone invalide',true);return}
  const s=state(m),r=rotAt(v,today()),o={};if(r&&r.w!==i)o.rel='Relève du '+fd(r.next);if(s.next!=null)o.vid='Vidange';if([...docCur().values()].some(x=>key(x.mat)===key(m)&&dLvl(x)>0))o.doc='Document à renouveler';o.km='Demander le kilométrage';o.lib='Message libre';
  const t0=o.rel&&r.left<=7?'rel':s.lvl&&o.vid?'vid':o.doc?'doc':'km',p=ask('Message WhatsApp',`${m} · ${telF(telN(d.t))}`,[['Ouvrir WhatsApp','ok','primary'],['Annuler','no']],`<div class="row2"><div class="fld"><label for="waK">Sujet</label><select id="waK">${Object.entries(o).map(([k,l])=>`<option value="${k}"${k===t0?' selected':''}>${l}</option>`).join('')}</select></div><div class="fld"><label for="waL">Langue</label><select id="waL"><option value="ar">العربية</option><option value="fr"${S.waL==='fr'?' selected':''}>Français</option></select></div></div><div class="fld"><label for="waT">Message (modifiable)</label><textarea id="waT" dir="auto"></textarea></div>`);
  const up=()=>{$('#waT').value=waMsg($('#waK').value,$('#waL').value,d.n,v)};$('#waK').onchange=up;$('#waL').onchange=()=>{S.waL=$('#waL').value;persist();up()};up();
  const a=await p,x=$('#waT').value;if(a.v!=='ok')return;const w=window.open(`https://wa.me/${t}?text=${encodeURIComponent(waN(x))}`,'_blank','noopener')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-wa]');if(b){const[m,i]=b.dataset.wa.split('|');waDialog(m,+i)}});

/* =============== STOCK (huiles et filtres) =============== */
const skAdm=()=>!user||role==='admin',skCat={huile:'Huile',filtre:'Filtre',autre:'Autre'};
const skQ=x=>`${fmt(x.q,x.q%1?1:0)} ${esc(x.a.u)}`;
function stkCalc(mk,mm){const arts=mk.filter(x=>x.t==='a');
  return arts.map(a=>{const mv=mk.filter(x=>x.t==='m'&&x.art===a.id).sort((p,q)=>p.date<q.date?-1:p.date>q.date?1:(p.ts||0)-(q.ts||0)),b=mv.filter(x=>x.inv).pop(),af=r=>b&&(r.date>b.date||(r.date===b.date&&(r.ts||0)>(b.ts||0)));
    let q=b?+b.q:0,u=[];for(const x of mv)if(!x.inv&&(!b||af(x)))q+=+x.q;
    for(const r of mm){if(r.nst||isPan(r)||!af(r))continue;const n=skUse(a,arts,r);if(n){q-=n;u.push({r,n})}}
    q=Math.round(q*100)/100;return{a,q,b,mv,u,lvl:!b?0:q<=0?2:a.min!=null&&q<=a.min?1:0}})}
function skUse(a,arts,r){if(a.cat==='huile')return oilR(r)&&r.qte&&nOil(r.huile)===nOil(a.hu)?+r.qte:0;
  if(a.cat!=='filtre'||!r[a.ft])return 0;const c=arts.filter(x=>x.cat==='filtre'&&x.ft===a.ft),m=modOf(r.mat),p=c.find(x=>x.mod&&modF(x.mod)===m)||c.find(x=>!x.mod);return p&&p.id===a.id?1:0}
const stkAll=()=>stkCalc(S.stock,S.maint),stkAl=()=>myMats?[]:stkAll().filter(x=>x.lvl).sort((a,b)=>b.lvl-a.lvl);
function skArt(a,e){return`${e?`<p class="err">${esc(e)}</p>`:''}<div class="row2"><div class="fld"><label for="saC">Catégorie</label><select id="saC">${Object.entries(skCat).map(([k,l])=>`<option value="${k}"${a.cat===k?' selected':''}>${l}</option>`).join('')}</select></div><div class="fld" data-c="huile"><label for="saH">Huile</label><input id="saH" list="saHl" autocapitalize="characters" value="${esc(a.hu||'')}" placeholder="ex. 10W40"><datalist id="saHl">${S.set.huiles.map(h=>`<option value="${esc(h)}">`).join('')}</datalist></div><div class="fld" data-c="filtre"><label for="saF">Type de filtre</label><select id="saF">${FL.map(([k,l])=>`<option value="${k}"${a.ft===k?' selected':''}>${l}</option>`).join('')}</select></div></div>
   <div class="fld" data-c="filtre"><label for="saM">Pour le modèle (vide = tous)</label><input id="saM" list="saMl" value="${esc(modF(a.mod))}"><datalist id="saMl">${[...mpUsed().keys()].sort().map(m=>`<option value="${esc(m)}">`).join('')}</datalist></div>
   <div class="fld"><label for="saN">Nom (vide = automatique)</label><input id="saN" dir="auto" value="${esc(a.nom||'')}"></div>
   <div class="row2"><div class="fld"><label for="saMin">Alerte sous</label><input id="saMin" inputmode="decimal" value="${esc(a.min??'')}" placeholder="ex. 20"></div>${a.id?'<div></div>':`<div class="fld"><label for="saQ">Quantité présente</label><input id="saQ" inputmode="decimal" value="${esc(a.q0??'')}"></div>`}</div>`}
async function skArtD(a){let v=a?{...a}:{t:'a',cat:'huile',hu:'',ft:'fh',mod:'',nom:'',min:null},e='';
  for(;;){const p=ask(a?a.nom:'Nouvel article',a?'':'Le stock baisse tout seul à chaque vidange et à chaque appoint.',a?[['Enregistrer','ok','primary'],['Supprimer','del','red'],['Annuler','no']]:[['Ajouter','ok','primary'],['Annuler','no']],skArt(v,e)),sh=()=>$$('#mdX [data-c]').forEach(x=>x.hidden=x.dataset.c!==$('#saC').value);$('#saC').onchange=sh;sh();
    const r=await p;if(r.v==='no')return;
    if(r.v==='del'){if((await ask('Supprimer cet article ?',`${a.nom}\nSes mouvements seront aussi supprimés. Les vidanges ne changent pas.`,[['Supprimer','yes','red'],['Garder','no']])).v!=='yes')return;const sn=snapshot();S.stock=S.stock.filter(x=>x.id!==a.id&&x.art!==a.id);save();renderAll();toast('Article supprimé',false,()=>restore(sn));return}
    const c=r.saC,hu=nOil(r.saH),mo=modF(r.saM),q=pn(r.saQ),mi=pn(r.saMin);v={...v,cat:c,hu:c==='huile'?hu:'',ft:c==='filtre'?r.saF:'',mod:c==='filtre'?mo:'',u:c==='huile'?'L':'pièce(s)',min:mi,q0:q,nom:(r.saN||'').trim()||(c==='huile'&&hu?'Huile '+hu:c==='filtre'?FL.find(f=>f[0]===r.saF)[1]+(mo?' '+mo:''):'')};
    e=c==='huile'&&!hu?'Précisez l\'huile (ex. 10W40).':!v.nom?'Saisissez le nom de l\'article.':mi!=null&&(isNaN(mi)||mi<0)?'Seuil d\'alerte invalide.':!a&&(q==null||isNaN(q)||q<0)?'Saisissez la quantité présente (0 si vide).':S.stock.some(x=>x.t==='a'&&x.id!==v.id&&(c==='huile'?x.cat==='huile'&&nOil(x.hu)===hu:c==='filtre'?x.cat==='filtre'&&x.ft===v.ft&&modF(x.mod)===mo:nm(x.nom)===nm(v.nom)))?'Cet article existe déjà.':'';if(e)continue;
    const sn=snapshot(),q0=v.q0;delete v.q0;if(a){const i=S.stock.findIndex(x=>x.id===a.id);if(i>=0)S.stock[i]=v}else{v.id=uid();S.stock.push(v,{id:uid(),t:'m',art:v.id,date:today(),ts:Date.now(),q:q0,inv:true})}
    save();renderAll();toast(a?'Article modifié':`${v.nom} ajouté`,false,()=>restore(sn));return}}
async function skQuick(){const c=new Map();for(const r of S.maint)if(isVid(r.type)&&r.huile){const h=nOil(r.huile),o=c.get(h)||{n:0,q:0};o.n++;o.q+=+r.qte||0;c.set(h,o)}const l=[...c].filter(([h])=>!S.stock.some(x=>x.cat==='huile'&&nOil(x.hu)===h)).sort((a,b)=>b[1].n-a[1].n);if(!l.length){skArtD();return}
  const a=await ask('Mes huiles','Saisissez la quantité présente aujourd\'hui. Laissez vide pour ne pas suivre une huile.',[['Démarrer le stock','ok','primary'],['Annuler','no']],l.map(([h,o],i)=>`<div class="row2"><div class="fld"><label for="sq${i}">${esc(h)} · ${o.n} vidange${o.n>1?'s':''}</label><div class="unit"><input id="sq${i}" inputmode="decimal" placeholder="Quantité"><span>L</span></div></div><div class="fld"><label for="sm${i}">Alerte sous</label><div class="unit"><input id="sm${i}" inputmode="decimal" placeholder="ex. 20"><span>L</span></div></div></div>`).join(''));
  if(a.v!=='ok')return;const sn=snapshot();let n=0;for(let i=0;i<l.length;i++){const q=pn(a['sq'+i]),m=pn(a['sm'+i]);if(q==null)continue;if(isNaN(q)||q<0||(m!=null&&(isNaN(m)||m<0))){restoreQ(sn);toast(l[i][0]+' : quantité invalide',true);return}const id=uid();S.stock.push({id,t:'a',cat:'huile',hu:l[i][0],ft:'',mod:'',u:'L',min:m,nom:'Huile '+l[i][0]},{id:uid(),t:'m',art:id,date:today(),ts:Date.now(),q,inv:true});n++}
  if(!n)return;save();renderAll();toast(`${n} huile${n>1?'s':''} en stock`,false,()=>restore(sn))}
const restoreQ=x=>{S.stock=JSON.parse(x).stock};
async function skMv(id,inv){const as=S.stock.filter(x=>x.t==='a').sort((a,b)=>b.cat.localeCompare(a.cat)||a.nom.localeCompare(b.nom));if(!as.length)return;let v={art:id||as[0].id,k:inv?'inv':'in',q:'',date:today(),cout:'',note:''},e='';
  for(;;){const a=await ask(inv?'Inventaire':'Mouvement de stock',inv?'Quantité réellement comptée aujourd\'hui : elle remplace le calcul.':'',[['Enregistrer','ok','primary'],['Annuler','no']],`${e?`<p class="err">${esc(e)}</p>`:''}<div class="fld"><label for="smA">Article</label><select id="smA">${as.map(x=>`<option value="${esc(x.id)}"${x.id===v.art?' selected':''}>${esc(x.nom)} (${esc(x.u)})</option>`).join('')}</select></div>
     <div class="row2">${inv?'':`<div class="fld"><label for="smK">Mouvement</label><select id="smK"><option value="in">Entrée (achat)</option><option value="out"${v.k==='out'?' selected':''}>Sortie (perte, prêt)</option></select></div>`}<div class="fld"><label for="smQ">${inv?'Quantité comptée':'Quantité'}</label><input id="smQ" inputmode="decimal" value="${esc(v.q)}"></div>${inv?'<div></div>':''}</div>
     ${inv?'':`<div class="row2"><div class="fld"><label for="smD">Date</label><input type="date" id="smD" value="${esc(v.date)}"></div><div class="fld"><label for="smC">Coût (facultatif)</label><div class="unit"><input id="smC" inputmode="decimal" value="${esc(v.cout)}"><span>DA</span></div></div></div>`}<div class="fld"><label for="smN">Note</label><input id="smN" dir="auto" value="${esc(v.note)}" placeholder="${inv?'':'Fournisseur, n° de facture…'}"></div>`);
    if(a.v!=='ok')return;v={art:a.smA,k:inv?'inv':a.smK,q:a.smQ,date:inv?today():a.smD||today(),cout:a.smC||'',note:(a.smN||'').trim()};const q=pn(v.q),c=pn(v.cout);
    e=q==null||isNaN(q)||q<0||(!inv&&q===0)?'Quantité invalide.':c!=null&&(isNaN(c)||c<0)?'Coût invalide.':v.date>today()?'La date ne peut pas être dans le futur.':'';if(e)continue;
    {const b=stkAll().find(x=>x.a.id===v.art);if(!inv&&b&&b.b&&v.date<b.b.date&&(await ask('À vérifier',`Cette date est avant le dernier inventaire (${fd(b.b.date)}) : le stock actuel ne changera pas.`,[['Enregistrer quand même','yes','primary'],['Corriger','no']])).v!=='yes')continue}
    const sn=snapshot(),r={id:uid(),t:'m',art:v.art,date:v.date,ts:Date.now(),q:v.k==='out'?-q:q};if(inv)r.inv=true;if(c!=null)r.cout=c;if(v.note)r.note=v.note;S.stock.push(r);save();renderAll();const x=stkAll().find(x=>x.a.id===v.art);toast(`${x.a.nom} : ${fmt(x.q,x.q%1?1:0)} ${x.a.u}`,false,()=>restore(sn));return}}
async function skDet(id){const x=stkAll().find(z=>z.a.id===id);if(!x)return;const l=[...x.mv.map(m=>({d:m.date,ts:m.ts||0,t:m.inv?'Inventaire':m.q<0?'Sortie':'Entrée',q:(m.inv?'= ':m.q>0?'+':'−')+fmt(Math.abs(m.q),m.q%1?1:0),n:[m.note,m.cout!=null?fmt(m.cout)+' DA':''].filter(Boolean).join(' · '),id:m.id})),...x.u.map(z=>({d:z.r.date,ts:z.r.ts||0,t:z.r.mat,q:'−'+fmt(z.n,z.n%1?1:0),n:mLabT(z.r)}))].sort((a,b)=>b.d.localeCompare(a.d)||b.ts-a.ts).slice(0,60);
  const p=ask(x.a.nom,`Stock actuel : ${fmt(x.q,x.q%1?1:0)} ${x.a.u}`,skAdm()?[['Modifier l\'article','ed'],['Fermer','no','primary']]:[['Fermer','no','primary']],l.map(m=>`<div class="vrow"><span><b>${esc(m.t)}</b><small>${fd(m.d)}${m.n?' · <bdi>'+esc(m.n)+'</bdi>':''}</small></span><span style="font-weight:700">${m.q}${m.id&&skAdm()?` <button type="button" class="sg" data-skx="${esc(m.id)}" aria-label="Supprimer ce mouvement">×</button>`:''}</span></div>`).join('')+'<div style="height:14px"></div>');
  $('#mdX').onclick=e=>{const b=e.target.closest('[data-skx]');if(!b)return;const sn=snapshot();S.stock=S.stock.filter(m=>m.id!==b.dataset.skx);save();b.closest('.vrow').remove();renderAll();toast('Mouvement supprimé',false,()=>restore(sn))};
  const a=await p;$('#mdX').onclick=null;if(a.v==='ed')skArtD(x.a)}
$('#m-stk').addEventListener('click',e=>{const m=e.target.closest('[data-skm]'),d=e.target.closest('[data-skd]');if(e.target.closest('[data-ska]'))skArtD();if(e.target.closest('[data-skq]'))skQuick();if(m){const[i,k]=m.dataset.skm.split('|');skMv(i,k==='inv')}if(d)skDet(d.dataset.skd)});
/* effet de l'intervention en cours de saisie */
function mStkUp(){const w=$('#mStk');if(!S.stock.length||myMats){w.hidden=true;return}const r={id:'_',mat:nm(MF.mat.value),type:mTyp,huile:(MF.hui.value.trim()||mHui||''),qte:pn(MF.qte.value)||0,...mFl},arts=S.stock.filter(x=>x.t==='a'),cur=stkCalc(S.stock,S.maint.filter(x=>x.id!==mId)),l=cur.filter(x=>x.b).map(x=>({x,n:skUse(x.a,arts,r)})).filter(z=>z.n);
  w.hidden=!l.length;if(!l.length)return;$('#mStkT').innerHTML=$('#mNst').checked?l.map(({x,n})=>`${esc(x.a.nom)} : ${skQ(x)} → <strong style="color:${x.q-n<0?'var(--red)':'var(--ink)'}">${fmt(x.q-n,(x.q-n)%1?1:0)} ${esc(x.a.u)}</strong>`).join('<br>'):'Fourni par le garage : le stock ne change pas.'}
MF.qte.addEventListener('input',apUp);MF.hui.addEventListener('input',apUp);$('#mNst').onchange=mStkUp;MF.qte.addEventListener('input',mStkUp);MF.hui.addEventListener('input',mStkUp);

/* =============== NOTIFICATIONS =============== */
const NTC={vid:'Vidanges à prévoir',doc:'Documents à renouveler',rel:'Relèves des chauffeurs',pan:'Pannes en cours',stk:'Stock bas',vit:'Excès de vitesse (tout de suite)',gps:'Boîtiers GPS muets'};
const ntOk=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;let ntS;
const ntSub=async()=>{const r=await Promise.race([navigator.serviceWorker.ready,new Promise((o,n)=>setTimeout(()=>n(new Error('Service non prêt : fermez et rouvrez l\'application')),6000))]);return{r,s:await r.pushManager.getSubscription()}};
async function ntCall(body){const{data,error}=await sb.functions.invoke('alertes',{body});if(error){let m='';try{m=(await error.context.json()).error}catch(e){}throw new Error(m||'Service de notification injoignable')}if(data&&data.error)throw new Error(data.error);return data}
const ntPr=()=>({vid:true,doc:true,rel:true,pan:true,stk:true,...(S.npf||{})});
async function ntRender(chk){const c=$('#ntf');if(!user){c.innerHTML='<p class="sub" style="margin:0">Connectez-vous pour recevoir les alertes.</p>';return}
  if(!ntOk()){c.innerHTML='<p class="sub" style="margin:0">Ce navigateur ne permet pas les notifications. Utilisez Chrome ou Samsung Internet, avec l\'application installée.</p>';return}
  if(chk||ntS===undefined){if(Notification.permission==='granted')try{ntS=(await ntSub()).s}catch(e){ntS=null}else ntS=null}
  if(Notification.permission==='denied'){c.innerHTML='<p class="sub" style="margin:0">Les notifications sont bloquées. Ouvrez les réglages du téléphone › Applications › Fleet Mobile (ou votre navigateur) › Notifications, et autorisez-les.</p>';return}
  if(!ntS){c.innerHTML='<p class="sub" style="margin:0 0 12px">Un résumé des alertes, vers 7 h 30, même si l\'application est fermée. Rien n\'est envoyé s\'il n\'y a rien de nouveau.</p><button class="primary" type="button" id="ntOn">Activer les notifications</button>';$('#ntOn').onclick=ntOn;return}
  const p=ntPr();c.innerHTML=`<p class="sub" style="margin:0 0 6px;color:var(--grn);font-weight:650">Activées · vers 7 h 30</p>${Object.entries(NTC).filter(([k])=>!(myMats&&k==='stk')&&!((k==='vit'||k==='gps')&&role!=='admin')).map(([k,l])=>`<label><input type="checkbox" data-np="${k}"${p[k]?' checked':''}>${l}</label>`).join('')}<div class="btns"><button class="btn" type="button" id="ntT">Envoyer un test</button><button class="btn red" type="button" id="ntOff">Désactiver</button></div>`;
  c.onchange=async e=>{const k=e.target.dataset.np;if(!k)return;S.npf={...ntPr(),[k]:e.target.checked};persist();try{await ntCall({a:'sub',sub:ntS.toJSON(),prefs:{...ntPr(),lang:window.FCL?FCL.lang:'fr'}});toast('Réglage enregistré')}catch(x){toast(x.message,true)}};
  $('#ntT').onclick=async()=>{const b=$('#ntT');b.disabled=true;try{const r=await ntCall({a:'test',endpoint:ntS.endpoint});toast(r.ok?'Test envoyé : la notification arrive dans quelques secondes':'Envoi refusé ('+r.status+')',!r.ok)}catch(x){toast(x.message,true)}b.disabled=false};
  $('#ntOff').onclick=async()=>{await ntDrop();ntRender();toast('Notifications désactivées')}}
async function ntOn(){const b=$('#ntOn');if(!navigator.onLine){toast('Connexion Internet nécessaire',true);return}b.disabled=true;b.textContent='Activation…';
  try{const p=await Notification.requestPermission();if(p!=='granted'){toast('Autorisation refusée',true);ntRender();return}
    const{r,s}=await ntSub();const{key:k}=await ntCall({a:'key'}),raw=atob(k.replace(/-/g,'+').replace(/_/g,'/')+'='.repeat((4-k.length%4)%4)),u=Uint8Array.from(raw,c=>c.charCodeAt(0));
    if(s)try{await s.unsubscribe()}catch(e){}const n=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u});await ntCall({a:'sub',sub:n.toJSON(),prefs:{...ntPr(),lang:window.FCL?FCL.lang:'fr'}});ntS=n;S.ntT=Date.now();persist();ntRender();toast('Notifications activées')}
  catch(e){toast('Activation impossible : '+(e.message||e),true);ntRender()}}
async function ntDrop(){try{const s=ntS||(ntOk()&&Notification.permission==='granted'?(await ntSub()).s:null);if(s){try{await Promise.race([ntCall({a:'unsub',endpoint:s.endpoint}),new Promise(r=>setTimeout(r,2500))])}catch(e){}await s.unsubscribe()}}catch(e){}ntS=null}
/* garde l'abonnement à jour (le navigateur peut le renouveler) */
async function ntKeep(){try{if(!user||!ntOk()||Notification.permission!=='granted'||!navigator.onLine||Date.now()-(S.ntT||0)<2*864e5)return;const{s}=await ntSub();ntS=s;if(!s)return;await ntCall({a:'sub',sub:s.toJSON(),prefs:{...ntPr(),lang:window.FCL?FCL.lang:'fr'}});S.ntT=Date.now();persist()}catch(e){}}
function goTo(k){if(!user&&sb)return;if((k==='vit'||k==='gps')&&gpAdm()){gpF=k==='vit'?'v':'m';gpP='';gpZ=null;vhTab='g';openVeh(null);return}if(k==='vid'){go('maint');mShow('ech')}else if(k==='doc'){go('maint');mShow('docs')}else if(k==='pan'){go('maint');mShow('pan')}else if(k==='stk'){go('maint');mShow('stk')}else if(k==='rel'){vhTab='e';openVeh(null)}else{go('home');if(k==='rap')setTimeout(rjOpen,pulledOnce?150:1800)}}
if('serviceWorker'in navigator)navigator.serviceWorker.addEventListener('message',e=>{if(e.data&&e.data.go)goTo(e.data.go)});

/* =============== COMPTES / CHAUFFEURS =============== */
let usrs=[],usrLoaded=false;
async function usrLoad(){usrLoaded=true;const l=$('#usrL');if(!sb||!user){return}if(!navigator.onLine){l.innerHTML='<p class="sub" style="margin:0">Connexion Internet nécessaire.</p>';return}
  l.innerHTML='<p class="sub" style="margin:0">Chargement…</p>';
  const{data,error}=await sb.from('profiles').select('id,email,nom,role,vehicules,gps');if(error){l.innerHTML=`<p class="sub" style="margin:0">Liste indisponible : ${esc(error.message)}</p>`;usrLoaded=false;return}
  usrs=(Array.isArray(data)?data:[]).sort((a,b)=>(a.role==='bloque')-(b.role==='bloque')||String(a.nom||a.email).localeCompare(String(b.nom||b.email)));usrRender()}
function usrRender(){const l=$('#usrL');const nm_=k=>{const v=S.veh.find(x=>key(x.mat)===k);return v?v.mat:k};
  l.innerHTML=usrs.length?usrs.map(u=>`<div class="vrow"><span><b>${esc(u.nom||u.email||'')}</b><small>${esc(u.nom?u.email:'')}${u.nom?' · ':''}${esc(ROLES[u.role]||u.role)}${u.role==='chauffeur'?' · '+((u.vehicules||[]).length?(u.vehicules||[]).map(nm_).join(', '):'aucun véhicule'):''}${u.gps&&(u.role==='saisie'||u.role==='lecture')?' · GPS':''}</small></span><button class="ib" type="button" data-usr="${esc(u.id)}" aria-label="Modifier le compte"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></button></div>`).join('')
    :'<p class="sub" style="margin:0">Aucun compte. Créez les comptes dans Supabase (Authentication), puis donnez-leur un rôle ici.</p>'}
async function usrEdit(id){const u=usrs.find(x=>x.id===id);if(!u)return;const self=u.id===user.id,sel=new Set(u.vehicules||[]);
  const mats=[...new Set([...S.veh.map(v=>v.mat),...allMats()])].sort((a,b)=>a.localeCompare(b));
  const a=await ask(u.email||'Compte',self?'Votre propre compte : le rôle Responsable ne peut pas être retiré ici.':'Rôle et véhicules affectés.',[['Enregistrer','ok','primary'],['Annuler','no']],
   `<div class="fld"><label for="usNom">Nom du chauffeur / de l'agent</label><input id="usNom" value="${esc(u.nom||'')}"></div>
    <div class="fld"><label for="usRole">Rôle</label><select id="usRole"${self?' disabled':''}>${['admin','saisie','chauffeur','lecture','bloque'].map(r=>`<option value="${r}"${r===u.role?' selected':''}>${esc(ROLES[r])}</option>`).join('')}</select></div>
    ${self?'':`<div class="ckl" style="margin:0 0 14px"><label><input type="checkbox" id="usGps"${u.gps?' checked':''}><span><b>Suivi GPS</b> <small style="color:var(--mut)">Carte, distances et vitesses. Pour les rôles Saisie et Lecture seule.</small></span></label></div>`}
    <span class="lab">Véhicules affectés (chauffeur)</span><div class="ckl">${mats.map(m=>{const v=findVeh(m);return`<label><input type="checkbox" data-ck="${esc(key(m))}"${sel.has(key(m))?' checked':''}><span><b>${pM(m)}</b> <small style="color:var(--mut)">${esc(modF(v&&v.mod))}${v&&v.cond?' · '+esc(v.cond):''}</small></span></label>`}).join('')||'<p class="sub">Aucun véhicule</p>'}</div>`);
  if(a.v!=='ok')return;const gx=$('#mdX #usGps'),gps=!self&&gx?gx.checked:!!u.gps;const ks=$$('#mdX input[data-ck]').filter(i=>i.checked).map(i=>i.dataset.ck),nom=(a.usNom||'').trim(),rl=self?u.role:a.usRole;
  if(rl==='chauffeur'&&!ks.length&&(await ask('Aucun véhicule','Ce chauffeur ne verra aucune donnée tant qu\'aucun véhicule ne lui est affecté.',[['Continuer','yes','primary'],['Corriger','no']])).v!=='yes')return usrEdit(id);
  const{data,error}=await sb.from('profiles').update({nom:nom||null,role:rl,vehicules:rl==='chauffeur'?ks:[],gps}).eq('id',u.id).select('id');
  if(error||!data||!data.length){toast('Modification refusée : '+(error?error.message:'droits insuffisants'),true);return}
  Object.assign(u,{nom,role:rl,vehicules:rl==='chauffeur'?ks:[],gps});
  if(rl==='chauffeur'&&nom){let ch=0;for(const k of ks){let v=S.veh.find(x=>key(x.mat)===k);if(!v){const m=mats.find(x=>key(x)===k)||k;v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}if(!v.drv&&v.cond!==nom){v.cond=nom;ch++}}if(ch)save()}
  usrRender();renderVeh();toast('Compte mis à jour')}
$('#usrL').addEventListener('click',e=>{const b=e.target.closest('[data-usr]');if(b)usrEdit(b.dataset.usr)});$('#usrR').onclick=usrLoad;

/* classement des chauffeurs */
function drvRank(){const lim=lim60(),by=new Map(),an=anom();
  const G=(c,m)=>{const k=nm(c),o=by.get(k)||{n:c,v:[],L:0,K:0,LR:0,R:0,km:0,dz:0,an:0};if(!o.v.includes(m))o.v.push(m);by.set(k,o);return o};
  for(const s of allMats().map(vStat)){const n=drvL(s.v).length;if(!n)continue;
    for(const x of s.iv)if(x.b.date>=lim){const c=drvOf(x.b);if(!c)continue;const o=G(c,s.m);o.L+=x.L;o.K+=x.km;if(s.ref){o.LR+=x.L;o.R+=s.ref*x.km/100}if(n>1){o.km+=x.km;o.dz+=x.L*(x.b.prix||S.set.prix[carbOf(s.m)]||0)}}
    const al=an.filter(a=>key(a.m)===key(s.m));
    if(n>1){for(const y of al){const f=S.fuel.find(r=>r.id===y.id),c=f&&drvOf(f);if(c)G(c,s.m).an++}}else{const o=G(drvL(s.v)[0].n,s.m);o.km+=s.km60;o.dz+=s.dz;o.an+=al.length}}
  return[...by.values()].map(o=>({...o,avg:o.K?o.L/o.K*100:null,ec:o.R&&o.K>=CKM?(o.LR/o.R-1)*100:null,cpk:o.km&&o.dz?o.dz/o.km:null}))
    .sort((a,b)=>(a.ec==null)-(b.ec==null)||(a.ec??0)-(b.ec??0)||(a.avg??1e9)-(b.avg??1e9))}

/* =============== QR =============== */
const LIBP={};
function loadLib(f,g){if(window[g])return Promise.resolve(window[g]);return LIBP[f]||(LIBP[f]=new Promise((ok,ko)=>{const sc=document.createElement('script');sc.src='lib/'+f;
  sc.onload=()=>window[g]?ok(window[g]):ko(new Error('module '+f));sc.onerror=()=>{delete LIBP[f];ko(new Error('Module indisponible (connexion ?)'))};document.head.appendChild(sc)}))}
const qrUrl=m=>location.origin+location.pathname+'?v='+encodeURIComponent(m);
async function qrOf(m){const q=(await loadLib('qrcode.js','qrcode'))(0,'M');q.addData(qrUrl(m));q.make();return q}
function matFromQR(t){t=String(t||'').trim();try{const u=new URL(t);const v=u.searchParams.get('v');if(v)return nm(v)}catch(e){}return t.length<=30?nm(t):''}
/* véhicule connu dont le matricule ne diffère que d'un chiffre */
const matNear=m=>{const k=key(m);return k.length<6?null:S.veh.find(v=>{const q=key(v.mat);if(q===k||q.length!==k.length)return false;let d=0;for(let i=0;i<k.length&&d<2;i++)if(k[i]!==q[i])d++;return d===1})};
document.addEventListener('input',e=>{if(e.target.id!=='vdMat')return;const m=nm(e.target.value),v=m&&findVeh(m),n=!v&&m&&matNear(m);
  hint('#vdMatH',v?`Déjà enregistré${v.mod?' : '+modF(v.mod):''}`:n?`Un seul chiffre de différence avec ${n.mat}${n.mod?' ('+modF(n.mod)+')':''} : vérifiez`:'',v?'bad':n?'warn':'')});
async function scanMat(neuf){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){toast('Caméra indisponible sur ce navigateur',true);return null}kmLu().then(l=>l&&kmAsk({t:'i'}).then(()=>{if(!kmQ.size&&!document.querySelector('.scan'))kmFree()}));
  let det=null;try{if('BarcodeDetector' in window){const f=await BarcodeDetector.getSupportedFormats();if(f.includes('qr_code'))det=new BarcodeDetector({formats:['qr_code']})}}catch(e){}
  if(!det)try{await loadLib('jsQR.js','jsQR')}catch(e){toast(e.message,true);return null}
  let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})}catch(e){toast(e&&e.name==='NotAllowedError'?'Autorisez la caméra pour scanner le QR (réglages du téléphone)':'Caméra inaccessible',true);return null}
  const pq=!!window.OffscreenCanvas&&!!window.DecompressionStream;let lu=!!kmW;if(pq&&!lu)lu=await kmLu();
  const o=document.createElement('div');o.className='scan';o.innerHTML='<video playsinline muted></video><div class="fr pq"></div><div class="sb"><span id="pqS" role="status"></span><div class="kp" id="kmP" hidden><i></i></div><button type="button" id="pqX">Annuler</button>'+(pq&&!lu?'<button type="button" class="pl" id="pqL">Lire la plaque (9 Mo, une seule fois)</button>':'')+'</div>';document.body.appendChild(o);navSoon();
  const vd=o.querySelector('video'),fr=o.querySelector('.fr'),cv=document.createElement('canvas'),cx=cv.getContext('2d',{willReadFrequently:true}),pc=document.createElement('canvas'),px=pc.getContext('2d'),say=t=>{const e=o.querySelector('#pqS');if(e.textContent!==t)e.textContent=t};say(pq&&lu?'Visez le QR ou la plaque d\'immatriculation':'Visez l\'étiquette QR collée sur le véhicule');vd.srcObject=st;try{await vd.play()}catch(e){}
  return new Promise(res=>{let done=false,hold=false,t=0,k=0,t0=0,V=new Map();const end=v=>{if(done)return;done=true;kmPg=null;st.getTracks().forEach(x=>x.stop());o.remove();navSoon();if(kmW)kmFree();res(v)};
    const know=new Map([...S.veh.flatMap(v=>isMine(v.mat)?(v.anc||[]).map(a=>[key(a.m),v.mat]):[]),...allMats().map(m=>[key(m),m])]);
    const show=(m,x,neu)=>{hold=true;vd.pause();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}const h=x.Y-x.y,a=Math.max(0,x.x-h*.4),b=Math.max(0,x.y-h*.5),w=Math.min(pc.width-a,x.X-x.x+h*.8),g=Math.min(pc.height-b,h*2),c=document.createElement('canvas');c.width=w;c.height=g;c.getContext('2d').drawImage(pc,a,b,w,g,0,0,w,g);
      const v=findVeh(m),y=neu&&matNear(m),n=document.createElement('div'),yt=y?` Un seul chiffre de différence avec ${esc(y.mat)}${y.mod?' ('+esc(modF(y.mod))+')':''}.`:'';n.className='kr';n.innerHTML=`<b id="pqN" style="font-size:27px">${esc(m)}</b><small${(neuf?!neu||y:neu)?' class="w"':''}>${neuf?(neu?(y?yt+' Vérifiez chaque chiffre.':'Nouveau matricule : comparez avec la plaque'):'Déjà enregistré'+(v&&v.mod?' : '+esc(modF(v.mod)):'')):neu?'Cette plaque n\'est pas dans la liste des véhicules.'+yt+' Vérifiez chaque chiffre.':esc(modF(v&&v.mod)||'Véhicule de la liste')+(v&&v.anc?' · ancien numéro : '+esc(v.anc.map(a=>a.m).join(', ')):'')+' · comparez avec la plaque'}</small>${neuf?(neu?'<button type="button" class="go" id="pqO">Utiliser ce matricule</button><button type="button" id="pqR">Reprendre</button>':'<button type="button" class="go" id="pqR">Reprendre</button><button type="button" id="pqA">Annuler</button>'):neu?'<button type="button" class="go" id="pqR">Reprendre</button><button type="button" id="pqO">C\'est un nouveau véhicule</button>':'<button type="button" class="go" id="pqO">Choisir ce véhicule</button><button type="button" id="pqR">Reprendre</button>'}`;
      n.prepend(c);n.style.cssText='position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px))';fr.hidden=true;o.querySelector('.sb').hidden=true;o.appendChild(n);{const O=n.querySelector('#pqO'),A=n.querySelector('#pqA');if(O)O.onclick=()=>end(m);if(A)A.onclick=()=>end(null)}
      n.querySelector('#pqR').onclick=()=>{n.remove();fr.hidden=false;o.querySelector('.sb').hidden=false;vd.play().catch(()=>{});V=new Map();k=0;hold=false;requestAnimationFrame(tick);plate()}};
    const plate=async()=>{t0=performance.now();while(!done&&!hold){if(document.hidden||vd.readyState<2||!vd.videoWidth){await new Promise(r=>setTimeout(r,150));continue}
        const a=vd.getBoundingClientRect(),f=fr.getBoundingClientRect(),z=Math.max(a.width/vd.videoWidth,a.height/vd.videoHeight),ox=a.left+(a.width-vd.videoWidth*z)/2,oy=a.top+(a.height-vd.videoHeight*z)/2,mx=f.width*.06,my=f.height*.06,x0=Math.max(0,(f.left-mx-ox)/z),y0=Math.max(0,(f.top-my-oy)/z),sw=Math.min(vd.videoWidth-x0,(f.width+2*mx)/z),sh=Math.min(vd.videoHeight-y0,(f.height+2*my)/z),q=Math.min(1,960/sw);
        pc.width=Math.round(sw*q);pc.height=Math.round(sh*q);px.imageSmoothingQuality='high';px.drawImage(vd,x0,y0,sw,sh,0,0,pc.width,pc.height);const bm=await createImageBitmap(pc),[ex,gr,side]=[[.35,1,384],[.35,0,384],[.35,1,640],[.7,0,384]][k++%4],d=await kmAsk({bm,side,px:ex,gr,pl:1},[bm]);if(done||hold)return;
        if(d.err){if(k>4)return;continue}
        const r=pqPick(d.l,know,pc.width);if(!r){if(performance.now()-t0>6e3)say('Approchez-vous : la plaque doit remplir la largeur du cadre');continue}const c=(V.get(r.k)||0)+1;V.set(r.k,c);const riv=Math.max(0,...[...V].filter(([x])=>x!==r.k&&(!r.m||know.has(x))).map(([,c])=>c));
        if(r.m?(c>=2||r.x.c>.9&&r.x.mi>.6&&r.x.n===r.k.length&&(r.x.mi>.97||r.k.length>9&&!matNear(r.m)))&&c>riv:c>=(r.p?6:4)&&c>riv+1){show(r.m||pqF(r.k),r.x,!r.m);return}
        say('Lecture : '+(r.m||pqF(r.k))+' … ne bougez pas')}};
    const go=()=>{const b=o.querySelector('#pqL');if(b)b.remove();kmPg=v=>{const e=o.querySelector('#kmP');e.hidden=v>=1;e.firstChild.style.width=(v*100).toFixed(0)+'%';if(!lu)say(v>=1?'Démarrage de la lecture…':'Téléchargement : '+(v*100).toFixed(0)+' % · le QR fonctionne déjà')};
      kmAsk({t:'i'}).then(d=>{if(done)return;o.querySelector('#kmP').hidden=true;if(d.err){kmW&&kmW.terminate();kmW=null;say(navigator.onLine?'Lecture de la plaque impossible : visez le QR':'Connexion internet nécessaire pour la plaque : visez le QR');return}say('Visez le QR ou la plaque d\'immatriculation');plate()})};
    o.querySelector('#pqX').onclick=()=>end(null);if(pq&&lu)go();else if(pq)o.querySelector('#pqL').onclick=go;
    const tick=async()=>{if(done||hold)return;const n=performance.now();if(n-t>160&&vd.readyState>=2){t=n;try{let txt=null;
        if(det){const r=await det.detect(vd);if(r.length)txt=r[0].rawValue}
        else{const k=Math.min(1,640/Math.max(vd.videoWidth,vd.videoHeight));cv.width=Math.round(vd.videoWidth*k);cv.height=Math.round(vd.videoHeight*k);cx.drawImage(vd,0,0,cv.width,cv.height);const c=jsQR(cx.getImageData(0,0,cv.width,cv.height).data,cv.width,cv.height,{inversionAttempts:'dontInvert'});if(c)txt=c.data}
        if(txt&&!hold){const m=matFromQR(txt);if(m){try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}end(m);return}}}catch(e){}}
      requestAnimationFrame(tick)};requestAnimationFrame(tick)})}
/* plaque algérienne : 6 chiffres, 3 chiffres (type + année), 2 chiffres (wilaya) ; véhicule neuf : numéro provisoire de 6 ou 7 chiffres. know = véhicules connus ; correspondance exacte uniquement, jamais « le plus proche » */
const pqF=k=>k.length===11?k.slice(0,6)+'-'+k.slice(6,9)+'-'+k.slice(9):k.length===10?k.slice(0,6)+'-'+k.slice(6,8)+'-'+k.slice(8):k;
function pqPick(l,know,W){const L=l.map(x=>({...x,s:x.s.replace(/[Oo]/g,'0').replace(/[Il|]/g,'1')})),A=[...L];
  for(const a of L){let g=[a];for(const b of L)if(b!==a&&b.x>a.x&&Math.abs((a.y+a.Y-b.y-b.Y)/2)<(a.Y-a.y)*.6&&(b.Y-b.y)/(a.Y-a.y)>.6&&(b.Y-b.y)/(a.Y-a.y)<1.6)g.push(b);if(g.length>1){g.sort((p,q)=>p.x-q.x);A.push({s:g.map(z=>z.s).join(' '),c:Math.min(...g.map(z=>z.c)),mi:Math.min(...g.map(z=>z.mi)),x:a.x,y:Math.min(...g.map(z=>z.y)),X:Math.max(...g.map(z=>z.X)),Y:Math.max(...g.map(z=>z.Y))})}}
  let neu=null;for(const x of A){const d=x.s.replace(/\D/g,'');if(d.length<10||d.length>14)continue;for(const[k,m]of know)if(k.length>=10&&(d===k||d.length>k.length&&d.includes(k)))return{k,m,x:{...x,n:d.length}};
    if(!neu&&(d.length===11&&d[6]!=='0'||d.length===10&&d.slice(6,8)==='00')&&x.c>.8&&!/[A-Za-z:%°]/.test(x.s)&&+d.slice(-2)>=1&&+d.slice(-2)<=69)neu={k:d,m:null,x}}
  const D=A.map(x=>x.s.replace(/\D/g,'')),court=[];for(const[k,m]of know)if(/^\d{5,8}$/.test(k))court.push([k,m]);
  /* provisoire connu : le numéro entier, seul ou suivi de 00 + wilaya, jamais le début d'une plaque à 11 chiffres */
  for(const[k,m]of court){if(D.some(d=>d.length>10&&d.includes(k)))continue;const i=A.findIndex((x,i)=>D[i]===k||D[i].length===k.length+4&&D[i].startsWith(k+'00')||D[i].length<=k.length+4&&D[i].slice(k.length,k.length+2)==='00'&&x.s.split(/\D+/).includes(k));if(i>=0)return{k,m,x:{...A[i],n:D[i]===k?k.length:99}}}
  if(neu)return neu;
  /* provisoire inconnu : un seul nombre net de 6 ou 7 chiffres, bien dans le cadre, sans autre nombre à côté */
  for(const x of L){const d=x.s.trim(),h=x.Y-x.y,w=x.X-x.x;if(!/^\d{6,7}$/.test(d)||x.c<.9||(x.mi??1)<.6||w/h<1.8||w/h>7||W&&(x.x<h*.5||x.X>W-h*.5||w<W*.2))continue;
    if(L.some(b=>b!==x&&/\d.*\d/.test(b.s)&&b.Y-b.y>h*.45))continue;return{k:d,m:null,x,p:1}}
  return neu}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-scan]');if(!b)return;const q=b.dataset.scan,T=$('#toast');T.style.zIndex=$('#modal').hidden?'':46;setTimeout(()=>T.style.zIndex='',4500);const m=await scanMat(q==='n');if(!m)return;
  if(q==='n'||q==='p'){const i=$(q==='n'?'#vdMat':'#pnMat');if(i){i.value=m;i.dispatchEvent(new Event('input',{bubbles:true}))}return}
  if(b.dataset.scan==='h'){openScan(m);return}
  if(b.dataset.scan==='f'){FF.mat.value=m;$('#fAc').hidden=true;fCarbT=false;fHints();FF.km.focus()}else{MF.mat.value=m;$('#mAc').hidden=true;mPrefill();mHints();MF.km.focus()}
  toast(`Véhicule ${m}${findVeh(m)?'':' (nouveau matricule)'}`,!findVeh(m))});
/* =============== LECTURE DU COMPTEUR PAR LA CAMÉRA : tout se passe dans le téléphone, aucune image envoyée =============== */
let kmW=null,kmId=0,kmT=0,kmPg=null;const kmQ=new Map();
function kmAsk(m,tr){clearTimeout(kmT);if(!kmW){kmW=new Worker('ocr1/km-worker2.js');kmW.onmessage=e=>{const d=e.data;if(d.t==='p'){kmPg&&kmPg(d.k);return}const f=kmQ.get(d.id);if(f){kmQ.delete(d.id);f(d)}};
    kmW.onerror=()=>{for(const f of kmQ.values())f({err:'module'});kmQ.clear();kmW=null}}
  return new Promise(r=>{const id=++kmId;kmQ.set(id,r);kmW.postMessage({...m,id},tr||[])})}
const kmFree=()=>{clearTimeout(kmT);kmT=setTimeout(()=>{if(kmW&&!kmQ.size){kmW.terminate();kmW=null}},3e5)};
/* moteur préparé dès l'ouverture d'un écran de saisie, seulement s'il est déjà dans le téléphone */
let kmHot=null;
async function kmLu(){if(kmW)return true;if(!window.OffscreenCanvas||!window.DecompressionStream||!window.caches)return false;try{return(await Promise.all(['km-rec.onnx.gz','km-det.onnx.gz','ort-wasm-simd.wasm.gz'].map(f=>caches.match('ocr1/'+f)))).every(Boolean)}catch(e){return false}}
async function kmWarm(){if((navigator.deviceMemory||4)<2||!await kmLu())return;if(kmW&&kmHot===kmW){if(!kmQ.size)kmFree();return}const p=kmAsk({t:'c'});kmHot=kmW;const d=await p;if(d.err){kmHot=null;if(kmW&&!kmQ.size){kmW.terminate();kmW=null}return}if(!document.querySelector('.scan'))kmFree()}
/* parmi les textes lus, garde le nombre plausible pour ce véhicule. p = dernier relevé, hi = maximum plausible, cy = centre du cadre */
function kmPick(l,p,hi,cy){const o=[],inR=n=>p!=null&&n>=p&&n<=hi,add=(n,q,x)=>{if(n>=1&&n<KMX)o.push({n,q,x})};
  for(const x of l){let t=x.s.replace(/\s/g,'');if(/\d:\d|°|%|km\/|\/h|\/l|x1000?|rpm|r\/min|1\/min/i.test(t))continue;const km=/km|kn$|kr$|ODO/i.test(t);
    t=t.replace(/^.*ODO/i,'').replace(/[kK][mnr].*$/,'').replace(/[Oo]/g,'0').replace(/[Il|]/g,'1').replace(/[mKk]+$/,'');
    for(const m of t.matchAll(/\d+(?:[.,]\d)?(?!\d)/g)){const[a,dc]=m[0].split(/[.,]/);if(a.length<3||a.length>9)continue;const n=+a;
      let q=x.c+(km?.5:0)-(dc!=null?.4:0)+Math.min(a.length,6)*.12-(cy?Math.min(1,Math.abs((x.y+x.Y)/2-cy)/cy)*.8:0);if(!km&&n<=280&&n%10===0)q-=1;add(n,q,x);
      if(p!=null&&!inR(n))for(const L of new Set([String(p).length,String(hi).length]))if(a.length>L&&a.length<=L+3)for(const y of[+a.slice(0,L),+a.slice(-L)])if(inR(y))add(y,q-.6,x)}}
  o.sort((a,b)=>inR(b.n)-inR(a.n)||b.q-a.q);return o[0]?{...o[0],ok:inR(o[0].n)}:null}
async function scanKm(mat,date,ex,cls){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.OffscreenCanvas||!window.DecompressionStream){toast('Lecture par caméra indisponible sur ce navigateur',true);return null}
  let st;try{st=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'},width:{ideal:1920},height:{ideal:1080}},audio:false})}catch(e){toast(e&&e.name==='NotAllowedError'?'Autorisez la caméra pour lire le compteur (réglages du téléphone)':'Caméra inaccessible',true);return null}
  const{p,n}=kmNb(mat,date,ex),j=p?Math.max(0,daysTo(date)-daysTo(p.date)):0,hi=p?Math.min(p.km+1500*(j+1),n?n.km:KMX):null,lo=p?p.km:null;
  const o=document.createElement('div');o.className='scan '+(cls||'fuel');o.innerHTML='<video playsinline muted></video><div class="fr od"></div><div class="sb"><span id="kmS" role="status">Préparation…</span><div class="kp" id="kmP" hidden><i></i></div><button type="button" id="kmX">Annuler</button></div>';document.body.appendChild(o);navSoon();
  const vd=o.querySelector('video'),fr=o.querySelector('.fr'),say=t=>{const e=o.querySelector('#kmS');if(e&&e.textContent!==t)e.textContent=t},cv=document.createElement('canvas'),cx=cv.getContext('2d');vd.srcObject=st;try{await vd.play()}catch(e){}
  return new Promise(res=>{let done=false,hold=false,k=0,t0=0,V=new Map();const end=v=>{if(done)return;done=true;kmPg=null;st.getTracks().forEach(x=>x.stop());o.remove();navSoon();kmFree();res(v)},AIDE='Placez le kilométrage total (ODO) dans le cadre';
    o.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='kmX')end(null);else if(b.id==='kmO')end(+b.dataset.n);else if(b.id==='kmR'){o.querySelector('.kr').remove();fr.hidden=false;o.querySelector('.sb').hidden=false;vd.play().catch(()=>{});V=new Map();t0=performance.now();hold=false;loop()}});
    const show=r=>{hold=true;vd.pause();try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}const x=r.x,h=x.Y-x.y,a=Math.max(0,x.x-h*.8),b=Math.max(0,x.y-h*.7),w=Math.min(cv.width-a,x.X-x.x+h*1.6),g=Math.min(cv.height-b,h*2.4),c=document.createElement('canvas');c.width=w;c.height=g;c.getContext('2d').drawImage(cv,a,b,w,g,0,0,w,g);
      const d=p?r.n-p.km:0,box=document.createElement('div');box.className='sb';box.innerHTML=`<div class="kr"><b id="kmN">${fmt(r.n)} km</b><small${r.ok||!p?'':' class="w"'}>${!p?'Premier relevé de ce véhicule : comparez avec le compteur':r.ok?`+${fmt(d)} km depuis le ${fd(p.date)}. Comparez avec l'image.`:`Très loin du dernier relevé (${fmt(p.km)} km). Vérifiez chaque chiffre.`}</small><button type="button" class="go" id="kmO" data-n="${r.n}">Utiliser ce kilométrage</button><button type="button" id="kmR">Reprendre</button></div>`;
      box.querySelector('.kr').prepend(c);const w0=box.querySelector('.kr');fr.hidden=true;const sb=o.querySelector('.sb');sb.hidden=true;w0.style.cssText='position:absolute;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px))';o.appendChild(w0);w0.querySelector('#kmO').focus({preventScroll:true})};
    const VAR=[[.35,1],[.7,0],[.35,0]];
    const loop=async()=>{while(!done&&!hold){if(document.hidden||vd.readyState<2||!vd.videoWidth){await new Promise(r=>setTimeout(r,150));continue}
        const a=vd.getBoundingClientRect(),f=fr.getBoundingClientRect(),z=Math.max(a.width/vd.videoWidth,a.height/vd.videoHeight),ox=a.left+(a.width-vd.videoWidth*z)/2,oy=a.top+(a.height-vd.videoHeight*z)/2;
        const mx=f.width*.06,my=f.height*.22,x0=Math.max(0,(f.left-mx-ox)/z),y0=Math.max(0,(f.top-my-oy)/z),sw=Math.min(vd.videoWidth-x0,(f.width+2*mx)/z),sh=Math.min(vd.videoHeight-y0,(f.height+2*my)/z),q=Math.min(1,960/sw);
        cv.width=Math.round(sw*q);cv.height=Math.round(sh*q);cx.imageSmoothingQuality='high';cx.drawImage(vd,x0,y0,sw,sh,0,0,cv.width,cv.height);
        const bm=await createImageBitmap(cv),[px,gr]=VAR[k++%3],d=await kmAsk({bm,side:640,px,gr},[bm]);if(done||hold)return;
        if(d.err){k>4?say('Lecture impossible sur ce téléphone : saisissez le km à la main'):0;if(k>4)return;continue}
        const r=kmPick(d.l,lo,hi,cv.height/2);
        if(r){const c=(V.get(r.n)||0)+1;V.set(r.n,c);const riv=Math.max(0,...[...V].filter(([m])=>m!==r.n&&(!r.ok||m>=lo&&m<=hi)).map(([,c])=>c));
          if(r.ok?c>=2&&c>riv:!p?c>=3&&c>riv+1:r.n>lo&&c>=4&&c>riv+1){show(r);return}
          if(p&&r.n<lo&&c>=2){say(`Lu : ${fmt(r.n)} km, inférieur au dernier relevé (${fmt(lo)} km). Affichez le kilométrage total (ODO).`);continue}}
        if(performance.now()-t0>9e3)say('Approchez-vous, tenez le téléphone droit et évitez les reflets');else say(AIDE)}};
    kmPg=v=>{const b=o.querySelector('#kmP');if(v>=1){b.hidden=true;say('Démarrage de la lecture…');return}b.hidden=false;b.firstChild.style.width=(v*100).toFixed(0)+'%';say('Préparation de la lecture (une seule fois, 9 Mo) : '+(v*100).toFixed(0)+' %')};
    kmAsk({t:'i'}).then(d=>{if(done)return;o.querySelector('#kmP').hidden=true;if(d.err){kmW&&kmW.terminate();kmW=null;end(null);toast(navigator.onLine?'Lecture par caméra impossible : saisissez le km à la main':'Première utilisation : connexion internet nécessaire',true);return}t0=performance.now();say(AIDE);loop()})})}
/* bouton caméra d'une case km : [matricule, date, relevé à ignorer] */
const CAM={fKm:()=>[FF.mat.value,FF.date.value,fId],mKm:()=>[MF.mat.value,MF.date.value,mId],pnKm:b=>[$('#pnMat').value,$('#pnDate').value,b.dataset.x],ukm:b=>[b.dataset.x]};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-cam]');if(!b)return;const f=b.dataset.cam,i=$('#'+f),c=CAM[f](b),m=nm(c[0]),T=$('#toast');if(!i||i.disabled)return;
  T.style.zIndex=$('#modal').hidden?'':46;setTimeout(()=>T.style.zIndex='',4500);
  if(!m){toast('Choisissez d\'abord le véhicule : le km lu est comparé à son dernier relevé',true);const x={fKm:FF.mat,mKm:MF.mat,pnKm:$('#pnMat')}[f];x&&x.focus();return}
  const v=await scanKm(m,c[1]||today(),c[2]||null,f==='fKm'?'fuel':'maint');if(v==null||!i.isConnected)return;i.value=v;i.dispatchEvent(new Event('input',{bubbles:true}));if(f==='fKm')FF.mnt.focus()});
async function qrPdf(mats){if(!window.jspdf)throw new Error('Module PDF non chargé');const{jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'});
  const W=62,H=66,G=4,X0=(210-3*W-2*G)/2,Y0=10;let i=0;
  for(const m of mats){if(i&&i%12===0)doc.addPage();const c=i%3,r=Math.floor(i%12/3),x=X0+c*(W+G),y=Y0+r*(H+G),v=findVeh(m);
    doc.setDrawColor(11,37,69);doc.setLineWidth(.4);doc.roundedRect(x,y,W,H,3,3,'S');doc.setFillColor(11,37,69);doc.roundedRect(x,y,W,10,3,3,'F');doc.rect(x,y+6,W,4,'F');
    try{const ip=doc.getImageProperties(LOGO);doc.addImage(LOGO,'PNG',x+2.5,y+1.5,7*ip.width/ip.height,7)}catch(e){}
    doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(7.5);doc.text(S.set.soc||'',x+12,y+6.4);
    const q=await qrOf(m),n=q.getModuleCount(),sz=40,cs=sz/n,qx=x+(W-sz)/2,qy=y+12.5;doc.setFillColor(0,0,0);
    for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(q.isDark(a,b))doc.rect(qx+b*cs,qy+a*cs,cs+.03,cs+.03,'F');
    doc.setTextColor(11,37,69);doc.setFontSize(13);doc.text(m,x+W/2,y+58,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(7.2);doc.setTextColor(97,112,137);
    doc.text([modF(v&&v.mod),'Scanner pour voir la fiche'].filter(Boolean).join(' · ').slice(0,52),x+W/2,y+62.6,{align:'center'});i++}
  return doc.output('blob')}
/* =============== MATRICULE DÉFINITIF : le véhicule change de numéro, tout son dossier suit ===============
   v.anc = [{m:ancien numéro, d:date du changement}] : l'ancien numéro (étiquette QR, saisie, sauvegarde) mène toujours au véhicule. */
const isProv=m=>{const k=key(m);return/^\d{5,8}$/.test(k)||/^\d{6}00\d\d$/.test(k)};
const ancDe=m=>{const k=key(m);return k?S.veh.find(v=>(v.anc||[]).some(a=>key(a.m)===k)):undefined};
const ancTx=v=>(v&&v.anc||[]).map(a=>`${a.m}${a.d?' (jusqu\'au '+fd(a.d)+')':''}`).join(', ');
const recN=m=>{const k=key(m),n=c=>S[c].filter(r=>key(r.mat)===k).length;return[n('fuel'),n('maint'),n('docs')]};
const recT=([f,m,d])=>[`${f} plein${f>1?'s':''}`,`${m} intervention${m>1?'s':''}`,`${d} document${d>1?'s':''}`].join(', ');
const mdAdm=()=>!user||role==='admin';
/* opérations encore enregistrées sous un ancien numéro (téléphone hors ligne, sauvegarde) : rattachées au véhicule */
function ancFix(){const A=new Map();for(const v of S.veh)for(const a of v.anc||[])A.set(key(a.m),v.mat);if(!A.size)return 0;for(const v of S.veh)A.delete(key(v.mat));let n=0;
  for(const c of['fuel','maint','docs'])for(const r of S[c]){const m=A.get(key(r.mat));if(m&&canEdit(r)){r.mat=m;n++}}return n}
function matMove(old,neu){const v=findVeh(old),k0=key(old),k1=key(neu),x=S.veh.find(w=>w!==v&&key(w.mat)===k1);
  for(const c of['fuel','maint','docs'])for(const r of S[c])if(key(r.mat)===k0||key(r.mat)===k1)r.mat=neu;
  const w={...(v||{mod:'',carb:carbOf(old),int:null})};
  if(x)for(const[k,y]of Object.entries(x))if(k==='km'?y!=null&&(w.km==null||y>w.km):!['mat','anc','rel','kmDate','by','ts','upd'].includes(k)&&(w[k]==null||w[k]==='')){w[k]=y;if(k==='km')w.kmDate=x.kmDate}
  w.mat=neu;const s=new Set([k1]);w.anc=[...(v&&v.anc||[]),...(x&&x.anc||[]),{m:old,d:today()}].reverse().filter(a=>!s.has(key(a.m))&&s.add(key(a.m))).reverse();if(!w.anc.length)delete w.anc;
  S.veh=S.veh.filter(y=>y!==v&&y!==x);S.veh.push(w);
  for(const o of[S.rqD,rqD])if(o&&o[k0]){o[k1]=o[k0];delete o[k0]}}
async function profMat(a,b){if(!user||role!=='admin'||!navigator.onLine)return;try{const{data}=await sb.from('profiles').select('id,role,vehicules');for(const u of data||[])if((u.vehicules||[]).includes(a))await sb.from('profiles').update({vehicules:[...new Set(u.vehicules.map(k=>k===a?b:k))]}).eq('id',u.id).select('id')}catch(e){}}
async function matDialog(m){if(!canWrite()||!mdAdm()){toast('Seul le responsable peut changer un matricule',true);return}const v=findVeh(m);if(v)m=v.mat;let e='',t='';
  for(;;){const p=ask('Matricule définitif',`${m}${v&&v.mod?' · '+modF(v.mod):''}`,[['Continuer','ok','primary'],['Annuler','no']],`${e?`<p class="err">${esc(e)}</p>`:''}<div class="k_"><div class="fld big"><div class="lb_"><label for="vdMat">Nouveau matricule</label><span>écrire ou scanner</span></div><div class="scw mi_"><input id="vdMat" inputmode="numeric" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="ex. 012345-126-16" value="${esc(t)}"><button type="button" class="scanb" data-scan="n" aria-label="Scanner la nouvelle plaque">${IC6(I6.sc||'<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/>',27)}</button></div><div id="vdMatH" class="hint" role="status"></div></div></div><p class="sub">Tout le dossier passe au nouveau numéro : pleins, entretien, pannes, documents, chauffeurs. L'ancien numéro reste noté et l'étiquette QR déjà collée fonctionne toujours.</p>`);
    const a=await p;if(a.v!=='ok')return;t=nm(a.vdMat);const k=key(t);
    const n=/^\d{11}$/.test(k)?`${k.slice(0,6)}-${k.slice(6,9)}-${k.slice(9)}`:/^\d{6}00\d\d$/.test(k)?`${k.slice(0,6)}-00-${k.slice(8)}`:t;
    const an=ancDe(n);e=!k?'Saisissez le nouveau matricule.':k===key(m)?'C\'est déjà le matricule de ce véhicule.':k.length<5||k.length>14||!/\d{4}/.test(k)?'Matricule incorrect : vérifiez.':an&&an!==v?`Ce numéro est l'ancien matricule de ${an.mat}.`:'';if(e)continue;
    const x=S.veh.find(w=>key(w.mat)===k);if(x&&x.mod&&v&&v.mod&&modF(x.mod)!==modF(v.mod)){e=`${x.mat} est déjà un autre véhicule : ${modF(x.mod)}.`;continue}
    const r0=recN(m),r1=recN(n),au=r1.some(Boolean)||x,w=[];
    if(!/^\d{11}$/.test(k))w.push('Ce numéro n\'a pas la forme habituelle (6 chiffres, 3 chiffres, 2 chiffres).');
    if(au)w.push(`${n} existe déjà dans l'application (${recT(r1)}) : les deux dossiers seront réunis et ne pourront plus être séparés.`);
    const c=await ask('Confirmer le changement',`${m}  →  ${n}\n${v&&v.mod?modF(v.mod)+'\n':''}${recT(r0)} passent au nouveau matricule.${w.length?'\n\nAttention : '+w.join('\n'):''}`,[[au?'Réunir les deux dossiers':'Changer le matricule','ok',au?'red':'primary'],['Corriger le numéro','re'],['Annuler','no']]);
    if(c.v==='re')continue;if(c.v!=='ok')return;
    const sn=snapshot(),vc=vhCur;gpMat(m,n);matMove(m,n);if(vhCur&&key(vhCur)===key(m))vhCur=n;for(const f of[FF.mat,MF.mat])if(key(f.value)===key(m))f.value=n;save();loadSet();renderAll();if(cur==='veh')vhShow();scrollTo(0,0);profMat(key(m),k);
    okFx('Matricule changé',n);toast(`${m} → ${n}`,false,()=>{gpMat(n,m);vhCur=vc;restore(sn);loadSet();if(cur==='veh')vhShow();profMat(k,key(m))});return}}
const mdCard=(m,v)=>!canWrite()||!mdAdm()||!isProv(m)?'':`<div class="k_" style="margin-top:14px"><b style="font-size:16.5px">Numéro provisoire</b><p class="sub" style="margin:4px 0 12px">Quand la plaque définitive arrive, changez le numéro ici : tout l'historique est conservé.</p><button type="button" class="primary" data-va="mat">Matricule définitif</button></div>`;
const mdBtn=m=>!canWrite()||!mdAdm()||isProv(m)?'':`<button type="button" class="gh_" data-va="mat" style="margin-top:11px">Changer le matricule</button>`;
document.addEventListener('change',e=>{const i=e.target;if(!['fMat','mMat','pnMat','ddMat'].includes(i.id))return;const v=!S.veh.some(x=>key(x.mat)===key(i.value))&&ancDe(i.value);if(!v)return;toast(`${nm(i.value)} s'appelle maintenant ${v.mat}`);i.value=v.mat;i.dispatchEvent(new Event('input',{bubbles:true}))},true);
/* =============== FICHE VÉHICULE =============== */
let vhCur=null,vhPrev='home';
const ICPR='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M7 14h10v7H7z"/></svg>';
const ICV='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14M6 17l1.5-6h9L18 17M8 11l1.2-3.5h5.6L16 11"/><circle cx="8" cy="18" r="1.6"/><circle cx="16" cy="18" r="1.6"/></svg>';
function openVeh(m){if(cur!=='veh')vhPrev=cur;vhQr=false;vhCur=m||null;go('veh')}
/* =============== FICHE APRÈS SCAN : toujours lue dans les données à jour =============== */
let vhQr=false;
function openScan(m){const x=allMats().find(y=>key(y)===key(m));if(cur!=='veh')vhPrev=cur;vhQr=true;vhCur=x||(ancDe(m)||{}).mat||nm(m);go('veh');schedule(0)}
function scStat(){const e=$('#scSt');if(!e)return;const d=lastOk,t=d?(iso(d)===today()?'':fd(iso(d))+' ')+pad(d.getHours())+':'+pad(d.getMinutes()):'';
  const c=!user?'off':syncing?'run':!navigator.onLine||lastErr?'off':'ok';e.className='scs '+c;
  e.innerHTML='<i></i><span>'+(c==='run'?'Mise à jour…':c==='ok'?'Données à jour'+(t?' · '+t:''):(!user?'Non connecté':navigator.onLine?'Mise à jour impossible':'Hors ligne')+(t?' · données du '+t:' · dernières données de ce téléphone'))+'</span>'}
function scRender(){const m=vhCur,b0=`<button type="button" class="back" id="vhBack">${IC6(I6.l,20)}Retour</button>`,again='<button class="btn" type="button" data-scan="h">Scanner un autre véhicule</button>',box=$('#vhD');
  const known=findVeh(m)||S.fuel.some(r=>key(r.mat)===key(m))||S.maint.some(r=>key(r.mat)===key(m))||S.docs.some(r=>key(r.mat)===key(m)),head=t=>`${b0}<div class="hero vh"><small>${t}</small><div class="vt">${pM(m)}</div></div><p class="scs" id="scSt"></p>`;
  if(!isMine(m)){box.innerHTML=head('Accès limité')+'<div class="empty">Ce véhicule ne vous est pas affecté.</div><div class="sc2">'+again+'</div>';scStat();pubGet(m).then(async r=>{if(!r.ok)return;const h=await pubSheet(r).catch(()=>'');if(h&&cur==='veh'&&vhCur===m&&!isMine(m)){box.innerHTML=b0+h+'<div class="sc2">'+again+'</div>'}});return}
  if(!known){const w=user&&navigator.onLine&&!pulledOnce;box.innerHTML=head(w?'Recherche…':'Véhicule non enregistré')+`<div class="empty">${w?'Chargement des données…':'Aucune fiche ni opération pour ce matricule.'}</div><div class="sc2">${!w&&canWrite()?'<button class="primary" type="button" data-va="e">Créer sa fiche</button>':''}${again}</div>`;scStat();return}
  const v=findVeh(m),st=state(m),ka=st.ka,pc=panCur(m),docs=[...docCur().values()].filter(d=>key(d.mat)===key(m)).map(d=>({d,lvl:dLvl(d),n:daysTo(d.dexp)})).sort((a,b)=>(a.n??1e9)-(b.n??1e9));
  const lf=lastF(m),lm=recsM(m).filter(r=>r.type!=='Panne').pop(),wd=docs.filter(x=>x.lvl>0),tags=[pc?'<span class="st l4">En panne</span>':'',st.lvl?`<span class="st l${st.lvl}">Vidange : ${esc(st.why.toLowerCase())}</span>`:'',...wd.map(x=>`<span class="st l${x.lvl}">${esc(dLab(x.d))} : ${DST[x.lvl].toLowerCase()}</span>`)].filter(Boolean);
  if(!tags.length)tags.push('<span class="st l0" style="background:#d8f5e3;color:#0c5c34">Rien à signaler</span>');
  box.innerHTML=`${b0}<div class="cen_">${pM(m)}<small>${esc([modF(v&&v.mod),carbOf(m),v&&v.cap?fmt(v.cap)+' L':''].filter(Boolean).join(' · ')||'Fiche à compléter')}</small>${v&&v.anc?`<small>Ancien matricule : ${esc(ancTx(v))}</small>`:''}</div><div class="sct" style="margin-top:12px">${tags.join('')}</div>
   <div class="st3_" style="grid-template-columns:1fr 1fr"><div><b>${ka.km!=null?fmt(ka.km):'—'}</b><small>km${ka.date?' au '+fd(ka.date).slice(0,5):''}</small></div><div><b>${st.rest==null?'—':st.rest<0?'−'+fmt(-st.rest):fmt(st.rest)}</b><small>${st.rest!=null&&st.rest<0?'km de dépassement vidange':'km avant vidange'}</small></div></div>
  <p class="scs" id="scSt" aria-live="polite"></p>
  ${canWrite()?`<div class="f4_"><button type="button" data-va="f">${IC6(I6.fu,22)}Plein</button><button type="button" data-va="v">${IC6(I6.dr,22)}Vidange</button><button type="button" data-newpan="${esc(m)}">${IC6(I6.al,22)}Panne</button><button type="button" data-va="d">${IC6(I6.dc,22)}Document</button></div>`:''}
  <button class="gh_" type="button" data-va="a4" style="margin-top:11px">Imprimer la fiche A4</button>
  ${pc?`<h2>Panne en cours</h2>${pBig(pc)}`:''}
  <h2>Prochaine vidange</h2>${vdCard(m,st,v)}
  <h2>Équipe 28/28</h2>${teamCard(v||{mat:m},true)}
  <h2>Huile</h2>${refCard(m)}
  <h2>Documents</h2>${docs.length?`<div class="card">${docs.map(x=>`<div class="sdr"><div class="hd"><span><b><bdi>${esc(dLab(x.d))}</bdi></b><small>${x.d.dexp?'Jusqu\'au '+fd(x.d.dexp)+' · '+esc(dTxt(x.n)):'Sans date'}</small></span><span class="st l${x.lvl}">${x.lvl?DST[x.lvl]:'Valide'}</span></div>${x.d.ph&&x.d.ph.length?`<div class="ph">${x.d.ph.map(k=>`<button type="button" data-sph="${esc(x.d.id)}|${esc(k)}" aria-label="Voir la photo : ${esc(dLab(x.d))}">Photo…</button>`).join('')}</div>`:''}</div>`).join('')}</div>`:'<div class="empty">Aucun document enregistré pour ce véhicule.</div>'}
  <h2>Dernières opérations</h2><div class="k_ l_">${(lf?hrF(lf,1):'')+(lm?hrM(lm,1):'')||'<p class="mu_" style="text-align:center;padding:12px 0">Aucune opération.</p>'}</div>
  <div class="sc2"><button class="btn" type="button" data-va="full">Fiche complète et historique</button>${again}</div>`;
  scStat();
  for(const b of $$('#vhD [data-sph]')){const[i,k]=b.dataset.sph.split('|');phSrc('md',i,k).then(u=>{if(!b.isConnected)return;if(u){b.innerHTML='<img alt="">';b.firstChild.src=u;b._u=u}else b.textContent='Photo non disponible hors ligne'})}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sph]');if(b)b._u?phView(b._u):toast('Photo pas encore chargée',true)});
function vhList(){{const ad=cpAdm();$('#vhMb').hidden=!ad;if(!ad&&vhTab==='m')vhTab='v';$('#vhGb').hidden=!gpAdm();if(vhTab==='g'&&!gpAdm())vhTab='v';const n=ad?cpAll().length:0;$('#vhMn').hidden=!n;$('#vhMn').textContent=n}$$('#vhS button').forEach(b=>b.classList.toggle('on',b.dataset.s===(vhTab==='r'?'e':vhTab)));tabV('#vhS');if(vhTab==='r'&&!(canEdit(null)&&canWrite()&&(!user||role==='admin')))vhTab='e';const cp=vhTab==='m',rq=vhTab==='r',eq=vhTab==='e';const si=vhTab==='s',gp=vhTab==='g',ch=vhTab==='c'||gp||si;$('#siB').hidden=!si;$('#vhPdf').parentNode.hidden=si;$('#gpBx').hidden=!gp;$('#cpB').hidden=!cp;$('#chB').hidden=!ch||gp||si;$('#vhPdf').hidden=eq||cp||rq||ch;$('#vhFb').hidden=$('#vhPdf').hidden;$('#vhPdf').parentNode.style.gridTemplateColumns=$('#vhPdf').hidden?'minmax(0,1fr)':'';$('#rqB').hidden=!rq;$('#eqB').hidden=!eq;$('#vhNew').hidden=eq||cp||rq||ch||!!myMats||!canWrite();$('#vhList').hidden=eq||cp||rq||ch;$('#vhQrAll').hidden=eq||cp||rq||ch;$('#vhQ').placeholder=gp?'Matricule ou modèle':eq||rq||ch?'Chauffeur, matricule, téléphone':'Matricule';if(eq){eqRender();return}if(cp){cpRender();return}if(gp){$('#vhLs').textContent='';gpRender();gpsLoad();return}if(si){siRender();return}if(ch){chRender();return}if(rq){rqRender();return}
  vhLs_(key($('#vhQ').value))}
$('#vhQ').addEventListener('input',vhList);$('#vhQrAll').onclick=()=>etDialog(allMats().sort((a,b)=>a.localeCompare(b)));
function months12(){const d=new Date(),r=[];for(let i=11;i>=0;i--){const x=new Date(d.getFullYear(),d.getMonth()-i,1);r.push(x.getFullYear()+'-'+pad(x.getMonth()+1))}return r}
function vhData(m){const f=S.fuel.filter(r=>key(r.mat)===key(m)),mt=S.maint.filter(r=>key(r.mat)===key(m)),ms=months12(),y0=ms[0]+'-01';
  const mo=ms.map(k=>{const a=f.filter(r=>r.date.slice(0,7)===k),b=mt.filter(r=>r.date.slice(0,7)===k);return{k,f:sum(a,r=>r.mnt),L:sum(a,lit),m:sum(b,r=>r.cout),n:a.length}});
  const docs=[...docCur().values()].filter(d=>key(d.mat)===key(m)).map(d=>({d,lvl:dLvl(d),n:daysTo(d.dexp)})).sort((a,b)=>(a.n??1e9)-(b.n??1e9));
  return{f,mt,mo,y0,tot12:sum(mo,x=>x.f+x.m),docs,cs:vStat(m),st:state(m),v:findVeh(m),ka:kmAct(m)}}
const MC=['janv.','févr.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.'],mLab=k=>MC[+k.slice(5)-1]+' '+k.slice(2,4);
const RS={c:'selon le moteur',v:'fiche du véhicule',l:'sa dernière vidange',m:'même modèle, à vérifier','?':'variable selon le véhicule','':'non connu'};
function refCard(m){const R=vRef(m),x=(l,o,t)=>`<div class="mrow" style="grid-template-columns:74px minmax(0,1fr) auto"><span>${l}</span><strong>${t||'—'}</strong><small style="color:var(--mut)">${RS[o.s]}</small></div>`;
  return`<div class="card">${cylT(m)?cylOf(m)?`<div class="mrow" style="grid-template-columns:74px minmax(0,1fr) auto"><span>Moteur</span><strong>${cylOf(m)} cylindres</strong><small></small></div>`:canWrite()&&(!findVeh(m)||canEdit(findVeh(m)))?`<div class="cy_"><b>Moteur de ce véhicule</b><div>${[4,6].map(n=>`<button type="button" data-cyl="${esc(m)}|${n}">${n} cylindres</button>`).join('')}</div></div>`:'':''}${x('Huile',R.huile,esc(R.huile.x||(R.huile.s==='?'?R.mr.huile.map(h=>h[0]).join(' ou '):'')))}${x('Quantité',R.qte,R.qte.x!=null?qTx(R.qte.x)+' L'+(OILF()?`, <span style="white-space:nowrap">${qTx(R.qte.x+OILF())} L avec filtre</span>`:''):R.qte.s==='?'?R.mr.qte.map(h=>fmt(h[0],h[0]%1?1:0)).join(' ou ')+' L':'')}${x('Intervalle',R.int.x?R.int:{s:''},R.int.x?fmt(R.int.x)+' km':'')}</div>`}
async function vhRender(){const m=vhCur,D=vhData(m),v=D.v,cs=D.cs;
  const mx=Math.max(1,...D.mo.map(x=>x.f+x.m)),iv=cs.iv.slice(-8),cm=Math.max(1,...iv.map(x=>x.c),cs.ref||0)*1.15;
  const hist=[...D.f.map(r=>({r,k:r.date+' '+(r.heure||'')+' '+(r.ts||0),f:1})),...D.mt.map(r=>({r,k:r.date+' 99:99 '+(r.ts||0),f:0}))].sort((a,b)=>b.k.localeCompare(a.k)).slice(0,25);
  $('#vhD').innerHTML=`<button type="button" class="back" id="vhBack">${IC6(I6.l,20)}${myMats&&myMats.size===1?'Retour':vhPrev==='home'?'Véhicules':'Véhicules'}</button>
  <div class="cen_">${pM(m)}${v&&v.mod?'':'<small>Fiche à compléter</small>'}${v&&v.anc?`<small>Ancien matricule : ${esc(ancTx(v))}</small>`:''}</div>
  ${siBt(m,v)}<div class="st3_"><div><b>${D.ka.km!=null?fmt(D.ka.km):'—'}</b><small>km</small></div><div><b>${cs.avg!=null?fmt(cs.avg,1):'—'}</b><small>L/100 km</small></div><div><b>${D.f.length}</b><small>plein${D.f.length>1?'s':''}</small></div></div>
  <div class="f4_"><button type="button" data-va="a4">${IC6(I6.pd,22)}PDF A4</button><button type="button" data-va="q">${IC6(I6.qr,22)}Étiquette</button><button type="button" data-va="p">${IC6(I6.hi,22)}Historique</button><button type="button" data-va="e">${IC6(I6.ed,22)}Modifier</button></div>
  <div class="f4_"><button type="button" data-va="o">${IC6(I6.dr,22)}Appoint</button><button type="button" data-va="f">${IC6(I6.fu,22)}Plein</button><button type="button" data-va="m">${IC6(I6.wr,22)}Entretien</button><button type="button" data-va="d">${IC6(I6.dc,22)}Document</button></div>
  ${mdCard(m,v)}${panCur(m)?`<h2>Panne en cours</h2>${pBig(panCur(m))}`:''}
  <h2>Prochaine vidange</h2>${aptLn(m)}${vdCard(m,D.st,v)}
  <div id="gpC">${gpAdm()?gpCard(m):''}</div>
  <h2>Équipe 28/28</h2>${teamCard(v||{mat:m},true)}
  <h2>Documents</h2>${D.docs.length?`<div class="k_ l_">${D.docs.map(x=>dRow(x,true)).join('')}</div>`:'<div class="k_"><p class="mu_" style="margin:0">Aucun document pour ce véhicule.</p></div>'}
  <button type="button" class="gh_" data-newpan="${esc(m)}">Signaler une panne</button>
  <h2>Consommation <span>${cs.ref?'réf. '+fmt(cs.ref,1)+' L/100':''}</span></h2><div class="card">${cs.last?`<div class="mrow" style="grid-template-columns:minmax(0,1fr) auto"><span>Sur ${fmt(cs.last.km)} km${cs.refT?' · réf. : '+esc(cs.refT):''}</span><strong${cs.lvl?' style="color:var(--red)"':''}>${fmt(cs.last.c,1)} L/100${cs.ecart!=null?' ('+(cs.ecart>=0?'+':'')+fmt(cs.ecart)+' %)':''}</strong></div>`:cs.part?`<p class="sub" style="margin:0 0 8px">Mesure à partir de ${fmt(CKM)} km : ${fmt(cs.part.km)} km pour l'instant.</p>`:''}${iv.length?iv.map(x=>{const lv=0;
     return`<div class="mrow"><span>${fd(x.b.date).slice(0,5)}</span><div class="cbar" style="margin:0"><i style="width:${(x.c/cm*100).toFixed(1)}%;${lv===2?'background:#df2c3c':lv===1?'background:#e0a106':''}"></i>${cs.ref?`<u style="inset-inline-start:${(cs.ref/cm*100).toFixed(1)}%"></u>`:''}</div><span>${fmt(x.c,1)} L/100</span></div>`}).join('')+`<p class="note">Chaque ligne : un seul intervalle entre deux pleins, à titre indicatif. Il varie si le réservoir n'est pas rempli à fond.</p>`
     :'<p class="sub" style="margin:0">Pas encore de mesure : il faut au moins deux pleins avec le kilométrage et le montant.</p>'}</div>
  <h2>Dépenses par mois<span>${fmt(D.tot12)} DA en 12 mois${cs.cpk!=null?' · '+fmt(cs.cpk,1)+' DA/km':''}</span></h2><div class="card">${D.mo.map(x=>`<div class="mrow"><span>${mLab(x.k)}</span><div class="bb"><i style="width:${(x.f/mx*100).toFixed(1)}%"></i><u style="width:${(x.m/mx*100).toFixed(1)}%"></u></div><span>${x.f+x.m?fmt(x.f+x.m):'—'}</span></div>`).join('')}
   <div class="lg"><span><i style="background:var(--fuelB)"></i>Carburant ${fmt(sum(D.mo,x=>x.f))} DA</span><span><i style="background:var(--grnB)"></i>Entretien ${fmt(sum(D.mo,x=>x.m))} DA</span></div></div>
  <h2>Huile et réservoir<span>${esc(carbOf(m))}${v&&v.cap?' · '+fmt(v.cap)+' L':''}</span></h2>${refCard(m)}
  <h2>Étiquettes</h2><div class="card"><div class="qrb"><div id="vhQr"></div><div><b>Collez cette étiquette sur le véhicule</b><p class="sub" style="margin:4px 0 10px">Scannez-la depuis l'accueil ou avec l'appareil photo : la fiche à jour s'affiche. L'étiquette ne change jamais.</p><button class="btn" type="button" data-va="q">Imprimer une étiquette</button></div></div></div>${mdBtn(m)}
  <h2>Historique <span>${D.f.length} plein${D.f.length>1?'s':''} · ${D.mt.length} intervention${D.mt.length>1?'s':''}</span></h2><div class="k_ l_">${hist.length?hist.map(x=>x.f?hrF(x.r,1):hrM(x.r,1)).join(''):'<p class="mu_" style="text-align:center;padding:12px 0">Aucune activité.</p>'}</div>`;
  try{const q=await qrOf(m);const el=$('#vhQr');if(el&&vhCur===m)el.innerHTML=q.createSvgTag({cellSize:4,margin:2,scalable:true})}catch(e){const el=$('#vhQr');if(el)el.innerHTML='<p class="sub">QR disponible en ligne</p>'}}
function vhShow(){navSoon();const one=myMats&&myMats.size===1&&!vhCur?allMats()[0]:null;if(one)vhCur=one;$('#vhL').hidden=!!vhCur;$('#vhD').hidden=!vhCur;scn();if(vhCur)vhQr?scRender():vhRender();else vhList()}
document.addEventListener('click',async e=>{const a=e.target.closest('[data-vh]');if(a){if(fqkIn(a))fqkOpen(a.dataset.vh);else openVeh(a.dataset.vh);return}
  if(e.target.closest('#vhBack')){if((myMats&&myMats.size===1)||vhQr){vhQr=false;go(vhPrev==='veh'?'home':vhPrev);return}vhCur=null;vhShow();scrollTo(0,0);return}
  if(e.target.closest('#hVeh')){openVeh(null);return}
  const b=e.target.closest('[data-va]');if(!b||!vhCur)return;const m=vhCur,k=b.dataset.va;
  if(k==='f'){fReset();go('fuel');fShow('saisie');FF.mat.value=m;fHints();FF.km.focus()}
  else if(k==='m'){mReset();go('maint');mShow('saisie');MF.mat.value=m;mPrefill();mHints();MF.km.focus()}
  else if(k==='o'){mReset();go('maint');mShow('saisie');MF.mat.value=m;mPrefill();mSetTyp(APT);mHints();MF.km.focus()}
  else if(k==='v'){mReset();go('maint');mShow('saisie');mSetTyp('Vidange');MF.mat.value=m;mPrefill();mHints();MF.km.focus()}
  else if(k==='full')openVeh(m);
  else if(k==='d')docDialog(null,false,m);
  else if(k==='q')etDialog([m]);else if(k==='mat')matDialog(m);
  else if(k==='a4'){if(b.disabled)return;b.disabled=true;try{await share(await makeA4(m),`fiche_vehicule_${key(m)}_${today().replace(/-/g,'')}.pdf`)}catch(x){toast(x.message||'PDF impossible',true)}b.disabled=false}
  else if(k==='e'){let v=findVeh(m);if(!v){v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}vehDialog(v)}
  else if(k==='p'){try{const bl=makeFiche(m),n=`fiche_${key(m)}_${today().replace(/-/g,'')}.pdf`;share(bl,n)}catch(x){toast(x.message||'PDF impossible',true)}}});
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('span[data-vh]')){e.preventDefault();openVeh(e.target.dataset.vh)}});
/* fiche d'identification A4 : document administratif, une page, à signer */
const GEN={1:'Véhicule de tourisme',2:'Camion',3:'Camionnette',4:'Autocar / autobus',5:'Tracteur routier',6:'Autre tracteur',7:'Véhicule spécial',8:'Remorque / semi-remorque',9:'Motocycle'};
function matInf(m){const x=/^\d{1,6}[\s-]+([1-9])(\d\d)[\s-]+(\d\d)$/.exec(String(m).trim());if(!x)return{};const y=+x[2],n=new Date().getFullYear()%100;return{g:GEN[x[1]]||'',a:String((y>n?1900:2000)+y),w:x[3]}}
let lgN=null;function logoN(){return lgN||(lgN=new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.fillStyle='#0b2545';x.fillRect(0,0,c.width,c.height);ok({u:c.toDataURL('image/png'),r:c.width/c.height})};i.onerror=no;i.src=LOGO}))}
const FLT='EL ISRAA Flotte',LIEU='Hassi Messaoud';
async function a4Kit(ref){const SOC=S.set.soc||'',OKT=lastOk;if(!window.jspdf)throw new Error('Module PDF non chargé');const{jsPDF}=window.jspdf;
  const doc=new jsPDF({unit:'mm',format:'a4'}),W=210,H=297,X=14,CW=W-2*X,N=[11,37,69],G=[97,112,137],L=[176,187,203],SY=H-53,nd=new Date(),hm=x=>pad(x.getHours())+':'+pad(x.getMinutes());
  const F=(b,z,c)=>{doc.setFont('helvetica',b?'bold':'normal');doc.setFontSize(z);doc.setTextColor(...(c||N))};
  try{const l=await logoN(),h=18;doc.addImage(l.u,'PNG',X,10,h*l.r,h)}catch(e){}
  F(1,14);pdT(doc,SOC,X+24,17.5);F(0,9,G);doc.text(FLT+' · '+LIEU,X+24,23);
  F(0,8.6,G);doc.text('Réf. : '+ref,W-X,15,{align:'right'});doc.text('Édité le '+fd(today())+' à '+hm(nd),W-X,19.8,{align:'right'});
  if(user&&S.myNom){if(AR.test(S.myNom)){const i=arI('Par : '+S.myNom,8.6,colH(G));doc.addImage(i.u,'PNG',W-X-i.w,22,i.w,i.h)}else doc.text('Par : '+S.myNom,W-X,24.6,{align:'right'})}
  doc.setDrawColor(...N);doc.setLineWidth(.7);doc.line(X,31,W-X,31);
  const T=o=>aT(doc,{theme:'grid',margin:{left:X,right:X,top:16,bottom:16},...o,styles:{font:'helvetica',fontSize:9,cellPadding:{top:1.35,bottom:1.35,left:2.4,right:2.4},textColor:[20,30,45],lineColor:L,lineWidth:.2,valign:'middle',overflow:'linebreak'},headStyles:{fillColor:[226,232,241],textColor:N,fontStyle:'bold',fontSize:8.6},footStyles:{fillColor:[242,245,249],textColor:N,fontStyle:'bold',fontSize:8.8}});
  const ttl=(t,y)=>{if(y>H-40){doc.addPage();y=20}F(1,10.5);doc.text(t,X,y);return y+2},nx=()=>doc.lastAutoTable.finalY+7.2,lb={fontStyle:'bold',fillColor:[242,245,249],textColor:N,cellWidth:36},K={0:lb,1:{cellWidth:CW/2-36},2:lb};
  const obs=(t,y,red)=>{if(y>SY-15){doc.addPage();y=20}y=ttl(t,y);const bt=Math.min(SY-6,y+42);doc.setDrawColor(...L);doc.setLineWidth(.2);doc.rect(X,y,CW,bt-y);let q=y+5;if(red){F(1,9,[178,24,38]);pdT(doc,red,X+2.4,q);q+=6}
    doc.setLineDashPattern([.4,1.1],0);doc.setDrawColor(150,162,180);for(q+=2;q<bt-2;q+=7)doc.line(X+3,q,W-X-3,q);doc.setLineDashPattern([],0)};
  const sig=l=>{F(0,9,[20,30,45]);doc.text('Fait à '+LIEU+', le ....... / ....... / ...............',X,SY);
    const g=5,w=(CW-2*g)/3;l.forEach(([t,b],i)=>{const x=X+i*(w+g);doc.setDrawColor(...L);doc.setLineWidth(.25);doc.rect(x,SY+4,w,30);doc.setFillColor(242,245,249);doc.rect(x,SY+4,w,7,'FD');F(1,8.8);doc.text(t,x+w/2,SY+8.7,{align:'center'});F(0,7,G);doc.text(b,x+w/2,SY+14.6,{align:'center'})})};
  const end=t=>{const np=doc.internal.getNumberOfPages();for(let i=1;i<=np;i++){doc.setPage(i);F(0,7.4,G);doc.text(`${SOC} · ${t}${OKT?' · données au '+fd(iso(OKT))+' '+hm(OKT):''}`,X,H-9);doc.text('Page '+i+' / '+np,W-X,H-9,{align:'right'})}return doc.output('blob')};
  return{doc,W,H,X,CW,N,G,SY,F,T,ttl,nx,K,obs,sig,end,hm,nd}}
async function makeA4(m){const{doc,W,X,CW,G,F,T,ttl,nx,K,obs,sig,end}=await a4Kit('FV-'+key(m)+'-'+today().replace(/-/g,''));
  const D=vhData(m),v=D.v||{},st=D.st,R=vRef(m),I=matInf(m),no='—';
  F(1,15);doc.text("FICHE D'IDENTIFICATION DU VÉHICULE",X,41);
  F(1,21);doc.text(m,X,53);F(0,10.5,G);doc.text(modF(v.mod)||'Modèle non renseigné',X,59.5);
  {const q=await qrOf(m),n=q.getModuleCount(),z=25,c=z/n,x=W-X-z,y=35;doc.setFillColor(0,0,0);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(q.isDark(a,b))doc.rect(x+b*c,y+a*c,c+.03,c+.03,'F');F(0,6.6,G);doc.text('Scanner : fiche à jour',x+z/2,y+z+2.8,{align:'center'})}
  let y=ttl('1. Identification',69);
  T({startY:y,body:[['Matricule',m,'Marque et modèle',modF(v.mod)||no],['Genre *',I.g||no,'Année *',I.a||no],['N° de châssis',v.vin||'','1re mise en circul.',v.mec?fd(v.mec):''],['Carburant',carbOf(m)||no,'Réservoir',v.cap?fmt(v.cap)+' L':''],['Places assises',v.pl?String(v.pl):'','Kilométrage',D.ka.km!=null?fmt(D.ka.km)+' km'+(D.ka.date?' au '+fd(D.ka.date):''):no]],columnStyles:K});
  if(I.g){F(0,7,G);doc.text("* D'après le matricule : vérifier sur la carte grise.",X,doc.lastAutoTable.finalY+3.2)}
  y=ttl('2. Chauffeurs affectés',nx()+3.2);{const l=drvL(v),r=l.length>1?rotAt(v,today()):null;
   T({startY:y,head:[['Équipe','Nom et prénom','Téléphone','Situation']],body:l.length?l.map(d=>[l.length>1?'AB'[d.i]:'A',d.n,telF(telN(d.t))||no,r?(d.i===r.w?'En service jusqu\'au '+fd(r.next):'En repos, reprise le '+fd(r.next)):l.length>1?'Relève non renseignée':'Affecté']):[['A','','',''],['B','','','']],columnStyles:{0:{cellWidth:18,halign:'center',fontStyle:'bold'},2:{cellWidth:34},3:{cellWidth:56}}})}
  y=ttl('3. Entretien',nx());{const lv=st.lv,lm=D.mt.filter(r=>r.type!=='Panne'&&!oilR(r)).sort((a,b)=>ordM(b).localeCompare(ordM(a)))[0];
   T({startY:y,body:[['Dernière vidange',lv?fd(lv.date)+(lv.km!=null?' à '+fmt(lv.km)+' km':''):no,'Prochaine vidange',st.next!=null?fmt(st.next)+' km'+(st.rest!=null?(st.rest<0?' (dépassée de '+fmt(-st.rest)+' km)':' (reste '+fmt(st.rest)+' km)'):''):no],
    ['Huile moteur',[R.huile.x,R.qte.x!=null?fmt(R.qte.x,R.qte.x%1?1:0)+' L':''].filter(Boolean).join(' · ')||no,'Intervalle',R.int.x?fmt(R.int.x)+' km':no],...(lm?[['Autre intervention',{content:fd(lm.date)+' · '+mLabT(lm),colSpan:3}]]:[])],columnStyles:K})}
  y=ttl('4. Documents administratifs',nx());{const has=t=>D.docs.some(x=>x.d.type===t),rows=[];
   for(const t of DT.filter(t=>t!=='Autre'))if(has(t))for(const x of D.docs.filter(x=>x.d.type===t))rows.push(x);else rows.push(t);rows.push(...D.docs.filter(x=>!DT.includes(x.d.type)||x.d.type==='Autre'));
   T({startY:y,head:[['Document','N° / référence','Organisme','Délivré le','Expire le','État']],body:rows.map(x=>typeof x==='string'?[x,'','','','','Non enregistré']:[dLab(x.d),x.d.ref||'',x.d.org||'',x.d.dem?fd(x.d.dem):'',x.d.dexp?fd(x.d.dexp):'',x.lvl?DST[x.lvl]:x.d.dexp?'Valide':'Enregistré']),columnStyles:{0:{fontStyle:'bold',cellWidth:38},3:{cellWidth:23,halign:'center'},4:{cellWidth:23,halign:'center'},5:{cellWidth:31,halign:'center'}},
    didParseCell:d=>{if(d.section!=='body'||d.column.index!==5)return;const t=d.cell.raw,s=d.cell.styles;if(t==='Expiré'||t===DST[3]){s.textColor=[178,24,38];s.fontStyle='bold'}else if(t==='Urgent'||t==='À renouveler'){s.textColor=[150,82,0];s.fontStyle='bold'}else if(t==='Non enregistré')s.textColor=G}})}
  {const pc=panCur(m);obs('5. Observations',nx(),pc&&'En panne depuis le '+fd(pc.date)+(pc.op?' : '+pc.op:'')+(pc.prest?' ('+pc.prest+')':''))}
  sig([['Le chauffeur','Nom et signature'],['Le responsable de la flotte','Nom, signature et cachet'],['La direction','Nom, signature et cachet']]);return end(m)}
/* rapport journalier du parc : memes alertes que la notification de 7 h 30 + activite de la journee */
const JRS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'],rjD=()=>{const n=new Date();return n.getHours()<12?addD(today(),-1):today()};
function rjPts(){const o=[],P=l=>l>=3?'Urgente':l===2?'Haute':'À prévoir',a=(r,m,t,x,l)=>o.push({r,m,t,x,l,p:P(l)});
  for(const r of pans().filter(panOpen).filter(r=>isMine(r.mat)).sort((x,y)=>x.date.localeCompare(y.date)))a('Panne',r.mat,`En panne depuis le ${fd(r.date)}${panJ(r)?' ('+jT(panJ(r))+')':''}${r.op?(AR.test(r.op)?'\n':' : ')+r.op:''}`,r.prest?'Suivre la réparation ('+r.prest+')':'Suivre la réparation',3);
  for(const {m,s} of ech().filter(r=>r.s.lvl>0))a('Vidange',m,s.kmw?s.why:s.rest!=null?(s.rest<0?'Dépassée de '+fmt(-s.rest)+' km':'Reste '+fmt(s.rest)+' km')+(s.next!=null?', prévue à '+fmt(s.next)+' km':''):s.why+(s.lv&&s.lv.pdate?' : '+fd(s.lv.pdate):''),s.kmw?'Saisir le kilométrage':polOn()?polT(polF(m)):'Faire la vidange',s.lvl);
  {const E=ech(),u=E.filter(r=>r.s.unk).length,o=E.filter(r=>kOld(r.s)).length;if(u)a('Vidange',pl_(u,'véhicule'),'Dernière vidange inconnue','Saisir la dernière vidange',1);if(o)a('Vidange',pl_(o,'véhicule'),'Aucun relevé de compteur depuis plus de 30 jours','Relever le compteur',1)}
  for(const x of aptAl())a('Huile',x.m,aptTx(x.A),x.A.lvl>1?'Contrôler les fuites et le moteur':'Contrôler le niveau',x.A.lvl>1?3:1);
  for(const x of docAlerts().filter(x=>isMine(x.d.mat)))a('Document',x.d.mat,`${dLab(x.d)} : ${dTxt(x.n)} (${fd(x.d.dexp)})`,'Renouveler',x.lvl);
  for(const x of relevs(3))a('Relève',x.v.mat,`Le ${fd(x.r.next)}, prise de service :\n${x.v.drv[1-x.r.w].n}`,'Préparer la relève',x.r.left<=1?3:1);
  for(const x of stkAl())a('Stock',x.a.nom,x.q<=0?'Stock épuisé':'Reste '+skQ(x)+(x.a.min?', minimum '+fmt(x.a.min)+' '+x.a.u:''),'Réapprovisionner',x.lvl>1?3:1);
  return o.sort((x,y)=>y.l-x.l)}
async function makeRJ(d){const{doc,W,X,CW,G,F,T,ttl,nx,K,obs,sig,end,hm,nd}=await a4Kit('RJ-'+d.replace(/-/g,''));
  const ms=allMats(),pts=rjPts(),f=S.fuel.filter(r=>r.date===d&&isMine(r.mat)).sort((a,b)=>(a.heure||'').localeCompare(b.heure||'')),mt=S.maint.filter(r=>r.date===d&&isMine(r.mat)),rp=S.maint.filter(r=>isPan(r)&&r.rem===d&&isMine(r.mat)),pn=new Set(pans().filter(panOpen).filter(r=>isMine(r.mat)).map(r=>key(r.mat))).size;
  const inM=r=>r.date>=d.slice(0,7)+'-01'&&r.date<=d&&isMine(r.mat),tf=sum(f,r=>r.mnt),tm=sum(mt,r=>r.cout),cum=sum(S.fuel.filter(inM),r=>r.mnt)+sum(S.maint.filter(inM),r=>r.cout),inc=aComp().filter(r=>isMine(r.mat)).length+S.maint.filter(r=>kmA(r)&&isMine(r.mat)).length,urg=pts.filter(p=>p.l>=3).length,who=r=>whoN(r.by).replace(/@.*/,''),sg=(n,t)=>n+' '+t+(n>1?'s':'');
  F(1,15);doc.text('RAPPORT JOURNALIER DE LA FLOTTE',X,41);F(0,11,G);{const x=dObj(d);doc.text('Journée du '+JRS[x.getDay()]+' '+x.getDate()+' '+MOIS[x.getMonth()]+' '+x.getFullYear(),X,47.5)}
  T({startY:52,theme:'plain',body:[['Destinataire :','La direction'],['Émetteur :',FLT+', '+LIEU],['Objet :','Activité de la journée et points à surveiller']],columnStyles:{0:{fontStyle:'bold',cellWidth:27}},didParseCell:x=>{x.cell.styles.cellPadding={top:.7,bottom:.7,left:0,right:2};x.cell.styles.lineWidth=0}});
  let y=ttl('1. Synthèse',nx()+1);
  T({startY:y,body:[['Véhicules',String(ms.length),'En panne',pn?String(pn):'Aucun'],['Disponibilité',ms.length?fmt((ms.length-pn)/ms.length*100,pn?1:0)+' % ('+(ms.length-pn)+' véhicules)':'—','Points à surveiller',pts.length?pts.length+(urg?' dont '+sg(urg,'urgent'):''):'Aucun'],['Pleins',f.length?f.length+' · '+fmt(sum(f,lit),1)+' L':'Aucun','Interventions',mt.length?String(mt.length):'Aucune'],['Dépenses du jour',fmt(tf+tm)+' DA','Cumul du mois',fmt(cum)+' DA'],...(()=>{const l=polOn()?prepL():[],t=prepT(prepN(l)),o=prepOil(l);return l.length?[['À préparer',{content:`${l.length} vidange${l.length>1?'s':''} (moins de ${fmt(PREP)} km ou en retard)${t?'. Filtres : '+t.replace(/ · /g,', '):''}${o.length?'. Huile : '+o.join(', '):''}`,colSpan:3}]]:[]})(),...(inc?[['Saisies à compléter',{content:sg(inc,'opération')+' sans montant ou sans kilométrage',colSpan:3}]]:[])],columnStyles:K});
  const nil=(t,y)=>T({startY:y,body:[[t]],didParseCell:x=>{x.cell.styles.textColor=G}});
  y=ttl('2. Points à surveiller (situation au '+fd(today())+' à '+hm(nd)+')',nx());
  if(!pts.length)nil('Néant. Aucune panne, vidange, relève, aucun document ni article de stock à signaler.',y);else T({startY:y,rowPageBreak:'avoid',head:[['N°','Rubrique','Véhicule / article','Constat','Action à prévoir','Priorité']],body:pts.map((p,i)=>[String(i+1),p.r,p.m,p.t,p.x,p.p]),columnStyles:{0:{cellWidth:10,halign:'center'},1:{cellWidth:20},2:{cellWidth:31,fontStyle:'bold'},4:{cellWidth:36},5:{cellWidth:19,halign:'center'}},
    didParseCell:x=>{if(x.section==='body'&&x.column.index===5){const s=x.cell.styles;if(x.cell.raw==='Urgente'){s.textColor=[178,24,38];s.fontStyle='bold'}else if(x.cell.raw==='Haute'){s.textColor=[150,82,0];s.fontStyle='bold'}}}});
  y=ttl('3. Carburant du '+fd(d),nx());
  if(!f.length)nil('Néant. Aucun plein enregistré pour cette journée.',y);else T({startY:y,rowPageBreak:'avoid',head:[['Matricule','Modèle','Chauffeur','Km','Litres','Montant (DA)','Saisi par']],body:f.map(r=>[r.mat,modOf(r.mat)||'—',drvOf(r)||'—',r.km!=null?fmt(r.km):'—',lit(r)!=null?fmt(lit(r),1):'—',r.mnt!=null?fmt(r.mnt):'En attente',who(r)]),foot:[['TOTAL','','','',fmt(sum(f,lit),1),fmt(tf),'']],columnStyles:{0:{cellWidth:33,fontStyle:'bold'},3:{cellWidth:19,halign:'right'},4:{cellWidth:16,halign:'right'},5:{cellWidth:24,halign:'right'}}});
  y=ttl('4. Entretien et pannes du '+fd(d),nx());
  const em=[...mt.map(r=>[r.mat,mLabT(r),r.km!=null?fmt(r.km):kmA(r)?'En attente':'—',r.prest||'—',r.cout!=null?fmt(r.cout):'—',who(r)]),...rp.map(r=>[r.mat,'Remis en service'+(r.cout!=null&&r.date!==d?' (coût '+fmt(r.cout)+' DA)':'')+(r.op?(AR.test(r.op)?'\n':' : ')+r.op:''),'—',r.prest||'—','—',who(r)])];
  if(!em.length)nil('Néant. Aucune intervention enregistrée pour cette journée.',y);else T({startY:y,rowPageBreak:'avoid',head:[['Matricule','Opération','Km','Prestataire','Coût (DA)','Saisi par']],body:em,foot:[['TOTAL','','','',fmt(tm),'']],columnStyles:{0:{cellWidth:33,fontStyle:'bold'},2:{cellWidth:20,halign:'right'},3:{cellWidth:32},5:{cellWidth:26},4:{cellWidth:22,halign:'right'}}});
  obs('5. Observations et décisions',nx());sig([['Établi par','Nom et signature'],['Vérifié par','Nom, signature et cachet'],['Approuvé par','Nom, signature et cachet']]);return end('Rapport journalier du '+fd(d))}
let rjOn=false;
async function rjOpen(){if(myMats){goTo('home');return}const n=rjPts(),u=n.filter(p=>p.l>=3).length;
  const a=await ask('Rapport journalier',n.length?`${n.length} point${n.length>1?'s':''} à surveiller${u?', dont '+u+' urgent'+(u>1?'s':''):''}.`:'Aucun point à surveiller.',[['Imprimer / envoyer (PDF)','ok','primary'],['Annuler','no']],`<div class="fld"><label for="rjJ">Activité de la journée du</label><input type="date" id="rjJ" value="${rjD()}" max="${today()}"><div class="hint">Le matin, la journée de la veille est proposée.</div></div>`);
  if(a.v!=='ok'||rjOn)return;const d=a.rjJ||rjD();rjOn=true;try{await share(await makeRJ(d),`rapport_journalier_${d.replace(/-/g,'')}.pdf`)}catch(x){toast(x.message||'PDF impossible',true)}rjOn=false}
document.addEventListener('click',e=>{if(e.target.closest('[data-rj]'))rjOpen()});
function makeFiche(m){if(!window.jspdf)throw new Error('Module PDF non chargé');const{jsPDF}=window.jspdf,doc=new jsPDF({unit:'mm',format:'a4'}),W=210,H=297,D=vhData(m),v=D.v||{},cs=D.cs;
  doc.setFillColor(11,37,69);doc.rect(0,0,W,30,'F');doc.setFillColor(27,98,196);doc.rect(0,30,W,1.4,'F');
  try{const ip=doc.getImageProperties(LOGO);doc.addImage(LOGO,'PNG',12,6,18*ip.width/ip.height,18)}catch(e){}
  doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(17);doc.text('Fiche véhicule · '+m,36,14);doc.setFont('helvetica','normal');doc.setFontSize(9.5);
  doc.text([S.set.soc,modF(v.mod),carbOf(m)].filter(Boolean).join(' · '),36,21);doc.setFontSize(8.5);doc.text('Édité le '+fd(today()),W-12,21,{align:'right'});
  const k=[['Compteur',D.ka.km!=null?fmt(D.ka.km)+' km':'—'],['Dépenses 12 mois',fmt(D.tot12)+' DA'],['Conso moyenne',cs.avg!=null?fmt(cs.avg,1)+' L/100':'—'],['Coût / km (60 j)',cs.cpk!=null?fmt(cs.cpk,1)+' DA':'—']];
  let x=12;const bw=(W-24-9)/4;k.forEach(([lb,val],i)=>{doc.setFillColor(...(i===1?[233,241,253]:[246,248,251]));doc.roundedRect(x,37,bw,14,2,2,'F');doc.setTextColor(97,112,137);doc.setFontSize(7.5);doc.text(lb,x+4,42);doc.setTextColor(11,37,69);doc.setFont('helvetica','bold');doc.setFontSize(11);doc.text(val,x+4,48.3);doc.setFont('helvetica','normal');x+=bw+3});
  const base={margin:{left:12,right:12},styles:{font:'helvetica',fontSize:8.6,cellPadding:{top:2,bottom:2,left:2.6,right:2.6},textColor:[31,41,55],lineColor:[226,231,239],lineWidth:{bottom:.2}},headStyles:{fillColor:[11,37,69],textColor:255,fontStyle:'bold',fontSize:8.2},footStyles:{fillColor:[233,241,253],textColor:[11,37,69],fontStyle:'bold'},alternateRowStyles:{fillColor:[247,249,252]},
    didDrawPage:()=>{doc.setFontSize(8);doc.setTextColor(140,150,165);doc.text((S.set.soc||'')+' · '+FLT+' · '+LIEU+' · '+m,12,H-7);doc.text('Page '+doc.internal.getNumberOfPages(),W-12,H-7,{align:'right'})}};
  const ttl=(t,y)=>{if(y>H-34){doc.addPage();y=16}doc.setTextColor(11,37,69);doc.setFont('helvetica','bold');doc.setFontSize(11);doc.text(t,12,y);doc.setFont('helvetica','normal');return y+3};
  let y=ttl('Identification',60);aT(doc,{...base,startY:y,theme:'plain',body:[['Matricule',m,'Carburant',carbOf(m)],['Marque et modèle',modF(v.mod)||'—','Réservoir',v.cap?fmt(v.cap)+' L':'—'],...(()=>{const l=drvL(v),r=rotAt(v,today()),x=i=>l[i]?l[i].n:'—',R=vRef(m);return l.length>1?[['Chauffeur A',x(0),'Téléphone A',telF(telN(l[0].t))||'—'],['Chauffeur B',x(1),'Téléphone B',telF(telN(l[1].t))||'—'],['En service',r?v.drv[r.w].n:'date de relève à saisir','Prochaine relève',r?fd(r.next):'—'],['Huile',R.huile.x||'—','Quantité',R.qte.x!=null?qTx(R.qte.x)+' L ('+qTx(R.qte.x+OILF())+' avec filtre)':'—']]:[['Chauffeur',x(0),'Téléphone',l[0]&&telF(telN(l[0].t))||'—'],['Huile',R.huile.x||'—','Quantité',R.qte.x!=null?qTx(R.qte.x)+' L ('+qTx(R.qte.x+OILF())+' avec filtre)':'—']]})(),['Prochaine vidange',D.st.next!=null?fmt(D.st.next)+' km':'—','État vidange',D.st.lvl?D.st.why:'À jour']],columnStyles:{0:{fontStyle:'bold',cellWidth:38},2:{fontStyle:'bold',cellWidth:38}}});
  y=ttl('Dépenses des 12 derniers mois',doc.lastAutoTable.finalY+9);aT(doc,{...base,startY:y,head:[['Mois','Pleins','Litres','Carburant (DA)','Entretien (DA)','Total (DA)']],body:D.mo.map(r=>[mLab(r.k),r.n||'',r.L?fmt(r.L,1):'',r.f?fmt(r.f):'',r.m?fmt(r.m):'',r.f+r.m?fmt(r.f+r.m):'—']),
    foot:[['TOTAL',String(sum(D.mo,r=>r.n)),fmt(sum(D.mo,r=>r.L),1),fmt(sum(D.mo,r=>r.f)),fmt(sum(D.mo,r=>r.m)),fmt(D.tot12)]],columnStyles:{1:{halign:'center'},2:{halign:'right'},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'}}});
  if(cs.iv.length){y=ttl('Consommation de plein à plein',doc.lastAutoTable.finalY+9);aT(doc,{...base,startY:y,head:[['Du','Au','Km parcourus','Litres','L/100 km']],body:cs.iv.slice(-12).reverse().map(x=>[fd(x.a.date),fd(x.b.date),fmt(x.km),fmt(x.L,1),fmt(x.c,1)]),columnStyles:{2:{halign:'right'},3:{halign:'right'},4:{halign:'right'}}})}
  if(D.docs.length){y=ttl('Documents',doc.lastAutoTable.finalY+9);aT(doc,{...base,startY:y,head:[['Document','N° / réf.','Organisme','Expiration','État']],body:D.docs.map(x=>[dLab(x.d),x.d.ref||'—',x.d.org||'—',fd(x.d.dexp),DST[x.lvl]])})}
  const mt=D.mt.filter(r=>r.date>=D.y0).sort((a,b)=>ordM(b).localeCompare(ordM(a)));
  if(mt.length){y=ttl('Interventions (12 mois)',doc.lastAutoTable.finalY+9);aT(doc,{...base,startY:y,head:[['Date','Type','Km','Filtres / huile','Coût (DA)','Prestataire']],body:mt.map(r=>[fd(r.date),mLabT(r),r.km!=null?fmt(r.km):'—',[isApt(r.type)&&r.qte?r.huile+' +'+qTx(r.qte)+' L':r.huile,filtTxt(r)!=='—'?filtTxt(r):''].filter(Boolean).join(' · ')||'—',r.cout!=null?fmt(r.cout):'—',r.prest||'—']),foot:[['TOTAL','','','',fmt(sum(mt,r=>r.cout)),'']],columnStyles:{2:{halign:'right'},4:{halign:'right'}}})}
  const fl=D.f.filter(r=>r.date>=D.y0).sort((a,b)=>ordF(b).localeCompare(ordF(a)));
  if(fl.length){y=ttl('Pleins (12 mois)',doc.lastAutoTable.finalY+9);aT(doc,{...base,startY:y,head:[['Date','Km','Type','Litres','Montant (DA)','N° de bon','Station']],body:fl.map(r=>[fd(r.date),fmt(r.km),r.type||'',lit(r)!=null?fmt(lit(r),1):'—',r.mnt!=null?fmt(r.mnt):'En attente',r.bon||'—',r.sta||'—']),foot:[['TOTAL','','',fmt(sum(fl,lit),1),fmt(sum(fl,r=>r.mnt)),'','']],columnStyles:{1:{halign:'right'},3:{halign:'right'},4:{halign:'right'}}})}
  return doc.output('blob')}

/* état du parc : panne > retard (vidange ou document expiré) > bientôt > prêt */
function parc(){const c={ok:0,s:0,r:0,p:0},dl=new Map();for(const x of docAlerts())if(x.lvl>=3)dl.set(key(x.d.mat),1);for(const m of allMats()){const l=state(m).lvl;c[panCur(m)?'p':l>=3||dl.has(key(m))?'r':l?'s':'ok']++}return c}
let hN=0;
function hTop(){const n=allMats().length,c=parc(),e=$('#say'),one=myMats&&n===1?allMats()[0]:null;
  if(one)e.innerHTML=`<strong style="font-size:34px">${esc(one)}</strong><span>${esc(modOf(one)||'Mon véhicule')}</span>`;
  else if(!n)e.innerHTML='<strong style="font-size:30px">Bienvenue</strong><span>Ajoutez votre premier véhicule</span>';
  else{const k=c.ok+c.s;e.innerHTML=`<strong id="hNb">${k}</strong><span>véhicule${k>1?'s':''} prêt${k>1?'s':''} à rouler</span>`;
    /* le nombre monte une seule fois, à l'ouverture */
    if(!hN&&pulledOnce&&k>5&&cur==='home'&&!document.hidden&&!matchMedia('(prefers-reduced-motion:reduce)').matches){hN=1;const t0=performance.now(),f=t=>{const q=Math.min(1,Math.max(0,(t-t0)/900)),x=$('#hNb');if(!x)return;x.textContent=Math.round(k*(1-(1-q)**3));if(q<1)requestAnimationFrame(f)};requestAnimationFrame(f)}}
  gpVif();const L=[['ok','#1fa565','prêts'],['s','#f59a23','bientôt'],['r','#e23b4a','en retard'],['p','#8a86a0','en panne']];
  $('#hBr').innerHTML=n>1?`<div class="br_">${L.filter(([k])=>c[k]).map(([k,x])=>`<i class="gr_" style="flex:${c[k]};background:${x}"></i>`).join('')}</div><button type="button" class="lg_" data-goech="1">${L.map(([k,,t])=>`<span><b>${c[k]}</b> ${t}</span>`).join('')}</button>`:'';
  const sa=!!user&&role!=='admin';document.body.classList.toggle('sais',sa&&role!=='lecture');const h=$('#hMine');h.hidden=!sa;
  if(sa){const t=today(),l=[...S.fuel.filter(r=>r.date===t&&(r.by===user.id||!r.by)).map(r=>({r,f:1})),...S.maint.filter(r=>r.date===t&&(r.by===user.id||!r.by)).map(r=>({r,f:0}))].sort((a,b)=>(b.r.ts||0)-(a.r.ts||0));
    h.innerHTML=`<h2>Mes saisies d'aujourd'hui <span>${l.length||''}</span></h2>${l.length?`<div class="k_ l_">${l.slice(0,8).map(x=>x.f?hrF(x.r):hrM(x.r)).join('')}</div>`:'<div class="k_"><p class="mu_" style="margin:0;text-align:center">Rien pour l\'instant. Touchez « Scanner » ou « Plein ».</p></div>'}`}}
const cvI=(ic,t,h,c,sub,at)=>`<button type="button" class="cv_ ${c}" ${at}><span class="g"><span class="ico_">${IC6(ic,32)}</span></span><span class="x"><strong>${t}</strong><em>${h}</em><small>${sub}</small></span></button>`;
const cvC=(m,t,c,sub,at)=>`<button type="button" class="cv_ ${c}" ${at||`data-vh="${esc(m)}"`}><span class="g">${carS(m)}</span><span class="x">${pM(m)}<em>${t}</em><small>${sub}</small></span></button>`;
/* =============== ACCUEIL =============== */
function renderHome(){stZ();gpHome();gpsLoad();hTop();$('#hRj').hidden=$('#rRj').hidden=!!myMats;renderSpark();{const n=allMats().length;$('#hVehS').textContent=myMats&&n===1?'Mon véhicule · '+allMats()[0]:`${n} véhicule${n>1?'s':''}`}const[a,b]=range('m'),f=S.fuel.filter(r=>r.date>=a&&r.date<=b),m=S.maint.filter(r=>r.date>=a&&r.date<=b);
  const tf=sum(f,r=>r.mnt),tm=sum(m,r=>r.cout);
  $('#hMon').textContent=`Dépenses de ${MOIS[new Date().getMonth()]}`;$('#hTot').innerHTML=`${fmt(tf+tm)} <span>DA</span>`;
  $('#hSub').textContent=`${f.length} plein${f.length>1?'s':''} · ${m.length} intervention${m.length>1?'s':''}`;
  {const R=blR(today().slice(0,7)),p=blA(R.p);if(p.tot>0)$('#hSub').textContent+=` · ${blS(tf+tm,p.tot,true)} / ${R.sp}`}
  $('#hK').innerHTML=`<div><b>${fmt(tf)}</b><small>Carburant DA</small></div><div><b>${fmt(sum(f,lit))} L</b><small>Litres</small></div><div><b>${fmt(tm)}</b><small>Entretien DA</small></div>`;
  const att=aComp(),rows=ech().filter(r=>r.s.lvl>0&&!r.s.kmw),mx=Math.max(0,...rows.map(r=>r.s.lvl));
  let w='',cv='';const po=pans().filter(panOpen).filter(r=>isMine(r.mat)).sort((x,y)=>x.date.localeCompare(y.date)),rv=relevs(3),eqN=S.veh.filter(v=>isMine(v.mat)&&drvL(v).length).length,rv7=relevs(7).length;
  $('#hPaS').textContent=po.length?`${po.length} en cours`:'Aucune en cours';$('#hEqS').textContent=!eqN?'Chauffeurs et relèves':rv7?`${rv7} relève${rv7>1?'s':''} sous 7 jours`:`${eqN} véhicule${eqN>1?'s':''}`;
  cv+=po.slice(0,4).map(r=>cvC(r.mat,'En panne','r',`<bdi>${esc(r.op||'')}</bdi> · depuis ${panJ(r)?jT(panJ(r)):"aujourd'hui"}${r.prest?' · <bdi>'+esc(r.prest)+'</bdi>':''}`,'data-gopan="1"')).join('');
  cv+=rows.slice(0,6).map(r=>cvC(r.m,r.s.rest!=null?(r.s.rest>=0?'Vidange dans '+fmt(r.s.rest)+' km':'Dépassée de '+fmt(-r.s.rest)+' km'):esc(r.s.why),r.s.lvl>=3?'r':'w',`${esc(modF(r.v&&r.v.mod))}${r.s.fst?' · première vidange':polOn()?' · '+esc(polT(polF(r.m)).toLowerCase()):''}${siOf(r.m)?` · <bdi translate="no">${esc(siOf(r.m))}</bdi>`:''}`)).join('');
  /* toutes les autres alertes, en cartes aussi */
  if(rows.length>6)cv+=cvI(I6.dr,`+ ${rows.length-6} véhicule${rows.length-6>1?'s':''}`,'Vidange à prévoir','w','Voir toutes les échéances','data-goech="1"');
  {const E=ech(),u=E.filter(r=>r.s.unk),o=E.filter(r=>kOld(r.s));if(u.length)cv+=cvI(I6.dr,pl_(u.length,'véhicule'),'Dernière vidange inconnue','w','Sans elle, aucune alerte possible. Touchez pour compléter','data-gosv="unk"');if(o.length)cv+=cvI(I6.wr,pl_(o.length,'véhicule'),'Kilométrage à actualiser','w','Aucun relevé depuis plus de 30 jours','data-gosv="old"')}
  const da=docAlerts(),an=anom();
  cv+=an.slice(0,3).map(x=>cvC(x.m,esc(x.t),x.lvl>1?'r':'w',esc(x.d),'data-gocons="1"')).join('');
  {const g=new Map();for(const x of da){const k=dLab(x.d)+'|'+x.d.dexp;(g.get(k)||g.set(k,[]).get(k)).push(x)}const G=[...g.values()],dj=x=>x.n<0?`expiré depuis ${-x.n} j`:x.n===0?"expire aujourd'hui":pl_(x.n,'jour');
   cv+=G.slice(0,4).map(l=>{const x=l[0],t=`${esc(dLab(x.d))} : ${dj(x)}`,c=x.lvl>=3?'r':'w';return l.length>1?cvI(I6.dc,pl_(l.length,'véhicule'),t,c,`Date limite : ${fd(x.d.dexp)}`,'data-godoc="1"'):cvC(x.d.mat,t,c,`${esc(modOf(x.d.mat))} · ${fd(x.d.dexp)}`,'data-godoc="1"')}).join('');
   if(G.length>4)cv+=cvI(I6.dc,pl_(sum(G.slice(4),l=>l.length),'document'),'À renouveler','w','Voir tous les documents','data-godoc="1"')}
  cv+=rv.slice(0,3).map(x=>cvC(x.v.mat,x.r.left<=0?"Relève aujourd'hui":'Relève : '+pl_(x.r.left,'jour'),x.r.left<=0?'r':'w',`<bdi>${esc(x.v.drv[1-x.r.w].n)}</bdi> prend le service`,'data-goeq="1"')).join('');
  {const ka=S.maint.filter(kmA);if(ka.length)cv+=cvI(I6.wr,pl_(ka.length,'intervention'),'Kilométrage à compléter','w',esc(ka.slice(0,3).map(r=>r.mat).join(', ')),'data-goech="1"')}
  if(att.length)cv+=cvI(I6.fu,pl_(att.length,'plein'),'Montant à compléter','w',esc(att.slice(0,3).map(r=>r.mat).join(', ')),'data-goatt="1"');
  for(const x of aptAl().slice(0,4))cv+=cvC(x.m,x.A.lvl>1?"Consommation d'huile anormale":"Consommation d'huile à surveiller",x.A.lvl>1?'r':'w',esc(aptTx(x.A)));
  for(const x of stkAl().slice(0,3))cv+=cvI(I6.dr,esc(x.a.nom),x.q<=0?'Stock épuisé':'Stock bas : reste '+skQ(x),x.lvl>1?'r':'w',x.a.min?'Minimum '+fmt(x.a.min)+' '+esc(x.a.u):'Stock','data-gostk="1"');
  {const g=S.bkr??7,ag=S.bk?-daysTo(S.bk):null;if(g&&(!user||role==='admin')&&S.fuel.length+S.maint.length>0&&(ag==null||ag>=g))cv+=cvI('<path d="M12 4v11M8 11l4 4 4-4M5 19h14"/>','Sauvegarde','À faire','w',(ag==null?'Aucune sur ce téléphone':'Dernière il y a '+ag+' jours')+' · touchez pour l\'enregistrer','data-dobk="1"')}
  if(!w&&!cv)w=`<div class="wi ok"><i><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></i><span><b>Tout est à jour</b><small>Aucune échéance, document à renouveler, anomalie ni montant en attente</small></span></div>`;
  $('#hAt').hidden=!cv&&!w;$('#watch').innerHTML=(cv?`<div class="ca_">${cv}</div>`:'')+(w?`<div class="wl">${w}</div>`:'');
  const rec=[...S.fuel.map(r=>({r,k:r.date+' '+(r.heure||'')+' '+(r.ts||0),f:1})),...S.maint.map(r=>({r,k:r.date+' 99:99 '+(r.ts||0),f:0}))].sort((x,y)=>y.k.localeCompare(x.k)).slice(0,6);
  $('#recent').innerHTML=rec.length?`<div class="k_ l_">${rec.map(x=>x.f?hrF(x.r,1):hrM(x.r,1)).join('')}</div>`:'<div class="empty">Aucune activité. Commencez par un plein ou une intervention.</div>';
  const bad=(el,n)=>{el.hidden=!n;el.textContent=n};bad($('#bF'),att.length+an.length);const nka=S.maint.filter(kmA).length;bad($('#mPn'),po.length);bad($('#mSn'),stkAl().length);$('#mSkB').hidden=!!myMats;/* seulement ce qui presse : retards, documents expirés, pannes, stock, km manquants */bad($('#bM'),rows.filter(r=>r.s.lvl>=3).length+da.filter(x=>x.lvl>=3).length+nka+po.length+stkAl().length);bad($('#fN'),att.length);bad($('#fC'),an.length);bad($('#mN'),rows.length+nka);bad($('#mD'),da.length)}
document.addEventListener('click',e=>{const q=e.target.closest('[data-go]');if(q){const f=q.dataset.go==='fuel';if(!f)mSub='saisie';go(q.dataset.go);f?fShow('saisie'):mShow('saisie')}if(e.target.closest('[data-gobil]')){rM='bil';$$('#rMod button').forEach(b=>b.classList.toggle('on',b.dataset.m==='bil'));go('rep')}
  if(e.target.closest('[data-goech]')){go('maint');mShow('ech')}if(e.target.closest('[data-goatt]')){go('fuel');fShow('att')}
  if(e.target.closest('[data-gostk]')){go('maint');mShow('stk')}if(e.target.closest('[data-dobk]'))$('#bkS').click();
  if(e.target.closest('[data-godoc]')){go('maint');dF='cur';mShow('docs')}if(e.target.closest('[data-gocons]')){go('fuel');fShow('conso')}});

/* =============== RAPPORTS =============== */
let rM='fuel';
const rF={mods:new Set(),mats:new Set(),bon:'',ops:new Set(),st:'',who:''};
const whoN=id=>(S.nms||{})[id]||(user&&id===user.id?S.myNom||user.email:id?'Autre utilisateur':'Non envoyé'),whoOk=r=>!rF.who||r.by===rF.who||(!r.by&&user&&rF.who===user.id);
const BON={sb:'Sans n° de bon',sm:'Sans montant',ok:'Bon et montant saisis'},PST={o:'Pannes en cours',f:'Pannes réparées'};
const modL=m=>modOf(m)||'Sans modèle',rTr=()=>rM==='fuel'||rM==='maint'||rM==='pan';
const rGrp=()=>rTr()?$('#rGrp').value||($('#rDet').value==='s'?'veh':''):'',rSum=()=>rTr()&&$('#rDet').value==='s';
const rList=noOp=>{const a=$('#rFrom').value||'0000',b=$('#rTo').value||'9999',q=key($('#rMat').value),ok=m=>(!q||key(m).includes(q))&&(!rF.mods.size||rF.mods.has(modL(m)))&&(!rF.mats.size||rF.mats.has(key(m)));
  if(rM==='docs')return S.docs.filter(d=>ok(d.mat)&&whoOk(d)).sort((x,y)=>x.mat.localeCompare(y.mat)||DT.indexOf(x.type)-DT.indexOf(y.type)||(x.dexp||'').localeCompare(y.dexp||''));
  if(rM==='veh')return allMats().filter(ok).sort((x,y)=>x.localeCompare(y)).map(vStat);
  if(rM==='pan')return pans().filter(r=>r.date<=b&&(r.rem||'9999')>=a&&ok(r.mat)&&whoOk(r)&&(!rF.st||(rF.st==='o')===panOpen(r))).sort((x,y)=>ordM(x).localeCompare(ordM(y)));
  if(rM==='fuel')return S.fuel.filter(r=>r.date>=a&&r.date<=b&&ok(r.mat)&&whoOk(r)&&(!rF.bon||(rF.bon==='sb'?!r.bon:rF.bon==='sm'?r.mnt==null:!!r.bon&&r.mnt!=null))).sort((x,y)=>ordF(x).localeCompare(ordF(y)));
  return S.maint.filter(r=>!isPan(r)&&r.date>=a&&r.date<=b&&ok(r.mat)&&whoOk(r)&&(noOp||!rF.ops.size||rF.ops.has(r.type))).sort((x,y)=>ordM(x).localeCompare(ordM(y)))};
/* regroupement et totaux */
const GL={veh:'Véhicule',mod:'Modèle',day:'Jour',mo:'Mois',drv:'Chauffeur',who:'Utilisateur'};
function groups(l,g){const m=new Map();for(const r of l){const k=g==='veh'?nm(r.mat):g==='mod'?modL(r.mat):g==='day'?r.date:g==='mo'?r.date.slice(0,7):g==='who'?whoN(r.by):(drvOf(r)||'Non attribué');if(!m.has(k))m.set(k,[]);m.get(k).push(r)}
  return[...m].sort((a,b)=>a[0].localeCompare(b[0])).map(([k,x])=>({k,l:x,lab:g==='day'?fd(k):g==='mo'?MOIS[+k.slice(5)-1]+' '+k.slice(0,4):k}))}
function gConso(l){const ids=new Set(l.map(r=>r.id));let L=0,K=0,D=0;for(const m of new Set(l.map(r=>nm(r.mat))))for(const x of consoOf(m).iv)if(ids.has(x.b.id)){L+=x.L;K+=x.km;D+=x.L*(x.b.prix||S.set.prix[x.b.carb]||0)}return{K,c:K?L/K*100:null,d:K?D/K:null}}
const r1=x=>x==null?'':Math.round(x*10)/10;
function sumTab(l){const g=rGrp(),G=groups(l,g),vh=g==='veh',H=[GL[g],...(vh?['Modèle']:[])],F=vh?1:0;
  const row=(lab,x,k)=>{const h=[lab,...(vh?[k?modOf(k):'']:[])];
    if(rM==='fuel'){const c=gConso(x);return[...h,x.length,r1(sum(x,lit)),sum(x,r=>r.mnt),c.K||'',r1(c.c),c.d!=null?Math.round(c.d*100)/100:'']}
    if(rM==='maint')return[...h,x.length,x.filter(r=>isVid(r.type)).length,sum(x,r=>r.cout),dObj(x.map(r=>r.date).sort().pop())];
    return[...h,x.length,x.filter(panOpen).length,sum(x,panJ),sum(x,r=>r.cout)]};
  const head=[...H,...(rM==='fuel'?['Pleins','Litres','Montant (DZD)','Km mesurés','L/100 km','DZD / km']:rM==='maint'?['Interventions','Vidanges','Coût (DZD)','Dernière intervention']:['Pannes','En cours',"Jours d'arrêt",'Coût (DZD)'])];
  return{head,F,G,rows:G.map(x=>row(x.lab,x.l,vh?x.k:null)),tot:row('TOTAL',l,null)}}
const cT=(x,h)=>x===''||x==null?'—':x instanceof Date?fd(iso(x)):typeof x==='number'?fmt(x,/Litres|L\/100|DZD \/ km/.test(h)?1:0):x;
function rFT(){const o=[];if(rF.mods.size)o.push([[...rF.mods].join(', '),'mods']);if(rF.mats.size)o.push([rF.mats.size>3?rF.mats.size+' véhicules':[...rF.mats].map(k=>(findVeh(k)||{mat:k}).mat).join(', '),'mats']);
  if(rM==='fuel'&&rF.bon)o.push([BON[rF.bon],'bon']);if(rM==='maint'&&rF.ops.size)o.push([[...rF.ops].join(', '),'ops']);if(rM==='pan'&&rF.st)o.push([PST[rF.st],'st']);if(rM!=='veh'&&rF.who)o.push(['saisi par '+whoN(rF.who),'who']);return o}
const rFs=()=>[...rFT().map(x=>x[0]),$('#rMat').value.trim()?'matricule « '+nm($('#rMat').value)+' »':'',rGrp()&&!rSum()?'par '+GL[rGrp()].toLowerCase():''].filter(Boolean).join(' · ');
async function rfDialog(){const ms=allMats().sort((a,b)=>a.localeCompare(b)),mods=[...new Set(ms.map(modL))].sort(),ck=(id,k,l,sm,on,ex)=>`<label${ex||''}><input type="checkbox" data-${id}="${esc(k)}"${on?' checked':''}><span><b>${esc(l)}</b> <small style="color:var(--mut)">${esc(sm)}</small></span></label>`;
  const L=rM==='maint'?rList(true):[],ty=[...new Set([...typL(),...S.maint.map(r=>r.type)])].filter(t=>t!=='Panne'),sel=(id,o,v,all)=>`<select id="${id}"><option value="">${all}</option>${Object.entries(o).map(([k,l])=>`<option value="${k}"${k===v?' selected':''}>${l}</option>`).join('')}</select>`;
  const whs=[...$('#rWho').options];const p=ask('Filtres','Rien de coché = tout est inclus.',[['Appliquer','ok','primary'],['Effacer les filtres','clr'],['Annuler','no']],
   `<div class="fld"><label for="rfM">Matricule</label><input id="rfM" inputmode="numeric" autocomplete="off" spellcheck="false" placeholder="Tous les véhicules" value="${esc($('#rMat').value)}"></div>${rM!=='veh'&&whs.length>2?`<div class="fld"><label for="rfW">Saisi par</label><select id="rfW">${whs.map(o=>`<option value="${esc(o.value)}"${o.value===rF.who?' selected':''}>${esc(o.textContent)}</option>`).join('')}</select></div>`:''}${rM==='fuel'?`<div class="fld"><label for="rfBon">Bons de carburant</label>${sel('rfBon',BON,rF.bon,'Tous les pleins')}</div>`:''}${rM==='pan'?`<div class="fld"><label for="rfSt">État</label>${sel('rfSt',PST,rF.st,'Toutes les pannes')}</div>`:''}
    ${rM==='maint'?`<div class="rfh">Type d'intervention</div><div class="ckl" id="rfOps" style="max-height:none">${ty.map(t=>ck('op',t,t,'('+L.filter(r=>r.type===t).length+')',rF.ops.has(t))).join('')}</div>`:''}
    <div class="rfh">Modèle</div><div class="ckl" id="rfMods">${mods.map(m=>ck('mod',m,m,ms.filter(x=>modL(x)===m).length+' véh.',rF.mods.has(m))).join('')}</div>
    <div class="rfh">Véhicules</div><div class="fld" style="margin-bottom:8px"><input id="rfQ" type="search" autocapitalize="characters" spellcheck="false" placeholder="Rechercher un matricule" aria-label="Rechercher un matricule"></div>
    <div class="ckl" id="rfMats">${ms.map(m=>ck('mt',key(m),m,modOf(m),rF.mats.has(key(m)),` data-mo="${esc(modL(m))}"`)).join('')}</div><div style="height:14px"></div>`);
  const up=()=>{const mo=new Set($$('#rfMods input').filter(i=>i.checked).map(i=>i.dataset.mod)),q=key($('#rfQ').value);$$('#rfMats label').forEach(l=>{const i=l.querySelector('input');l.hidden=!(i.checked||((!mo.size||mo.has(l.dataset.mo))&&(!q||i.dataset.mt.includes(q))))})};
  $('#rfMods').onchange=()=>{const mo=new Set($$('#rfMods input').filter(i=>i.checked).map(i=>i.dataset.mod));if(mo.size)$$('#rfMats label').forEach(l=>{if(!mo.has(l.dataset.mo))l.querySelector('input').checked=false});up()};$('#rfQ').oninput=up;up();
  const a=await p;if(a.v==='no')return;if(a.v==='clr'){$('#rMat').value='';rF.mods.clear();rF.mats.clear();rF.ops.clear();rF.bon=rF.st=rF.who='';renderRep();return}
  const g=k=>new Set($$('#mdX input[data-'+k+']').filter(i=>i.checked).map(i=>i.dataset[k]));if(a.rfM!=null)$('#rMat').value=a.rfM.trim();if(a.rfW!=null)rF.who=a.rfW;rF.mods=g('mod');rF.mats=g('mt');if(rM==='maint')rF.ops=g('op');if(rM==='fuel')rF.bon=a.rfBon;if(rM==='pan')rF.st=a.rfSt;renderRep()}
$('#rFb').onclick=rfDialog;$('#rWho').addEventListener('change',e=>{rF.who=e.target.value;renderRep()});$('#rFl').onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=b.dataset.k;typeof rF[k]==='string'?rF[k]='':rF[k].clear();renderRep()};
for(const id of['#rGrp','#rDet','#rPh'])$(id).addEventListener('change',()=>renderRep());
/* ---------- bilan : comparaison de deux mois ---------- */
const blY=k=>{const[y,m]=k.split('-').map(Number);return new Date(y,m-2,1)},blK=d=>d.getFullYear()+'-'+pad(d.getMonth()+1);
function blR(k){const cur=k===today().slice(0,7),p=blK(blY(k)),L=x=>new Date(+x.slice(0,4),+x.slice(5,7),0).getDate(),dd=cur?+today().slice(8,10):L(k),de=cur?Math.min(dd,L(p)):L(p),n=x=>MOIS[+x.slice(5)-1]+' '+x.slice(0,4);
  return{cur,c:[k+'-01',k+'-'+pad(dd)],p:[p+'-01',p+'-'+pad(de)],nc:cur?`1 au ${dd} ${n(k)}`:n(k),np:cur?`1 au ${de} ${n(p)}`:n(p),sc:MC[+k.slice(5)-1],sp:MC[+p.slice(5)-1]}}
function blA([a,b]){const f=S.fuel.filter(r=>r.date>=a&&r.date<=b),m=S.maint.filter(r=>r.date>=a&&r.date<=b),c=gConso(f),pa=m.filter(isPan),V=new Map(),add=(r,x)=>{const k=nm(r.mat);V.set(k,(V.get(k)||0)+(x||0))};for(const r of f)add(r,r.mnt);for(const r of m)add(r,r.cout);
  const tf=sum(f,r=>r.mnt),tm=sum(m.filter(r=>!isPan(r)),r=>r.cout),tp=sum(pa,r=>r.cout);return{n:f.length+m.length,tot:tf+tm+tp,tf,tm,tp,np:f.length,L:sum(f,lit),K:c.K,c:c.c,nv:m.filter(r=>isVid(r.type)).length,pan:pa.length,V}}
const blD=(c,p)=>p?Math.round((c/p-1)*100):null,blS=(c,p,has)=>{const d=has?blD(c,p):null;return d==null?'—':d>=1000?'×'+Math.round(c/p):d===0?'=':(d>0?'+':'−')+Math.abs(d)+' %'};
function blData(){const k=$('#blM').value||today().slice(0,7),R=blR(k),c=blA(R.c),p=blA(R.p),h=p.n>0,u=x=>x==null?'—':fmt(x,1);
  const rows=[['Dépenses totales (DA)',fmt(c.tot),h?fmt(p.tot):'—',c.tot,p.tot,1],['Carburant (DA)',fmt(c.tf),h?fmt(p.tf):'—',c.tf,p.tf,1],['Entretien (DA)',fmt(c.tm),h?fmt(p.tm):'—',c.tm,p.tm,1],['Pannes (DA)',fmt(c.tp),h?fmt(p.tp):'—',c.tp,p.tp,1],['Litres',fmt(c.L),h?fmt(p.L):'—',c.L,p.L,0],['Pleins',fmt(c.np),h?fmt(p.np):'—',c.np,p.np,0],['Km mesurés',fmt(c.K),h?fmt(p.K):'—',c.K,p.K,0],['Conso (L/100 km)',u(c.c),h?u(p.c):'—',c.c||0,p.c||0,c.c&&p.c?1:0],['Vidanges',fmt(c.nv),h?fmt(p.nv):'—',c.nv,p.nv,0]];
  const top=[...c.V].filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([m,x])=>({m,x,y:p.V.get(m)||0,mod:modOf(m)}));return{k,R,c,p,h,rows,top}}
function blRender(){const s=$('#blM'),v=s.value,d=new Date(),o=[];for(let i=0;i<12;i++)o.push(blK(new Date(d.getFullYear(),d.getMonth()-i,1)));s.innerHTML=o.map(k=>`<option value="${k}">${MOIS[+k.slice(5)-1]} ${k.slice(0,4)}${k===today().slice(0,7)?' (en cours)':''}</option>`).join('');s.value=o.includes(v)?v:o[0];
  const B=blData(),cl=(r)=>!B.h||!r[4]||!r[5]?'':r[3]>r[4]?' class="up"':r[3]<r[4]?' class="dn"':'';
  $('#blB').innerHTML=`<p class="sub" style="margin-bottom:8px">${esc(B.R.nc)} comparé à ${esc(B.R.np)}${B.R.cur?' (mêmes jours)':''}.</p>${B.h?'':`<p class="note" style="margin:0 0 10px;color:var(--warn)">Aucune donnée enregistrée en ${esc(B.R.np.replace(/^1 au \d+ /,''))}.${B.R.cur?' La comparaison sera complète le mois prochain.':''}</p>`}
   <table class="cmp"><thead><tr><th></th><th>${esc(B.R.sc)}</th><th>${esc(B.R.sp)}</th><th>Écart</th></tr></thead><tbody>${B.rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td class="old">${r[2]}</td><td${cl(r)}>${blS(r[3],r[4],B.h)}</td></tr>`).join('')}</tbody></table>
   <div class="rfh">Les 5 véhicules les plus coûteux</div>${B.top.length?B.top.map((x,i)=>`<div class="rk" data-vh="${esc(x.m)}" style="cursor:pointer"><b>${i+1}</b><span><strong>${pM(x.m)}</strong><small>${esc(x.mod||'')} · ${B.c.tot?Math.round(x.x/B.c.tot*100):0} % des dépenses</small></span><span class="r">${fmt(x.x)} DA<small style="color:var(--mut)">${B.h?blS(x.x,x.y,x.y>0):''}</small></span></div>`).join(''):'<p class="sub">Aucune dépense ce mois.</p>'}<div style="height:12px"></div>`}
$('#blM').onchange=blRender;
function blExp(k){const B=blData(),t=[`${S.set.soc} — Bilan ${MOIS[+B.k.slice(5)-1]} ${B.k.slice(0,4)}`,`${B.R.nc} comparé à ${B.R.np} · édité le ${fd(today())}`];
  if(k==='x'){if(!window.XLSX)throw new Error('Module Excel non chargé');const wb=XLSX.utils.book_new(),nz=x=>Math.round(x*10)/10;XLSX.utils.book_append_sheet(wb,sheet(t,['Indicateur',B.R.nc,B.R.np,'Écart (%)'],B.rows.map(r=>[r[0],nz(r[3]),B.h?nz(r[4]):'',B.h?blD(r[3],r[4])??'':'']),null,[26,24,24,12],[[1,'#,##0.##'],[2,'#,##0.##']],'D'),'Bilan');
    XLSX.utils.book_append_sheet(wb,sheet(t,['Matricule','Modèle',B.R.nc+' (DA)',B.R.np+' (DA)'],[...B.c.V].filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(([m,x])=>[m,modOf(m),x,B.p.V.get(m)||'']),null,[18,22,26,26],[[2,'#,##0'],[3,'#,##0']],'D'),'Par véhicule');
    return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
  if(!window.jspdf)throw new Error('Module PDF non chargé');const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),W=210,H=297;doc.setFillColor(11,37,69);doc.rect(0,0,W,28,'F');doc.setFillColor(27,98,196);doc.rect(0,28,W,1.4,'F');
  try{const ip=doc.getImageProperties(LOGO);doc.addImage(LOGO,'PNG',12,5,18*ip.width/ip.height,18)}catch(e){}doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(S.set.soc||'',36,13);doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.text(`Bilan : ${B.R.nc} comparé à ${B.R.np}`,36,20);doc.setFontSize(8.5);doc.text('Édité le '+fd(today()),W-12,13,{align:'right'});
  const b={margin:{left:12,right:12},styles:{font:'helvetica',fontSize:10,cellPadding:3,textColor:[31,41,55],lineColor:[226,231,239],lineWidth:{bottom:.2}},headStyles:{fillColor:[11,37,69],textColor:255,fontStyle:'bold',fontSize:9.5},alternateRowStyles:{fillColor:[247,249,252]}},ra={halign:'right'},pl=x=>String(x).replace('−','-');
  aT(doc,{...b,startY:38,head:[['',B.R.nc,B.R.np,'Écart']],body:B.rows.map(r=>[r[0],r[1],r[2],pl(blS(r[3],r[4],B.h))]),columnStyles:{0:{fontStyle:'bold'},1:ra,2:ra,3:ra}});
  let y=doc.lastAutoTable.finalY+12;doc.setTextColor(11,37,69);doc.setFont('helvetica','bold');doc.setFontSize(12);doc.text('Les 5 véhicules les plus coûteux',12,y);aT(doc,{...b,startY:y+4,head:[['Matricule','Modèle','Dépenses (DA)','Mois précédent (DA)','Part']],body:B.top.map(x=>[x.m,x.mod||'—',fmt(x.x),x.y?fmt(x.y):'—',(B.c.tot?Math.round(x.x/B.c.tot*100):0)+' %']),columnStyles:{0:{fontStyle:'bold'},2:ra,3:ra,4:ra}});
  doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(140,150,165);doc.text((S.set.soc||'')+' · '+FLT+' · '+LIEU,12,H-7);return doc.output('blob')}
function rSetP(p){const[a,b]=range(p);$('#rFrom').value=p==='all'?'':a;$('#rTo').value=p==='all'?'':b;$$('#rPer button').forEach(x=>x.classList.toggle('on',x.dataset.p===p));renderRep()}
function kD(l){const cs=new Set(docCur().values()),n=l.filter(d=>cs.has(d)&&dLvl(d)>0).length;return`<div class="kpi g"><small>Documents</small><b>${l.length}</b></div><div class="kpi"><small>À renouveler</small><b>${n}</b></div><div class="kpi"><small>Coût total</small><b>${fmt(sum(l,d=>d.cout))} DA</b></div>`}
function kV(l){const k=fleetK(l),ms=new Set(l.map(s=>key(s.m))),n=anom().filter(a=>ms.has(key(a.m))).length;return`<div class="kpi g"><small>Conso moyenne</small><b>${k.avg!=null?fmt(k.avg,1)+' L/100':'—'}</b></div><div class="kpi"><small>Véhicules</small><b>${l.length}</b></div><div class="kpi"><small>Anomalies 60 j</small><b>${n}</b></div>`}
function renderRep(){const bi=rM==='bil';$('#blW').hidden=!bi;for(const i of['#rMatW','#rFb','#rK'])$(i).hidden=bi;{const b=$('#rMod .on');if(b)$('#rMod').scrollLeft=b.offsetLeft-$('#rMod').offsetLeft-60}
  if(bi){$('#rCard').className='card fuel';for(const i of['#rDt','#rInfo','#rGW','#rPhW','#rWhW','#rFl','#rPv'])$(i).hidden=true;blRender();rBk();rNew();return}
  const l=rList(),dv=rM==='docs'||rM==='veh';$('#rCard').className='card '+(rM==='fuel'||rM==='veh'?'fuel':'maint');$('#rK').innerHTML=rM==='fuel'?kF(l):rM==='maint'?kM(l):rM==='pan'?kP(l):rM==='docs'?kD(l):kV(l);
  {const ft=rFT().filter(x=>x[1]!=='who');
   {const src=rM==='fuel'?S.fuel:rM==='docs'?S.docs:rM==='pan'?pans():S.maint,ids=[...new Set([...src.map(r=>r.by).filter(Boolean),...(user?[user.id]:[]),...Object.keys(S.nms||{})])];if(rF.who&&!ids.includes(rF.who))rF.who='';
    $('#rWhW').hidden=rM==='veh'||ids.length<2;$('#rWho').innerHTML='<option value="">Tout le monde</option>'+ids.sort((a,b)=>(user&&b===user.id)-(user&&a===user.id)).map(i=>`<option value="${esc(i)}"${i===rF.who?' selected':''}>${user&&i===user.id?'Moi · ':''}${esc(whoN(i))}</option>`).join('')}
   $('#rFn').textContent=ft.length?`Filtres (${ft.length})`:'Filtres : '+(rM==='maint'?'type, modèle, véhicules':rM==='fuel'?'bons, modèle, véhicules':rM==='pan'?'état, modèle, véhicules':rM==='docs'?'modèle, véhicules':'modèle, véhicules');$('#rFl').hidden=!ft.length;$('#rFl').innerHTML=ft.map(([t,k])=>`<button type="button" data-k="${k}" aria-label="Retirer ce filtre">${esc(t)} ×</button>`).join('')}
  $('#rGW').hidden=dv;$('#rPhW').hidden=rM!=='docs';if(rM==='docs'){const n=sum(l,d=>(d.ph||[]).length);hint('#rPhH',$('#rPh').value==='1'?(n?`${n} photo${n>1?'s':''} ajoutée${n>1?'s':''} après le tableau. Le fichier Excel ne contient pas les photos.`:'Aucune photo enregistrée pour ces documents.'):'',n?'':'warn')}
  {const g=rGrp(),pv=$('#rPv');pv.hidden=!g||!l.length;if(!pv.hidden){const T=sumTab(l),i=T.head.findIndex(h=>/Montant|Coût/.test(h));pv.innerHTML=T.rows.slice(0,40).map(r=>`<div><b><bdi>${esc(r[0])}</bdi></b><strong>${fmt(r[i])} DA</strong><small>${T.head.map((h,j)=>j&&j!==i&&r[j]!==''&&!(T.F&&j===1)?esc(h)+' : '+cT(r[j],h):T.F&&j===1&&r[1]?esc(r[1]):'').filter(Boolean).join(' · ')}</small></div>`).join('')+(T.rows.length>40?`<div><small>+ ${T.rows.length-40} autres dans le fichier</small></div>`:'')}}
  $('#rDt').hidden=dv;$('#rInfo').hidden=!dv&&rM!=='pan';$('#rInfo').textContent=rM==='docs'?'Tous les documents (en cours et remplacés). Le fichier Excel s\'importe dans la feuille Documents.':rM==='veh'?'Fiches véhicules et consommation des 60 derniers jours. Le fichier Excel s\'importe dans la feuille Parc (nouveaux véhicules, cases vides complétées), les chauffeurs dans la feuille Conducteurs.':rM==='pan'?'Pannes ayant immobilisé un véhicule pendant la période, même commencées avant.':'';
  rBk();rNew()}
function rBk(){$('#bkR').value=String(S.bkr??7);
  $('#bkI').textContent=(S.bk?`Dernière sauvegarde : ${fd(S.bk)}. `:'Aucune sauvegarde pour l\'instant. ')+'Le fichier permet de retrouver toutes vos données sur un autre téléphone.'}
segBind('#rMod',d=>{rM=d.m;renderRep()});$('#rPer').onclick=e=>{const b=e.target.closest('button');b&&rSetP(b.dataset.p)};
for(const id of['#rFrom','#rTo','#rMat'])$(id).addEventListener('input',()=>{$$('#rPer button').forEach(x=>x.classList.remove('on'));renderRep()});
const perTxt=()=>{if(rM==='docs'||rM==='veh')return'situation au '+fd(today());const a=$('#rFrom').value,b=$('#rTo').value;return a||b?`du ${a?fd(a):'début'} au ${b?fd(b):fd(today())}`:'toutes les dates'};
const fname=ext=>rSum()?`resume_${rM==='fuel'?'carburant':rM==='maint'?'maintenance':'pannes'}_${today().replace(/-/g,'')}.${ext}`:rM==='docs'||rM==='veh'?`${rM==='docs'?'documents':'vehicules'}_${today().replace(/-/g,'')}.${ext}`:`${rM==='fuel'?'carburant':rM==='pan'?'pannes':'maintenance'}_${($('#rFrom').value||'debut').replace(/-/g,'')}_${($('#rTo').value||today()).replace(/-/g,'')}.${ext}`;
const dObj=s=>s?new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8,10)):'';
const hNum=h=>{const m=/^(\d{1,2}):(\d{2})/.exec(h||'');return m?(+m[1]*60+ +m[2])/1440:''};
const ON=b=>b?'Oui':'Non';
function sheet(title,h,rows,tot,widths,fm,lastCol){
  const ws=XLSX.utils.aoa_to_sheet([[title[0]],[title[1]],[],h,...rows,...(tot?[tot]:[])],{cellDates:true,dateNF:'dd/mm/yyyy'});
  ws['!cols']=widths.map(w=>({wch:w}));ws['!merges']=[{s:{r:0,c:0},e:{r:0,c:h.length-1}},{s:{r:1,c:0},e:{r:1,c:h.length-1}}];
  for(let i=0;i<=rows.length;i++)for(const[c,z]of fm){const a=XLSX.utils.encode_cell({r:i+4,c});if(ws[a]&&ws[a].v!=='')ws[a].z=z}
  ws['!autofilter']={ref:`A4:${lastCol}${rows.length+4}`};return ws}
function plain(h,rows,widths,fm){const ws=XLSX.utils.aoa_to_sheet([h,...rows],{cellDates:true,dateNF:'dd/mm/yyyy'});ws['!cols']=widths.map(w=>({wch:w}));
  for(let i=1;i<=rows.length;i++)for(const[c,z]of fm){const a=XLSX.utils.encode_cell({r:i,c});if(ws[a]&&ws[a].v!=='')ws[a].z=z}return ws}
function makeXlsx(l){if(!window.XLSX)throw new Error('Module Excel non chargé');const wb=XLSX.utils.book_new();
  const fs=rFs(),t2=`Période : ${perTxt()} · ${l.length} ligne(s)${fs?' · '+fs:''} · édité le ${fd(today())}`,TT=rM==='fuel'?'carburant':rM==='maint'?'maintenance':'pannes';
  const GR=(f,sub)=>{const g=rGrp();return g?groups(l,g).flatMap(x=>[...x.l.map(f),sub('Sous-total · '+x.lab,x.l)]):l.map(f)};
  const addSum=()=>{const T=sumTab(l),F=T.F,n=T.head.length;XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Résumé ${TT} par ${GL[rGrp()].toLowerCase()}`,t2],T.head,T.rows,T.tot,T.head.map((h,i)=>i===0?24:i===1&&F?22:15),
    rM==='fuel'?[[2+F,'#,##0.0'],[3+F,'#,##0'],[4+F,'#,##0'],[5+F,'0.0'],[6+F,'0.00']]:rM==='maint'?[[3+F,'#,##0'],[4+F,'dd/mm/yyyy']]:[[4+F,'#,##0']],XLSX.utils.encode_col(n-1)),'Résumé')};
  if(rGrp())addSum();if(rSum())return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array',cellDates:true})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  if(rM==='pan'){
    XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Pannes et immobilisations`,t2],['Matricule','Modèle','Date de la panne','Remise en service',"Jours d'arrêt",'État','Nature','Garage','Kilométrage','Coût (DZD)','Chauffeur','Description'],
      GR(r=>[r.mat,modOf(r.mat),dObj(r.date),dObj(r.rem),panJ(r),panOpen(r)?'En cours':'Réparée',r.op||'',r.prest||'',r.km??'',r.cout??'',drvOf(r),r.desc||''],(t,x)=>[t,'','','',sum(x,panJ),'','','','',sum(x,r=>r.cout),'','']),['TOTAL','','','',sum(l,panJ),'','','','',sum(l,r=>r.cout),'',''],[24,20,14,14,11,11,26,18,12,12,20,28],[[2,'dd/mm/yyyy'],[3,'dd/mm/yyyy'],[8,'#,##0'],[9,'#,##0']],'L'),'Pannes');
    XLSX.utils.book_append_sheet(wb,plain(['Matricule','Date de la panne','Kilométrage','Nature / cause','Garage / réparateur','Remise en service (vide = en cours)','Coût réparation DZD','Description'],l.map(r=>[r.mat,dObj(r.date),r.km??'',r.op||'',r.prest||'',dObj(r.rem),r.cout??'',r.desc||'']),[18,13,12,26,20,16,14,28],[[1,'dd/mm/yyyy'],[5,'dd/mm/yyyy']]),'Import Fleet Control');
  }else if(rM==='fuel'){
    const rows=GR(r=>[r.mat,r.km,r.mnt??'En attente',dObj(r.date),hNum(r.heure),r.bon||'',r.fac||'',r.type||'',lit(r)==null?'':Math.round(lit(r)*100)/100,r.carb||'',r.prix??'',r.sta||'',r.obs||'',drvOf(r)],(t,x)=>[t,'',sum(x,r=>r.mnt),'','','','','',Math.round(sum(x,lit)*100)/100,'','','','','']);
    XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Relevé des pleins de carburant`,t2],['Matricule','Kilométrage','Montant (DZD)','Date','Heure','N° de bon','N° facture','Plein / Partiel','Litres','Carburant','Prix/L','Station','Observation','Chauffeur'],rows,
      ['TOTAL','',sum(l,r=>r.mnt),'','','','','',Math.round(sum(l,lit)*100)/100,'','','','',''],[24,13,15,12,8,12,12,14,10,11,9,18,24,20],[[1,'#,##0'],[2,'#,##0'],[3,'dd/mm/yyyy'],[4,'hh:mm'],[8,'0.00']],'N'),'Pleins');
    XLSX.utils.book_append_sheet(wb,plain(['Date','Heure','Matricule','Conducteur','Kilométrage','Litres (facultatif)','Prix/L (facultatif)','Montant DZD','N° de bon','Station','Plein / Partiel','Observations'],
      l.map(r=>[dObj(r.date),hNum(r.heure),r.mat,drvOf(r),r.km,r.lit??'',r.lit!=null?(r.prix??''):'',r.mnt??'',r.bon||'',r.sta||'',r.type||'',[r.obs,r.fac?'Facture n° '+r.fac:''].filter(Boolean).join(' · ')]),[12,8,18,16,13,12,12,13,12,18,13,24],[[0,'dd/mm/yyyy'],[1,'hh:mm']]),'Import Fleet Control');
  }else if(rM==='docs'){const cs=new Set(docCur().values());
    XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Documents des véhicules`,`Situation au ${fd(today())} · ${l.length} document(s)`],['Matricule','Document','N° / référence','Organisme','Émission','Expiration','Jours restants','État','Coût (DZD)','Observations'],
      l.map(d=>[d.mat,dLab(d),d.ref||'',d.org||'',dObj(d.dem),dObj(d.dexp),cs.has(d)?(daysTo(d.dexp)??''):'',cs.has(d)?DST[dLvl(d)]:'Remplacé',d.cout??'',d.obs||'']),
      ['TOTAL','','','','','','','',sum(l,d=>d.cout),''],[18,22,16,20,12,12,10,16,12,28],[[4,'dd/mm/yyyy'],[5,'dd/mm/yyyy'],[8,'#,##0']],'J'),'Documents');
    XLSX.utils.book_append_sheet(wb,plain(['Matricule','Type de document','Libellé (si « Autre »)','N° / référence','Organisme / assureur',"Date d'émission","Date d'expiration",'Coût DZD','Observations'],
      l.map(d=>{const t=DT.includes(d.type)?d.type:'Autre';return[d.mat,t,t==='Autre'?(d.type==='Autre'?d.lib||'':d.type):'',d.ref||'',d.org||'',dObj(d.dem),dObj(d.dexp),d.cout??'',d.obs||'']}),[18,20,22,16,22,13,13,12,28],[[5,'dd/mm/yyyy'],[6,'dd/mm/yyyy']]),'Import Fleet Control');
  }else if(rM==='veh'){const XC={Gasoil:'Diesel',Diesel:'Diesel',Essence:'Essence','GPL-c':'GPL',GPL:'GPL'},an=anom(),r1=x=>x==null?'':Math.round(x*10)/10;
    XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Suivi de consommation`,`Situation au ${fd(today())} · ${l.length} véhicule(s) · 60 derniers jours`],['Matricule','Marque et modèle','Chauffeur','Carburant','Réservoir (L)','Réf. (L/100)','Référence','Conso sur 1 500 km (L/100)','Écart (%)','Moyenne (L/100)','Km 60 j','Carburant 60 j (DZD)','DZD / km','Anomalies'],
      l.map(s=>[s.m,modF(s.v&&s.v.mod),s.v&&s.v.cond||'',carbOf(s.m),s.v&&s.v.cap||'',r1(s.ref),s.refT,s.last?r1(s.last.c):'',s.ecart!=null?Math.round(s.ecart):'',r1(s.avg),s.km60||'',s.dz||'',s.cpk!=null?Math.round(s.cpk*100)/100:'',an.filter(a=>key(a.m)===key(s.m)).length||'']),
      null,[18,22,18,11,12,11,13,13,10,14,11,16,10,10],[[10,'#,##0'],[11,'#,##0']],'N'),'Consommation');
    {const dr=drvRank();if(dr.length)XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Classement des chauffeurs`,`60 derniers jours · situation au ${fd(today())}`],['Rang','Chauffeur','Véhicules','Km 60 j','Conso (L/100)','Écart / référence (%)','Carburant 60 j (DZD)','DZD / km','Anomalies'],dr.map((o,i)=>[i+1,o.n,o.v.join(', '),o.km||'',o.avg!=null?Math.round(o.avg*10)/10:'',o.ec!=null?Math.round(o.ec):'',o.dz||'',o.cpk!=null?Math.round(o.cpk*100)/100:'',o.an||'']),null,[6,22,30,10,12,14,16,10,10],[[3,'#,##0'],[6,'#,##0']],'I'),'Chauffeurs')}
    XLSX.utils.book_append_sheet(wb,plain(['Matricule','Marque et modèle','Type de véhicule','Année','Carburant','Conso constructeur (L/100 km)','Capacité réservoir (L)','Kilométrage initial','Mise en service','Conducteur affecté','Statut','Politique de maintenance','Intervalle vidange (km)','Décalage de rang','Seuil alerte conso (%)','Observations'],
      l.map(s=>{const v=s.v||{},ks=[...S.fuel,...S.maint].filter(r=>key(r.mat)===key(s.m)&&r.km!=null&&!isNaN(r.km)).map(r=>+r.km);if(v.km!=null)ks.push(+v.km);
        return[s.m,modF(v.mod),'','',XC[carbOf(s.m)]||'Autre',v.cons??'',v.cap??'',ks.length?Math.min(...ks):'','',v.cond||'','En service','',v.int??'','',v.seuil??'',`Importé depuis Fleet Control Mobile le ${fd(today())}`]}),
      [18,22,14,8,11,14,12,14,12,18,12,20,14,10,12,40],[]),'Import Fleet Control');
    XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Huile et intervalle de vidange`,`Situation au ${fd(today())}`],['Matricule','Marque et modèle','Huile','Source huile','Quantité (L)','Intervalle (km)','Prochaine vidange (km)'],l.map(x=>{const R=vRef(x.m),st=state(x.m);return[x.m,modOf(x.m),R.huile.x||(R.huile.s==='?'?R.mr.huile.map(h=>h[0]).join(' ou '):''),RS[R.huile.s],R.qte.x??'',R.int.x??'',st.next??'']}),null,[18,22,16,26,12,14,18],[[5,'#,##0'],[6,'#,##0']],'G'),'Vidange');
    {const d=l.flatMap(x=>drvL(x.v).map(y=>{const r=rotAt(x.v,today()),two=drvL(x.v).length>1;return{y,x,r,two}}));if(d.length)XLSX.utils.book_append_sheet(wb,plain(['Nom et prénom','Matricule / ID interne','Téléphone','N° permis','Catégorie','Expiration du permis','Statut','Observations'],d.map(({y,x,two})=>[y.n,'',telN(y.t),'','','','Actif',`${two?'Rotation 28j/28j · ':''}${x.m} (${modOf(x.m)})${two?' · équipe '+'AB'[y.i]:''}`]),[26,18,14,12,10,14,10,50],[]),'Import Conducteurs')}
  }else{
    const rows=GR(r=>[r.mat,dObj(r.date),mLabT(r),r.km??(kmA(r)?'En attente':''),nextKm(r)??'',r.int??'',r.huile||'',r.qte??'',filtTxt(r),r.cout??'',r.prest||'',r.ref||'',dObj(r.pdate),r.desc||''],(t,x)=>[t,'','','','','','','','',sum(x,r=>r.cout),'','','','']);
    XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Rapport de maintenance`,t2],['Matricule','Date','Type','Kilométrage','Prochain km','Intervalle (km)','Huile','Qté huile (L)','Filtres remplacés','Coût (DZD)','Prestataire','N° facture','Prochaine échéance','Description'],rows,
      ['TOTAL','','','','','','','','',sum(l,r=>r.cout),'','','',''],[24,12,16,12,12,12,10,11,34,13,18,12,14,30],[[1,'dd/mm/yyyy'],[3,'#,##0'],[4,'#,##0'],[5,'#,##0'],[7,'0.0'],[9,'#,##0'],[12,'dd/mm/yyyy']],'N'),'Interventions');
    XLSX.utils.book_append_sheet(wb,plain(['Date','Matricule','Type','Kilométrage','Intervalle (km)','Prochain km (facultatif)','Prochaine échéance (date)','Huile (type)','Qté huile (L)','Filtre à huile remplacé','Filtre à carburant remplacé','Filtre à air remplacé','Autres filtres remplacés','Coût DZD','Prestataire','N° facture / réf.','Description'],
      l.map(r=>[dObj(r.date),r.mat,r.type,r.km??'',r.int??'',r.pkm??'',dObj(r.pdate),r.huile||'',r.qte??'',ON(r.fh),ON(r.fc),ON(r.fa),ON(r.fx),r.cout??'',r.prest||'',r.ref||'',[r.op,r.desc].filter(Boolean).join(' — ')]),[12,18,16,12,12,12,14,11,10,10,10,10,10,12,18,14,30],[[0,'dd/mm/yyyy'],[6,'dd/mm/yyyy']]),'Import Fleet Control');
  }
  return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array',cellDates:true})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
/* texte arabe dans les PDF : dessiné par le navigateur puis inséré en image */
const AR=/[\u0590-\u08ff\ufb1d-\ufefc]/;
function arI(t,pt,col,bold){const k=5,c=document.createElement('canvas'),x=c.getContext('2d'),f=`${bold?700:500} ${pt*k}px Arial,"Noto Sans Arabic",system-ui,sans-serif`;x.font=f;const w=Math.ceil(x.measureText(t).width)+4*k,h=Math.ceil(pt*k*1.6);c.width=w;c.height=h;
  x.font=f;x.fillStyle=col;x.textBaseline='middle';x.direction=/^[^A-Za-z\u0590-\u08ff]*[\u0590-\u08ff]/.test(t)?'rtl':'ltr';x.textAlign='left';x.fillText(t,2*k,h/2);return{u:c.toDataURL('image/png'),w:w/k*.3528,h:h/k*.3528}}
const colH=c=>Array.isArray(c)?'#'+c.map(v=>Number(v).toString(16).padStart(2,'0')).join(''):typeof c==='number'?`rgb(${c},${c},${c})`:c||'#1f2937';
function pdT(doc,t,x,y){if(!AR.test(t)){doc.text(t,x,y);return}const pt=doc.getFontSize(),i=arI(t,pt,doc.getTextColor(),doc.getFont().fontStyle==='bold');doc.addImage(i.u,'PNG',x-.7,y-i.h*.64,i.w,i.h,undefined,'FAST')}
function aT(doc,o){const p=o.didParseCell,q=o.didDrawCell;doc.autoTable({showFoot:'lastPage',...o,didParseCell:d=>{if(d.section!=='body'){const c=(o.columnStyles||{})[d.column.index];if(c&&c.halign&&d.cell.colSpan<2)d.cell.styles.halign=c.halign}if(p)p(d);const t=d.cell.text.join(' ');if(AR.test(t)&&d.cell.text.length>1){const s=d.cell.styles;d.cell._al=d.cell.text.map(x=>arI(x,s.fontSize,colH(s.textColor),s.fontStyle==='bold'));d.cell.text=[''];s.minCellHeight=d.cell._al.reduce((a,i)=>a+i.h*.82,0)+2.4}else if(AR.test(t)){const s=d.cell.styles;d.cell._ar=arI(t,s.fontSize,colH(s.textColor),s.fontStyle==='bold');d.cell.text=[''];s.minCellWidth=Math.min(46,d.cell._ar.w+6)}},
  didDrawCell:d=>{if(q)q(d);if(d.cell._al){const L=d.cell._al,H=L.reduce((a,i)=>a+i.h*.82,0);let y=d.cell.y+(d.cell.height-H)/2;for(const i of L){const k=Math.min(1,(d.cell.width-3)/i.w);doc.addImage(i.u,'PNG',d.cell.x+2,y-i.h*.09+i.h*(1-k)/2,i.w*k,i.h*k,undefined,'FAST');y+=i.h*.82}return}const i=d.cell._ar;if(!i)return;const k=Math.min(1,(d.cell.width-3)/i.w),w=i.w*k,h=i.h*k,al=d.cell.styles.halign;doc.addImage(i.u,'PNG',al==='right'?d.cell.x+d.cell.width-w-2:al==='center'?d.cell.x+(d.cell.width-w)/2:d.cell.x+2,d.cell.y+(d.cell.height-h)/2,w,h,undefined,'FAST')}})}
const GRP=(l,f,n,sub,fill)=>{const g=rGrp();if(!g)return l.map(f);const st={fontStyle:'bold',fillColor:fill,textColor:[11,37,69]};return groups(l,g).flatMap(x=>[...x.l.map(f),sub(x.l).map((c,i)=>({content:i?c:'Sous-total · '+x.lab,styles:i?st:{...st,halign:'left'},...(i?{}:{colSpan:n})}))])};
function makePdf(l){if(!window.jspdf)throw new Error('Module PDF non chargé');if(rM==='docs'||rM==='veh')return makePdf2(l);const{jsPDF}=window.jspdf;const fu=rM==='fuel',pa=rM==='pan',sm=rSum(),po=fu||sm;
  const doc=new jsPDF({unit:'mm',format:'a4',orientation:po?'portrait':'landscape'});const W=po?210:297,H=po?297:210;
  const A=fu?[27,98,196]:pa?[200,32,47]:[26,158,92],HF=fu?[233,241,253]:pa?[253,236,238]:[229,245,236];
  doc.setFillColor(11,37,69);doc.rect(0,0,W,28,'F');doc.setFillColor(...A);doc.rect(0,28,W,1.4,'F');
  try{const ip=doc.getImageProperties(LOGO);doc.addImage(LOGO,'PNG',12,5,18*ip.width/ip.height,18)}catch(e){}
  doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(S.set.soc||'',36,13);
  doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.text((sm?`Résumé ${fu?'carburant':pa?'pannes':'maintenance'} par ${GL[rGrp()].toLowerCase()} · `:fu?'Relevé des pleins de carburant · ':pa?'Pannes et immobilisations · ':'Rapport de maintenance · ')+perTxt(),36,19.5);doc.setFontSize(8.5);doc.text('Édité le '+fd(today()),W-12,13,{align:'right'});rHead(doc,W);
  const k=pa?[['Pannes',String(l.length)],['En cours',String(l.filter(panOpen).length)],['Coût total',fmt(sum(l,r=>r.cout))+' DA'],["Jours d'arrêt",fmt(sum(l,panJ))]]:fu?[['Pleins',String(l.length)],['Montant total',fmt(sum(l,r=>r.mnt))+' DA'],['Litres (estimés)',fmt(sum(l,lit))+' L'],['En attente',String(l.filter(r=>r.mnt==null).length)]]
    :[['Interventions',String(l.length)],['Vidanges',String(l.filter(r=>isVid(r.type)).length)],['Coût total',fmt(sum(l,r=>r.cout))+' DA'],['Véhicules',String(new Set(l.map(r=>key(r.mat))).size)]];
  let x=12;const bw=(W-24-9)/4;k.forEach(([lb,v],i)=>{const hi=i===(fu?1:2);doc.setFillColor(...(hi?HF:[246,248,251]));doc.roundedRect(x,35,bw,14,2,2,'F');
    doc.setTextColor(97,112,137);doc.setFontSize(7.5);doc.text(lb,x+4,40);doc.setTextColor(11,37,69);doc.setFont('helvetica','bold');doc.setFontSize(11.5);doc.text(v,x+4,46.3);doc.setFont('helvetica','normal');x+=bw+3});
  const base={startY:55,margin:{left:12,right:12},styles:{font:'helvetica',fontSize:8.8,cellPadding:{top:2.4,bottom:2.4,left:2.8,right:2.8},textColor:[31,41,55],lineColor:[226,231,239],lineWidth:{bottom:.2},valign:'middle'},
    headStyles:{fillColor:[11,37,69],textColor:255,fontStyle:'bold',fontSize:8.4},footStyles:{fillColor:HF,textColor:[11,37,69],fontStyle:'bold'},alternateRowStyles:{fillColor:[247,249,252]},
    didDrawPage:()=>{doc.setFontSize(8);doc.setTextColor(140,150,165);doc.text((S.set.soc||'')+' · '+FLT+' · '+LIEU,12,H-7);doc.text('Page '+doc.internal.getNumberOfPages(),W-12,H-7,{align:'right'})}};
  if(sm){const T=sumTab(l),n=T.head.length,cs={0:{fontStyle:'bold'}};for(let i=1+T.F;i<n;i++)cs[i]={halign:'right'};aT(doc,{...base,head:[T.head],body:T.rows.map(r=>r.map((x,i)=>cT(x,T.head[i]))),foot:[T.tot.map((x,i)=>i===1&&T.F?'':cT(x,T.head[i]))],columnStyles:cs,didParseCell:d=>{if(d.section!=='body'&&d.column.index>T.F)d.cell.styles.halign='right'}})}
  else if(pa)aT(doc,{...base,head:[['Matricule','Modèle','Panne le','Remis le',"Jours d'arrêt",'Nature','Garage','Coût (DZD)','État']],
    body:GRP(l,r=>[r.mat,modOf(r.mat)||'—',fd(r.date),r.rem?fd(r.rem):'—',fmt(panJ(r)),r.op||'—',r.prest||'—',r.cout!=null?fmt(r.cout):'—',panOpen(r)?'En cours':'Réparée'],4,x=>['',fmt(sum(x,panJ)),'','',fmt(sum(x,r=>r.cout)),''],HF),
    foot:[['TOTAL','','','',fmt(sum(l,panJ)),'','',fmt(sum(l,r=>r.cout)),'']],columnStyles:{0:{fontStyle:'bold'},4:{halign:'right'},7:{halign:'right'},8:{halign:'center'}},didParseCell:d=>{if(d.section==='body'&&d.cell.raw==='En cours'){d.cell.styles.textColor=[200,32,47];d.cell.styles.fontStyle='bold'}}});
  else if(fu)aT(doc,{...base,head:[['Matricule','Kilométrage','Montant (DZD)','Date','N° de bon','Type','Litres']],
    body:GRP(l,r=>[r.mat,fmt(r.km),r.mnt==null?'En attente':fmt(r.mnt),fd(r.date),r.bon||'—',r.type||'',lit(r)==null?'—':fmt(lit(r),1)],2,x=>['',fmt(sum(x,r=>r.mnt)),x.length+' plein'+(x.length>1?'s':''),'','',fmt(sum(x,lit),1)],HF),foot:[['TOTAL','',fmt(sum(l,r=>r.mnt)),'','','',fmt(sum(l,lit),1)]],
    columnStyles:{0:{fontStyle:'bold'},1:{halign:'right'},2:{halign:'right'},3:{halign:'center'},4:{halign:'center'},5:{halign:'center'},6:{halign:'right'}},
    didParseCell:d=>{if(d.section==='body'&&d.column.index===2&&d.cell.raw==='En attente'){d.cell.styles.textColor=[163,93,0];d.cell.styles.fontStyle='bold'}}});
  else aT(doc,{...base,head:[['Date','Matricule','Type','Kilométrage','Prochain km','Huile','Qté (L)','Filtre','Coût (DZD)','Prestataire']],
    body:GRP(l,r=>[fd(r.date),r.mat,mLabT(r),r.km!=null?fmt(r.km):kmA(r)?'En attente':'—',nextKm(r)!=null?fmt(nextKm(r)):'—',r.huile||'—',r.qte!=null?fmt(r.qte,1):'—',filtTxt(r,'\n'),r.cout!=null?fmt(r.cout):'—',r.prest||'—'],8,x=>['',fmt(sum(x,r=>r.cout)),x.length+' interv.'],HF),
    foot:[['TOTAL','','','','','','','',fmt(sum(l,r=>r.cout)),'']],columnStyles:{0:{halign:'center'},1:{fontStyle:'bold'},3:{halign:'right'},4:{halign:'right'},5:{halign:'center'},6:{halign:'right'},8:{halign:'right'}}});
  return doc.output('blob')}

function rHead(doc,W){const f=rFs();if(!f)return;doc.setFontSize(8.5);doc.setTextColor(190,205,226);const t=doc.splitTextToSize('Filtres : '+f,W-48);pdT(doc,t[0]+(t.length>1?'…':''),36,25)}
function makePdf2(l,raw){const{jsPDF}=window.jspdf,dc=rM==='docs',doc=new jsPDF({unit:'mm',format:'a4',orientation:'landscape'}),W=297,H=210,A=dc?[26,158,92]:[27,98,196],HL=dc?[229,245,236]:[233,241,253];
  doc.setFillColor(11,37,69);doc.rect(0,0,W,28,'F');doc.setFillColor(...A);doc.rect(0,28,W,1.4,'F');
  try{const ip=doc.getImageProperties(LOGO);doc.addImage(LOGO,'PNG',12,5,18*ip.width/ip.height,18)}catch(e){}
  doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(S.set.soc||'',36,13);
  doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.text((dc?'Documents des véhicules · ':'Suivi de consommation · ')+perTxt(),36,19.5);doc.setFontSize(8.5);doc.text('Édité le '+fd(today()),W-12,13,{align:'right'});rHead(doc,W);
  const cs=dc?new Set(docCur().values()):null,an=dc?[]:anom(),fk=dc?null:fleetK(l);
  const k=dc?[['Documents',String(l.length)],['Expirés',String(l.filter(d=>cs.has(d)&&dLvl(d)===4).length)],['À renouveler',String(l.filter(d=>cs.has(d)&&dLvl(d)>0&&dLvl(d)<4).length)],['Coût total',fmt(sum(l,d=>d.cout))+' DA']]
    :[['Véhicules',String(l.length)],['Conso moyenne',fk.avg!=null?fmt(fk.avg,1)+' L/100':'—'],['Coût / km',fk.cpk!=null?fmt(fk.cpk,1)+' DA':'—'],['Anomalies 60 j',String(an.filter(a=>l.some(s=>key(s.m)===key(a.m))).length)]];
  let x=12;const bw=(W-24-9)/4;k.forEach(([lb,v],i)=>{doc.setFillColor(...(i===1?HL:[246,248,251]));doc.roundedRect(x,35,bw,14,2,2,'F');
    doc.setTextColor(97,112,137);doc.setFontSize(7.5);doc.text(lb,x+4,40);doc.setTextColor(11,37,69);doc.setFont('helvetica','bold');doc.setFontSize(11.5);doc.text(v,x+4,46.3);doc.setFont('helvetica','normal');x+=bw+3});
  const base={startY:55,margin:{left:12,right:12},styles:{font:'helvetica',fontSize:8.8,cellPadding:{top:2.4,bottom:2.4,left:2.8,right:2.8},textColor:[31,41,55],lineColor:[226,231,239],lineWidth:{bottom:.2},valign:'middle'},
    headStyles:{fillColor:[11,37,69],textColor:255,fontStyle:'bold',fontSize:8.4},footStyles:{fillColor:HL,textColor:[11,37,69],fontStyle:'bold'},alternateRowStyles:{fillColor:[247,249,252]},
    didDrawPage:()=>{doc.setFontSize(8);doc.setTextColor(140,150,165);doc.text((S.set.soc||'')+' · '+FLT+' · '+LIEU,12,H-7);doc.text('Page '+doc.internal.getNumberOfPages(),W-12,H-7,{align:'right'})}};
  const col=(d,red,org)=>{if(d.section!=='body')return;const t=String(d.cell.raw);if(red.includes(t)){d.cell.styles.textColor=[200,32,47];d.cell.styles.fontStyle='bold'}else if(org.includes(t)){d.cell.styles.textColor=[194,65,12];d.cell.styles.fontStyle='bold'}};
  if(dc)aT(doc,{...base,head:[['Matricule','Document','N° / réf.','Organisme','Émission','Expiration','Échéance','État','Coût (DZD)']],
    body:l.map(d=>{const c=cs.has(d),lv=c?dLvl(d):-1;return[d.mat,dLab(d),d.ref||'—',d.org||'—',d.dem?fd(d.dem):'—',d.dexp?fd(d.dexp):'—',c?dTxt(daysTo(d.dexp)):'',c?DST[lv]:'Remplacé',d.cout!=null?fmt(d.cout):'—']}),
    foot:[['TOTAL','','','','','','','',fmt(sum(l,d=>d.cout))]],columnStyles:{0:{fontStyle:'bold'},4:{halign:'center'},5:{halign:'center'},7:{halign:'center'},8:{halign:'right'}},
    didParseCell:d=>{if(d.column.index===7)col(d,['Expiré',"Expire aujourd'hui"],['Urgent','À renouveler'])}});
  else aT(doc,{...base,head:[['Matricule','Modèle','Réservoir','Réf. L/100','L/100 (1 500 km)','Écart','Moy. 60 j','Km 60 j','Carburant 60 j','DA/km','État']],
    body:l.map(s=>[s.m,modF(s.v&&s.v.mod)||'—',s.v&&s.v.cap?fmt(s.v.cap)+' L':'—',s.ref?fmt(s.ref,1):'—',s.last?fmt(s.last.c,1):'—',s.ecart!=null?(s.ecart>=0?'+':'')+fmt(s.ecart)+' %':'—',s.avg!=null?fmt(s.avg,1):'—',s.km60?fmt(s.km60):'—',s.dz?fmt(s.dz)+' DA':'—',s.cpk!=null?fmt(s.cpk,1):'—',!s.last?(s.part?'Moins de 1 500 km':'Sans mesure'):!s.ref?'Sans référence':s.lvl===2?'Très élevée':s.lvl===1?'Élevée':'Normale']),
    columnStyles:{0:{fontStyle:'bold'},2:{halign:'right'},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'},7:{halign:'right'},8:{halign:'right'},9:{halign:'right'},10:{halign:'center'}},
    didParseCell:d=>{if(d.column.index===10)col(d,['Très élevée'],['Élevée'])}});
  if(!dc&&an.length){const y=doc.lastAutoTable.finalY+8,al=an.filter(a=>l.some(s=>key(s.m)===key(a.m)));if(al.length)aT(doc,{...base,startY:y>H-40?undefined:y,head:[['Anomalies des 60 derniers jours','Matricule','Détail']],
    body:al.map(a=>[a.t,a.m,a.d]),columnStyles:{0:{fontStyle:'bold',cellWidth:60},1:{cellWidth:38}},didParseCell:d=>{if(d.section==='body'&&d.column.index===0)d.cell.styles.textColor=al[d.row.index].lvl>1?[200,32,47]:[163,93,0]}})}
  return raw?doc:doc.output('blob')}
async function docsPdfPh(l){const doc=makePdf2(l,true),W=297,H=210,cs=new Set(docCur().values());let n=0,ko=0;const bw=(W-24-8)/2,y0=30,bh=H-y0-14;
  for(const d of l)for(const k of d.ph||[]){let u=null;try{const src=await phSrc('md',d.id,k);if(src){const b=await(await fetch(src)).blob();u=await new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=no;r.readAsDataURL(b)})}}catch(e){}
    if(!u){ko++;continue}
    let ip;try{ip=doc.getImageProperties(u)}catch(e){ko++;continue}
    if(n%2===0){doc.addPage();doc.setFillColor(11,37,69);doc.rect(0,0,W,12,'F');doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.text('Photos des documents',12,7.8);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(140,150,165);doc.text((S.set.soc||'')+' · '+FLT+' · '+LIEU,12,H-6);doc.text('Page '+doc.internal.getNumberOfPages(),W-12,H-6,{align:'right'})}
    const x=12+(n%2)*(bw+8),r=Math.min(bw/ip.width,bh/ip.height),w=ip.width*r,h=ip.height*r,i=(d.ph||[]).indexOf(k)+1,t=d.ph.length;
    doc.setTextColor(11,37,69);doc.setFont('helvetica','bold');doc.setFontSize(11);pdT(doc,`${d.mat} · ${dLab(d)}${t>1?` (${i}/${t})`:''}`,x,19.5);doc.setFont('helvetica','normal');doc.setFontSize(8.8);doc.setTextColor(97,112,137);
    pdT(doc,[d.dexp?'Expire le '+fd(d.dexp):'',d.ref?'n° '+d.ref:'',d.org||'',cs.has(d)?DST[dLvl(d)]:'Remplacé'].filter(Boolean).join(' · '),x,25.5);
    doc.addImage(u,ip.fileType||'JPEG',x+(bw-w)/2,y0,w,h,undefined,'FAST');doc.setDrawColor(200,208,220);doc.setLineWidth(.2);doc.rect(x+(bw-w)/2,y0,w,h);n++}
  return{b:doc.output('blob'),n,ko}}

function download(b,n){const u=URL.createObjectURL(b);const a=document.createElement('a');a.href=u;a.download=n;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4)}
async function share(b,n){const f=new File([b],n,{type:b.type});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:n});return}}catch(e){if(e&&e.name==='AbortError')return}download(b,n)}
async function doExp(k,sh){if(rM==='bil'){try{const b=blExp(k),n=`bilan_${$('#blM').value}.${k==='x'?'xlsx':'pdf'}`;sh?share(b,n):(download(b,n),toast('Fichier créé : '+n))}catch(e){toast(e.message||'Export impossible',true)}return}const l=rList();if(!l.length){toast('Rien à exporter sur cette période',true);return}const inc=rM==='fuel'?l.filter(r=>r.mnt==null).length:0,inm=rM==='maint'?l.filter(kmA).length:0;
  if(k==='p'&&rM==='docs'&&$('#rPh').value==='1'){if(doExp.on)return;doExp.on=1;toast('Préparation du PDF avec les photos…');
    try{const r=await docsPdfPh(l),n=fname('pdf').replace('.pdf','_photos.pdf');sh?await share(r.b,n):download(r.b,n);toast(r.ko?`Fichier créé · ${r.ko} photo${r.ko>1?'s':''} indisponible${r.ko>1?'s':''} (connexion ?)`:`Fichier créé · ${r.n} photo${r.n>1?'s':''}`,!!r.ko)}catch(e){toast(e.message||'Export impossible',true)}finally{doExp.on=0}return}
  try{const b=k==='x'?makeXlsx(l):makePdf(l),n=fname(k==='x'?'xlsx':'pdf');sh?share(b,n):(download(b,n),toast(inc?`Fichier créé · ${inc} plein${inc>1?'s':''} sans montant : complétez-les avant l'import dans Excel`:inm?`Fichier créé · ${inm} intervention${inm>1?'s':''} sans kilométrage : complétez-les avant l'import dans Excel`:'Fichier créé : '+n,!!(inc||inm)))}catch(e){toast(e.message||'Export impossible',true)}}
$('#xX').onclick=()=>doExp('x');$('#xP').onclick=()=>doExp('p');$('#sX').onclick=()=>doExp('x',1);$('#sP').onclick=()=>doExp('p',1);
try{$('#rShare').hidden=!(navigator.canShare&&navigator.canShare({files:[new File(['x'],'t.pdf',{type:'application/pdf'})]}))}catch(e){}
$('#bkS').onclick=()=>{download(new Blob([JSON.stringify({app:'fleet-mobile',version:1,date:today(),data:{fuel:S.fuel,maint:S.maint,veh:S.veh,docs:S.docs,stock:S.stock,set:S.set}},null,1)],{type:'application/json'}),`fleet-mobile-sauvegarde-${today()}.json`);S.bk=today();save();renderRep();renderHome();toast('Sauvegarde créée')};
$('#bkL').onclick=()=>$('#bkF').click();$('#bkR').onchange=e=>{S.bkr=+e.target.value;persist();renderHome();toast('Rappel enregistré')};
$('#bkF').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;let o;try{o=JSON.parse(await f.text())}catch(x){toast('Fichier de sauvegarde invalide',true);return}
  let fuel=[],maint=[],veh=[],docs=[],stk=[],set=null,lbl='';
  if(o&&o.app==='fleet-mobile'&&o.data){fuel=o.data.fuel||[];maint=o.data.maint||[];veh=o.data.veh||[];docs=o.data.docs||[];stk=o.data.stock||[];set=o.data.set;lbl=`${fuel.length} plein(s), ${maint.length} intervention(s) et ${docs.length} document(s)`}
  else if(o&&o.app==='plein-rapide'&&o.data){fuel=o.data.recs||[];veh=(o.data.veh||[]).map(v=>({mat:v.mat,mod:'',carb:v.carb,int:null}));lbl=`${fuel.length} plein(s) de Plein Rapide`}
  else if(o&&o.app==='entretien-rapide'&&o.data){maint=o.data.recs||[];veh=(o.data.veh||[]).map(v=>({mat:v.mat,mod:v.mod||'',carb:null,int:v.int||null,km:v.km,kmDate:v.kmDate}));lbl=`${maint.length} intervention(s) d'Entretien Rapide`}
  else{toast('Fichier de sauvegarde non reconnu',true);return}
  const a=(await ask('Restaurer la sauvegarde',`${lbl} du ${fd(o.date)}.\nFusionner avec les données actuelles ou tout remplacer ?`,user?[['Fusionner','merge','primary'],['Annuler','cancel']]:[['Fusionner','merge','primary'],['Tout remplacer','replace','red'],['Annuler','cancel']])).v;if(a==='cancel')return;
  const snap=snapshot();
  if(a==='replace'){S.fuel=fuel;S.maint=maint;S.docs=docs;S.stock=stk;S.veh=[]}
  else{const fi=new Set(S.fuel.map(r=>r.id)),mi=new Set(S.maint.map(r=>r.id)),di=new Set(S.docs.map(r=>r.id));for(const r of fuel)if(!fi.has(r.id))S.fuel.push(r);for(const r of maint)if(!mi.has(r.id))S.maint.push(r);for(const r of docs)if(!di.has(r.id))S.docs.push(r);const si=new Set(S.stock.map(r=>r.id));for(const r of stk)if(!si.has(r.id))S.stock.push(r)}
  for(const v of veh){const e=findVeh(v.mat);if(!e)S.veh.push(v);else{if(!e.mod&&v.mod)e.mod=v.mod;for(const k of['cap','cons','seuil'])if(e[k]==null&&v[k]!=null)e[k]=v[k];if(!e.carb&&v.carb)e.carb=v.carb;if(!e.int&&v.int)e.int=v.int;if(v.km!=null&&(e.km==null||v.km>e.km)){e.km=v.km;e.kmDate=v.kmDate}}}
  if(set&&a==='replace')S.set={...S.set,...set};
  save();fillSel();mRenderTypes();fReset();mReset();loadSet();renderAll();toast('Sauvegarde restaurée',false,()=>restore(snap))};

/* =============== RÉGLAGES =============== */
function fillSel(){const o=carbs().map(c=>`<option>${esc(c)}</option>`).join('');FF.carb.innerHTML=o;$('#sCarb').innerHTML=o}
function loadSet(){const s=S.set;{const p=s.pub||{};$('#sPub').value=p.on===false?'0':'1';$('#sPubD').value=p.drv?p.tel?'2':'1':'0';$('#sPubN').value=p.num?'1':'0';$('#sPubF').hidden=$('#sPubG').hidden=p.on===false}$('#sSoc').value=s.soc;$('#sSta').value=s.sta;$('#sPrest').value=s.prest;$('#sCarb').value=s.carb;$('#sSaut').value=s.saut;$('#sSeuil').value=s.seuilC;$('#sDj').value=s.dj;$('#sDu').value=s.du;
  $('#sPol').value=s.pol===false?'0':'1';$('#sHf').value=qTx(OILF());$('#sAp1').value=qTx(AP1());$('#sAp2').value=qTx(AP2());$$('#scC button').forEach(b=>b.classList.toggle('on',b.dataset.c===scP));$('#scT').textContent=scP==='auto'?"Automatique : suit l'heure":'Toujours le même';setLs();$('#sPv').value=s.pv||'';$('#sInt').value=s.int;$('#sTol').value=s.tol;$('#sT1').value=s.t1;$('#sT2').value=s.t2;$('#sHui').value=s.huiles.join(', ');$('#sTyp').value=s.types.join(', ');
  $('#sPrix').innerHTML=carbs().map(c=>`<div class="fld"><label for="p_${esc(c)}">${esc(c)}</label><input id="p_${esc(c)}" data-c="${esc(c)}" inputmode="decimal" value="${esc(s.prix[c])}"></div>`).join('');
  $('#hSoc').textContent=(s.soc||'Gestion de flotte')+' · '+LIEU;renderVeh();renderAcct();ntRender();$('#trB').hidden=!user||!(role==='admin'||role==='saisie');
  const lock=!!user&&role!=='admin';$('#setFs').disabled=lock;$('#setNote').hidden=!lock;$('#usrW').hidden=!(user&&role==='admin');if(user&&role==='admin'&&!usrLoaded)usrLoad();
  $('#dI').textContent=`${S.fuel.length} plein(s), ${S.maint.length} intervention(s), ${S.docs.length} document(s) et ${S.veh.length} véhicule(s) sur ce téléphone.${memOnly?' Attention : stockage indisponible, exportez vos données.':''}`}
function renderVeh(){const v=[...S.veh].sort((a,b)=>a.mat.localeCompare(b.mat));$('#vCnt').textContent=v.length||'';
  $('#vList').innerHTML=v.length?v.map(x=>`<div class="vrow"><span data-vh="${esc(x.mat)}" role="button" tabindex="0" style="cursor:pointer"><b>${pM(x.mat)}</b><small>${esc([modF(x.mod),x.cond,x.carb,(x.int?fmt(x.int)+' km':''),(x.cap?fmt(x.cap)+' L':''),(x.cons?fmt(x.cons,1)+' L/100':'')].filter(Boolean).join(' · ')||'à compléter')}</small></span><button class="ib" type="button" data-ev="${esc(x.mat)}" aria-label="Modifier ${esc(x.mat)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg></button></div>`).join('')
    :'<p class="sub" style="margin:0">Aucun véhicule. Ils s\'ajoutent aussi lors de la saisie.</p>'}
/* modèles les plus présents dans le parc, avec leur dessin */
const mdPick=c=>{const l=[...mpUsed()].sort((a,b)=>b[1]-a[1]).slice(0,6).map(x=>x[0]),k=modF(c||'');if(k&&!l.includes(k)&&mpUsed().has(k))l[Math.min(5,l.length)]=k;return`<div class="md_" id="vdPk">${l.map(m=>`<button type="button" data-mdp="${esc(m)}"${m===k?' class="on"':''}>${carS('',m)}${esc(modS(m)[1]||m)}</button>`).join('')}<button type="button" class="w3" data-mdo="1">Autre marque ou modèle</button></div>`};
document.addEventListener('click',e=>{if(e.target.closest('[data-mdo]')){const x=$('#vdMo');x.hidden=!x.hidden}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-mdp]');if(!b)return;const[mq,mo]=modS(b.dataset.mdp),B=$('#vdModB'),M=$('#vdModM');b.parentNode.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));if(![...B.options].some(o=>o.value===mq))B.insertAdjacentHTML('beforeend',`<option>${esc(mq)}</option>`);B.value=mq;B.dispatchEvent(new Event('change',{bubbles:true}));if(mo&&![...M.options].some(o=>o.value===mo))M.insertAdjacentHTML('beforeend',`<option>${esc(mo)}</option>`);M.value=mo;M.dispatchEvent(new Event('change',{bubbles:true}));const c=S.veh.find(v=>modF(v.mod)===b.dataset.mdp&&v.cap),i=$('#vdCap');if(c&&i&&!i.value)i.value=c.cap});
const siBt=(m,v)=>{const h=siH(v)[0],f=siFar(m),e=canWrite()&&canEdit(v||null),x=v&&v.site;return x||e?`<button type="button" class="sib_${x?'':' z'}" data-sid="${esc(m)}"${e?'':' disabled'}>${IC6('<path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',22)}<span>${x?`<b translate="no">${esc(x)}</b>`:'<b>Site à préciser</b>'}<small>${x&&h?`Depuis le ${fd(h.d)}`:x?'Site de travail':'Base où travaille le véhicule'}</small>${f?`<small class="w">Boîtier GPS à ${fmt(f)} km du site</small>`:''}</span>${e?`<em>${x?'Changer':'Choisir'}</em>`:''}</button>`:''};
/* centre d'un site : là où se trouvent la plupart de ses véhicules suivis par GPS (3 au moins) */
function siCen(x){const l=GP.filter(g=>g.lat!=null&&!gpMu(g)&&siOf(g.mat)===x);if(l.length<3)return null;let b=null;for(const g of l){const n=l.filter(h=>gpDist(+g.lat,+g.lon,+h.lat,+h.lon)<=25).length;if(!b||n>b.n)b={n,lat:+g.lat,lon:+g.lon}}return b.n>=3&&b.n*2>l.length?b:null}
function siFar(m){const x=siOf(m),g=x&&GP.length?gpOf(m):null;if(!g||g.lat==null||gpMu(g))return 0;const c=siCen(x);if(!c)return 0;const d=gpDist(c.lat,c.lon,+g.lat,+g.lon);return d>50?Math.round(d):0}
async function siDlg(m){let v=findVeh(m);if(!canWrite()||!canEdit(v||null)){toast('Seul le responsable peut modifier cette fiche véhicule',true);return}const h=siH(v),c=v&&v.site||'';
  const p=ask(c?'Changer de site':'Choisir le site',m,[['Enregistrer','ok','primary'],['Annuler','no']],`<div class="chips" id="siC" style="margin-bottom:14px">${siL().map(x=>`<button type="button" data-v="${esc(x)}"${x===c?' class="on"':''} translate="no">${esc(x)}</button>`).join('')}</div><div class="row2"><div class="fld"><label for="siX">Site</label><input id="siX" autocapitalize="characters" autocomplete="off" maxlength="40" value="${esc(c)}" placeholder="Autre site"></div><div class="fld"><label for="siD">Depuis le</label><input type="date" id="siD" value="${today()}" max="${addD(today(),30)}"></div></div>${h.length?`<div class="rfh">Affectations</div><div class="k_ l_ sih_">${h.map(x=>`<div><b translate="no">${esc(x.s||'—')}</b><small>${fd(x.d)}</small></div>`).join('')}</div>`:''}`);
  $('#siC').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#siX').value=b.dataset.v;$$('#siC button').forEach(x=>x.classList.toggle('on',x===b))};$('#siX').oninput=()=>$$('#siC button').forEach(x=>x.classList.toggle('on',x.dataset.v===siN($('#siX').value)));
  const a=await p;if(a.v!=='ok')return;if(!v){v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}const sn=snapshot();if(!siSet(v,a.siX,a.siD||today())){toast('Site inchangé');return}save();renderAll();vhShow();toast(v.site?`${m} : ${v.site}`:'Site retiré',false,()=>{restore(sn);vhShow()})}
/* affecter plusieurs véhicules au même site */
async function siBulk(x0){if(!canWrite()||!canEdit(null)||user&&role!=='admin'){toast('Seul le responsable peut affecter les véhicules',true);return}const L=allMats().sort((a,b)=>a.localeCompare(b)),K=new Set();
  const p=ask('Affecter des véhicules','Choisissez le site, puis cochez les véhicules.',[['Affecter','ok','primary'],['Annuler','no']],`<div class="chips" id="siC" style="margin-bottom:12px">${siL().map(x=>`<button type="button" data-v="${esc(x)}"${x===x0?' class="on"':''} translate="no">${esc(x)}</button>`).join('')}</div><div class="row2"><div class="fld"><label for="siX">Site</label><input id="siX" autocapitalize="characters" autocomplete="off" maxlength="40" value="${esc(x0||'')}" placeholder="Autre site"></div><div class="fld"><label for="siD">Depuis le</label><input type="date" id="siD" value="${today()}"></div></div><div class="fld"><input id="siQ" type="search" placeholder="Matricule ou modèle" aria-label="Rechercher un véhicule" autocomplete="off"></div><div class="ckl" id="siK" style="max-height:44vh;margin-bottom:14px"></div>`);
  const dr=()=>{const q=key($('#siQ').value),t=siN($('#siX').value);$('#siK').innerHTML=L.filter(m=>siOf(m)!==t&&(!q||mqS(m,q)||key(modOf(m)).includes(q))).map(m=>`<label><input type="checkbox" data-ck="${esc(m)}"${K.has(m)?' checked':''}><span><b>${pM(m)}</b> <small style="color:var(--mut)">${esc(modOf(m))}${siOf(m)?` · <bdi translate="no">${esc(siOf(m))}</bdi>`:''}</small></span></label>`).join('')||'<p class="sub">Aucun véhicule</p>';const b=$('#mdB .primary');b.textContent=K.size?`Affecter (${K.size})`:'Affecter'};
  dr();$('#siQ').oninput=dr;$('#siX').oninput=()=>{$$('#siC button').forEach(x=>x.classList.toggle('on',x.dataset.v===siN($('#siX').value)));dr()};$('#siC').onclick=e=>{const b=e.target.closest('button');if(b){$('#siX').value=b.dataset.v;$('#siX').oninput()}};$('#siK').onchange=e=>{const m=e.target.dataset.ck;K[e.target.checked?'add':'delete'](m);const b=$('#mdB .primary');b.textContent=K.size?`Affecter (${K.size})`:'Affecter'};
  const a=await p,t=siN(a.siX||'');if(a.v!=='ok')return;if(!t){toast('Choisissez un site',true);return}if(!K.size){toast('Cochez au moins un véhicule',true);return}const sn=snapshot();let n=0;for(const m of K){let v=findVeh(m);if(!v){v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}n+=siSet(v,t,a.siD||today())}save();renderAll();vhShow();toast(`${pl_(n,'véhicule')} : ${t}`,false,()=>{restore(sn);vhShow()})}
/* onglet Sites */
function siRender(){const l=siU(),A=allMats(),E=new Map(ech().map(r=>[key(r.m),r.s])),dc=new Set(docAlerts().filter(x=>x.lvl>0).map(x=>key(x.d.mat))),ad=canWrite()&&(!user||role==='admin'),z=A.filter(m=>!siOf(m));
  const card=(x,ms)=>{const S1=ms.map(m=>E.get(key(m))),r=S1.filter(s=>s&&s.lvl>0).length,u=S1.filter(s=>s&&s.unk).length,d=ms.filter(m=>dc.has(key(m))).length,f=x?ms.filter(m=>siFar(m)).length:0,T=(n,t,c)=>n?`<span${c?' class="w"':''}>${n} ${t}</span>`:'';
    return`<div class="k_ sic_"><button type="button" class="h" data-sif="v|${x?esc(x):'-'}"><span>${x?`<b translate="no">${esc(x)}</b>`:'<b>Sans site</b>'}<small>${pl_(ms.length,'véhicule')}</small></span>${IC6(I6.r||'<path d="M9 5l7 7-7 7"/>',20)}</button><div class="tgs">${T(r,'vidange à prévoir',1)}${T(u,'vidange inconnue',1)}${T(d,'document à renouveler',1)}${T(f,'loin du site (GPS)',1)}${r+u+d+f?'':'<span>À jour</span>'}</div><div class="ac3_" style="grid-template-columns:repeat(${x&&ad?3:2},minmax(0,1fr))"><button type="button" data-sir="${x?esc(x):'-'}">Rapport</button><button type="button" data-sfp="${x?esc(x):'-'}">Fiche à remplir</button>${x&&ad?`<button type="button" class="g" data-sib="${esc(x)}">Affecter</button>`:''}</div></div>`};
  $('#siB').innerHTML=`${ad?'<button type="button" class="primary" data-sib="" style="margin-bottom:12px">Affecter des véhicules</button>':''}${l.length?`<button type="button" class="btn" data-sir="" style="margin-bottom:14px">Rapport de tous les sites</button>`:'<div class="empty">Aucun site pour l\'instant. Choisissez un site et cochez ses véhicules.</div>'}${l.map(x=>card(x,A.filter(m=>siOf(m)===x))).join('')}${z.length?card('',z):''}`}
/* rapport d'un site et fiche à faire remplir sur place */
const siMs=x=>allMats().filter(m=>!x||(x==='-'?!siOf(m):siOf(m)===x)).sort((a,b)=>siOf(a).localeCompare(siOf(b))||a.localeCompare(b)),siT=x=>x==='-'?'sans site':x||'tous les sites',siF=x=>x==='-'?'sans_site':x?x.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'_'):'tous';
const siD=(m,t)=>{const d=[...docCur().values()].find(d=>d.type===t&&key(d.mat)===key(m));return d&&d.dexp?fd(d.dexp)+(daysTo(d.dexp)<0?' expiré':''):'—'};
function siRap(x){const l=siMs(x),D='situation au '+fd(today()),t='Véhicules : '+siT(x),g=gpAdm()&&GP.length,H=['Matricule','Modèle','Site','Compteur','Prochaine vidange','Reste (km)','Assurance','Contrôle technique',...(g?['GPS']:[]),'État'];
  const G=m=>{const y=gpOf(m);if(!y)return'Sans boîtier';const f=siFar(m);return gpMu(y)?'Muet':f?`À ${fmt(f)} km du site`:gpPt(y)};
  const R=l.map(m=>{const s=state(m);return[m,modOf(m)||'—',siOf(m)||'—',s.kc!=null?fmt(s.kc)+(s.est?' (GPS)':''):'—',s.next!=null?fmt(s.next):s.kmw?'Km à saisir':'Inconnue',s.rest!=null?fmt(s.rest).replace('−','-'):'—',siD(m,'Assurance'),siD(m,'Contrôle technique'),...(g?[G(m)]:[]),panCur(m)?'En panne':s.lvl?s.why:s.unk?'Vidange inconnue':kOld(s)?'Km ancien':'À jour']});
  return expDlg(t,D,['Matricule','Reste','État'],R.map(r=>[r[0],r[5],r[r.length-1]]),[`${l.length} véhicule${l.length>1?'s':''}`],{p:()=>tblPdf(t,D,H,R,{0:{fontStyle:'bold',cellWidth:30},3:{halign:'right'},4:{halign:'right'},5:{halign:'right'}},1),x:()=>{if(!window.XLSX)throw new Error('Module Excel non chargé');const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — ${t}`,D],H,l.map((m,i)=>{const s=state(m),r=[...R[i]];r[3]=s.kc??'';r[4]=s.next??r[4];r[5]=s.rest??'';return r}),null,[18,22,24,12,16,12,16,18,...(g?[24]:[]),18],[[3,'#,##0'],[4,'#,##0'],[5,'#,##0']],g?'J':'I'),'Site');return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}},'vehicules_'+siF(x)+'_'+dS(today()))}
function siSheet(x){const o=cur==='maint'&&EFF[mEF],l=siMs(x).filter(m=>{const s=state(m);return o?o({m,s}):s.unk||s.kmw||kOld(s)}),D='à remplir et à renvoyer',t='Vidanges et compteurs : '+siT(x),H=['Matricule','Modèle','Site','Compteur actuel','Date dernière vidange','Km de cette vidange','Huile','Litres'];
  if(!l.length){toast('Rien à compléter pour ce site');return}const R=l.map(m=>{const s=state(m);return[m,modOf(m)||'—',siOf(m)||'—','',s.lv?fd(s.lv.date):'',s.lv&&s.lv.km!=null?fmt(s.lv.km):'',s.lv&&s.lv.huile||'',s.lv&&s.lv.qte!=null?qTx(+s.lv.qte):'']});
  return expDlg(t,D,['Matricule','Modèle','Site'],R.map(r=>r.slice(0,3)),[`${l.length} véhicule${l.length>1?'s':''}`],{p:()=>tblPdf(t,D,H,R,{0:{fontStyle:'bold',cellWidth:34},1:{cellWidth:38},2:{cellWidth:44},3:{cellWidth:36},4:{cellWidth:38},5:{cellWidth:36},6:{cellWidth:26}},1,1)},'fiche_vidanges_'+siF(x)+'_'+dS(today()))}
document.addEventListener('click',e=>{const q=x=>e.target.closest(x);let b;if(b=q('[data-sif]')){const[k,x]=b.dataset.sif.split('|');MFS[k]=MFS[k]===x&&k!=='v'?'':x;if(k==='v'&&vhTab==='s'){vhTab='v';scrollTo(0,0)}({e:mRenderEch,c:fRenderConso,v:vhList})[k]();navSoon();return}
  if(b=q('[data-sid]'))siDlg(b.dataset.sid);else if(b=q('[data-sib]'))siBulk(b.dataset.sib);else if(b=q('[data-sir]'))siRap(b.dataset.sir);else if(b=q('[data-sfp]'))siSheet(b.dataset.sfp);else if(b=q('[data-gosv]')){mEF=b.dataset.gosv;MFS.e='';$('#eQ').value='';go('maint');mShow('ech');scrollTo(0,0)}});
async function vehDialog(v){const isNew=!v,un=v&&v._new;if(un)delete v._new;if(!canWrite()){toast('Votre compte est en lecture seule',true);return}if(v&&!canEdit(v)){toast('Seul le responsable peut modifier cette fiche véhicule',true);return}v=v||{mat:'',mod:'',carb:S.set.carb,int:null};
  const RF=v.mat?vRef(v.mat):null,D0=v.drv||(v.cond?[{n:v.cond,t:''},{n:'',t:''}]:[{n:'',t:''},{n:'',t:''}]),r0=rotAt(v,today()),a0=r0?(r0.w===0?r0.since:addD(r0.since,-ROT)):'';
  const a=await ask(isNew?'Ajouter un véhicule':v.mat,isNew?'':'Modifier la fiche du véhicule.',isNew?[['Ajouter le véhicule','ok','primary'],['Annuler','no']]:[['Enregistrer','ok','primary'],['Retirer de la liste','del','red'],['Annuler','no']],
   `${isNew?`<div class="k_"><div class="fld big"><div class="lb_"><label for="vdMat">Matricule</label><span>écrire ou scanner</span></div><div class="scw mi_"><input id="vdMat" inputmode="numeric" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Écrire le numéro"><button type="button" class="scanb" data-scan="n" aria-label="Scanner le QR ou la plaque du véhicule"><svg width="27" height="27" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10"/></svg></button></div><div id="vdMatH" class="hint" role="status"></div></div></div>`:''}<div class="k_"><div class="lb_"><span>Modèle</span></div>${mdPick(v.mod)}<div id="vdMo" class="bxm_"${isNew||mpUsed().has(modF(v.mod))?' hidden':''}>${mpHtml('vdMod',v.mod)}</div></div><div class="k_"><div class="lb_"><span>Détails</span><span></span></div><div class="bx_"><div class="fld"><label for="vdCarb">Carburant</label><select id="vdCarb">${carbs().map(c=>`<option${c===v.carb?' selected':''}>${esc(c)}</option>`).join('')}</select></div><div class="fld"><label for="vdCap">Réservoir</label><div class="unit"><input id="vdCap" inputmode="decimal" value="${esc(v.cap??'')}" placeholder="ex. 80"><span>L</span></div></div><div class="fld"><label for="vdInt">Vidange tous les</label><div class="unit"><input id="vdInt" inputmode="numeric" value="${esc(v.int??'')}" placeholder="${esc(RF&&RF.int.x||S.set.int)}"><span>km</span></div></div><div class="fld w2" id="vdCyW"${CYL_[modF(v.mod||'')]?'':' hidden'}><label for="vdCyl">Moteur</label><select id="vdCyl"><option value="">Non précisé</option>${[4,6].map(n=>`<option value="${n}"${+v.cyl===n||!v.cyl&&v.mat&&cylOf(v.mat)===n?' selected':''}>${n} cylindres</option>`).join('')}</select></div><div class="fld"><label for="vdHuile">Huile de ce véhicule</label><input id="vdHuile" list="vdHl" autocapitalize="characters" spellcheck="false" value="${esc(v.huile||'')}" placeholder="${esc(RF&&RF.huile.x||'ex. 10W40')}"><datalist id="vdHl">${S.set.huiles.map(h=>`<option value="${esc(h)}">`).join('')}</datalist></div><div class="fld"><label for="vdQte">Huile (sans filtre)</label><div class="unit"><input id="vdQte" inputmode="decimal" value="${esc(v.qte!=null?String(v.qte).replace('.',','):'')}" placeholder="${esc(RF&&RF.qte.x!=null?String(RF.qte.x).replace('.',','):'')}"><span>L</span></div></div><div class="fld"><label for="vdCons">Conso constructeur</label><div class="unit"><input id="vdCons" inputmode="decimal" value="${esc(v.cons!=null?String(v.cons).replace('.',','):'')}" placeholder="L/100"><span>L/100</span></div></div><div class="fld"><label for="vdSeuil">Seuil d'alerte conso</label><div class="unit"><input id="vdSeuil" inputmode="numeric" value="${esc(v.seuil??'')}" placeholder="${esc(S.set.seuilC)}"><span>%</span></div></div><div class="fld"><label for="vdSite">Site</label><input id="vdSite" list="vdSl" autocapitalize="characters" autocomplete="off" maxlength="40" value="${esc(v.site||'')}" placeholder="ex. HESP"><datalist id="vdSl">${siL().map(x=>`<option value="${esc(x)}">`).join('')}</datalist></div><div class="fld"><label for="vdPl">Places assises</label><input id="vdPl" inputmode="numeric" value="${esc(v.pl??'')}" placeholder="ex. 30"></div><div class="fld"><label for="vdMec">1re circulation</label><input type="date" id="vdMec" value="${esc(v.mec||'')}"></div><div class="fld"><label for="vdVin">N° de châssis (facultatif)</label><input id="vdVin" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="25" value="${esc(v.vin||'')}" placeholder="Sur la carte grise"></div></div></div><div class="k_"><div class="lb_"><span>Équipe 28/28</span><span>facultatif</span></div><div class="bx_"><div class="fld"><label for="vdNA">Chauffeur A</label><input id="vdNA" dir="auto" value="${esc(D0[0].n)}"></div><div class="fld"><label for="vdTA">Téléphone A</label><input id="vdTA" type="tel" inputmode="tel" value="${esc(D0[0].t)}"></div><div class="fld"><label for="vdNB">Chauffeur B</label><input id="vdNB" dir="auto" value="${esc(D0[1].n)}"></div><div class="fld"><label for="vdTB">Téléphone B</label><input id="vdTB" type="tel" inputmode="tel" value="${esc(D0[1].t)}"></div><div class="fld w2"><label for="vdRot">Équipe A en service depuis</label><input type="date" id="vdRot" value="${esc(a0)}"></div></div></div>`);
  if(a.v==='no')return;
  if(a.v==='del'){if((await ask('Retirer ce véhicule ?',`${v.mat}\nSes pleins et interventions sont conservés.`,[['Retirer','yes','red'],['Annuler','no']])).v!=='yes')return;S.veh=S.veh.filter(x=>key(x.mat)!==key(v.mat));save();loadSet();renderAll();return}
  if(isNew){const m=cM(a.vdMat);if(!m){toast('Saisissez le matricule',true);return}if(findVeh(m)){toast('Ce matricule existe déjà',true);return}v.mat=m;S.veh.push(v)}
  if(!isNew&&!S.veh.includes(v)){const x=findVeh(v.mat);if(x)v=x;else S.veh.push(v)}
  siSet(v,a.vdSite||'',today());v.mod=mpVal(a,'vdMod');if(CYL_[v.mod]&&a.vdCyl)v.cyl=+a.vdCyl;else delete v.cyl;v.carb=a.vdCarb;const n=pn(a.vdInt);v.int=n&&n>0?n:null;const pp=x=>{const y=pn(x);return y!=null&&!isNaN(y)&&y>0?y:null};v.cap=pp(a.vdCap);v.cons=pp(a.vdCons);v.seuil=pp(a.vdSeuil);{const vin=(a.vdVin||'').toUpperCase().replace(/\s+/g,'').trim();if(vin)v.vin=vin;else delete v.vin;if(a.vdMec)v.mec=a.vdMec;else delete v.mec;const pl=pp(a.vdPl);if(pl)v.pl=Math.round(pl);else delete v.pl}{const h=nOil(a.vdHuile||'');if(h)v.huile=h;else delete v.huile;const q=pp(a.vdQte);if(q)v.qte=q;else delete v.qte;
    const d=[{n:(a.vdNA||'').trim(),t:telN(a.vdTA)},{n:(a.vdNB||'').trim(),t:telN(a.vdTB)}],nn=d.filter(x=>x.n);if(nn.length)v.drv=d;else delete v.drv;v.cond=nn.map(x=>x.n).join(' / ');
    if(!a.vdRot)delete v.rel;else if(a.vdRot!==a0)setRel(v,a.vdRot,0)}
  save();loadSet();renderAll();if(isNew)okFx('Véhicule ajouté',v.mat);toast(isNew?'Véhicule ajouté':'Fiche mise à jour')}
$('#vAdd').onclick=$('#vhNew').onclick=()=>vehDialog(null);$('#vList').addEventListener('click',e=>{const b=e.target.closest('[data-ev]');if(b)vehDialog(findVeh(b.dataset.ev))});
document.addEventListener('click',e=>{const b=e.target.closest('[data-cyl]');if(!b)return;const[m,n]=b.dataset.cyl.split('|');let v=findVeh(m);if(!canWrite()||v&&!canEdit(v)){toast('Seul le responsable peut modifier cette fiche véhicule',true);return}const sn=snapshot();if(!v){v={mat:m,mod:modOf(m)||'',carb:carbOf(m),int:null};S.veh.push(v)}v.cyl=+n;save();renderAll();cyUp();toast(`${m} : ${n} cylindres`,false,()=>restore(sn))});
const cyVis=()=>{const w=$('#vdCyW');if(!w)return;const g=i=>{const e=$('#'+i);return e?e.value:''},a={};for(const i of['vdModB','vdModBt','vdModM','vdModMt'])a[i]=g(i);w.hidden=!CYL_[mpVal(a,'vdMod')]};
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('#vdMod'))setTimeout(cyVis,0)});
const lst=v=>v.split(',').map(x=>x.trim()).filter(Boolean);
$('#v-set').addEventListener('change',e=>{const t=e.target,s=S.set;
  if(t.id==='sSoc')s.soc=t.value.trim();else if(t.id==='sSta')s.sta=t.value.trim();else if(t.id==='sPrest')s.prest=t.value.trim();else if(t.id==='sCarb')s.carb=t.value;
  else if(['sSaut','sInt','sTol','sT1','sT2','sSeuil','sDj','sDu'].includes(t.id)){const k={sSaut:'saut',sInt:'int',sTol:'tol',sT1:'t1',sT2:'t2',sSeuil:'seuilC',sDj:'dj',sDu:'du'}[t.id],v=pn(t.value);if(v==null||isNaN(v)||v<0){t.value=s[k];toast('Valeur invalide',true);return}s[k]=v}
  else if(t.id==='sPol')s.pol=t.value==='1';else if(t.id==='sHf'){const v=pn(t.value);if(v==null||isNaN(v)||v<0||v>3){t.value=qTx(OILF());toast('Valeur invalide',true);return}s.hf=v}
  else if(t.id==='sPv'){const v=pn(t.value);if(v!=null&&(isNaN(v)||v<500||v>30000)){t.value=s.pv||'';toast('Valeur invalide',true);return}if(v)s.pv=v;else delete s.pv}
  else if(t.id==='sAp1'||t.id==='sAp2'){const v=pn(t.value),A=t.id==='sAp1';if(v==null||isNaN(v)||v<=0||v>5||(A?v>AP2():v<AP1())){t.value=qTx(A?AP1():AP2());toast('Valeur invalide',true);return}s[A?'ap1':'ap2']=v}
  else if(t.id==='sPub'||t.id==='sPubD'||t.id==='sPubN'){const d=$('#sPubD').value;s.pub={on:$('#sPub').value==='1',drv:d!=='0',tel:d==='2',num:$('#sPubN').value==='1'}}
  else if(t.dataset.c){const v=pn(t.value);if(v==null||isNaN(v)||v<=0){t.value=s.prix[t.dataset.c];toast('Prix invalide',true);return}s.prix[t.dataset.c]=v}
  else if(t.id==='sHui'){const l=lst(t.value.toUpperCase());if(l.length)s.huiles=l;mRenderHuis()}
  else if(t.id==='sTyp'){let l=lst(t.value);if(!l.some(isVid))l.unshift('Vidange');s.types=l;mRenderTypes();mSetTyp(typL().includes(mTyp)?mTyp:'Vidange')}
  else return;save();loadSet();if(!fId&&!FF.sta.value)FF.sta.value=s.sta;if(!mId&&!MF.prest.value)MF.prest.value=s.prest;fHints();mHints();renderAll();toast('Réglage enregistré')});
$('#wipe').onclick=async()=>{if(user){toast('Connecté au cloud : l\'effacement général est désactivé. Supprimez les éléments un par un.',true);return}if(!S.fuel.length&&!S.maint.length&&!S.docs.length){toast('Aucune donnée à effacer');return}
  if((await ask('Effacer toutes les données ?',`${S.fuel.length} plein(s), ${S.maint.length} intervention(s) et ${S.docs.length} document(s) seront supprimés de ce téléphone.\nFaites une sauvegarde avant.`,[['Annuler','no','primary'],['Effacer définitivement','yes','red']])).v!=='yes')return;
  const snap=snapshot();S.fuel=[];S.maint=[];S.docs=[];save();loadSet();renderAll();toast('Données effacées',false,()=>{restore(snap);loadSet()})};

/* =============== SYNCHRONISATION CLOUD (Supabase) =============== */
const SB_URL='https://utlwcjwhhtovzsrvutic.supabase.co',SB_KEY='sb_publishable_9nCr6ZihMSBXksIc7jRDog_suo6d6rp';
const KC={mf:'fuel',mm:'maint',mv:'veh',md:'docs',mk:'stock'},KS=['mf','mm','mv','md','mk','ms'];
let pulledOnce=false,sb=null,user=null,role=null,syncing=false,again=false,lastErr='',lastOk=(()=>{try{const t=+localStorage.getItem('fleetMobile.lok');return t?new Date(t):null}catch(e){return null}})(),tSync=null,chan=null;
function sortK(v){if(Array.isArray(v))return v.map(sortK);if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v).sort())if(v[k]!==undefined)o[k]=sortK(v[k]);return o}return v}
const canon=o=>JSON.stringify(sortK(o));
const same=(l,d)=>{if(!l)return d;if(canon(l)===canon(d))return l;for(const k of Object.keys(l))if(!(k in d))delete l[k];return Object.assign(l,d)};
const rid=(k,r)=>k==='mv'?key(r.mat):r.id;
function base(){if(!S.base||typeof S.base!=='object')S.base={};for(const k of KS)if(!S.base[k])S.base[k]={};return S.base}
function canWrite(){return !!user&&role!=='lecture'&&role!=='bloque'}
function canEdit(r){if(!user)return true;if(role==='admin')return true;if(role==='lecture'||role==='bloque')return false;return !r||!r.by||r.by===user.id}
const isNet=e=>!e||!e.code&&/fetch|network|Failed|timeout|Load failed/i.test(String(e.message||e));
function diff(){const up=[],del=[];if(!user)return{up,del};const b=base();
  for(const k of KS){if(k==='ms'){if(role==='admin'&&pulledOnce&&b.ms.main!==canon(S.set))up.push({k,id:'main',r:S.set});continue}
    const ids=new Set();for(const r of S[KC[k]]){const id=rid(k,r);ids.add(id);if(b[k][id]!==canon(r))up.push({k,id,r})}
    for(const id of Object.keys(b[k]))if(!ids.has(id))del.push({k,id})}
  return{up,del}}
function pending(){const d=diff();return d.up.length+d.del.length}
function setPill(){scStat();const p=$('#hSync'),d=$('#hDate');if(!user){p.hidden=true;d.hidden=false;return}p.hidden=false;d.hidden=true;
  const n=pending();let c,t;
  if(syncing){c='run';t='Synchro…'}else if(!navigator.onLine){c='off';t=n?`Hors ligne · ${n}`:'Hors ligne'}
  else if(lastErr){c='off';t='Erreur synchro'}else if(n){c='wait';t=`${n} à envoyer`}else{c='ok';t='À jour'}
  p.className='sync '+c;$('#hSyncT').textContent=t;if(!$('#v-set').hidden)renderAcct()}
function schedule(ms){setPill();if(!user)return;clearTimeout(tSync);tSync=setTimeout(()=>syncNow(),ms??900)}
function revert(o){const b=base(),old=b[o.k][o.id];
  if(o.k==='ms'){if(old)S.set={...DEF.set,...JSON.parse(old)};return}
  const coll=KC[o.k],i=S[coll].findIndex(r=>rid(o.k,r)===o.id);
  if(old){const r=JSON.parse(old);if(i>=0)S[coll][i]=r;else S[coll].push(r)}else if(i>=0)S[coll].splice(i,1)}
async function flush(){const b=base(),{up,del}=diff();let refused=0;
  for(const o of up)if(o.k!=='ms'){if(!o.r.by)o.r.by=user.id;o.r.upd=Date.now()}
  const row=o=>{o.s=canon(o.r);return{kind:o.k,id:o.id,data:JSON.parse(JSON.stringify(o.r)),updated_by:user.email,updated_at:new Date().toISOString()}};
  for(let i=0;i<up.length;i+=200){const ch=up.slice(i,i+200);const{error}=await sb.from('records').upsert(ch.map(row));
    if(!error){for(const o of ch)b[o.k][o.id]=o.s;continue}
    if(isNet(error))throw error;
    for(const o of ch){const{error:e}=await sb.from('records').upsert(row(o));if(!e)b[o.k][o.id]=o.s;else if(isNet(e))throw e;else{revert(o);refused++}}}
  for(const o of del){const{data,error}=await sb.from('records').delete().eq('kind',o.k).eq('id',o.id).select('id');
    if(error){if(isNet(error))throw error;revert(o);refused++;continue}
    if(data&&data.length===0){const{data:still}=await sb.from('records').select('id').eq('kind',o.k).eq('id',o.id);if(still&&still.length){revert(o);refused++;continue}}
    delete b[o.k][o.id]}
  persist();if(refused)toast(`${refused} modification${refused>1?'s':''} refusée${refused>1?'s':''} : réservée${refused>1?'s':''} au responsable`,true)}
async function pull(){let all=[],from=0;
  for(;;){const{data,error}=await sb.from('records').select('kind,id,data').in('kind',KS).range(from,from+999);if(error)throw error;all=all.concat(data||[]);if(!data||data.length<1000)break;from+=1000}
  const b=base(),R={};for(const k of KS)R[k]={};for(const x of all)R[x.kind][x.id]=x.data;
  for(const k of['mf','mm','mv','md','mk']){const coll=KC[k],loc=new Map(S[coll].map(r=>[rid(k,r),r])),out=[];
    for(const[id,d]of Object.entries(R[k])){const l=loc.get(id);if(!l&&b[k][id]!==undefined)continue;const pend=l&&b[k][id]!==undefined&&canon(l)!==b[k][id];out.push(pend?l:same(l,d));loc.delete(id)}
    for(const[id,l]of loc)if(b[k][id]===undefined)out.push(l);
    S[coll]=out;b[k]={};for(const[id,d]of Object.entries(R[k]))b[k][id]=canon(d)}
  const rs=R.ms.main;let setChanged=false;
  if(rs){const pend=role==='admin'&&b.ms.main!==undefined&&canon(S.set)!==b.ms.main;
    if(!pend&&canon(S.set)!==canon({...DEF.set,...rs})){S.set={...DEF.set,...rs,prix:{...DEF.set.prix,...(rs.prix||{})}};setChanged=true}b.ms.main=canon(rs)}
  persist();return setChanged}
async function syncNow(){if(!user||!sb)return;if(syncing){again=true;return}if(!navigator.onLine){setPill();return}
  syncing=true;setPill();
  try{const sc=await pull();pulledOnce=true;ancFix();await flush();renderAll();await phUpload();lastErr='';lastOk=new Date();try{localStorage.setItem('fleetMobile.lok',+lastOk)}catch(e){}
    if(sc){fillSel();mRenderTypes();mRenderHuis();mSetTyp(typL().includes(mTyp)?mTyp:'Vidange')}
    renderAll();if(!$('#v-set').hidden)loadSet();if(!fId&&!FF.mat.value)FF.sta.value=S.set.sta||'';
    if(myMats&&myMats.size===1){const m0=allMats()[0];if(m0&&!fId&&!FF.km.value&&FF.mat.value!==m0){FF.mat.value=m0;fHints()}if(m0&&!mId&&!MF.km.value&&MF.mat.value!==m0){MF.mat.value=m0;mPrefill();mHints()}}
  }catch(e){lastErr=String(e&&e.message||e)}
  finally{syncing=false;setPill();if(again){again=false;schedule(300)}}}
function startRealtime(){try{if(chan)sb.removeChannel(chan);
  chan=sb.channel('fleet-mobile').on('postgres_changes',{event:'*',schema:'public',table:'records'},p=>{const r=(p.new&&p.new.kind)?p.new:p.old;if(r&&(!r.kind||KS.includes(r.kind)))schedule(1500)}).subscribe()}catch(e){}}
const ROLES={admin:'Responsable',saisie:'Saisie (station)',chauffeur:'Chauffeur',lecture:'Lecture seule',bloque:'En attente d\'activation par le responsable'};
function renderAcct(){const a=$('#acct');if(!a)return;
  if(!sb){a.innerHTML='<p class="sub" style="margin:0">Module de synchronisation indisponible.</p>';return}
  if(!user){a.innerHTML=`<div class="acc"><i><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 13 3.5 3.5 0 0 0 6 19z"/></svg></i><span><b>Non connecté</b><small>Les données restent sur ce téléphone uniquement.</small></span></div>
    <p class="sub">Connectez-vous avec le compte créé par le responsable pour partager les données entre les téléphones et les sauvegarder automatiquement.</p>
    <form id="lgF" novalidate><div class="fld"><label for="lgE">E-mail</label><input id="lgE" type="email" autocomplete="username" inputmode="email" autocapitalize="off" spellcheck="false"></div>
    <div class="fld"><label for="lgP">Mot de passe</label><input id="lgP" type="password" autocomplete="current-password"></div>
    <p class="err" id="lgErr" hidden></p><button class="primary" type="submit">Se connecter</button></form>`;
    $('#lgF').onsubmit=login;return}
  const n=pending();
  a.innerHTML=`<div class="acc"><i style="background:var(--grnS);color:var(--grn)"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.5 13 3.5 3.5 0 0 0 6 19z"/><path d="M9 14l2 2 4-4"/></svg></i><span><b>${esc(user.email)}</b><small>${esc(ROLES[role]||role||'')} · ${syncing?'synchronisation en cours':!navigator.onLine?'hors ligne':lastErr?'erreur : '+esc(lastErr.slice(0,80)):n?n+' modification(s) à envoyer':'tout est synchronisé'}${lastOk?' · '+pad(lastOk.getHours())+':'+pad(lastOk.getMinutes()):''}</small></span></div>
    <div class="btns" style="margin-top:0"><button class="btn" type="button" id="sgNow">Synchroniser</button><button class="btn red" type="button" id="sgOut">Se déconnecter</button></div><button class="btn" type="button" id="sgPw" style="margin-top:10px">Changer le mot de passe</button>`;
  $('#sgPw').onclick=pwDialog;$('#sgNow').onclick=()=>syncNow();$('#sgOut').onclick=logout}
async function pwDialog(){let e='';if(!navigator.onLine){toast('Connexion Internet nécessaire',true);return}
  for(;;){const p=ask('Changer le mot de passe',user.email,[['Enregistrer','ok','primary'],['Annuler','no']],`${e?`<p class="err">${esc(e)}</p>`:''}<div class="fld"><label for="pwO">Mot de passe actuel</label><input id="pwO" type="password" autocomplete="current-password"></div>
    <div class="fld"><label for="pwN">Nouveau mot de passe (8 caractères au moins)</label><input id="pwN" type="password" autocomplete="new-password"></div><div class="fld"><label for="pwC">Répétez le nouveau mot de passe</label><input id="pwC" type="password" autocomplete="new-password"></div>
    <label style="display:flex;gap:10px;align-items:center;margin:0 0 14px;font-size:14.5px"><input type="checkbox" id="pwV" style="width:20px;height:20px;min-height:0;padding:0;appearance:auto;-webkit-appearance:checkbox;flex:none">Afficher les mots de passe</label>`);
    $('#pwV').onchange=x=>['#pwO','#pwN','#pwC'].forEach(i=>$(i).type=x.target.checked?'text':'password');
    const a=await p;$('#mdX').innerHTML='';if(a.v!=='ok')return;
    e=!a.pwO?'Saisissez le mot de passe actuel.':a.pwN.length<8?'Le nouveau mot de passe doit avoir au moins 8 caractères.':a.pwN!==a.pwC?'Les deux nouveaux mots de passe sont différents.':a.pwN===a.pwO?'Choisissez un mot de passe différent de l\'actuel.':'';if(e)continue;
    try{const r=await sb.auth.signInWithPassword({email:user.email,password:a.pwO});if(r.error){e=/invalid/i.test(r.error.message)?'Le mot de passe actuel est incorrect.':'Vérification impossible : '+r.error.message;continue}
      const q=await sb.auth.updateUser({password:a.pwN});if(q.error){e=/weak|pwned|leaked/i.test(q.error.message)?'Mot de passe trop facile à deviner : choisissez-en un autre.':'Changement refusé : '+q.error.message;continue}
      toast('Mot de passe changé');return}catch(x){e='Connexion impossible. Réessayez.'}}}
/* ---------- corbeille ---------- */
const TK={mf:'Plein',mm:'Entretien',mv:'Véhicule',md:'Document',mk:'Stock'};
const trLab=(k,d)=>k==='mf'?`${d.mat} · ${d.mnt!=null?fmt(d.mnt)+' DA · ':''}${d.km!=null?fmt(d.km)+' km · ':''}${fd(d.date)}`:k==='mm'?`${d.mat} · ${mLabT(d)} · ${fd(d.date)}`:k==='md'?`${d.mat} · ${dLab(d)}${d.dexp?' · expire le '+fd(d.dexp):''}`:k==='mv'?`${d.mat} · ${modF(d.mod)}`:d.t==='a'?d.nom:`${d.inv?'Inventaire':'Mouvement'} · ${fmt(d.q,1)} · ${fd(d.date)}`;
async function trashDialog(){if(!user||!navigator.onLine){toast('Connexion Internet nécessaire',true);return}if(pending())await syncNow();
  const{data,error}=await sb.from('trash').select('kind,id,data,deleted_at,deleted_email').order('deleted_at',{ascending:false}).limit(300);if(error){toast('Corbeille indisponible : '+error.message,true);return}
  const l=(data||[]).filter(r=>KC[r.kind]&&Date.now()-Date.parse(r.deleted_at)<30*864e5&&!S[KC[r.kind]].some(x=>rid(r.kind,x)===r.id)&&!(r.kind==='mv'&&ancDe(r.id)));
  const nmE=e=>{const u=usrs.find(x=>x.email===e);return u&&u.nom||e||'inconnu'};
  const p=ask('Corbeille',l.length?`${l.length} élément${l.length>1?'s':''} supprimé${l.length>1?'s':''} depuis 30 jours. Ensuite, ils disparaissent définitivement.`:'La corbeille est vide.',[['Fermer','no','primary']],l.map((r,i)=>{const d=new Date(r.deleted_at);return`<div class="vrow"><span><b>${TK[r.kind]}</b><small><bdi>${esc(trLab(r.kind,r.data))}</bdi><br>Supprimé le ${fd(iso(d))} à ${pad(d.getHours())}:${pad(d.getMinutes())} par ${esc(nmE(r.deleted_email))}</small></span><button class="sg" type="button" data-tr="${i}" style="min-height:44px">Restaurer</button></div>`}).join('')+'<div style="height:14px"></div>');
  $('#mdX').onclick=e=>{const b=e.target.closest('[data-tr]');if(!b)return;const r=l[+b.dataset.tr],c=S[KC[r.kind]];if(!canWrite()||(r.kind==='mk'&&!skAdm())){toast('Seul le responsable peut restaurer cet élément',true);return}
    if(!c.some(x=>rid(r.kind,x)===r.id)){c.push(r.data);save();renderAll()}b.disabled=true;b.textContent='Restauré';toast(`${TK[r.kind]} restauré`)};
  await p;$('#mdX').onclick=null}
$('#trB').onclick=trashDialog;
async function login(e){e.preventDefault();const em=$('#lgE').value.trim(),pw=$('#lgP').value,er=$('#lgErr');er.hidden=true;
  if(!em||!pw){er.textContent='Saisissez l\'e-mail et le mot de passe.';er.hidden=false;return}
  if(!navigator.onLine){er.textContent='Connexion Internet nécessaire pour se connecter.';er.hidden=false;return}
  const{data,error}=await sb.auth.signInWithPassword({email:em,password:pw});
  if(error){er.textContent=/invalid/i.test(error.message)?'E-mail ou mot de passe incorrect.':'Connexion impossible : '+error.message;er.hidden=false;return}
  await onUser(data.user,true)}
async function onUser(u,fresh){user=u;if(fresh)vrS(null);let got=false;try{const{data}=await sb.from('profiles').select('role,nom,vehicules,gps').eq('id',u.id).single();if(data&&data.role){role=data.role;got=true;S.gpsOk=!!data.gps;S.myNom=data.nom||'';S.myMats=role==='chauffeur'?(data.vehicules||[]):null}}catch(e){}
  if(!got&&S.roleFor===u.id&&S.role==='chauffeur')S.myMats=S.myMats||[];myMats=role==='chauffeur'||(!got&&S.role==='chauffeur'&&S.roleFor===u.id)?new Set(S.myMats||[]):null;
  if(!got&&S.roleFor!==u.id)S.gpsOk=false;if(!role)role=(S.role&&S.roleFor===u.id)?S.role:'saisie';S.role=role;S.roleFor=u.id;persist();
  loadSet();if(myMats&&!fId&&!FF.km.value)fReset();if(myMats&&!mId&&!MF.km.value)mReset();renderAll();gate(role==='bloque'?'wait':null);if(role==='bloque')return;startRealtime();syncNow();setTimeout(ntKeep,8000);if(goQ){const g=goQ;goQ='';goTo(g)}
  try{const{data}=await sb.from('profiles').select('id,email,nom,role');if(Array.isArray(data)&&data.length){S.nms=Object.fromEntries(data.filter(p=>p.role!=='bloque').map(p=>[p.id,p.nom||p.email]));persist();if(cur==='rep')renderRep()}}catch(e){}}
async function logout(){if(navigator.onLine&&pending())await syncNow();const n=pending();
  if((await ask('Se déconnecter ?',n?`Attention : ${n} modification${n>1?'s':''} pas encore envoyée${n>1?'s':''} au cloud ${n>1?'seront perdues':'sera perdue'}. Connectez-vous à Internet et touchez « Synchroniser » avant de vous déconnecter.`:'Les données seront retirées de ce téléphone (elles restent dans le cloud). L\'e-mail et le mot de passe seront demandés à la prochaine ouverture.',
    n?[['Annuler','no','primary'],['Se déconnecter quand même','yes','red']]:[['Se déconnecter','yes','red'],['Annuler','no']])).v!=='yes')return;
  await signOutWipe();toast('Déconnecté')}
async function initSync(){if(!window.supabase||!window.supabase.createClient){renderAcct();gate('login','Module de connexion indisponible. Vérifiez Internet, puis fermez et rouvrez l\'application.');return}
  try{sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'fleetMobile.auth'}});
    try{sb.auth.onAuthStateChange(ev=>{if(ev==='SIGNED_OUT'&&user)setTimeout(signOutWipe,0)})}catch(e){}
    const{data}=await sb.auth.getSession();if(data&&data.session&&data.session.user)await onUser(data.session.user,false);else{renderAcct();gate('login')}}catch(e){renderAcct();gate('login')}
  addEventListener('online',()=>schedule(300));addEventListener('offline',setPill);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(500)});setInterval(()=>{if(user)schedule(0)},120000);
  $('#hSync').onclick=()=>go('set')}


/* =============== ÉCRAN DE CONNEXION OBLIGATOIRE =============== */
/* fiche publique : lien du QR ouvert sans compte. Le serveur ne renvoie que les champs autorises. */
let pubQ=nm(new URLSearchParams(location.search).get('v')||''),pubT=0;
/* reponse attendue 10 s au plus, puis un second essai par une requete directe : la page ne reste jamais bloquee */
const PUBMS=10000,pubMax=(p,ms)=>{let t;return Promise.race([p,new Promise((_,x)=>{t=setTimeout(()=>x(new Error('delai')),ms)})]).finally(()=>clearTimeout(t))};
async function pubGet(m,slow){if(!navigator.onLine)return{err:1};
  if(sb)try{const{data,error}=await pubMax(sb.rpc('fiche_publique',{p_mat:m}),PUBMS);if(!error&&data)return data}catch(e){}
  if(slow)slow();const c=new AbortController(),t=setTimeout(()=>c.abort(),PUBMS+5000);
  try{const r=await fetch(SB_URL+'/rest/v1/rpc/fiche_publique',{method:'POST',signal:c.signal,cache:'no-store',headers:{apikey:SB_KEY,'content-type':'application/json'},body:JSON.stringify({p_mat:m})});if(!r.ok)return{err:1};return await r.json()||{err:1}}catch(e){return{err:1}}finally{clearTimeout(t)}}
const pubDay=(a,b)=>Math.round((Date.parse(a)-Date.parse(b))/864e5);
/* la reponse du serveur, mise sous la forme attendue par makeA4 */
function pubP(r){const q=r.seuils||{},l=r.vid,n=l?l.next:null;return{soc:r.soc||'SARL M S EL ISRAA',auj:r.auj,t1:q.t1??1000,t2:q.t2??500,dj:q.dj??30,du:q.du??7,num:!!r.num,dvis:!!r.dvis,tvis:!!r.tvis,pc:r.panne?{date:r.panne}:null,R:{huile:{x:r.huile?nOil(r.huile):null},qte:{x:r.qte},int:{x:r.int}},
  D:{v:{mat:r.mat,mod:r.mod,carb:r.carb,cap:r.cap,pl:r.pl,mec:r.mec,vin:r.vin,drv:r.drv,rel:r.rel},ka:{km:r.km,date:r.kmd},st:{lv:l,next:n,rest:n!=null&&r.km!=null?n-r.km:null},mt:r.autre?[{...r.autre,km:null}]:[],
   docs:(r.docs||[]).map(d=>{const x=d.dexp?pubDay(d.dexp,r.auj):null;return{d,n:x,lvl:x==null?0:x<0?4:x===0?3:x<=(q.du??7)?2:x<=(q.dj??30)?1:0}})}}}
/* fiche A4 du visiteur : francais a gauche, arabe a droite */
const GENA={1:'سيارة سياحية',2:'شاحنة',3:'شاحنة صغيرة',4:'حافلة',5:'جرار طرقي',6:'جرار آخر',7:'مركبة خاصة',8:'مقطورة / نصف مقطورة',9:'دراجة نارية'},CARA={Gasoil:'مازوت',Essence:'بنزين','GPL-c':'سيرغاز'},DTA={'Assurance':'التأمين','Contrôle technique':'المراقبة التقنية','Carte grise':'البطاقة الرمادية','Vignette / Taxe':'القسيمة / الرسم'};
const arN=t=>'\u2066'+t+'\u2069',arJ=n=>n===1?'يوم واحد':n===2?'يومان':arN(fmt(n))+' '+(n%100>=3&&n%100<=10?'أيام':n%100>10?'يومًا':'يوم'),arJ2=n=>n===2?'يومين':arJ(n);
/* arabe de la fiche visiteur : IBM Plex Sans Arabic, ligne de base commune avec le francais */
const ARF='PlexArabe,Arial,"Noto Sans Arabic",sans-serif',ARH=2.2,ARB=1.42,arC=new Map();
function arV(t,z,b,c){const id=[t,z,b,c].join('|');if(arC.has(id))return arC.get(id);const k=6,cv=document.createElement('canvas'),x=cv.getContext('2d'),f=`${b?700:500} ${z*k}px ${ARF}`;x.font=f;x.wordSpacing=z*k*.09+'px';cv.width=Math.ceil(x.measureText(t).width)+4*k;cv.height=Math.ceil(z*k*ARH);x.font=f;x.wordSpacing=z*k*.09+'px';x.fillStyle=c;x.direction='rtl';x.textAlign='center';x.fillText(t,cv.width/2,z*k*ARB);
  const o={u:cv.toDataURL('image/png'),w:cv.width/k*.3528,h:cv.height/k*.3528,t,z,b,c};arC.set(id,o);return o}
const arL=()=>Promise.race([Promise.all([500,700].map(w=>document.fonts.load(w+' 20px PlexArabe','بطاقة'))),new Promise(r=>setTimeout(r,5000))]).catch(()=>{});
/* =============== ÉTIQUETTES À COLLER : grande, petite, échéances =============== */
const vfAdd=(doc,vf)=>{if(vf)[['Inter','normal'],['Inter','bold'],['InterX','normal']].forEach(([f,s],i)=>{doc.addFileToVFS(`i${i}.ttf`,vf[i]);doc.addFont(`i${i}.ttf`,f,s)})};
/* une étiquette se dessine en millimètres réels ; g = {s:échelle, x, y} la place sur la page. Même tracé en SVG pour l'aperçu */
function etKit(doc,vf,g,O){const PT=.35278,n2=x=>+x.toFixed(3),X=x=>g.x+x*g.s,Y=y=>g.y+y*g.s,W_={n:560,b:720,x:800};
  const font=(k,z)=>{if(vf)doc.setFont(k==='x'?'InterX':'Inter',k==='b'?'bold':'normal');else doc.setFont('helvetica',k==='n'?'normal':'bold');doc.setFontSize(z)};
  const ari=(t,z,b,c)=>arV(t,z*1.1,b,colH(c)),wd=(t,z,k)=>{t=String(t);if(AR.test(t))return ari(t,z,k!=='n',[0,0,0]).w-1.4;font(k,z);return doc.getTextWidth(t)};
  const box=(x,y,w,h,r,f,s,lw)=>{if(f)doc.setFillColor(...f);if(s){doc.setDrawColor(...s);doc.setLineWidth((lw||.3)*g.s)}doc.roundedRect(X(x),Y(y),w*g.s,h*g.s,r*g.s,r*g.s,f&&s?'FD':f?'F':'S');O.push(`<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${r}" fill="${f?colH(f):'none'}"${s?` stroke="${colH(s)}" stroke-width="${lw||.3}"`:''}/>`)};
  const ring=(x,y,r,f)=>{doc.setFillColor(...f);doc.circle(X(x),Y(y),r*g.s,'F');O.push(`<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(r)}" fill="${colH(f)}"/>`)};
  const pl=(p,c,w)=>{doc.setDrawColor(...c);doc.setLineWidth(w*g.s);doc.setLineCap('round');doc.setLineJoin('round');doc.lines(p.slice(1).map((a,i)=>[(a[0]-p[i][0])*g.s,(a[1]-p[i][1])*g.s]),X(p[0][0]),Y(p[0][1]));O.push(`<polyline points="${p.map(a=>n2(a[0])+','+n2(a[1])).join(' ')}" fill="none" stroke="${colH(c)}" stroke-width="${n2(w)}" stroke-linecap="round" stroke-linejoin="round"/>`)};
  const ico=(l,x,y,r,bg,c)=>{ring(x,y,r,bg);const k=r/3.2;if(l===-1)pl([[x-1.3*k,y],[x+1.3*k,y]],c,.6*k);else if(l==null||l===0)pl([[x-1.4*k,y+.1*k],[x-.35*k,y+1.15*k],[x+1.55*k,y-1.05*k]],c,.55*k);else if(l===1){doc.setDrawColor(...c);doc.setLineWidth(.45*k*g.s);doc.circle(X(x),Y(y),1.75*k*g.s,'S');O.push(`<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(1.75*k)}" fill="none" stroke="${colH(c)}" stroke-width="${n2(.45*k)}"/>`);pl([[x,y-1*k],[x,y],[x+.75*k,y+.45*k]],c,.45*k)}else{pl([[x,y-1.6*k],[x,y+.35*k]],c,.6*k);ring(x,y+1.55*k,.36*k,c)}};
  const tx=(t,x,y,z,k,c,al)=>{t=String(t==null?'':t).replace(/[\u202f\u00a0]/g,' ');if(!t)return 0;c=c||[0,0,0];if(AR.test(t)){const i=ari(t,z,k!=='n',c),w=i.w-1.4,x0=al==='r'?x-w:al==='c'?x-w/2:x;doc.addImage(i.u,'PNG',X(x0-.7),Y(y-i.h*ARB/ARH),i.w*g.s,i.h*g.s,undefined,'FAST');O.push(`<text x="${n2(x0+w/2)}" y="${n2(y)}" font-size="${n2(z*1.1*PT)}" font-weight="${k!=='n'?700:500}" font-family="${esc(ARF)}" fill="${colH(c)}" text-anchor="middle" direction="rtl">${esc(t)}</text>`);return w}
    const w=wd(t,z,k),x0=al==='r'?x-w:al==='c'?x-w/2:x;font(k,z*g.s);doc.setTextColor(...c);doc.text(t,X(x0),Y(y));O.push(`<text x="${n2(x0)}" y="${n2(y)}" font-size="${n2(z*PT)}" font-weight="${W_[k]}" fill="${colH(c)}"${t.length>1?` textLength="${n2(w)}"`:''}>${esc(t.replace(/ $/,'\u00a0'))}</text>`);return w};
  const fit=(t,x,y,z,k,c,mx,al)=>{while(z>3.5&&wd(t,z,k)>mx)z-=.2;return tx(t,x,y,z,k,c,al)};
  const two=(f,a,x,y,w,z,k,c)=>{while(z>3.5&&wd(f,z,k)+wd(a||'',z,k)>w-1.4)z-=.15;tx(f,x,y,z,k,c);if(a)tx(a,x+w,y,z,k,c,'r')};
  /* morceaux [texte, corps, graisse, couleur, blanc avant] centrés sur une ligne */
  const line=(l,x,y,mx)=>{let q=1,L;while((L=l.reduce((t,a)=>t+(a[4]||0)*q+wd(a[0],a[1]*q,a[2]),0))>mx&&q>.4)q-=.03;let p=x-L/2;for(const a of l){p+=(a[4]||0)*q;p+=tx(a[0],p,y,a[1]*q,a[2],a[3])}};
  const qr=(q,x,y,z,c)=>{const n=q.getModuleCount(),u=z/n;let s='';doc.setFillColor(...c);for(let a=0;a<n;a++)for(let b=0;b<n;b++)if(q.isDark(a,b)){let e=b;while(e+1<n&&q.isDark(a,e+1))e++;const w=(e-b+1)*u;doc.rect(X(x+b*u),Y(y+a*u),(w+.02)*g.s,(u+.02)*g.s,'F');s+=`M${n2(x+b*u)} ${n2(y+a*u)}h${n2(w+.02)}v${n2(u+.02)}h-${n2(w+.02)}z`;b=e}O.push(`<path d="${s}" fill="${colH(c)}"/>`)};
  const img=(z,x,y,h)=>{const w=h*z.w/z.h;doc.addImage(z.u,'PNG',X(x),Y(y),w*g.s,h*g.s,'logo'+z.c,'FAST');O.push(`<image href="${z.u}" x="${x}" y="${y}" width="${n2(w)}" height="${h}"/>`);return w};
  return{box,ring,pl,ico,tx,fit,two,line,qr,img,wd}}
const plP=m=>{const p=/^(\d{4,6})[-\s](\d{2,3})[-\s](\d{2})$/.exec(nm(m));return p?p.slice(1):null};
const EBK=[0,0,0],eqr=async(m,l)=>{const q=(await loadLib('qrcode.js','qrcode'))(0,l);q.addData(qrUrl(m));q.make();return q};
const ET={g:{n:'Grande',t:'Porte ou vitre',w:100,h:150},p:{n:'Petite',t:'Cabine',w:100,h:50},e:{n:'Échéances',t:'Pour le chauffeur',w:100,h:150},q:{n:'QR simple',t:'62 × 66 mm, 12 par feuille',w:62,h:66}};
/* sur une étiquette : seulement ce qui est noté pour ce véhicule, jamais la supposition « même modèle » */
const etRef=m=>{const r=vRef(m),o={};for(const k of['huile','qte','int'])o[k]=r[k]&&(r[k].s==='v'||r[k].s==='l'||r[k].s==='c')?r[k]:{x:null};return o},etHuile=m=>etRef(m).huile.x||'';
/* grande : noir pur, lisible sur toute imprimante */
async function etG(K,m,lg){const v=findVeh(m)||{},p=plP(m);K.box(2,2,96,146,4,null,EBK,.7);const w=lg?K.img(lg,7,6.4,12)+2.6:0;K.fit(S.set.soc||'',7+w,12.4,14.2,'x',EBK,85-w);K.fit(FLT+' · '+LIEU,7+w,17,8.8,'b',EBK,85-w);
  K.box(7,22,86,16,3,null,EBK,.9);if(p)K.line([[p[0],32,'x',EBK],[p[1],32,'x',EBK,2.6],[p[2],32,'x',EBK,2.6]],50,34,81);else K.line([[nm(m),32,'x',EBK]],50,34,81);
  K.fit(modF(v.mod)||' ',50,44.4,16,'b',EBK,86,'c');K.qr(await eqr(m,'Q'),16.5,48,67,EBK);
  for(const a of[[[15,124.2],[15,122.2],[16.1,121.1],[18.1,121.1]],[[21.6,121.1],[23.6,121.1],[24.7,122.2],[24.7,124.2]],[[24.7,127.4],[24.7,129.4],[23.6,130.5],[21.6,130.5]],[[18.1,130.5],[16.1,130.5],[15,129.4],[15,127.4]],[[17.4,125.8],[22.3,125.8]]])K.pl(a,EBK,.95);
  K.fit('Scannez pour voir la fiche à jour',28.5,124.3,11,'b',EBK,62);K.tx('امسح الرمز لعرض بطاقة المركبة',28.5,130.2,11.6,'b',EBK);
  const c=[['Carburant','الوقود',carbOf(m).toUpperCase()],v.cap?['Réservoir','الخزان',fmt(v.cap)+' L']:0,etHuile(m)?['Huile','الزيت',etHuile(m)]:0].filter(Boolean),u=96/c.length;K.pl([[2,133.6],[98,133.6]],EBK,.7);
  c.forEach((x,i)=>{if(i)K.pl([[2+u*i,133.6],[2+u*i,148]],EBK,.4);K.line([[x[0]+' · ',7.6,'b',EBK],[x[1],7.6,'b',EBK]],2+u*(i+.5),138.2,u-3);K.fit(x[2],2+u*(i+.5),144.6,14.8,'x',EBK,u-4,'c')})}
async function etP(K,m,lg){const v=findVeh(m)||{},p=plP(m),x=48,w=46.6;K.box(2,2,96,46,4,null,EBK,.7);K.qr(await eqr(m,'M'),6.6,6.75,36.5,EBK);const l=lg?K.img(lg,x,5.4,8)+1.8:0;K.fit(S.set.soc||'',x+l,9.6,10,'x',EBK,w-l);K.fit(FLT+' · '+LIEU,x+l,12.7,6.4,'b',EBK,w-l);
  K.box(x,16.4,w,8.6,2,null,EBK,.6);if(p)K.line([[p[0],16.6,'x',EBK],[p[1],16.6,'x',EBK,1.4],[p[2],16.6,'x',EBK,1.4]],x+w/2,22.8,w-4);else K.line([[nm(m),16.6,'x',EBK]],x+w/2,22.8,w-4);
  K.fit([modF(v.mod),carbOf(m).toUpperCase()].filter(Boolean).join(' · '),x,31.8,10.6,'b',EBK,w);K.fit('Scannez pour la fiche à jour',x,38.4,8.3,'b',EBK,w);K.tx('امسح الرمز لعرض بطاقة المركبة',x,43.6,8.6,'b',EBK)}
/* échéances : les mêmes cartes en couleur que la fiche, sans le paysage */
function etData(m){const D=vhData(m),v={...(D.v||{}),carb:carbOf(m)};delete v.vin;delete v.mec;return{soc:S.set.soc||'',auj:today(),t1:S.set.t1,t2:S.set.t2,dj:S.set.dj,du:S.set.du,pc:panCur(m)||null,dvis:false,R:etRef(m),D:{...D,v}}}
async function etE(K,m,doc){const P=etData(m);P.data=doc;const{C,B}=await makeA4V(m,P),INK=[29,23,48],MUT=[96,89,115],SF=[245,243,248],LN=[214,208,224],WH=[255,255,255],X=5,CW=90,p=plP(m),v=P.D.v,I=matInf(m);K.box(1,1,98,148,4,WH,LN,.25);
  if(p){let q=1;const f=()=>K.wd(p[0],25*q,'x')+K.wd(p[1],20.7*q,'b')+K.wd(p[2],20.7*q,'b')+3.8;while(f()>66&&q>.5)q-=.02;let x=X+K.tx(p[0],X-.2,14.6,25*q,'x',INK)+1.7;x+=K.tx(p[1],x,14.6,20.7*q,'b',MUT);K.tx(p[2],x+2.1,14.6,20.7*q,'b',MUT)}else K.fit(nm(m),X,14.6,25,'x',INK,66);
  {const w=K.fit(modF(v.mod)||'Modèle non renseigné',X,20.8,9.4,'b',INK,40),gk=(/^\d{1,6}[\s-]+([1-9])\d\d/.exec(m)||[])[1],g=[I.g,I.a].filter(Boolean).join(' · ');if(g)K.fit(g,X+w+2,20.8,6.4,'n',MUT,65-w);}
  K.qr(await eqr(m,'M'),74,5.6,21,[20,16,31]);K.line([['Fiche à jour · ',5,'n',MUT],['بطاقة محدّثة',5,'n',MUT]],84.5,29.4,25);
  const A=C.filter(x=>x.l>0),mx=Math.max(0,...A.map(x=>x.l)),nd=C.every(x=>x.l==null),c=P.pc?[3,'En panne depuis le '+fd(P.pc.date),'معطلة منذ '+arN(fd(P.pc.date))]:A.length?[mx,A.length+(A.length>1?' points à surveiller':' point à surveiller'),arP(A.length)]:nd?[null,'Aucune échéance enregistrée','لا توجد مواعيد مسجلة']:[0,'Rien à signaler','لا شيء للمتابعة'];
  {const T=c[0]==null?[[234,231,240],INK,[200,195,212],INK]:[[[218,242,228],[12,84,46],VK[0],WH],[[255,240,210],[107,67,0],[247,179,43],[58,36,0]],[[255,228,212],[140,48,0],VK[2],WH],[VK[3],WH,[222,92,104],WH]][Math.min(3,c[0])];let z=8;const L=()=>7.4+K.wd(c[1],z,'b')+2.4+K.wd(c[2],z,'b')+3.4;while(L()>66&&z>4)z-=.2;K.box(X,24,L(),6.4,3.2,T[0]);K.ico(c[0]===1?2:c[0],X+3.4,27.2,2.1,T[2],T[3]);const q=K.tx(c[1],X+6.8,28.15,z,'b',T[1]);K.tx(c[2],X+6.8+q+2.4,28.15,z,'b',T[1])}
  /* hauteur : les cartes gardent leur taille, l'espace restant se répartit ; trop de lignes = le bas s'efface */
  const D=C.slice(1),xt=D.length>6?D.length-6:0,CR=[];D.slice(0,6).forEach((x,i)=>i%2?CR[CR.length-1].push(x):CR.push([x]));const PF=polOn()?polF(m):{n:null},XT=PF.n!=null?9.8:0;let tk=0;const cH=q=>q.every(z=>!z.r[0])?16.2-1.1*tk:20-1.8*tk,vH=(C[0].r[0]?C[0].p!=null?23.6:20.6:17)+XT;
  let BR=[];for(const x of B){const q=BR[BR.length-1];if(q&&q.length<3)q.push(x);else BR.push([x])}const bh=q=>q.some(z=>z.s)?11.6-.5*tk:9-.4*tk,H=()=>36.6-1.5*tk+2.6+vH+CR.reduce((t,q)=>t+1.8-.5*tk+cH(q),0)+4.6+(BR.length?7-2.2*tk+2+BR.reduce((t,q)=>t+bh(q)+1.4-.3*tk,0):0);if(XT)while(H()>143&&tk<1)tk=Math.min(1,tk+.05);while(BR.length&&H()>143.4)BR.pop();
  const ex=Math.max(0,Math.min(1.6,(143-H())/(CR.length+BR.length+3)));let y=36.6-1.5*tk+ex;
  const ttl=(f,a,md)=>{K.tx(f,X,y,9.4,'b',INK);K.tx(a,X+CW,y,9.4,'b',INK,'r');if(md){const a0=X+K.wd(f,9.4,'b'),b0=X+CW-K.wd(a,9.4,'b');K.fit(md,(a0+b0)/2,y-.1,6.4,'n',MUT,b0-a0-3,'c')}};
  const card=(c,x,w,h)=>{K.box(x,y,w,h,3,SF);const g=2,iw=w-2*g,f=c.l==null?[220,216,230]:VK[c.l],t=c.l==null||c.l===1?c.l===1?[60,38,0]:INK:WH,ti=c.l==null?[238,235,244]:f.map(q=>Math.round(q+(255-q)*.26)),big=c.w,cp=big?0:tk,ph=8.6-.9*cp;K.two(c.f,c.a,x+g,y+3.7,iw,7.3,'b',INK);const q=y+5.4-.3*cp;K.box(x+g,q,iw,ph,2.2,f);K.ico(c.no?-1:c.l===4?3:c.l,x+g+3.7,q+ph/2,2.3,ti,t);
    const sz=big||w>60?6.7:5.5,sw=Math.max(K.wd(c.s[0]||'',sz,'b'),K.wd(c.s[1]||'',sz,'b')),vw=iw-7.4-sw-(big?4:2.8);if(c.no)K.fit(c.v,x+g+7.2,q+ph/2+1.1,8.4,'b',MUT,vw);else K.fit(c.v,x+g+7.2,q+ph/2+(big?1.85:1.55),big?15:w>60?12.4:c.l==null?9.4:10.6,'x',t,vw);if(c.s[0]){K.tx(c.s[0],x+w-g-1.8,q+3.75-.35*cp,sz,'b',t,'r');K.tx(c.s[1],x+w-g-1.8,q+6.95-.65*cp,sz,'b',t,'r')}else K.tx(c.s[1],x+w-g-1.8,q+ph/2+1,sz,'b',MUT,'r');
    let e=q+ph;if(big&&c.p!=null){K.box(x+g,e+1.2,iw,1.6,.8,[227,223,234]);K.box(x+g,e+1.2,Math.max(1.6,iw*Math.min(1,Math.max(0,c.p))),1.6,.8,f);e+=3.4}if(c.r[0])K.two(c.r[0],c.r[1],x+g,e+3.4-.15*cp,iw,6.6,'n',MUT)};
  /* filtres à changer à la prochaine vidange, et compteur des autres */
  const flt=y0=>{const u=(CW-4-2.8)/3,JA=[255,214,120],FU=PF.fu,ka=kmAct(m).km;[['fh','Huile','فلتر الزيت'],['fc','Carburant','فلتر الوقود'],['fa','Air','فلتر الهواء']].forEach(([k,f,a],i)=>{const x=X+2+i*(u+1.4),d=PF.f.includes(k),t=d?WH:INK,cx=x+4,cy=y0+4.7,tx0=x+7.8,w=u-9.4,km=k==='fc'&&FU&&!d;K.box(x,y0,u,9.4,2.2,d?INK:WH,d?INK:LN,.25);K.two(f,a,tx0,y0+3.6,w,6.9,'b',t);
    if(d){K.ico(0,cx,cy,2.6,JA,INK);K.two('Changer','غيّره',tx0,y0+7.7,w,8,'b',JA)}
    else if(km){K.ico(1,cx,cy,2.6,[227,223,234],INK);K.fit('عند '+arN(fmt(FU.lim))+' كم',x+u-1.6,y0+7.2,7.6,'b',INK,w,'r');if(ka!=null){K.box(tx0,y0+8.1,w,.7,.3,[227,223,234]);K.box(tx0,y0+8.1,Math.max(.7,w*Math.min(1,Math.max(0,(ka-FU.km)/(FU.lim-FU.km)))),.7,.3,VK[0])}}
    else if(k==='fh'){K.ico(-1,cx,cy,2.6,[227,223,234],MUT);K.two('Garder','اتركه',tx0,y0+7.7,w,8,'b',MUT)}
    else{K.ring(cx,cy,2.6,VK[1]);K.pl([[cx+.5,cy+.5],[cx+1.4,cy+1.4]],INK,.6);K.ring(cx-.35,cy-.35,1.25,INK);K.ring(cx-.35,cy-.35,.75,VK[1]);K.two('Vérifier','افحصه',tx0,y0+7.7,w,8,'b',INK)}})};
  ttl('Échéances et validité','المواعيد والصلاحية','au '+fd(today()));y+=2.6;card(C[0],X,CW,vH);if(XT)flt(y+vH-10.6);y+=vH;for(const q of CR){y+=1.8-.5*tk+ex;const w=q.length>1?(CW-1.8)/2:CW,h=cH(q);q.forEach((c,i)=>card(c,X+i*(w+1.8),w,h));y+=h}
  y+=3.7;{const l=[[0,'Valide','ساري'],[1,'Bientôt','قريبًا'],[2,'Urgent','عاجل'],[3,'Expiré ou dépassé','منتهي أو متجاوز']];let x=X;for(const[k,a,e]of l){K.box(x,y-1.75,2.1,2.1,.7,VK[k]);x+=3;x+=K.tx(a,x,y,5.6,'n',MUT)+1.2;x+=K.tx(e,x,y,5.6,'n',MUT)+3}if(xt)K.tx(`+ ${xt} autre${xt>1?'s':''}`,X+CW,y+3.2,5.8,'b',INK,'r')}y+=.9;
  if(BR.length){y+=7-2.2*tk+ex;ttl('Le véhicule','المركبة');y+=2;for(const q of BR){const h=bh(q),u=(CW-1.6*(q.length-1))/q.length;q.forEach((c,i)=>{const x=X+i*(u+1.6);K.box(x,y,u,h,2.3,WH,LN,.25);K.two(c.f,c.a,x+1.8,y+3.1,u-3.6,5.7,'n',MUT);K.fit(c.v,x+1.8,y+6.9-.15*tk,8.6,'b',INK,u-3.6);if(c.s)K.fit(c.s,x+1.8,y+9.9-.25*tk,5.7,'n',MUT,u-3.6)});y+=h+1.4-.3*tk+ex}}
  {const t=new Date();K.pl([[X,144],[X+CW,144]],LN,.2);K.fit(`${S.set.soc||''} · ${m} · imprimé le ${fd(iso(t))} à ${pad(t.getHours())}:${pad(t.getMinutes())}`,X,146.9,5.2,'n',MUT,58);K.line([['Scannez : état à jour',5.2,'b',INK]],X+CW-K.wd('Scannez : état à jour',5.2,'b')/2,146.9,30)}}
/* pages : u = imprimante d'étiquettes (une par page, taille exacte), a = feuille A4 autocollante, a5 = deux par A4 */
const ETM={g:{a:[210,297,2,2,.94]},p:{a:[210,297,2,5,1]},e:{a:[210,297,2,2,.94],a5:[297,210,2,1,1.36]}};
async function etPdf(k,mats,pp,nb,svg){if(k==='q'&&!svg)return qrPdf(mats.flatMap(m=>Array(nb).fill(m)));const[,vf]=await Promise.all([arL(),vfL()]);if(!window.jspdf)throw new Error('Module PDF non chargé');const E=ET[k],G=pp==='u'?null:ETM[k][pp],fm=G?[G[0],G[1]]:[E.w,E.h],or=w=>w[0]>w[1]?'landscape':'portrait',doc=new window.jspdf.jsPDF({unit:'mm',format:fm,orientation:or(fm),compress:true});vfAdd(doc,vf);
  let lg=null;try{lg=await ecoLogo('#000000')}catch(e){}const L=mats.flatMap(m=>Array(nb).fill(m)),per=G?G[2]*G[3]:1,O=[];let i=0;
  for(const m of L){if(i&&i%per===0)doc.addPage(fm,or(fm));let g={s:1,x:0,y:0};if(G){const cw=G[0]/G[2],ch=G[1]/G[3],c=i%per%G[2],r=Math.floor(i%per/G[2]);g={s:G[4],x:c*cw+(cw-E.w*G[4])/2,y:r*ch+(ch-E.h*G[4])/2};
      if(i%per===0){doc.setDrawColor(170,170,170);doc.setLineWidth(.1);doc.setLineDashPattern([1.2,1.2],0);for(let a=1;a<G[2];a++)doc.line(a*cw,0,a*cw,G[1]);for(let a=1;a<G[3];a++)doc.line(0,a*ch,G[0],a*ch);doc.setLineDashPattern([],0)}}
    O.length=0;const K=etKit(doc,vf,g,O);await(k==='g'?etG(K,m,lg):k==='p'?etP(K,m,lg):etE(K,m,doc));i++;if(i%12===0)await new Promise(r=>setTimeout(r))}
  if(svg)return`<svg viewBox="0 0 ${E.w} ${E.h}" role="img" aria-label="Aperçu de l'étiquette ${esc(E.n)}" font-family="InterApp,Inter,Arial,sans-serif" style="font-kerning:none;font-feature-settings:'calt' 0;white-space:pre"><rect width="${E.w}" height="${E.h}" rx="4" fill="#fff"/>${O.join('')}</svg>`;
  doc.setProperties({title:'Étiquettes '+E.n+(mats.length===1?' '+mats[0]:''),author:S.set.soc||''});return doc.output('blob')}
let etO=null;
async function etDialog(mats){mats=mats.filter(Boolean);if(!mats.length){toast('Aucun véhicule',true);return}try{etO=etO||JSON.parse(localStorage.getItem('fleetMobile.etq'))}catch(e){}const o=etO={k:'g',pp:'a',...(etO||{}),nb:1};if(!ET[o.k])o.k='g';const one=mats.length===1,chip=(a,v,d)=>`<div class="chs_" data-eg="${d}" style="grid-template-columns:repeat(${a.length},minmax(0,1fr))">${a.map(([k,t])=>`<button type="button" data-et="${d}:${k}"${String(k)===String(v)?' class="on"':''}>${t}</button>`).join('')}</div>`;
  const p=ask('Étiquettes à coller',one?`${mats[0]}${modOf(mats[0])?' · '+modOf(mats[0]):''}`:`${mats.length} véhicules`,[['Partager ou imprimer','sh','primary'],['Enregistrer sur le téléphone','dl'],['Annuler','no']],'<div class="etv" id="etV"></div><div id="etO"></div>'),B=$('#etO');let no=0;$('#modal')._c=2;
  const prev=async()=>{const n=++no,b=$('#etV');if(o.k==='q'){const q=await qrOf(mats[0]).catch(()=>null);if(n===no&&b)b.innerHTML=q?`<div class="etq">${q.createSvgTag({cellSize:4,margin:2,scalable:true})}<b>${esc(mats[0])}</b></div>`:'';return}try{const s=await etPdf(o.k,[mats[0]],'u',1,1);if(n===no&&b)b.innerHTML=s}catch(e){if(n===no&&b)b.innerHTML='<p class="mu_">Aperçu indisponible</p>'}};
  const dr=()=>{if(o.k!=='e'&&o.pp==='a5')o.pp='a';const T=mats.length*o.nb,per=o.pp==='u'?1:o.k==='q'?12:ETM[o.k][o.pp][2]*ETM[o.k][o.pp][3],pg=o.k==='q'?Math.ceil(T/12):Math.ceil(T/per);
    B.innerHTML=`<div class="chs_ et4">${Object.entries(ET).map(([k,e])=>`<button type="button" data-et="k:${k}"${k===o.k?' class="on"':''}>${e.n}<small>${k==='q'?'62 × 66 mm':k==='e'&&o.pp==='a5'&&o.k==='e'?'A5':`${e.w} × ${e.h} mm`}</small></button>`).join('')}</div>${o.k==='q'?'':`<div class="lab">Imprimante</div>${chip(o.k==='e'?[['a5','A4 : 2 grandes'],['a','A4 : 4'],['u','À étiquettes']]:[['a',`Normale (A4, ${o.k==='p'?10:4})`],['u','À étiquettes']],o.pp,'pp')}`}${one?`<div class="lab">Nombre</div>${chip([[1,'1'],[2,'2'],[4,'4'],[10,'10']],o.nb,'nb')}`:''}<p class="mu_" style="margin:0 0 14px">${T} étiquette${T>1?'s':''} · ${pg} ${o.pp==='u'&&o.k!=='q'?'page':'feuille'}${pg>1?'s':''}. À l'impression, choisissez « Taille réelle » (100 %).${o.k==='e'?` Les dates sont celles du ${fd(today())} : réimprimez après chaque renouvellement, vidange ou filtre changé.`:''}</p>`};
  B.onclick=e=>{const b=e.target.closest('[data-et]');if(!b)return;const[g,v]=b.dataset.et.split(':'),k0=o.k;o[g]=g==='nb'?+v:v;if(g==='k'&&v==='e'&&k0!=='e'&&o.pp==='a')o.pp='a5';dr();if(g==='k')prev()};dr();prev();
  const a=await p;no++;if(a.v!=='sh'&&a.v!=='dl')return;try{localStorage.setItem('fleetMobile.etq',JSON.stringify({k:o.k,pp:o.pp}))}catch(e){}toast('Préparation des étiquettes…');
  try{const b=await etPdf(o.k,mats,o.pp,o.nb),n=`etiquettes_${{g:'grandes',p:'petites',e:'echeances',q:'qr'}[o.k]}_${one?key(mats[0]):'vehicules'}.pdf`;if(a.v==='sh')await share(b,n);else{download(b,n);toast('Fichier créé : '+n)}}catch(e){toast(e.message||'Étiquettes impossibles',true)}}
/* polices du PDF : Inter en trois graisses (33 Ko chacune), sinon Helvetica */
let vfC=null;const vfL=()=>vfC||(vfC=Promise.race([Promise.all([500,700,800].map(async w=>{const r=await fetch('fonts/inter-'+w+'.ttf');if(!r.ok)throw 0;const a=new Uint8Array(await r.arrayBuffer());let s='';for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return btoa(s)})),new Promise((_,n)=>setTimeout(n,9000))]).catch(()=>vfC=null));
/* le paysage du haut : toujours au coucher du soleil, avec le dessin du véhicule et le logo */
const VSO={s1:'#4a2a78',s2:'#c4497a',s3:'#ff9a5a',s4:'#ffd796',d1:'#e8925c',d2:'#c4614a',d3:'#8c3f4c',rd:'#4b2a42',rd2:'#5f3950',sun:'#fff0c2',gl:'#ffcf87'},vhC=new Map();
const imL=u=>new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;setTimeout(n,8000);i.src=u});
async function vHero(k,h){const id=k+h.toFixed(1);if(vhC.has(id))return vhC.get(id);const V=390*h/210,cw=1860,ch=Math.round(cw*h/210),cv=document.createElement('canvas'),x=cv.getContext('2d'),mm=cw/210;cv.width=cw;cv.height=ch;
  const D=['cbo','cgl'].map(i=>document.getElementById(i).outerHTML).join('');
  let g=scSvg(V.toFixed(1),+(V-24).toFixed(1),{sx:300,sy:88,sr:15,rx:192}).replace(/<g class="st_"[\s\S]*?<\/g>/,'').replace(/translate\(192 (-?[\d.]+)\) scale\(\.8\)/,(a,t)=>`translate(196 ${(+t+15).toFixed(1)}) scale(.62)`);
  g=g.replace('<svg class="bk_"',`<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${ch}"`).replace('<defs>','<defs>'+D).replace(/<\/svg>$/,`<svg x="197" y="${(V-86.3).toFixed(1)}" width="156" height="63.6" viewBox="0 0 260 106" overflow="visible">${carB(k,'v4')}</svg></svg>`).replace(/var\(--(\w+)\)/g,(a,n)=>VSO[n]||'#888');
  try{x.drawImage(await imL('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(g)),0,0,cw,ch)}catch(e){const q=x.createLinearGradient(0,0,0,ch);q.addColorStop(0,VSO.s1);q.addColorStop(.6,VSO.s2);q.addColorStop(1,VSO.d3);x.fillStyle=q;x.fillRect(0,0,cw,ch)}
  {const q=x.createLinearGradient(0,0,cw*.6,0);q.addColorStop(0,'rgba(48,16,58,.55)');q.addColorStop(.55,'rgba(48,16,58,.36)');q.addColorStop(1,'rgba(48,16,58,0)');x.fillStyle=q;x.fillRect(0,0,cw,ch)}
  const t=Math.max(5.5,10-(76-h)*.3)*mm,s=15*mm,X=14*mm,r=4*mm;x.fillStyle='rgba(255,255,255,.2)';x.beginPath();x.moveTo(X+r,t);x.arcTo(X+s,t,X+s,t+s,r);x.arcTo(X+s,t+s,X,t+s,r);x.arcTo(X,t+s,X,t,r);x.arcTo(X,t,X+s,t,r);x.fill();
  try{const i=await imL(LOGO),z=Math.min(12.5*mm/i.width,12.5*mm/i.height);x.drawImage(i,X+(s-i.width*z)/2,t+(s-i.height*z)/2,i.width*z,i.height*z)}catch(e){}
  const u=cv.toDataURL('image/jpeg',.9);vhC.set(id,u);return u}
/* fiche A4 du visiteur. Chaque trait est écrit deux fois : dans le PDF et dans le SVG montré à l'écran */
const VK=[[22,132,78],[250,190,60],[217,82,10],[198,28,44],[198,28,44]],arP=n=>n===1?'نقطة واحدة للمتابعة':n===2?'نقطتان للمتابعة':arN(n)+(n<=10?' نقاط للمتابعة':' نقطة للمتابعة');
/* logo à l'encre foncée, pour le papier */
const ecL=new Map(),ecoLogo=(k='#1d1730')=>ecL.get(k)||(ecL.set(k,imL(LOGO).then(i=>{const c=document.createElement('canvas'),x=c.getContext('2d');c.height=360;c.width=Math.round(360*i.width/i.height);x.drawImage(i,0,0,c.width,c.height);x.globalCompositeOperation='source-in';x.fillStyle=k;x.fillRect(0,0,c.width,c.height);return{u:c.toDataURL('image/png'),w:c.width,h:c.height,c:k.slice(1)}}).catch(e=>{ecL.delete(k);throw e})),ecL.get(k));
async function makeA4V(m,P){const[,vf]=await Promise.all([arL(),vfL()]);if(!window.jspdf)throw new Error('Module PDF non chargé');
  const doc=P.data||new window.jspdf.jsPDF({unit:'mm',format:'a4',compress:true}),W=210,X=14,CW=182,INK=[29,23,48],MUT=[106,99,125],SF=[245,243,248],LN=[221,216,230],WH=[255,255,255],D=P.D,v=D.v,st=D.st,R=P.R,I=matInf(m),gk=(/^\d{1,6}[\s-]+([1-9])\d\d/.exec(m)||[])[1],PT=.35278;
  if(!P.data)vfAdd(doc,vf);
  const pages=[[]],O=()=>pages[pages.length-1],n2=x=>+x.toFixed(3),W_={n:560,b:720,x:800},font=(k,z)=>{if(vf)doc.setFont(k==='x'?'InterX':'Inter',k==='b'?'bold':'normal');else doc.setFont('helvetica',k==='n'?'normal':'bold');doc.setFontSize(z)};
  const box=(x,y,w,h,r,f,s)=>{if(f)doc.setFillColor(...f);if(s){doc.setDrawColor(...s);doc.setLineWidth(.3)}doc.roundedRect(x,y,w,h,r,r,f&&s?'FD':f?'F':'S');O().push(`<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}" rx="${r}" fill="${f?colH(f):'none'}"${s?` stroke="${colH(s)}" stroke-width=".3"`:''}/>`)};
  const ring=(x,y,r,f)=>{doc.setFillColor(...f);doc.circle(x,y,r,'F');O().push(`<circle cx="${n2(x)}" cy="${n2(y)}" r="${r}" fill="${colH(f)}"/>`)};
  const pl=(p,c,w)=>{doc.setDrawColor(...c);doc.setLineWidth(w);doc.setLineCap('round');doc.setLineJoin('round');doc.lines(p.slice(1).map((a,i)=>[a[0]-p[i][0],a[1]-p[i][1]]),p[0][0],p[0][1]);O().push(`<polyline points="${p.map(a=>n2(a[0])+','+n2(a[1])).join(' ')}" fill="none" stroke="${colH(c)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`)};
  /* coche, montre ou point d'exclamation : l'état se lit aussi sans couleur */
  const ico=(l,x,y,r,bg,c)=>{ring(x,y,r,bg);const k=r/3.2;if(l===-1)pl([[x-1.3*k,y],[x+1.3*k,y]],c,.6*k);else if(l==null||l===0)pl([[x-1.4*k,y+.1*k],[x-.35*k,y+1.15*k],[x+1.55*k,y-1.05*k]],c,.55*k);else if(l===1){doc.setDrawColor(...c);doc.setLineWidth(.45*k);doc.circle(x,y,1.75*k,'S');O().push(`<circle cx="${n2(x)}" cy="${n2(y)}" r="${n2(1.75*k)}" fill="none" stroke="${colH(c)}" stroke-width="${n2(.45*k)}"/>`);pl([[x,y-1*k],[x,y],[x+.75*k,y+.45*k]],c,.45*k)}else{pl([[x,y-1.6*k],[x,y+.35*k]],c,.6*k);ring(x,y+1.55*k,.36*k,c)}};
  const ari=(t,z,b,c)=>arV(t,z*1.1,b,colH(c));
  const wd=(t,z,k,ls)=>{if(AR.test(t))return ari(t,z,k!=='n',INK).w-1.4;font(k,z);return doc.getTextWidth(t)+(ls||0)*(t.length-1)};
  const tx=(t,x,y,z,k,c,al,ls)=>{t=String(t==null?'':t).replace(/[\u202f\u00a0]/g,' ');if(!t)return 0;c=c||INK;if(AR.test(t)){const i=ari(t,z,k!=='n',c),w=i.w-1.4,x0=al==='r'?x-w:al==='c'?x-w/2:x;doc.addImage(i.u,'PNG',x0-.7,y-i.h*ARB/ARH,i.w,i.h,undefined,'FAST');O().push(`<text x="${n2(x0+w/2)}" y="${n2(y)}" font-size="${n2(z*1.1*PT)}" font-weight="${k!=='n'?700:500}" font-family="${esc(ARF)}" fill="${colH(c)}" text-anchor="middle" direction="rtl" word-spacing="${n2(z*1.1*PT*.09)}">${esc(t)}</text>`);return w}
    const w=wd(t,z,k,ls),x0=al==='r'?x-w:al==='c'?x-w/2:x;doc.setTextColor(...c);doc.text(t,x0,y,ls?{charSpace:ls}:undefined);O().push(`<text x="${n2(x0)}" y="${n2(y)}" font-size="${n2(z*PT)}" font-weight="${W_[k]}" fill="${colH(c)}"${ls?` letter-spacing="${ls}"`:t.length>1?` textLength="${n2(w)}"`:''}>${esc(t.replace(/ $/,'\u00a0'))}</text>`);return w};
  const fit=(t,x,y,z,k,c,mx,al,ls)=>{while(z>5.5&&wd(t,z,k,ls)>mx)z-=.4;return tx(t,x,y,z,k,c,al,ls)};
  const two=(f,a,x,y,w,z,k,c)=>{while(z>5.5&&wd(f,z,k)+wd(a||'',z,k)>w-2.5)z-=.3;tx(f,x,y,z,k,c);if(a)tx(a,x+w,y,z,k,c,'r')};
  /* ---- contenu ---- */
  const lv=st.lv,r=st.rest,C=[];let vd;
  if(st.next!=null){const l=r==null?null:r<=0?3:r<=P.t2?2:r<=P.t1?1:0,p=lv&&lv.km!=null&&D.ka.km!=null&&st.next>lv.km?(D.ka.km-lv.km)/(st.next-lv.km):null;vd={v:fmt(st.next)+' km',l,p,s:l==null?['Prévue','مبرمج']:[['À jour','في الموعد'],['Proche','قريب'],['Urgente','عاجل'],['À faire','حان الموعد']][l],r:r==null?['Compteur inconnu','العداد غير معروف']:r<0?['Dépassée de '+fmt(-r)+' km','تجاوز بـ '+arN(fmt(-r))+' كم']:['Reste '+fmt(r)+' km','الباقي '+arN(fmt(r))+' كم']}}
  else if(lv&&lv.pdate){const n=pubDay(lv.pdate,P.auj),l=n<=0?3:n<=P.du?2:n<=P.dj?1:0;vd={v:fd(lv.pdate),l,s:[['À jour','في الموعد'],['Proche','قريب'],['Urgente','عاجل'],['À faire','حان الموعد']][l],r:n<0?['Dépassée de '+jT(-n),'تجاوز بـ '+arJ2(-n)]:['Reste '+jT(n),'الباقي '+arJ(n)]}}
  else vd={v:'Non enregistrée',l:null,no:1,s:['','غير مسجل'],r:['','']};
  C.push({f:'Prochaine vidange',a:'تغيير الزيت القادم',...vd,w:1});
  const FEM=/^(Assurance|Carte|Vignette)/,add=x=>{if(typeof x==='string'){const e=FEM.test(x)?'e':'';C.push({f:x,a:DTA[x],v:'Non enregistré'+e,l:null,no:1,s:['','غير مسجل'],r:['','']});return}
    const d=x.d,n=x.n,l=x.lvl,e=FEM.test(d.type)?'e':'',sb=[d.ref&&'N° '+d.ref,d.org,d.dem&&'Délivré le '+fd(d.dem)].filter(Boolean).join(' · ');
    C.push(n==null?{f:dLab(d),a:DTA[d.type],v:'Enregistré'+e,l:null,s:['Sans date de fin','بدون تاريخ نهاية'],r:d.type==='Carte grise'?['Rien à renouveler','لا يحتاج إلى تجديد']:['',''],sb}
      :{f:dLab(d),a:DTA[d.type],v:fd(d.dexp),l,s:[['Valide','ساري'],['À renouveler','يجدد قريبًا'],['Urgent','عاجل'],['Expire ce jour','ينتهي اليوم'],['Expiré'+e,'منتهي']][l],r:n<0?['Depuis '+jT(-n),'منذ '+arJ2(-n)]:n===0?["Aujourd'hui",'اليوم']:['Reste '+jT(n),'الباقي '+arJ(n)],sb})};
  for(const t of['Assurance','Contrôle technique','Vignette / Taxe','Carte grise']){const a=D.docs.filter(x=>x.d.type===t);a.length?a.forEach(add):add(t)}D.docs.filter(x=>!DT.includes(x.d.type)||x.d.type==='Autre').forEach(add);
  /* cases du bas : trois par ligne, la dernière ligne occupe toute la largeur */
  const B=[];const b=(f,a,val,sub,w)=>B.push({f,a,v:val,s:sub||'',w:w||1});
  b('Compteur','العداد',D.ka.km!=null?fmt(D.ka.km)+' km':'Non enregistré',D.ka.km!=null&&D.ka.date?'au '+fd(D.ka.date):'');
  b('Dernière vidange','آخر تغيير للزيت',lv?lv.km!=null?fmt(lv.km)+' km':fd(lv.date):'Non enregistrée',lv&&lv.km!=null?'le '+fd(lv.date):'');
  {const h=[R.huile.x,R.qte.x!=null?fmt(R.qte.x,R.qte.x%1?1:0)+' L':''].filter(Boolean).join(' · ');if(h||R.int.x)b('Huile moteur','زيت المحرك',h||'—',R.int.x?'tous les '+fmt(R.int.x)+' km':'')}
  if(v.carb)b('Carburant','الوقود',v.carb);if(v.cap)b('Réservoir','سعة الخزان',fmt(v.cap)+' L');if(v.pl)b('Places assises','عدد المقاعد',String(v.pl));if(v.mec)b('1re mise en circulation','أول استعمال',fd(v.mec));if(v.vin)b('N° de châssis','رقم الهيكل',v.vin,'',2);
  if(P.data)return{C,B};
  const BR=[];for(const x of B){const q=BR[BR.length-1];if(q&&q.n+x.w<=3){q.n+=x.w;q.push(x)}else{const a=[x];a.n=x.w;BR.push(a)}}
  {const l=P.dvis?drvL(v):[];if(l.length){const t=l.length>1?rotAt(v,today()):null,a=l.map(d=>({f:l.length>1?'Chauffeur '+'AB'[d.i]:'Chauffeur',a:l.length>1?'السائق '+'أب'[d.i]:'السائق',v:d.n,s:[P.tvis&&telF(telN(d.t)),t?d.i===t.w?"en service jusqu'au "+fd(t.next):'en repos, reprise le '+fd(t.next):''].filter(Boolean).join(' · '),w:1}));a.n=a.length;BR.push(a)}}
  /* ---- place disponible : le paysage se réduit d'abord, puis les cartes ---- */
  const CR=[];C.slice(1).forEach((x,i)=>i%2?CR[CR.length-1].push(x):CR.push([x]));const LIM=283,cH=(q,k)=>28.7-4*k-(q.every(z=>!z.r[0])?4.6-.8*k:0)+(q.some(z=>z.sb)?3.4:0),vH=k=>C[0].r[0]?32.3-3*k-(C[0].p==null?2.6:0):28.7-4.6-3*k,need=k=>41.5+12.9+vH(k)+CR.reduce((t,q)=>t+3.3+cH(q,k),0)+6.6+12.4+BR.reduce((t,q)=>t+2.4+(q.some(z=>z.s)?17.8:14),0)-2.4;
  let k=0,Y=Math.min(68,LIM-need(0));if(Y<54){k=Math.min(1,(54-Y)/(need(0)-need(1)));Y=Math.max(52,LIM-need(k))}Y=Math.min(68,Y);const ECO=!!P.eco;if(ECO){Y=30;k=Math.max(0,Math.min(1,(Y+need(0)-LIM)/(need(0)-need(1))))}
  if(ECO){const h=14;let w=0;try{const z=await ecoLogo();w=h*z.w/z.h;doc.addImage(z.u,'PNG',X,11,w,h,undefined,'FAST');O().push(`<image href="${z.u}" x="${X}" y="11" width="${n2(w)}" height="${h}"/>`);w+=4.5}catch(e){}
    fit(P.soc,X+w,17.2,13,'b',INK,85);tx(FLT+' · '+LIEU,X+w,22.3,8.8,'n',MUT);tx('Fiche du véhicule',W-X,17.2,13,'b',INK,'r');tx('بطاقة المركبة',W-X,22.9,10.5,'b',INK,'r');
    doc.setDrawColor(...INK);doc.setLineWidth(.5);doc.line(X,29,W-X,29);O().push(`<path d="M14 29H196" stroke="${colH(INK)}" stroke-width=".5"/>`)}else{
  const hh=Y+8,hero=await vHero(carK(m,v.mod||null),hh);doc.addImage(hero,'JPEG',0,0,W,hh,undefined,'FAST');O().push(`<image href="${hero}" x="0" y="0" width="210" height="${n2(hh)}" preserveAspectRatio="none"/>`);
  {const t=Math.max(5.5,10-(68-Y)*.3);fit(P.soc,33,t+6.6,13,'b',WH,75);tx(FLT+' · '+LIEU,33,t+11.6,8.8,'n',WH);const z=(t+15+Y)/2;tx('Fiche du véhicule',X,z+.6,Y<58?18:22,'x',WH,'',-.1);tx('بطاقة المركبة',X,z+(Y<58?8.2:9.6),Y<58?14.5:17,'b',WH)}
  doc.setFillColor(...WH);doc.roundedRect(0,Y,W,40,9,9,'F');O().push(`<rect x="0" y="${n2(Y)}" width="210" height="40" rx="9" fill="#fff"/>`);doc.rect(0,Y+20,W,30,'F');
  }
  /* matricule, modèle, résumé, QR */
  {const p=/^(\d{4,6})[-\s](\d{2,3})[-\s](\d{2})$/.exec(nm(m)),y=Y+18;if(p){let x=X+tx(p[1],X-.4,y,37,'x',INK,'',-.32);x+=2.6;x+=tx(p[2],x,y,30.5,'b',MUT,'',-.22);tx(p[3],x+3.2,y,30.5,'b',MUT,'',-.22)}else fit(m,X,y,37,'x',INK,135);
   const w=fit(modF(v.mod)||'Modèle non renseigné',X,Y+27,13,'b',INK,110),g=[I.g,!v.mec&&I.a].filter(Boolean).join(' · ');if(g){const a=GENA[gk]||'';fit(g+(a?' · ':''),X+w+3.5,Y+27,9,'n',MUT,130-w)&&a&&tx(a,X+w+3.5+Math.min(wd(g+' · ',9,'n'),130-w),Y+27,9,'n',MUT)}}
  {const q=await qrOf(m),n=q.getModuleCount(),z=28,c=z/n,x=W-X-z-1,y=Y+7;let s='';doc.setFillColor(20,16,31);for(let a=0;a<n;a++)for(let e=0;e<n;e++)if(q.isDark(a,e)){doc.rect(x+e*c,y+a*c,c+.02,c+.02,'F');s+=`M${n2(x+e*c)} ${n2(y+a*c)}h${n2(c+.02)}v${n2(c+.02)}h-${n2(c+.02)}z`}O().push(`<path d="${s}" fill="#14101f"/>`);const t='Fiche à jour · ',a='بطاقة محدّثة',w=wd(t,7.4,'n')+wd(a,7.4,'n');tx(t,x+z/2-w/2,y+z+4,7.4,'n',MUT);tx(a,x+z/2+w/2,y+z+4,7.4,'n',MUT,'r')}
  {const A=C.filter(x=>x.l>0),mx=Math.max(0,...A.map(x=>x.l)),nd=C.every(x=>x.l==null),c=P.pc?[3,'En panne depuis le '+fd(P.pc.date),'معطلة منذ '+arN(fd(P.pc.date))]:A.length?[mx,A.length+(A.length>1?' points à surveiller':' point à surveiller'),arP(A.length)]:nd?[null,'Aucune échéance enregistrée','لا توجد مواعيد مسجلة']:[0,'Rien à signaler','لا شيء للمتابعة'];
   const S=c[0]==null?[[234,231,240],INK,[200,195,212],INK]:[[[218,242,228],[12,84,46],VK[0],WH],[[255,240,210],[107,67,0],[247,179,43],[58,36,0]],[[255,228,212],[140,48,0],VK[2],WH],[VK[3],WH,[222,92,104],WH]][Math.min(3,c[0])],y=Y+32.6,z=10.5,w=11.3+wd(c[1],z,'b')+4+wd(c[2],z,'b')+5;box(X,y,w,8.8,4.4,S[0]);ico(c[0]===1?2:c[0],X+5,y+4.4,2.9,S[2],S[3]);const q=tx(c[1],X+10.3,y+5.75,z,'b',S[1]);tx(c[2],X+10.3+q+4,y+5.75,z,'b',S[1])}
  /* échéances */
  const pg=h=>{if(y+h<=LIM+.1)return;doc.addPage();pages.push([]);y=16},ttl=(f,a)=>{tx(f,X,y,12,'b',INK);tx(a,W-X,y,12,'b',INK,'r')};
  const card=(c,x,y,w,h)=>{box(x,y,w,h,5,SF);const g=3.6,iw=w-2*g,f=c.l==null?[220,216,230]:VK[c.l],t=c.l==null||c.l===1?c.l===1?[60,38,0]:INK:WH,ti=c.l==null?[238,235,244]:f.map(q=>Math.round(q+(255-q)*.26)),big=c.w,ph=11.6-k;let q=y+5.6-.5*k;two(c.f,c.a,x+g,q,iw,9.8,'b',INK);if(c.sb){q+=3.4;fit(c.sb,x+g,q,7.4,'n',MUT,iw)}
    q+=2.5-.5*k;box(x+g,q,iw,ph,3.2,f);ico(c.no?-1:c.l===4?3:c.l,x+g+5.2,q+ph/2,3.2,ti,t);const sw=Math.max(wd(c.s[0],9.3,'b'),wd(c.s[1],9.3,'b'));if(c.no)fit(c.v,x+g+10.7,q+ph/2+1.6,12,'b',MUT,iw-10.7-sw-5);else fit(c.v,x+g+10.7,q+ph/2+(big?2.3:2),big?18:15,'x',t,iw-10.7-sw-5,'',-.05);if(c.s[0]){tx(c.s[0],x+w-g-3,q+4.9-.5*k,9.3,'b',t,'r');tx(c.s[1],x+w-g-3,q+9.2-.5*k,9.3,'b',t,'r')}else tx(c.s[1],x+w-g-3,q+ph/2+1.4,9.3,'b',MUT,'r');q+=ph;
    if(big&&c.p!=null){{box(x+g,q+1.4,iw,2.2,1.1,[227,223,234]);box(x+g,q+1.4,Math.max(2.2,iw*Math.min(1,Math.max(0,c.p))),2.2,1.1,f)}q+=3.4}if(c.r[0])two(c.r[0],c.r[1],x+g,q+4.6-.8*k,iw,8.7,'n',MUT)};
  let y=Y+41.5+9;ttl('Échéances et validité','المواعيد والصلاحية');y+=3.9;{const h=vH(k);card(C[0],X,y,CW,h);y+=h}
  for(const q of CR){const h=cH(q,k);y+=3.3;pg(h);const w=q.length>1?(CW-3.3)/2:CW;q.forEach((c,i)=>card(c,X+i*(w+3.3),y,w,h));y+=h}
  y+=4.4;{let x=X;for(const[l,a,e]of[[0,'Valide','ساري'],[1,'Bientôt','قريبًا'],[2,'Urgent','عاجل'],[3,'Expiré ou dépassé','منتهي أو متجاوز']]){box(x,y-2.6,3.2,3.2,1,VK[l]);x+=4.8;x+=tx(a,x,y,8,'n',MUT)+2;x+=tx(e,x,y,8,'n',MUT)+6}}y+=2.2;
  /* le véhicule */
  pg(30);y+=pages.length>1&&y<20?4:8.5;ttl('Le véhicule','المركبة');y+=3.9;
  for(const q of BR){const s=q.some(z=>z.s),h=s?17.8:14;pg(h);let x=X;const u=(CW-2.4*(q.length-1))/q.n;for(const c of q){const w=u*c.w;box(x,y,w,h,3.8,WH,LN);two(c.f,c.a,x+3,y+4.8,w-6,8.2,'n',MUT);fit(c.v,x+3,y+(c.s&&AR.test(c.v)?9.7:10.3),11.5,'b',INK,w-6);if(c.s)fit(c.s,x+3,y+14.6,8.2,'n',MUT,w-6);x+=w+2.4}y+=h+2.4}
  /* pied de page */
  {const t=new Date(),a=`${P.soc} · ${m} · données au ${fd(P.auj||iso(t))} à ${pad(t.getHours())}:${pad(t.getMinutes())}`,ref='Réf. FV-'+key(m)+'-'+today().replace(/-/g,''),all=pages.slice(),n=all.length;all.forEach((o,i)=>{doc.setPage(i+1);pages.length=0;pages.push(o);doc.setDrawColor(...LN);doc.setLineWidth(.3);doc.line(X,285,W-X,285);o.push(`<path d="M14 285H196" stroke="${colH(LN)}" stroke-width=".3"/>`);fit(a,X,289.6,7.8,'n',MUT,115);tx(ref+' · Page '+(i+1)+' / '+n,W-X,289.6,7.8,'n',MUT,'r')});P.svg=all.map((o,i)=>`<svg class="a4p" viewBox="0 0 210 297" role="img" aria-label="Fiche A4, page ${i+1}" font-family="InterApp,Inter,Arial,sans-serif" style="font-kerning:none;font-feature-settings:'calt' 0;white-space:pre"><rect width="210" height="297" fill="#fff"/>${o.join('')}</svg>`).join('')}
  doc.setProperties({title:'Fiche véhicule '+m,author:P.soc});return doc.output('blob')}
let pubPdf=null,pubN=0;
async function pubSheet(r){const P=pubP(r),E={...P,eco:1},id='e'+Date.now();await makeA4V(r.mat,P);
  /* version papier préparée juste après l'affichage */
  const j=pubPdf=new Promise(y=>setTimeout(y,80)).then(()=>makeA4V(r.mat,E)).then(b=>{const e=document.getElementById(id);if(e)e.innerHTML=E.svg;return{b,n:`fiche_vehicule_${key(r.mat)}_${today().replace(/-/g,'')}.pdf`}});j.catch(()=>{});
  return`<div class="a4s" data-pub="z">${P.svg}</div><div class="a4e" id="${id}" aria-hidden="true"></div><div class="sc2 a4k"><button class="btn primary" type="button" data-pub="p">Télécharger le PDF · تحميل</button><button class="btn" type="button" data-pub="z" id="pubZ">Agrandir</button></div><button type="button" class="lgx_" translate="no" data-lg="x"></button>`}
async function pubShow(){const b=$('#pub'),x=$('#pubX'),m=pubQ,top=s=>`<div class="ptop"><span class="lg"><img src="${LOGO}" alt=""></span><div><b>${esc(s||'EL ISRAA Flotte')}</b><small>Fiche du véhicule</small></div></div>`,bt=(re)=>`<div class="sc2">${re?'<button class="btn" type="button" data-pub="r">Réessayer</button>':''}<button class="btn" type="button" data-pub="l">Personnel : se connecter</button></div>`;
  b.hidden=false;const no=++pubN,wait=t=>{if(no===pubN&&!x.dataset.ok&&!b.hidden)x.innerHTML=top()+`<div class="hero vh"><small role="status">${t}</small><div class="vt">${pM(m)}</div></div>`+bt()},fail=(t,d)=>{x.innerHTML=top()+`<div class="hero vh"><small>${t}</small><div class="vt">${pM(m)}</div></div><div class="empty">${d}</div>`+bt(true)};wait('Recherche…');
  const r=await pubGet(m,()=>wait('Connexion lente, nouvel essai…'));if(no!==pubN)return;if(user||!pubQ){pubHide();return}
  if(r.ferme){pubHide();const e=$('#gErr');e.textContent='Cette fiche est réservée aux comptes de la société.';e.hidden=false;return}
  if(r.ok){const sg=JSON.stringify(r);if(x.dataset.ok!==sg){let h='';try{h=await pubMax(pubSheet(r),25000)}catch(e){}if(no!==pubN)return;if(user||!pubQ){pubHide();return}if(h){x.innerHTML=h+bt();x.dataset.ok=sg}else if(!x.dataset.ok)fail('Connexion trop lente',"La fiche n'a pas pu être affichée. Touchez « Réessayer ».")}}
  else if(r.err){if(!x.dataset.ok)navigator.onLine?fail('Pas de réponse',"Le réseau est trop faible. Touchez « Réessayer »."):fail('Connexion Internet nécessaire',"La fiche n'a pas pu être chargée.")}
  else x.innerHTML=top()+`<div class="hero vh"><small>Véhicule non enregistré</small><div class="vt">${pM(m)}</div></div><div class="empty">Aucune fiche pour ce matricule.</div>`+bt();
  clearTimeout(pubT);pubT=setTimeout(()=>{if(!b.hidden&&!document.hidden)pubShow()},60000)}
function pubHide(){$('#pub').hidden=true;pubQ='';clearTimeout(pubT)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!$('#pub').hidden)pubShow()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-pub]');if(!b)return;const k=b.dataset.pub;if(k==='r')pubShow();else if(k==='p'){if(pubPdf&&!b.disabled){b.disabled=true;pubPdf.then(f=>{download(f.b,f.n);toast('Fiche téléchargée · تم التحميل')}).catch(()=>toast('PDF impossible',true)).finally(()=>setTimeout(()=>{b.disabled=false},1200))}}else if(k==='z'){const a=$('.a4s'),z=a.classList.toggle('z'),t=$('#pubZ');t.textContent=z?'Réduire':'Agrandir';if(z&&b===a){const q=a.getBoundingClientRect(),f=(e.clientX-q.left)/q.width;a.scrollLeft=a.scrollWidth*f-q.width/2}}else{pubHide();setTimeout(()=>{try{$('#gE').focus()}catch(x){}},60)}});
function gate(st,msg){const g=$('#gate');g.hidden=!st;if(!st)pubHide();else if(st==='login'&&pubQ&&!user)pubShow();document.documentElement.style.overflow=st?'hidden':'';pcSet();if(!st){scn();return}
  $('#gSoc').textContent=S.set.soc||'Gestion de flotte';$('#gLoad').hidden=st!=='load';$('#gIn').hidden=st!=='login';$('#gWait').hidden=st!=='wait';
  if(st==='login'){const e=$('#gErr');e.hidden=!msg;e.textContent=msg||'';if($('#pub').hidden)setTimeout(()=>{const i=$('#gE').value?$('#gP'):$('#gE');try{i.focus()}catch(x){}},120)}
  if(st==='wait')$('#gWm').textContent=`Le compte ${user&&user.email||''} n'est pas encore activé. Demandez au responsable de vous donner un rôle (Réglages › Comptes et chauffeurs), puis touchez « Vérifier à nouveau ».`}
$('#gEye').onclick=()=>{const p=$('#gP'),v=p.type==='password';p.type=v?'text':'password';$('#gEye').textContent=v?'Masquer':'Afficher';p.focus()};
$('#gE').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#gP').focus()}});
$('#gF').addEventListener('submit',async e=>{e.preventDefault();const em=$('#gE').value.trim(),pw=$('#gP').value,er=$('#gErr'),bt=$('#gGo');er.hidden=true;
  const fail=m=>{er.textContent=m;er.hidden=false};
  if(!sb)return fail('Module de connexion indisponible. Vérifiez Internet, puis fermez et rouvrez l\'application.');
  if(!em||!pw)return fail('Saisissez l\'e-mail et le mot de passe.');
  if(!navigator.onLine)return fail('Connexion Internet nécessaire pour se connecter la première fois.');
  bt.disabled=true;bt.textContent='Connexion…';
  try{const{data,error}=await sb.auth.signInWithPassword({email:em,password:pw});
    if(error)return fail(/invalid/i.test(error.message)?'E-mail ou mot de passe incorrect.':'Connexion impossible : '+error.message);
    $('#gP').value='';await onUser(data.user,true)}
  catch(x){fail('Connexion impossible : '+(x&&x.message||x))}finally{bt.disabled=false;bt.textContent='Se connecter'}});
$('#gRe').onclick=async()=>{if(!navigator.onLine){toast('Connexion Internet nécessaire',true);return}role=null;await onUser(user,false);if(role==='bloque')toast('Toujours en attente d\'activation',true)};
$('#gOut').onclick=()=>signOutWipe();
async function signOutWipe(){vrS(null);if(user)await ntDrop();const u=user;user=null;role=null;pulledOnce=false;myMats=null;clearTimeout(tSync);
  try{if(chan)sb.removeChannel(chan)}catch(e){}chan=null;try{if(sb&&u)await sb.auth.signOut({scope:'local'})}catch(e){}
  S.fuel=[];S.maint=[];S.veh=[];S.docs=[];S.stock=[];S.rqD=null;rqD=null;S.base=null;S.myMats=null;S.myNom='';S.role=null;S.roleFor=null;S.gpsOk=false;lastOk=null;try{localStorage.removeItem('fleetMobile.lok')}catch(e){}persist();
  try{await PH.clear()}catch(e){}phU.clear();usrs=[];usrLoaded=false;
  fReset();mReset();loadSet();renderAll();setPill();go('home');gate('login')}

/* =============== APPARENCE =============== */
const THK='fleetMobile.theme';
function applyTheme(c){const r=document.documentElement;let t=c;if(c!=='light'&&c!=='dark')try{t=scNow()==='nuit'?'dark':'light'}catch(e){t='light'}r.dataset.theme=t;
  const cs=document.querySelector('meta[name=color-scheme]');if(cs)cs.content=t==='light'?'only light':t==='dark'?'only dark':'light dark';
  try{scn()}catch(e){}
  $$('#thm button').forEach(b=>b.classList.toggle('on',b.dataset.t===(c||'auto')));setTimeout(diag,50)}
function diag(){const d=$('#diag');if(!d)return;const ua=navigator.userAgent,cv=(ua.match(/Chrome\/(\d+)/)||[])[1]||'?',sb=(ua.match(/SamsungBrowser\/([\d.]+)/)||[])[1];
  const r=document.documentElement,cs=getComputedStyle(r).colorScheme,bg=getComputedStyle(document.body).backgroundColor,mm=matchMedia('(prefers-color-scheme: dark)').matches,ld=CSS.supports('color','light-dark(#fff,#000)');
  d.textContent=`v8.6 · ${sb?'Samsung '+sb:'Chrome '+cv} · choix ${theme} · attr ${r.dataset.theme||'-'} · cs ${cs} · tel ${mm?'nuit':'jour'} · fond ${bg} · ld ${ld?'oui':'non'} · ${matchMedia('(display-mode: standalone)').matches?'appli':'navigateur'}`}
let theme='auto';try{if(!localStorage.getItem('fleetMobile.v61')){localStorage.removeItem(THK);localStorage.setItem('fleetMobile.v61','1')}theme=localStorage.getItem(THK)||'auto'}catch(e){}
setTimeout(()=>applyTheme(theme),0);
try{matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>applyTheme(theme))}catch(e){}
$('#thm').onclick=e=>{const b=e.target.closest('button');if(!b)return;theme=b.dataset.t;try{localStorage.setItem(THK,theme)}catch(x){}applyTheme(theme);toast(theme==='dark'?'Mode sombre activé':theme==='light'?'Mode clair activé':'Le fond suit le paysage')};
function renderSpark(){const J=['D','L','M','M','J','V','S'],d=new Date(),days=[];
  for(let i=6;i>=0;i--){const x=new Date(d);x.setDate(d.getDate()-i);const k=iso(x);days.push({k,j:J[x.getDay()],f:sum(S.fuel.filter(r=>r.date===k),r=>r.mnt),m:sum(S.maint.filter(r=>r.date===k),r=>r.cout)})}
  const mx=Math.max(1,...days.map(x=>x.f+x.m));
  $('#hSpark').innerHTML=days.map((x,i)=>{const h=Math.round((x.f+x.m)/mx*44);return`<div title="${fd(x.k)} : ${fmt(x.f+x.m)} DA"><i class="${x.f+x.m?'f':''}${i===6?' on':''}" style="height:${Math.max(3,h)}px"></i><small>${x.j}</small></div>`}).join('')}
/* =============== DESIGN 6 : matricule, véhicules, paysage =============== */
/* le tiret reste dans le texte (copie, lecteurs d'écran) mais ne s'affiche pas */
const pM=m=>{const t=nm(m),x=/^(\d{4,6})[-\s](\d{2,3})[-\s](\d{2})$/.exec(t);return x?`<span class="pl"><span>${x[1]}</span><s>-</s><var>${x[2]}</var><s>-</s><var>${x[3]}</var></span>`:`<span class="pl"><span>${esc(m)}</span></span>`};
/* matricule tapé sans tirets : on reprend celui de la liste, sinon 6-3-2 */
const cM=t=>{const k=key(t),x=k&&(allMats().find(m=>key(m)===k)||(ancDe(k)||{}).mat);return x||(/^\d{11}$/.test(k)?`${k.slice(0,6)}-${k.slice(6,9)}-${k.slice(9)}`:nm(t))};
const CARW=(x,r)=>`<circle cx="${x}" cy="87" r="${r+3.5}" fill="#171420"/><g class="w_"><circle cx="${x}" cy="87" r="${r}" fill="#24212e"/><circle cx="${x}" cy="87" r="${(r*.62).toFixed(1)}" fill="#c9ccd6" stroke="#8b8fa0" stroke-width="1.2"/>${[0,60,120,180,240,300].map(a=>`<path d="M${x} ${(87-r*.2).toFixed(1)}V${(87-r*.52).toFixed(1)}" stroke="#6d7183" stroke-width="2.2" stroke-linecap="round" transform="rotate(${a} ${x} 87)"/>`).join('')}<circle cx="${x}" cy="87" r="2.2" fill="#6d7183"/></g>`;
const HD='stroke="#7f8394" stroke-width="2.6" stroke-linecap="round"',LG='stroke="#a9adbb" stroke-width="1.3"';
/* dessins originaux, vus de profil */
const CARS={
 coaster:{b:'M9 84V31Q9 17 24 16H204Q223 16 231 34L245 63Q249 70 249 78V86H9Z',w:'M17 27H160V55H17ZM196 26H208Q218 26 223 37L231 55H196Z',x:`<path d="M58 16V11Q58 8 62 8H112Q116 8 116 11V16Z" fill="#d9dbe3"/><path d="M44 27V55M72 27V55M100 27V55M128 27V55" stroke="#f7f7fa" stroke-width="2.6"/><path d="M166 25H190V80H166Z" fill="none" ${LG}/><path d="M169 28H187V56H169Z" fill="url(#cgl)"/><path d="M10 63H246L248 69H9V63Z" fill="#c79a5b"/><path d="M9 71H248.5V73H9Z" fill="#8a6a45"/>`,r:[55,208]},
 hiace:{b:'M9 84V34Q9 19 24 18H172Q188 18 199 29L224 54L241 60Q250 63 250 75V86H9Z',w:'M17 28H76V53H17ZM81 28H146V53H81ZM152 28H172Q183 28 190 35L209 54H152Z',x:`<path d="M46 28V53M113 28V53" stroke="#f7f7fa" stroke-width="2.4"/><path d="M79 24V81M149 24V80M209 57V80M82 60H146" fill="none" ${LG}/><path d="M132 64H142M156 62H166" ${HD}/>`,r:[52,205]},
 hilux:{b:'M8 82V46H94L112 21Q116 16 124 16H170Q178 16 184 22L207 46L237 52Q250 55 250 68V84H8Z',w:'M103 45L117 25Q119 23 122 23H143V45ZM149 23H169Q175 23 179 27L196 45H149Z',x:`<path d="M8 44H93V49H8Z" fill="#3a3646"/><path d="M95 46V80M146 23V80M200 50V76" ${LG}/><path d="M129 53H139M182 53H192" ${HD}/><path d="M96 82H190V86H96Z" fill="#3a3646"/>`,r:[50,212],z:16},
 fortuner:{b:'M10 82V45L27 22Q31 16 40 16H150Q160 16 167 22L195 45L235 51Q250 54 250 67V84H10Z',w:'M27 44L40 26Q42 24 45 24H72V44ZM78 24H112V44H78ZM118 24H148Q155 24 160 28L180 44H118Z',x:`<path d="M42 13H142" stroke="#8b8fa0" stroke-width="2.6" stroke-linecap="round"/><path d="M75 24V80M115 24V80M188 48V74" ${LG}/><path d="M98 52H108M168 52H178" ${HD}/><path d="M74 82H190V86H74Z" fill="#3a3646"/>`,r:[52,211],z:16},
 berline:{b:'M9 82V64Q9 55 18 53L52 48L80 30Q88 25 98 25H146Q157 25 166 31L194 48L234 55Q250 58 250 70V84H9Z',w:'M66 49L86 35Q91 32 97 32H117V49ZM123 32H145Q153 32 160 37L178 49H123Z',x:`<path d="M120 32V80M180 51V76M62 52V74" ${LG}/><path d="M102 57H112M162 57H172" ${HD}/><path d="M74 82H188V86H74Z" fill="#3a3646"/>`,r:[53,206]},
 camion:{b:'M8 80V12H164V80H176V22Q176 18 181 18H214Q222 18 226 26L240 56Q249 58 249 68V86H8Z',w:'M194 27H212Q217 27 220 33L229 54H194Z',x:`<path d="M8 12H164V70H8Z" fill="#e3e5ec"/><path d="M40 14V68M72 14V68M104 14V68M136 14V68" stroke="#cdd0da" stroke-width="1.6"/><path d="M8 70H176V82H8Z" fill="#4a4658"/><path d="M188 24V80" ${LG}/><path d="M196 63H206" ${HD}/>`,r:[46,208],z:15.5,r2:82}};
const carB=(k,id)=>{const v=CARS[k],z=v.z||14.5;return`<ellipse cx="129" cy="101" rx="124" ry="4.5" fill="#120a20" opacity=".3"/><g><path d="${v.b}" fill="url(#cbo)"/><clipPath id="cc${id}"><path d="${v.b}"/></clipPath><path d="M0 74H260V90H0Z" fill="#8e92a6" opacity=".38" clip-path="url(#cc${id})"/><path d="${v.w}" fill="url(#cgl)"/>${v.x}<path d="M238 62Q247 63 248.5 70H237Z" fill="#fff3c9" stroke="#b9bccb"/><path d="M9 56H14V70H9Z" fill="#d22f3f"/><path d="M226 80H251V87H222Z" fill="#4a4658"/><path d="M8 81H28V87H8Z" fill="#4a4658"/></g>${CARW(v.r[0],z)}${v.r2?CARW(v.r2,z):''}${CARW(v.r[1],z)}`};
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="cgl" x1="0" y1="0" x2=".35" y2="1"><stop stop-color="#7d8fb0"/><stop offset=".48" stop-color="#3a4560"/><stop offset=".5" stop-color="#29314a"/><stop offset="1" stop-color="#1b2136"/></linearGradient><linearGradient id="cbo" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#f1f1f5"/><stop offset="1" stop-color="#cfd1dc"/></linearGradient>${Object.keys(CARS).map(k=>`<symbol id="cv-${k}" viewBox="0 0 260 106">${carB(k,k)}</symbol>`).join('')}</defs></svg>`);
const CARM=[[/coaster|higer|bus\b|car\b/i,'coaster'],[/hiace|expert|partner|boxer|doblo|ducato|scudo|master|trafic|kangoo|express|berlingo|jump|transit|transporter|caddy|sprinter|vito|\bh1\b|k2700/i,'hiace'],[/hilux|titano|xenon|d-max|l200|navara|ranger|wingle/i,'hilux'],[/fortuner|land|patrol|pajero|duster|tucson|defender|3008|2008/i,'fortuner'],[/hino|\bman\b|actros|npr|daily|jmc/i,'camion'],[/tipo|elantra|accent|corolla|yaris|clio|symbol|208|301|i10|i20|golf|logan|sandero|picanto|rio|aveo|optra|octavia|ibiza|alto|swift|c3|500/i,'berline']];
/* modèle connu, sinon le genre inscrit dans le matricule (1 tourisme, 2 camion, 3 camionnette, 4 car, 5 tracteur) */
function carK(m,mod){const t=mod!=null?mod:modOf(m);if(t)for(const[r,k]of CARM)if(r.test(t))return k;const g=/^\d+[-\s](\d)\d\d[-\s]/.exec(nm(m));return{1:'berline',2:'camion',3:'hilux',4:'coaster',5:'camion'}[g&&g[1]]||'hiace'}
const carS=(m,mod)=>`<svg class="vc" viewBox="0 0 260 106" aria-hidden="true"><use href="#cv-${carK(m,mod)}"/></svg>`;
const carH=(k,c,st)=>`<svg class="vh_ ${c}" style="${st}" viewBox="0 0 260 106" aria-hidden="true">${carB(k,'h')}</svg>`;
/* lever et coucher du soleil à Hassi Messaoud (heure locale) */
function sunH(d=new Date()){const n=Math.floor((d-new Date(d.getFullYear(),0,0))/864e5),B=2*Math.PI*(n-81)/365,eq=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B),de=.4093*Math.sin(B),la=31.7*Math.PI/180,h=Math.acos(-.0145-Math.tan(la)*Math.tan(de))*12/Math.PI,no=12+1-6.05/15-eq/60;return[no-h,no+h]}
const SCK='fleetMobile.sc';let scP='soir';try{scP=localStorage.getItem(SCK)||'soir'}catch(e){}

function scNow(){if(scP!=='auto')return scP;const d=new Date(),h=d.getHours()+d.getMinutes()/60,[a,b]=sunH(d);return h<a-.6||h>b+.6?'nuit':h<a+1.1?'aube':h>b-1.3?'soir':'jour'}
const STARS=[[24,40],[70,22],[118,58],[160,30],[205,14],[250,48],[300,26],[345,60],[372,18],[38,92],[96,112],[190,84],[232,104],[322,98],[362,122],[140,8],[280,76],[14,138]];
const PUMP='<g><path d="M222 54H386V66H222Z" fill="#fff"/><path d="M222 66H386V71H222Z" fill="#ffc61a"/><path d="M240 71H248V150H240ZM360 71H368V150H360Z" fill="#e4e2ea"/><path d="M316 88Q316 82 322 82H344Q350 82 350 88V150H316Z" fill="#d22f3f"/><path d="M321 89H345V105H321Z" fill="#1b2136"/><path d="M324 98H337" stroke="#ffc61a" stroke-width="3"/><path d="M316 94Q302 96 304 112V132Q304 139 311 137" fill="none" stroke="#24212e" stroke-width="3.5"/><path d="M310 147H356V152H310Z" fill="#8b8fa0"/></g>';
const LIFT='<path class="up_" d="M150 141H352V147H150Z" fill="#c9303f"/><path d="M136 62H148V152H136ZM354 62H366V152H354Z" fill="#c9303f"/><path d="M139 62H142V152H139ZM357 62H360V152H357Z" fill="#e8636f"/>';
function scSvg(h,y,o){const sx=o.sx||292,sy=y-(o.sy||118);return`<svg class="bk_" viewBox="0 0 390 ${h}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="ssk" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${h}"><stop style="stop-color:var(--s1)"/><stop offset=".38" style="stop-color:var(--s2)"/><stop offset=".64" style="stop-color:var(--s3)"/><stop offset=".8" style="stop-color:var(--s4)"/></linearGradient><radialGradient id="ssu"><stop style="stop-color:var(--gl)" stop-opacity=".85"/><stop offset="1" style="stop-color:var(--gl)" stop-opacity="0"/></radialGradient></defs><path d="M-600-300H990V${h}H-600Z" fill="url(#ssk)"/>
 <g class="st_" fill="#fff">${STARS.map(([a,b],i)=>`<circle cx="${a}" cy="${b}" r="${i%3?1:1.7}" opacity="${i%2?.55:.95}"/>`).join('')}</g><g class="su_"><circle cx="${sx}" cy="${sy}" r="96" fill="url(#ssu)"/><circle cx="${sx}" cy="${sy}" r="${o.sr||27}" style="fill:var(--sun)"/></g>
 <path style="fill:var(--d1)" d="M-600 ${y-52}H0Q62 ${y-84} 128 ${y-62}T262 ${y-66}Q330 ${y-92} 390 ${y-62}H990V${h}H-600Z"/>
 ${o.nr?'':`<g transform="translate(${o.rx||40} ${y-119}) scale(.8)"><path d="M14 74L25 6h4l11 68M17 56h20M19.5 40h15M21.5 24h11M17 56l17.5-16M37 56L19.5 40M19.5 40l13-16M34.5 40l-13-16M27 6V-2M6 74h42" fill="none" style="stroke:var(--d3)" stroke-width="2.2"/><path d="M84 74V34" style="stroke:var(--d3)" stroke-width="3.2"/><g class="fl_"><path d="M84 34C74 26 80 18 83 8c5 7 14 17 1 26z" fill="#ff8a1f"/><path d="M84 34c-5-5-2-9 0-14 3 4 6 9 0 14z" fill="#ffe27a"/></g></g>`}
 <path style="fill:var(--d2)" d="M-600 ${y-34}H0Q86 ${y-62} 178 ${y-38}T390 ${y-46}H990V${h}H-600Z"/><path style="fill:var(--d3)" d="M-600 ${y-8}H0Q110 ${y-38} 214 ${y-16}T390 ${y-26}H990V${h}H-600Z"/><path style="fill:var(--rd)" d="M-600 ${y-4}H990V${h}H-600Z"/><path style="fill:var(--rd2)" d="M-600 ${y-4}H990V${y+1}H-600Z"/><path class="rdl_" d="M14 ${y+33}H86M130 ${y+33}H202M246 ${y+33}H318M362 ${y+33}H434M478 ${y+33}H550" stroke="#fff" stroke-opacity=".5" stroke-width="3"/>${o.x||''}</svg>`}
/* un paysage par page ; le véhicule de l'accueil change chaque jour */
let scKy='';const Q6={hiace:14,hilux:9,fortuner:7};
function scn(){pcSet();const r=document.documentElement,b=$('#scB'),fi=cur==='veh'&&!!vhCur,k=cur==='home'?'home':fi?'fiche':'p',s=scNow();r.dataset.sc=s;{const m=document.querySelector('meta[name=theme-color]'),c={aube:'#3c5ba6',jour:'#1766b4',soir:'#4a2a78',nuit:'#070b22'}[s];if(m&&c)m.content=c}
  const D=Object.keys(CARS),kd=cur==='home'?(myMats&&myMats.size===1?carK(allMats()[0]):'coaster'):fi?carK(vhCur):'',ky=cur+'|'+kd+(fi?key(vhCur):'');b.dataset.k=k;
  $('#hT').textContent={fuel:'Carburant',maint:'Entretien',rep:'Rapports',set:'Réglages',veh:fi?modOf(vhCur)||'':'Véhicules'}[cur]||'';if(ky===scKy)return;scKy=ky;
  const T=(w,l,t,c,q)=>carH(q||'hiace',c||'go_',`left:${l}px;top:${t}px;width:${w}px`),W=PC()?r.dir==='rtl'?196:24:innerWidth>640?Math.round((innerWidth-390)/2):0;let h;
  /* le dessin est calé en bas ; les positions suivent la hauteur réelle */
  if(cur==='home')h=scSvg(352,278,{})+`<div style="position:absolute;left:0;right:0;bottom:0;height:352px"><div style="position:absolute;right:${12+W}px;bottom:36px;width:min(276px,70vw)">${carH(kd,'go_','position:static;width:100%;display:block')}</div></div>`;
  else if(fi)h=scSvg(330,238,{})+`<div style="position:absolute;left:0;right:0;bottom:60px;display:flex;justify-content:center"><div style="width:min(296px,76vw)">${carH(kd,'go_','position:static;width:100%;display:block')}</div></div>`;
  else{const o=cur==='fuel'?{sx:196,sy:78,sr:19,nr:1,x:PUMP}:cur==='maint'?{sx:62,sy:72,sr:19,nr:1,x:LIFT}:{rx:210,sx:330,sy:84,sr:21},q=cur==='fuel'?['hiace','go_',50,186,46]:cur==='maint'?['hilux','up_',159,184,64]:cur==='rep'?null:cur==='set'?['fortuner','go_',28,162,46]:['fortuner','go_',28,162,46];
    /* même repère que le dessin (390 x 196) pour que le véhicule reste sur le pont ou devant la pompe */
    h=scSvg(206,150,o).replace('</svg>',(q?`<svg x="${q[2]}" y="${196-q[4]+Q6[q[0]]-q[3]*106/260}" width="${q[3]}" height="${q[3]*106/260}" viewBox="0 0 260 106" overflow="visible"><g class="${q[1]}">${carB(q[0],'h')}</g></svg>`:'')+'</svg>')}
  $('#scG').innerHTML=h}
const okFx=(t,s)=>{try{navigator.vibrate&&navigator.vibrate(45)}catch(e){}if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const o=$('.okf');o&&o.remove();const d=document.createElement('div');d.className='okf';d.setAttribute('aria-hidden','true');d.innerHTML='<svg width="100" height="100" viewBox="0 0 96 96" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><circle cx="48" cy="48" r="42"/><path d="M29 50l13 13 26-28"/></svg><b></b><span></span>';d.querySelector('b').textContent=t;d.querySelector('span').textContent=s||'';document.body.appendChild(d);setTimeout(()=>d.remove(),1320)};

/* même paysage derrière la page de connexion */
$('#gate').insertAdjacentHTML('afterbegin',`<div class="gsc" aria-hidden="true">${scSvg(844,786,{sx:326,sy:700,sr:22,rx:22}).replaceAll('ssk','gsk').replaceAll('ssu','gsu')}<div>${carH('hiace','go_','position:static;width:100%;display:block')}</div></div>`);
/* =============== RÈGLE DES FILTRES : huile une vidange sur deux, carburant au kilométrage, air contrôlé à chaque fois =============== */
const FN={fh:'Filtre à huile',fc:'Filtre à carburant',fa:'Filtre à air'},FS_={fh:'Filtre huile',fc:'Filtre carburant',fa:'Filtre air'};
const polOn=()=>S.set.pol!==false,OILF=()=>S.set.hf==null?.5:+S.set.hf;
/* huile : une vidange sur deux (n : 1 = à changer à la prochaine, 0 = non, null = aucune vidange).
   carburant : fu = dernier changement {km, q, date, lim} ; demandé à la vidange qui précède lim, avec FCT_ km de tolérance.
   air : jamais prévu, contrôlé à chaque vidange (r.fan : b bon, n nettoyé ; r.fa : changé). */
const FCK_={n:20000,x:30000},FCT_=1000,FCN_={n:'normale',x:'excellente'},FK_=['fh','fc','fa'],FTY_={'filtre à huile':'fh','filtre à carburant':'fc','filtre à air':'fa'};
const flD=(r,x)=>!!r[x]||FTY_[String(r.type||'').toLowerCase()]===x;
const kmAt_=(m,d)=>{const k=key(m);let x=null;for(const l of[S.fuel,S.maint])for(const r of l)if(r.km!=null&&r.date<=d&&key(r.mat)===k&&(x==null||+r.km>x))x=+r.km;return x};
function polF(m,ex){let c=null,last=null,rep='',hx=[],fu=null,ch=null,ct=null;const v=findVeh(m),o=v&&v.pol,lc={};let done=!o;const set0=()=>{c=o.n?1:0;done=true};
  const L=recsM(m,ex).filter(r=>!isPan(r)),vd=new Set(L.filter(r=>isVid(r.type)).map(r=>r.date));
  for(const r of L){const V=isVid(r.type);if(!V&&vd.has(r.date))continue;if(o&&!done&&(r.ts||0)>o.ts)set0();
    /* un filtre saisi à part le même jour compte avec la vidange */
    const J=V?L.filter(y=>y.date===r.date):[r],d=FK_.filter(x=>J.some(y=>flD(y,x))),why=(J.find(y=>y.hr)||{}).hr||'',km=r.km!=null?+r.km:kmAt_(m,r.date);
    for(const x of d){if(why||x==='fh'&&c===0)hx.push({k:x,date:r.date,why,id:r.id});lc[x]=r.date}
    if(d.includes('fc')){const y=J.find(y=>flD(y,'fc')),q=y.fcq==='x'?'x':'n';fu={km,q,date:r.date,ts:y.ts||0}}
    if(d.includes('fa')){ch={km,date:r.date};ct={date:r.date,s:'c'}}else{const y=J.find(y=>y.fan==='b'||y.fan==='n');if(y)ct={date:r.date,s:y.fan}}
    if(V){last=r;rep=r.fno||'';c=d.includes('fh')?0:1}else if(d.includes('fh'))c=0}
  if(o&&!done)set0();
  if(v&&v.fcr&&+v.fcr.km>0&&(!fu||v.fcr.ts>fu.ts))fu={km:+v.fcr.km,q:v.fcr.q==='x'?'x':'n',date:'',ts:v.fcr.ts};
  if(fu&&fu.km==null)fu=null;if(fu)fu.lim=fu.km+FCK_[fu.q];
  const vu=!!last||!!o,n=vu?(c?1:0):null,f=n?['fh']:[];
  if(vu&&fu){const a=last?nextKm(last):null,b=kmAct(m,null,ex).km,base=Math.max(a??-1,b??-1),it=last&&+last.int||v&&+v.int||+S.set.int||0;if(base>=0&&fu.lim+FCT_<base+it)f.push('fc')}
  return{n,f,last,rep,hx,fu,ch,ct,lc}}
/* raison du dernier changement hors règle, tant que ce filtre n'a pas été rechangé normalement */
const fhT_=h=>`${FN[h.k]} changé hors règle le ${fd(h.date)}${h.why?' : '+h.why:''}`;
const fhN_=p=>{const o={};for(const h of p.hx)o[h.k]=h;return FK_.filter(x=>o[x]&&o[x].date===p.lc[x]&&!p.f.includes(x)).map(x=>o[x])};
const fhY_=p=>p.hx.filter(h=>h.date>=addD(today(),-365));
/* filtres non prévus : où en est chacun */
const fbR=(p,m)=>{if(p.n==null)return'';const ka=kmAct(m).km,row=(t,s,c,sub,w)=>`<div class="fbr_"><div><b>${t}</b><span${c?` style="color:var(--${c})"`:''}>${s}</span></div>${w==null?'':`<p aria-hidden="true"><u><i style="width:${Math.max(4,Math.min(100,w)).toFixed(0)}%"></i></u></p>`}${sub?`<small>${sub}</small>`:''}</div>`,o=[];
  if(!p.f.includes('fh'))o.push(row(FN.fh,'Pas cette fois','','',null));
  if(p.fu){if(!p.f.includes('fc'))o.push(row(FN.fc,`À ${fmt(p.fu.lim)} km`,'',`Changé à ${fmt(p.fu.km)} km · qualité ${FCN_[p.fu.q]}`,ka!=null?(ka-p.fu.km)/(p.fu.lim-p.fu.km)*100:null));else o.push(`<div class="fbr_"><small>Filtre à carburant prévu à ${fmt(p.fu.lim)} km · qualité ${FCN_[p.fu.q]}</small></div>`)}
  else o.push(row(FN.fc,'À vérifier','org','Dernier changement inconnu',null));
  const g=p.ch&&p.ch.km!=null&&ka!=null&&ka>=p.ch.km?`Changé il y a ${fmt(ka-p.ch.km)} km`:p.ch?`Changé le ${fd(p.ch.date)}`:'',t=p.ct&&p.ct.s!=='c'?`${p.ct.s==='n'?'Nettoyé':'Bon'} le ${fd(p.ct.date)}`:'';
  o.push(row(FN.fa,'À contrôler','',[g,t].filter(Boolean).join(' · '),null));return o.join('')};
const polT=p=>p.n==null?'Vidange':p.f.length?'Vidange + '+p.f.map(x=>FN[x].replace(/^F/,'f')).join(' + '):'Vidange simple';
const polG=p=>`<div class="tgs"><span>Vidange</span>${p.f.map(x=>`<span class="w">${FN[x]}</span>`).join('')}</div>`;
/* carte de la saisie */
let polC=null,polM=null;
function polUp(){faUp();const b=$('#mPol'),bb=$('#mPolB'),m=nm(MF.mat.value);polC=null;$$('#mFilt .tile').forEach(t=>t.classList.remove('due'));
  if(!polOn()||!isVid(mTyp)||mId||!m||!allMats().some(x=>key(x)===key(m))){b.hidden=true;b.innerHTML=bb.innerHTML='';return}
  const p=polC=polF(m);b.hidden=false;for(const k of p.f)$(`#mFilt [data-k=${k}]`).classList.add('due');const ok=p.f.every(k=>mFl[k]),l=p.last;
  b.innerHTML=`<h4 style="margin-top:0">${esc(p.n==null?'Première vidange enregistrée':polT(p))}</h4><p>${p.n==null?'La règle des filtres commencera après celle-ci.':l?`Dernière le ${fd(l.date)} : ${esc(filtTxt(l)==='—'?'vidange simple':filtTxt(l).toLowerCase())}${p.rep?` · reporté : ${esc(p.rep)}`:''}`:'Réglé par le responsable'}${p.n==null?'':p.fu?`<br>Filtre à carburant : à ${fmt(p.fu.lim)} km`:'<br>Filtre à carburant : date inconnue, à vérifier'}</p>`;bb.innerHTML=p.f.length?ok?`<div class="dn_">${CK}Filtres prévus cochés</div>`:`<button type="button" class="primary" id="polGo">Tout est fait</button>`:''}
/* filtre à huile : toujours un demi-litre d'huile en plus */
const qTx=q=>String(Math.round(q*100)/100).replace('.',',');
const mQH=(t,c)=>{const e=$('#mQteH');e.textContent=t||'';e.style.color=c==='ok'?'var(--grn)':''};
function oilF(on){if(mId){if(OILF())mQH(`Vérifiez la quantité : ${on?'+':'−'}${qTx(OILF())} L ${on?'avec':'sans'} filtre à huile`,'');return}const q=pn(MF.qte.value),x=OILF();if(q==null||isNaN(q)||!x)return;const n=q+(on?x:-x);if(n<=0)return;const same=MF.qte.value===mAuto.q;MF.qte.value=qTx(n);if(same)mAuto.q=MF.qte.value;mQH(on?`+${qTx(x)} L pour le filtre à huile`:'Sans filtre à huile',on?'ok':'');mStkUp()}
$('#mPolB').addEventListener('click',e=>{if(!e.target.closest('#polGo')||!polC)return;for(const k of polC.f)if(!mFl[k])$(`#mFilt [data-k=${k}]`).click();polUp()});
/* filtres prévus mais non cochés : on demande pourquoi, sans bloquer */
async function polAsk(r){if(!polOn()||!isVid(r.type)||mId||!polC)return{};const mi=polC.f.filter(k=>!r[k]);if(!mi.length)return{};
  const a=await ask('Filtre non changé ?',`${r.mat}\nPrévu à cette vidange : ${mi.map(k=>FN[k].toLowerCase()).join(', ')}.\nIl restera à faire à la prochaine.`,[['Enregistrer','ok','primary'],['Corriger','no']],`<div class="fld"><label for="pfR">Raison</label><select id="pfR"><option>Pas en stock</option><option>Encore bon</option><option>Pas le temps</option><option value="*">Autre raison</option></select></div><div class="fld"><label for="pfT">Précision (facultatif)</label><input id="pfT" dir="auto"></div>`);
  if(a.v!=='ok')return{no:1};const t=(a.pfT||'').trim();return{fno:a.pfR==='*'?t||'Autre raison':a.pfR+(t?' ('+t+')':'')}}
const HR_=['Poussière et sable','Filtre bouché','Mauvais carburant','Panne ou réparation'],hrSel=id=>`<div class="fld"><label for="${id}">Raison</label><select id="${id}"><option value="">Non précisée</option>${HR_.map(x=>`<option>${x}</option>`).join('')}<option value="*">Autre raison</option></select></div><div class="fld"><label for="${id}T">Précision (facultatif)</label><input id="${id}T" dir="auto" maxlength="80"></div>`,hrVal=(a,id)=>{const t=(a[id+'T']||'').trim(),v=a[id];return v==='*'?t||'Autre raison':v?v+(t?' ('+t+')':''):t};
let mHr=null;
async function hrAsk(r){if(!polOn()||mId)return{};const p=polF(r.mat),x=['fh','fc'].filter(k=>flD(r,k)&&!p.f.includes(k)&&(k==='fh'?p.n!=null:!!p.fu));if(!x.length)return{};if(mHr&&mHr.m===key(r.mat))return{hr:mHr.t};
  const a=await ask('Filtre hors règle',`${r.mat}\nPas encore prévu : ${x.map(k=>FN[k].toLowerCase()).join(', ')}.\nSon compteur repart de zéro, les autres ne changent pas.`,[['Enregistrer','ok','primary'],['Corriger','no']],hrSel('hrR'));
  return a.v!=='ok'?{no:1}:{hr:hrVal(a,'hrR')}}
/* filtre changé hors règle, depuis la fiche du véhicule */
async function fhrD(m){if(!canWrite()){toast('Votre compte est en lecture seule',true);return}const p=polF(m),ka=kmAct(m);let sel=[],e='',km=ka.km??'',dt=today(),fq=p.fu?p.fu.q:'n';
  for(;;){const a=await ask('Filtre hors règle',m,[['Changé seul : enregistrer','ok','primary'],['Avec une vidange','vid'],['Annuler','no']],`<div class="ckl">${FK_.map(k=>`<label><input type="checkbox" data-fhk="${k}"${sel.includes(k)?' checked':''}><span><b>${FN[k]}</b>${p.f.includes(k)?' <small style="color:var(--mut)">déjà prévu à la prochaine vidange</small>':''}</span></label>`).join('')}</div><div class="fld"><label for="fhK">Kilométrage</label><div class="unit"><input id="fhK" inputmode="numeric" value="${km}"><span>km</span></div></div><div class="fld"><label for="fhD">Date</label><input type="date" id="fhD" max="${today()}" value="${dt}"></div><div class="fld" id="fhQw"><label for="fhQ">Qualité du filtre à carburant</label>${fcqSel('fhQ',fq)}</div>${hrSel('fhR')}${e?`<p class="err">${esc(e)}</p>`:''}`);
    if(a.v!=='ok'&&a.v!=='vid')return;sel=$$('#mdX [data-fhk]').filter(i=>i.checked).map(i=>i.dataset.fhk);km=a.fhK;dt=a.fhD||today();fq=a.fhQ;const t=hrVal(a,'fhR');
    if(!sel.length){e='Cochez au moins un filtre.';continue}
    if(a.v==='vid'){const b=document.createElement('button');b.dataset.vid=m;b.dataset.fs=[...new Set([...p.f,...sel])].join(',');b.hidden=true;document.body.appendChild(b);b.click();b.remove();MF.date.value=dt;const w=pn(km);if(w!=null&&!isNaN(w))MF.km.value=w;if(sel.includes('fc'))mFcq=fq;mHints();mHr={m:key(m),t};return}
    const w=pn(km);if(w!=null&&(isNaN(w)||w<0)){e='Kilométrage invalide.';continue}if(dt>today()){e='La date ne peut pas être dans le futur.';continue}
    const kk=await kmChk(m,w,dt,{});if(kk.e){e=kk.e;continue}if(kk.no)continue;
    const sn=snapshot(),ts=Date.now();sel.forEach((k,i)=>{const r={id:uid(),ts:ts+i,mat:m,date:dt,type:FN[k],km:w,int:null,pkm:null,pdate:'',huile:'',qte:null,ref:'',cout:null,prest:'',desc:'',fh:k==='fh',fc:k==='fc',fa:k==='fa',fx:false,ph:[]};if(k==='fc')r.fcq=fq;if(t)r.hr=t;if(w==null)r.kmAtt=true;S.maint.push(r)});
    save();renderAll();okFx(sel.length>1?'Filtres enregistrés':'Filtre enregistré',m);toast(`Enregistré · ${m}`,false,()=>restore(sn));return}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fhr]');if(b)fhrD(b.dataset.fhr)});
/* à préparer : vidanges proches (moins de 1 500 km) ou en retard */
const PREP=1500;
function prepL(){return ech().filter(r=>isMine(r.m)&&!r.s.kmw&&r.s.rest!=null&&r.s.rest<=PREP).map(r=>({...r,p:polF(r.m)}))}
const prepN=l=>{const c={fh:0,fc:0,fa:0};for(const x of l)for(const k of x.p.f)c[k]++;return c};
const prepT=c=>[['fh','à huile'],['fc','à carburant'],['fa','à air']].filter(([k])=>c[k]).map(([k,t])=>`${c[k]} ${t}`).join(' · ');
function prepOil(l){const o=new Map();for(const x of l){const R=vRef(x.m);if(R.huile.x&&R.qte.x!=null)o.set(R.huile.x,(o.get(R.huile.x)||0)+R.qte.x+(x.p.f.includes('fh')?OILF():0))}return[...o].map(([h,q])=>`${qTx(q)} L de ${h}`)}
function prepCard(){const l=polOn()?prepL():[];if(!l.length)return'';const c=prepN(l),t=[['fh','à huile'],['fc','à carburant'],['fa','à air']].filter(([k])=>c[k]).map(([k,x])=>`${c[k]} filtre${c[k]>1?'s':''} ${x}`).join(' · ');return`<div class="prep"><span><b>À préparer : ${l.length} vidange${l.length>1?'s':''}</b><small>${t||'Aucun filtre à prévoir'}</small></span><button type="button" data-prep="1">Voir la liste</button></div>`}
async function prepDlg(){const l=prepL(),c=prepN(l),o=prepOil(l),t=prepT(c);
  setTimeout(()=>{const x=$('#modal .sheet');if(x)x.scrollTop=0},80);
  const a=await ask('À préparer',`${l.length} vidange${l.length>1?'s':''} proche${l.length>1?'s':''} ou en retard.${t?'\nFiltres : '+t+'.':''}${o.length?'\nHuile : '+o.join(', ')+'.':''}`,[['Envoyer la liste','ok','primary'],['PDF','pdf'],['Fermer','no']],l.map(x=>`<div class="vrow" style="grid-template-columns:70px minmax(0,1fr) auto">${carS(x.m)}<span><b>${pM(x.m)}</b><small>${esc(polT(x.p))}</small></span><b style="font-size:14px;color:${x.s.rest<0?'var(--red)':'var(--ink)'}">${x.s.rest<0?'+'+fmt(-x.s.rest):fmt(x.s.rest)} km</b></div>`).join('')+'<div style="height:12px"></div>');
  if(a.v==='pdf')return lstPdf('ech');if(a.v!=='ok')return;const s=`${S.set.soc}\nVidanges à préparer (${fd(today())})\n\n`+l.map(x=>`- ${x.m} ${modOf(x.m)} : ${polT(x.p)} (${x.s.rest<0?'dépassée de '+fmt(-x.s.rest):'reste '+fmt(x.s.rest)} km)`).join('\n')+(t?`\n\nFiltres : ${t}`:'')+(o.length?`\nHuile : ${o.join(', ')}`:'');
  if(navigator.share){try{await navigator.share({title:'Vidanges à préparer',text:s});return}catch(e){if(e&&e.name==='AbortError')return}}window.open('https://wa.me/?text='+encodeURIComponent(s),'_blank','noopener')}
document.addEventListener('click',e=>{if(e.target.closest('[data-prep]'))prepDlg();const p=e.target.closest('[data-pole]');if(p)polEd(p.dataset.pole)});
/* le responsable corrige les filtres d'un véhicule */
const fcqSel=(id,q)=>`<select id="${id}"><option value="n"${q!=='x'?' selected':''}>Normale (${fmt(FCK_.n)} km)</option><option value="x"${q==='x'?' selected':''}>Excellente (${fmt(FCK_.x)} km)</option></select>`;
async function polEd(m){let v=findVeh(m);if(v&&!canEdit(v)||!canWrite()){toast('Seul le responsable peut modifier cette étape',true);return}const p=polF(m),k0=p.fu?String(p.fu.km):'',q0=p.fu?p.fu.q:'n',n0=p.n==null?'':String(p.n);let kv=k0,nv=n0,qv=q0,e='';
  for(;;){const a=await ask('Corriger les filtres',m,[['Enregistrer','ok','primary'],['Annuler','no']],`<div class="fld"><label for="poN">Filtre à huile à la prochaine vidange</label><select id="poN">${n0===''?'<option value="">Non précisé</option>':''}<option value="1"${nv==='1'?' selected':''}>Oui, à changer</option><option value="0"${nv==='0'?' selected':''}>Non, pas cette fois</option></select></div><div class="fld"><label for="poK">Filtre à carburant changé à</label><div class="unit"><input id="poK" inputmode="numeric" value="${esc(kv)}" placeholder="Inconnu"><span>km</span></div></div><div class="fld"><label for="poQ">Qualité du filtre à carburant</label>${fcqSel('poQ',qv)}</div>${e?`<p class="err">${esc(e)}</p>`:''}`);
    if(a.v!=='ok')return;nv=a.poN;kv=a.poK.trim();qv=a.poQ;const km=pn(kv),ka=kmAct(m).km;if(km!=null&&(isNaN(km)||km<=0)){e='Kilométrage invalide.';continue}if(km!=null&&ka!=null&&km>ka){e=`Supérieur au compteur (${fmt(ka)} km).`;continue}
    const dn=nv!==n0&&nv!=='',df=km!=null&&(String(km)!==k0||qv!==q0);if(!dn&&!df)return;const sn=snapshot();if(!v){v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}if(dn)v.pol={n:+nv,ts:Date.now()};if(df)v.fcr={km,q:qv,ts:Date.now()};save();renderAll();toast(`${m} : filtres corrigés`,false,()=>restore(sn));return}}
/* =============== HISTORIQUES : jour, dates, filtres, PDF =============== */
const IC6=(p,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I6={fi:'<path d="M4 6h16M7 12h10M10 18h4"/>',ca:'<path d="M5 5h14a1.500 1.500 0 0 1 1.500 1.500V19a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 19V6.500A1.500 1.500 0 0 1 5 5zM3.500 10h17M8 3v4M16 3v4"/>',pd:'<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM12 10v7M9 14.500l3 3 3-3"/>',l:'<path d="M14.500 5.500L8 12l6.500 6.500"/>',r:'<path d="M9.500 5.500L16 12l-6.500 6.500"/>',dr:'<path d="M12 3.500s6 6.300 6 10.700a6 6 0 0 1-12 0C6 9.800 12 3.500 12 3.500z"/>',re:'<path d="M20 11a8 8 0 1 0-2.300 6.300M20 5v6h-6"/>'};
const HX={f:{d:null,mods:new Set(),who:'',t:''},m:{d:null,mods:new Set(),who:'',t:''}};
const hxS=k=>k==='f'?S.fuel:S.maint,hxP=k=>k==='f'?fP:mP,hxR=k=>HX[k].d||range(hxP(k)),hxN=k=>{const h=HX[k];return(h.mods.size?1:0)+(h.who?1:0)+(h.t?1:0)+(k==='m'&&mHT?1:0)};
const hxOk=(k,r)=>{const h=HX[k];return(!h.mods.size||h.mods.has(modL(r.mat)))&&(!h.who||r.by===h.who||(!r.by&&user&&h.who===user.id))&&(!h.t||(k==='f'?(h.t==='x'?r.mnt==null:r.type===h.t):true))};
const JS_=['dim.','lun.','mar.','mer.','jeu.','ven.','sam.'],JL_=['Dimanche','Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi'];
const hxT=k=>{const h=HX[k];if(!h.d)return perL(hxP(k));const[a,b]=h.d;if(a===b){const x=dObj(a);return`${JL_[x.getDay()]} ${x.getDate()} ${MOIS[x.getMonth()]}${a.slice(0,4)===today().slice(0,4)?'':' '+a.slice(0,4)}`}return`Du ${fd(a).slice(0,5)} au ${fd(b)}`};
function hxBar(k){const box=$(`#${k}HX`);if(!box)return;const h=HX[k],n=hxN(k),l=hxS(k),sl=$(`#${k}DS`),x0=sl?sl.scrollLeft:0;{const e=$(`#${k}FN`);e.hidden=!n;e.textContent=n}
  const D=[],T=new Map();for(const r of l)T.set(r.date,(T.get(r.date)||0)+(k==='f'?r.mnt||0:1));for(let i=0;i<45;i++)D.push(addD(today(),-i));const mx=Math.max(1,...D.map(d=>T.get(d)||0));
  box.innerHTML=`<div class="ds_" id="${k}DS"><button type="button" class="cal" data-hxc="${k}">${IC6(I6.ca,22)}<span>Dates</span></button>${D.map(d=>{const o=dObj(d),v=T.get(d)||0;return`<button type="button" data-hxd="${k}|${d}"${h.d&&d>=h.d[0]&&d<=h.d[1]?' class="on"':''} aria-label="${fd(d)}"><i style="height:${v?Math.max(4,Math.round(v/mx*22)):0}px"></i><span>${JS_[o.getDay()]}</span><b>${o.getDate()}</b></button>`}).join('')}</div>${(()=>{const l=hxL(k),q=$(k==='f'?'#fQ':'#mQ').value;return`<div class="su2"><span><b>${esc(hxT(k))}</b><small>${k==='f'?`${pl_(l.length,'plein')} · ${fmt(sum(l,lit))} L · ${fmt(sum(l,r=>r.mnt))} DA`:`${pl_(l.length,'intervention')}${sum(l,r=>r.cout)?' · '+fmt(sum(l,r=>r.cout))+' DA':''}${mHT?' · '+esc(mHT.toLowerCase()):''}`}</small></span>${h.d||n||q||hxP(k)!==(k==='f'?'m':'all')?`<button type="button" data-hxx="${k}">Tout effacer</button>`:''}</div>`})()}`;
  $(`#${k}DS`).scrollLeft=x0;if(h.d)$$(k==='f'?'#fPer button':'#mPer button').forEach(b=>b.classList.remove('on'))}
const hxGo=k=>k==='f'?fRenderHist():mRenderHist();
function hxClr(k){const h=HX[k];h.d=null;h.mods.clear();h.who=h.t='';if(k==='f')fP='m';else mP='all';if(k==='m'){mHT='';$$('#mHT button').forEach(b=>b.classList.toggle('on',!b.dataset.t))}$(k==='f'?'#fQ':'#mQ').value='';$$(k==='f'?'#fPer button':'#mPer button').forEach(b=>b.classList.toggle('on',b.dataset.p===hxP(k)))}
function hxCal(ym,s,e,T){const y=+ym.slice(0,4),m=+ym.slice(5)-1,n=new Date(y,m+1,0).getDate(),w=new Date(y,m,1).getDay(),t=today();
  return`<div class="mh"><button type="button" data-cm="-1" aria-label="Mois précédent">${IC6(I6.l)}</button><span style="font-size:16.500px;color:var(--ink);padding:0">${MOIS[m].charAt(0).toUpperCase()+MOIS[m].slice(1)} ${y}</span><button type="button" data-cm="1" aria-label="Mois suivant"${ym>=t.slice(0,7)?' disabled':''}>${IC6(I6.r)}</button></div>${['D','L','M','M','J','V','S'].map(x=>`<span>${x}</span>`).join('')}${'<span></span>'.repeat(w)}${Array.from({length:n},(_,i)=>{const d=`${ym}-${pad(i+1)}`;return`<button type="button" data-cd="${d}"${d>t?' disabled':''} class="${T.has(d)?'p ':''}${d===s||d===e?'e':s&&e&&d>s&&d<e?'r':''}" aria-label="${fd(d)}">${i+1}</button>`}).join('')}`}
async function hxFilt(k){const h=HX[k],mo=[...new Set(hxS(k).map(r=>modL(r.mat)))].sort(),ids=[...new Set([...hxS(k).map(r=>r.by).filter(Boolean),...(user?[user.id]:[])])],ch=(a,l,on)=>`<div class="chips" data-g="${a}" style="margin-bottom:6px">${l.map(([v,t])=>`<button type="button" data-v="${esc(v)}"${on(v)?' class="on"':''}>${esc(t)}</button>`).join('')}</div>`;
  const p=ask('Filtres','',[['Afficher','ok','primary'],['Effacer','clr']],`${k==='m'?`<div class="rfh">Type</div>${ch('t',typL().concat('Panne').filter((t,i,a)=>a.indexOf(t)===i&&S.maint.some(r=>r.type===t)).map(t=>[t,t]),v=>mHT===v)}`:''}<div class="rfh">Modèle</div>${ch('mods',mo.map(x=>[x,x]),v=>h.mods.has(v))}${ids.length>1?`<div class="rfh">Saisi par</div>${ch('who',ids.map(i=>[i,whoN(i)]),v=>h.who===v)}`:''}${k==='f'?`<div class="rfh">Type</div>${ch('t',[['Plein','Plein'],['Partiel','Partiel'],['x','Sans montant']],v=>h.t===v)}`:''}<div style="height:14px"></div>`);
  $('#modal')._c=-1;$$('#mdX .chips').forEach(c=>c.onclick=e=>{const b=e.target.closest('button');if(!b)return;const on=b.classList.contains('on');if(c.dataset.g!=='mods')c.querySelectorAll('button').forEach(x=>x.classList.remove('on'));b.classList.toggle('on',!on)});
  const g=a=>$$(`#mdX [data-g=${a}] .on`).map(b=>b.dataset.v),a=await p;if(a.v==='no')return;const st=t=>{mHT=t;$$('#mHT button').forEach(b=>b.classList.toggle('on',b.dataset.t===t))};if(a.v==='clr'){h.mods.clear();h.who=h.t='';if(k==='m')st('')}else{h.mods=new Set(g('mods'));h.who=g('who')[0]||'';if(k==='f')h.t=g('t')[0]||'';else st(g('t')[0]||'')}hxGo(k)}
/* listes affichées à l'écran, dans l'ordre du rapport */
const hxL=k=>{const[a,b]=hxR(k),q=key($(k==='f'?'#fQ':'#mQ').value);return hxS(k).filter(r=>r.date>=a&&r.date<=b&&(!q||key(r.mat).includes(q))&&hxOk(k,r)&&(k==='f'||!mHT||r.type===mHT))};
/* le module Rapports fabrique le fichier : on lui prête les choix de l'écran puis on lui rend les siens */
function repWith(o,fn){const I=['#rFrom','#rTo','#rMat','#rGrp','#rDet'],v=I.map(i=>$(i).value),m=rM,f={...rF};try{rM=o.rM;$('#rFrom').value=o.a||'';$('#rTo').value=o.b||'';$('#rMat').value=o.q||'';$('#rGrp').value='';$('#rDet').value='d';rF.mods=o.mods||new Set();rF.mats=new Set();rF.ops=new Set(o.op?[o.op]:[]);rF.who=o.who||'';rF.bon=o.t==='x'?'sm':'';rF.st='';return fn()}finally{rM=m;Object.assign(rF,f);I.forEach((i,j)=>$(i).value=v[j])}}
const ppv=(t,s,h,rows,foot)=>`<div class="pp_" aria-hidden="true"><div class="hd"><img src="${LOGO}" alt=""><div><b>${esc(t)}</b><small>${esc(S.set.soc||'')} · ${esc(s)}</small></div></div><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr>${rows.slice(0,9).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</table><p><span>${esc(foot[0])}</span><span>${esc(foot[1]||'')}</span></p></div>`;
async function expDlg(t,per,h,rows,foot,mk,n){if(!rows.length){toast('Rien à exporter',true);return}let fmtx='pdf';
  const p=ask('Exporter',`${t} · ${per}`,[['Partager','sh','primary'],['Enregistrer sur le téléphone','dl'],['Annuler','no']],ppv(t,per,h,rows,foot)+(mk.x?'<div class="chips" id="exF" style="justify-content:center;margin-bottom:14px"><button type="button" class="on" data-k="pdf">PDF</button><button type="button" data-k="xlsx">Excel</button></div>':''));
  const c=$('#exF');if(c)c.onclick=e=>{const b=e.target.closest('button');if(!b)return;fmtx=b.dataset.k;c.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b))};
  const a=await p;if(a.v==='no')return;try{const b=await(fmtx==='pdf'?mk.p():mk.x()),f=`${n}.${fmtx}`;if(a.v==='sh')await share(b,f);else{download(b,f);toast('Fichier créé : '+f)}}catch(e){toast(e.message||'Export impossible',true)}}
const dS=d=>String(d||'').replace(/-/g,'');
function hxPdf(k){const h=HX[k],[a,b]=hxR(k),f=k==='f',l=hxL(k).filter(r=>f||!isPan(r)).sort((x,y)=>f?ordF(x).localeCompare(ordF(y)):ordM(x).localeCompare(ordM(y))),all=a==='0000',o={rM:f?'fuel':'maint',a:all?'':a,b:all?'':b,q:$(f?'#fQ':'#mQ').value,mods:h.mods,who:h.who,t:h.t,op:f?'':mHT},nm_=(f?'carburant':'maintenance')+(all?'':`_${dS(a)}${b!==a?'_'+dS(b):''}`);
  return expDlg(f?'Relevé de carburant':'Historique entretien',hxT(k),f?['Date','Matricule','Litres','DA']:['Date','Matricule','Opération'],l.slice().reverse().map(r=>f?[fd(r.date).slice(0,5),r.mat,lit(r)!=null?fmt(lit(r),1):'—',r.mnt!=null?fmt(r.mnt):'En attente']:[fd(r.date).slice(0,5),r.mat,mLabT(r)]),[`${l.length} ligne${l.length>1?'s':''}`,`${fmt(sum(l,r=>f?r.mnt:r.cout))} DA`],{p:()=>repWith(o,()=>makePdf(l)),x:()=>repWith(o,()=>makeXlsx(l))},nm_)}
/* tableau simple A4 pour les listes sans rapport dédié */
function tblPdf(t,s,head,body,cs,land,gr){if(!window.jspdf)throw new Error('Module PDF non chargé');const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:land?'landscape':'portrait'}),W=land?297:210,H=land?210:297;doc.setFillColor(11,37,69);doc.rect(0,0,W,28,'F');doc.setFillColor(255,198,26);doc.rect(0,28,W,1.4,'F');
  try{const ip=doc.getImageProperties(LOGO);doc.addImage(LOGO,'PNG',12,5,18*ip.width/ip.height,18)}catch(e){}doc.setTextColor(255,255,255);doc.setFont('helvetica','bold');doc.setFontSize(15);pdT(doc,S.set.soc||'',36,13);doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.text(t+' · '+s,36,19.5);doc.setFontSize(8.5);doc.text('Édité le '+fd(today()),W-12,13,{align:'right'});
  aT(doc,{startY:35,margin:{left:12,right:12},head:[head],body,columnStyles:cs||{0:{fontStyle:'bold'}},styles:{font:'helvetica',fontSize:8.8,cellPadding:{top:2.4,bottom:2.4,left:2.6,right:2.6},textColor:[31,41,55],lineColor:[226,231,239],...(gr?{lineColor:[120,130,146],lineWidth:.25,minCellHeight:10}:{lineWidth:{bottom:.2}}),valign:'middle'},headStyles:{fillColor:[11,37,69],textColor:255,fontStyle:'bold',fontSize:8.4},alternateRowStyles:{fillColor:[247,249,252]},didParseCell:d=>{if(d.section==='body'&&['En retard','Échéance atteinte','En panne'].includes(String(d.cell.raw))){d.cell.styles.textColor=[178,24,38];d.cell.styles.fontStyle='bold'}},
    didDrawPage:()=>{doc.setFontSize(8);doc.setTextColor(140,150,165);doc.text((S.set.soc||'')+' · '+FLT+' · '+LIEU,12,H-7);doc.text('Page '+doc.internal.getNumberOfPages(),W-12,H-7,{align:'right'})}});return doc.output('blob')}
function lstPdf(w){const D='situation au '+fd(today()),t=dS(today());
  if(w==='ech'){const l=(cur!=='maint'?ech():mEF==='todo'?ech().filter(r=>r.s.lvl>0||r.s.rest!=null&&r.s.rest<=PREP):ech().filter(EFF[mEF]||(()=>true))).filter(r=>cur!=='maint'||siHit('e',r.m)),R=l.map(({m,s,v})=>[m,modF(v&&v.mod)||'—',siOf(m)||'—',s.lv?fd(s.lv.date):'—',s.kc!=null?fmt(s.kc)+(s.est?' (GPS)':''):'—',s.next!=null?fmt(s.next):'—',s.rest!=null?fmt(s.rest).replace('−','-'):'—',s.fst?'Première vidange':polOn()?polT(polF(m)):'Vidange',s.lvl?s.why:s.unk?'Vidange inconnue':'À jour']);
    return expDlg('Échéances de vidange',D,['Matricule','Reste','État'],R.map(r=>[r[0],r[6],r[8]]),[`${l.length} véhicules`],{p:()=>tblPdf('Échéances de vidange',D,['Matricule','Modèle','Site','Dernière','Compteur','Prochaine','Reste (km)','À faire','État'],R,{0:{fontStyle:'bold'},4:{halign:'right'},5:{halign:'right'},6:{halign:'right'}},1)},'echeances_vidange_'+t)}
  if(w==='veh'){const l=allMats().filter(m=>cur!=='veh'||siHit('v',m)).sort((a,b)=>a.localeCompare(b)),R=l.map(m=>{const v=findVeh(m),k=kmAct(m);return[m,modF(v&&v.mod)||'—',carbOf(m),v&&v.cap?fmt(v.cap):'—',k.km!=null?fmt(k.km):'—',drvL(v).map(d=>d.n).join(' / ')||'—',panCur(m)?'En panne':state(m).lvl>=3?'En retard':'En service',siOf(m)||'—']});
    return expDlg('Liste des véhicules',D,['Matricule','Modèle','État'],R.map(r=>[r[0],r[1],r[6]]),[`${l.length} véhicules`],{p:()=>tblPdf('Liste des véhicules',D,['Matricule','Modèle','Carburant','Réservoir (L)','Compteur (km)','Chauffeurs','État','Site'],R,{0:{fontStyle:'bold'},3:{halign:'right'},4:{halign:'right'}},1),x:()=>{if(!window.XLSX)throw new Error('Module Excel non chargé');const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,sheet([`${S.set.soc} — Liste des véhicules`,D],['Matricule','Modèle','Carburant','Réservoir (L)','Compteur (km)','Chauffeurs','État','Site'],l.map((m,i)=>{const v=findVeh(m);return[m,R[i][1],R[i][2],v&&v.cap||'',kmAct(m).km??'',R[i][5],R[i][6],R[i][7]]}),null,[18,22,12,13,15,34,12,24],[[4,'#,##0']],'H'),'Véhicules');return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}},'vehicules_'+t)}
  const M={conso:'veh',docs:'docs',pan:'pan'}[w],q=w==='docs'?$('#dQ').value:w==='pan'?$('#pnQ').value:'',o={rM:M,q};
  const l=repWith(o,()=>{let x=rList();if(w==='docs'&&dF!=='all'){const c=new Set(docCur().values());x=x.filter(d=>c.has(d)&&(dF==='cur'||dLvl(d)>0))}if(w==='pan'&&pnF!=='all')x=x.filter(r=>(pnF==='open')===panOpen(r));return x});
  const T={conso:'Suivi de consommation',docs:'Documents des véhicules',pan:'Pannes et immobilisations'}[w],H={conso:['Matricule','L/100','Réf.'],docs:['Matricule','Document','Expire'],pan:['Matricule','Panne','Jours']}[w],R=l.map(r=>w==='conso'?[r.m,r.last?fmt(r.last.c,1):'—',r.ref?fmt(r.ref,1):'—']:w==='docs'?[r.mat,dLab(r),fd(r.dexp)]:[r.mat,r.op||'—',String(panJ(r))]);
  return expDlg(T,D,H,R,[`${l.length} ligne${l.length>1?'s':''}`],{p:()=>repWith(o,()=>makePdf(l)),x:()=>repWith(o,()=>makeXlsx(l))},{conso:'consommation',docs:'documents',pan:'pannes'}[w]+'_'+t)}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-hxc]'))hxDates(b.dataset.hxc);else if(b=q('[data-hxf]'))hxFilt(b.dataset.hxf);else if(b=q('[data-hxp]'))hxPdf(b.dataset.hxp);else if(b=q('[data-lst]'))lstPdf(b.dataset.lst);
  else if(b=q('[data-hxx]')){hxClr(b.dataset.hxx);hxGo(b.dataset.hxx)}
  else if(b=q('[data-hxd]')){const[k,d]=b.dataset.hxd.split('|'),h=HX[k];if(h.d&&h.d[0]===d&&h.d[1]===d){h.d=null;$$(k==='f'?'#fPer button':'#mPer button').forEach(x=>x.classList.toggle('on',x.dataset.p===hxP(k)))}else h.d=[d,d];hxGo(k)}});
/* =============== CARBURANT : véhicule choisi, réservoir, montants habituels =============== */
function viCard(m,cb){const v=m&&allMats().find(x=>key(x)===key(m));if(!v)return'';const k=kmAct(v),x=findVeh(v);return`<button type="button" class="vi_" data-vfi="${esc(v)}" aria-label="Ouvrir la fiche de ${esc(v)}"><span class="viC">${carS(v)}<span class="ok_">${CK}</span></span><span><b>${esc(modF(x&&x.mod)||'Véhicule')}</b><small>${k.km!=null?fmt(k.km)+' km le '+fd(k.date).slice(0,5):'Aucun kilométrage'}${cb?' · '+esc(cb):''}</small></span><span class="viF">Fiche${IC6('<path d="M9 5l7 7-7 7"/>',17)}</span></button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-vfi]');if(b){e.preventDefault();openVeh(b.dataset.vfi)}});
let qkK='';
function fUp(){const m=nm(FF.mat.value),v=findVeh(m),on=!!(m&&allMats().some(x=>key(x)===key(m)));{const h=on?viCard(m,fCarb()===S.set.carb?'':fCarb()):'';if($('#fVi').innerHTML!==h)$('#fVi').innerHTML=h;$('#fMatH').style.display=h?'none':''}
  const mt=pn(FF.mnt.value),pr=S.set.prix[fCarb()],l=pn(FF.lit.value)||(mt>0&&pr?mt/pr:null),cap=v&&v.cap,t=$('#fTk');t.hidden=!cap||!l;if(!t.hidden){const r=l/cap;t.className='tank'+(r>1.05?' ov':'')+(r<.17?' lo':'');t.innerHTML=`<i style="transform:scaleX(${Math.min(1,r).toFixed(3)})"></i><b><span>${fmt(l,1)} L</span><span${r>.86?' style="color:#17130a"':''}>${fmt(cap)} L</span></b>`;if(r>1.05)hint('#fMntH',`${fmt(l,1)} L : plus que le réservoir (${fmt(cap)} L). Vérifiez le montant.`,'bad')}
  /* montants les plus fréquents pour ce modèle */
  const md=modOf(m),kk=md+'|'+S.fuel.length;if(kk!==qkK){qkK=kk;const c=new Map();let n=0;for(let i=S.fuel.length;i--&&n<250;){const r=S.fuel[i];if(r.mnt==null||(md&&modOf(r.mat)!==md))continue;n++;c.set(r.mnt,(c.get(r.mnt)||0)+1)}
    let a=[...c].filter(x=>x[1]>1).sort((x,y)=>y[1]-x[1]).slice(0,4).map(x=>x[0]);for(const d of[2000,1500,1000,2500,500])if(a.length<4&&!a.includes(d))a.push(d);a.sort((x,y)=>x-y);$('#fQk').innerHTML=a.map(x=>`<button type="button" data-q="${x}">${fmt(x)}</button>`).join('')}
  if(!t.hidden&&l/cap<=1.05)hint('#fMntH','Normal pour ce réservoir','ok');
  $$('#fQk button').forEach(b=>b.classList.toggle('on',+b.dataset.q===mt));
  const al=$('#fVa'),s=on?state(m):null,km=pn(FF.km.value),re=s&&s.next!=null?s.next-Math.max(s.ka.km??0,isNaN(km)?0:km??0):null;al.hidden=re==null||re>S.set.t1||!!fId;if(!al.hidden){const p=polOn()?polF(m):{f:[]};al.className='al_'+(re<0?' r':'');al.innerHTML=IC6(I6.dr,24)+`<span>${re<0?`Vidange dépassée de ${fmt(-re)} km`:`Vidange dans ${fmt(re)} km`}${p.f.length?' : prévoir '+p.f.map(x=>FN[x].toLowerCase()).join(' et '):''}</span>`}}
$('#fQk').onclick=e=>{const b=e.target.closest('button');if(!b)return;FF.mnt.value=pn(FF.mnt.value)===+b.dataset.q?'':b.dataset.q;fHints()};
/* =============== CHAUFFEURS =============== */
function chRender(){const q=key($('#vhQ').value),l=S.veh.filter(v=>isMine(v.mat)).flatMap(v=>{const r=rotAt(v,today()),d=drvL(v);return d.map(x=>({v,x,on:d.length<2||(r&&r.w===x.i),r,two:d.length>1}))}).filter(o=>!q||key(o.x.n).includes(q)||key(o.v.mat).includes(q)||telN(o.x.t).includes(q)).sort((a,b)=>a.x.n.localeCompare(b.x.n,'ar'));
  $('#vhLs').textContent=`${l.length} chauffeur${l.length>1?'s':''} · ${l.filter(o=>o.on).length} en service`;const dr=myMats||q?[]:drvRank();
  $('#chB').innerHTML=l.length?`<div class="k_ l_">${l.map(({v,x,on,r,two})=>{const t=telN(x.t),i=x.n.trim().split(/\s+/).map(w=>w[0]).slice(0,2).join('');return`<div class="ch_"><span class="av${on?' on':''}"><bdi>${esc(i)}</bdi></span><span data-vh="${esc(v.mat)}" role="button" tabindex="0"><b><bdi>${esc(x.n)}</bdi></b><small>${esc(mS(v.mat))} <u>${esc(v.mat.split('-')[0])}</u> · ${!two?'seul chauffeur':on?'en service':r?'en repos':'relève à saisir'}</small></span>${t?`<a href="tel:${esc(t)}" aria-label="Appeler ${esc(x.n)}">${IC6(I6.ph,20)}</a><button type="button" data-wa="${esc(v.mat)}|${x.i}" aria-label="WhatsApp à ${esc(x.n)}">${ICWA}</button>`:'<span></span><span></span>'}</div>`}).join('')}</div>${dr.length?`<h2>Consommation par chauffeur<span>60 jours</span></h2><div class="k_ l_">${drvHtml(dr)}</div>`:''}`:'<div class="empty">Aucun chauffeur. Ouvrez la fiche d\'un véhicule puis « Modifier ».</div>'}
/* =============== STOCK : fût d'huile, ANNEAU des documents =============== */
let brI=0;const barrel=(p,c)=>{const i='br'+(++brI);return`<svg viewBox="0 0 92 112" aria-hidden="true"><clipPath id="${i}"><path d="M12 14Q46 4 80 14V98Q46 108 12 98Z"/></clipPath><g clip-path="url(#${i})"><path d="M0 0H92V112H0Z" style="fill:var(--sf2)"/><path d="M0 ${(104-90*Math.max(0,Math.min(1,p))).toFixed(1)}H92V112H0Z" fill="${c}"/><path d="M0 0H18V112H0Z" fill="#fff" opacity=".2"/></g><path d="M12 14Q46 4 80 14V98Q46 108 12 98Z" fill="none" style="stroke:var(--ink)" stroke-width="3.500"/><path d="M12 42Q46 50 80 42M12 70Q46 78 80 70" fill="none" style="stroke:var(--ink)" stroke-width="3" opacity=".5"/></svg>`};
const ringD=(n,lvl)=>{if(n==null)return'';const p=n<=0?1:Math.min(1,n/365),c=lvl>=2?'#e23b4a':lvl?'#f59a23':'#1fa565';return`<svg class="ring" viewBox="0 0 54 54" aria-hidden="true"><circle cx="27" cy="27" r="22" fill="none" style="stroke:var(--sf2)" stroke-width="6"/><circle cx="27" cy="27" r="22" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${(138*Math.max(.03,p)).toFixed(1)} 200" transform="rotate(-90 27 27)"/><text x="27" y="32" text-anchor="middle">${n<0?'!':n>999?'999+':n+' j'}</text></svg>`};
/* =============== 6.1 : listes et pages de la maquette =============== */
Object.assign(I6,{ed:'<path d="M4 20l1-4L16 5l3 3L8 19zM13 8l3 3"/>',ph:'<path d="M6 4h3l1.500 4.500L8.500 10a12 12 0 0 0 5.500 5.500l1.500-2L20 15v3a2 2 0 0 1-2 2A14 14 0 0 1 4 6a2 2 0 0 1 2-2z"/>',hi:'<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3.500 2"/>',qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM18 18h2v2h-2z"/>',wr:'<path d="M14.500 6.500a4 4 0 0 0-5.300 5L4 16.700a1.900 1.900 0 0 0 2.700 2.700L12 14.200a4 4 0 0 0 5-5.300l-2.300 2.300-2.200-.6-.6-2.200z"/>',fu:'<path d="M4 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14M3 20h12M7 8h4M14 11h2a2 2 0 0 1 2 2v3a1.500 1.500 0 0 0 3 0V9l-3-3"/>',al:'<path d="M12 4l9 16H3zM12 10v5M12 17.500v.1"/>',dc:'<path d="M7 3h7l4 4v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM9 12h6M9 16h6"/>',pl:'<path d="M12 5v14M5 12h14"/>'});
const ACC={2:'var(--red)',1:'var(--warn)',0:'var(--grn)'},cL=l=>ACC[l>=3?2:l?1:0],mS=m=>{const x=modOf(m);return x?modS(x)[1]||x:'Modèle à saisir'},pl_=(n,t,p)=>`${fmt(n)} ${n>1?p||t+'s':t}`;
const J1=d=>{const o=dObj(d),y=d.slice(0,4)===today().slice(0,4),m=d.slice(0,7)===today().slice(0,7);return d===today()?"Aujourd'hui":`${JL_[o.getDay()]} ${o.getDate()}${m?'':' '+MOIS[o.getMonth()]}${y?'':' '+d.slice(0,4)}`};
/* une ligne touchée montre ses détails et ses boutons */
const OPN=new Set(),ALLK=new Set();
const qR=(id,head,more,nc)=>`<div class="q_${OPN.has(id)?' op':''}"><button type="button" class="q1${nc?' nc_':''}" data-qo="${esc(id)}" aria-expanded="${OPN.has(id)}">${head}</button><div class="q_x">${more}</div></div>`;
/* longues listes : le début, puis « Voir tout » */
function capL(k,l,f,n){const all=ALLK.has(k)||l.length<=n+3;return(all?l:l.slice(0,n)).map(f).join('')+(all?'':`<button type="button" class="more_" data-all="${k}">Voir les ${l.length}</button>`)}
document.addEventListener('click',e=>{const q=e.target.closest('[data-qo]'),a=e.target.closest('[data-all]');
  if(q){const p=q.parentNode,o=!p.classList.contains('op'),k=q.dataset.qo;p.classList.toggle('op',o);q.setAttribute('aria-expanded',o);OPN[o?'add':'delete'](k)}
  if(a){ALLK.add(a.dataset.all);const y=scrollY;if(cur==='maint')({ech:mRenderEch,docs:mRenderDocs,pan:panRender,hist:mRenderHist}[mSub]||(()=>{}))();else if(cur==='fuel')({conso:fRenderConso,hist:fRenderHist}[fSub]||(()=>{}))();else if(cur==='veh')vhShow();scrollTo(0,y)}});
/* filtre par modèle : échéances, consommation, véhicules */
const MF_={e:new Set(),c:new Set(),v:new Set()},mfOk=(k,m)=>(!MF_[k].size||MF_[k].has(modL(m)))&&siHit(k,m),mfN=k=>{const e=$('#mf6_'+k),n=MF_[k].size+(MFS[k]?1:0)+(k==='e'&&mEF!=='all'?1:0);if(e){e.hidden=!n;e.textContent=n}};
async function mfDlg(k){const mo=[...new Set(allMats().map(modL))].sort();const p=ask('Filtres','',[['Afficher','ok','primary'],['Effacer','clr']],`${k==='e'?`<div class="rfh">Afficher</div><div class="chips" data-g="t" style="margin-bottom:14px"><button type="button" data-v="all"${mEF==='all'?' class="on"':''}>Tous les véhicules</button><button type="button" data-v="todo"${mEF==='todo'?' class="on"':''}>À prévoir</button><button type="button" data-v="unk"${mEF==='unk'?' class="on"':''}>Vidange inconnue</button><button type="button" data-v="old"${mEF==='old'?' class="on"':''}>Km ancien</button></div>`:''}${siU().length?`<div class="rfh">Site</div><div class="chips" data-g="s" style="margin-bottom:14px">${[['','Tous les sites'],...siU().map(x=>[x,x]),['-','Sans site']].map(([x,l])=>`<button type="button" data-v="${esc(x)}"${MFS[k]===x?' class="on"':''}>${esc(l)}</button>`).join('')}</div>`:''}<div class="rfh">Modèle</div><div class="chips" data-g="m" style="margin-bottom:16px">${mo.map(x=>`<button type="button" data-v="${esc(x)}"${MF_[k].has(x)?' class="on"':''}>${esc(x)}</button>`).join('')}</div>`);
  $$('#mdX .chips').forEach(c=>c.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(c.dataset.g!=='m')c.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));else b.classList.toggle('on')});
  const a=await p,g=x=>$$(`#mdX [data-g=${x}] .on`).map(b=>b.dataset.v);if(a.v==='no')return;MF_[k]=new Set(a.v==='ok'?g('m'):[]);MFS[k]=a.v==='ok'?g('s')[0]||'':'';if(k==='e')mEF=a.v==='ok'?g('t')[0]||'all':'all';({e:mRenderEch,c:fRenderConso,v:vhList})[k]()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mf6]');if(b)mfDlg(b.dataset.mf6)});
/* pastilles de l'historique */
function hrF(r,d){const l=lit(r),t=r.type&&r.type!=='Plein'?` <span class="tag">${esc(r.type)}</span>`:'';return`<button type="button" class="it f hr_" data-f="${esc(r.id)}"><span>${pM(r.mat)}${t}<small>${d?`${fd(r.date)} · ${fmt(r.km)} km`:`${esc(mS(r.mat))} · ${esc(whoN(r.by).replace(/@.*/,''))}`}${r.ph&&r.ph.length?' · '+ICP:''}</small></span><b>${r.mnt==null?'<span class="tag">En attente</span>':fmt(r.mnt)+' DA'}<small>${[l?fmt(l,1)+' L':'',esc(r.heure||'')].filter(Boolean).join(' · ')}</small></b></button>`}
function hrM(r,d){const f=['fh','fc','fa','fx'].filter(k=>r[k]&&!(k==='fh'&&/filtre.*huile/i.test(r.type)||k==='fc'&&/carburant/i.test(r.type)||k==='fa'&&/air/i.test(r.type))),F={fh:'filtre à huile',fc:'filtre à carburant',fa:'filtre à air',fx:'autres filtres'},x=[r.huile?esc(r.huile)+(r.qte?' '+(isApt(r.type)?'+':'')+qTx(r.qte)+' L':''):'',r.cau?`Raison : ${APC[r.cau]||''}`:'',r.prest?'<bdi>'+esc(r.prest)+'</bdi>':'',r.fan==='n'?'filtre à air nettoyé':r.fan==='b'?'filtre à air bon':'',r.fc&&r.fcq==='x'?'filtre à carburant de qualité excellente':'',r.hr?'hors règle : <bdi>'+esc(r.hr)+'</bdi>':''].filter(Boolean).join(' · ');
  return`<button type="button" class="it m hr_" data-m="${esc(r.id)}"><span>${pM(r.mat)}${kmA(r)?' <span class="tag b">Km</span>':''}<small>${d?fd(r.date):`${esc(mS(r.mat))} · ${esc(whoN(r.by).replace(/@.*/,''))}`}${r.ph&&r.ph.length?' · '+ICP:''}</small></span><b>${r.km!=null?fmt(r.km)+' km':'—'}${r.cout!=null?`<small>${fmt(r.cout)} DA</small>`:''}</b><span class="op_">${esc(mLabT(r))}${f.length?', '+(f.includes('fc')&&f.includes('fa')?[f.includes('fh')?F.fh:'','filtres carburant et air',f.includes('fx')?F.fx:''].filter(Boolean).join(', '):f.map(k=>F[k]).join(', ')):''}${x?`<small>${x}</small>`:''}</span></button>`}
/* =============== CARBURANT =============== */
function fRenderHist(){hxBar('f');const l=hxL('f').sort((x,y)=>ordF(y).localeCompare(ordF(x)));$('#fK').innerHTML=kF(l);
  if(!l.length){$('#fList').innerHTML='<div class="empty">Aucun plein pour cette période.</div>';return}
  const D=[...new Set(l.map(r=>r.date))],n=ALLK.has('fh')?D.length:20;$('#fList').innerHTML=D.slice(0,n).map(d=>{const z=l.filter(r=>r.date===d);return`<h2>${J1(d)}<span>${fmt(sum(z,r=>r.mnt))} DA</span></h2><div class="k_ l_">${z.map(r=>hrF(r)).join('')}</div>`}).join('')+(D.length>n?'<button type="button" class="gh_" data-all="fh">Afficher les jours précédents</button>':'')}
function mRenderHist(){hxBar('m');const l=hxL('m').sort((x,y)=>ordM(y).localeCompare(ordM(x)));$('#mK').innerHTML=kM(l);
  if(!l.length){$('#mList').innerHTML='<div class="empty">Aucune intervention pour ce filtre.</div>';return}
  const D=[...new Set(l.map(r=>r.date))],n=ALLK.has('mh')?D.length:30;$('#mList').innerHTML=D.slice(0,n).map(d=>{const z=l.filter(r=>r.date===d);return`<h2>${J1(d)}<span>${z.length}</span></h2><div class="k_ l_">${z.map(r=>hrM(r)).join('')}</div>`}).join('')+(D.length>n?'<button type="button" class="gh_" data-all="mh">Afficher les jours précédents</button>':'')}
function cRow(s){const mx=Math.max(s.last.c,s.ref||0)*1.25,w=Math.min(100,s.last.c/mx*100),rp=s.ref?s.ref/mx*100:null,mo=mS(s.m),t=!s.ref?'Pas encore de référence':s.lvl||s.ecart>0?`${s.ecart>=0?'+':''}${fmt(s.ecart)} % par rapport ${/même|autre|méd/i.test(s.refT||'')?'aux autres '+mo:'à la référence'}`:'Normal';
  return qR('c|'+s.m,`${carS(s.m)}<div><div class="a_">${pM(s.m)}<b style="color:${s.lvl?'var(--red)':s.ref?'var(--grn)':'var(--ink)'}">${fmt(s.last.c,1)} L</b></div><div class="ba_"><i class="gr_" style="width:${w.toFixed(0)}%;background:${s.lvl?'#e23b4a':'#1fa565'}"></i>${rp!=null?`<u style="inset-inline-start:${rp.toFixed(0)}%"></u>`:''}</div><small style="margin:0">${esc(!s.lvl&&s.ecart!=null&&s.ecart<=5?'Normal':t)}</small></div>`,
   `<div class="vm"><span>${esc(modF(s.v&&s.v.mod))} · sur ${fmt(s.last.km)} km · ${pl_(s.last.n,'plein')}${s.v&&s.v.cap?' · réservoir '+fmt(s.v.cap)+' L':''}</span></div><div class="vm"><span>${s.ref?'Réf. '+fmt(s.ref,1)+' ('+esc(s.refT)+')':'Pas encore de référence'}</span></div><div class="vm"><span>Moyenne ${s.win?'60 j':'récente'} : ${fmt(s.avg,1)} L/100</span><span>${s.cpk!=null?fmt(s.cpk,1)+' DA/km':''}</span></div><div class="va"><button type="button" data-vh="${esc(s.m)}">Ouvrir la fiche</button><button type="button" class="g" data-evc="${esc(s.m)}">Référence, réservoir</button></div>`)}
function drvHtml(l){return l.map((o,i)=>`<div class="it hr_" style="cursor:default"><span><strong style="font-size:15.5px">${i+1}. <bdi>${esc(o.n)}</bdi></strong><small>${esc(o.v.map(m=>mS(m)+' '+m.split('-')[0]).join(', '))} · ${fmt(o.km)} km${o.an?` · ${pl_(o.an,'anomalie')}`:''}</small></span><b>${o.avg!=null?fmt(o.avg,1)+' L':'—'}<small style="color:${o.ec==null?'var(--mut)':o.ec>S.set.seuilC?'var(--red)':o.ec>0?'var(--warn)':'var(--grn)'}">${o.ec==null?(o.K<CKM?'moins de '+fmt(CKM)+' km':'sans référence'):(o.ec>=0?'+':'')+fmt(o.ec)+' %'}</small></b></div>`).join('')}
function fRenderConso(){mfN('c');const cq=key($('#cQ').value),st=allMats().filter(m=>(!cq||key(m).includes(cq))&&mfOk('c',m)).map(vStat),ok=st.filter(s=>s.last).sort((a,b)=>b.lvl-a.lvl||(b.ecart??-1e9)-(a.ecart??-1e9)||a.m.localeCompare(b.m)),an=anom().filter(x=>(!cq||key(x.m).includes(cq))&&mfOk('c',x.m)),k=fleetK(st);
  $('#cK').innerHTML=`<div class="k_ bigc_"><div><div class="lb_">Moyenne du parc</div><strong>${k.avg!=null?fmt(k.avg,1):'—'}<small>L/100 km</small></strong></div><div><b>${k.cpk!=null?fmt(k.cpk,1)+' DA':'—'}</b><small class="mu_" style="margin:0">par km</small></div></div>`;
  $('#cAnW').hidden=!an.length;$('#cAnN').textContent=an.length||'';$('#cAn').innerHTML=an.map(x=>`<button type="button" class="wi q1 q_" data-anf="${esc(x.id)}">${carS(x.m)}<span><b>${pM(x.m)}</b> <strong style="display:block;font-size:14.6px;margin-top:3px;color:${x.lvl>1?'var(--red)':'var(--warn)'}">${esc(x.t)}</strong><small>${esc(x.d)}</small></span></button>`).join('');
  const dr=myMats?[]:drvRank();$('#cDrvW').hidden=!dr.length;if(dr.length)$('#cDrv').innerHTML=drvHtml(dr);
  const pa=st.filter(s=>s.part).sort((a,b)=>b.part.km-a.part.km),no=st.length-ok.length-pa.length;
  $('#cList').innerHTML=(ok.length?`<h2 class="f_">Par véhicule<span>trait = référence</span></h2><div class="k_ l_">${ok.map(cRow).join('')}</div>`:`<div class="empty">Pas encore de mesure : un véhicule doit parcourir ${fmt(CKM)} km entre des pleins enregistrés.</div>`)
    +(pa.length?`<h2>Pas encore assez de km<span>${pa.length}</span></h2><div class="k_ l_">${capL('cp',pa,s=>`<div class="q_ q1" style="cursor:default">${carS(s.m)}<div><div class="a_">${pM(s.m)}<b style="color:var(--mut)">${fmt(s.part.km)} km</b></div><div class="ba_"><i style="width:${Math.min(100,s.part.km/CKM*100).toFixed(0)}%;background:#8a86a0"></i></div><small style="margin:0">Mesure à partir de ${fmt(CKM)} km</small></div></div>`,6)}</div>`:'')
    +(no?`<p class="note">${no} véhicule${no>1?'s':''} sans mesure : au moins deux pleins avec montant sont nécessaires.</p>`:'')}
/* =============== ENTRETIEN : ÉCHÉANCES =============== */
function vRow({m,s,v}){const lv=s.lv,k0=s.fst?0:lv?lv.km:null,int=k0!=null&&s.next!=null?s.next-k0:null,done=int&&s.kc!=null?Math.max(0,Math.min(100,(s.kc-k0)/int*100)):0,P=polOn()&&!s.kmw?polF(m):{f:[]},c=s.lvl>=3?'#e23b4a':s.lvl?'#f59a23':'#1fa565';
  const t=s.kmw?'Km à saisir':s.rest!=null?(s.rest<0?'+'+fmt(-s.rest):fmt(s.rest))+' km':lv&&lv.pdate?fd(lv.pdate).slice(0,5):lv?'Km inconnu':'';
  return`<div class="q_"><button type="button" class="q1" data-vh="${esc(m)}">${carS(m)}<div><div class="a_">${pM(m)}<b style="color:${t&&(lv||s.kmw||s.fst)?cL(s.lvl):'var(--mut)'}">${t}</b></div>${s.next!=null?`<div class="ba_"><i class="gr_" style="width:${Math.max(3,done).toFixed(0)}%;background:${c}"></i></div>`:''}${lv?`<div class="tgs"${s.next!=null?'':' style="margin-top:7px"'}><span>Vidange</span>${P.f.map(k=>`<span>${FS_[k]}</span>`).join('')}${s.est?'<span>GPS</span>':''}${kOld(s)?'<span class="w">Km ancien</span>':''}${siTg(m)}</div>`:s.fst?`<div class="tgs"><span>Première vidange</span>${siTg(m)}</div>`:`<small>${esc(modF(v&&v.mod)||'Modèle à saisir')} · aucune vidange enregistrée</small>${siOf(m)?`<div class="tgs" style="margin-top:7px">${siTg(m)}</div>`:''}`}</div></button></div>`}
const EFF={todo:r=>r.s.lvl>0,unk:r=>r.s.unk,old:r=>kOld(r.s)};
function mRenderEch(){stZ();mRenderKmA();mfN('e');const rows=ech(),c=l=>rows.filter(r=>r.s.lvl===l).length;
  $('#mLv').innerHTML=`<div class="l4"><b>${c(4)}</b><small>En retard</small></div><div class="l3"><b>${c(3)}</b><small>Échéance</small></div><div class="l2"><b>${c(2)}</b><small>Importante</small></div><div class="l1"><b>${c(1)}</b><small>Avertiss.</small></div>`;
  const eq=key($('#eQ').value),list=(!eq&&EFF[mEF]?rows.filter(EFF[mEF]):rows).filter(r=>(!eq||mqS(r.m,eq))&&mfOk('e',r.m));$('#mPrep').innerHTML=prepCard()+siCh('e')+(mEF==='unk'||mEF==='old'?`<div class="prep"><span><b>${mEF==='unk'?'Dernière vidange inconnue':'Kilométrage à actualiser'}</b><small>${mEF==='unk'?'Saisissez la dernière vidange pour activer l\'alerte':'Aucun relevé depuis plus de 30 jours'}</small></span><button type="button" data-sfp="${esc(MFS.e)}">Fiche à remplir</button></div>`:'');
  $('#mEch').innerHTML=!rows.length?'<div class="empty">Aucun véhicule pour l\'instant. Enregistrez une vidange pour suivre ses échéances.</div>':!list.length?'<div class="empty">Aucun véhicule pour ce filtre.</div>':[['En retard',r=>r.s.lvl>=3,99],['Bientôt',r=>r.s.lvl===1||r.s.lvl===2,99],['À jour',r=>!r.s.lvl&&!r.s.unk,8],['Dernière vidange inconnue',r=>r.s.unk,4]].map(([t,f,n],i)=>{const g=list.filter(f);return g.length?`<h2>${t}<span>${g.length}</span></h2><div class="k_ l_">${eq?g.map(vRow).join(''):capL('e'+i,g,vRow,n)}</div>`:''}).join('')}
/* carte de la fiche : prochaine vidange */
function vdCard(m,s,v){const P=polF(m),on=polOn(),n=P.n==null?0:P.n,rt=s.kmw?`Km à saisir pour la vidange du ${fd(s.lv.date)}`:s.rest==null?(s.lv?'Kilométrage actuel inconnu':'Dernière vidange inconnue : saisissez-la pour activer l\'alerte'):s.rest>=0?`Dans ${fmt(s.rest)} km, à ${fmt(s.next)} km`:`Dépassée de ${fmt(-s.rest)} km, prévue à ${fmt(s.next)} km`;
  const ga=gauge(m,s);return`<div class="vd_">${ga}<h3${ga?'':' style="margin-top:0"'}>${esc(s.fst?'Première vidange':on&&P.n!=null?polT(P):'Vidange')}</h3>${ga?'':`<p style="${s.lvl?'color:'+cL(s.lvl)+';font-weight:650':''}">${esc(rt)}</p>`}<p>${P.rep?`Reporté : ${esc(P.rep)}`:''}</p>${on?P.f.map(k=>`<button type="button" class="fi_" data-vid="${esc(m)}" data-fs="${k}">${IC6(I6.dr,22)}${FN[k]}<u></u></button>`).join('')+fbR(P,m)+fhN_(P).map(h=>`<p class="fbx_">${esc(fhT_(h))}</p>`).join('')+(fhY_(P).length>1?`<p class="fbx_">${fhY_(P).length} changements hors règle en 12 mois</p>`:''):''}<button type="button" class="primary" data-vid="${esc(m)}" data-fs="${on?P.f.join(','):''}">${on&&P.f.length?'Tout est fait':'Vidange faite'}</button><div class="ln2"><button type="button" data-ukm="${esc(m)}">Mettre à jour le km</button>${on?`<button type="button" data-pole="${esc(m)}">Corriger les filtres</button>`:''}</div>${on&&canWrite()?`<button type="button" class="fhr_" data-fhr="${esc(m)}">Filtre changé hors règle</button>`:''}</div>`}
/* =============== DOCUMENTS, PANNES, STOCK =============== */
function dRow({d,lvl,n},fi){const w=lvl>=0;return qR('d|'+d.id,`<span>${fi===true?`<strong style="font-size:15.5px">${esc(dLab(d))}</strong><small>${d.dexp?fd(d.dexp):'Sans date'}</small>`:`${pM(d.mat)}<small>${esc(dLab(d))}${d.dexp?' · '+fd(d.dexp):''}${w?'':' · remplacé'}</small>`}</span>${w&&n!=null?ringD(n,lvl):'<span></span>'}`,
  `<div class="vm"><span>${d.dexp?'Expire le <strong>'+fd(d.dexp)+'</strong>'+(w?' · '+esc(dTxt(n)):''):'Sans date d\'expiration'}</span></div>${d.org||d.ref?`<div class="vm"><span>${esc(d.org||'')}${d.ref?(d.org?' · ':'')+'n° '+esc(d.ref):''}</span></div>`:''}${d.dem||d.cout!=null||d.ph&&d.ph.length?`<div class="vm"><span>${[d.dem?'Émis le '+fd(d.dem):'',d.cout!=null?fmt(d.cout)+' DA':'',d.ph&&d.ph.length?ICP+' '+d.ph.length:''].filter(Boolean).join(' · ')}</span></div>`:''}<div class="va"><button type="button" data-ed="${esc(d.id)}">Ouvrir</button>${w?`<button type="button" class="g" data-rd="${esc(d.id)}">Renouveler</button>`:''}</div>`,1)}
function mRenderDocs(){if(PC()){pcDocs();return}const cur=docCur(),cs=new Set(cur.values()),q=key($('#dQ').value),rows=[...cs].map(d=>({d,lvl:dLvl(d),n:daysTo(d.dexp)})),c=f=>rows.filter(f).length,old=S.docs.filter(d=>!cs.has(d));
  $('#dLv').innerHTML=`<div class="l4"><b>${c(r=>r.lvl===4)}</b><small>Expirés</small></div><div class="l3"><b>${c(r=>r.lvl===3||r.lvl===2)}</b><small>≤ ${S.set.du} jours</small></div><div class="l1"><b>${c(r=>r.lvl===1)}</b><small>≤ ${S.set.dj} jours</small></div><div class="l0"><b>${c(r=>r.lvl===0)}</b><small>À jour</small></div>`;
  let l=dF==='all'?S.docs.map(d=>({d,lvl:cs.has(d)?dLvl(d):-1,n:daysTo(d.dexp)})):rows;if(dF==='todo')l=l.filter(r=>r.lvl>0);if(q)l=l.filter(r=>mqS(r.d.mat,q));
  l.sort((a,b)=>(a.n??1e9)-(b.n??1e9)||a.d.mat.localeCompare(b.d.mat));
  $('#dList').innerHTML=!S.docs.length?'<div class="empty">Aucun document. Ajoutez l\'assurance, le contrôle technique, la carte grise ou la vignette de chaque véhicule : l\'application vous alertera avant l\'expiration.</div>'
    :(!l.length?`<div class="empty">${dF==='todo'?`Aucun document à renouveler dans les ${S.set.dj} prochains jours.`:'Aucun document pour ce filtre.'}</div>`:[['Expirés',r=>r.lvl===4,99],['Expirent bientôt',r=>r.lvl>0&&r.lvl<4,15],['Valides',r=>r.lvl===0,10],['Remplacés',r=>r.lvl<0,20]].map(([t,f,n],i)=>{const g=l.filter(f);return g.length?`<h2${i?'':' class="f_"'}>${t}<span>${g.length}</span></h2><div class="k_ l_">${q?g.map(dRow).join(''):capL('d'+i,g,dRow,n)}</div>`:''}).join(''))
    +(old.length?`<button type="button" class="gh_" data-dold="1" style="margin-top:8px">${dF==='all'?'Masquer':'Voir'} les documents remplacés (${old.length})</button>`:'')}
document.addEventListener('click',e=>{if(e.target.closest('[data-dold]')){dF=dF==='all'?'cur':'all';mRenderDocs()}});
function pBig(r){return`<div class="cv_ w_ r"><span class="g">${carS(r.mat)}</span><span class="x">${pM(r.mat)}<em>${panJ(r)?'En panne depuis '+jT(panJ(r)):"En panne depuis aujourd'hui"}</em><small><bdi>${esc(r.op||'')}</bdi>${r.prest?' · garage <bdi>'+esc(r.prest)+'</bdi>':''}${r.km!=null?' · '+fmt(r.km)+' km':''} · le ${fd(r.date)}${r.cout!=null?' · '+fmt(r.cout)+' DA':''}${r.ph&&r.ph.length?' · '+ICP:''}</small><button type="button" class="primary" data-pr="${esc(r.id)}">Remettre en service</button><button type="button" class="btn" data-pn="${esc(r.id)}" style="min-height:46px;box-shadow:none;background:var(--sf2)">Ouvrir</button></span></div>`}
const pRow=r=>`<button type="button" class="it hr_" data-pn="${esc(r.id)}"><span>${pM(r.mat)}<small>${fd(r.date)}${r.rem?' au '+fd(r.rem):''}${r.prest?' · <bdi>'+esc(r.prest)+'</bdi>':''}</small></span><b>${panJ(r)?jT(panJ(r)):'< 1 jour'}<small><bdi>${esc(r.op||'')}</bdi></small></b></button>`;
function panRender(){const q=key($('#pnQ').value),l=pans().filter(r=>(pnF==='all'||(pnF==='open')===panOpen(r))&&(!q||key(r.mat).includes(q))).sort((a,b)=>panOpen(b)-panOpen(a)||b.date.localeCompare(a.date)),o=l.filter(panOpen),d=l.filter(r=>!panOpen(r)),mo=today().slice(0,7),a=d.filter(r=>r.rem.slice(0,7)===mo),z=d.filter(r=>r.rem.slice(0,7)!==mo);
  $('#pnK').innerHTML=kP(l);$('#pnL').innerHTML=(o.length?o.map(pBig).join(''):pnF==='done'?'':'<div class="empty">Aucun véhicule en panne.</div>')+(a.length?`<h2>Réparées ce mois<span>${a.length}</span></h2><div class="k_ l_">${a.map(pRow).join('')}</div>`:'')+(z.length?`<h2>Réparées avant<span>${z.length}</span></h2><div class="k_ l_">${capL('pz',z,pRow,10)}</div>`:'')+(l.length?`<p class="note" style="text-align:center">${pl_(l.length,'panne')} · ${pl_(sum(l,panJ),'jour')} d'arrêt · ${fmt(sum(l,r=>r.cout))} DA</p>`:'')}
function skRender(){const l=stkAll().sort((a,b)=>a.a.cat.localeCompare(b.a.cat)*-1||a.a.nom.localeCompare(b.a.nom)),lim=addD(today(),-30),H=l.filter(x=>x.a.cat==='huile'),O=l.filter(x=>x.a.cat!=='huile'),q=x=>fmt(x.q,x.q%1?1:0)+' '+esc(x.a.u);
  const al=l.filter(x=>x.lvl&&x.b).map(x=>{let t;if(x.q<0)t='quantité négative, une entrée manque';else if(!x.q)t='stock épuisé';else if(x.a.cat==='huile'){const u=S.maint.filter(r=>isVid(r.type)&&r.qte&&nOil(r.huile)===nOil(x.a.hu)).slice(-40).map(r=>+r.qte),n=Math.floor(x.q/(medN(u)||7));t=n?`il reste de quoi faire ${pl_(n,'vidange')}`:'pas assez pour une vidange'}else t='reste '+q(x);return`<button type="button" class="al_${x.lvl===2?' r':''}" style="width:100%;border:0;text-align:start" data-skz="${esc(x.a.id)}">${IC6(I6.dr,24)}<span>${esc(x.a.cat==='huile'?x.a.hu||x.a.nom:x.a.nom)} : ${t}</span></button>`}).join('');
  $('#skL').innerHTML=l.length?(H.length?`<div class="k_"><div class="brl_">${H.map(x=>{const mx=Math.max(x.q,(x.a.min||0)*3,1);return`<button type="button" data-skz="${esc(x.a.id)}">${barrel(x.q/mx,x.lvl?'#e23b4a':/15W/i.test(x.a.hu||'')?'#c07a2a':'#e0a021')}<b style="${x.lvl?'color:var(--red)':''}">${q(x)}</b><small>${esc(x.a.hu||x.a.nom)}</small></button>`}).join('')}</div></div>`:'')+al+(O.length?`<h2 class="f_">Filtres et autres<span>${O.length}</span></h2><div class="k_ l_">${O.map(x=>`<button type="button" class="it hr_" data-skz="${esc(x.a.id)}"><span><strong style="font-size:15.5px">${esc(x.a.nom)}</strong><small>${skCat[x.a.cat]}${x.a.mod?' · '+esc(modF(x.a.mod)):''}${x.a.min!=null?' · minimum '+fmt(x.a.min):''}</small></span><b style="${x.lvl?'color:var(--red)':''}">${x.b?q(x):'À compter'}</b></button>`).join('')}</div>`:'')
   :`<div class="empty">Aucun article en stock.${skAdm()?' Touchez « Mes huiles » pour démarrer avec les huiles que vous utilisez déjà : il suffit de saisir la quantité présente.':''}</div>`;
  {const c=new Map(),d=addD(today(),-365);for(const r of S.maint)if(isApt(r.type)&&r.date>=d&&isMine(r.mat)){const k=key(r.mat),o=c.get(k)||{m:r.mat,q:0,n:0};o.q+=+r.qte||0;o.n++;c.set(k,o)}const L=[...c.values()].sort((a,b)=>b.q-a.q);
    $('#skL').insertAdjacentHTML('beforeend',L.length?`<h2>Huile ajoutée en 12 mois<span>${qTx(sum(L,x=>x.q))} L</span></h2><div class="k_ l_">${capL('ap',L,x=>{const A=aptOf(x.m);return`<div class="q_"><button type="button" class="q1" data-vh="${esc(x.m)}">${carS(x.m)}<div><div class="a_">${pM(x.m)}<b style="color:${A.lvl?cL(A.lvl>1?3:1):'var(--ink)'}">${qTx(x.q)} L</b></div><small>${esc([pl_(x.n,'appoint'),A.rate!=null?qTx(A.rate)+' L pour 1 000 km':''].filter(Boolean).join(' · '))}</small></div></button></div>`},8)}</div>`:'')}
  $('#skB').innerHTML='<button class="btn" type="button" data-fhu="1">Feuille d\'huile</button>'+(canWrite()&&l.length?'<button class="primary" type="button" data-skm="">Ajouter une entrée</button>':skAdm()?'<button class="primary" type="button" data-skq="1">Mes huiles</button>':'')+(skAdm()?'<button class="gh_" type="button" data-ska="1">Nouvel article</button>':'')+(l.length?'<p class="note" style="margin:2px 2px 0">Touchez un article pour l\'inventaire et le détail. Chaque vidange et chaque appoint retirent automatiquement leur huile et leurs filtres.</p>':'')}
/* feuille d'huile : même papier que l'atelier, 35 lignes par page */
const fhL=(a,b)=>S.maint.filter(r=>oilR(r)&&r.date>=a&&r.date<=b&&isMine(r.mat)).sort((x,y)=>x.date.localeCompare(y.date)||(x.ts||0)-(y.ts||0)||x.mat.localeCompare(y.mat));
const fhR=r=>[fd(r.date),r.mat,r.km!=null?fmt(r.km):'',r.qte!=null?qTx(+r.qte):'',nOil(r.huile||''),isApt(r.type)?'Appoint':r.cout!=null?String(Math.round(r.cout))+',00':''],FHH=['Date','Matricule','Km','Litre',"Type d'huile",'Prix'];
function fhPdf(t,l){if(!window.jspdf)throw new Error('Module PDF non chargé');const doc=new window.jspdf.jsPDF({unit:'mm',format:'a4'}),N=35;for(let p=0;p<Math.max(1,Math.ceil(l.length/N));p++){if(p)doc.addPage();doc.setTextColor(0,0,0);doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(t,105,20,{align:'center'});const b=l.slice(p*N,p*N+N).map(fhR);while(b.length<N)b.push(['','','','','','']);
    doc.autoTable({startY:27,margin:{left:16,right:16,bottom:5},theme:'grid',head:[FHH],body:b,pageBreak:'avoid',styles:{font:'helvetica',fontSize:10.5,halign:'center',valign:'middle',textColor:[0,0,0],lineColor:[0,0,0],lineWidth:.3,cellPadding:{top:.6,bottom:.6,left:1,right:1},minCellHeight:6.95},headStyles:{fillColor:false,textColor:[0,0,0],fontStyle:'bold',fontSize:11},columnStyles:{0:{cellWidth:30},1:{cellWidth:49},2:{cellWidth:30},3:{cellWidth:18},4:{cellWidth:28},5:{cellWidth:23}}})}return doc.output('blob')}
function fhXls(t,l){if(!window.XLSX)throw new Error('Module Excel non chargé');const wb=XLSX.utils.book_new(),ws=XLSX.utils.aoa_to_sheet([[t],FHH,...l.map(r=>[fd(r.date),r.mat,r.km??'',r.qte!=null?+r.qte:'',nOil(r.huile||''),isApt(r.type)?'Appoint':r.cout??''])]);ws['!cols']=[12,20,12,8,13,12].map(w=>({wch:w}));ws['!merges']=[{s:{r:0,c:0},e:{r:0,c:5}}];XLSX.utils.book_append_sheet(wb,ws,'Huile');return new Blob([XLSX.write(wb,{bookType:'xlsx',type:'array'})],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})}
document.addEventListener('click',async e=>{if(!e.target.closest('[data-fhu]'))return;let a=today().slice(0,8)+'01',b=today(),t=S.fhT||"Le Premier Réservoir d'Huile",er='';
  for(;;){const q=await ask("Feuille d'huile",'Vidanges et appoints de la période, sur la même feuille que l\'atelier.',[['Continuer','ok','primary'],['Annuler','no']],`${er?`<p class="err">${esc(er)}</p>`:''}<div class="fld"><label for="fhT">Titre</label><input id="fhT" value="${esc(t)}"></div><div class="row2"><div class="fld"><label for="fhA">Du</label><input type="date" id="fhA" value="${a}"></div><div class="fld"><label for="fhB">Au</label><input type="date" id="fhB" value="${b}"></div></div>`);
    if(q.v!=='ok')return;a=q.fhA;b=q.fhB;t=(q.fhT||'').trim()||"Le Premier Réservoir d'Huile";er=!a||!b||a>b?'Dates invalides.':'';if(er)continue;S.fhT=t;persist();const l=fhL(a,b);if(!l.length){er='Aucune vidange ni appoint sur cette période.';continue}
    return expDlg(t,`${fd(a)} au ${fd(b)}`,['Date','Matricule','L','Prix'],l.map(r=>{const x=fhR(r);return[x[0].slice(0,5),x[1],x[3],x[5]]}),[`${l.length} ligne${l.length>1?'s':''}`,`${fmt(sum(l,r=>isApt(r.type)?0:r.cout))} DA`],{p:()=>fhPdf(t,l),x:()=>fhXls(t,l)},'feuille_huile_'+dS(a)+'_'+dS(b))}});
/* un article du stock */
document.addEventListener('click',async e=>{const b=e.target.closest('[data-skz]');if(!b)return;const x=stkAll().find(z=>z.a.id===b.dataset.skz);if(!x)return;const c=sum(x.u.filter(z=>z.r.date>=addD(today(),-30)),z=>z.n);
  const a=await ask(x.a.nom,`${!x.b?'Inventaire à faire':x.lvl===2?(x.q<0?'Quantité à vérifier':'Épuisé'):x.lvl?'Stock bas':'Stock suffisant'} : ${fmt(x.q,x.q%1?1:0)} ${x.a.u}${x.a.min!=null?'\nMinimum : '+fmt(x.a.min)+' '+x.a.u:''}\nUtilisé en 30 jours : ${fmt(c,c%1?1:0)} ${x.a.u}`,[...(canWrite()?[['Entrée','in','primary']]:[]),...(skAdm()?[['Inventaire','inv']]:[]),['Mouvements et réglages','det'],['Fermer','no']]);
  if(a.v==='in')skMv(x.a.id);else if(a.v==='inv')skMv(x.a.id,true);else if(a.v==='det')skDet(x.a.id)});
/* =============== VÉHICULES, ÉQUIPES =============== */
function vhLs_(q){if(PC()){pcVeh();return}mfN('v');const ms=allMats().filter(m=>mfOk('v',m)).sort((a,b)=>a.localeCompare(b)),l=ms.filter(m=>{if(!q)return true;const v=findVeh(m);return mqS(m,q)||(v&&v.anc||[]).some(a=>key(a.m).includes(q))||key(v&&v.mod||'').includes(q)||key(v&&v.cond||'').includes(q)}),dl=new Map(docAlerts().filter(x=>x.lvl>=3).map(x=>[key(x.d.mat),x]));
  $('#vhLs').textContent='';$('#vhList').innerHTML=`<li>${siCh('v')}</li>`+(l.length?`<li><h2 class="f_">Fiches<span>${l.length}</span></h2><div class="k_ l_">${l.map(m=>{const v=findVeh(m),k=kmAct(m),st=state(m),cs=vStat(m),d=dl.get(key(m)),pn=panCur(m),T=(t,r)=>`<span style="background:var(--${r?'red':'warn'}S);color:var(--${r?'red':'warn'})">${t}</span>`,tg=(pn?T('En panne',1):'')+(st.lvl?T('Vidange',st.lvl>=3):st.unk?T('Vidange inconnue'):'')+(d?T(esc(dLab(d.d)),1):'')+(cs.lvl?T('Conso',cs.lvl>1):'')+siTg(m);
    return`<div class="q_"><button type="button" class="q1 it v" data-vh="${esc(m)}">${carS(m)}<div><div class="a_">${pM(m)}</div><small>${esc(modF(v&&v.mod)||'Fiche à compléter')}${k.km!=null?' · '+fmt(k.km)+' km':''}</small>${tg?`<div class="tgs" style="margin-top:7px">${tg}</div>`:''}</div></button></div>`}).join('')}</div></li>`:'<li class="empty">Aucun véhicule ne correspond.</li>')}
const eqS={};
function teamCard(v,inF){const l=drvL(v),r=rotAt(v,today()),ed=canEdit(v)&&canWrite(),two=l.length>1,sel=l.find(d=>d.i===(eqS[key(v.mat)]??(r?r.w:l[0]&&l[0].i)))||l[0],t=sel?telN(sel.t):'',n=r?Math.min(ROT,ROT-r.left+1):0;
  const pen=ed?`<button type="button" class="ped_" data-eqe="${esc(v.mat)}" aria-label="Modifier les chauffeurs">${IC6(I6.ed,20)}</button>`:'<span></span>';
  return`<div class="eq_" data-eq6="${esc(v.mat)}">${inF?'':`<div class="hd">${carS(v.mat,modF(v.mod))}<span>${pM(v.mat)}<small>${esc(modF(v.mod))}</small></span>${pen}</div>`}
   ${l.length?`<div class="pr2_">${l.map(d=>{const on=!two||(r&&r.w===d.i);return`<button type="button" class="pe_${on?' w':''}${two&&sel===d&&eqS[key(v.mat)]!=null?' s':''}" data-pe6="${esc(v.mat)}|${d.i}"><u>${two?'AB'[d.i]:'●'}</u><bdi>${esc(d.n)}</bdi><small>${!two?'Seul chauffeur':on?'En service':r?'En repos':'Relève à saisir'}</small>${inF||!telN(d.t)?`<small>${telN(d.t)?telF(telN(d.t)):'sans téléphone'}</small>`:''}</button>`}).join('')}</div>`:'<p class="sub" style="margin:0 0 4px">Aucun chauffeur affecté.</p>'}
   ${r?`<div class="d28"><i class="gr_" style="width:${(n/ROT*100).toFixed(0)}%;${r.left<=1?'background:#e23b4a':r.left<=7?'background:#f59a23':''}"></i></div><div class="d28t"><span>Jour ${n} sur ${ROT}</span><b style="${r.left<=0?'color:var(--red)':''}">${r.left<=0?"Relève aujourd'hui":`Relève le ${dObj(r.next).getDate()} ${MC[dObj(r.next).getMonth()]}, dans ${r.left} j`}</b></div>`:''}
   ${l.length||ed?`<div class="ac3_">${l.length?(t?`<a href="tel:${esc(t)}" aria-label="Appeler ${esc(sel.n)}">Appeler</a><button type="button" data-wa="${esc(v.mat)}|${sel.i}">WhatsApp</button>`:'<span class="no_">Appeler</span><span class="no_">WhatsApp</span>'):''}${ed?two?`<button type="button" class="g" data-eqr="${esc(v.mat)}">${r?'Relève faite':'Saisir la relève'}</button>`:`<button type="button" class="g" data-eqe="${esc(v.mat)}" style="${l.length?'':'grid-column:1/-1'}">${l.length?'Modifier':'Ajouter les chauffeurs'}</button>`:''}</div>${inF&&two&&ed?`<div class="ac3_" style="margin-top:7px;grid-template-columns:1fr"><button type="button" data-eqe="${esc(v.mat)}">Modifier les chauffeurs</button></div>`:''}`:''}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-pe6]');if(!b)return;const[m,i]=b.dataset.pe6.split('|'),v=findVeh(m);if(!v)return;eqS[key(m)]=+i;const c=b.closest('.eq_'),f=!c.querySelector('.hd');c.outerHTML=teamCard(v,f)});
function eqHead(all){const two=all.filter(v=>drvL(v).length>1),no=two.filter(v=>!rotAt(v,today())).length,adm=canEdit(null)&&canWrite()&&(!user||role==='admin'),R=relevs(7),t=R.filter(x=>x.r.left<=0).length,o=R.length-t;if(!two.length)return'';
  return`<div class="prep"><span><b>${t?pl_(t,'relève')+" aujourd'hui":o?pl_(o,'relève')+' sous 7 jours':no?pl_(no,'relève')+' à saisir':'Aucune relève sous 7 jours'}</b><small>${t&&o?`${o} autre${o>1?'s':''} sous 7 jours`:no?`${no===two.length?'Dates':pl_(no,'véhicule')+' sans date'} de relève à indiquer`:`${pl_(sum(all,v=>drvL(v).length),'chauffeur')} · ${pl_(all.length,'véhicule')}`}</small></span>${adm?'<button type="button" id="eqAll">Saisie rapide</button>':''}</div>`}
/* =============== RAPPORTS =============== */
const PER={j:"Aujourd'hui",h:'Hier',s:'Cette semaine',7:'7 jours',m:'Ce mois',pm:'Mois dernier','3m':'3 mois',y:'Cette année',all:'Toutes les dates'},moT=k=>{const t=MOIS[+k.slice(5,7)-1];return t.charAt(0).toUpperCase()+t.slice(1)+' '+k.slice(0,4)},perL=p=>p==='m'?moT(today()):p==='pm'?moT(range('pm')[0]):PER[p]||'';
/* choisir une période : raccourcis et calendrier, avec le nombre de lignes */
async function calSh(o){let[s,e]=o.d||[null,null],ym=(e&&e<=today()?e:today()).slice(0,7),one=false;const T=new Set(o.dates),lab=()=>{const b=$('#mdB .primary');if(!b)return;const n=s?o.count(s,e):null;b.textContent=n==null?'Choisissez une date':`Afficher ${fmt(n)} ${n>1?o.u+'s':o.u}`;b.disabled=!s;b.style.opacity=s?'':.5};
  const p=ask('Choisir les dates','',[['Afficher','ok','primary']],`<div class="chips" id="hxQ" style="margin-bottom:12px">${o.per.map(k=>`<button type="button" data-p="${k}"${!o.d&&o.p===k?' class="on"':''}>${PER[k]}</button>`).join('')}</div><div class="mo_" id="hxM"></div><p class="mu_" style="text-align:center;margin:0 0 12px">Un jour : touchez-le. Une période : touchez le début puis la fin.</p>`),b=$('#hxM'),dr=()=>{b.innerHTML=hxCal(ym,s,e,T);lab()};let res=null;$('#modal')._c=-1;dr();
  $('#hxQ').onclick=x=>{const c=x.target.closest('button');if(!c)return;res={p:c.dataset.p};s=e='0';$('#mdB .primary').disabled=false;$('#mdB .primary').click()};
  b.onclick=x=>{const c=x.target.closest('[data-cm]'),d=x.target.closest('[data-cd]');if(c){const q=new Date(+ym.slice(0,4),+ym.slice(5)-1+ +c.dataset.cm,1);ym=iso(q).slice(0,7)}else if(d){const v=d.dataset.cd;if(!one){s=e=v;one=true}else{[s,e]=v<s?[v,s]:[s,v];one=false}$$('#hxQ .on').forEach(y=>y.classList.remove('on'))}else return;dr()};
  const a=await p;if(a.v!=='ok')return null;return res||(s?{d:[s,e]}:null)}
async function hxDates(k){const f=k==='f',h=HX[k],r=await calSh({d:h.d,p:hxP(k),per:f?['j','h','7','m','pm','3m','y','all']:['j','7','m','pm','3m','y','all'],dates:hxS(k).map(r=>r.date),u:f?'plein':'intervention',count:(a,b)=>{const q=key($(f?'#fQ':'#mQ').value);return hxS(k).filter(r=>r.date>=a&&r.date<=b&&(!q||key(r.mat).includes(q))&&hxOk(k,r)&&(f||!mHT||r.type===mHT)).length}});
  if(!r)return;if(r.d)h.d=r.d;else{h.d=null;if(f)fP=r.p;else mP=r.p;$$(f?'#fPer button':'#mPer button').forEach(b=>b.classList.toggle('on',b.dataset.p===r.p))}ALLK.delete(f?'fh':'mh');hxGo(k)}
const rPt=()=>{const o=$('#rPer .on'),a=$('#rFrom').value,b=$('#rTo').value;return o?perL(o.dataset.p):!a&&!b?PER.all:a&&a===b?J1(a):`Du ${a?fd(a):'début'} au ${b?fd(b):fd(today())}`};
async function rDates(){const o=$('#rPer .on'),a=$('#rFrom').value,b=$('#rTo').value,src=rM==='fuel'?S.fuel:rM==='pan'?pans():S.maint.filter(r=>!isPan(r)),q=src.filter(()=>true),r=await calSh({d:o||!a||!b?null:[a,b],p:o?o.dataset.p:'',per:['j','h','s','7','m','pm','3m','y','all'],dates:src.map(x=>x.date),u:rM==='fuel'?'plein':rM==='pan'?'panne':'intervention',count:(x,y)=>q.filter(z=>z.date>=x&&z.date<=y).length});
  if(!r)return;if(r.p)rSetP(r.p);else{$('#rFrom').value=r.d[0];$('#rTo').value=r.d[1];$$('#rPer button').forEach(x=>x.classList.remove('on'));renderRep()}}
const RGP=[['','Aucun'],['veh','Véhicule'],['mod','Modèle'],['day','Jour'],['mo','Mois'],['drv','Chauffeur'],['who','Utilisateur']];
function rNew(){const bi=rM==='bil',dv=rM==='docs'||rM==='veh';for(const i of['#rN1','#rN3'])$(i).hidden=bi;$('#rNd').hidden=dv;$('#rGpW').hidden=bi||dv;if(bi)return;
  $('#rNdT').textContent=rPt();const f=[...rFT().map(x=>x[0]),$('#rMat').value.trim()?'matricule '+nm($('#rMat').value):''].filter(Boolean);$('#rNfT').textContent=f.length?f.join(', '):'Tous les véhicules';
  $('#rGp').innerHTML=RGP.map(([k,t])=>`<button type="button" data-g="${k}"${$('#rGrp').value===k?' class="on"':''}>${t}</button>`).join('');
  const l=rList(),B=(x,u)=>`${x} <small>${u}</small>`,cs=rM==='docs'?new Set(docCur().values()):null,k=rM==='veh'?fleetK(l):null;
  const[t,s]=rM==='fuel'?[B(fmt(sum(l,r=>r.mnt)),'DA'),`${pl_(l.length,'plein')} · ${fmt(sum(l,lit))} L${l.some(r=>r.mnt==null)?`<br>${l.filter(r=>r.mnt==null).length} sans montant`:''}`]:rM==='maint'?[B(fmt(sum(l,r=>r.cout)),'DA'),`${pl_(l.length,'intervention')} · ${pl_(l.filter(r=>isVid(r.type)).length,'vidange')}`]:rM==='pan'?[B(fmt(sum(l,r=>r.cout)),'DA'),`${pl_(l.length,'panne')} · ${pl_(sum(l,panJ),'jour')} d'arrêt`]:rM==='docs'?[B(fmt(l.length),l.length>1?'documents':'document'),`${l.filter(d=>cs.has(d)&&dLvl(d)>0).length} à renouveler`]:[B(k.avg!=null?fmt(k.avg,1):'—','L/100 km'),pl_(l.length,'véhicule')];$('#rNt').innerHTML=t;$('#rNs').innerHTML=s}
$('#rN1').onclick=e=>{const b=e.target.closest('button');if(b)b.id==='rNd'?rDates():rfDialog()};$('#rGp').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('#rGrp').value=b.dataset.g;renderRep()};
/* aperçu, puis le vrai fichier PDF ou Excel */
async function rPrev(){const bi=rM==='bil';let h=[],R=[],ft=['',''],t={bil:'Bilan du mois',fuel:'Relevé de carburant',maint:'Historique entretien',pan:'Pannes et immobilisations',docs:'Documents des véhicules',veh:'Véhicules et consommation'}[rM];const per=bi?$('#blM').selectedOptions[0].textContent:rM==='docs'||rM==='veh'?'situation au '+fd(today()):rPt();
  const mk=()=>{if(bi){const B=blData();h=['','Mois','Avant'];R=B.rows.map(r=>[r[0],r[1],r[2]]);ft=['5 véhicules les plus coûteux',''];return}const l=rList();if(rGrp()){const T=sumTab(l),i=T.head.findIndex(x=>/Montant|Coût/.test(x));h=[T.head[0],'Lignes','DA'];R=T.rows.map(r=>[r[0],String(r.find((x,j)=>j&&j!==i&&typeof x==='number')??''),fmt(r[i])])}else{const z=l.slice().reverse();h={fuel:['Date','Matricule','Litres','DA'],maint:['Date','Matricule','Opération'],pan:['Matricule','Panne','Jours'],docs:['Matricule','Document','Expire'],veh:['Matricule','L/100','Réf.']}[rM];R=(rM==='docs'||rM==='veh'?l:z).map(r=>rM==='fuel'?[fd(r.date).slice(0,5),r.mat,lit(r)!=null?fmt(lit(r),1):'—',r.mnt!=null?fmt(r.mnt):'En attente']:rM==='maint'?[fd(r.date).slice(0,5),r.mat,mLabT(r)]:rM==='pan'?[r.mat,r.op||'—',String(panJ(r))]:rM==='docs'?[r.mat,dLab(r),fd(r.dexp)]:[r.m,r.last?fmt(r.last.c,1):'—',r.ref?fmt(r.ref,1):'—'])}
    ft=[pl_(l.length,rM==='fuel'?'plein':'ligne'),rM==='docs'||rM==='veh'?'':fmt(sum(l,r=>rM==='fuel'?r.mnt:r.cout))+' DA']};mk();if(!R.length){toast('Rien à exporter sur cette période',true);return}
  let k='p';const p=ask('Exporter',`${t} · ${per}`,[['Partager','sh','primary'],['Enregistrer','dl']],`<div id="rpv">${ppv(t,per,h,R,ft)}</div><div class="chips" id="exF" style="justify-content:center;margin-bottom:14px"><button type="button" class="on" data-k="p">PDF</button><button type="button" data-k="x">Excel</button>${rTr()?`<button type="button" data-d="d"${$('#rDet').value==='s'?'':' class="on"'}>Détail</button><button type="button" data-d="s"${$('#rDet').value==='s'?' class="on"':''}>Résumé</button>`:''}${rM==='docs'?`<button type="button" data-ph="1"${$('#rPh').value==='1'?' class="on"':''}>Avec les photos</button>`:''}</div>`);$('#modal')._c=-1;
  $('#exF').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.k){k=b.dataset.k;$$('#exF [data-k]').forEach(x=>x.classList.toggle('on',x===b))}else if(b.dataset.d){$('#rDet').value=b.dataset.d;$$('#exF [data-d]').forEach(x=>x.classList.toggle('on',x===b));renderRep();mk();$('#rpv').innerHTML=ppv(t,per,h,R,ft)}else{const o=$('#rPh').value==='1'?'0':'1';$('#rPh').value=o;b.classList.toggle('on',o==='1');renderRep()}};
  const a=await p;if(a.v==='sh')doExp(k,1);else if(a.v==='dl')doExp(k)}
$('#rPrev').onclick=rPrev;
document.addEventListener('click',async e=>{const b=e.target.closest('[data-rx]');if(!b)return;const k=b.dataset.rx;if(k==='qr')return etDialog(allMats().sort((a,b)=>a.localeCompare(b)));
  if(k==='xl'){const a=await ask('Tableau complet','Toutes les données de chaque rubrique, sans filtre, en Excel.',[['Carburant','fuel','primary'],['Entretien','maint'],['Pannes','pan'],['Documents','docs'],['Véhicules','veh'],['Annuler','no']]);if(a.v==='no')return;const o={rM:a.v},l=repWith(o,()=>rList());if(!l.length){toast('Rien à exporter',true);return}try{await share(repWith(o,()=>makeXlsx(l)),`tableau_${{fuel:'carburant',maint:'maintenance',pan:'pannes',docs:'documents',veh:'vehicules'}[a.v]}_${dS(today())}.xlsx`)}catch(x){toast(x.message||'Export impossible',true)}return}
  if(k==='fv'){const a=await ask('Fiche véhicule','Document A4 à imprimer et à signer.',[['Créer le PDF','ok','primary'],['Annuler','no']],`<div class="fld"><label for="fvM">Matricule</label><input id="fvM" list="fvL" autocomplete="off" inputmode="numeric" placeholder="Écrire le numéro"><datalist id="fvL">${allMats().map(m=>`<option value="${esc(m)}">${esc(modOf(m))}</option>`).join('')}</datalist></div>`);if(a.v!=='ok')return;const q=key(a.fvM),c=allMats().filter(m=>q&&key(m).includes(q)),m=c.find(x=>key(x)===q)||(c.length===1?c[0]:null);if(!m){toast(c.length?`${c.length} véhicules correspondent : écrivez le numéro complet`:'Véhicule introuvable',true);return}try{await share(await makeA4(m),`fiche_vehicule_${key(m)}_${dS(today())}.pdf`)}catch(x){toast(x.message||'PDF impossible',true)}}});
/* =============== RÉGLAGES =============== */
let setCur=null;const PSK='fleetMobile.ps';let psP='b';try{psP=localStorage.getItem(PSK)||'b'}catch(e){}document.documentElement.dataset.ps=psP;
const SPT={acct:'Compte et synchronisation',ntf:'Alertes et rappels',soc:'Société',usr:'Comptes et chauffeurs',pol:'Règle des filtres',carb:'Carburants et prix',ent:'Huiles et intervalles',pub:'Fiche par QR',veh:'Véhicules',bk:'Sauvegarder ou restaurer',dat:'Corbeille et données'};
function setPg(){const on=!!setCur;$('#setL').hidden=on;$('#spB').hidden=!on;$$('#v-set .sp6').forEach(x=>x.classList.toggle('on',x.dataset.sp===setCur));$('#spT').textContent=on?SPT[setCur]:'';if(setCur==='bk')rBk()}
function setLs(){const adm=!user||role==='admin',L=(k,i,t,s)=>`<button type="button" class="ln_" data-sp6="${k}"><i>${IC6(i,21)}</i><span>${esc(t)}<small>${esc(s)}</small></span>${IC6(I6.r,18)}</button>`,us='<circle cx="12" cy="8" r="4"/><path d="M4.500 20a7.500 7.500 0 0 1 15 0"/>',s=S.set;
  $('#sL1').innerHTML=L('acct',us,user?S.myNom||(S.nms||{})[user.id]||user.email:'Non connecté',user?ROLES[role]||role||'':'Se connecter')+L('acct','<path d="M7 18a4.500 4.500 0 0 1-.5-9A6 6 0 0 1 18 10.500 3.800 3.800 0 0 1 17.500 18z"/>','Synchronisation',!user?'Non connecté':pending()?pl_(pending(),'modification')+' à envoyer':lastOk?`Dernière : ${pad(lastOk.getHours())}:${pad(lastOk.getMinutes())}`:'Tout est synchronisé')+L('ntf','<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>','Alertes et rappels','Vidange, documents, pannes, stock');
  $('#sL2').innerHTML=L('soc','<path d="M5 20V5h9v15M14 10h5v10M3 20h18M8 9h3M8 13h3"/>',s.soc||'Société',LIEU)+(user&&role==='admin'?L('usr',us,'Comptes et chauffeurs','Rôles, véhicules affectés'):'')+L('pol',I6.wr,'Règle des filtres',s.pol===false?'Désactivée':'Huile une fois sur deux, carburant au km, air contrôlé')+L('carb',I6.fu,'Carburants et prix',`${s.carb||'Gasoil'} ${fmt(s.prix[s.carb]||0,(s.prix[s.carb]||0)%1?2:0)} DA/L`)+L('ent',I6.dr,'Huiles et intervalles','Alertes, intervalle par défaut, types')+L('pub',I6.qr,'Fiche par QR','Ce que voient les visiteurs')+L('veh','<path d="M4 16v-4l2-5h12l2 5v4M4 12h16M4 16h16M6 16v2.500M18 16v2.500"/>','Véhicules',pl_(S.veh.length,'véhicule'));
  $('#sL3').innerHTML=L('bk','<path d="M12 15V4M8 8l4-4 4 4M5 13v6h14v-6"/>','Sauvegarder ou restaurer',S.bk?'Dernière : '+fd(S.bk):'Aucune sauvegarde sur ce téléphone')+L('dat','<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13"/>','Corbeille et données','30 jours')+(user?L('!pw','<path d="M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3"/>','Changer le mot de passe','Pour ce compte')+L('!out','<path d="M14 4h5v16h-5M4 12h10M10 8l4 4-4 4"/>','Se déconnecter',user.email)+(PC()?`<div class="ln_ vrL"><span>Verrouillage automatique<small>Ordinateur sans utilisation</small></span><select id="vrSel" aria-label="Verrouillage automatique">${[[15,'Après 15 min'],[30,'Après 30 min'],[60,'Après 1 h'],[0,'Jamais']].map(([k,t])=>`<option value="${k}"${vrM()===k?' selected':''}>${t}</option>`).join('')}</select></div>`:''):'');
  $('#sPs').innerHTML=[['a','A. Cadre simple'],['b','B. Numéro en grand'],['c','C. Gris doux'],['d','D. Noir']].map(([k,t])=>`<button type="button" data-ps6="${k}"${psP===k?' class="on"':''}>${pM('000570-424-16').replace('class="pl"',`class="pl fx fx${k}"`)}<span>${t}</span></button>`).join('');setPg()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-sp6]'),p=e.target.closest('[data-ps6]');
  if(a){const k=a.dataset.sp6;if(k==='!pw')pwDialog();else if(k==='!out')logout();else{setCur=k;setPg();navSoon();scrollTo(0,0)}}
  if(e.target.closest('#spB')){setCur=null;setPg();navSoon();scrollTo(0,0)}
  if(p){psP=p.dataset.ps6;document.documentElement.dataset.ps=psP;try{localStorage.setItem(PSK,psP)}catch(x){}setLs()}});
/* nombres écrits avec des espaces : 62 730 */
function grp(el){const v=el.value;if(!/^[\d\s\u00a0\u202f]+$/.test(v))return;if(el===document.activeElement&&el.selectionStart!==v.length)return;const d=v.replace(/\D/g,''),n=d.replace(/\B(?=(\d{3})+(?!\d))/g,' ');if(n!==v)el.value=n}

/* onglets : celui qui est ouvert reste visible */
const tabV=id=>{const w=$(id),b=w&&w.querySelector('.on');if(b)w.scrollLeft=b.offsetLeft-w.offsetLeft-(w.clientWidth-b.offsetWidth)/2};
/* tirer vers le bas pour actualiser */
{let y0=null,d=0,el=null;const mk=()=>{if(!el){el=document.createElement('div');el.className='ptr';el.innerHTML=IC6(I6.re,22);document.body.appendChild(el)}return el};
 addEventListener('touchstart',e=>{y0=scrollY<=0&&e.touches.length===1&&!nvOv()&&$('#gate').hidden&&$('#pub').hidden&&user?e.touches[0].clientY:null;d=0},{passive:true});
 addEventListener('touchmove',e=>{if(y0==null)return;d=e.touches[0].clientY-y0;if(scrollY>0||d<0){d=0;if(el)el.style.opacity=0;return}if(d>18){const k=Math.min(1,d/110),x=mk();x.style.opacity=k;x.style.transform=`translateY(${Math.min(70,d*.42)}px) rotate(${d*2}deg)`}},{passive:true});
 addEventListener('touchend',()=>{if(y0==null)return;y0=null;if(!el)return;if(d>=110){el.classList.add('run');el.style.transform='translateY(48px)';el.style.opacity=1;Promise.resolve(syncNow()).finally(()=>setTimeout(()=>{el.style.opacity=0;el.classList.remove('run')},350))}else el.style.opacity=0;d=0},{passive:true})}
/* =============== SUIVI GPS (WhatsGPS, lecture seule, responsable uniquement) =============== */
const GPV=[['Hassi Messaoud',31.68,6.07],['Ouargla',31.95,5.33],['Touggourt',33.1,6.07],['El Oued',33.37,6.85],['El M\'Ghair',33.95,5.92],['Ghardaïa',32.49,3.67],['Zelfana',32.4,4.22],['Hassi R\'Mel',32.93,3.27],['Laghouat',33.8,2.88],['El Menia',30.58,2.88],['In Amenas',28.04,9.56],['Illizi',26.51,8.48],['Djanet',24.55,9.48],['Bordj Omar Driss',28.15,6.83],['El Borma',31.68,9.25],['In Salah',27.2,2.48],['Adrar',27.87,-.29],['Reggane',26.72,.17],['Timimoun',29.26,.23],['Tamanrasset',22.79,5.53],['Béchar',31.62,-2.22],['Tindouf',27.67,-8.15],['Biskra',34.85,5.73],['Bir El Ater',34.74,8.06],['Tébessa',35.4,8.12],['Khenchela',35.43,7.14],['Batna',35.56,6.17],['Sétif',36.19,5.41],['M\'Sila',35.7,4.54],['Djelfa',34.67,3.26],['Bouira',36.37,3.9],['Sour El Ghozlane',36.15,3.69],['Médéa',36.26,2.75],['Blida',36.47,2.83],['Alger',36.75,3.06],['Boumerdès',36.76,3.47],['Tizi Ouzou',36.71,4.05],['Béjaïa',36.75,5.06],['Constantine',36.36,6.61],['Skikda',36.87,6.91],['Annaba',36.9,7.76],['Oran',35.7,-.64]];
let GP=[],GPJ=new Map(),gpT=0,gpE='',gpF='all',gpP='',gpB=false;
const gpAdm=()=>!!user&&(role==='admin'||!!S.gpsOk&&(role==='saisie'||role==='lecture')),gpBoss=()=>!!user&&role==='admin',gpOf=m=>GP.find(g=>key(g.mat)===key(m));
const gpDist=(a,b,c,d)=>{const r=Math.PI/180,x=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 12742*Math.asin(Math.sqrt(x))};
const gpPl=g=>{if(g.lat==null)return null;let b=null;for(const[n,a,o]of GPV){const d=gpDist(g.lat,g.lon,a,o);if(!b||d<b.d)b={n,d}}return b};
const gpPt=g=>{const p=g.p;return!p?'Position inconnue':p.d<8?'près de '+p.n:`à ${fmt(p.d)} km de ${p.n}`};
const gpMu=g=>!g.vu_at||Date.now()-Date.parse(g.vu_at)>864e5;
const gpSt=g=>gpMu(g)?['Muet','red']:g.etat==='route'||g.etat==='vitesse'?['En route','grn']:g.etat==='hors ligne'?['Hors ligne','mut']:['À l\'arrêt','mut'];
const gpAg=t=>{if(!t)return'jamais de signal';const n=Math.max(0,Math.round((Date.now()-Date.parse(t))/6e4));return n<60?`il y a ${n||1} min`:n<1440?`il y a ${Math.floor(n/60)} h`:n<43200?`depuis ${Math.floor(n/1440)} j`:`depuis le ${fd(iso(new Date(t)))}`};
/* la distance du jour n'est valable que si elle a été lue aujourd'hui */
const gpKm=g=>g.maj&&iso(new Date(g.maj))===today()?+g.km_jour||0:0;
/* compteur estimé = dernier relevé réel + distance GPS depuis la fin de ce jour-là */
function gpEst(m){const g=gpOf(m),k=kmAct(m);if(!g||gpMu(g)||k.km==null||!k.date||g.km_total==null)return null;const j=(GPJ.get(g.car_id)||[]).find(x=>x.jour===k.date);if(!j)return null;const d=Math.max(0,+g.km_total-+j.km_total);return{km:Math.round(k.km+d),d,date:k.date}}
async function gpsLoad(f){if(!gpAdm()){GP=[];gpZ=null;GPX=[];GPJ=new Map();gpT=0;return}if(!sb||!navigator.onLine||gpB||(!f&&Date.now()-gpT<3e5))return;gpB=true;gpT=Date.now();
  try{const{data,error}=await sb.from('gps_boitier').select('*');if(error)throw error;const J=new Map();for(let i=0;;i+=1000){const{data:d,error:e}=await sb.from('gps_jour').select('car_id,jour,km_jour,km_total').gte('jour',iso(new Date(Date.now()-35*864e5))).order('jour').order('car_id').range(i,i+999);if(e)throw e;for(const x of d||[])(J.get(x.car_id)||J.set(x.car_id,[]).get(x.car_id)).push(x);if(!d||d.length<1000)break}
    if(!gpAdm())return;GP=(data||[]).map(g=>({...g,mat:g.mat||g.plaque||g.nom||g.car_id,p:gpPl(g)}));GPJ=J;gpE=''}catch(e){gpE=String(e&&e.message||e)}finally{gpB=false}
  await gpsVit();if(!gpAdm())return;gpHome();if(cur==='home')renderHome();else if(cur==='maint'&&mSub==='ech')mRenderEch();if(cur==='veh'){if(!vhCur&&vhTab==='g')gpRender();else if(vhCur&&!vhQr){const b=$('#gpC');if(b)b.innerHTML=gpCard(vhCur)}}}
function gpHome(){gpVif();pcNav();$('#rGr').hidden=!gpAdm()||!GP.length;const b=$('#hGps');if(!b)return;b.hidden=!gpAdm()||!GP.length;if(b.hidden)return;const r=GP.filter(g=>gpKm(g)>=1);$('#hGpsS').textContent=`${pl_(r.length,'véhicule')} · ${fmt(sum(r,gpKm))} km aujourd'hui${gpXj().length?` · ${gpXj().length} excès`:''}`}
const gpMap=g=>g.lat==null?'':`https://www.google.com/maps/search/?api=1&query=${+g.lat},${+g.lon}`,GPIN='<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>';
const GPF={v:()=>false,all:()=>true,r:g=>!gpMu(g)&&gpKm(g)>=1,s:g=>!gpMu(g)&&!(gpKm(g)>=1),m:gpMu};
function gpRender(){const box=$('#gpBx');if(!GP.length){box.innerHTML=`<div class="empty">${gpE?'Suivi GPS indisponible : '+esc(gpE):navigator.onLine?'Lecture des positions…':'Le suivi GPS a besoin d\'Internet.'}</div>`;gpsLoad();return}
  const n=k=>GP.filter(GPF[k]).length,q=key($('#vhQ').value),lu=GP.reduce((a,g)=>g.maj>a?g.maj:a,''),dl=lu?new Date(lu):null;
  const P=new Map();for(const g of GP.filter(GPF[gpF]))if(g.p)P.set(g.p.n,(P.get(g.p.n)||0)+1);if(gpP&&!P.has(gpP))gpP='';const pl=[...P].sort((a,b)=>b[1]-a[1]);
  const l=GP.filter(g=>GPF[gpF](g)&&(!gpZ||q||gpZ.has(g.car_id))&&(!gpP||g.p&&g.p.n===gpP)&&(!q||key(g.mat).includes(q)||key(modOf(g.mat)||'').includes(q))).sort((a,b)=>gpF==='m'?(a.vu_at||'').localeCompare(b.vu_at||''):gpKm(b)-gpKm(a)||(gpMu(a)-gpMu(b))||a.mat.localeCompare(b.mat));
  const T=(k,t,c)=>`<button type="button" data-gpf="${k}" class="${gpF===k?'on':''}"><b style="color:var(--${c})">${n(k)}</b><small>${t}</small></button>`;
  box.innerHTML=`${q||!GP.some(g=>g.lat!=null)?'':`<div class="gmap" id="gpCa">${gpCarte()}</div>`}<div class="gpt_"><small>Distance parcourue aujourd'hui</small><strong>${fmt(sum(GP,gpKm))} <u>km</u></strong><span>${dl?`Lu ${iso(dl)===today()?'à':'le '+fd(iso(dl))+' à'} ${pad(dl.getHours())}:${pad(dl.getMinutes())}`:''} · positions toutes les 5 min</span><button type="button" id="gpMj" aria-label="Actualiser le GPS">${IC6('<path d="M20 11a8 8 0 1 0-2.300 6.300M20 5v6h-6"/>',22)}</button></div>
  <div class="gpk_">${T('r','Ont roulé','grn')}${T('s','Pas bougé','ink')}${T('m','Muets','red')}<button type="button" data-gpf="v" class="${gpF==='v'?'on':''}"><b style="color:var(--${gpXj().length?'red':'ink'})">${gpXj().length}</b><small>Vitesse</small></button></div>
  <button type="button" class="btn" data-gr="1" style="width:100%;margin:0 0 12px">Rapport GPS (PDF)</button>
  ${gpF==='v'?gpVit(q):`${pl.length>1?`<div class="chips sc" id="gpPl"><button type="button" data-gpp=""${gpP?'':' class="on"'}>Partout</button>${pl.map(([k,c])=>`<button type="button" data-gpp="${esc(k)}"${gpP===k?' class="on"':''}>${esc(k)} (${c})</button>`).join('')}</div>`:''}
  ${gpZ&&!q?`<div class="gmZ" id="gpZt"><b>${gpZn?esc(gpZn):'Zone choisie'}</b><button type="button" id="gpZx">Toute la carte</button></div>`:''}<h2 class="f_">${{all:'Tous les véhicules suivis',r:'Ont roulé aujourd\'hui',s:'Pas bougé aujourd\'hui',m:'Boîtiers muets'}[gpF]}<span>${l.length}</span></h2>
  ${gpF==='m'?'<p class="sub" style="margin:0 0 10px">Aucun signal depuis plus de 24 heures : véhicule arrêté longtemps, abonnement SIM terminé ou boîtier débranché.</p>':''}
  ${l.length?`<div class="k_ l_">${l.map(g=>{const s=gpSt(g),k=gpKm(g),u=gpMap(g);return`<div class="gpr_"><button type="button" data-vh="${esc(g.mat)}">${carS(g.mat)}<span>${pM(g.mat)}<small>${esc(gpPt(g))}</small><small>${s[1]==='red'?'':`<em style="color:var(--${s[1]})">${s[0]}</em> · `}${esc(gpAg(g.vu_at))}</small></span><b>${gpMu(g)?'<i>Muet</i>':`${fmt(k)}<small>km</small>`}</b></button>${u?`<a href="${u}" target="_blank" rel="noopener" aria-label="Voir ${esc(g.mat)} sur la carte">${IC6(GPIN,21)}</a>`:''}</div>`}).join('')}</div>`:'<div class="empty">Aucun véhicule ne correspond.</div>'}
  <p class="note">Distances mesurées par le GPS : elles sont approximatives et ne remplacent pas le compteur.</p>`}`}
function gpCard(m){const g=gpOf(m);if(!g)return'';const s=gpSt(g),e=gpEst(m),u=gpMap(g),h=(GPJ.get(g.car_id)||[]).filter(x=>x.jour>iso(new Date(Date.now()-7*864e5))),mu=gpMu(g);
  return`<h2>Suivi GPS<span>${mu?'boîtier muet':s[0]}</span></h2><div class="k_"><div class="st3_" style="margin:2px 0 14px"><div><b>${mu?'—':fmt(gpKm(g))}</b><small>km aujourd'hui</small></div><div><b>${h.length>1?fmt(sum(h,x=>x.km_jour)):'—'}</b><small>km en 7 jours</small></div><div><b>${e?fmt(e.km):'—'}</b><small>km estimés</small></div></div>
  <p class="gpl_">${IC6(GPIN,20)}<span>${esc(gpPt(g))}<small>Dernier signal : ${esc(gpAg(g.vu_at).replace('jamais de signal','jamais reçu'))}</small></span></p>
  ${(x=>x.length?`<p class="mu_" style="margin:0 0 8px;color:var(--red);font-weight:650">${pl_(x.length,'excès de vitesse','excès de vitesse')} en 30 jours, maximum ${fmt(Math.max(...x.map(e=>+e.vitesse)))} km/h</p>`:'')(GPX.filter(x=>key(x.mat)===key(m)&&Date.now()-Date.parse(x.at)<2592e6))}<p class="mu_" style="margin:0 0 12px">${e?`Compteur estimé : relevé du ${fd(e.date)} + ${fmt(e.d)} km GPS.`:mu?'Compteur estimé indisponible : le boîtier ne répond plus.':'Compteur estimé : disponible après le prochain relevé réel du compteur.'}</p>${u?`<a class="btn" href="${u}" target="_blank" rel="noopener" style="text-decoration:none;display:grid;place-items:center">Voir sur la carte</a>`:''}</div>`}
/* un matricule changé dans l'application suit son boîtier */
async function gpMat(a,b){const g=gpOf(a);if(!g||!gpBoss()||!navigator.onLine)return;try{const{error}=await sb.from('gps_boitier').update({mat:b}).eq('car_id',g.car_id);if(!error)g.mat=b}catch(e){}}
document.addEventListener('click',e=>{const f=e.target.closest('[data-gpf]'),p=e.target.closest('[data-gpp]');if(f){gpF=gpF===f.dataset.gpf?'all':f.dataset.gpf;gpP='';gpZ=null;gpRender()}if(p){gpP=p.dataset.gpp;gpZ=null;const x=$('#gpPl').scrollLeft;gpRender();const w=$('#gpPl');if(w)w.scrollLeft=x}
  if(e.target.closest('#hGps')){vhTab='g';openVeh(null)}});
/* exces de vitesse releves par le GPS (lecture toutes les 5 minutes) */
let GPX=[];const GPBUS=/coaster|hiace|higer|\bbus\b/i,gpLim=()=>({v1:S.set.v1||120,v2:S.set.v2||100});
const gpHm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())},gpXd=e=>iso(new Date(e.at)),gpXj=()=>GPX.filter(e=>gpXd(e)===today());
async function gpsVit(){try{const{data,error}=await sb.from('gps_vitesse').select('*').gte('at',new Date(Date.now()-35*864e5).toISOString()).order('at',{ascending:false}).limit(500);if(!error)GPX=(data||[]).map(e=>({...e,p:gpPl(e)})).sort((a,b)=>Date.parse(b.at)-Date.parse(a.at))}catch(e){}}
function gpVit(q){const L=gpLim(),l=GPX.filter(e=>!q||key(e.mat).includes(q)||key(modOf(e.mat)||'').includes(q)),D=new Map();for(const e of l){const d=gpXd(e);(D.get(d)||D.set(d,[]).get(d)).push(e)}
  return`<h2 class="f_">Excès de vitesse<span>${l.length}</span></h2><button type="button" class="k_ gpli_" id="gpLi"${gpBoss()?'':' disabled'}><span>Limites<small>${L.v1} km/h · Coaster et Hiace ${L.v2}</small></span>${gpBoss()?'<b>Modifier</b>':''}</button>
  ${l.length?[...D].map(([d,x])=>`<div class="h4_">${d===today()?'Aujourd\'hui':d===addD(today(),-1)?'Hier':fd(d)}</div><div class="k_ l_">${x.map(e=>`<div class="gpr_"><button type="button" data-vh="${esc(e.mat)}">${carS(e.mat)}<span>${pM(e.mat)}<small>${esc(gpPt(e))}</small><small>${gpHm(e.at)} · limite ${+e.limite} km/h</small></span><b class="gpv_">${fmt(e.vitesse)}<small>km/h</small></b></button>${e.lat!=null?`<a href="${gpMap(e)}" target="_blank" rel="noopener" aria-label="Voir ${esc(e.mat)} sur la carte">${IC6(GPIN,21)}</a>`:''}</div>`).join('')}</div>`).join(''):'<div class="empty">Aucun excès de vitesse relevé.</div>'}
  <p class="note">La vitesse est lue toutes les 5 minutes : un excès très court peut ne pas apparaître. À vérifier avant toute décision.</p>`}
async function gpLimD(){const L=gpLim(),a=await ask('Limites de vitesse','',[['Enregistrer','ok','primary'],['Annuler','no']],`<div class="fld"><label for="gpL1">Tous les véhicules</label><div class="unit"><input id="gpL1" inputmode="numeric" value="${L.v1}"><span>km/h</span></div></div><div class="fld"><label for="gpL2">Coaster et Hiace</label><div class="unit"><input id="gpL2" inputmode="numeric" value="${L.v2}"><span>km/h</span></div></div>`);
  if(a.v!=='ok')return;const x=pn(a.gpL1),y=pn(a.gpL2);if([x,y].some(v=>v==null||isNaN(v)||v<40||v>180)){toast('Limite entre 40 et 180 km/h',true);return}S.set.v1=Math.round(x);S.set.v2=Math.round(y);save();gpRender();toast('Limites enregistrées')}
let gpMj=false;
async function gpMaj(b){if(gpMj)return;if(!navigator.onLine){toast('Le suivi GPS a besoin d\'Internet.',true);return}gpMj=true;b.classList.add('on');
  if(!gpBoss()){try{await gpsLoad(true);toast(gpE?'Lecture GPS impossible pour le moment':'Positions à jour',!!gpE)}catch(e){}gpMj=false;b.classList.remove('on');return}
  try{const r=await Promise.all(['gps','webgps'].map(async n=>{const{data,error}=await sb.functions.invoke(n,{body:{a:'maj'}});return!error&&data&&!data.error&&data.ok!==false}));await gpsLoad(true);toast(r.every(Boolean)?'Positions à jour':r.some(Boolean)?'Une des deux plateformes ne répond pas':'Lecture GPS impossible pour le moment',!r.every(Boolean))}catch(e){toast('Lecture GPS impossible pour le moment',true)}gpMj=false;b.classList.remove('on')}
document.addEventListener('click',e=>{if(e.target.closest('#gpLi'))gpLimD();const b=e.target.closest('#gpMj');if(b)gpMaj(b)});
/* =============== CARTE DES VÉHICULES ET ACCUEIL VIVANT (GPS, responsable) ; contour : Natural Earth, domaine public =============== */
const DZA='M294.6 16.7L294.9 17.7L295.0 18.7L293.4 19.5L292.4 20.0L291.1 22.4L288.9 24.0L288.5 24.5L288.5 25.0L290.1 25.7L290.5 26.4L290.8 27.3L290.1 30.7L289.7 33.2L289.1 36.6L289.1 37.9L289.7 39.4L290.3 40.6L290.5 42.0L290.3 45.3L291.0 47.2L291.5 49.0L290.2 51.2L289.7 53.2L289.2 56.0L289.1 57.7L288.2 59.4L287.1 60.9L285.8 61.8L284.3 62.7L282.4 63.8L281.0 66.7L277.8 69.1L277.1 69.9L276.8 71.8L276.9 74.5L277.4 76.6L279.0 79.8L280.3 83.2L280.7 85.0L281.2 85.6L283.1 86.8L286.3 88.3L286.9 88.9L288.5 91.3L290.1 95.6L290.5 98.5L293.6 100.7L296.3 102.8L298.9 104.6L301.8 106.6L302.2 107.2L303.2 111.4L304.1 115.6L305.2 120.2L306.2 124.8L307.4 130.3L308.2 133.4L309.0 137.1L310.0 141.5L308.4 142.4L306.6 143.6L307.9 145.9L310.5 149.6L312.0 152.6L312.5 153.8L313.8 157.5L314.7 161.1L315.0 162.2L315.4 165.0L314.9 172.6L315.6 182.2L316.6 187.0L315.1 191.3L313.8 195.4L313.9 197.5L314.5 200.8L315.3 203.1L316.2 204.4L316.0 208.4L315.6 209.9L312.8 212.0L309.6 214.0L308.7 215.6L308.5 217.5L308.9 218.9L311.1 222.2L314.3 227.2L317.9 232.6L318.3 234.0L318.4 237.8L319.9 242.7L321.5 244.8L322.1 246.4L323.3 247.5L324.4 248.4L325.1 248.5L329.2 247.1L336.1 249.3L342.7 251.5L343.2 252.0L344.6 254.8L346.9 259.4L348.7 263.0L350.3 266.3L341.7 272.0L333.2 277.7L324.7 283.4L316.2 289.1L307.7 294.8L299.2 300.4L290.7 306.1L282.2 311.8L276.6 315.5L273.0 318.9L268.5 323.0L264.2 327.2L260.9 330.4L256.5 334.6L254.4 336.8L249.6 341.5L248.1 342.3L241.7 343.7L235.9 345.0L230.4 346.1L226.7 346.9L223.1 347.7L217.9 348.8L214.2 349.6L210.2 350.5L209.5 350.6L208.8 350.6L208.3 350.6L207.2 350.1L205.8 349.0L204.9 348.5L204.7 347.6L205.2 346.4L205.9 345.4L206.1 344.6L206.6 344.0L207.1 343.4L207.2 342.7L206.7 341.6L206.3 340.0L206.3 337.0L206.3 336.1L206.3 335.7L205.1 334.6L202.9 333.3L200.8 332.6L199.8 332.3L197.5 331.9L194.3 331.1L193.2 330.6L191.2 327.9L190.1 327.2L185.4 326.7L183.8 326.3L182.5 325.6L181.4 324.8L180.7 323.2L180.6 322.0L180.2 321.5L174.9 318.5L173.5 317.5L172.8 316.6L172.8 315.2L172.9 313.5L172.7 312.0L172.5 311.3L170.1 309.5L164.7 305.5L159.3 301.5L154.0 297.6L148.6 293.6L143.2 289.6L137.8 285.6L132.4 281.6L127.1 277.6L121.7 273.7L116.3 269.7L110.9 265.7L105.6 261.7L100.2 257.7L94.8 253.7L89.5 249.8L84.1 245.8L79.5 242.4L74.5 238.9L70.8 236.2L67.1 233.7L63.1 230.9L60.5 229.2L57.4 227.1L54.3 225.1L51.3 223.0L48.1 220.9L45.1 218.9L42.0 216.8L38.9 214.8L35.8 212.7L32.7 210.7L29.6 208.6L26.6 206.5L23.4 204.5L20.3 202.4L17.3 200.4L14.2 198.3L11.1 196.3L11.1 192.5L11.1 189.4L11.1 184.8L11.1 180.9L11.1 177.0L11.1 174.3L11.1 171.4L11.2 170.1L11.5 169.6L13.1 168.7L15.7 166.6L16.7 165.7L18.0 164.8L22.4 161.9L23.2 161.1L27.5 157.9L28.5 157.4L30.8 157.1L31.7 156.5L33.0 155.2L34.9 153.7L36.1 153.0L36.4 152.8L37.2 152.7L41.1 153.2L42.8 153.5L44.7 153.8L45.4 153.6L45.9 153.1L46.6 152.1L46.8 150.9L46.8 149.8L47.0 149.3L47.3 149.1L48.1 149.2L49.3 149.4L51.6 149.3L52.5 149.2L55.1 148.9L58.8 148.2L61.9 147.3L64.2 146.6L66.8 144.7L68.7 142.7L70.5 139.7L72.1 137.1L75.2 135.5L77.8 134.5L79.3 134.1L82.7 132.8L85.6 130.7L88.2 128.8L90.3 128.5L92.9 128.2L93.5 127.8L94.1 127.2L94.2 125.9L93.4 125.1L92.4 124.7L91.8 124.2L91.1 124.1L90.8 123.5L90.9 122.4L91.1 121.4L91.5 120.5L91.4 119.0L90.7 117.6L90.5 116.6L90.5 115.6L90.9 114.9L91.8 114.4L93.0 114.2L94.5 114.4L97.2 114.1L104.1 111.7L104.6 110.9L105.1 109.3L105.5 107.8L106.3 107.3L106.7 107.2L109.0 106.8L112.3 106.2L113.5 106.2L117.1 106.3L119.7 106.4L123.9 106.6L126.8 106.7L129.4 106.8L132.7 106.9L133.6 106.6L133.6 105.5L133.0 103.5L133.3 102.3L134.6 101.1L136.2 99.9L135.5 98.3L134.2 97.3L132.4 96.0L131.5 95.5L129.9 94.0L128.9 92.3L128.2 88.6L127.0 86.6L126.1 84.1L126.9 79.4L125.7 76.6L125.5 75.4L125.5 74.0L125.9 71.6L125.6 68.1L124.3 64.5L124.9 63.3L125.2 62.7L125.1 62.1L123.9 61.0L123.3 60.1L123.6 59.2L124.3 57.9L124.2 57.4L122.2 55.8L118.7 53.3L117.7 52.2L117.3 50.8L120.6 51.2L122.3 51.0L126.2 49.4L129.3 47.2L131.7 46.0L133.9 43.6L135.8 42.0L138.7 40.3L146.7 36.8L147.9 36.7L150.6 37.5L152.9 37.3L154.5 36.0L156.2 33.0L158.8 31.2L162.2 29.3L166.7 27.6L169.6 25.9L174.4 24.5L186.1 23.6L192.2 22.8L196.3 23.0L200.4 20.4L202.5 19.6L211.5 19.4L215.7 17.5L231.8 17.5L233.8 18.1L235.7 19.2L239.0 21.6L240.6 22.1L242.8 21.6L247.7 19.3L253.3 18.1L256.3 16.7L257.6 14.7L260.2 14.0L261.7 15.5L267.5 17.1L271.0 16.6L272.6 16.2L272.0 13.9L275.8 14.5L278.7 15.6L281.7 17.8L283.6 18.3L287.2 17.3L294.6 16.7Z';
const gpX=o=>(+o+8.75)*16.4229+10,gpY=a=>(37.3-a)*18.6+10;
/* en route : roule, avec un signal de moins de 20 minutes */
const gpFr=(g,n=20)=>!!g.vu_at&&Date.now()-Date.parse(g.vu_at)<n*6e4,gpMv=g=>(g.etat==='route'||g.etat==='vitesse')&&gpFr(g),gpEx=g=>gpMv(g)&&+g.vitesse<=200&&+g.vitesse>(GPBUS.test(modOf(g.mat)||'')?gpLim().v2:gpLim().v1);
let gpZ=null,gpZn='';
/* véhicules proches regroupés sous un seul rond */
function gpGrp(l){const cl=[];for(const g of l){const x=Math.min(345,Math.max(14,gpX(g.lon))),y=Math.min(345,Math.max(8,gpY(g.lat)));let c=null,d=25;for(const k of cl){const e=Math.hypot(k.x-x,k.y-y);if(e<d){d=e;c=k}}
    if(c){c.x=(c.x*c.l.length+x)/(c.l.length+1);c.y=(c.y*c.l.length+y)/(c.l.length+1);c.l.push(g)}else cl.push({x,y,l:[g]})}
  for(let i=0;i<40;i++)for(let a=0;a<cl.length;a++)for(let b=a+1;b<cl.length;b++){const p=cl[a],q=cl[b],d=Math.hypot(p.x-q.x,p.y-q.y),r=31;if(d<r){const k=(r-d)/2,u=d?(p.x-q.x)/d:1,v=d?(p.y-q.y)/d:0;p.x+=u*k;p.y+=v*k;q.x-=u*k;q.y-=v*k}}
  for(const c of cl){const n=new Map();for(const g of c.l)if(g.p)n.set(g.p.n,(n.get(g.p.n)||0)+1);c.n=([...n].sort((a,b)=>b[1]-a[1])[0]||[''])[0]}return cl}
const GPC=[['Alger',36.75,3.06,-22,-9,1],['Oran',35.7,-.64,-14,-9,1],['Hassi Messaoud',31.68,6.07,0,31],['Ghardaïa',32.49,3.67,-30,4],['Tamanrasset',22.79,5.53,0,-8],['Adrar',27.87,-.29,2,27],['Tindouf',27.67,-8.15,14,-8],['Béchar',31.62,-2.22,20,4],['In Salah',27.2,2.48,0,14],['Illizi',26.51,8.48,0,14]];
function gpCarte(){const L=GP.filter(g=>g.lat!=null&&g.lon!=null&&(gpF==='v'||GPF[gpF](g))),cl=gpGrp(L),nr=GP.filter(gpMv).length,nx=GP.filter(gpEx).length,nm=GP.filter(gpMu).length,hm=cl.find(c=>c.n==='Hassi Messaoud');
  gpZs=cl;const D=(c,t)=>`<span><i style="background:${c}"></i>${t}</span>`;
  return`<svg viewBox="0 -8 361 374" role="group" aria-label="Carte des véhicules"><defs><linearGradient id="gmS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4b56c"/><stop offset=".45" stop-color="#e58f55"/><stop offset="1" stop-color="#b9573f"/></linearGradient><clipPath id="gmC"><path d="${DZA}"/></clipPath></defs><g aria-hidden="true"><path d="${DZA}" transform="translate(0 5)" fill="#160f29"/><path d="${DZA}" fill="url(#gmS)"/><g clip-path="url(#gmC)"><path d="M60 40C120 20 190 60 260 30s90 10 90 10v-60H40z" fill="#8fae6a" opacity=".55"/><path d="M232 214q9-8 18 0t18 0M250 226q9-8 18 0t18 0M92 176q9-8 18 0t18 0M76 190q9-8 18 0t18 0M120 232q9-8 18 0t18 0M196 146q9-8 18 0t18 0" fill="none" stroke="#fbd9a4" stroke-width="2.200" stroke-linecap="round" opacity=".5"/><path d="M215 300l24-36 18 20 16-24 30 40zM270 235l18-22 26 24z" fill="#8d3b33" opacity=".45"/></g>
  ${GPC.map(([n,a,o,dx,dy,w])=>{const h=n==='Hassi Messaoud'&&hm,x=h?hm.x:gpX(o),y=h?hm.y:gpY(a);return`${n==='Hassi Messaoud'?'':`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.200" fill="${w?'#cfc6ea':'#5a2430'}"/>`}<text x="${(x+dx).toFixed(1)}" y="${(y+dy).toFixed(1)}" fill="${w?'#cfc6ea':'#4a1c2a'}">${esc(n)}</text>`}).join('')}</g>
  ${cl.map((c,i)=>{const n=c.l.length,r=n>9?15:n>1?13:9,v=c.l.some(gpEx),k=c.l.some(gpMv)?'#16935a':c.l.every(gpMu)?'#8b8699':'#3a3350',X=c.x.toFixed(1),Y=c.y.toFixed(1);return`<g class="gmB" data-gz="${i}" role="button" tabindex="0" aria-label="${esc(n>1?pl_(n,'véhicule')+(c.n?' · '+c.n:''):'Fiche de '+c.l[0].mat)}">${k==='#16935a'?`<circle class="gmP" cx="${X}" cy="${Y}" r="${r}" fill="${k}" style="animation-delay:${(i*.37%2).toFixed(2)}s"/>`:''}<circle cx="${X}" cy="${Y}" r="20" fill="transparent"/><circle cx="${X}" cy="${Y}" r="${r}" fill="${k}" stroke="#fff" stroke-width="2.200"/>${n>1?`<text class="gmN" x="${X}" y="${(c.y+4.6).toFixed(1)}">${n}</text>`:''}${v?`<circle cx="${(c.x+r-2).toFixed(1)}" cy="${(c.y-r+2).toFixed(1)}" r="6" fill="#e23b4a" stroke="#fff" stroke-width="2"/>`:''}</g>`}).join('')}</svg>
  <div class="gmL">${D('#16935a',nr+' en route')}${D('#e23b4a',nx+' en excès')}${D('#3a3350',GP.length-nr-nm+' à l\'arrêt')}${D('#8b8699',nm+' muets')}</div>`}
let gpZs=[];
/* un rond : un seul véhicule ouvre sa fiche, plusieurs filtrent la liste */
function gpTap(i){const c=gpZs[i];if(!c)return;if(c.l.length===1){fqkOpen(c.l[0].mat);return}if(gpF==='v')gpF='all';gpZ=new Set(c.l.map(g=>g.car_id));gpZn=c.n;gpP='';gpRender();const h=$('#gpZt');if(h)scrollTo({top:h.getBoundingClientRect().top+scrollY-30,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
document.addEventListener('click',e=>{const z=e.target.closest('[data-gz]');if(z)gpTap(+z.dataset.gz);if(e.target.closest('#gpZx')){gpZ=null;gpRender()}if(e.target.closest('#hLv')){vhTab='g';openVeh(null)}});
document.addEventListener('keydown',e=>{const z=(e.key==='Enter'||e.key===' ')&&e.target.closest&&e.target.closest('[data-gz]');if(z){e.preventDefault();gpTap(+z.dataset.gz)}});
/* accueil : véhicules en route maintenant ; la route défile seulement si un véhicule roule */
function gpVif(){const e=$('#say'),b=$('#scB');if(!e||!b)return;let x=$('#hLv');const f=gpAdm()&&GP.some(g=>gpFr(g,45)),n=f?GP.filter(gpMv).length:0;b.classList.toggle('mv_',n>0);
  if(!f||!$('#hNb')){if(x)x.remove();return}if(!x){x=document.createElement('button');x.type='button';x.id='hLv';e.appendChild(x)}const t=n?n+' en route maintenant':'Tous à l\'arrêt';if(x.dataset.t!==t){x.dataset.t=t;x.className=n?'on':'';x.innerHTML=`<i></i><b>${t}</b>`}}
/* application ouverte : positions seules, toutes les 5 minutes */
let gpLt=0;
async function gpPos(){if(!gpAdm()||!sb||!navigator.onLine||document.hidden||gpB||!GP.length||!(cur==='home'||cur==='veh')||Date.now()-Math.max(gpT,gpLt)<27e4)return;gpLt=Date.now();
  try{const{data,error}=await sb.from('gps_boitier').select('*');if(error||!gpAdm()||!data)return;GP=data.map(g=>({...g,mat:g.mat||g.plaque||g.nom||g.car_id,p:gpPl(g)}));gpHome();const c=$('#gpCa');if(c&&cur==='veh'&&vhTab==='g'&&!vhCur)c.innerHTML=gpCarte()}catch(e){}}
setInterval(gpPos,60000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(gpPos,1500)});
/* =============== COMPTEUR DE VIDANGE =============== */
let gaK='';
function gauge(m,s){const it=s.next!=null?s.fst?s.next:s.lv&&s.lv.km!=null?s.next-s.lv.km:0:0;if(!(it>0)||s.rest==null||s.kmw)return'';
  const R=118,cx=150,cy=142,at=f=>Math.PI*(1-Math.min(1,Math.max(0,f))),P=(a,r)=>`${(cx+r*Math.cos(a)).toFixed(1)} ${(cy-r*Math.sin(a)).toFixed(1)}`,arc=(a,b,c)=>b-a<.002?'':`<path d="M${P(at(a),R)}A${R} ${R} 0 0 1 ${P(at(b),R)}" stroke="${c}"/>`,
    t1=Math.min(it,+S.set.t1||0)/it,t2=Math.min(it,+S.set.t2||0,+S.set.t1||0)/it,g=.004,st=[250,500,1000,2000,2500,5000,10000,20000].find(x=>it/x<=8.01)||it/5,f=Math.min(1,Math.max(0,s.rest/it)),tk=[];for(let v=0;v<=it+.5;v+=st)tk.push(v);
  const k=m+'|'+s.rest+'|'+it,an=gaK!==k&&!matchMedia('(prefers-reduced-motion:reduce)').matches&&!document.hidden;gaK=k;if(an)setTimeout(()=>gaGo(s.rest,f,it),30);const lt=s.rest<0;
  return`<div class="ga_"><svg viewBox="0 0 300 160" aria-hidden="true"><g fill="none" stroke-width="17">${arc(0,t2-g,'#e23b4a')}${arc(t2>0?t2+g:0,t1-g,'#f59a23')}${arc(t1>0?t1+g:0,1,'#1fa565')}</g>${tk.map(v=>{const a=at(v/it),q=P(a,R-33).split(' ');return`<path d="M${P(a,R-15)}L${P(a,R-22)}" stroke="var(--mut)" stroke-width="2.200"/><text x="${q[0]}" y="${(+q[1]+4).toFixed(1)}">${qTx(v/1000)}</text>`}).join('')}<text x="${cx}" y="${cy-44}">milliers de km</text><g id="gaN" transform="rotate(${(-90+f*180).toFixed(1)} ${cx} ${cy})"><path d="M${cx-5} ${cy}L${cx-1.2} ${cy-R+20}h2.400L${cx+5} ${cy}z" fill="var(--ink)"/></g><circle cx="${cx}" cy="${cy}" r="10" fill="var(--ink)"/><circle cx="${cx}" cy="${cy}" r="3.500" fill="var(--sf)"/></svg>
  <p class="gaV"><b id="gaT" style="color:${s.lvl?cL(s.lvl):'var(--ink)'}">${fmt(Math.abs(s.rest))}</b><span>${lt?'km de retard':'km restants'}</span></p><p class="gaS">${lt?'Prévue':'Prochaine'} à ${fmt(s.next)} km · compteur ${fmt(s.kc)} km${s.est?' (estimé GPS)':''}</p></div>`}
function gaGo(rest,f,it){const b=document.querySelector('.fqk')||document,n=b.querySelector('#gaN'),t=b.querySelector('#gaT');if(!n||!t)return;const t0=performance.now(),d=1300,go=x=>{if(!n.isConnected)return;const q=Math.min(1,Math.max(0,(x-t0)/d)),e=1-(1-q)**3,w=q<1?0:Math.sin((x-t0-d)/70)*Math.exp(-(x-t0-d)/250);
    n.setAttribute('transform',`rotate(${(-90+(1-(1-f)*e)*180+w).toFixed(2)} 150 142)`);if(rest>=0)t.textContent=fmt(Math.round(it-(it-rest)*e));if(x-t0<d+900)requestAnimationFrame(go);else{n.setAttribute('transform',`rotate(${(-90+f*180).toFixed(1)} 150 142)`);t.textContent=fmt(Math.abs(rest))}};requestAnimationFrame(go)}
{const b=$('#scB');if(b&&window.IntersectionObserver)new IntersectionObserver(l=>b.classList.toggle('off_',!l[l.length-1].isIntersecting)).observe(b)}
/* =============== FICHE RAPIDE : monte du bas depuis les listes ; tirer vers le haut ouvre la fiche complète =============== */
let fqkE=null,fqkF=null;
const ICTL='<path d="M6 3.500h3l1.500 4.500-2 1.500a11 11 0 0 0 6 6l1.500-2 4.500 1.500v3a2 2 0 0 1-2 2A16 16 0 0 1 4 5.500a2 2 0 0 1 2-2z"/>',fqkRm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
function fqkDrv(v){const l=drvL(v),r=rotAt(v,today());return{l,d:l.length<2?l[0]||null:r?l.find(x=>x.i===r.w)||null:null}}
function fqkHtml(m){const s=state(m),v=findVeh(m),k=kmAct(m),P=polOn()?polF(m):{n:null,f:[]},w=canWrite(),D=fqkDrv(v),d=D.d,t=d?telN(d.t):'',g=gpAdm()?gpOf(m):null,u=g?gpMap(g):'';gaK='';
  const T=x=>`<span>${x}</span>`,tg=(panCur(m)?T('En panne'):'')+docAlerts().filter(x=>x.lvl>=3&&key(x.d.mat)===key(m)).slice(0,2).map(x=>T(`${esc(dLab(x.d))} : ${DST[x.lvl].toLowerCase()}`)).join('');
  const ga=gauge(m,s),b=ga||`<p class="fqkN">${s.kmw?`Km à saisir pour la vidange du ${fd(s.lv.date)}`:!s.lv?'Dernière vidange inconnue':s.lv.pdate&&s.next==null?`Prochaine vidange le ${fd(s.lv.pdate)}`:'Kilométrage actuel inconnu'}</p><p class="fqkS">${s.unk?'Enregistrez la dernière vidange pour suivre l\'échéance.':s.next!=null?`Prochaine à ${fmt(s.next)} km`:k.km!=null?`Compteur : ${fmt(k.km)} km`:''}</p>`;
  const ed=v&&canEdit(v)&&w,call=t&&PC()?`<button type="button" class="c" data-fqk="cp" data-t="${esc(t)}">${IC6(ICTL,24)}<span class="nu_" dir="ltr">${telF(t)}</span></button>`:t?`<a href="tel:${esc(t)}" class="c">${IC6(ICTL,24)}Appeler</a>`:!d&&D.l.some(x=>telN(x.t))?`<button type="button" class="c" data-fqk="dr">${IC6(ICTL,24)}Appeler</button>`:ed?`<button type="button" data-eqe="${esc(m)}">${IC6(ICTL,24)}Ajouter le chauffeur</button>`:'';
  return`<div class="fqkP" role="dialog" aria-modal="true" aria-label="Fiche rapide" tabindex="-1"><button type="button" class="fqkX" data-fqk="z" aria-label="Fermer">✕</button><div class="fqkD"><i></i><div class="fqkT" data-fqk="x">${carH(carK(m),'','')}<div>${pM(m)}<small>${esc(modF(v&&v.mod)||'Modèle à saisir')}${siOf(m)?` · <bdi translate="no">${esc(siOf(m))}</bdi>`:''}</small><small>${d?`Chauffeur : <bdi>${esc(d.n)}</bdi>`:D.l.length?D.l.map(x=>`<bdi>${esc(x.n)}</bdi>`).join(' / '):'Aucun chauffeur affecté'}</small></div></div></div>
   ${tg?`<div class="fqkG">${tg}</div>`:''}<div class="fqkC">${b}${s.lv&&!s.kmw&&P.n!=null?`<p class="fqkO">${esc(polT(P))}</p>`:''}${s.lv?`<p class="fqkS" style="margin:3px 0 0">${[`Dernière vidange le ${fd(s.lv.date)}`,s.lv.pdate&&s.next!=null?`Échéance ${fd(s.lv.pdate)}`:'',P.rep?`Reporté : ${esc(P.rep)}`:''].filter(Boolean).join(' · ')}</p>`:''}</div>
   ${g?`<div class="fqkL"><span>${gpMv(g)?'<em>En route</em> · ':''}${esc(gpPt(g))}<small>${esc(gpAg(g.vu_at))}</small></span>${u?`<a href="${u}" target="_blank" rel="noopener">Sur la carte</a>`:''}</div>`:''}
   <div class="fqkB">${w?`<button type="button" class="p" data-vid="${esc(m)}" data-fs="${P.f.join(',')}">${IC6(I6.dr,24)}Vidange</button><button type="button" data-fqk="f">${IC6(I6.fu,24)}Plein</button>`:''}${call}</div>
   <div class="fqkM">${w?`<button type="button" data-ukm="${esc(m)}">Mettre à jour le km</button>`:''}${t?`<button type="button" data-wa="${esc(m)}|${d.i}">WhatsApp</button>`:''}</div>
   <button type="button" class="fqkF" data-fqk="x">${IC6('<path d="M5.500 14.500L12 8l6.500 6.500"/>',20)}Ouvrir la fiche complète</button></div>`}
function fqkOpen(m){if(!m)return;const pc=PC();if(fqkE){if(!pc||fqkE.dataset.m===m)return;fqkShut(1)}fqkF=document.activeElement;const o=document.createElement('div');o.className='fqk';o.dataset.m=m;o.innerHTML=fqkHtml(m);o._close=()=>fqkShut();document.body.appendChild(o);fqkE=o;navSoon();
  const p=o.firstElementChild;if(pc){p.removeAttribute('aria-modal');document.documentElement.classList.add('pcd_');pcOn(m)}else setTimeout(()=>{if(p.isConnected)p.focus({preventScroll:true})},30);
  o.addEventListener('click',e=>{if(e.target===o){fqkShut();return}const b=e.target.closest('[data-fqk]');if(b){const k=b.dataset.fqk;if(k==='x')fqkFull();else if(k==='z')fqkShut();else if(k==='cp'){const t=b.dataset.t;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('Numéro copié'),()=>toast(telF(t)))}
      else if(k==='f'){NV.fw=true;fqkShut(1);fReset();go('fuel');fShow('saisie');FF.mat.value=m;fHints();FF.km.focus()}
      else if(k==='dr'){fqkShut(1);const l=drvL(findVeh(m)).filter(x=>telN(x.t));ask('Appeler quel chauffeur ?',m,[...l.map((x,i)=>[x.n,'d'+i]),['Annuler','no']]).then(a=>{const x=l[+String(a.v).slice(1)];if(a.v!=='no'&&x)location.href='tel:'+telN(x.t)})}return}
    /* ces boutons ouvrent leur propre écran : la fiche rapide s'efface d'abord */
    if(e.target.closest('[data-vid],[data-ukm],[data-wa],[data-eqe]'))fqkShut(1)});
  let y0=null,t0=0,dy=0;const Y=e=>e.touches[0].clientY;
  p.addEventListener('touchstart',e=>{y0=e.touches.length===1&&(p.scrollHeight<=p.clientHeight+1||e.target.closest('.fqkD'))?Y(e):null;t0=Date.now();dy=0;p.style.transition='none'},{passive:true});
  p.addEventListener('touchmove',e=>{if(y0==null)return;dy=Y(e)-y0;p.style.transform=`translateY(${dy<0?Math.max(-90,dy*.6):dy}px)`;if(e.cancelable&&Math.abs(dy)>6)e.preventDefault()},{passive:false});
  const fin=c=>{if(y0==null)return;y0=null;p.style.transition='';const q=dy/Math.max(40,Date.now()-t0);if(!c&&(dy<-70||dy<-24&&q<-.4)){fqkFull();return}if(!c&&(dy>110||dy>30&&q>.5)){fqkShut();return}p.style.transform=''};
  p.addEventListener('touchend',()=>fin());p.addEventListener('touchcancel',()=>fin(1))}
/* now : sans animation, un autre écran s'ouvre */
const pcOn=m=>{for(const r of $$('#vhList tr[data-vh]'))r.classList.toggle('on',r.dataset.vh===m)};
function fqkShut(now){const o=fqkE;if(!o)return;fqkE=null;document.documentElement.classList.remove('pcd_');pcOn('');const f=fqkF;fqkF=null;if(now||fqkRm())o.remove();else{o.classList.remove('fqk');o.classList.add('fqkZ');const p=o.firstElementChild;p.style.transform='translateY(105%)';setTimeout(()=>o.remove(),230)}navSoon();if(!now&&f&&f.isConnected)f.focus({preventScroll:true})}
/* la fiche complète prolonge le mouvement : elle monte depuis le haut de la fiche rapide */
function fqkFull(){const o=fqkE;if(!o)return;const m=o.dataset.m,y=Math.round(o.firstElementChild.getBoundingClientRect().top),d=document.documentElement,f=()=>{fqkShut(1);openVeh(m)};
  if(!document.startViewTransition||fqkRm()||PC()){f();return}d.style.setProperty('--qy',y+'px');d.classList.add('fqkV');const v=document.startViewTransition(f),z=()=>d.classList.remove('fqkV');v.finished.then(z,z)}
document.addEventListener('keydown',e=>{if(!fqkE||!$('#modal').hidden)return;if(e.key==='Escape'){e.preventDefault();fqkShut()}else if(e.key==='Tab'&&!PC()){const l=[...fqkE.querySelectorAll('a,button')],a=document.activeElement;if(!fqkE.contains(a)||e.shiftKey&&(a===l[0]||a===fqkE.firstElementChild)||!e.shiftKey&&a===l[l.length-1]){e.preventDefault();(e.shiftKey?l[l.length-1]:l[0]).focus()}}});
/* depuis une liste : fiche rapide ; après une recherche ou un scan : fiche complète */
const fqkIn=a=>{const z=a.closest('#mEch,#vhList,#gpBx,#watch');return!!z&&(z.id==='mEch'||z.id==='watch'||!$('#vhQ').value.trim())};
/* =============== FORME ORDINATEUR (écran large) : menu à gauche, tableaux, saisie au clavier =============== */
const pcM=matchMedia('(min-width:1024px) and (min-height:520px)'),PC=()=>pcM.matches&&$('#gate').hidden&&$('#pub').hidden;
const PCI={veh:'<path d="M3 16V9.500h10l3 3.500h5v3M3 16h2M9 16h6M19 16h2"/><circle cx="7" cy="16.500" r="2"/><circle cx="17" cy="16.500" r="2"/>',gps:'<path d="M12 21s7-6.200 7-11.500a7 7 0 1 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>',cp:'<path d="M4 6h16v12H4zM4 12h16M10 6v12"/>',eq:'<circle cx="9" cy="8" r="3.400"/><path d="M3 20c0-3.600 2.600-6 6-6s6 2.400 6 6M16 5.200a3.400 3.400 0 0 1 0 5.600M18 14.600c1.900.8 3 2.700 3 5.400"/>',si:'<path d="M4 20V9l8-5 8 5v11M9 20v-6h6v6"/>',ch:'<circle cx="12" cy="8" r="3.800"/><path d="M4.500 20.500c0-4 3.200-6.500 7.500-6.500s7.500 2.500 7.500 6.500"/>'};
const pcIc=v=>$(`#nav [data-v=${v}] svg`).outerHTML,PCL=[['home','Accueil'],['veh','Véhicules'],['docs','Documents'],['gps','Carte GPS'],['fuel','Carburant'],['maint','Entretien'],['cp','À compléter'],['si','Sites'],['eq','Équipes 28/28'],['ch','Chauffeurs'],['rep','Rapports'],['set','Réglages']];
const pcOk=k=>k==='gps'?gpAdm():k==='cp'?cpAdm():true,pcCur=()=>cur==='veh'?(vhCur||vhTab==='v'?'veh':{g:'gps',m:'cp',e:'eq',r:'eq',c:'ch',s:'si'}[vhTab]):cur==='maint'&&mSub==='docs'?'docs':cur;
function pcNav(){let e=$('#pcN');if(document.documentElement.classList.contains('pc_'))vrCh();if(!document.documentElement.classList.contains('pc_')){if(e){e.remove();$('#mSub').hidden=false}return}
  if(!e){e=document.createElement('aside');e.id='pcN';e.setAttribute('aria-label','Menu');document.body.prepend(e);e.addEventListener('click',x=>{const b=x.target.closest('[data-pc]');if(b)pcGo(b.dataset.pc);if(x.target.closest('#pcV0'))vrOn()})}
  const c=pcCur();$('#mSub').hidden=c==='docs';if(cur!=='home'&&!(cur==='veh'&&vhCur))$('#hT').textContent=PCL.find(x=>x[0]===c)[1];const t=x=>{const n=$(x);return n&&!n.hidden?n.textContent.trim():''},docN=docAlerts().filter(x=>x.lvl>=3).length,mb=Math.max(0,(+t('#bM')||0)-docN),B={fuel:t('#bF'),maint:mb||'',docs:docN||'',cp:pcOk('cp')?pcMiss().length||'':''},nom=user?S.myNom||user.email:'';
  const h=`<div class="pcL"><img src="${$('.bar .hm_').src}" alt=""><div><b>Fleet Control</b><small translate="no">${esc(S.set.soc||'')}</small></div></div>${PCL.filter(x=>pcOk(x[0])).map(([k,l])=>`<button type="button" data-pc="${k}"${k===c?' class="on" aria-current="page"':''}>${PCI[k]?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${PCI[k]}</svg>`:k==='docs'?ICDOC:pcIc(k)}<span>${l}</span>${B[k]?`<u>${esc(B[k])}</u>`:''}</button>`).join('')}<div class="pcU"><span translate="no">${esc(nom)}</span>${user?`<button type="button" id="pcV0">Verrouiller</button>`:''}</div>`;
  if(e._h!==h){e._h=h;const f=document.activeElement&&e.contains(document.activeElement)?document.activeElement.dataset.pc:'';e.innerHTML=h;if(f)$(`#pcN [data-pc=${f}]`)?.focus()}}
function pcGo(k){fqkShut(1);setCur=null;if(fId&&k!=='fuel')fReset();if(mId&&k!=='maint')mReset();const T={veh:'v',gps:'g',cp:'m',eq:'e',ch:'c',si:'s'}[k],v=T?'veh':k==='docs'?'maint':k;if(v!==cur)NV.nav=true;vhCur=null;vhQr=false;if(T){vhTab=T;$('#vhQ').value='';go('veh')}else{go(v);if(k==='docs')mShow('docs');else if(k==='maint'&&mSub==='docs')mShow('ech')}pcNav();scrollTo(0,0)}
/* bascule téléphone / ordinateur : même application, seule la forme change */
function pcSet(){const on=PC(),d=document.documentElement;if(on!==d.classList.contains('pc_')){d.classList.toggle('pc_',on);scKy='';for(const b of $$('#fMc button,#ff .chips button'))b.tabIndex=on?-1:0;if(!on)fqkShut(1);setTimeout(()=>{if(cur==='veh'&&!vhCur)vhList();if(cur==='maint'&&mSub==='docs')mRenderDocs();if(cur==='set')setLs();scn()},0)}pcNav()}
pcM.addEventListener('change',()=>{scKy='';scn()});
const pcTh=(l,s,o)=>l.map(([k,t,w])=>`<th${w?` style="width:${w}"`:''}${k?` aria-sort="${s.k===k?s.d>0?'ascending':'descending':'none'}"`:''}>${k?`<button type="button" data-${o}="${k}">${t}<i>${s.k===k?s.d>0?'▴':'▾':''}</i></button>`:t}</th>`).join(''),pcCmp=(a,b,d)=>a==null||a===''?b==null||b===''?0:1:b==null||b===''?-1:(typeof a==='number'?a-b:String(a).localeCompare(String(b)))*d;
/* ---------- véhicules ---------- */
let pcS={k:'vid',d:1},pcF='';
function pcRow(m,dl){const v=findVeh(m),s=state(m),k=kmAct(m),l=drvL(v),r=rotAt(v,today()),d=l.length<2?l[0]:r?l.find(x=>x.i===r.w):l[0],D=dl.get(key(m)),pn=panCur(m),lx=Math.max(s.lvl,0);return{m,v,s,k,d,D,pn,c:pn?'p':lx>=3||D&&D.lvl>=3?'r':lx?'s':'ok'}}
function pcVeh(){const q=key($('#vhQ').value),dl=new Map();for(const x of docCur().values()){const n=daysTo(x.dexp),k=key(x.mat);if(n!=null&&(!dl.has(k)||n<dl.get(k).n))dl.set(k,{n,d:x,lvl:dLvl(x)})}mfN('v');
  const all=allMats().filter(m=>mfOk('v',m)).map(m=>pcRow(m,dl)),C={};for(const x of all)C[x.c]=(C[x.c]||0)+1;let l=all.filter(x=>(!pcF||x.c===pcF)&&(!q||mqS(x.m,q)||(x.v&&x.v.anc||[]).some(a=>key(a.m).includes(q))||key(x.v&&x.v.mod||'').includes(q)||nm(drvL(x.v).map(d=>d.n).join(' ')).includes(nm($('#vhQ').value))));
  const G={mat:x=>x.m,mod:x=>modF(x.v&&x.v.mod),site:x=>siOf(x.m),km:x=>x.k.km,vid:x=>x.s.rest??(x.s.kmw?-1:null),doc:x=>x.D?x.D.n:null,drv:x=>x.d?x.d.n:null}[pcS.k];l.sort((a,b)=>pcCmp(G(a),G(b),pcS.d)||a.m.localeCompare(b.m));
  const w=canWrite(),bar=x=>{const lv=x.s.lv,it=x.s.fst?x.s.next:lv&&lv.km!=null&&x.s.next!=null?x.s.next-lv.km:0;if(x.s.unk)return'<b style="color:var(--warn)">Inconnue</b>';if(x.s.kmw)return'<b style="color:var(--warn)">Km à saisir</b>';if(x.s.rest==null)return`<span class="pc0">${lv.pdate?fd(lv.pdate):'Km inconnu'}</span>`;return`<b style="color:${cL(x.s.lvl)}">${x.s.rest<0?'+'+fmt(-x.s.rest):fmt(x.s.rest)} km</b><div class="ba_"><i style="width:${Math.max(3,Math.min(100,(1-x.s.rest/it)*100)).toFixed(0)}%;background:${x.s.lvl>=3?'#e23b4a':x.s.lvl?'#f59a23':'#1fa565'}"></i></div>`};
  $('#vhLs').textContent='';$('#vhList').innerHTML=`<li id="pcT">${siCh('v')}<div class="pcC">${[['','Tous',all.length,''],['ok','À jour',C.ok,'#1fa565'],['s','Bientôt',C.s,'#f59a23'],['r','En retard',C.r,'#e23b4a'],['p','En panne',C.p,'#8b8699']].map(([k,t,n,c])=>`<button type="button" data-pcf="${k}"${pcF===k?' class="on"':''}>${c?`<i style="background:${c}"></i>`:''}${t} <b>${n||0}</b></button>`).join('')}</div>
   ${l.length?`<div class="pcB"><table class="pcTb vt_"><thead><tr>${pcTh([['','','74px'],['mat','Matricule','150px'],['mod','Modèle',''],['site','Site','130px'],['km','Compteur','104px'],['vid','Prochaine vidange','150px'],['doc','Documents','134px'],['drv','Chauffeur','']],pcS,'pcs')}</tr></thead><tbody>${l.map(x=>`<tr tabindex="0" data-vh="${esc(x.m)}"${fqkE&&fqkE.dataset.m===x.m?' class="on"':''}><td>${carS(x.m)}</td><td>${pM(x.m)}</td><td>${x.v&&x.v.mod?esc(modF(x.v.mod)):'<span class="pc0">À préciser</span>'}</td><td>${siOf(x.m)?`<bdi translate="no">${esc(siOf(x.m))}</bdi>`:'<span class="pc0">—</span>'}</td><td class="nu_">${x.k.km!=null?fmt(x.k.km):'<span class="pc0">—</span>'}</td><td>${x.pn?'<b style="color:var(--red)">En panne</b>':bar(x)}</td><td>${x.D?`<span class="pcK l${x.D.lvl}">${x.D.n<0?'Expiré':x.D.n===0?"Aujourd'hui":x.D.lvl?pl_(x.D.n,'jour'):'Valide'}</span>`:'<span class="pc0">Aucun</span>'}</td><td>${x.d?`<bdi>${esc(x.d.n)}</bdi>`:'<span class="pc0">Aucun</span>'}</td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">Aucun véhicule ne correspond.</div>'}</li>`}
const pcSort=(s,k)=>s.k===k?{k,d:-s.d}:{k,d:1};
$('#vhList').addEventListener('click',e=>{const f=e.target.closest('[data-pcf]'),s=e.target.closest('[data-pcs]');if(f){pcF=f.dataset.pcf;pcVeh()}if(s){pcS=pcSort(pcS,s.dataset.pcs);pcVeh();$(`#vhList [data-pcs=${pcS.k}]`)?.focus()}});
document.addEventListener('keydown',e=>{const r=e.target.closest&&e.target.closest('.pcTb tbody tr[tabindex]');if(!r||e.target!==r)return;const n=e.key==='ArrowDown'?r.nextElementSibling:e.key==='ArrowUp'?r.previousElementSibling:null;if(n){e.preventDefault();n.focus();if(fqkE&&n.dataset.vh)fqkOpen(n.dataset.vh)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();r.click()}});
/* ---------- documents : une ligne par véhicule, renouvellement de plusieurs à la fois ---------- */
let dzT='Assurance',dzF='todo',dzS={k:'exp',d:1},dzU=null;const dzX=new Set();
function pcDocs(){const cur=docCur(),q=key($('#dQ').value),au=dzT==='Autre',mis=[];let R=[];
  if(au)R=[...cur.values()].filter(d=>d.type==='Autre').map(d=>({id:d.id,m:d.mat,d}));else{const by=new Map([...cur.values()].filter(d=>d.type===dzT).map(d=>[key(d.mat),d]));R=allMats().map(m=>({id:key(m),m,d:by.get(key(m))}))}
  for(const x of R){x.v=findVeh(x.m);x.n=x.d?daysTo(x.d.dexp):null;x.lvl=x.d?dLvl(x.d):-1}
  const F={all:()=>1,todo:x=>x.lvl>0,exp:x=>x.lvl===4,no:x=>!x.d,ok:x=>x.lvl===0},n=k=>R.filter(F[k]).length;if(au&&dzF==='no')dzF='all';let l=R.filter(x=>F[dzF](x)&&(!q||mqS(x.m,q)||key(x.v&&x.v.mod||'').includes(q)));
  const G={mat:x=>x.m,mod:x=>modF(x.v&&x.v.mod),exp:x=>x.n,org:x=>x.d&&x.d.org||null}[dzS.k];l.sort((a,b)=>pcCmp(G(a),G(b),dzS.d)||a.m.localeCompare(b.m));const vis=new Set(l.map(x=>x.id));for(const k of[...dzX])if(!vis.has(k))dzX.delete(k);const w=canWrite(),nT=t=>[...cur.values()].filter(d=>d.type===t&&dLvl(d)>0).length;
  $('#pcD').innerHTML=`<div class="pcY">${DT.map(t=>`<button type="button" data-dzt="${esc(t)}"${t===dzT?' class="on"':''}>${esc(t)}${nT(t)?`<u>${nT(t)}</u>`:''}</button>`).join('')}</div>
   <div class="pcC">${[['todo','À renouveler','#f59a23'],['exp','Expirés','#e23b4a'],...(au?[]:[['no','Non enregistrés','#8b8699']]),['ok','Valides','#1fa565'],['all','Tous','']].map(([k,t,c])=>`<button type="button" data-dzf="${k}"${dzF===k?' class="on"':''}>${c?`<i style="background:${c}"></i>`:''}${t} <b>${n(k)}</b></button>`).join('')}</div>
   ${dzU?`<div class="pcO"><span>${pl_(dzU.ids.length,'document')} ${dzU.ids.length>1?'enregistrés':'enregistré'}</span><button type="button" id="dzUn">Annuler cet enregistrement</button><button type="button" id="dzUx" aria-label="Fermer">✕</button></div>`:''}
   ${l.length?`<div class="pcB"><table class="pcTb dt_"><thead><tr>${w&&!au?`<th style="width:48px"><label class="pcX"><input type="checkbox" id="dzAll" aria-label="Tout sélectionner"${l.every(x=>dzX.has(x.id))?' checked':''}></label></th>`:''}${pcTh([['mat','Matricule','160px'],['mod',au?'Document':'Modèle',''],['exp','Échéance','210px'],['org','Organisme','150px'],['','Référence','140px'],['','','128px']],dzS,'dzs')}</tr></thead><tbody>${l.map(x=>`<tr${dzX.has(x.id)?' class="on"':''}>${w&&!au?`<td><label class="pcX"><input type="checkbox" data-dzx="${esc(x.id)}" aria-label="${esc(x.m)}"${dzX.has(x.id)?' checked':''}></label></td>`:''}<td>${pM(x.m)}</td><td>${au?`<bdi>${esc(dLab(x.d))}</bdi>`:x.v&&x.v.mod?esc(modF(x.v.mod)):'<span class="pc0">À préciser</span>'}</td><td>${x.d?`<b>${x.d.dexp?fd(x.d.dexp):'Sans date'}</b> ${x.n!=null?`<span class="pcK l${x.lvl}">${x.n<0?'Expiré':x.n===0?"Aujourd'hui":x.lvl?pl_(x.n,'jour'):'Valide'}</span>`:''}`:'<span class="pc0">Non enregistré</span>'}</td><td>${x.d&&x.d.org?`<bdi>${esc(x.d.org)}</bdi>`:'<span class="pc0">—</span>'}</td><td>${x.d&&x.d.ref?`<bdi>${esc(x.d.ref)}</bdi>`:'<span class="pc0">—</span>'}</td><td>${x.d?`<button type="button" class="pcA" data-ed="${esc(x.d.id)}">Ouvrir</button>`:w?`<button type="button" class="pcA" data-dza="${esc(x.m)}">Ajouter</button>`:''}</td></tr>`).join('')}</tbody></table></div>`:`<div class="empty">${dzF==='todo'?`Aucun document à renouveler dans les ${S.set.dj} prochains jours.`:'Aucun document pour ce filtre.'}</div>`}
   ${dzX.size?`<div class="pcG"><b>${dzX.size} sélectionné${dzX.size>1?'s':''}</b><button type="button" id="dzGo">Enregistrer la nouvelle échéance</button><button type="button" class="g" id="dzNo">Désélectionner</button></div>`:''}`}
$('#m-docs').addEventListener('click',e=>{const t=e.target,a=t.closest('[data-dzt]'),f=t.closest('[data-dzf]'),s=t.closest('[data-dzs]'),ad=t.closest('[data-dza]');if(a){dzT=a.dataset.dzt;dzX.clear();if(dzF!=='no'||dzT==='Autre')dzF=dzT==='Autre'?'all':'todo';pcDocs()}if(f){dzF=f.dataset.dzf;pcDocs()}if(s){dzS=pcSort(dzS,s.dataset.dzs);pcDocs()}if(ad)docDialog(null,false,ad.dataset.dza,dzT);if(t.closest('#dzNo')){dzX.clear();pcDocs()}if(t.closest('#dzGo'))dzBulk();if(t.closest('#dzUn'))dzUndo();if(t.closest('#dzUx')){dzU=null;pcDocs()}});
$('#m-docs').addEventListener('change',e=>{const t=e.target;if(t.id==='dzAll'){for(const i of $$('#pcD [data-dzx]'))dzX[t.checked?'add':'delete'](i.dataset.dzx);pcDocs()}else if(t.dataset.dzx!=null){dzX[t.checked?'add':'delete'](t.dataset.dzx);const y=scrollY,k=t.dataset.dzx;pcDocs();scrollTo(0,y);$(`#pcD [data-dzx="${CSS.escape(k)}"]`)?.focus({preventScroll:true})}});
function dzUndo(){const u=dzU;if(!u)return;dzU=null;const x=new Set(u.ids);S.docs=S.docs.filter(d=>!x.has(d.id));save();renderAll();toast(`${pl_(u.ids.length,'document')} : enregistrement annulé`)}
async function dzBulk(){if(!canWrite()){toast('Votre compte est en lecture seule',true);return}const T=dzT,L=allMats().filter(m=>dzX.has(key(m))&&isMine(m));if(!L.length)return;let v={exp:'',dem:today(),org:'',ref:'',cout:''},e='';
  const by=()=>new Map([...docCur().values()].filter(d=>d.type===T).map(d=>[key(d.mat),d])),o0=[...new Set(L.map(m=>(by().get(key(m))||{}).org).filter(Boolean))];if(o0.length===1)v.org=o0[0];
  for(;;){const a=await ask(T,`${pl_(L.length,'véhicule')} : la même échéance pour tous.`,[['Enregistrer','ok','primary'],['Annuler','no']],`${e?`<p class="err">${esc(e)}</p>`:''}<div class="row2"><div class="fld"><label for="pbE">Nouvelle échéance</label><input type="date" id="pbE" value="${esc(v.exp)}"></div><div class="fld"><label for="pbD">Date d'émission</label><input type="date" id="pbD" value="${esc(v.dem)}"></div></div><div class="row2"><div class="fld"><label for="pbO">Organisme / assureur</label><input id="pbO" value="${esc(v.org)}"></div><div class="fld"><label for="pbR">N° de contrat (commun)</label><input id="pbR" spellcheck="false" value="${esc(v.ref)}"></div></div><div class="fld"><label for="pbC">Coût par véhicule (facultatif)</label><div class="unit"><input id="pbC" inputmode="decimal" value="${esc(v.cout)}"><span>DA</span></div></div>`);
    if(a.v!=='ok')return;v={exp:a.pbE||'',dem:a.pbD||'',org:(a.pbO||'').trim(),ref:(a.pbR||'').trim(),cout:(a.pbC||'').trim()};const c=pn(v.cout),M=by(),l=L.filter(m=>!((M.get(key(m))||{}).dexp>=v.exp)),no=L.length-l.length;
    e=!v.exp?"Saisissez la nouvelle échéance.":v.exp<today()?"Cette échéance est déjà passée.":v.dem&&v.dem>v.exp?"La date d'expiration doit être après la date d'émission.":c!=null&&(isNaN(c)||c<0)?'Coût invalide.':!l.length?'Ces véhicules ont déjà cette échéance ou une échéance plus tardive.':'';if(e)continue;
    const b=await ask('Confirmer',`${T} : échéance ${fd(v.exp)}\n${pl_(l.length,'véhicule')}${no?`\n${pl_(no,'véhicule')} déjà à jour : rien ne change pour eux.`:''}`,[['Oui, enregistrer','ok','primary'],['Corriger','no']]);if(b.v!=='ok')continue;
    const t=Date.now(),ids=[];for(const m of l){const d={mat:m,type:T,lib:'',ref:v.ref,org:v.org,dem:v.dem,dexp:v.exp,cout:c,obs:'',ph:[],id:uid(),ts:t};S.docs.push(d);ids.push(d.id)}dzU={ids};dzX.clear();save();renderAll();toast(`${pl_(ids.length,'document')} ${ids.length>1?'enregistrés':'enregistré'}`,false,dzUndo);return}}
/* ---------- fiches à compléter : une ligne par véhicule, enregistrée quand on la quitte ---------- */
const PQL={mod:'Modèle',km:'Compteur',vid:'Vidange',ass:'Assurance',drv:'Chauffeur'},CZL={hui:'Huile',int:'Intervalle'};let czF='',czU=[],czB=0;const czK=new Set();
function pcMissOf(m,as){const v=findVeh(m),o=[];if(!modF(v&&v.mod))o.push('mod');if(kmAct(m).km==null)o.push('km');if(!S.maint.some(r=>isVid(r.type)&&key(r.mat)===key(m)))o.push('vid');if(!as.has(key(m)))o.push('ass');if(!drvL(v).length)o.push('drv');return o}
const pcAs=()=>new Set([...docCur().values()].filter(d=>d.type==='Assurance').map(d=>key(d.mat))),pcMiss=()=>{const a=pcAs();return allMats().map(m=>({m,o:pcMissOf(m,a)})).filter(x=>x.o.length)};
/* huile et intervalle : second tableau, avec ce que portent les véhicules du même modèle */
const cz2=()=>czF==='hui'||czF==='int',czM2=m=>{const R=vRef(m),o=[];if(!['v','l'].includes(R.huile.s))o.push('hui');if(!['v','l'].includes(R.int.s))o.push('int');return{m,o,R}},czA2=()=>allMats().map(czM2).filter(x=>x.o.length);
function czTr2(m){const{o,R}=czM2(m),v=findVeh(m),mr=R.mr,k=key(m),ok=x=>`<span class="cz1">${x}</span>`,sg=(f,l,t)=>(l||[]).slice(0,3).map(h=>`<button type="button" class="pcA" tabindex="-1" data-czs="${f}" data-x="${esc(String(h[0]))}">${t(h[0])}</button>`).join(' ');
  return`<tr data-m="${esc(k)}"${czK.has(k)?' class="pco_"':''}><td>${pM(m)}<div class="czE" role="alert"></div></td><td>${ok(esc(modF(v&&v.mod)||'À préciser'))}</td><td>${o.includes('hui')?'<input data-cz="hui" list="czHl" placeholder="10W40" autocomplete="off" autocapitalize="characters" aria-label="Huile">':ok(esc(R.huile.x||'—'))}</td><td>${o.includes('hui')&&mr?sg('hui',mr.huile,esc):''}</td><td>${o.includes('int')?`<input data-cz="int" placeholder="${S.set.int}" inputmode="numeric" autocomplete="off" aria-label="Intervalle">`:ok(R.int.x?fmt(R.int.x)+' km':'—')}</td><td>${o.includes('int')&&mr?sg('int',mr.int,x=>fmt(x)+' km'):''}</td></tr>`}
function czTr(m,o,mods){if(cz2())return czTr2(m);const v=findVeh(m),k=key(m),ka=kmAct(m),l=drvL(v),I=(f,ph,ex)=>`<input data-cz="${f}" placeholder="${ph}" autocomplete="off" aria-label="${esc({km:'Compteur',vk:'Km de la dernière vidange',int:'Intervalle',drv:'Chauffeur',tel:'Téléphone'}[f]||'')}" ${ex||''}>`,D=(f,t)=>`<input type="date" data-cz="${f}" aria-label="${t}">`,ok=x=>`<span class="cz1">${x}</span>`,h=f=>o.includes(f);
  const as=[...docCur().values()].find(d=>d.type==='Assurance'&&key(d.mat)===k),lv=recsM(m).filter(r=>isVid(r.type)).pop();
  return`<tr data-m="${esc(k)}"${czK.has(k)?' class="pco_"':''}><td>${pM(m)}<div class="czE" role="alert"></div></td><td>${h('mod')?`<select data-cz="mod" aria-label="Modèle"><option value="">Choisir…</option>${mods.map(x=>`<option>${esc(x)}</option>`).join('')}</select>`:ok(esc(modF(v.mod)))}</td><td>${h('km')?I('km','km','inputmode="numeric"'):ok(`<span class="nu_">${fmt(ka.km)}</span>`)}</td>${h('vid')?`<td>${I('vk','km','inputmode="numeric"')}</td><td>${D('vd','Date de la dernière vidange')}</td><td><select data-cz="vf" aria-label="Filtres changés"><option value="">Huile seule</option><option value="fh">+ filtre à huile</option><option value="fc,fa">+ carburant et air</option><option value="fh,fc,fa">Tous les filtres</option></select></td>`:`<td>${ok(lv&&lv.km!=null?`<span class="nu_">${fmt(lv.km)}</span>`:'—')}</td><td>${ok(lv?fd(lv.date):'—')}</td><td>${ok(lv?[lv.fh&&'huile',lv.fc&&'carb.',lv.fa&&'air'].filter(Boolean).join(', ')||'—':'—')}</td>`}<td>${h('ass')?D('ass',"Fin de l'assurance"):ok(as&&as.dexp?fd(as.dexp):'—')}</td><td>${h('drv')?I('drv','Nom','dir="auto"'):ok(`<bdi>${esc(l[0].n)}</bdi>`)}</td><td>${h('drv')?I('tel','0…','inputmode="tel"'):ok(l[0].t?telF(telN(l[0].t)):'—')}</td></tr>`}
function pcCp(){const box=$('#cpB'),f=document.activeElement;if(f&&f.dataset&&f.dataset.cz&&box.contains(f)||$$('#cpB [data-cz]').some(i=>i.value&&i.tagName!=='SELECT')){czTop();return}
  const q=key($('#vhQ').value),all=cz2()?czA2():pcMiss(),l=all.filter(x=>(!czF||x.o.includes(czF))&&(!q||key(x.m).includes(q)||key(modOf(x.m)||'').includes(q))).sort((a,b)=>a.m.localeCompare(b.m)),mods=[...mpUsed()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);$('#vhLs').textContent='';
  box.innerHTML=`<datalist id="czHl">${S.set.huiles.map(h=>`<option value="${esc(h)}">`).join('')}</datalist><div id="czT"></div>${l.length?`<div class="pcB"><table class="pcTb cq_${cz2()?' c2_':''}"><thead><tr>${cz2()?[['Matricule','170px'],['Modèle','180px'],['Huile','130px'],['Même modèle',''],['Intervalle (km)','130px'],['Même modèle','']].map(([t,w])=>`<th${w?` style="width:${w}"`:''}>${t}</th>`).join(''):['Matricule','Modèle','Compteur','Dernière vidange','Date','Filtres changés',"Fin d'assurance",'Chauffeur','Téléphone'].map((t,i)=>`<th style="width:${['142px','146px','94px','124px','134px','132px','134px','','118px'][i]}">${t}</th>`).join('')}</tr></thead><tbody>${l.map(x=>czTr(x.m,x.o,mods)).join('')}</tbody></table></div>`:`<div class="empty">${all.length?'Aucun véhicule pour ce filtre.':'Toutes les fiches sont complètes.'}</div>`}`;czTop()}
function czTop(){const t=$('#czT');if(!t)return;const all=pcMiss(),a2=czA2();t.innerHTML=`<div class="pcC">${[['','Tout',all.length],...Object.entries(PQL).map(([k,l])=>[k,l,all.filter(x=>x.o.includes(k)).length]),...Object.entries(CZL).map(([k,l])=>[k,l,a2.filter(x=>x.o.includes(k)).length])].map(([k,l,n])=>`<button type="button" data-czf="${k}"${czF===k?' class="on"':''}>${l} <b>${n}</b></button>`).join('')}${czU.length?`<button type="button" class="un_" id="czUn">Annuler ${esc(czU[czU.length-1].m)}</button>`:''}</div><p class="pcH">Tab : case suivante. Entrée : ligne suivante. La ligne est enregistrée quand vous la quittez.</p>`}
const czErr=(tr,f,t)=>{for(const i of tr.querySelectorAll('.bad_'))i.classList.remove('bad_');tr.querySelector('.czE').textContent=t||'';if(f)tr.querySelector(`[data-cz=${f}]`)?.classList.add('bad_');tr.classList.toggle('er_',!!t)};
async function czSave(tr){if(!tr||!tr.isConnected||tr._b)return;const k=tr.dataset.m,m=allMats().find(x=>key(x)===k),g=f=>{const i=tr.querySelector(`[data-cz=${f}]`);return i?i.value.trim():''};if(!m)return;
  const mo=modF(g('mod')),km=pn(g('km')),vk=pn(g('vk')),vd=g('vd'),as=g('ass'),dn=g('drv'),tl=telN(g('tel')),hu=nOil(g('hui')),it=pn(g('int'));if(!hu&&it==null&&!mo&&km==null&&vk==null&&!vd&&!as&&!dn&&!tl){czErr(tr);return}
  const ka=kmAct(m).km,mx=km??ka,ck=[[km!=null&&(isNaN(km)||km<=0),'km','Compteur invalide'],[it!=null&&(isNaN(it)||it<500||it>60000),'int','Intervalle invalide (500 à 60 000 km)'],[vk!=null&&(isNaN(vk)||vk<0),'vk','Km de la vidange invalide'],[vk!=null&&!vd,'vd','Date de la vidange à saisir'],[vk==null&&!!vd,'vk','Km de la vidange à saisir'],[vd&&vd>today(),'vd','Cette date est dans le futur'],[vk!=null&&mx!=null&&vk>mx,'vk',`Plus que le compteur (${fmt(mx)} km)`],[!!tl&&!dn,'drv','Nom du chauffeur à saisir'],[!!tl&&!/^\+?\d{9,14}$/.test(tl),'tel','Numéro de téléphone invalide'],[as&&(as<'2020-01-01'||as>addYear(addYear(addYear(today())))),'ass','Date improbable']].find(x=>x[0]);if(ck){czErr(tr,ck[1],ck[2]);return}
  const v0=findVeh(m);if(v0&&!canEdit(v0)){czErr(tr,null,'Seul le responsable peut modifier cette fiche véhicule');return}
  tr._b=1;czB++;try{if(km!=null){const r=await kmChk(m,km,today());if(r.e||r.no){czErr(tr,'km',r.e||'Kilométrage à corriger');return}}if(vk!=null){const r=await kmChk(m,vk,vd);if(r.e||r.no){czErr(tr,'vk',r.e||'Kilométrage à corriger');return}}
    let v=findVeh(m),nw=!v;if(!v){v={mat:m,mod:'',carb:carbOf(m),int:null};S.veh.push(v)}const av=JSON.stringify(v),ids=[];
    if(mo)v.mod=mo;if(hu)v.huile=hu;if(it!=null)v.int=it;if(km!=null){v.km=km;v.kmDate=today()}if(dn){v.drv=[{n:dn,t:tl},{n:'',t:''}];v.cond=dn}
    if(vk!=null){const f=g('vf').split(','),R=vRef(m),r={id:uid(),ts:Date.now(),mat:m,date:vd,km:vk,type:'Vidange',int:intOf(m),pkm:null,pdate:'',huile:'',qte:null,ref:'',cout:null,prest:'',desc:'',fh:f.includes('fh'),fc:f.includes('fc'),fa:f.includes('fa'),fx:false,ph:[],nst:1};S.maint.push(r);ids.push(r.id)}
    if(as){const d={mat:m,type:'Assurance',lib:'',ref:'',org:'',dem:'',dexp:as,cout:null,obs:'',ph:[],id:uid(),ts:Date.now()};S.docs.push(d);ids.push(d.id)}
    czU.push({m,k,av,nw,ids});if(czU.length>20)czU.shift();czK.add(k);save();const o=pcMissOf(m,pcAs()),mods=[...mpUsed()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]),c=document.activeElement,fo=tr.contains(c)?c.dataset.cz:null,t=document.createElement('tbody');t.innerHTML=czTr(m,o,mods);const n=t.firstElementChild;tr.replaceWith(n);if(fo)(n.querySelector(`[data-cz=${fo}]`)||n.querySelector('[data-cz]'))?.focus();czTop();renderAll()}finally{czB--;tr._b=0}}
function czUndo(){const u=czU.pop();if(!u)return;const x=new Set(u.ids),i=S.veh.findIndex(v=>key(v.mat)===u.k);if(i>=0){if(u.nw)S.veh.splice(i,1);else S.veh[i]=JSON.parse(u.av)}S.maint=S.maint.filter(r=>!x.has(r.id));S.docs=S.docs.filter(r=>!x.has(r.id));czK.delete(u.k);save();const tr=$(`#cpB tr[data-m="${u.k}"]`);if(tr){const t=document.createElement('tbody');t.innerHTML=czTr(u.m,pcMissOf(u.m,pcAs()),[...mpUsed()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]));tr.replaceWith(t.firstElementChild)}czTop();renderAll();toast(`${u.m} : enregistrement annulé`)}
$('#cpB').addEventListener('click',e=>{const f=e.target.closest('[data-czf]');if(f){czF=f.dataset.czf;for(const i of $$('#cpB [data-cz]'))if(i.tagName!=='SELECT'&&i.value){toast('Terminez ou videz la ligne commencée',true);return}pcCp()}const g=e.target.closest('[data-czs]');if(g){const i=g.closest('tr').querySelector(`[data-cz=${g.dataset.czs}]`);if(i){i.value=g.dataset.x;i.focus()}}if(e.target.closest('#czUn'))czUndo()});
$('#cpB').addEventListener('focusout',e=>{const tr=e.target.closest&&e.target.closest('tr[data-m]');if(!tr||!e.target.dataset.cz)return;setTimeout(()=>{if(!tr.contains(document.activeElement)&&$('#modal').hidden)czSave(tr)},60)});
$('#cpB').addEventListener('keydown',e=>{const i=e.target;if(!i.dataset||!i.dataset.cz)return;const up=e.key==='ArrowUp'&&i.type!=='date'&&i.tagName!=='SELECT',dn=e.key==='Enter'||e.key==='ArrowDown'&&i.type!=='date'&&i.tagName!=='SELECT';if(!up&&!dn)return;e.preventDefault();let t=i.closest('tr'),n=null;while((t=up?t.previousElementSibling:t.nextElementSibling)&&!(n=t.querySelector(`[data-cz=${i.dataset.cz}]`)));if(n){n.focus();if(n.select&&n.type!=='date')n.select();n.scrollIntoView({block:'nearest'})}else i.blur()});
addEventListener('beforeunload',e=>{if(document.documentElement.classList.contains('pc_')&&$$('#cpB tr.er_').length){e.preventDefault();e.returnValue=''}});
/* ---------- verrouillage automatique (ordinateur partagé) ---------- */
const VRK='fleetMobile.vr',VRL='fleetMobile.vrl';let vrT=Date.now();const vrM=()=>{try{const x=localStorage.getItem(VRK);return x==null?30:+x}catch(e){return 30}},vrS=v=>{try{v==null?localStorage.removeItem(VRL):localStorage.setItem(VRL,v)}catch(e){}};
function vrOn(){if(!user||$('#vrB'))return;vrS('1');fqkShut(1);const o=document.createElement('div');o.id='vrB';o.innerHTML=`<form role="dialog" aria-modal="true" aria-labelledby="vrH"><img src="${$('.bar .hm_').src}" alt=""><h2 id="vrH">Session verrouillée</h2><p translate="no">${esc(user.email||'')}</p><div class="fld"><label for="vrP">Mot de passe</label><input type="password" id="vrP" autocomplete="current-password"></div><p class="err" id="vrE" role="alert" hidden></p><button class="primary" type="submit">Déverrouiller</button><button class="gh_" type="button" id="vrX">Se déconnecter</button></form>`;document.body.appendChild(o);for(const x of document.body.children)if(x!==o&&x.tagName!=='SCRIPT')x.inert=true;setTimeout(()=>$('#vrP')?.focus(),50);
  const er=t=>{const p=$('#vrE');p.textContent=t;p.hidden=!t};o.querySelector('form').onsubmit=async e=>{e.preventDefault();const w=$('#vrP').value;if(!w)return;const b=o.querySelector('.primary');b.disabled=true;er('');try{const ok=await vrCk(user.email,w);if(ok)vrOff();else{er('Mot de passe incorrect');$('#vrP').value='';$('#vrP').focus()}}catch(x){er('Connexion internet nécessaire pour déverrouiller')}b.disabled=false};$('#vrX').onclick=()=>{vrOff();logout()}}
function vrOff(){vrS(null);vrT=Date.now();$('#vrB')?.remove();for(const x of document.body.children)x.inert=false}
/* contrôle du mot de passe à part : la session ouverte n'est pas touchée */
async function vrCk(email,password){const H={apikey:SB_KEY,'Content-Type':'application/json'},r=await fetch(SB_URL+'/auth/v1/token?grant_type=password',{method:'POST',headers:H,body:JSON.stringify({email,password})});if(r.status===400||r.status===401||r.status===422)return false;if(!r.ok)throw new Error(r.status);const j=await r.json();if(j.access_token)fetch(SB_URL+'/auth/v1/logout?scope=local',{method:'POST',headers:{...H,Authorization:'Bearer '+j.access_token}}).catch(()=>{});return!!j.access_token}
for(const t of['pointerdown','keydown','wheel','mousemove'])addEventListener(t,()=>{vrT=Date.now()},{passive:true});
setInterval(()=>{const m=vrM();if(m&&user&&PC()&&Date.now()-vrT>m*6e4)vrOn()},15000);
const vrCh=()=>{let l=null;try{l=localStorage.getItem(VRL)}catch(e){}if(l&&user&&PC())vrOn()};
/* rapport GPS : journée, 7 jours ou mois (PDF A4) */
async function gpHist(a,b){const o=[];for(let i=0;;i+=1000){const{data,error}=await sb.from('gps_jour').select('car_id,jour,km_jour,km_total').gte('jour',a).lte('jour',b).order('jour').order('car_id').range(i,i+999);if(error)throw error;o.push(...(data||[]));if(!data||data.length<1000)return o}}
function grPer(t,d){if(t==='s')return{t,a:addD(d,-6),b:d,pa:addD(d,-13),pb:addD(d,-7)};if(t==='m'){const x=dObj(d),a=d.slice(0,7)+'-01',z=iso(new Date(x.getFullYear(),x.getMonth()+1,0)),b=z>today()?today():z,pa=iso(new Date(x.getFullYear(),x.getMonth()-1,1)),pz=addD(a,-1),n=Math.round((dObj(b)-dObj(a))/864e5),q=addD(pa,n),pb=b===z||q>pz?pz:q;return{t,a,b,pa,pb}}return{t:'j',a:d,b:d,pa:addD(d,-1),pb:addD(d,-1)}}
function grCalc(p,hist){const q0=addD(p.pa,-1),H=new Map();for(const x of hist)(H.get(x.car_id)||H.set(x.car_id,[]).get(x.car_id)).push(x);
  /* WEB GPS : le premier jour lu ne compte que la fin de la journée, il est donc ignoré */
  const L=GP.map(g=>{let l=(H.get(g.car_id)||[]).filter(x=>x.km_jour!=null);if(g.src==='webgps'&&l.length&&l[0].jour>q0)l=l.slice(1);const R=(a,b)=>{const z=l.filter(x=>x.jour>=a&&x.jour<=b);return z.length?z:null},c=R(p.a,p.b),v=R(p.pa,p.pb);
    return{g,mu:gpMu(g),k:c?sum(c,x=>+x.km_jour):null,v:v?sum(v,x=>+x.km_jour):null,j:c?c.filter(x=>+x.km_jour>=1).length:0,mx:c?Math.max(...c.map(x=>+x.km_jour)):0}});
  const D=new Map();for(const[id,l]of H){const g=GP.find(x=>x.car_id===id);if(g)for(const x of g.src==='webgps'&&l[0].jour>q0?l.slice(1):l)if(x.jour>=p.a&&x.jour<=p.b)D.set(x.jour,(D.get(x.jour)||0)+(+x.km_jour||0))}
  const min=hist.reduce((a,x)=>!a||x.jour<a?x.jour:a,'');
  return{L,D:[...D].sort((a,b)=>a[0].localeCompare(b[0])),min,ro:L.filter(x=>x.k>=1).sort((a,b)=>b.k-a.k),fi:L.filter(x=>!x.mu&&x.k!=null&&x.k<1).sort((a,b)=>a.g.mat.localeCompare(b.g.mat)),mu:L.filter(x=>x.mu).sort((a,b)=>(a.g.vu_at||'').localeCompare(b.g.vu_at||'')),nd:L.filter(x=>!x.mu&&x.k==null),tot:sum(L,x=>x.k||0),prev:min&&min<=p.pa?sum(L,x=>x.v||0):null}}
const grPos=g=>{const s=gpPt(g);return s.replace(/^à /,'').replace(/^./,c=>c.toUpperCase())};
function grPts(p,c,xv){const o=[],cass=new Set();
  for(const{g}of c.mu){if(!g.vu_at)continue;const v=iso(new Date(g.vu_at)),l=[...S.fuel,...S.maint].filter(r=>key(r.mat)===key(g.mat)&&r.km!=null&&r.date>v).sort((a,b)=>a.date.localeCompare(b.date)||a.km-b.km);if(l.length>1&&l[l.length-1].km>l[0].km){cass.add(g);o.push([g.mat,`Boîtier muet depuis le ${fd(v)}, mais le compteur a avancé de ${fmt(l[l.length-1].km-l[0].km)} km entre le ${fd(l[0].date).slice(0,5)} et le ${fd(l[l.length-1].date).slice(0,5)}`,'Contrôler l\'alimentation et la carte SIM','Urgente'])}}
  const old=[];for(const{g}of c.mu){if(cass.has(g))continue;const n=g.vu_at?Math.floor((Date.now()-Date.parse(g.vu_at))/864e5):1e9;if(n>30)old.push(g);else o.push([g.mat,`Aucun signal depuis ${jT(n)} (${gpPt(g)})`,'Vérifier le véhicule et le boîtier','Haute'])}
  if(p.t==='j')for(const x of c.ro)if(x.k>400)o.push([x.g.mat,`${fmt(x.k)} km parcourus dans la journée`,'Vérifier le temps de repos du chauffeur','Haute']);
  {const M=new Map();for(const e of xv)(M.get(e.mat)||M.set(e.mat,[]).get(e.mat)).push(e);for(const[m,l]of[...M].sort((a,b)=>b[1].length-a[1].length))o.push([m,`${l.length} excès de vitesse, maximum ${fmt(Math.max(...l.map(e=>+e.vitesse)))} km/h (limite ${+l[0].limite})`,'Rappeler la limite au chauffeur','Haute'])}
  if(old.length)o.push([pl_(old.length,'véhicule'),'Boîtiers muets depuis plus de 30 jours ou jamais reçus (voir la liste)','Confirmer s\'ils sont encore en service','À prévoir']);return o}
async function makeGR(t,d){await gpsLoad(true);if(!GP.length)throw new Error(gpE?'Suivi GPS indisponible : '+gpE:'Le suivi GPS a besoin d\'Internet.');
  const p=grPer(t,d),c=grCalc(p,await gpHist(addD(p.pa,-1),p.b)),J=t==='j';let xv=[];{const{data,error}=await sb.from('gps_vitesse').select('*').gte('at',new Date(p.a+'T00:00:00').toISOString()).lte('at',new Date(p.b+'T23:59:59').toISOString()).order('at',{ascending:true}).limit(1000);if(error)throw error;xv=(data||[]).map(e=>({...e,p:gpPl(e)})).sort((a,b)=>Date.parse(a.at)-Date.parse(b.at))}if(!c.min||c.min>p.b)throw new Error('Aucune donnée GPS pour cette période'+(c.min?'':'.'));
  const{doc,H,X,CW,N,G,F,T,ttl,nx,K,obs,sig,end}=await a4Kit('GPS-'+{j:'J',s:'S',m:'M'}[t]+p.b.replace(/-/g,'')),km=n=>fmt(n)+' km',dl=x=>{const y=dObj(x);return y.getDate()+' '+MOIS[y.getMonth()]+' '+y.getFullYear()},lu=new Date(GP.reduce((a,g)=>g.maj>a?g.maj:a,'')),hm=pad(lu.getHours())+':'+pad(lu.getMinutes()),sit=fd(iso(lu))+' à '+hm,pts=grPts(p,c,xv),old=c.mu.filter(({g})=>!g.vu_at||Date.now()-Date.parse(g.vu_at)>2592e6).length;let no=1,y;
  F(1,15);doc.text(J?'RAPPORT GPS DE LA FLOTTE':t==='s'?'RAPPORT GPS HEBDOMADAIRE':'RAPPORT GPS MENSUEL',X,41);F(0,11,G);
  doc.text(J?(s=>s[0].toUpperCase()+s.slice(1))(JRS[dObj(d).getDay()])+' '+dl(d)+(d===today()?', situation à '+hm:''):t==='s'?`Du ${dl(p.a)} au ${dl(p.b)}`:(s=>s[0].toUpperCase()+s.slice(1))(MOIS[dObj(p.a).getMonth()])+' '+p.a.slice(0,4)+(p.b.slice(8)!==iso(new Date(+p.a.slice(0,4),+p.a.slice(5,7),0)).slice(8)?` (du 1er au ${dObj(p.b).getDate()})`:''),X,47.5);
  y=ttl(no+++'. Synthèse',56);const ev=c.prev==null?'Pas encore comparable':km(c.prev)+(c.prev>0&&!J?` (${c.tot>=c.prev?'+':'−'}${fmt(Math.abs(c.tot-c.prev)/c.prev*100)} %)`:''),er=GP.filter(g=>!gpMu(g)&&gpSt(g)[0]==='En route').length;
  T({startY:y,body:[['Véhicules suivis',GP.length+' sur '+S.veh.length,J?'Distance du jour':'Distance totale',km(c.tot)],['Ont roulé',pl_(c.ro.length,'véhicule'),J?'Moyenne':'Moyenne par jour',J?(c.ro.length?km(c.tot/c.ro.length)+' par véhicule':'—'):km(c.tot/Math.max(1,c.D.length))],['N\'ont pas roulé',pl_(c.fi.length,'véhicule'),J?'Distance de la veille':t==='s'?'7 jours précédents':'Mois précédent',ev],['Boîtiers muets',c.mu.length?c.mu.length+(old?`, dont ${old} depuis plus de 30 jours`:''):'Aucun',J&&d===today()?'En route':'Jours avec données',J&&d===today()?er+' à la dernière lecture':String(c.D.length)],['Excès de vitesse',{content:xv.length?`${xv.length} · maximum ${fmt(Math.max(...xv.map(e=>+e.vitesse)))} km/h`:'Aucun relevé',colSpan:3}]],columnStyles:K});
  y=ttl(no+++'. Points à surveiller (situation au '+sit+')',nx());
  if(!pts.length)T({startY:y,body:[['Néant.']],didParseCell:x=>{x.cell.styles.textColor=G}});else T({startY:y,rowPageBreak:'avoid',head:[['Véhicule','Constat','Action à prévoir','Priorité']],body:pts,columnStyles:{0:{cellWidth:31,fontStyle:'bold'},2:{cellWidth:54},3:{cellWidth:21,halign:'center'}},didParseCell:x=>{if(x.section==='body'&&x.column.index===3){const s=x.cell.styles,v=x.cell.raw;if(v==='Urgente'||v==='Haute'){s.textColor=v==='Haute'?[150,82,0]:[178,24,38];s.fontStyle='bold'}}}});
  const place=h=>{y=nx();if(y+h>H-16){doc.addPage();y=20}};
  if(!J&&c.D.length){place(48);y=ttl(no+++'. Distance par jour',y);const h=32,b=y+h+3,mx=Math.max(1,...c.D.map(x=>x[1])),n=Math.round((dObj(p.b)-dObj(p.a))/864e5)+1,w=CW/n;doc.setDrawColor(176,187,203);doc.setLineWidth(.2);doc.line(X,b,X+CW,b);const M=new Map(c.D);
    for(let i=0;i<n;i++){const q=addD(p.a,i),v=M.get(q),x=X+i*w;if(v){doc.setFillColor(47,111,183);doc.rect(x+w*.14,b-h*v/mx,w*.72,h*v/mx,'F');F(1,n>10?5.6:8);doc.text(fmt(v),x+w/2,b-h*v/mx-1,{align:'center'})}F(0,n>10?6.4:8,G);doc.text(n>10?String(+q.slice(8)):JRS[dObj(q).getDay()].slice(0,3)+'. '+fd(q).slice(0,5),x+w/2,b+3.6,{align:'center'})}doc.lastAutoTable.finalY=b+4}
  const top=c.ro.slice(0,J?8:10);if(top.length){place(9+top.length*5.7);y=ttl(no+++'. Les plus longues distances',y);for(const x of top){F(1,8.6);doc.text(x.g.mat,X,y+4.1);F(0,8.4,G);doc.text(modF(modOf(x.g.mat))||'',X+31,y+4.1);const w=(CW-90)*x.k/top[0].k;doc.setFillColor(47,111,183);doc.rect(X+70,y+.9,w,4,'F');F(1,8.6);doc.text(km(x.k),X+72+w,y+4.1);y+=5.7}doc.lastAutoTable.finalY=y}
  {const Z=new Map();for(const x of c.L)if(!x.mu){const k=x.g.p?x.g.p.n:'Inconnu',z=Z.get(k)||Z.set(k,[0,0,0]).get(k);z[0]++;if(x.k>=1)z[1]++;z[2]+=x.k||0}let l=[...Z].sort((a,b)=>b[1][0]-a[1][0]||b[1][2]-a[1][2]);if(l.length>6){const r=l.slice(5);l=[...l.slice(0,5),[`Autres (${r.length} villes)`,[0,1,2].map(i=>sum(r,x=>x[1][i]))]]}
    if(l.length){place(5+(l.length+2)*6.3);y=ttl(no+++'. Où sont les véhicules (au '+sit+')',y);T({startY:y,pageBreak:'avoid',head:[['Ville la plus proche','Véhicules','Ont roulé','Distance']],body:l.map(([k,v])=>[k,String(v[0]),String(v[1]),km(v[2])]),foot:[['Total',...[0,1].map(i=>String(sum(l,x=>x[1][i]))),km(sum(l,x=>x[1][2]))]],columnStyles:{0:{fontStyle:'bold',cellWidth:70},1:{halign:'center'},2:{halign:'center'},3:{halign:'right'}},didParseCell:x=>{if(x.section!=='body')x.cell.styles.halign=['left','center','center','right'][x.column.index]}})}}
  const rt=i=>({didParseCell:x=>{x.cell.styles.cellPadding={top:1,bottom:1,left:2.4,right:2.4};if(x.section!=='body'&&i.includes(x.column.index))x.cell.styles.halign='right'}}),vk=x=>x.v==null?'—':km(x.v),mo=g=>modF(modOf(g.mat))||'—',S1={fontStyle:'bold',cellWidth:33},pv=J?'Veille':'Avant';
  if(xv.length){y=ttl(no+++`. Excès de vitesse (${xv.length})`,nx());T({startY:y,rowPageBreak:'avoid',head:[['Matricule','Modèle',J?'Heure':'Date et heure','Vitesse','Limite','Position']],body:xv.map(e=>[e.mat,mo(e),(J?'':fd(gpXd(e)).slice(0,5)+' à ')+gpHm(e.at),fmt(e.vitesse)+' km/h',+e.limite+' km/h',grPos(e)]),columnStyles:{0:S1,1:{cellWidth:33},2:{cellWidth:27},3:{cellWidth:21,halign:'right'},4:{cellWidth:20,halign:'right'}},...rt([3,4])})}
  if(c.fi.length){y=ttl(no+++`. Véhicules qui n'ont pas roulé (${c.fi.length})`,nx());T({startY:y,rowPageBreak:'avoid',head:[['Matricule','Modèle',pv,'Dernière position']],body:c.fi.map(x=>[x.g.mat,mo(x.g),vk(x),grPos(x.g)]),columnStyles:{0:S1,1:{cellWidth:42},2:{cellWidth:28,halign:'right'}},...rt([2])})}
  if(c.mu.length){y=ttl(no+++`. Boîtiers muets (${c.mu.length})`,nx());T({startY:y,rowPageBreak:'avoid',head:[['Matricule','Modèle','Dernier signal','Dernière position','Remarque']],body:c.mu.map(({g})=>[g.mat,mo(g),g.vu_at?fd(iso(new Date(g.vu_at))):'Jamais reçu',grPos(g),'']),columnStyles:{0:S1,1:{cellWidth:34},2:{cellWidth:26},3:{cellWidth:50}},...rt([])})}
  if(c.ro.length){y=ttl(no+++`. Détail des véhicules qui ont roulé (${c.ro.length})`,nx());T(J?{startY:y,rowPageBreak:'avoid',showFoot:'lastPage',head:[['Matricule','Modèle','Distance','Veille','Dernière position',d===today()?'État':'État actuel']],body:c.ro.map(x=>[x.g.mat,mo(x.g),km(x.k),vk(x),grPos(x.g),gpSt(x.g)[0]]),foot:[['Total','',km(c.tot),'','','']],columnStyles:{0:S1,1:{cellWidth:33},2:{cellWidth:23,halign:'right'},3:{cellWidth:21,halign:'right'},5:{cellWidth:22}},...rt([2,3])}:{startY:y,rowPageBreak:'avoid',showFoot:'lastPage',head:[['Matricule','Modèle','Distance','Jours','Moy. / jour','Maximum','Dernière position']],body:c.ro.map(x=>[x.g.mat,mo(x.g),km(x.k),String(x.j),km(x.k/Math.max(1,x.j)),km(x.mx),grPos(x.g)]),foot:[['Total','',km(c.tot),'','','','']],columnStyles:{0:S1,1:{cellWidth:27},2:{cellWidth:20,halign:'right'},3:{cellWidth:13,halign:'center'},4:{cellWidth:20,halign:'right'},5:{cellWidth:19,halign:'right'}},...rt([2,4,5])})}
  y=nx()-3;{const l=['Distances mesurées par GPS : approximatives, elles ne remplacent pas le compteur. La position indique la ville la plus proche.'];if(c.min>p.a)l.push(`Données GPS enregistrées depuis le ${fd(c.min)} seulement : période incomplète.`);if(c.nd.length)l.push(`Sans mesure complète sur la période (suivi trop récent) : ${c.nd.map(x=>x.g.mat).join(', ')}.`);F(0,7.4,G);const z=l.flatMap(a=>doc.splitTextToSize(a,CW));if(y+z.length*3.4>H-16){doc.addPage();y=20}doc.text(z,X,y);y+=z.length*3.4+5}
  obs(no+'. Observations et décisions',y);sig([['Établi par','Nom et signature'],['Vérifié par','Nom, signature et cachet'],['Approuvé par','Nom, signature et cachet']]);return end('Rapport GPS '+(J?'du '+fd(d):`du ${fd(p.a)} au ${fd(p.b)}`))}
let grOn=false;
async function grOpen(){if(!gpAdm()||grOn)return;if(!navigator.onLine){toast('Le rapport GPS a besoin d\'Internet.',true);return}
  const a=await ask('Rapport GPS','',[['Télécharger le PDF','ok','primary'],['Annuler','no']],`<div class="fld"><label for="grT">Période</label><select id="grT"><option value="j">Une journée</option><option value="s">7 jours</option><option value="m">Un mois</option></select></div><div class="fld"><label for="grD">Date</label><input type="date" id="grD" value="${rjD()}" min="2026-12-25" max="${today()}"><div class="hint">7 jours : la période se termine à cette date. Un mois : le mois de cette date.</div></div>`);
  if(a.v!=='ok'||grOn)return;const t=a.grT||'j',d=a.grD||rjD();grOn=true;toast('Préparation du rapport GPS…');try{download(await makeGR(t,d),`rapport_gps_${{j:'jour',s:'7_jours',m:'mois'}[t]}_${d.replace(/-/g,'')}.pdf`);toast('Rapport GPS téléchargé')}catch(x){toast(x.message||'PDF impossible',true)}grOn=false}
document.addEventListener('click',e=>{if(e.target.closest('[data-gr]'))grOpen()});
/* français ou arabe : l'application se recharge dans la langue choisie */
const lgUp=()=>{const l=window.FCL&&FCL.lang||'fr';for(const b of document.querySelectorAll('[data-lg]')){if(b.dataset.lg==='x'){b.dataset.to=l==='ar'?'fr':'ar';const t=l==='ar'?'Français':'العربية';if(b.textContent!==t)b.textContent=t}else b.classList.toggle('on',b.dataset.lg===l)}};lgUp();
new MutationObserver(lgUp).observe(document.getElementById('pub')||document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{const b=e.target.closest('[data-lg]');if(!b||!window.FCL)return;const l=b.dataset.lg==='x'?b.dataset.to:b.dataset.lg;if(l!==FCL.lang)FCL.set(l)});
$('#scC').onclick=e=>{const b=e.target.closest('button');if(!b)return;scP=b.dataset.c;try{localStorage.setItem(SCK,scP)}catch(x){}scKy='';scn();applyTheme(theme);loadSet()};
/* =============== NAVIGATION =============== */
let goQ='';try{goQ=new URLSearchParams(location.search).get('go')||'';if(goQ)history.replaceState(null,'',location.pathname)}catch(e){}
let cur='home';
document.addEventListener('change',e=>{if(e.target.id==='vrSel'){try{localStorage.setItem(VRK,e.target.value)}catch(x){}toast('Réglage enregistré')}});
/* bouton retour du téléphone : fenêtre ouverte > écran précédent > accueil > quitter (2 appuis) */
const NVR={fuel:'saisie',maint:'ech'};
const NV={k:-1,a:[],y:{},ov:false,busy:false,pop:false,t:0};
const nvOv=()=>document.querySelector('.phv,.scan,.dsc,.fqk')||(!$('#modal').hidden&&$('#modal')),nvD=()=>({v:cur,s:cur==='fuel'?fSub:cur==='maint'?mSub:cur==='veh'?(vhCur?(vhQr?'!':'')+vhCur:'@'+vhTab):cur==='set'?setCur||'':'',e:(cur==='fuel'?fId:cur==='maint'?mId:null)||null}),nvEq=(a,b)=>!!a&&!!b&&a.v===b.v&&a.s===b.s&&a.e===b.e;
function navSoon(){if(NV.k<0)return;if(!NV.t&&NV.k>0&&!NV.pop&&!NV.ov)NV.y[NV.k]=scrollY;clearTimeout(NV.t);NV.t=setTimeout(navSync,30)}
function navPut(d,rep){if(!rep)NV.k++;NV.a[NV.k]=d;NV.a.length=NV.k+1;if(!rep)delete NV.y[NV.k];history[rep?'replaceState':'pushState']({k:NV.k,d},'')}
function navSync(){NV.t=0;pcNav();if(NV.k<1||NV.busy)return;const o=!!nvOv();
  if(NV.ov){if(!o){NV.busy=true;history.back()}return}
  if(o){NV.ov=true;history.pushState({k:NV.k+1,o:1},'');return}
  const n=nvD(),c=NV.a[NV.k],back=NV.pop;NV.pop=false;if(nvEq(n,c))return;
  if(back)return navPut(n,true);
  if(NV.nav&&n.v!=='home'){if(NV.k>2){const g=NV.k-2;NV.k=2;NV.a.length=3;NV.busy=true;history.go(-g);return}NV.nav=false;if(!n.e&&NVR[n.v]&&n.s!==NVR[n.v]){navPut({v:n.v,s:NVR[n.v],e:null},NV.k===2);return navPut(n,false)}return navPut(n,NV.k===2)}
  NV.nav=false;const fw=NV.fw;NV.fw=false;if(fw)return navPut(n,false);
  if(nvEq(n,NV.a[NV.k-1])){NV.k--;NV.a.length=NV.k+1;NV.busy=true;history.back();return}
  if(n.v==='home'){if(NV.k>1){const s=NV.k-1;NV.k=1;NV.a.length=2;NV.a[1]=n;NV.busy=true;history.go(-s)}else navPut(n,true);return}
  navPut(n,!(!c||c.v==='home'||c.v==='veh'||n.v==='veh'||(n.e&&!c.e)||(n.v==='set'&&!!n.s)||(n.v===c.v&&c.s===NVR[n.v]&&!c.e&&n.s!==NVR[n.v])))}
function navApply(d){NV.pop=true;if(fId&&fId!==d.e)fReset();if(mId&&mId!==d.e)mReset();
  if(d.v==='veh'){const l=String(d.s)[0]==='@';vhQr=String(d.s)[0]==='!';vhCur=l?null:vhQr?d.s.slice(1):d.s;if(l)vhTab=d.s.slice(1);cur='veh';go('veh')}
  else if(d.v==='fuel'){if(d.e&&S.fuel.some(r=>r.id===d.e))editF(d.e);else{go('fuel');fShow(d.s||'saisie')}}
  else if(d.v==='maint'){if(d.e&&S.maint.some(r=>r.id===d.e))editM(d.e);else{go('maint');mShow(d.s||'ech')}}
  else{if(d.v==='set')setCur=d.s||null;go(d.v)}
  scrollTo(0,NV.y[NV.k]||0)}
addEventListener('popstate',e=>{const s=e.state||{},k=s.k??0;
  if(NV.k<0)return;
  if(NV.busy){NV.busy=false;NV.ov=false;const y=NV.y[NV.k];navSoon();if(y!=null)NV.y[NV.k]=y;return}
  if(NV.ov){NV.ov=false;const o=nvOv();if(o){if(o.id==='modal')o._no();else if(o._close)o._close();else if(o.classList.contains('scan'))o.querySelector('button').click();else{o.remove();navSoon()}}return}
  if(k>NV.k){NV.busy=true;history.go(NV.k-k);return}
  if(k<1){NV.k=0;if(!$('#gate').hidden){history.back();return}toast('Appuyez encore une fois pour quitter');setTimeout(()=>{if(NV.k===0){NV.k=0;NV.a=[null];navPut(nvD(),false)}},2600);return}
  NV.k=k;NV.a.length=k+1;navApply(NV.a[k]||s.d||{v:'home',s:'',e:null});if(!NV.a[k])NV.a[k]=nvD()});
addEventListener('scroll',()=>{if(NV.k>0&&!NV.ov&&!NV.t&&!NV.busy)NV.y[NV.k]=scrollY},{passive:true});
function navInit(){try{history.scrollRestoration='manual'}catch(e){}history.replaceState({k:0},'');NV.k=0;NV.a=[null];navPut({v:'home',s:'',e:null},false);navSoon()}
function go(v){navSoon();if(v==='fuel'||v==='maint')setTimeout(kmWarm,350);if(v!=='veh'&&cur!=='veh')vhCur=null;cur=v;$$('main .view').forEach(s=>s.hidden=s.id!=='v-'+v);$$('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v));
  if(v==='home')renderHome();if(v==='veh')vhShow();if(v==='rep')renderRep();if(v==='set')loadSet();if(v==='maint'&&mSub==='ech')mRenderEch();if(v==='maint'&&mSub==='docs')mRenderDocs();if(v==='maint'&&mSub==='pan')panRender();if(v==='maint'&&mSub==='stk')skRender();if(v==='fuel'&&fSub==='conso')fRenderConso();if(v==='fuel'&&mSub)fRenderToday();scn();scrollTo(0,0)}
$('#nav').onclick=e=>{const b=e.target.closest('button');if(!b)return;setCur=null;if(fId&&b.dataset.v!=='fuel')fReset();if(mId&&b.dataset.v!=='maint')mReset();if(b.dataset.v!==cur)NV.nav=true;go(b.dataset.v)};
function renderAll(){stZ();renderHome();fRenderToday();if(fSub==='att')fRenderAtt();if(fSub==='hist')fRenderHist();if(fSub==='conso')fRenderConso();if(mSub==='ech')mRenderEch();if(mSub==='docs')mRenderDocs();if(mSub==='pan')panRender();if(mSub==='stk')skRender();if(mSub==='hist')mRenderHist();if(cur==='rep')renderRep();if(cur==='veh'&&!(vhTab==='r'&&!vhCur&&document.activeElement&&document.activeElement.type==='date'))vhShow()}
function stamp(){try{scn();if(theme==='auto'&&(document.documentElement.dataset.theme==='dark')!==(scNow()==='nuit'))applyTheme(theme)}catch(e){}const d=new Date();$('#hDate').textContent=pad(d.getDate())+'/'+pad(d.getMonth()+1)}
const CK='<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
$$('#mFilt .ck').forEach(c=>c.innerHTML=CK);
phMount($('#fPh'),'Photo du bon (facultatif)');phMount($('#mPh'),'Photo de la facture (facultatif)');
load();fillSel();mRenderTypes();mRenderHuis();fReset();mReset();rSetP('m');loadSet();renderAll();stamp();setInterval(stamp,60000);initSync();setTimeout(phGC,20000);
{const qv=new URLSearchParams(location.search).get('v');if(qv){try{history.replaceState(null,'',location.pathname)}catch(e){}openScan(nm(qv))}}
navInit();
document.addEventListener('visibilitychange',()=>{if(!document.hidden){stamp();if(!fId&&!FF.mat.value)FF.date.value=today();if(!mId&&!MF.mat.value)MF.date.value=today();renderAll()}});
if('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{})}
}
