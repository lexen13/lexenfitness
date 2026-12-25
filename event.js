// ═══════════════════════════════════════════
//  LEXENFITNESS — Reawakening, the New Year's event (v1.33.0)
//  Dec 26 2026 → Jan 31 2027, in each hunter's local time.
//  This file: the 2026 record and 2027 vows. The raid, track, countdown and
//  shop come in v1.34.0.
// ═══════════════════════════════════════════
const NY={vowOpen:'2026-12-17',start:'2026-12-26',vowStart:'2027-01-01',lock:'2027-01-07',end:'2027-02-01',year:2027,recYear:2026};
const VOW_MAX=3;
const VOW_MILESTONES=[[25,10],[50,15],[75,20],[100,50]]; // [percent, shards]
ICONS.barbell='<path d="M6.5 7v10M17.5 7v10M3.5 9.5v5M20.5 9.5v5M6.5 12h11"/>';
ICONS.vow='<path d="M6 3.5h9l3 3v14H6z"/><path d="M9 10h6M9 14h6M9 18h3"/>';
ICONS.target='<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>';

// ─────────────── dates ───────────────
function nyPreview(){try{return isDev&&localStorage.getItem('lexen_nyPreview')==='1'}catch(e){return false}}
function nyLive(){return nyPreview()||getTodayStr()>=NY.start}               // the 2026 record
function nyVowsOpen(){return nyPreview()||getTodayStr()>=NY.vowOpen}         // vows can be made
function nyVowsLive(){return getTodayStr()>=NY.vowStart}           // progress counts from Jan 1
function nyVowsLocked(){return getTodayStr()>NY.lock}               // no edits after Jan 7
function nyHomeWindow(){return nyVowsOpen()&&getTodayStr()<=NY.lock}
function localYear(iso){const d=new Date(iso);return isNaN(d)?0:d.getFullYear()}
function yearFrac(){const s=new Date(NY.year,0,1).getTime(),e=new Date(NY.year+1,0,1).getTime();return Math.max(0,Math.min(1,(Date.now()-s)/(e-s)))}
function daysLeftInYear(){const e=new Date(NY.year+1,0,1).getTime();return Math.max(1,Math.ceil((e-Date.now())/86400000))}

// ═══════════════════ YOUR 2026 RECORD ═══════════════════
function liftSets(e,fn){(e.exercises||[]).forEach(ex=>(ex.sets||[]).forEach(s=>{if(s&&s.done!==false)fn(ex,s)}))}
function computeRecord(){
  const Y=NY.recYear,inY=e=>localYear(e.date)===Y&&!e.isRest;
  const lifts=getLiftLogs().filter(inY),cardio=getActivityLogs().filter(inY);
  const training=lifts.length+cardio.length;
  const now=new Date();const yEnd=new Date(Y+1,0,1);
  const daysSoFar=Math.max(1,Math.round(((now<yEnd?now:yEnd)-new Date(Y,0,1))/86400000));
  let volume=0;const exCount={};
  lifts.forEach(e=>{const seen=new Set();liftSets(e,(ex,s)=>{volume+=(parseFloat(s.weight)||0)*(parseFloat(s.reps)||0);
    const n=String(ex.name||'').trim();if(n&&!seen.has(n.toLowerCase())){seen.add(n.toLowerCase());exCount[n]=(exCount[n]||0)+1}})});
  const fav=Object.entries(exCount).sort((a,b)=>b[1]-a[1])[0];
  const best={};Object.keys(HOF_PATTERNS).forEach(k=>best[k]=0);
  lifts.forEach(e=>(e.exercises||[]).forEach(ex=>{const n=String(ex.name||'').toLowerCase();
    Object.entries(HOF_PATTERNS).forEach(([k,r])=>{if(!r.inc.test(n)||r.exc.test(n))return;
      (ex.sets||[]).forEach(s=>{if(!s||s.done===false)return;const w=parseFloat(s.weight)||0,reps=parseFloat(s.reps)||0;if(reps>0&&w>0&&w<=1500&&w>best[k])best[k]=Math.round(w*10)/10})})}));
  const months=new Array(12).fill(0);[...lifts,...cardio].forEach(e=>months[new Date(e.date).getMonth()]++);
  const busy=months.indexOf(Math.max(...months));
  const steps=stepDays().filter(d=>d.startsWith(Y+'-')).reduce((a,d)=>a+stepsOn(d),0);
  const distKm=distDays().filter(d=>d.startsWith(Y+'-')).reduce((a,d)=>a+distKmOn(d),0);
  const longest=[...lifts,...cardio].reduce((m,e)=>Math.max(m,e.durationSec||0),0);
  const first=[...lifts,...cardio].map(e=>new Date(e.date)).sort((a,b)=>a-b)[0]||null;
  const questDays=(userData.allMissionDays||[]).filter(d=>String(d).startsWith(Y+'-')).length;
  return {training,lifts:lifts.length,cardio:cardio.length,every:training?daysSoFar/training:0,volume,fav:fav?fav[0]:'',favN:fav?fav[1]:0,
    best,busy:months[busy]?busy:-1,busyN:months[busy]||0,steps,distKm,longest,first,questDays,
    streak:Math.max(longestRunIn(Y),userData.prevWeeklyStreak||0),rank:getEffectiveRank(),blue:userData.blueGatesCleared||0,red:userData.redGatesCleared||0,
    badges:(userData.achievements||[]).length,titles:titlesEarned().length,friends:(userData.friends||[]).length};
}
// Longest run of weeks with 3+ sessions, for weeks starting in year Y
function longestRunIn(Y){
  const weeks={};getTrainingLogs().forEach(e=>{const k=gateWeekKey(new Date(e.date));weeks[k]=(weeks[k]||0)+1});
  let wk=gateWeekKey(new Date(Y,0,1)),best=0,run=0;const stop=gateWeekKey(new Date(Y,11,31)),now=gateWeekKey();
  while(wk<=stop&&wk<=now){if((weeks[wk]||0)>=3){run++;best=Math.max(best,run)}else if(wk!==now)run=0;wk=shiftWeek(wk,1)}
  return best;
}
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
function fmtBig(n){n=Math.round(n);if(n>=1e6)return (n/1e6).toFixed(n>=1e7?1:2).replace(/\.?0+$/,'')+'M';if(n>=1e4)return Math.round(n/1000)+'k';return fmtN(n)}
function fmtMins(sec){const m=Math.round(sec/60);return m>=60?`${Math.floor(m/60)}h ${m%60}m`:`${m} min`}

let recState={i:0,slides:[],R:null};
function hasRecord2026(){return workoutLog.some(e=>!e.isRest&&localYear(e.date)===NY.recYear)}
function recordSlides(R){
  const u=esc(userData.username||'hunter');
  const S=[];
  S.push(`<div class="rec-mid"><div class="sys-title sm">[ System record ]</div><div class="rec-big">Your<br>2026.</div>
    <p class="rec-lede">The System kept count all year, ${u}. Here's what you did with it.</p><div class="rec-hint">Tap to continue</div></div>`);
  if(!R.training){
    S.push(`<div class="rec-mid"><div class="sys-title sm">[ No record on file ]</div><div class="rec-big sm">A clean slate.</div>
      <p class="rec-lede">The System has nothing logged for you in 2026. 2027 starts at zero for everyone. Make it count.</p></div>`);
  }else{
    const ev=R.every>=1.05?`That's one every ${R.every.toFixed(1)} days.`:'That\'s more than one a day.';
    S.push(`<div class="rec-top"><div class="sys-title sm">[ The grind ]</div>
      <div class="rec-stat"><div class="rec-n xl">${fmtN(R.training)}</div><div class="rec-l">sessions logged</div><div class="rec-s">${R.lifts} lifting, ${R.cardio} cardio. ${ev}</div></div>
      ${R.volume>0?`<div class="rec-stat"><div class="rec-n">${fmtBig(R.volume)} lb</div><div class="rec-l">moved, set by set</div></div>`:''}
      ${R.steps>0?`<div class="rec-stat"><div class="rec-n">${fmtBig(R.steps)}</div><div class="rec-l">steps, about ${fmtDist(R.distKm,0)}</div></div>`:''}
      ${R.busy>=0?`<p class="rec-lede">Busiest month: <b>${MONTHS[R.busy]}</b>, ${R.busyN} session${R.busyN!==1?'s':''}.</p>`:''}</div>`);
    const lifts=[['bench','Bench press'],['squat','Squat'],['deadlift','Deadlift'],['ohp','Overhead press']].filter(([k])=>R.best[k]>0);
    S.push(`<div class="rec-top"><div class="sys-title sm">[ Peak power ]</div>
      ${lifts.length?`<p class="rec-lede">Your heaviest finished sets of the year</p><div class="rec-lifts">${lifts.map(([k,n])=>`<div class="panel rec-lift"><span>${n}</span><span class="num">${fmtN(R.best[k])} <small class="mist">lb</small></span></div>`).join('')}</div>`
        :`<p class="rec-lede">No bench, squat, deadlift or overhead press logged this year. Your vows can change that.</p>`}
      <div class="rec-stat"><div class="rec-n gold">${R.streak} week${R.streak!==1?'s':''}</div><div class="rec-l">longest week streak</div></div>
      ${R.longest>=600?`<p class="rec-lede">Longest session: <b>${fmtMins(R.longest)}</b>.</p>`:''}</div>`);
    S.push(`<div class="rec-top"><div class="sys-title sm">[ Hunter's habits ]</div>
      ${R.fav?`<div class="rec-stat"><div class="rec-n sm">${esc(R.fav)}</div><div class="rec-l">your most-trained exercise, ${R.favN} sessions</div></div>`:''}
      ${R.first?`<p class="rec-lede">First session of the year: <b>${R.first.toLocaleDateString('en-US',{month:'long',day:'numeric'})}</b>.</p>`:''}
      ${R.questDays?`<p class="rec-lede">Days you cleared every Daily Quest: <b>${R.questDays}</b>.</p>`:''}
      <p class="rec-lede">Gates cleared: <b>${R.blue} Blue</b>${R.red?`, <b>${R.red} Red</b>`:''}. Badges: <b>${R.badges}</b>${R.titles?`. Titles: <b>${R.titles}</b>`:''}.</p>
      ${R.friends?`<p class="rec-lede">You trained alongside <b>${R.friends}</b> guildmate${R.friends!==1?'s':''}.</p>`:''}</div>`);
  }
  S.push(recordCardSlide(R));
  return S;
}
function recordCardSlide(R){
  const kv=(v,k)=>`<div><div class="num rec-kv">${v}</div><div class="mist sm">${k}</div></div>`;
  const top=Object.entries(R.best).sort((a,b)=>b[1]-a[1])[0];
  const tl={bench:'bench',squat:'squat',deadlift:'deadlift',ohp:'OHP'};
  const card=sysWin(`<div class="sys-title">[ Hunter record, 2026 ]</div>
    <div class="rec-id"><div class="pf-pic sm${frameClass(getCos().frame)}">${avatarHtml(userData.profilePic,`<span>${esc(String(userData.username||'h')[0].toUpperCase())}</span>`)}</div>
      <div><div class="rec-un${nameClass(getCos().name)}">${esc(userData.username||'hunter')}</div><div class="mist sm">${rankLabel(R.rank.name)}${myTitleId()?', '+esc(titleName(myTitleId())):''}</div></div></div>
    <div class="rec-grid">${kv(fmtN(R.training),'Sessions')}${kv(R.volume?fmtBig(R.volume):'—','Pounds moved')}${kv(R.steps?fmtBig(R.steps):'—','Steps')}
      ${kv(R.streak+' wk','Best streak')}${kv(top&&top[1]?fmtN(top[1])+' '+tl[top[0]]:'—','Top lift')}${kv(R.badges,'Badges')}</div>
    <div class="wline"></div><div class="mist sm" style="text-align:center">LexenFitness, Class of 2026</div>`,'rec-card');
  const canVow=nyVowsOpen()&&vowList().length<VOW_MAX;
  return `<div class="rec-top">${card}
    <button class="btn-p rec-btn" onclick="event.stopPropagation();shareRecord2026()">${icon('share',18)} Share your record</button>
    ${canVow?`<button class="btn-s rec-btn ghost" onclick="event.stopPropagation();closeRecord2026();openVowsPage()">Make your 2027 vows</button>`
      :`<button class="btn-s rec-btn ghost" onclick="event.stopPropagation();closeRecord2026()">Done</button>`}</div>`;
}
function openRecord2026(auto){
  const R=computeRecord();recState={i:0,slides:recordSlides(R),R};
  let el=$('nyRecord');
  if(!el){el=document.createElement('div');el.id='nyRecord';el.className='rec-story';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','Your 2026 record');
    el.addEventListener('click',e=>{if(e.target.closest('button'))return;const x=e.clientX/(window.innerWidth||1);recGo(x<0.3?-1:1)});document.body.appendChild(el)}
  paintRecord();requestAnimationFrame(()=>el.classList.add('open'));
  if(!userData.nyRecordSeen){userData.nyRecordSeen=true;saveUser({nyRecordSeen:true}).catch(()=>{})}
}
function paintRecord(){
  const el=$('nyRecord');if(!el)return;const n=recState.slides.length;
  el.innerHTML=`<div class="rec-prog">${recState.slides.map((_,k)=>`<i class="${k<=recState.i?'on':''}"></i>`).join('')}</div>
    <button class="ring rec-x" aria-label="Close" onclick="event.stopPropagation();closeRecord2026()">${icon('x',16)}</button>
    <div class="rec-slide" aria-live="polite">${recState.slides[recState.i]}</div>
    ${recState.i>0?`<button class="rec-nav l" aria-label="Previous" onclick="event.stopPropagation();recGo(-1)">${icon('left',18)}</button>`:''}
    ${recState.i<n-1?`<button class="rec-nav r" aria-label="Next" onclick="event.stopPropagation();recGo(1)">${icon('chev',18)}</button>`:''}`;
  el.dataset.slide=recState.i;
}
function recGo(d){const n=recState.slides.length;const i=recState.i+d;if(i<0)return;if(i>=n){return}recState.i=i;paintRecord()}
function closeRecord2026(){
  const el=$('nyRecord');if(!el)return;el.classList.remove('open');
  setTimeout(()=>{if(el&&!el.classList.contains('open'))el.remove()},350);
  // The badge for opening it lands once it's closed
  if(recState.R&&recState.R.training&&!(userData.achievements||[]).includes('ev_class_2026'))setTimeout(()=>unlockAch('ev_class_2026'),600);
}
function maybeAutoRecord(){
  if(!nyLive()||getTodayStr()>=NY.end||userData.nyRecordSeen||!hasRecord2026())return;
  try{if(localStorage.getItem('lexen_rec2026')==='1')return}catch(e){}
  nyWhenClear(()=>{if($('nyRecord'))return;try{localStorage.setItem('lexen_rec2026','1')}catch(e){}openRecord2026(true)});
}
// Run fn once nothing else is on screen (What's New, the tour, a recap, a sheet, a splash, an unlock card)
function nyWhenClear(fn){
  let tries=0;const go=()=>{
    const busy=document.querySelector('.modal-bg.open,.wn-overlay,.ach-celebration.show,.rankup-splash.active,.gate-cleared.show,#tourOverlay,#nyRecord');
    if(busy&&tries++<40){setTimeout(go,1500);return}
    fn();
  };setTimeout(go,1500);
}
// A 1080×1350 picture of the record card, shared through the phone's share sheet
async function shareRecord2026(){
  const R=recState.R||computeRecord();
  try{await Promise.all(["700 40px 'Chakra Petch'","600 40px 'Chakra Petch'","500 40px 'Barlow'","600 40px 'Barlow'"].map(f=>document.fonts.load(f)))}catch(e){}
  const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const g=x.createRadialGradient(W/2,380,40,W/2,380,900);g.addColorStop(0,'#2A2266');g.addColorStop(1,'#0B0A17');x.fillStyle=g;x.fillRect(0,0,W,H);
  // System window
  const m=70,top=150,bh=1000,cut=36;
  const path=()=>{x.beginPath();x.moveTo(m+cut,top);x.lineTo(W-m-cut,top);x.lineTo(W-m,top+cut);x.lineTo(W-m,top+bh-cut);x.lineTo(W-m-cut,top+bh);x.lineTo(m+cut,top+bh);x.lineTo(m,top+bh-cut);x.lineTo(m,top+cut);x.closePath()};
  const bg=x.createLinearGradient(0,top,0,top+bh);bg.addColorStop(0,'#1B1A45');bg.addColorStop(1,'#100F29');path();x.fillStyle=bg;x.fill();
  const eg=x.createLinearGradient(0,top,0,top+bh);eg.addColorStop(0,'rgba(108,200,255,.95)');eg.addColorStop(1,'rgba(155,123,255,.6)');x.lineWidth=3;x.strokeStyle=eg;x.shadowColor='rgba(124,140,255,.5)';x.shadowBlur=40;path();x.stroke();x.shadowBlur=0;
  x.textAlign='center';x.fillStyle='#6CC8FF';x.font="600 40px 'Chakra Petch'";x.fillText('[ HUNTER RECORD, 2026 ]',W/2,top+95);
  x.fillStyle='#ECEAF7';x.font="700 76px 'Chakra Petch'";x.fillText(String(userData.username||'hunter'),W/2,top+215);
  x.fillStyle='#A19DC0';x.font="500 38px 'Barlow'";x.fillText(rankLabel(R.rank.name)+(myTitleId()?', '+titleName(myTitleId()):''),W/2,top+275);
  x.fillStyle='rgba(140,150,255,.3)';x.fillRect(m+60,top+325,W-2*m-120,2);
  const top1=Object.entries(R.best).sort((a,b)=>b[1]-a[1])[0];const tl={bench:'bench',squat:'squat',deadlift:'deadlift',ohp:'OHP'};
  const cells=[[fmtN(R.training),'Sessions'],[R.volume?fmtBig(R.volume):'—','Pounds moved'],[R.steps?fmtBig(R.steps):'—','Steps'],
    [R.streak+' wk','Best streak'],[top1&&top1[1]?fmtN(top1[1])+' '+tl[top1[0]]:'—','Top lift'],[String(R.badges),'Badges']];
  cells.forEach(([v,k],i)=>{const cx=i%2?W*0.70:W*0.30,cy=top+430+Math.floor(i/2)*165;
    x.fillStyle='#ECEAF7';x.font="600 68px 'Chakra Petch'";x.fillText(v,cx,cy);x.fillStyle='#A19DC0';x.font="500 34px 'Barlow'";x.fillText(k,cx,cy+50)});
  x.fillStyle='rgba(140,150,255,.3)';x.fillRect(m+60,top+bh-120,W-2*m-120,2);
  x.fillStyle='#A19DC0';x.font="500 34px 'Barlow'";x.fillText('LexenFitness, Class of 2026',W/2,top+bh-60);
  x.fillStyle='#B7A4FF';x.font="600 36px 'Chakra Petch'";x.fillText('ARISE.',W/2,H-60);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){toast('Could not make the picture');return}
  const file=new File([blob],'lexenfitness-2026.png',{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'My 2026 on LexenFitness'});return}}catch(e){if(e&&e.name==='AbortError')return}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='lexenfitness-2026.png';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);toast('Saved your record picture');
}

// ═══════════════════ 2027 VOWS ═══════════════════
const VOW_TYPES=[
  {id:'lift',ic:'barbell',name:'Lift target',desc:'A weight on bench, squat, deadlift or overhead press'},
  {id:'weight',ic:'scale',name:'Bodyweight',desc:'Reach a target weight'},
  {id:'workouts',ic:'flame',name:'Sessions in 2027',desc:'Lifting and cardio sessions for the year'},
  {id:'steps',ic:'steps',name:'Steps or distance',desc:'A total for the year'},
  {id:'streak',ic:'cal',name:'Week streak',desc:'Weeks in a row with 3 or more sessions'},
  {id:'cal',ic:'target',name:'On-target days',desc:'Days within 10% of your calorie target'},
  {id:'custom',ic:'edit',name:'Your own vow',desc:'Anything. You check in once a month'}
];
const VOW_LIFTS={bench:'Bench',squat:'Squat',deadlift:'Deadlift',ohp:'Overhead press'};
function vowsDoc(){const v=userData.vows;return v&&typeof v==='object'&&v.year===NY.year?v:{year:NY.year,list:[],share:false,sealed:false}}
function vowList(){return (vowsDoc().list||[]).filter(v=>v&&VOW_TYPES.some(t=>t.id===v.type)).slice(0,VOW_MAX)}
function vowType(v){return VOW_TYPES.find(t=>t.id===v.type)||VOW_TYPES[6]}
function vowName(v){
  switch(v.type){
    case 'lift':return `${VOW_LIFTS[v.lift]||'Lift'} ${fmtN(v.target)} lb`;
    case 'weight':return `Reach ${fmtN(v.target)} lb`;
    case 'workouts':return `${fmtN(v.target)} sessions`;
    case 'steps':return v.unit==='dist'?`${fmtDist(v.target,0)} covered`:`${fmtN(v.target)} steps`;
    case 'streak':return `${v.target}-week streak`;
    case 'cal':return `${fmtN(v.target)} on-target days`;
    default:return String(v.text||'My vow');
  }
}
function vowEditable(v){return !nyVowsLocked()&&!(v.paid&&v.paid.length)}
// What the vow counts, from what's logged
function curWeight(){const w=(userData.weighIns||[]).slice().sort((a,b)=>new Date(b.date)-new Date(a.date))[0];return w?num(w.weight):num(parseFloat((userData.stats||{}).weight))}
function count2027Sessions(){return workoutLog.filter(e=>!e.isRest&&localYear(e.date)===NY.year).length}
function steps2027(){return stepDays().filter(d=>d.startsWith(NY.year+'-')).reduce((a,d)=>a+stepsOn(d),0)}
function dist2027(){return distDays().filter(d=>d.startsWith(NY.year+'-')).reduce((a,d)=>a+distKmOn(d),0)}
function streakRun2027(){
  // Longest run of weeks (from the week of Dec 28) with 3+ sessions; this week counts once it has 3
  const weeks={};getTrainingLogs().forEach(e=>{const k=gateWeekKey(new Date(e.date));if(k>='2026-12-28')weeks[k]=(weeks[k]||0)+1});
  let best=0,run=0,wk='2026-12-28';const now=gateWeekKey();
  while(wk<=now){if((weeks[wk]||0)>=3){run++;best=Math.max(best,run)}else if(wk!==now)run=0;wk=shiftWeek(wk,1)}
  return {best,run};
}
function calHitsNow(){const t=(typeof calcTDEE==='function')?calcTDEE():null;if(!t)return null;
  return Object.keys(userData.foodLog||{}).filter(k=>k.startsWith(NY.year+'-')).filter(k=>{const c=getDayTotals(getDayLog(k)).cal;return c>0&&Math.abs(c-t.target)<=t.target*0.1})}
function vowProgress(v){
  const live=nyVowsLive();
  let cur=0,pct=0,curTxt='',left='',pace=null;
  const perDay=(need,unit,fmt)=>{const d=daysLeftInYear();const pd=need/d;return pd*7<1.5?`${fmt(Math.ceil(need/Math.max(1,d/30)))} a month`:pd<1.5?`${fmt(Math.ceil(pd*7))} a week`:`${fmt(Math.ceil(pd))} a day`};
  const countPace=(c,t,fmt,unitWord)=>{
    if(!live)return {cls:'mist',txt:'Counts from Jan 1'};
    if(c>=t)return {cls:'ok',txt:'Vow kept'};
    const exp=t*yearFrac();
    if(c>=exp*0.95)return {cls:'ok',txt:'On pace'};
    return {cls:'warn',txt:`Behind: about ${perDay(t-c,unitWord,fmt)} from here`};
  };
  switch(v.type){
    case 'lift':{const b=bestLoggedLiftsFull()[v.lift];cur=b?b.w:0;const base=num(v.base);
      pct=v.target>base?(cur-base)/(v.target-base)*100:(cur>=v.target?100:0);
      curTxt=`Best: ${cur?fmtN(cur)+' lb':'none logged'}`;left=cur>=v.target?'':`${fmtN(v.target-cur)} lb to go`;
      pace=cur>=v.target?{cls:'ok',txt:'Vow kept'}:{cls:'mist',txt:live?`Started at ${fmtN(base)} lb`:'Counts from Jan 1'};break}
    case 'weight':{cur=curWeight();const base=num(v.base),down=v.target<base;
      pct=!cur?0:base===v.target?100:(down?(base-cur)/(base-v.target):(cur-base)/(v.target-base))*100;
      const gap=Math.abs(v.target-cur);curTxt=`Now: ${cur?fmtN(cur)+' lb':'no check-in yet'}`;
      const reached=down?cur<=v.target:cur>=v.target;left=reached?'':`${fmtN(Math.round(gap*10)/10)} lb to go`;
      pace=reached&&cur?{cls:'ok',txt:'Vow kept'}:{cls:'mist',txt:'From your weekly check-ins'};break}
    case 'workouts':{cur=live?count2027Sessions():0;pct=cur/v.target*100;curTxt=`${fmtN(cur)} logged`;pace=countPace(cur,v.target,fmtN,'');break}
    case 'steps':{if(v.unit==='dist'){cur=live?dist2027():0;curTxt=`${fmtDist(cur)} so far`;pace=countPace(cur,v.target,k=>fmtDist(k,0),'')}
      else{cur=live?steps2027():0;curTxt=`${fmtN(cur)} logged`;pace=countPace(cur,v.target,fmtN,'')}pct=cur/v.target*100;break}
    case 'streak':{const s=live?streakRun2027():{best:0,run:0};cur=s.best;pct=cur/v.target*100;curTxt=`Best run: ${cur} week${cur!==1?'s':''}`;
      pace=!live?{cls:'mist',txt:'Counts from Jan 1'}:cur>=v.target?{cls:'ok',txt:'Vow kept'}:{cls:s.run?'ok':'mist',txt:s.run?`Current run: ${s.run} week${s.run!==1?'s':''}`:'3 sessions this week starts a run'};break}
    case 'cal':{const hits=new Set(v.hits||[]);(live?calHitsNow()||[]:[]).forEach(k=>hits.add(k));cur=hits.size;pct=cur/v.target*100;curTxt=`${cur} day${cur!==1?'s':''} on target`;
      pace=(typeof calcTDEE==='function'&&!calcTDEE())?{cls:'warn',txt:'Set your calorie target in Nutrition'}:countPace(cur,v.target,fmtN,'');break}
    default:{const ck=v.checkins||{};const last=Object.keys(ck).sort().pop();cur=last?num(ck[last]):0;pct=cur;
      curTxt=last?`Checked in ${new Date(last+'-15T12:00:00').toLocaleDateString('en-US',{month:'short'})}`:'No check-in yet';
      pace=cur>=100?{cls:'ok',txt:'Vow kept'}:{cls:'mist',txt:live?(canCheckIn(v)?'Check in for this month':'Next check-in next month'):'Check-ins start in January'}}
  }
  pct=Math.max(0,Math.min(100,Math.round(isFinite(pct)?pct:0)));
  return {cur,pct,curTxt,left,pace,done:pct>=100};
}
function canCheckIn(v){if(!nyVowsLive())return false;const m=getTodayStr().slice(0,7);return !(v.checkins||{})[m]}
// Pay shards as vows cross 25/50/75/100%, and keep a % snapshot for friends' view
let vowTickBusy=false;
async function vowTick(){
  if(vowTickBusy||!U||!nyVowsOpen())return;const list=vowList();if(!list.length)return;
  vowTickBusy=true;
  try{
    let shards=0,dirty=false;const msgs=[];
    list.forEach(v=>{
      if(v.type==='cal'&&nyVowsLive()){const h=new Set(v.hits||[]);const before=h.size;(calHitsNow()||[]).forEach(k=>h.add(k));if(h.size!==before){v.hits=[...h].sort();dirty=true}}
      const p=vowProgress(v);
      if(v.pct!==p.pct){v.pct=p.pct;dirty=true}
      if(!nyVowsLive())return;
      v.paid=Array.isArray(v.paid)?v.paid:[];
      VOW_MILESTONES.forEach(([m,s])=>{if(p.pct>=m&&!v.paid.includes(m)){v.paid.push(m);shards+=s;dirty=true;msgs.push(m===100?`Vow kept: ${vowName(v)}`:`${m}% of ${vowName(v)}`)}});
    });
    if(!dirty)return;
    const doc={...vowsDoc(),list};const f={vows:doc};
    if(shards){f.shards=(userData.shards||0)+Math.min(600,shards)}
    await saveUser(f);
    if(shards){toast(`${msgs[msgs.length-1]}. +${Math.min(600,shards)} shards`);updateTopBar()}
  }catch(e){console.warn('[vowTick]',e)}
  finally{vowTickBusy=false}
}
async function saveVows(list,extra){const doc={...vowsDoc(),...(extra||{}),list};await saveUser({vows:doc});return doc}

// ─────────────── Vows page ───────────────
function openVowsPage(){
  switchPage('ranks');switchSubTab('ranks','vows');
  const b=document.querySelector('#page-ranks .pg-back .back-btn');if(b){b.lastChild.textContent='Profile';b.onclick=()=>switchPage('profile')}
  try{window.scrollTo(0,0)}catch(e){}
}
function vowCardHtml(v,i){
  const t=vowType(v),p=vowProgress(v);
  const marks=[25,50,75].map(m=>`<span class="m${p.pct>=m?' hit':''}" style="left:${m}%"></span>`).join('');
  const ed=vowEditable(v);
  const right=v.type==='custom'&&canCheckIn(v)?`<button class="btn-s sm" onclick="openVowCheckin(${i})">Check in</button>`
    :ed?`<button class="ring" aria-label="Change ${esc(vowName(v))}" onclick="openVowMenu(${i})">${icon('edit',15)}</button>`:'';
  return `<div class="panel vow">
    <div class="vow-top"><span class="vow-ic">${icon(t.ic,18)}</span><span class="vow-tx"><span class="vow-n">${esc(vowName(v))}</span><span class="mist sm">${esc(p.curTxt)}</span></span>
      <span class="num vow-pct">${p.pct}%</span>${right}</div>
    <div class="vow-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${p.pct}" aria-label="${esc(vowName(v))}"><div class="f" style="width:${p.pct}%"></div>${marks}</div>
    <div class="vow-pace"><span class="${p.pace.cls}">${esc(p.pace.txt)}</span><span class="mist">${esc(p.left||'')}</span></div></div>`;
}
function renderVowsPage(){
  const el=$('vowsContent');if(!el)return;
  const list=vowList(),D=vowsDoc(),locked=nyVowsLocked();
  let h=`<div class="pg-head"><h1 class="pg-title">Your 2027 vows</h1><span class="tag">${list.length} of ${VOW_MAX}</span></div>`;
  h+=`<p class="page-sub vow-intro">${locked?'Locked in for 2027. Shards come at 25, 50, 75 and 100%.'
    :nyVowsLive()?'Up to three. You can change them until Jan 7, then they lock for the year. Shards come at 25, 50, 75 and 100%.'
    :'Up to three. Most track themselves from what you log. Progress counts from Jan 1, and you can change them until Jan 7.'}</p>`;
  if(list.length)h+=`<div class="vow-list">${list.map(vowCardHtml).join('')}</div>`;
  if(list.length<VOW_MAX){
    h+=`<div class="sec-row"><span class="sec">${list.length?'Add another vow':'Pick your first vow'}</span></div>
      <div class="li-list">${VOW_TYPES.map(t=>`<button class="li" onclick="openVowForm('${t.id}')"><span class="ico sys">${icon(t.ic,18)}</span><span class="t">${t.name}<small>${t.desc}</small></span><span class="chev">${icon('chev',16)}</span></button>`).join('')}</div>`;
  }
  if(list.length){
    h+=`<div class="li-list vow-privacy"><label class="li"><span class="t">Show my vows to friends<small>${D.share?'Friends see your vows and progress on your profile card':'Off: only you see them in the app'}</small></span>
      <input type="checkbox" class="sw" ${D.share?'checked':''} onchange="setVowShare(this.checked)" aria-label="Show my vows to friends"></label></div>`;
    if(!D.sealed)h+=`<button class="btn-p vow-seal" onclick="sealVows()">${icon('gate',18)} Seal my vows</button>
      <div class="mist sm" style="text-align:center;margin-top:8px">${locked?'Sealing them is just for you. They are already locked.':'You can still change them until Jan 7 after sealing.'}</div>`;
    else h+=`<div class="mist sm vow-sealed">${icon('check',14)} Sealed ${D.sealedAt?new Date(D.sealedAt).toLocaleDateString('en-US',{month:'short',day:'numeric'}):''}</div>`;
  }
  if(nyLive()&&hasRecord2026())h+=`<button class="link vow-rec" onclick="openRecord2026()">${icon('cal',16)} Replay your 2026 record</button>`;
  el.innerHTML=h;
}
function inVowsPage(){const s=$('sp-vows');return currentPage==='ranks'&&s&&s.classList.contains('active')}
function refreshVowViews(){nyNavDot();if(inVowsPage())renderVowsPage();if(currentPage==='profile')renderProfile();if(currentPage==='missions')renderMissions()}

// ─────────────── New / change a vow ───────────────
let vowDraft=null;
function numIn(id){return parseFloat(String(($(id)||{}).value||'').replace(/[^\d.]/g,''))||0}
function openVowForm(type,idx){
  const list=vowList();
  if(idx==null&&list.length>=VOW_MAX){toast('You already have three vows');return}
  const ex=idx!=null?list[idx]:null;const t=VOW_TYPES.find(x=>x.id===type);if(!t)return;
  vowDraft={type,idx,lift:ex&&ex.lift||'bench',unit:ex&&ex.unit||'steps'};
  const fmtIn=`oninput="this.value=this.value.replace(/[^\\d]/g,'').slice(0,7);vowHint()"`;
  let body='';
  const field=(id,val,unit,mode)=>`<div class="st-field"><input id="${id}" type="text" inputmode="${mode||'numeric'}" autocomplete="off" value="${val!=null&&val!==''?val:''}" ${fmtIn}><span class="mist">${unit}</span></div>`;
  switch(type){
    case 'lift':body=`<div class="au-label">Lift</div><div class="sub-tabs vow-seg">${Object.entries(VOW_LIFTS).map(([k,n])=>`<button class="stab${vowDraft.lift===k?' active':''}" data-k="${k}" onclick="vowPick('lift','${k}',this)">${k==='ohp'?'OHP':n}</button>`).join('')}</div>
      <label class="au-label" for="vowTarget">Target</label>${field('vowTarget',ex?ex.target:'','lb')}`;break;
    case 'weight':body=`<label class="au-label" for="vowBase">Your weight now</label>${field('vowBase',ex?ex.base:(curWeight()||''),'lb','decimal')}
      <label class="au-label" for="vowTarget">Target weight</label>${field('vowTarget',ex?ex.target:'','lb','decimal')}`;break;
    case 'workouts':body=`<label class="au-label" for="vowTarget">Sessions in 2027</label>${field('vowTarget',ex?ex.target:'','sessions')}`;break;
    case 'steps':body=`<div class="sub-tabs vow-seg two"><button class="stab${vowDraft.unit==='steps'?' active':''}" data-k="steps" onclick="vowPick('unit','steps',this)">Steps</button><button class="stab${vowDraft.unit==='dist'?' active':''}" data-k="dist" onclick="vowPick('unit','dist',this)">Distance</button></div>
      <label class="au-label" for="vowTarget" id="vowTargetLbl">Total for 2027</label>${field('vowTarget',ex?(ex.unit==='dist'?Math.round(toUnit(ex.target)):ex.target):'','<span id="vowUnitLbl">'+(vowDraft.unit==='dist'?distUnit():'steps')+'</span>')}`;break;
    case 'streak':body=`<label class="au-label" for="vowTarget">Weeks in a row</label>${field('vowTarget',ex?ex.target:'','weeks')}`;break;
    case 'cal':body=`<label class="au-label" for="vowTarget">Days on target in 2027</label>${field('vowTarget',ex?ex.target:'','days')}`;break;
    default:body=`<label class="au-label" for="vowText">Your vow</label><div class="st-field"><input id="vowText" type="text" maxlength="48" autocomplete="off" placeholder="Run a 5K" value="${ex?esc(ex.text||''):''}" oninput="vowHint()"></div>`;
  }
  openSheet(`<h2>${ex?'Change vow':t.name}</h2><div class="mist sm" style="margin:-4px 0 12px">${esc(t.desc)}</div>${body}
    <div class="mist sm vow-hint" id="vowHint" aria-live="polite"></div>
    <div class="m-actions"><button class="m-cancel" onclick="closeSheet()">Cancel</button><button class="m-save-btn" onclick="submitVow()">${ex?'Save':'Add vow'}</button></div>`);
  if(type==='weight'){['vowBase','vowTarget'].forEach(id=>{const i=$(id);if(i)i.setAttribute('oninput',"this.value=this.value.replace(',','.').replace(/[^\\d.]/g,'').replace(/(\\..*)\\./g,'$1').slice(0,5);vowHint()")})}
  vowHint();
  setTimeout(()=>{const i=$('vowTarget')||$('vowText');if(i)i.focus()},250);
}
function vowPick(k,v,btn){vowDraft[k]=v;btn.parentNode.querySelectorAll('.stab').forEach(b=>b.classList.toggle('active',b===btn));
  if(k==='unit'){const l=$('vowUnitLbl');if(l)l.textContent=v==='dist'?distUnit():'steps';const i=$('vowTarget');if(i)i.value=''}vowHint()}
function rec2026Count(fn){return workoutLog.filter(e=>!e.isRest&&localYear(e.date)===NY.recYear).filter(fn||(()=>true)).length}
function vowHint(){
  const h=$('vowHint');if(!h||!vowDraft)return;const t=numIn('vowTarget');let s='';
  switch(vowDraft.type){
    case 'lift':{const b=(bestLoggedLiftsFull()[vowDraft.lift]||{}).w||0;
      s=b?`Your best is ${fmtN(b)} lb.`:`No ${VOW_LIFTS[vowDraft.lift].toLowerCase()} logged yet. Your first logged set becomes the start.`;
      if(t&&b&&t>b){const pm=(t-b)/12;s+=` ${fmtN(t)} means about ${pm<1?(Math.round(pm*10)/10):Math.round(pm)} lb a month. ${pm<=5?'Doable.':pm<=10?'A real push.':'Very ambitious.'}`}
      else if(t&&b&&t<=b)s+=' Pick a number above your best.';break}
    case 'weight':{const b=numIn('vowBase');if(b&&t&&b!==t){const d=Math.abs(b-t),pw=d/52;s=`${d.toFixed(d%1?1:0)} lb to ${t<b?'lose':'gain'}, about ${pw<0.5?(Math.round(pw*4*10)/10)+' lb a month':(Math.round(pw*10)/10)+' lb a week'}.${pw>1.5?' That is fast. Consider a slower target.':''} Progress comes from your weekly check-ins.`}
      else s='Progress comes from your weekly check-ins on Profile.';break}
    case 'workouts':{const n=rec2026Count();s=n?`In 2026 you logged ${n} session${n!==1?'s':''}.`:'';if(t)s+=` ${fmtN(t)} is about ${(t/52).toFixed(1)} a week.`;break}
    case 'steps':{if(vowDraft.unit==='dist'){const km=distDays().filter(d=>d.startsWith(NY.recYear+'-')).reduce((a,d)=>a+distKmOn(d),0);s=km?`In 2026 you covered ${fmtDist(km,0)}.`:'';if(t)s+=` That's about ${(t/365).toFixed(1)} ${distUnit()} a day.`}
      else{const n=stepDays().filter(d=>d.startsWith(NY.recYear+'-')).reduce((a,d)=>a+stepsOn(d),0);s=n?`In 2026 you logged ${fmtN(n)} steps.`:'';if(t)s+=` That's about ${fmtN(Math.round(t/365))} a day.`}break}
    case 'streak':{const b=bestWeekStreak();s=`Your best ever is ${b} week${b!==1?'s':''}.`;if(t>52)s+=' A year has 52 weeks.';break}
    case 'cal':{s=(typeof calcTDEE==='function'&&calcTDEE())?'A day counts when your logged food lands within 10% of your calorie target.':'Set your calorie target in Nutrition first, or this vow can\'t count.';if(t>365)s+=' A year has 365 days.';break}
    default:s='You check in once a month: 0, 25, 50, 75% or done.';
  }
  h.textContent=s;
}
async function submitVow(){
  if(!vowDraft)return;const d=vowDraft,list=vowList().map(v=>({...v}));const ex=d.idx!=null?list[d.idx]:null;
  if(ex&&!vowEditable(ex)){toast('This vow is locked');return}
  if(!ex&&list.length>=VOW_MAX){toast('You already have three vows');return}
  const t=numIn('vowTarget');let v={id:ex?ex.id:('v'+Date.now().toString(36)),type:d.type,at:ex?ex.at:new Date().toISOString(),paid:ex&&ex.paid||[]};
  switch(d.type){
    case 'lift':{const b=(bestLoggedLiftsFull()[d.lift]||{}).w||0;if(!t||t>1500){toast('Enter a target in lb');return}if(t<=b){toast(`Pick a target above your best (${fmtN(b)} lb)`);return}Object.assign(v,{lift:d.lift,target:Math.round(t),base:b});break}
    case 'weight':{const b=numIn('vowBase');if(!b||b<50||b>700||!t||t<50||t>700){toast('Enter both weights in lb');return}if(Math.abs(b-t)<1){toast('Pick a target at least 1 lb away');return}Object.assign(v,{target:Math.round(t*10)/10,base:Math.round(b*10)/10});break}
    case 'workouts':if(!t||t<10||t>730){toast('Pick 10 to 730 sessions');return}v.target=Math.round(t);break;
    case 'steps':if(d.unit==='dist'){const km=distUnit()==='km'?t:t*KM_PER_MI;if(!t||km<10||km>20000){toast('Pick a distance for the year');return}Object.assign(v,{unit:'dist',target:Math.round(km*10)/10})}
      else{if(!t||t<50000||t>20000000){toast('Pick 50,000 to 20,000,000 steps');return}Object.assign(v,{unit:'steps',target:Math.round(t)})}break;
    case 'streak':if(!t||t<2||t>52){toast('Pick 2 to 52 weeks');return}v.target=Math.round(t);break;
    case 'cal':if(!t||t<7||t>365){toast('Pick 7 to 365 days');return}v.target=Math.round(t);v.hits=ex&&ex.hits||[];break;
    default:{const tx=String(($('vowText')||{}).value||'').trim().slice(0,48);if(tx.length<3){toast('Write your vow');return}v.text=tx;v.checkins=ex&&ex.checkins||{};v.target=100}
  }
  if(nyVowsLocked()&&!ex&&!confirm(`Add "${vowName(v)}"?\n\nVows lock on Jan 7, so this one can't be changed or removed once added.`))return;
  if(ex)list[d.idx]=v;else list.push(v);
  try{await saveVows(list)}catch(e){toast('Could not save. Check your connection.');return}
  closeSheet();vowDraft=null;toast(ex?'Vow updated':'Vow added');refreshVowViews();vowTick();
}
function openVowMenu(i){
  const v=vowList()[i];if(!v)return;
  if(!vowEditable(v)){toast('This vow is locked');return}
  openSheet(`<h2>${esc(vowName(v))}</h2><div class="mist sm" style="margin:-4px 0 12px">You can change or remove vows until Jan 7.</div>
    <div class="li-list"><button class="li" onclick="closeSheet();openVowForm('${v.type}',${i})"><span class="ico">${icon('edit',18)}</span><span class="t">Change this vow</span><span class="chev">${icon('chev',16)}</span></button>
    <button class="li" onclick="removeVow(${i})"><span class="ico vow-del">${icon('trash',18)}</span><span class="t vow-del">Remove</span></button></div>
    <div class="m-actions"><button class="m-cancel" onclick="closeSheet()">Close</button></div>`);
}
async function removeVow(i){
  const list=vowList().map(v=>({...v}));const v=list[i];if(!v||!vowEditable(v))return;
  if(!confirm(`Remove "${vowName(v)}"?`))return;
  list.splice(i,1);await saveVows(list);closeSheet();toast('Vow removed');refreshVowViews();
}
async function setVowShare(on){try{await saveVows(vowList(),{share:!!on})}catch(e){toast('Could not save')}renderVowsPage()}
async function sealVows(){
  const list=vowList();if(!list.length)return;
  await saveVows(list,{sealed:true,sealedAt:new Date().toISOString()});
  showVowsSealed(list);
  if(!(userData.achievements||[]).includes('ev_first_vow'))setTimeout(()=>unlockAch('ev_first_vow'),1200);
  refreshVowViews();
}
function showVowsSealed(list){
  openSheet(`<div class="vow-sealwin">${sysWin(`<div class="sys-title">[ Vows sealed ]</div>
    <p class="mist" style="text-align:center;margin:10px 0 14px">The System has recorded your vows for 2027.</p>
    <div class="vow-mini">${list.map(v=>`<div class="li"><span class="ico sys">${icon(vowType(v).ic,16)}</span><span class="t">${esc(vowName(v))}</span></div>`).join('')}</div>`)}</div>
    <div class="m-actions"><button class="m-save-btn" onclick="closeSheet()">Done</button></div>`);
}
// ─────────────── Monthly check-in ───────────────
function openVowCheckin(i){
  const v=vowList()[i];if(!v||v.type!=='custom')return;if(!canCheckIn(v)){toast('Already checked in this month');return}
  const last=Object.values(v.checkins||{}).map(num).sort((a,b)=>b-a)[0]||0;
  openSheet(`<h2>${esc(vowName(v))}</h2><div class="mist sm" style="margin:-4px 0 12px">How far along are you? Once a month.</div>
    <div class="sub-tabs vow-seg five">${[0,25,50,75,100].map(p=>`<button class="stab${p===last?' active':''}" ${p<last?'disabled':''} onclick="saveVowCheckin(${i},${p})">${p===100?'Done':p+'%'}</button>`).join('')}</div>
    <div class="m-actions"><button class="m-cancel" onclick="closeSheet()">Cancel</button></div>`);
}
async function saveVowCheckin(i,p){
  const list=vowList().map(v=>({...v}));const v=list[i];if(!v)return;
  v.checkins={...(v.checkins||{}),[getTodayStr().slice(0,7)]:p};
  await saveVows(list);closeSheet();toast('Checked in');refreshVowViews();vowTick();
}
// The monthly System window: first open of each month, Feb to Dec
function maybeVowCheck(){
  const today=getTodayStr();if(today<'2027-02-01'||today>='2028-01-01')return;
  const list=vowList();if(!list.length)return;const D=vowsDoc(),m=today.slice(0,7);
  if(D.checkedMonth===m)return;
  nyWhenClear(()=>{saveVows(vowList(),{checkedMonth:m}).catch(()=>{});showVowCheck()});
}
function showVowCheck(){
  const list=vowList();if(!list.length)return;
  const mName=new Date().toLocaleDateString('en-US',{month:'long'});const frac=Math.round(yearFrac()*100);
  const rows=list.map((v,i)=>{const p=vowProgress(v);const status=v.type==='custom'&&canCheckIn(v)?`<button class="btn-s sm" onclick="closeSheet();openVowCheckin(${i})">Check in</button>`:`<span class="${p.done||p.pace.cls==='ok'?'ok':p.pace.cls==='warn'?'warn':'mist'}">${esc(p.done?'Vow kept':p.pace.cls==='ok'?'On pace':p.pace.cls==='warn'?'Behind':(p.left||p.pace.txt))}</span>`;
    return `<div class="vc-row"><span class="t">${esc(vowName(v))}<small class="mist">${p.pct}%</small></span>${status}</div>`}).join('');
  openSheet(`<div class="vow-sealwin">${sysWin(`<div class="sys-title">[ Vow check, ${esc(mName)} ]</div>
    <p class="mist" style="text-align:center;margin:8px 0 12px">${frac}% of 2027 is gone. Here's where your vows stand.</p>${rows}`)}</div>
    <div class="m-actions"><button class="m-cancel" onclick="closeSheet()">Close</button><button class="m-save-btn" onclick="closeSheet();openVowsPage()">See vows</button></div>`);
}

// ─────────────── Home, Profile and friends ───────────────
// ─────────────── "In your face" vow reminder (v1.33.1) ───────────────
// Until vows are sealed (Dec 17 – Jan 7): a System window above the Daily Quest with a live
// countdown, a gold dot on the Profile tab, and a once-a-day System notice on open.
function nyNeedsVows(){if(!nyHomeWindow())return false;const list=vowList();return !list.length||!vowsDoc().sealed}
function nyCdTarget(){return nyVowsLive()?new Date(2027,0,8):new Date(2027,0,1)} // lock ends at the end of Jan 7
function nyCdParts(){const ms=Math.max(0,nyCdTarget()-Date.now());const m=Math.floor(ms/60000);return {d:Math.floor(m/1440),h:Math.floor(m/60)%24,m:m%60}}
function nyCdHtml(){const p=nyCdParts(),z=n=>String(n).padStart(2,'0');
  const cell=(v,k,c)=>`<div class="ny-cd-c"><div class="num ny-cd-n" data-cd="${c}">${z(v)}</div><div class="mist">${k}</div></div>`;
  return `<div class="ny-cd" role="timer" aria-label="${p.d} days ${p.h} hours ${p.m} minutes">${cell(p.d,'days','d')}<span class="ny-cd-s" aria-hidden="true">:</span>${cell(p.h,'hours','h')}<span class="ny-cd-s" aria-hidden="true">:</span>${cell(p.m,'min','m')}</div>`}
let nyCdTimer=null;
function nyCdTick(){const p=nyCdParts(),z=n=>String(n).padStart(2,'0');let any=false;
  document.querySelectorAll('[data-cd]').forEach(el=>{any=true;el.textContent=z(p[el.dataset.cd])});
  document.querySelectorAll('.ny-cd').forEach(el=>el.setAttribute('aria-label',`${p.d} days ${p.h} hours ${p.m} minutes`));
  if(!any){clearInterval(nyCdTimer);nyCdTimer=null}}
function nyCdStart(){if(!nyCdTimer)nyCdTimer=setInterval(nyCdTick,20000)}
function nyVowLine(){const n=vowList().length;return n?`${n} of ${VOW_MAX} set`:'0 of 3 set'}
function nyHomeCardHtml(){
  nyNavDot();
  if(!nyNeedsVows())return'';
  const list=vowList(),live=nyVowsLive();
  setTimeout(nyCdStart,0);
  return sysWin(`<div class="sys-title ny-gold">[ ${live?'Vows lock in':'2027 in'} ]</div>${nyCdHtml()}
    <div class="ny-hero-row"><span>Your 2027 vows</span><span class="num ny-gold">${list.length?nyVowLine()+', not sealed':nyVowLine()}</span></div>
    <button class="btn-p ny-hero-btn" onclick="openVowsPage()">${list.length?'Finish my vows':'Make my vows'}</button>`,'ny-hero');
}
function nyNavDot(){const n=document.querySelector('.nav-item[data-page="profile"]');if(n)n.classList.toggle('ny-dot',nyNeedsVows())}
function maybeVowNotice(){
  if(!nyNeedsVows())return;
  const today=getTodayStr();
  try{if(localStorage.getItem('lexen_vowNotice')===today)return}catch(e){}
  // On the record's first day it gets the spotlight; its last screen offers vows anyway
  if(nyLive()&&!userData.nyRecordSeen&&hasRecord2026()&&getTodayStr()<NY.end)return;
  nyWhenClear(()=>{if(!nyNeedsVows())return;try{localStorage.setItem('lexen_vowNotice',today)}catch(e){}showVowNotice()});
}
function showVowNotice(){
  const list=vowList(),live=nyVowsLive();
  const daysLeft=Math.max(0,Math.round((new Date(2027,0,7)-new Date(new Date().getFullYear(),new Date().getMonth(),new Date().getDate()))/86400000));
  const body=live
    ?`<div class="sys-title ny-red">[ Warning ]</div>
      <div class="ny-n-h">${daysLeft===0?'Vows lock tonight.':`Vows lock in ${daysLeft} day${daysLeft!==1?'s':''}.`}</div>
      <p class="mist ny-n-p">After Jan 7 they're locked in for the year. ${list.length?'Finish them while you can still change them.':'Make them while you can still change them.'}</p>
      <div class="ny-n-prog"><div class="ny-n-pl"><span>Your vows</span><span class="num">${list.length} of ${VOW_MAX}${list.length?', not sealed':''}</span></div>
        <div class="vow-bar"><div class="f" style="width:${Math.round(list.length/VOW_MAX*100)}%"></div></div></div>`
    :`<div class="sys-title ny-gold">[ System notice ]</div>
      <div class="ny-n-h">2027 is coming.</div>${nyCdHtml()}<div class="wline"></div>
      <div class="ny-n-lead">${list.length?`You've set ${list.length} of ${VOW_MAX}. Seal them to lock in your start.`:'You haven\'t made your vows yet.'}</div>
      <p class="mist ny-n-p">Name up to three goals for 2027. The System tracks them from Jan 1 and pays shards as you go.</p>`;
  openSheet(`<div class="ny-notice ${live?'warn':''}">${sysWin(body+`
    <button class="btn-p ny-n-btn" onclick="closeSheet();openVowsPage()">${list.length?'Finish my vows':'Make my vows'}</button>
    <button class="btn-s ny-n-btn ghost" onclick="closeSheet()">Remind me tomorrow</button>`)}</div>`);
  nyCdStart();
}
function nyProfileRows(row){
  let h='';const list=vowList();
  if(nyVowsOpen()||list.length){
    const kept=list.filter(v=>vowProgress(v).done).length;
    const r=!list.length?(nyVowsLocked()?'Add one':'Make yours'):kept?`${kept} of ${list.length} kept`:`${list.length} set`;
    h+=row('vow','2027 vows',r,'openVowsPage()',!list.length?'gold':'');
  }
  if(nyLive()&&hasRecord2026())h+=row('cal','Your 2026 record','Replay','openRecord2026()');
  return h;
}
function friendVowsHtml(u){
  const D=u&&u.vows;if(!D||D.year!==NY.year||!D.share||!Array.isArray(D.list)||!D.list.length)return'';
  const rows=D.list.slice(0,VOW_MAX).filter(v=>v&&VOW_TYPES.some(t=>t.id===v.type)).map(v=>{
    const p=Math.max(0,Math.min(100,Math.round(num(v.pct))));
    return `<div class="pc-vow"><span>${esc(vowName(v))}</span><span class="num">${p>=100?'Kept':p+'%'}</span></div>`}).join('');
  return rows?`<div class="pc-vows"><div class="sec-row" style="margin:0 0 6px"><span class="sec">2027 vows</span></div>${rows}</div>`:'';
}

// ─────────────── startup + dev ───────────────
function nyInit(){
  if(!U)return;
  try{maybeAutoRecord()}catch(e){console.warn(e)}
  try{maybeVowCheck()}catch(e){console.warn(e)}
  try{maybeVowNotice()}catch(e){console.warn(e)}
  try{nyNavDot()}catch(e){}
  setTimeout(()=>vowTick(),3000);
}
function devToggleNyPreview(){try{localStorage.setItem('lexen_nyPreview',nyPreview()?'0':'1')}catch(e){}toast('New Year preview '+(nyPreview()?'on':'off'));renderProfile()}
async function devResetVows(){if(!confirm('Clear YOUR vows and the record-seen flag?'))return;await saveUser({vows:{year:NY.year,list:[],share:false,sealed:false},nyRecordSeen:false});try{localStorage.removeItem('lexen_rec2026')}catch(e){}toast('DEV: vows cleared');renderProfile()}
function devNyRow(){
  return `<div class="dev-row" style="margin-top:.3rem;border-top:1px dashed var(--border);padding-top:.4rem">
    <button class="dev-btn" style="color:var(--gold)" onclick="devToggleNyPreview()">NY preview: ${nyPreview()?'ON':'off'}</button>
    <button class="dev-btn" style="color:var(--sys)" onclick="openRecord2026()">2026 record</button>
    <button class="dev-btn" onclick="showVowCheck()">Vow check</button>
    <button class="dev-btn" style="color:var(--red)" onclick="devResetVows()">Reset vows</button></div>`;
}
