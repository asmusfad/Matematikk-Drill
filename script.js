const $=id=>document.getElementById(id);
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const fmt=(n,d=0)=>d?n.toFixed(d).replace('.',','):String(n);
const THEMES=[
 {id:'add',name:'Addisjon',sym:'+'},
 {id:'sub',name:'Subtraksjon',sym:'−'},
 {id:'mul',name:'Gangetabellen',sym:'×'},
 {id:'div',name:'Deling',sym:'÷'},
 {id:'dec',name:'Desimaltall',sym:','},
 {id:'mix',name:'Blanda',sym:'?'}
];
const LEVELS=['Lett','Middels','Vanskelig'];
const GEN={
 add(l){const m=[100,1000,10000][l];const a=rnd(10,m),b=rnd(10,m);return{t:`${a} + ${b}`,a:a+b,d:0}},
 sub(l){const m=[100,1000,10000][l];let a=rnd(20,m),b=rnd(10,m);if(b>a)[a,b]=[b,a];return{t:`${a} − ${b}`,a:a-b,d:0}},
 mul(l){const [x,y]=[[[2,9],[2,9]],[[2,10],[6,12]],[[11,25],[2,9]]][l];const a=rnd(...x),b=rnd(...y);return{t:`${a} × ${b}`,a:a*b,d:0}},
 div(l){const [bm,qm]=[[5,10],[9,12],[12,50]][l];const b=rnd(2,bm),q=rnd(2,qm);return{t:`${b*q} ÷ ${b}`,a:q,d:0}},
 dec(l){const d=l==2?2:1,f=10**d,m=[100,500,1000][l];let a=rnd(10,m),b=rnd(10,m);const plus=Math.random()<.5;if(!plus&&b>a)[a,b]=[b,a];
   return{t:`${fmt(a/f,d)} ${plus?'+':'−'} ${fmt(b/f,d)}`,a:(plus?a+b:a-b)/f,d}},
 mix(l){return GEN[['add','sub','mul','div','dec'][rnd(0,4)]](l)}
};
let theme=null,level=1,qs=[],i=0,score=0,wrong=[],answered=false;

function show(id){['home','quiz','result'].forEach(s=>$(s).classList.toggle('hide',s!==id))}
function buildHome(){
  $('themes').innerHTML='';
  THEMES.forEach(t=>{const b=document.createElement('button');b.className='theme';b.setAttribute('aria-pressed','false');
    b.innerHTML=`<span class="sym">${t.sym}</span>${t.name}`;
    b.onclick=()=>{theme=t;[...$('themes').children].forEach(c=>c.setAttribute('aria-pressed',c===b));$('start').disabled=false};
    $('themes').appendChild(b)});
  LEVELS.forEach((n,k)=>{const b=document.createElement('button');b.className='lvl';b.textContent=n;b.setAttribute('aria-pressed',k===level);
    b.onclick=()=>{level=k;[...$('levels').children].forEach((c,j)=>c.setAttribute('aria-pressed',j===k))};
    $('levels').appendChild(b)});
}
function start(){
  qs=Array.from({length:10},()=>GEN[theme.id](level));i=0;score=0;wrong=[];
  $('label').textContent=`${theme.name} · ${LEVELS[level]}`;show('quiz');next();
}
function next(){
  if(i>=qs.length)return finish();
  answered=false;$('qtext').textContent=qs[i].t+' =';$('inp').value='';$('inp').disabled=false;
  $('fb').className='fb';$('check').textContent='Svar';$('prog').style.width=(i/qs.length*100)+'%';$('inp').focus();
}
function submit(){
  if(answered){i++;return next()}
  const raw=$('inp').value.trim().replace(',','.');if(raw===''||isNaN(Number(raw)))return;
  const q=qs[i],ok=Math.abs(Number(raw)-q.a)<1e-9;answered=true;$('inp').disabled=true;
  if(ok)score++;else wrong.push(q);
  $('fb').className='fb show '+(ok?'good':'bad');
  $('fb').textContent=ok?'Riktig!':`Ikke helt. Riktig svar er ${fmt(q.a,q.d)}.`;
  $('check').textContent=i===qs.length-1?'Se resultat':'Neste';$('check').focus();
  $('prog').style.width=((i+1)/qs.length*100)+'%';
}
function finish(){
  $('rscore').textContent=`${score} av ${qs.length}`;
  $('rmsg').textContent=score===10?'Perfekt! Imponerende!':score>=8?'Veldig bra jobba!':score>=5?'Bra innsats! Øv litt til.':'God start. Prøv igjen, så går det bedre.';
  $('miss').innerHTML=wrong.length?'<li><strong>Disse bør du øve mer på:</strong></li>'+wrong.map(q=>`<li>${q.t} = ${fmt(q.a,q.d)}</li>`).join(''):'';
  show('result');
}
$('start').onclick=start;$('check').onclick=submit;
$('inp').addEventListener('keydown',e=>{if(e.key==='Enter')submit()});
$('quit').onclick=()=>show('home');$('again').onclick=start;$('back').onclick=()=>show('home');
buildHome();
