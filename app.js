'use strict';
const $=s=>document.querySelector(s),app=$('#app'),modal=$('#modal');
const paths={list:'<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3" cy="6" r=".7"/><circle cx="3" cy="12" r=".7"/><circle cx="3" cy="18" r=".7"/>',search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',back:'<path d="m15 4-8 8 8 8"/>',chevron:'<path d="m9 5 7 7-7 7"/>',close:'<path d="m6 6 12 12M18 6 6 18"/>',heart:'<path d="M20.8 4.9a5.5 5.5 0 0 0-7.8 0L12 6l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.3a5.5 5.5 0 0 0 0-7.8Z"/>',history:'<path d="M3.3 9a9 9 0 1 1-.1 6M3 3v6h6m3-3v6l4 2"/>',share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.5 10.5 7-4m-7 7 7 4"/>',music:'<path d="M10 17V3h8v5h-6v9"/><ellipse cx="7" cy="18" rx="4" ry="3"/>',home:'<path d="m3 10 2 10q.2 2 2 2h10q2 0 2-2l2-10q.2-2-2-3l-5-4q-2-1-4 0L5 7q-2 1-2 3Z"/><path d="M9 18h6" stroke="#030815"/>',bars:'<path d="M3 21h18M5 18V9h3v9m3 0V3h3v15m3 0v-5h3v5"/>',user:'<circle cx="12" cy="12" r="9"/><path d="M8 8v2m8-2v2" stroke="#030815"/>',play:'<path d="m8 4 13 8L8 20Z"/>',pause:'<path d="M8 5v14M16 5v14" stroke-width="5"/>',prev:'<path d="M6 4v16m14-16L7 12l13 8Z"/>',next:'<path d="M18 4v16M4 4l13 8L4 20Z"/>',sliders:'<path d="M3 6h11m4 0h3M3 12h4m4 0h10M3 18h13m4 0h1M14 3v6M7 9v6m9 0v6"/>',moon:'<path d="M11 3a9.5 9.5 0 1 0 10 13A8 8 0 0 1 11 3Z"/><path d="M17 3h5l-5 5h5"/>',copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',check:'<path d="m5 12 4 4L19 6"/>'};
paths.scene='<path d="m2 11 9-9 10 10M5 10v10h6m2-5h9l-3-3m2 6h-9l3 3"/>';
paths.refresh='<path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5M4 16a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/>';
paths.timer='<path d="M7 3h10M7 21h10M8 3v2.7c0 2.4 4 4.2 4 6.3s-4 3.9-4 6.3V21M16 3v2.7c0 2.4-4 4.2-4 6.3s4 3.9 4 6.3V21"/>';
paths.lock='<rect x="4.5" y="10" width="15" height="10.5" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10"/><circle cx="12" cy="15" r="1.2"/>';
function icon(name,fill=false){return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]||paths.music}</svg>`}
const types=['白噪音','助眠冥想','舒眠音乐','睡前故事','钵音疗愈','深睡眠脑波'];
const effects=['快速入睡','提升深睡','舒缓心绪','遮蔽杂音','放松身体','陪伴入眠','专注'];
const dimensions={1:[1125,2436],2:[724,2172],3:[1125,2436],4:[1125,2436],5:[1125,2436],6:[1125,4041],7:[1125,3690],8:[1125,4308],9:[1125,4806],10:[1125,6327],11:[1125,5679],12:[1125,5580],13:[1125,6975]};
function art(ref,box){let [w,h]=dimensions[ref];return `<svg class="art" viewBox="${box.join(' ')}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="assets/ref${ref}.jpg" width="${w}" height="${h}"/></svg>`}
const arts={sea:[10,[62,2608,440,440]],wave:[10,[561,2608,440,440]],forest:[4,[400,1804,279,280]],bamboo:[4,[0,100,1125,650]],brain:[2,[132,1450,150,150]],deep:[2,[370,1450,150,150]],fire:[6,[61,702,447,445]],stream:[6,[560,702,447,445]],med1:[13,[63,1187,355,460]],med2:[13,[468,1187,355,460]],med3:[13,[63,2030,446,450]],music1:[11,[78,1500,335,335]],music2:[11,[490,1500,330,330]],music3:[11,[898,1452,217,217]],story1:[7,[63,1337,355,460]],story2:[7,[469,1337,355,460]],story3:[7,[63,2174,446,450]],bowl1:[8,[60,1182,355,465]],bowl2:[8,[465,1182,355,465]],bowl3:[8,[60,2015,446,450]],grass:[5,[83,825,450,300]]};
Object.assign(arts,{record1:[11,[62,710,355,355]],record2:[11,[468,710,355,355]],record3:[11,[874,710,251,355]],newsea:[10,[348,578,432,576]],newsand:[10,[0,646,270,451]],newwave:[10,[855,646,270,451]]});
const artwork=k=>art(...(arts[k]||arts.sea));
const groups={白噪音:['精选混音','自定义混音','白噪音类型'],助眠冥想:['助眠冥想','呼吸觉察','身体扫描','可视化','新手入门'],舒眠音乐:['♫ 精选音乐','雨声音乐','轻柔钢琴','氛围音乐','竖琴','摇篮曲','轻柔器乐'],睡前故事:['⭐ 精选故事','宝宝哄睡','哄睡放松','晚安电台'],钵音疗愈:['静心·钵铃','自然·声景','深睡·长音','能量·氛围'],深睡眠脑波:['深睡Delta波','专注Beta波','减压Alpha波','疗愈Theta波','疗愈频率']};
const names=[['雨夜壁炉','森林溪流','海边晚风','窗外细雨','山间鸟鸣','风吹树叶'],['好呼吸，始于睡眠','暮色中的放松','身体慢慢沉下来','温柔地安顿自己','把思绪交给夜晚','睡前十分钟'],['月光奏鸣曲','雨声与钢琴','月下花开','静夜轻音乐','微风中的竖琴','夜色摇篮曲'],['星星小卖部','绿野仙踪','小红帽','小王子','森林里的晚安','海边来信'],['烛光颂钵','静心·钵铃','大地的回响','山谷长音','深夜共鸣','温柔的频率'],['深睡眠脑波','432HZ–深度睡眠','Delta深睡之旅','Alpha舒缓心绪','Theta宁静时刻','Beta专注时光']];
const keys=[['fire','stream','sea','grass','forest','bamboo'],['med1','med2','med3','forest','grass','bamboo'],['music1','music2','music3','sea','wave','forest'],['story1','story2','story3','story2','story1','story3'],['bowl1','bowl2','bowl3','bowl1','bowl2','bowl3'],['brain','deep','wave','sea','forest','grass']];
const tracks=[];types.forEach((type,i)=>names[i].forEach((title,j)=>tracks.push({id:`t${i}-${j}`,title,type,art:keys[i][j],duration:(i===3&&j<3?12:9+j*3)*60,effect:effects[(i+j)%7],paid:j%3===0?'SVIP':'',series:false})));
tracks.push({id:'course',title:'21天睡眠改善计划',type:'助眠冥想',art:'med1',duration:540,effect:'快速入睡',paid:'SVIP',series:true},{id:'course2',title:'修复深睡眠',type:'深睡眠脑波',art:'deep',duration:720,effect:'提升深睡',paid:'',series:true});
const lessons=['好呼吸，始于睡眠','睡前放松练习','感受身体的重量','卸下一天的疲惫','安顿睡前思绪','温柔的身体扫描','安心入眠'];
const get=id=>tracks.find(t=>t.id===id)||tracks[0],read=(k,d)=>{try{return JSON.parse(localStorage.getItem('panda-v1031-'+k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem('panda-v1031-'+k,JSON.stringify(v))}catch{}};
const S={page:'audio',tab:'推荐',stack:[],track:'t0-0',playerTrack:'t0-0',episode:0,playing:false,position:0,mode:'单曲一次',timer:0,timerEnd:0,favs:read('favorites',[]),history:read('history',[]),searchHistory:read('search',[]),query:'',searched:false,modal:'',effect:effects[0],noise:'课堂',filterType:'',filterSleep:'',recommended:null,resultType:'',resultSleep:'',nearTab:'recent',storyBatch:0,miniNoise:false,recommendIndex:0,recommendStep:'sleep',loading:false,expanded:false,fromMonitor:false,refresh:0,moreTitle:'精选音频',moreIds:[],monitorStart:0,alarmKind:'闹钟',alarmTime:'08:00',monitorIds:[]};
if(!S.history.length){S.history=['t0-0','t1-1','t2-2','t3-0','t4-1','t5-2'];save('history',S.history)}
if(!S.favs.length){S.favs=['t2-1','t0-3','t5-2'];save('favorites',S.favs)}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const B=(action,label,cls='',extra='')=>`<button type="button" class="${cls}" data-a="${action}" ${extra}>${cls==='circle'&&['back','search','history','share','close'].includes(action)?icon({back:'back',search:'search',history:'history',share:'share',close:'close'}[action]):cls==='circle'&&action==='favorite'?icon('heart',label==='♥'):label}</button>`;
function toast(t){$('#toast').textContent=t;$('#toast').classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>$('#toast').classList.remove('show'),2400)}
function snapshot(){return {page:S.page,tab:S.tab,track:S.track,query:S.query,searched:S.searched,effect:S.effect,noise:S.noise,moreTitle:S.moreTitle,moreIds:S.moreIds,fromMonitor:S.fromMonitor,modal:S.modal,scroll:app.scrollTop,rails:[...app.querySelectorAll('.rail,.tabs,.chips')].map(x=>x.scrollLeft),sheetScroll:$('.sheet.full')?.scrollTop||0}}
const motionEnabled=()=>!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// 预设白屏时长：白纸铺满全屏后，模拟 WebView 加载 H5 的耗时
const H5_LOAD_MS=1500;
function clonePageLeaving(strip='.bottom,.float'){
  const leaving=app.cloneNode(true);
  leaving.removeAttribute('id');
  leaving.className='page-leaving';
  leaving.setAttribute('aria-hidden','true');
  leaving.inert=true;
  leaving.querySelectorAll('[id]').forEach(el=>el.removeAttribute('id'));
  if(strip)leaving.querySelectorAll(strip).forEach(el=>el.remove());
  $('#phone').insertBefore(leaving,modal);
  leaving.scrollTop=app.scrollTop;
  const sourceRails=app.querySelectorAll('.rail,.tabs,.chips');
  leaving.querySelectorAll('.rail,.tabs,.chips').forEach((el,i)=>el.scrollLeft=sourceRails[i]?.scrollLeft||0);
  return leaving;
}
function fadeOutLeaving(leaving,duration=180){
  if(!leaving)return;
  leaving.animate([{opacity:1},{opacity:0}],{duration,easing:'ease-out',fill:'forwards'});
  setTimeout(()=>leaving.remove(),duration+80);
}
function transitionPage(update,direction=1,animate=motionEnabled()){
  document.querySelectorAll('.page-leaving').forEach(el=>el.remove());
  app.querySelectorAll('.page,.audio-content,#library-panel').forEach(el=>el.getAnimations().forEach(animation=>animation.cancel()));
  let leaving=null;
  if(animate&&!S.modal)leaving=clonePageLeaving('.bottom,.float');
  update();
  if(!animate)return;
  fadeOutLeaving(leaving,180);
  const page=app.querySelector('.page');
  if(page && !page.matches('.player')){
    const blocks=[];
    [...page.children].forEach(el=>{
      if(el.matches('.bottom,.float'))return;
      if(el.matches('.audio-content,#library-panel'))blocks.push(...el.children);
      else blocks.push(el);
    });
    blocks.forEach((el,i)=>{el.animate([{opacity:0},{opacity:1}],{duration:280,easing:'ease-out',delay:120+i*70,fill:'backwards'})});
  }
}
function clearRecommendation(){clearTimeout(S.recommendTimer);S.recommended=null;S.recommendIndex=0;S.loading=false;}
function resetRecommendModule(){clearTimeout(S.recommendTimer);clearTimeout(S.stepTimer);S.recommended=null;S.recommendIndex=0;S.loading=false;S.recommendStep='sleep';S.filterType='';S.filterSleep='';S.resultType='';S.resultSleep='';}
function go(page,extra={}){if(page==='intro'){clearTimeout(S.recommendTimer);S.loading=false}else{resetRecommendModule()}if(S.page==='monitor'&&S.modal==='monitorAudio'&&page!=='monitor')extra={fromMonitor:true,...extra};S.stack.push(snapshot());transitionPage(()=>{Object.assign(S,{page,modal:'',expanded:false},extra);render();app.scrollTop=0},1,page!=='stampAlbum'&&motionEnabled())}
function back(){if(S.page!=='intro'){resetRecommendModule();clearRecommendation()}else{clearTimeout(S.recommendTimer);S.loading=false}if(S.modal){closeModal();return}if(S.page==='brainIntro'&&motionEnabled()){const prev=S.stack[S.stack.length-1];if(prev&&prev.page==='audio'&&prev.tab==='深睡眠脑波'){closeBrainH5();return}}let f=S.stack.pop();if(f){transitionPage(()=>{Object.assign(S,f);render();app.scrollTop=f.scroll;app.querySelectorAll('.rail,.tabs,.chips').forEach((x,i)=>x.scrollLeft=f.rails[i]||0);if($('.sheet.full'))$('.sheet.full').scrollTop=f.sheetScroll},-1)}else go('home')}
function animateContent(element,direction=1,distance=14,duration=360){
  if(!element||!motionEnabled())return;
  element.getAnimations().forEach(animation=>animation.cancel());
  element.animate([{transform:`translate3d(${distance*direction}px,0,0)`,opacity:.88},{transform:'translate3d(0,0,0)',opacity:1}],{duration,easing:'cubic-bezier(.16,1,.3,1)'});
}
function switchTab(value){
  if(value===S.tab)return;
  resetRecommendModule();clearRecommendation();
  document.querySelectorAll('.page-leaving').forEach(el=>el.remove());
  app.querySelectorAll('.page,.audio-content,#library-panel').forEach(el=>el.getAnimations().forEach(animation=>animation.cancel()));
  const leaving=(motionEnabled()&&!S.modal)?clonePageLeaving('.bottom,.float'):null;
  S.tab=value;S.effect=effects[0];
  const page=app.querySelector('.audio-page'),content=app.querySelector('.audio-content');
  page.className=`page audio-page ${value==='推荐'?'recommend-page':'star-page'}`;
  if(value==='推荐')page.querySelector(':scope > .star-field')?.remove();else mountStars();
  app.querySelectorAll('.tabs [data-a="tab"]').forEach(button=>button.classList.toggle('active',button.dataset.value===value));
  content.innerHTML=audioContent();app.scrollTop=0;bindPageInteractions();
  app.querySelector('.tabs .active')?.scrollIntoView({behavior:'auto',block:'nearest',inline:'nearest'});
  if(!motionEnabled())return;
  fadeOutLeaving(leaving,180);
  [...content.children].forEach((el,i)=>{el.animate([{opacity:0},{opacity:1}],{duration:280,easing:'ease-out',delay:220+i*70,fill:'backwards'})});
}
function closeModal(){
  const backdrop=modal.firstElementChild;
  if(!backdrop)return;
  if(backdrop.dataset.closing)return;
  const finish=()=>{if(modal.firstElementChild===backdrop){if(S.modal==='monitorAudio'){clearTimeout(S.recommendTimer);S.loading=false}S.modal='';renderModal();if(S.page==='monitor')redraw()}};
  if(!motionEnabled()){finish();return}
  backdrop.dataset.closing='true';backdrop.inert=true;
  backdrop.querySelector('.sheet-scrim')?.animate([{opacity:1},{opacity:0}],{duration:220,easing:'ease-out',fill:'forwards'});
  const animation=backdrop.querySelector('.sheet').animate([{transform:'translate3d(0,0,0)',opacity:1},{transform:'translate3d(0,32px,0)',opacity:0}],{duration:240,easing:'cubic-bezier(.4,0,1,1)',fill:'forwards'});
  animation.finished.then(finish,finish);
}
const trackMeta=(t,unit='min',noTime=false)=>t.type==='白噪音'?t.type:`${noTime?'':Math.round(t.duration/60)+'分钟'+' · '}${t.effect}`;
function card(t,hideMeta=false){if(typeof t==='string')t=get(t);return `<button class="card" data-track="${t.id}" aria-label="查看${t.title}"><div class="cover">${artwork(t.art)}${t.series?'<span class="badge">系列课</span>':''}</div><strong>${t.title}</strong><small>${t.series?`${t.id==='course'?21:7}节 · 系列课`:trackMeta(t,'min',hideMeta)}</small></button>`}
function rows(list){return list.map((t,i)=>`<div class="row-track"><button class="thumb" data-track="${t.id}">${artwork(t.art)}</button><button class="copy" data-track="${t.id}"><strong>${t.series?'▤ ':''}${t.title}</strong><small>${trackMeta(t)}</small></button>${B('play','▶','play',`data-id="${t.id}" aria-label="播放${t.title}"`)}</div>`).join('')}
const rankListeners=['330w+','280w+','230w+','196w+','172w+','148w+','120w+','96w+','78w+','64w+'];
function rankRows(list,start){
  return list.map((t,i)=>{const n=start+i,rank=n+1,cls=n<3?'top'+rank:'top-other';
    return `<div class="row-track rank-row"><button class="thumb" data-track="${t.id}" aria-label="查看${t.title}">${artwork(t.art)}</button><span class="copy rank-copy" data-track="${t.id}"><span class="rank-title"><span class="rank-top ${cls}">TOP${rank}</span><strong>${t.title}</strong></span><small>${rankListeners[n]}人收听</small></span>${B('play','▶','play',`data-id="${t.id}" aria-label="播放${t.title}"`)}</div>`;
  }).join('');
}
function section(title,list,more=true,style='',hideMeta=false){return `<section class="section ${style}"><div class="heading"><h2>${title}</h2>${more?B('more',`更多 ${icon('chevron')}`,'more',`data-title="${title}" data-ids="${list.map(t=>t.id).join(',')}"`):''}</div><div class="rail">${list.map(t=>card(t,hideMeta)).join('')}</div></section>`}
function chips(values,selected,action){return `<div class="chips">${values.map(v=>B(action,v,v===selected?'active':'',`data-value="${v}"`)).join('')}</div>`}
function header(title,backButton=false){return `<header class="toolbar">${backButton?B('back','‹','circle','aria-label="返回"'):''}<h1>${title}</h1>${!backButton?B('search','⌕','circle','aria-label="搜索"'):''}</header>`}
function nav(active){return `<nav class="bottom" aria-label="底部导航">${[['home','home','首页'],['audio','music','助眠'],['monitor','moon','睡觉'],['report','bars','报告'],['profile','user','个人']].map(([a,i,t])=>B(a,`${a==='monitor'?`<span class="panda">${art(2,[319,2071,92,79])}</span>`:icon(i,a==='home'||a==='profile')}<span>${t}</span>`,active===a?'selected':'')).join('')}</nav>`}
function recommendationResult(){
  if(!S.recommended?.length)return '';
  const t=get(S.recommended[S.recommendIndex%S.recommended.length]);
  return `<div class="recommend-result"><div class="recommend-result-heading recommend-result-caption"><strong>根据「${S.filterSleep}·${S.filterType}」推荐</strong></div><div class="recommend-audio"><button class="recommend-thumb" data-track="${t.id}" aria-label="查看${t.title}">${artwork(t.art)}</button><div class="recommend-audio-copy"><button data-track="${t.id}" class="recommend-audio-title">${t.title}</button><small>${trackMeta(t,'分钟')}</small></div>${B('play',icon('play',true),'recommend-play',`data-id="${t.id}" aria-label="播放${t.title}"`)}</div>${B('pickBySleep',`<span>想自己挑？看看声音怎么帮你</span>${icon('chevron')}`,'recommend-pick')}</div>`;
}
const SLEEP_CHOICES=['快速入睡','提高深睡','舒缓心绪','屏蔽杂音','放松身体','陪伴入眠','专注','不限'];
const TYPE_CHOICES=['白噪音','舒眠音乐','睡前故事','钵音','脑波','冥想','不限'];
function recommendHead(title,progress){
  return `<div class="recommend-head"><div class="recommend-record">${art(10,[83,1544,174,168])}</div><div class="recommend-head-copy"><h3>${title}</h3><small>${progress}</small></div>${B('resetRecommend','重新选择','recommend-clear','aria-label="重新选择筛选条件"')}</div>`;
}
function recommender(){
  const sleepChips=SLEEP_CHOICES.map(v=>B('sleepChoice',v,v===S.filterSleep?'active':'',`data-value="${v}"`)).join('');
  const typeChips=TYPE_CHOICES.map(v=>B('typeChoice',v,v===S.filterType?'active':'',`data-value="${v}"`)).join('');
  const sleepStep=`<div class="recommend-step step-sleep">${recommendHead('选择你的睡眠困扰','为你精准推荐')}<div class="chips recommend-chips">${sleepChips}</div></div>`;
  const typeStep=`<div class="recommend-step step-type">${recommendHead('选择你喜欢的类型','为你精准推荐')}<div class="chips recommend-chips">${typeChips}</div></div>`;
  const pickedList=[S.filterSleep,S.filterType].filter(Boolean);
  const pickedRow=pickedList.length?`<div class="picked-summary ${S.loading?'searching':''}"><div class="picked-label">${S.loading?'根据下列标签搜索中':'您已选择的标签'}</div><div class="picked-row">${pickedList.map(v=>`<span class="picked-chip">${v}</span>`).join('')}</div></div>`:'';
  const body=S.loading?pickedRow:(S.recommended?.length?recommendationResult():pickedRow);
  return `<section class="panel recommender"><div class="recommend-viewport"><div class="recommend-track${S.recommendStep==='type'?' show-type':''}">${sleepStep}${typeStep}</div></div>${body}</section>`;
}
function pickedSleepRow(){
  if(!S.filterSleep||S.recommendStep!=='type')return '';
  return `<div class="picked-sleep-row"><span class="picked-chip">${S.filterSleep}</span></div>`;
}
function privatePicksSection(){
  return `<section class="section private-picks"><div class="heading"><h2>为你推荐</h2></div>${recommender()}</section>`;
}
function fitRecommendViewport(scope){
  if(!scope)return;
  const vp=scope.querySelector('.recommend-viewport');if(!vp)return;
  const track=vp.querySelector('.recommend-track');if(!track)return;
  const showType=track.classList.contains('show-type');
  const step=vp.querySelector(showType?'.recommend-step.step-type':'.recommend-step.step-sleep');
  if(step)vp.style.height=step.offsetHeight+'px';
}
function slideRecommendStep(scope,to,done){
  const vp=scope&&scope.querySelector('.recommend-viewport');if(!vp){done&&done();return}
  const track=vp.querySelector('.recommend-track');if(!track){done&&done();return}
  const targetStep=vp.querySelector(to==='type'?'.recommend-step.step-type':'.recommend-step.step-sleep');
  if(targetStep)vp.style.height=targetStep.offsetHeight+'px';
  vp.classList.remove('sand');void vp.offsetWidth;vp.classList.add('sand');
  const from=to==='type'?0:-50,target=to==='type'?-50:0;
  track.classList.toggle('show-type',to==='type');
  try{track.animate([
    {transform:`translateX(${from}%)`,filter:'blur(0px)'},
    {transform:`translateX(${((from+target)/2).toFixed(2)}%)`,filter:'blur(.7px)',offset:.5},
    {transform:`translateX(${target}%)`,filter:'blur(0px)'}
  ],{duration:640,easing:'cubic-bezier(.34,.06,.16,1)',fill:'both'})}catch(e){}
  setTimeout(()=>{vp.classList.remove('sand');fitRecommendViewport(scope);done&&done()},660);
}

function effectSection(title){let pool=tracks.filter(t=>!t.series);let list=pool.filter(t=>t.effect===S.effect);list=[...list,...pool.filter(t=>t.effect!==S.effect)].slice(0,12);return `<section class="section effect-section"><h2>${title}</h2>${chips(effects,S.effect,'effect')}<div class="grid">${list.map(t=>card(t)).join('')}</div></section>`}
function home(){let rec=Array.from({length:4},(_,i)=>tracks[(S.refresh*4+i+30)%36]);return `<div class="page home"><div class="hero">${art(2,[72,0,580,380])}</div><div class="panel alarm"><div class="info">ⓘ 睡眠监测未开启时，闹钟不生效 ${B('alarm','设置 ›','more','style="float:right"')}</div><div class="row"><div><h2>⏰ ${S.alarmKind==='关闭'?'闹钟已关闭':S.alarmKind}</h2><p class="muted">${S.alarmKind==='任务闹钟'?'跳舞':'安心入睡，准时醒来'}</p></div><span class="time">${S.alarmKind==='关闭'?'—':S.alarmTime}</span></div>${B('monitor','开启睡眠监测','primary')}</div><div class="banner">${art(2,[92,688,540,122])}</div>${chips(['CBT-I计划','挑战赛','助眠声音','呼吸练习'],'','quick')}<section class="section"><div class="heading"><h2>我的专属定制计划</h2>${B('plans','更换计划 ›','more')}</div><div class="rail">${[1,2,3].map(n=>`<div class="plan"><div class="plan-picture">${art(2,[97,980,432,208])}<span class="badge" style="position:absolute;top:12px;left:14px">第${n}天</span><small>${lessons[n-1]}　9分钟</small></div><div class="plan-bottom"><h3>21天睡眠改善计划</h3>${B('intro','开始练习','primary','data-id="course"')}</div></div>`).join('')}</div></section><section class="section"><div class="heading"><h2>今日专属推荐</h2></div><div class="rail">${rec.map(t=>card(t)).join('')}</div></section><section class="section"><div class="heading"><h2>热门榜单</h2>${B('audio','更多 ›','more')}</div><div class="rail ranks">${[0,1].map(n=>`<div class="rank">${rankRows(tracks.slice(n*5,n*5+5),n*5)}</div>`).join('')}</div><div class="dots">● ○</div></section></div>${nav('home')}`}
// 经纬度用于同一张等距圆柱投影地图。每馆的 path 是其建筑外观的简化线稿。
const museumStops = [
  // 稳定 ID、馆名、城市、东经、北纬、印面建筑（局部坐标 0–80 × 0–40）。
  ['palace','故宫博物院','北京',116.40,39.92,'M4 31h72M10 23q15-2 24-13l6-5 6 5q9 11 24 13H10m10 1v7m9-7v7m11-7v7m11-7v7m9-7v7M7 35h66'],
  ['shanghai','上海博物馆（人民广场馆）','上海',121.48,31.23,'M6 32h68V20H6zm6-12q1-11 12-11h32q11 0 12 11M22 13q18-14 36 0M12 25h56m-48 3h40'],
  ['suzhou','苏州博物馆（本馆）','苏州',120.63,31.32,'M3 33V22l10-8 10 8 17-16 17 16 10-8 10 8v11ZM23 22h34M30 33V21l10-9 10 9v12'],
  ['tokyo','东京国立博物馆（本馆）','东京',139.78,35.72,'M4 32h72M8 30V19h64v11M3 19q15-1 22-8h30q7 7 22 8M22 18l18-9 18 9M33 30V20h14v10'],
  ['kyoto','京都国立博物馆（明治古都馆）','京都',135.77,34.99,'M4 32h72V20H53l-4-5-9-7-9 7-4 5H4zm28 0V21q8-11 16 0v11M7 23h15m36 0h14'],
  ['seoul','韩国国立中央博物馆','首尔',126.98,37.52,'M3 31V14l72-5v22H49V19H33v12ZM7 17l63-4M8 23h20m25-4h16'],
  ['taipei','台北故宫博物院','台北',121.55,25.10,'M3 32h74M8 30V21h20l4-7h16l4 7h20v9M28 14l12-9 12 9ZM34 30V20h12v10M12 25h11m34 0h11'],
  ['artsci','艺术科学博物馆','新加坡',103.86,1.29,'M29 32h22l7-10Q73 17 74 5q-14 3-20 12L58 2Q46 5 40 18L34 3q-9 7-6 16L13 8q0 13 11 17L6 19q5 9 23 13Z'],
  ['doha','伊斯兰艺术博物馆','多哈',51.54,25.30,'M6 33V24h12V14h12V7l10-4 10 4v7h12v10h12v9ZM30 14h20M18 24h44M34 10q6-5 12 0'],
  ['louvre','卢浮宫','巴黎',2.34,48.86,'M5 33 40 6l35 27ZM18 33l29-21m-15 21 23-16m-8 16 15-11M19 23l12 10m-4-17 21 17m-12-24 29 24'],
  ['orsay','奥赛博物馆','巴黎',2.33,48.86,'M4 32V17l8-8h56l8 8v15ZM8 18h64M18 32V23m10 9V23m25 9V23m10 9V23M35 15a5 5 0 1 0 10 0 5 5 0 1 0-10 0m5-4v4l3 1'],
  ['pompidou','蓬皮杜中心','巴黎',2.35,48.86,'M5 32V9h70v23ZM5 17h70M5 24h70M16 9v23m17-23v23m17-23v23m17-23v23M8 28l61-17m-61 20 61-17'],
  ['british','大英博物馆','伦敦',-.13,51.52,'M3 14 40 3l37 11ZM8 17h64M11 18v13m8-13v13m8-13v13m8-13v13m10-13v13m8-13v13m8-13v13m8-13v13M6 32h68M2 35h76'],
  ['tate','泰特现代美术馆','伦敦',-.10,51.51,'M3 33V18l29-3V3h5v12l40 4v14ZM10 22v7m7-8v8m8-9v9m20-9v9m8-8v8m8-7v7m8-6v6'],
  ['rijks','荷兰国立博物馆','阿姆斯特丹',4.89,52.36,'M3 32V19h11V11l5-8 5 8v7h31v-7l5-8 5 8v8h12v13H47v-4a7 7 0 0 0-14 0v4ZM30 17l10-9 10 9'],
  ['guggenbil','毕尔巴鄂古根海姆博物馆','毕尔巴鄂',-2.93,43.27,'M3 32q6-12 19-12l-5-13q16 2 22 14Q38 7 55 3l-4 17 17-10-2 12 11 3-6 7ZM14 29q23-11 45-5'],
  ['prado','普拉多博物馆','马德里',-3.69,40.41,'M3 32V18h23v-5l14-6 14 6v5h23v14ZM25 16h30M29 18v12m7-12v12m8-12v12m7-12v12M8 22h12m40 0h12'],
  ['vatican','梵蒂冈博物馆','梵蒂冈',12.45,41.91,'M6 33V11h68v22H51V24a11 11 0 0 0-22 0v9ZM12 15h12m32 0h12M34 10l6-7 6 7M12 20v8m56-8v8'],
  ['uffizi','乌菲齐美术馆','佛罗伦萨',11.26,43.77,'M3 7l24 8v17H3ZM77 7l-24 8v17h24ZM27 16h26v7H27M8 15l15 4M57 19l15-4M9 32v-9m9 9v-7m44 7v-7m9 7v-9'],
  ['hermitage','冬宫博物馆','圣彼得堡',30.31,59.94,'M3 32V15h9V9h13v6h29V9h14v6h9v17ZM3 21h74M32 32v-6a8 8 0 0 1 16 0v6M15 24v5m7-5v5m36-5v5m7-5v5'],
  ['acropolis','雅典卫城博物馆','雅典',23.73,37.97,'M6 30h61v-7H10v-9l62-5 3 9-58 5M14 24v6m16-6v6m17-6v6m16-6v6M12 16l59-5'],
  ['met','大都会艺术博物馆','纽约',-73.96,40.78,'M3 33V16h16v-5h42v5h16v17ZM20 17h40M25 32v-8a4 4 0 0 1 8 0v8m3 0v-8a4 4 0 0 1 8 0v8m3 0v-8a4 4 0 0 1 8 0v8'],
  ['guggenny','纽约古根海姆博物馆','纽约',-73.96,40.78,'M19 32h40l8-7H21l-5-6h54l3-7q-29-9-62 0l5 7M18 16q25 5 51 0M21 24q20 5 43 0M28 30h28'],
  ['getty','盖蒂中心','洛杉矶',-118.47,34.08,'M4 32h72M9 29V17h22v12m-15-12V9h27v15m0-4q15-13 30 0v10H38V20m7 4q12-7 23-2'],
  ['rom','皇家安大略博物馆','多伦多',-79.39,43.67,'M3 32l8-16 18 7 8-19 13 8 24-6-10 26ZM11 16l22 16 4-28m13 8 14 20M33 32l41-26'],
  ['anthro','墨西哥国家人类学博物馆','墨西哥城',-99.19,19.43,'M4 8h72l-9 6H12ZM37 14h6v17h-6ZM8 31h64M10 34h60M13 18v9m54-9v9'],
  ['masp','圣保罗艺术博物馆','圣保罗',-46.66,-23.56,'M6 34V7h5v27m58 0V7h5v27M11 11h58v13H11ZM17 15h46m-46 4h46'],
  ['niteroi','尼泰罗伊当代艺术博物馆','尼泰罗伊',-43.12,-22.91,'M5 12q34-12 70 0l-8 8q-27 9-54 0ZM22 23l15 6v4h6v-4l15-6M8 34q10-7 22-9'],
  ['cairo','埃及博物馆','开罗',31.23,30.05,'M3 32V16h24l5-5h16l5 5h24v16ZM29 32v-9a11 11 0 0 1 22 0v9M36 10q4-7 8 0M9 20v6m8-6v6m46-6v6m8-6v6'],
  ['zeitz','蔡茨非洲当代艺术博物馆','开普敦',18.44,-33.91,'M8 32V16l4-2 4 2 4-2 4 2 4-2 4 2v16ZM32 32V5h35v27ZM36 9l5-2 5 4-5 4-5-3Zm15 0 5-2 6 4-6 4-5-3ZM38 20h23'],
  ['ngv','维多利亚国立美术馆（国际馆）','墨尔本',144.97,-37.82,'M4 32V10h72v22H48V19q-8-7-16 0v13ZM8 14h64M36 31V20m4 11V18m4 13V20'],
  ['tepapa','新西兰国家博物馆','惠灵顿',174.78,-41.29,'M3 32V22l18-5V9l24 4v6l25-8 7 21ZM23 14l17 3m7 6 19-6M10 25l9-3']
].map(([id,name,city,lon,lat,building]) => ({id,name,city,lon,lat,building}));
const museumById = new Map(museumStops.map(m => [m.id,m]));
const passportKey = 'museum-night-passport-v1';
const oneDay = 86400000;
const clockFormat = new Intl.DateTimeFormat('en-GB',{
  timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',hourCycle:'h23'
});
const dayNumber = ms => Math.floor((ms + 8 * 3600000) / oneDay);

function demoPassport() {
  const now=Date.now(), day=dayNumber(now);
  const route=['palace','suzhou','tokyo','seoul','artsci','doha','british','orsay','rijks'];
  const minutes=[444,462,407,451,432,469,415,450,438];
  return {demo:true,offset:day*oneDay+13*3600000-now,start:day-9,
    entries:route.map((id,i)=>({id,day:day-9+i,minutes:minutes[i]}))};
}

function openMuseumChallenge() {
  let book=read(passportKey,null);
  if (!book) {
    book=demoPassport();
    save(passportKey,book);
  }
  go('challenge',{passport:book,tab:'正在参加',fromMonitor:false});
}

function passportStatus(book, now = Date.now()) {
  const time = now + book.offset;
  const day = dayNumber(time);
  const clock = clockFormat.format(time);
  const count = book.entries.length;
  const done = count === 21;
  const today = book.entries.some(entry => entry.day === day);
  const next = book.start + count;
  const failed = !done && (day > next || (day === next && clock > '23:00'));
  const canStamp = !done && !failed && day === next && clock >= '20:00' && clock <= '23:00';
  return {day,clock,count,done,today,failed,canStamp,
    number:Math.min(21,Math.max(1,day-book.start+1))};
}

// 每馆一件原创睡眠主题意象，非馆藏目录。
const signatureObjects = {
  shanghai:{name:'瓷枕',art:`<path class="clay" d="M10 32q16 7 30 5t32-10l-4 15q-14 9-34 10L13 46Z"/>
    <path class="glaze" d="m8 29 13-9q11 7 27 5t20-8l7 8q-11 13-36 15-19 0-31-7Z"/>
    <path d="M20 28q16 9 40-1M19 42q9 4 18 4m8-3q4-6 9-5-2 6-9 5Zm11-5q4-6 8-5-1 5-8 5Z"/>`},
  seoul:{name:'摇篮',art:`<path class="clay" d="M8 27q26 8 57-1l-4 14q-22 10-46 1Z"/>
    <path class="cloth" d="M44 28q0-18 13-19 12 1 15 14l-7 5Z"/>
    <path d="M50 26q1-12 7-16m0 15q2-8 1-14M17 34l6 6 6-4 6 4 6-5 5 3 7-6m-31 11-2 5m32-6 3 5"/>
    <path class="glaze" d="M8 45q28 13 63-4l1 4Q38 62 7 49Z"/>`},
  louvre:{name:'床帐',art:`<path class="clay" d="M10 39h60v6H10Zm1 6h5v7h-5Zm52 0h5v7h-5Z"/>
    <path class="glaze" d="m11 16 31-8 28 8-30 7Z"/>
    <path class="cloth" d="m11 16 28 7q-3 9-19 12l3 5H11Zm59 0-30 7q4 9 21 12l-4 5h13Z"/>
    <path d="M16 22v11m8-10-5 8m44-10 2 9m-9-5 6 7M25 38q14-5 31-1"/>`}
};
const objectByMuseum = new Map(Object.entries(signatureObjects));
[
  // 主体、辅色面和雕纹分别上色；邮戳复用相同路径，只保留轮廓。
  ['palace','六角宫灯','M18 17l9-6h28l9 6-5 24H23Z','M17 17h48l-7-7H25Zm7 24h34l-5 5H29Z','M32 18l2 21m15-21-2 21M34 10q7-15 14 0m-8 36v8m4-8v8'],
  ['suzhou','合欢绣香囊','M28 19q-17 10-11 21 7 13 25 9 17 4 24-11 3-11-14-19Z','M26 12q15 5 29 0l-5 9H31Z','M28 22q14 5 25-1m-12 5v15m0-6q-9-10-15-4 7 6 15 4Zm1 2q4-12 13-10-2 9-13 10Zm-6 12-3 7m9-7 1 7'],
  ['tokyo','叠放的敷布团','M8 33l43-18 23 9v14L30 55 8 46Z','M8 30l43-18 23 9-44 20Z','M12 36l18 8 39-15M13 41l17 9 38-15M23 25l22 9m-9-15 23 9'],
  ['kyoto','枕边折扇','M41 51 7 26q6-14 20-18 25-9 48 10Z','M40 49 12 27l4-5 27 25Z','M41 49 22 15m19 34L35 9m6 40 9-41m-9 41 23-36m-25 38 5 1'],
  ['taipei','卧猫瓷摆件','M11 39q-1-15 16-20 11-4 25 4l4-11 6 7 8-5 2 14q4 10-9 14-12 9-37 7Z','M14 32q-9 17 14 15 15-1 16-7-9 5-20 3-6-1-5-5Z','M55 28q2 3 5 1m4-2q2 2 4 0m-7 5 2 1 2-2M27 26l4 3m6-5 4 3'],
  ['artsci','月相投影灯','M22 38q-11-19 3-28 19-13 34 3 9 10 2 24Z','M22 38h39l4 11H18Zm5 11h29v3H27Z','M45 11q-11 12 3 17-15 3-17-8 0-7 6-10M53 16l2 2m-28 9 2 1m17 4 2 1'],
  ['doha','镂花熏炉','M20 26h42l-6 15-11 4v4h9v4H28v-4h9v-4l-11-4Z','M18 26q2-5 7-6 2-11 15-14 13 3 16 14 6 1 8 6Z','M31 19l3-4 3 4-3 3Zm12-3 3-4 3 4-3 3ZM28 31h26m-22 6h18'],
  ['orsay','卧房座钟','M14 45h54l-3 7H17Zm7-1V24q0-14 15-16l5-4 5 4q15 2 15 16v20Z','M28 26a13 13 0 1 0 26 0 13 13 0 1 0-26 0Z','M41 15v3m9 8h-3m-6 9v-3m-9-6h3m6-6v7l-6 3'],
  ['pompidou','折页睡前绘本','M6 18l16-6 18 7 18-9 18 7v30l-18-7-18 9-18-7-16 5Z','M22 12l18 7v30l-18-7Zm36-2 18 7v30l-18-7Z','M12 34q4-13 7-7m7 3 9 4m10-1 9-8m8-3 8 3m-8 5 8 3'],
  ['british','睡鼠烛台','M9 39q14-13 33-6 17-2 22-8 8 14-13 21-22 7-42-2Z','M27 33V17l7-2 6 2v17Zm1-21q-1-5 6-11 5 9 1 12Z','M18 41q18 7 37-1m4-9q1-8 7-8 8 0 5 8-3 6-11 6'],
  ['tate','帆布吊床','M8 12q32 27 66 0-7 27-29 32Q22 45 8 12Z','M13 17q29 20 55 2-8 14-24 18-20 1-31-20Z','M6 7l3 6m65 0 3-7M19 23l17 15m-6-10 14 10m-1-10 10 7m2-10 6 5'],
  ['rijks','睡帽','M10 41q7-28 24-31 19-4 26 14l9 7-7 5-12-9-3 18Z','M8 40q22-1 42 3l-2 9q-19-5-41-2Zm54-4a5 5 0 1 0 10 0 5 5 0 1 0-10 0Z','M19 34q6-14 14-17m4 1q9 1 13 7m-35 21 3-2m8 2 3-2'],
  ['guggenbil','波纹眼罩','M7 22q9-8 23-4 10 3 22 0 17-4 23 6l-5 11q-8 10-19 3l-8-6-8 6q-13 8-22-3Z','M7 22 1 26l3 7 7-2Zm67 1 6 3-2 7-7-2Z','M17 25q8 8 16 0m17 0q8 7 16-1'],
  ['prado','暮色床帷挂毯','M17 13h48v30l-6 6-7-5-11 8-11-8-7 5-6-6Z','M12 9h58v5H12Z','M23 34l10-11 9 9 8-12 10 10M23 38h37m-6-20a3 3 0 1 1-6 0 3 3 0 1 1 6 0'],
  ['vatican','晚祷手铃','M18 39q9-4 10-14 1-10 10-12h6q10 3 10 13 1 10 10 13v4H18Z','M36 12V9a5 5 0 1 1 10 0v4Zm0 32h10q-1 9-5 9t-5-9Z','M24 37q15 3 34 0m-26-9q0-7 5-10'],
  ['uffizi','摇篮曲手稿','M17 12l39-6q10-2 11 5l-1 32-40 8q-11 2-11-5l4-26q-9 2-9-4 0-4 7-4Z','M20 43l39-7q-2 8 6 8l-39 8q-8-1-6-9Z','M26 23l29-5m-29 9 29-5m-29 10 29-6m-19 4V16l10-2v12m-10 4q-6 4-7 0 1-4 7-3m10-1q-5 4-6 0 0-3 6-3'],
  ['hermitage','玻璃床头油灯','M31 32q-12-7-4-17l7-8-2-4h17l-2 5 6 8q7 10-3 16Z','M29 33h23v6l-6 3v5h10l3 5H23l3-5h10v-5l-7-3Z','M35 31q-5-8 6-17 0 6 5 9 2 6-5 8m-9 6h18'],
  ['acropolis','双耳净手壶','M33 9h16l-2 8q19 8 12 23-4 8-13 9v4H34v-4q-13-4-15-14-2-11 15-18Z','M23 22q-16-12-14 1 1 10 11 14v-5q-8-6-7-10 1-6 8 4Zm32-1q15-11 16 1 0 9-11 14v-5q8-5 7-10-2-4-9 4Z','M27 29q14 4 27 0m-27 5q14 4 26 0'],
  ['met','绗缝星被','M6 19 47 8l28 26-43 18Z','M15 22l29-8 20 18-31 12Z','M29 19l20 18m-25-7 30-9m-28 8 7-2 3-7 4 6 7 1-5 5 1 6-6-4-7 1Z'],
  ['guggenny','螺旋白噪音盒','M14 21q1-11 28-12 24 0 27 11l-2 21q-2 10-26 11-25-2-27-12Z','M15 21q0-11 26-12 27 0 28 11-1 11-27 12-26 0-27-11Z','M23 21q0-7 19-7 17 0 18 6-1 6-17 6-13 0-13-4 0-3 12-3m-17 18 33-1m-31 6 29-1'],
  ['getty','床边沙漏','M22 12h39q-1 9-15 18 14 8 15 19H22q2-12 15-19-13-7-15-18Z','M18 7h47v6H18Zm0 41h47v6H18Z','M28 17h26q-8 7-13 10-5-4-13-10Zm2 29 11-8 12 8Zm11-17v5'],
  ['rom','掌心八音盒','M12 29l39-8 18 8v15l-40 9-17-10Z','M12 29l2-14 36-8 1 14-37 10Zm17 7 40-7v15l-40 9Z','M35 32l11-3m-4-1v-8l9-2v7m9 10v5l7 2 5-2m-54-18 26-5'],
  ['anthro','织带吊篮','M13 30q28 7 56-1-2 16-25 20-24 1-31-19Z','M13 30q24 0 28-23 5 20 28 22l-1 4q-24-2-27-15-8 14-27 16Z','M20 35l9 9m1-8 10 11m1-11 9 9m1-11 8 6M40 6q-4-6 2-5 5 1 0 6'],
  ['masp','夜读书架','M12 18q15-6 28 1 13-9 31-6l-3 25q-16-1-28 7-14-7-30-3Z','M9 42q16-4 31 3 13-8 29-7v5l-28 8-33-5Z','M40 21v20m-24-18 16 1m-16 6 16 1m15-6 16-5m-16 11 15-5'],
  ['niteroi','帆形夜灯','M36 8Q14 21 11 37q14-6 25-3Zm5 7v20l24 4Q50 26 41 15Z','M8 40q28 5 59 0l-8 9q-20 5-42-1Z','M38 4v39M20 30q4-7 9-12m24 26h7'],
  ['cairo','弧月头枕','M10 13q30 25 62 0-3 15-23 19l-2 11h12l5 7H18l5-7h12l-2-11Q14 28 10 13Z','M35 32h13l-2 10H36Z','M15 19q27 22 52 0M23 47h36'],
  ['zeitz','编织睡席','M12 39 52 12l19 10-37 29Z','M8 37l10-7 21 11-9 10q-10 7-18-1-8-7-4-13Z','M13 39q8-4 13 3 3 7-4 7-7 0-7-6m16-15 23 10m-15-16 23 10m-28 7 25-20'],
  ['ngv','月影床头屏','M9 17l20-7 22 9 21-8v33l-21 8-22-10-20 6Z','M29 10l22 9v33l-22-10Z','M15 32q7-12 10-9m12 9 5-7 5 12m11-13q-5 10 5 10-12 3-10-6'],
  ['tepapa','贝壳风铃','M15 12q26-12 52 0l-4 4q-22-9-44 0Z','M15 35q0-10 8-11 8 2 7 11l-8 6Zm22 8q-1-10 8-12 9 2 7 12l-7 7Zm20-12q0-9 6-11 7 1 8 9l-7 7Z','M22 15v10m23-12v18m18-16v5m-44 9 3 6 4-7m16 8 3 7 3-8'],
].forEach(([id,name,body,trim,lines])=>{
  objectByMuseum.set(id,{name,art:`<path class="clay" d="${body}"/><path class="glaze" d="${trim}"/><path d="${lines}"/>`});
});
function exhibitDrawing(m) {
  return `<svg viewBox="0 0 82 60" class="night-object" aria-hidden="true">${objectByMuseum.get(m.id).art}</svg>`;
}
function museumSeal(m) {
  const item=objectByMuseum.get(m.id);
  const arc='seal-'+m.id;
  return `<svg class="mc-seal" viewBox="0 0 100 100" role="img" aria-label="${m.name} · ${item.name}邮戳">
    <circle cx="50" cy="50" r="47"/><circle cx="50" cy="50" r="43" stroke-dasharray="1 3"/>
    <defs><path id="${arc}" d="M16 50a34 34 0 0 1 68 0"/></defs>
    <text><textPath href="#${arc}" startOffset="50%">${m.name}</textPath></text>
    <g class="night-ink" transform="translate(19 27) scale(.76)">${item.art}</g>
    <text x="50" y="82">${item.name}</text></svg>`;
}

// 游览图上的站位为触控做过错位，同城场馆也有独立的站点。
const boardStops = {
  palace:[1254,264],suzhou:[1234,332],shanghai:[1300,341],taipei:[1318,407],
  seoul:[1340,253],kyoto:[1384,313],tokyo:[1444,277],artsci:[1203,493],doha:[1012,384],
  british:[693,219],tate:[682,273],louvre:[756,273],orsay:[738,334],pompidou:[800,320],
  rijks:[767,213],guggenbil:[672,348],prado:[697,409],uffizi:[852,342],vatican:[855,401],
  hermitage:[925,206],acropolis:[922,389],met:[403,325],guggenny:[450,290],rom:[377,255],
  getty:[217,346],anthro:[295,428],masp:[491,561],niteroi:[550,550],cairo:[922,456],
  zeitz:[887,648],ngv:[1387,630],tepapa:[1528,664]
};
const boardRegions = {'美洲':[368,365],'欧洲':[775,305],'非洲':[871,515],'亚洲':[1300,329],'大洋洲':[1420,599]};

function cartoonMuseum(m) {
  const asian = ['palace','tokyo','taipei'].includes(m.id);
  let facade;
  if (asian) {
    facade = `<path fill="#c05748" d="M12 34h57v-5l-5-1V17H18v12l-6 1Z"/>
      <path fill="#823d40" d="m64 17 8-3v14l-8 4Z"/><path fill="#ffd479" d="M6 18q13 0 25-12h18q13 11 25 11l-4 4H11Z"/>
      <path fill="#e89a44" d="M15 16q14-2 20-11h10q5 8 20 11-22 4-50 0Z"/>
      <path stroke="#f8d498" d="M23 21v10m8-10v10m18-10v10m9-10v10"/><path fill="#475764" d="M36 32v-9h8v9Z"/>
      <path fill="#f8e2b6" d="M8 35h64l-4 3H5Z"/>`;
  } else if (m.id==='shanghai') {
    // 人民广场馆的圆顶、鼎耳和层叠石材基座。
    facade = `<path fill="#cca778" d="m4 29 24-4 47 4v7l-24 4-47-4Z"/>
      <path fill="#edd5a3" d="M7 25 31 21l41 4-19 6Z"/><path fill="#c19768" d="M7 25l46 6v5L7 31Z"/>
      <path fill="#a58059" d="m53 31 19-6v6l-19 5Z"/>
      <path fill="#d0b78d" d="M13 17q25-8 52 1v9q-27 8-52-1Z"/><ellipse cx="39" cy="18" rx="26" ry="7" fill="#e6cc9e"/>
      <path fill="#a5c8bf" d="M17 21q21 6 44 0v4q-21 7-44 0Z"/>
      <path d="M21 19V11q0-5 10-5h15q8 0 9 5v7m-29-1v-4q0-3 6-3h13q5 0 5 3v4" fill="#efd39c"/>
      <path d="M33 20v6m8-5v6m9-7v6" stroke="#7d785f" stroke-width="1"/>
      <path d="m19 34 23 2m-17 0 18 2" stroke="#fff0cd" stroke-width="1.3"/>`;
  } else if (m.id==='british'||m.id==='prado') {
    facade=`<path fill="#b89571" d="m3 17 10-5 59 2 5 5v14l-9 4H4Z"/>
      <path fill="#ecce95" d="M5 19h63v14H5Z"/><path fill="#705e57" d="M10 20h53v12H10Z"/>
      <path fill="#fff1c1" d="m2 17 36-14 34 13-5 4H4Z"/><path fill="#d5a978" d="m14 15 24-9 22 9Z"/>
      ${[9,18,28,38,48,58].map(x=>`<path fill="#f7dea7" d="M${x} 19h5l-1 11 1 2h-5l1-2Z"/>`).join('')}
      <path fill="#e3bc8c" d="M4 33h65l4 3H1Zm-3 4h74v2H1Z"/>`;
  } else if (m.id==='louvre') {
    facade = `<path fill="#a6e2e5" d="m3 32 37-28 35 27-31 6Z"/><path fill="#67acbd" d="m40 4 35 27-31 6Z"/>
      <path d="m13 33 28-23m-15 25 16-15m9 13-9-17m18 15L41 8M17 22l18 12m-9-19 16 12m7-9 14 9" fill="none" stroke="#fff2c9"/>`;
  } else {
    const shell = m.building.split(/(?<=Z)|(?<=z)/)[0];
    facade = `<path d="${shell}" transform="translate(3 -2)" fill="#ce925d"/>
      <path d="${shell}" fill="${['shanghai','artsci','rom','guggenbil','guggenny'].includes(m.id)?'#9ad4d4':'#f6ce88'}"/>
      <path d="${m.building}" fill="none"/>`;
  }
  return `<svg class="mc-building" viewBox="-5 -4 92 52" aria-hidden="true"><ellipse cx="42" cy="38" rx="34" ry="4" fill="#433a32" opacity=".15"/>
    <g stroke="#594e4c" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">${facade}</g><g class="night-windows" fill="#ffe4a2">
    <path d="M26 23h4v5h-4zm8 1h4v5h-4zm9 0h4v5h-4zm9-1h4v5h-4z"/></g></svg>`;
}

// 连续画布上的原创旅行棋盘，海岸、山脉和航线共用同一坐标系。
function boardTerrain() {
  const islands = [
    'M78 199Q123 145 209 154L245 118 307 133 341 108 382 134 397 163 433 150 464 169 483 215 457 244 488 258 454 290 438 329 405 343 387 378 369 361 343 375 328 409 352 423 374 417 369 445 398 465 385 476 352 453 314 445 286 415 264 407 239 372 207 363 197 338 177 320 159 262 139 242 115 251 136 225 97 232Z',
    'M392 462Q427 438 460 463L482 460 504 485 538 492 570 523 557 552 532 579 506 591 485 626 467 641 444 694 427 712 418 685 431 647 423 612 428 591 407 562 394 552 380 512Z',
    'M449 100 505 73 571 91 560 123 536 136 520 165 489 190 471 160Z',
    'M645 349 667 328 665 308 704 292 713 264 697 246 720 230 744 241 771 215 787 220 802 187 792 163 825 118 858 108 852 158 834 191 854 196 880 153 908 155 938 133 988 147 1040 120 1090 135 1133 111 1203 137 1260 115 1305 134 1361 127 1403 153 1460 157 1522 188 1481 205 1467 226 1428 210 1399 237 1383 224 1355 249 1362 266 1345 285 1331 270 1310 300 1328 321 1311 354 1287 364 1281 390 1250 404 1243 434 1220 419 1227 466 1213 481 1197 433 1174 412 1150 407 1138 435 1117 450 1097 407 1074 379 1035 373 1021 397 984 410 957 372 939 371 926 395 909 374 892 369 865 345 882 388 865 398 835 369 823 344 792 353 760 346 747 389 719 415 680 412 650 385Z',
    'M661 254 651 235 670 217 660 206 680 187 696 204 687 229 707 249 688 263Z M637 259 619 250 631 236 647 238Z',
    'M717 434Q740 402 776 409L806 394 829 415 855 419 885 442 923 441 946 468 954 493 982 491 969 517 941 535 928 586 908 603 891 648 866 664 853 650 844 615 829 598 821 553 800 533 782 543 746 533 720 509 701 491Z M949 571l16-19-6 39-12 13Z',
    'M1291 564 1316 549 1344 555 1362 536 1378 549 1394 541 1420 557 1432 589 1455 612 1443 631 1409 640 1377 628 1351 614 1312 620 1284 605Z',
    'M1371 326l16-21 20-4 15-26 26-14-3 22-23 13-11 24-26 14Z M1446 258l2-15 17-10 3 16Z M1311 415l5-23 9-6 1 16Z M1198 486l40 23-4 9-42-20Z M1234 524l49 5 7 7-51-2Z M1255 490l18-19 17 7-9 28-24 1Z M1344 504l36-3 29 19-34-4Z M1502 685l23-31 7-22 11-6-5 28-18 28Z'
  ].join(' ');
  const trees=[[189,222],[275,196],[347,224],[440,502],[486,521],[753,240],[894,251],[962,274],[1068,208],[1138,226],[1195,261],[1289,184],[1255,365],[860,547],[1333,578],[1110,382]];
  const mts=[[217,266],[431,578],[444,627],[819,277],[1088,301],[1138,294],[1190,288],[902,519],[1372,590]];
  const scatter=(points,id)=>points.map(([x,y])=>`<use href="#mc-${id}" x="${x}" y="${y}"/>`).join('');
  return `<defs>
    <pattern id="night-reflections" width="151" height="113" patternUnits="userSpaceOnUse"><path d="m27 20 .8 3.1 3 .8-3 .8-.8 3-.8-3-3-.8 3-.8Z" fill="#ffdda3" opacity=".58"/><circle cx="114" cy="79" r="1" fill="#c2d3c7" opacity=".6"/></pattern>
    <pattern id="mc-water" width="74" height="48" patternUnits="userSpaceOnUse"><path d="M4 24q5 3 10 0t10 0m24-17q4 2 8 0" fill="none" stroke="#537584" stroke-width="1.7" opacity=".65"/></pattern>
    <pattern id="mc-meadow" width="43" height="35" patternUnits="userSpaceOnUse"><path d="m7 13 3 2 3-4m19 17 3 1" fill="none" stroke="#819684" stroke-width="1.4" opacity=".7"/></pattern>
    <path id="mc-shore" d="${islands}"/>
    <g id="mc-forest"><ellipse cx="12" cy="5" rx="19" ry="4" fill="#435f58"/><path fill="#6d8872" d="m-5 1 7-20L10 1Zm18 2 9-27 9 27Z"/><path fill="#3f6659" d="M2 1v-20l8 20Zm20 2v-27l9 27Z"/><path stroke="#856f55" stroke-width="2" d="M2 0v5m20-3v4"/></g>
    <g id="mc-mts"><path fill="#758375" d="m-25 5 18-31L3-10l15-28L44 5Z"/><path fill="#516b64" d="M18-38 44 5H16l8-13ZM-7-26 8 0H1Z"/><path fill="#a5ac91" d="m-15-13 8-13 7 12-7-4-3 5Zm23-7 10-18 12 19-10-5-4 5-4-4Z"/></g>
    <g id="mc-boat"><ellipse cy="7" rx="17" ry="3" fill="#416572"/><path fill="#a56b52" d="M-18 1h37l-7 7h-23Z"/><path fill="#fff3cc" d="M-2-27V0h-14Zm4 5L16 0H2Z"/></g>
    </defs><rect y="-240" width="1680" height="1280" fill="#233e52"/><rect y="-240" width="1680" height="1280" fill="url(#mc-water)"/>
    <rect x="0" y="-240" width="1680" height="1280" fill="url(#night-reflections)"/>
    <use href="#mc-shore" stroke="#385765" stroke-width="15" fill="#385765"/><use href="#mc-shore" y="5" stroke="#3e5756" stroke-width="4" fill="#405857"/>
    <use href="#mc-shore" stroke="#708477" stroke-width="6" fill="#536e62" stroke-linejoin="round"/><use href="#mc-shore" fill="url(#mc-meadow)"/>
    <g fill="none" stroke-linecap="round"><path d="M1108 254q26 17 35 9t36 7 36-3 48 18 33 7" stroke="#577468" stroke-width="7"/><path d="M1108 251q26 17 35 9t36 7 36-3 48 18 33 7" stroke="#9d9c78" stroke-width="4"/>
    <path d="M1174 312q25 12 34 9t22 5 32 6 39 13" stroke="#668c8b" stroke-width="4"/></g>
    <g transform="translate(1403 370) rotate(-12)"><ellipse cx="4" cy="18" rx="26" ry="4" fill="#375e6a"/><path d="m-25 0 15-1 9-16 7 1-5 15 16 1 7-6 4 1-4 11-22 1-13 13-5-1 7-14-12-1Z" fill="#fff1c6" stroke="#9a8f71" stroke-width="1.8"/><path d="m14 1 8-7 4 1-3 7Z" fill="#d47e61"/></g>
    ${scatter(trees,'forest')}${scatter(mts,'mts')}${scatter([[567,358],[998,559],[1426,452],[319,528]],'boat')}
    <g class="mc-sea-names"><text x="550" y="426">大 西 洋</text><text x="1112" y="557">印 度 洋</text><text x="1474" y="397">太 平 洋</text></g>
    <g class="mc-trails"><path d="M217 346Q272 211 377 255T450 290Q530 167 693 219M295 428Q381 485 491 561T550 550M697 409Q663 311 682 273T767 213Q805 234 852 342T922 389M922 456Q846 536 887 648M925 206Q1096 178 1254 264T1340 253Q1411 221 1444 277M1254 264Q1191 291 1234 332T1300 341Q1339 367 1318 407T1203 493Q1283 558 1387 630T1528 664"/></g>`;
}

// 展宽地理底图；站牌、建筑与浮层用屏幕像素绘制，彼此间距随画布增长。
const museumNearScale = 1.38;
function boardMarker(x,y,content) {
  const scale = S.worldOverview ? 1 : 1 / museumNearScale;
  return `<g transform="translate(${x} ${y}) scale(${scale})">${content}</g>`;
}

function boardPopup(m,book) {
  const [x,y]=boardStops[m.id], used=book.entries.some(entry=>entry.id===m.id);
  const st=passportStatus(book);
  const locked=used || st.done || st.today || st.failed;
  const label=used?'已收集邮戳':st.done?'挑战已完成':st.failed?'挑战已结束':st.today?'今晚已打卡':'打卡并开始监测';
  const item=objectByMuseum.get(m.id);
  return boardMarker(x,y,`<foreignObject x="-111" y="-246" width="222" height="193">
    <div xmlns="http://www.w3.org/1999/xhtml" class="mc-pop night-case" role="group" aria-label="${m.name}">
    ${B('mcClosePoint',icon('close'),'mc-pop-close','aria-label="收起展柜"')}
    <strong class="night-case-title">${m.name}</strong>
    <div class="night-stage"><div class="night-light" aria-hidden="true"><i></i></div>${exhibitDrawing(m)}</div>
    <div class="night-caption"><b>${item.name}</b><small>睡眠主题展品 · 示意</small></div>
    ${S.tab==='未报名'?'<small class="mc-visit-note">报名后可为展品熄灯集章</small>':B('mcStamp',label,'mc-confirm',locked?'disabled':'')}</div></foreignObject>`);
}

function museumMap(book) {
  const pins=museumStops.map(m=>{
    const [x,y]=boardStops[m.id], used=book.entries.some(entry=>entry.id===m.id);
    const symbol=used?'✓':'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 9 12 3l10 6v2H2zm2 10h16v2H4zm2-7h2v6H6zm5 0h2v6h-2zm5 0h2v6h-2z"/></svg>';
    return boardMarker(x,y,`<foreignObject x="-29" y="-49" width="58" height="72">
      ${B('mcPoint',cartoonMuseum(m)+`<span>${symbol}</span>`,`mc-stop ${used?'used':''} ${m.id===S.peekId?'peek':''}`,
      `xmlns="http://www.w3.org/1999/xhtml" data-id="${m.id}" aria-label="${m.city} · ${m.name}${used?' · 已集章':''}"`)}</foreignObject>`);
  }).join('');
  const peek=museumById.get(S.peekId);
  return `<div class="mc-viewport" tabindex="0" aria-label="世界地图，可向各方向拖动">
    <svg class="mc-board" width="${1680*museumNearScale}" viewBox="${S.worldOverview?'0 0 1680 800':'0 -240 1680 1280'}">${boardTerrain()}${pins}${peek?boardPopup(peek,book):''}</svg></div>`;
}

function centerMuseumBoard(view, point) {
  view.scrollLeft=point[0]*museumNearScale-view.clientWidth/2;
  view.scrollTop=(point[1]+240)*museumNearScale-Math.max(310,view.clientHeight*.55);
}

function bindMuseumBoard() {
  const view=app.querySelector('.mc-viewport');
  if (!view) return;
  centerMuseumBoard(view,S.boardCenter || boardRegions['亚洲']);
  view.addEventListener('scroll',()=>{
    if (view.isConnected && !S.worldOverview) S.boardCenter=[(view.scrollLeft+view.clientWidth/2)/museumNearScale,(view.scrollTop+Math.max(310,view.clientHeight*.55))/museumNearScale-240];
  });
  // 触屏使用原生平移，桌面也可按住空白地图拖行。
  let drag=null;
  view.addEventListener('pointerdown',e=>{
    if (e.pointerType!=='mouse'||e.button!==0||e.target.closest('button')) return;
    drag=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop];view.setPointerCapture(e.pointerId);
  });
  view.addEventListener('pointermove',e=>{
    if (!drag) return;
    view.scrollTo(drag[2]+drag[0]-e.clientX,drag[3]+drag[1]-e.clientY);
  });
  view.addEventListener('lostpointercapture',()=>{drag=null});
}

/* =========================================================
   2026-12-15 · 新版挑战赛（三层解耦：规则 -> SKU -> 页面/全屏，站内任意处打卡，3天领奖）
   ========================================================= */
const NC_STORAGE_KEY = 'panda-nc-active-v1';
const NC_RULES = {
  1001: {
    id: 1001,
    name: '0元免费得12个月会员',
    modes: ['睡眠报告'],
    continuous: true,
    totalDays: 10,
    needDays: 5,
    monitorMin: 0,
    audioMin: 0,
    checkInStart: '',
    checkInEnd: '',
    incentiveType: '领取会员 / 全额退款（二选一）',
    giftMap: {},
    ruleCopy: '1. 挑战周期统一从报名次日 00:00 起算第 1 天（报名当晚即可开启睡眠监测，次日起床进入 H5 打卡）；\n2. 10 天窗口期内任意连续 5 天在站内产出有效睡眠报告，并须于当日 23:59 前进入本页点击「打卡」按钮才算完成（监测意外中断统一判失败）；\n3. 挑战成功后 3 天内可在「领取会员（按所购同 SKU 新建 0 元订单）」与「全额退款（自动生成退款工单）」中二选一。'
  },
  1002: {
    id: 1002,
    name: '21天好眠监测+听音频挑战',
    modes: ['睡眠监测', '听音频'],
    continuous: false,
    totalDays: 21,
    needDays: 15,
    monitorMin: 360,
    audioMin: 20,
    checkInStart: '',
    checkInEnd: '',
    incentiveType: '领取会员 / 全额退款（二选一）',
    giftMap: {},
    ruleCopy: '1. 挑战周期统一从报名次日 00:00 起算第 1 天，21 天内累计完成 15 天打卡；\n2. 每日站内完成睡眠监测 ≥ 360 分钟（监测意外中断判失败）且听音频 ≥ 20 分钟（播放中实时同步），并须于当日 23:59 前进入本页点击「打卡」按钮才算完成；\n3. 挑战成功后 3 天内可在「领取会员（按所购同 SKU 新建 0 元订单）」与「全额退款」中二选一。'
  },
  1003: {
    id: 1003,
    name: '新人7天早睡打卡挑战',
    modes: ['睡眠报告'],
    continuous: true,
    totalDays: 7,
    needDays: 5,
    monitorMin: 0,
    audioMin: 0,
    checkInStart: '20:00',
    checkInEnd: '23:00',
    incentiveType: '领取会员 / 全额退款（二选一）',
    giftMap: {},
    ruleCopy: '1. 挑战周期统一从报名次日 00:00 起算第 1 天，7 天内连续 5 天达标即可；\n2. 每晚 20:00–23:00 开启睡眠监测并产出睡眠报告（监测意外中断判失败），起床后须于当日 23:59 前进入本页点击「打卡」按钮；支持多挑战并行且任务进度共享；\n3. 挑战成功后 3 天内可在「领取会员（按所购同 SKU 新建 0 元订单）」与「全额退款」中二选一。'
  }
};
const NC_SKUS = {
  '5198': { id: '5198', name: '12个月超级会员挑战赛', price: 168, ruleId: 1001, tag: '达标二选一：领同款会员 / 全额退款' },
  '5199': { id: '5199', name: '12个月普通会员挑战赛', price: 98, ruleId: 1001, tag: '达标二选一：领同款会员 / 全额退款' },
  '5169': { id: '5169', name: '21天好眠挑战赛', price: 58, ruleId: 1002, tag: '达标二选一：领同款会员 / 全额退款' },
  '5166': { id: '5166', name: '新人7天打卡全额返', price: 38, ruleId: 1003, tag: '达标二选一：领同款会员 / 全额退款' }
};
const NC_PAGES = [
  {
    id: 10090,
    code: 'b77eb6a94f2c',
    theme: 'gold',
    title: '0元免费得12个月会员',
    sub: '10 天内连续 5 天产出睡眠报告 · 达标二选一',
    accent: '#f59e0b',
    btnColor: 'linear-gradient(100deg,#f59e0b,#ea580c)',
    skus: ['5198', '5199'],
    cancelRetain: true,
    closeRetain: true
  },
  {
    id: 10089,
    code: 'e41c92d80a11',
    theme: 'ocean',
    title: '21天好眠监测+听音频挑战',
    sub: '21 天累计 15 天组合打卡 · 达标二选一',
    accent: '#38bdf8',
    btnColor: 'linear-gradient(100deg,#6366f1,#0ea5e9)',
    skus: ['5169'],
    cancelRetain: true,
    closeRetain: false
  },
  {
    id: 10088,
    code: '9f3a18c72e05',
    theme: 'sunset',
    title: '新人7天早睡打卡挑战',
    sub: '每晚 20:00–23:00 连续 5 天 · 达标二选一',
    accent: '#fb7185',
    btnColor: 'linear-gradient(100deg,#f97316,#ec4899)',
    skus: ['5166'],
    cancelRetain: true,
    closeRetain: true
  }
];

function ncPageUrl(pg) {
  return `https://h5-web-pro.navoinfo.cn/pages/index/index?challengeId=${pg.id}&challengeCode=${pg.code}`;
}

function ncHeroArtwork(pg) {
  if (pg.theme === 'gold') {
    return `<svg viewBox="0 0 370 215" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="gBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#3b2307"/><stop offset="55%" stop-color="#1d1426"/><stop offset="100%" stop-color="#0d1326"/></linearGradient>
        <linearGradient id="gCard" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fde68a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient>
      </defs>
      <rect width="370" height="215" fill="url(#gBg)"/>
      <circle cx="305" cy="48" r="92" fill="#f59e0b" opacity=".18"/>
      <circle cx="52" cy="180" r="70" fill="#fbbf24" opacity=".1"/>
      <g opacity=".75" fill="#fde68a"><circle cx="42" cy="36" r="2"/><circle cx="145" cy="24" r="1.5"/><circle cx="242" cy="30" r="2.2"/><circle cx="338" cy="168" r="1.8"/></g>
      <rect x="20" y="22" width="118" height="24" rx="12" fill="#f59e0b33" stroke="#fde68a88"/>
      <text x="79" y="38" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="700">限时 · 打卡全额返</text>
      <text x="20" y="84" fill="#fff" font-size="25" font-weight="800">0元免费得</text>
      <text x="20" y="116" fill="#fde68a" font-size="26" font-weight="800">12个月会员</text>
      <text x="20" y="144" fill="#e2e8f0" font-size="12">10天内连续5天产出睡眠报告</text>
      <rect x="20" y="162" width="152" height="30" rx="15" fill="#ffffff18" stroke="#fde68a55"/>
      <text x="96" y="181" text-anchor="middle" fill="#fef3c7" font-size="11.5" font-weight="600">达标自动生单 · 原价返还</text>
      <g transform="translate(226,46) rotate(7)">
        <rect width="124" height="82" rx="14" fill="url(#gCard)" stroke="#fef3c7" stroke-width="1.5"/>
        <text x="14" y="26" fill="#451a03" font-size="14" font-weight="900">SVIP</text>
        <text x="14" y="45" fill="#78350f" font-size="10" font-weight="700">12 MONTHS PASS</text>
        <circle cx="96" cy="56" r="16" fill="#fffbeb" opacity=".88"/>
        <text x="96" y="61" text-anchor="middle" fill="#b45309" font-size="13" font-weight="900">¥0</text>
      </g>
    </svg>`;
  }
  if (pg.theme === 'ocean') {
    return `<svg viewBox="0 0 370 215" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="oBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e1b4b"/><stop offset="55%" stop-color="#0f294a"/><stop offset="100%" stop-color="#082f49"/></linearGradient>
        <linearGradient id="oWave" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#818cf8"/></linearGradient>
      </defs>
      <rect width="370" height="215" fill="url(#oBg)"/>
      <circle cx="292" cy="64" r="78" fill="#38bdf8" opacity=".16"/>
      <path d="M0 165 Q90 128 185 160 T370 150 L370 215 L0 215 Z" fill="url(#oWave)" opacity=".2"/>
      <path d="M0 182 Q95 148 190 178 T370 168 L370 215 L0 215 Z" fill="#38bdf8" opacity=".16"/>
      <rect x="20" y="22" width="136" height="24" rx="12" fill="#38bdf833" stroke="#7dd3fc88"/>
      <text x="88" y="38" text-anchor="middle" fill="#bae6fd" font-size="11" font-weight="700">双任务组合 · 深度好眠</text>
      <text x="20" y="84" fill="#fff" font-size="24" font-weight="800">21天好眠挑战</text>
      <text x="20" y="114" fill="#7dd3fc" font-size="20" font-weight="700">睡眠监测 + 助眠听音频</text>
      <text x="20" y="142" fill="#cbd5e1" font-size="12">累计打卡 15 天 · 达标赠 30 天 VIP</text>
      <g transform="translate(262,48)">
        <circle cx="42" cy="42" r="38" fill="#0ea5e928" stroke="#7dd3fc66" stroke-width="1.5"/>
        <path d="M52 24 A22 22 0 1 0 60 56 A17 17 0 1 1 52 24 Z" fill="#e0f2fe"/>
        <circle cx="24" cy="24" r="3" fill="#fde68a"/>
        <rect x="16" y="72" width="52" height="18" rx="9" fill="#6366f1"/>
        <text x="42" y="85" text-anchor="middle" fill="#fff" font-size="10" font-weight="700">360min+</text>
      </g>
    </svg>`;
  }
  return `<svg viewBox="0 0 370 215" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#9a3412"/><stop offset="55%" stop-color="#be185d"/><stop offset="100%" stop-color="#311042"/></linearGradient>
    </defs>
    <rect width="370" height="215" fill="url(#sBg)"/>
    <circle cx="300" cy="60" r="88" fill="#fdba74" opacity=".2"/>
    <ellipse cx="290" cy="168" rx="90" ry="26" fill="#fff" opacity=".12"/>
    <rect x="20" y="22" width="126" height="24" rx="12" fill="#fff3" stroke="#fed7aa99"/>
    <text x="83" y="38" text-anchor="middle" fill="#ffedd5" font-size="11" font-weight="700">新人专享 · 双重礼遇</text>
    <text x="20" y="84" fill="#fff" font-size="24" font-weight="800">新人7天早睡打卡</text>
    <text x="20" y="116" fill="#fde68a" font-size="21" font-weight="800">全额返现 + 赠7天VIP</text>
    <text x="20" y="144" fill="#fce7f3" font-size="12">每晚 20:00–23:00 连续打卡 5 天</text>
    <g transform="translate(254,44)">
      <circle cx="46" cy="48" r="40" fill="#ffffff20" stroke="#fed7aa88" stroke-width="2"/>
      <circle cx="46" cy="48" r="30" fill="#fff7ed"/>
      <line x1="46" y1="48" x2="46" y2="28" stroke="#c2410c" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="46" y1="48" x2="62" y2="54" stroke="#db2777" stroke-width="3" stroke-linecap="round"/>
      <circle cx="46" cy="48" r="4" fill="#9a3412"/>
      <rect x="10" y="96" width="72" height="20" rx="10" fill="#fde68a"/>
      <text x="46" y="110" text-anchor="middle" fill="#7c2d12" font-size="10.5" font-weight="800">20:00-23:00</text>
    </g>
  </svg>`;
}

function ncDetailArtwork(pg, rule) {
  const c1 = pg.theme === 'gold' ? '#f59e0b' : (pg.theme === 'ocean' ? '#38bdf8' : '#fb7185');
  const c2 = pg.theme === 'gold' ? '#78350f' : (pg.theme === 'ocean' ? '#1e3a8a' : '#831843');
  return `<svg viewBox="0 0 370 152" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="dBg-${pg.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#17223d"/><stop offset="100%" stop-color="#0e1426"/></linearGradient></defs>
    <rect width="370" height="152" fill="url(#dBg-${pg.id})"/>
    <text x="18" y="28" fill="#f8fafc" font-size="14" font-weight="700">三步轻松达标 · 页面详情图（后台可换图）</text>
    <line x1="62" y1="74" x2="308" y2="74" stroke="${c1}" stroke-width="2" stroke-dasharray="4 4" opacity=".6"/>
    <g transform="translate(22,48)">
      <rect width="92" height="84" rx="14" fill="${c2}55" stroke="${c1}66"/>
      <circle cx="46" cy="24" r="14" fill="${c1}"/><text x="46" y="29" text-anchor="middle" fill="#090d1a" font-size="13" font-weight="800">01</text>
      <text x="46" y="54" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">报名解锁会员</text>
      <text x="46" y="72" text-anchor="middle" fill="#cbd5e1" font-size="10">立即享全部权益</text>
    </g>
    <g transform="translate(139,48)">
      <rect width="92" height="84" rx="14" fill="${c2}55" stroke="${c1}66"/>
      <circle cx="46" cy="24" r="14" fill="${c1}"/><text x="46" y="29" text-anchor="middle" fill="#090d1a" font-size="13" font-weight="800">02</text>
      <text x="46" y="54" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">站内任意打卡</text>
      <text x="46" y="72" text-anchor="middle" fill="#cbd5e1" font-size="10">${rule.totalDays}天${rule.continuous?'连':'累'}打${rule.needDays}天</text>
    </g>
    <g transform="translate(256,48)">
      <rect width="92" height="84" rx="14" fill="${c2}55" stroke="${c1}66"/>
      <circle cx="46" cy="24" r="14" fill="${c1}"/><text x="46" y="29" text-anchor="middle" fill="#090d1a" font-size="13" font-weight="800">03</text>
      <text x="46" y="54" text-anchor="middle" fill="#fff" font-size="12" font-weight="700">3天内领奖励</text>
      <text x="46" y="72" text-anchor="middle" fill="#cbd5e1" font-size="10">${rule.incentiveType.slice(0,8)}</text>
    </g>
  </svg>`;
}

function ncTrophyArtwork(isFail) {
  if (isFail) {
    return `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="70" r="54" fill="#be123c33"/>
      <circle cx="90" cy="70" r="38" fill="#1e1b2e" stroke="#fb718566" stroke-width="2"/>
      <path d="M100 48 A22 22 0 1 0 108 82 A17 17 0 1 1 100 48 Z" fill="#fda4af"/>
      <circle cx="62" cy="42" r="3" fill="#fecdd3" opacity=".7"/>
      <circle cx="124" cy="48" r="2.5" fill="#fecdd3" opacity=".6"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 180 140" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="trGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#b45309"/></linearGradient></defs>
    <circle cx="90" cy="68" r="58" fill="#f59e0b28"/>
    <circle cx="90" cy="68" r="42" fill="#f59e0b38"/>
    <g fill="#fde68a"><circle cx="36" cy="34" r="3.5"/><circle cx="144" cy="38" r="3"/><circle cx="148" cy="94" r="2.5"/><circle cx="32" cy="96" r="2.5"/></g>
    <path d="M62 34 H118 V58 C118 76 106 88 90 88 C74 88 62 76 62 58 Z" fill="url(#trGold)" stroke="#fef9c3" stroke-width="1.5"/>
    <path d="M62 42 H48 C48 60 55 68 65 68" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
    <path d="M118 42 H132 C132 60 125 68 115 68" fill="none" stroke="#fbbf24" stroke-width="4" stroke-linecap="round"/>
    <rect x="83" y="88" width="14" height="16" fill="#d97706"/>
    <rect x="64" y="104" width="52" height="11" rx="5" fill="url(#trGold)"/>
    <text x="90" y="64" text-anchor="middle" fill="#451a03" font-size="16" font-weight="900">WIN</text>
  </svg>`;
}

function ncRetainArtwork(badge, title, sub) {
  return `<div class="nc-retain-art"><svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="rtBg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#7c2d12"/><stop offset="55%" stop-color="#9a3412"/><stop offset="100%" stop-color="#1e1b4b"/></linearGradient></defs>
    <rect width="340" height="120" fill="url(#rtBg)"/>
    <circle cx="290" cy="24" r="64" fill="#fde68a" opacity=".16"/>
    <rect x="16" y="14" width="128" height="22" rx="11" fill="#fde68a33" stroke="#fde68a88"/>
    <text x="80" y="29" text-anchor="middle" fill="#fef3c7" font-size="10.5" font-weight="700">${badge}</text>
    <text x="16" y="66" fill="#fff" font-size="20" font-weight="800">${title}</text>
    <text x="16" y="92" fill="#fed7aa" font-size="12">${sub}</text>
  </svg></div>`;
}

function ncReadRecords() {
  try {
    const raw = JSON.parse(localStorage.getItem(NC_STORAGE_KEY) || '[]');
    if (Array.isArray(raw)) return raw;
    return raw ? [raw] : [];
  } catch { return []; }
}
function ncSaveRecords(list) {
  try {
    if (list && list.length) localStorage.setItem(NC_STORAGE_KEY, JSON.stringify(list));
    else localStorage.removeItem(NC_STORAGE_KEY);
  } catch {}
}
function ncRecordByRule(ruleId) {
  return ncReadRecords().find(r => r.ruleId === Number(ruleId)) || null;
}
function ncUpsertRecord(rec) {
  const list = ncReadRecords();
  const idx = list.findIndex(r => r.ruleId === rec.ruleId);
  if (idx >= 0) list[idx] = rec; else list.push(rec);
  ncSaveRecords(list);
}
function ncRemoveRecord(ruleId) {
  const list = ncReadRecords().filter(r => r.ruleId !== Number(ruleId));
  ncSaveRecords(list);
}
function ncActive() {
  return (S.ncActiveRuleId && ncRecordByRule(S.ncActiveRuleId)) || ncReadRecords()[0] || null;
}
function ncTimeWindowText(rule) {
  return (rule.checkInStart && rule.checkInEnd) ? `每日 ${rule.checkInStart}–${rule.checkInEnd}` : '全天生效';
}
function ncReturnToChallengeList() {
  while (S.stack.length && ['ncEnroll', 'ncCheckin', 'ncSuccess', 'ncFail', 'challenge'].includes(S.stack[S.stack.length - 1].page)) {
    S.stack.pop();
  }
  S.ncRetainShownOnce = false;
  transitionPage(() => {
    Object.assign(S, { page: 'challenge', modal: '', expanded: false });
    render();
    app.scrollTop = 0;
  }, -1, motionEnabled());
}

function ncEnrollWithSku(skuId, sourceLabel) {
  const sku = NC_SKUS[skuId];
  const rule = sku && NC_RULES[sku.ruleId];
  if (!sku || !rule) return;
  const existed = ncRecordByRule(rule.id);
  if (existed && existed.status === 'ongoing') {
    S.ncActiveRuleId = rule.id;
    S.modal = '';
    toast(`您已报名「${rule.name}」，直接进入打卡页`);
    go('ncCheckin');
    return;
  }
  const record = {
    ruleId: rule.id,
    skuId: sku.id,
    source: sourceLabel || '挑战赛 H5 报名页',
    enrolledAt: Date.now(),
    startedNextDay: false,
    todayReady: false,
    checkedDays: [],
    todayTasks: { report: false, monitor: false, audio: false },
    status: 'ongoing',
    completedAt: 0,
    claimed: false,
    claimedType: '',
    expired: false,
    ticketNo: '',
    memberOrderNo: '',
    nextDayPassed: false
  };
  ncUpsertRecord(record);
  S.ncActiveRuleId = rule.id;
  S.modal = '';
  const totalOngoing = ncReadRecords().filter(r => r.status === 'ongoing').length;
  toast(`支付成功（¥${sku.price}）· 挑战将于次日 00:00 正式开启第 1 天`);
  go('ncCheckin');
}
function ncCheckTodayComplete(rec) {
  const rule = NC_RULES[rec.ruleId];
  if (!rule) return false;
  const needReport = rule.modes.includes('睡眠报告');
  const needMonitor = rule.modes.includes('睡眠监测');
  const needAudio = rule.modes.includes('听音频');
  if (needReport && !rec.todayTasks.report) return false;
  if (needMonitor && !rec.todayTasks.monitor) return false;
  if (needAudio && !rec.todayTasks.audio) return false;
  return true;
}
function ncAdvanceDayIfComplete(rec) {
  const rule = NC_RULES[rec.ruleId];
  if (!rule || rec.status !== 'ongoing' || !rec.startedNextDay || !rec.todayReady) return false;
  const nextDay = rec.checkedDays.length + 1;
  if (nextDay <= rule.totalDays) {
    rec.checkedDays.push(nextDay);
    rec.todayTasks = { report: false, monitor: false, audio: false };
    rec.todayReady = false;
    if (rec.checkedDays.length >= rule.needDays) {
      rec.status = 'success';
      rec.completedAt = Date.now();
      return 'success';
    }
    return 'checked';
  }
  return false;
}
function ncRecordInAppBehavior(kind) {
  const list = ncReadRecords();
  let updatedCount = 0;
  let readyCount = 0;
  list.forEach(rec => {
    if (rec.status !== 'ongoing' || !rec.startedNextDay) return;
    const rule = NC_RULES[rec.ruleId];
    if (!rule) return;
    let touched = false;
    if (kind === 'monitor_and_report') {
      if (rule.modes.includes('睡眠报告') && !rec.todayTasks.report) { rec.todayTasks.report = true; touched = true; }
      if (rule.modes.includes('睡眠监测') && !rec.todayTasks.monitor) { rec.todayTasks.monitor = true; touched = true; }
    } else if (kind === 'audio') {
      if (rule.modes.includes('听音频') && !rec.todayTasks.audio) { rec.todayTasks.audio = true; touched = true; }
    }
    if (!touched) return;
    updatedCount++;
    if (ncCheckTodayComplete(rec)) {
      rec.todayReady = true;
      readyCount++;
    }
  });
  if (!updatedCount) return;
  ncSaveRecords(list);
  if (readyCount > 0) {
    toast(`✓ 站内任务已达标（命中 ${readyCount} 个挑战），请于今日 23:59 前进入打卡页点击「打卡」`);
  } else {
    toast(`✓ 已同步记录至 ${updatedCount} 个进行中的挑战赛进度`);
  }
}

function challenge() {
  const book=S.passport, st=passportStatus(book), joined=S.tab==='正在参加';
  const records = ncReadRecords();
  const ongoingCount = records.filter(r => r.status === 'ongoing').length;
  const ncCards = NC_PAGES.map(pg => {
    const firstSku = NC_SKUS[pg.skus[0]];
    const rule = NC_RULES[firstSku.ruleId];
    const rec = records.find(r => r.ruleId === rule.id);
    const canReEnroll = !!(rec && (rec.status === 'success' || rec.status === 'failed') && rec.nextDayPassed);
    const statusBadge = canReEnroll
      ? '<span class="nc-pill blue">次日可再次报名</span>'
      : rec
        ? (rec.status === 'success' ? '<span class="nc-pill gold">挑战成功 · 待领奖</span>'
          : rec.status === 'failed' ? '<span class="nc-pill red">挑战失败</span>'
          : `<span class="nc-pill teal">进行中 ${rec.checkedDays.length}/${rule.needDays}天</span>`)
        : `<span class="nc-pill blue">${rule.incentiveType}</span>`;
    return `<button class="nc-lobby-card ${rec && !canReEnroll ? 'active-card' : ''}" data-a="ncOpenPage" data-id="${pg.id}">
      <div class="nc-lobby-cover">${ncHeroArtwork(pg)}${statusBadge}</div>
      <div class="nc-lobby-body">
        <div class="nc-lobby-top"><strong>${pg.title}</strong></div>
        <div class="nc-lobby-meta">规则 #${rule.id} · ${rule.modes.join(' + ')} · 打卡时间：${ncTimeWindowText(rule)}</div>
        <div class="nc-lobby-url">${ncPageUrl(pg)}</div>
        <div class="nc-lobby-foot"><span>${pg.skus.length} 个关联 SKU · 支持多挑战并行</span><b>${canReEnroll ? '打开报名 H5（再次挑战） ›' : rec ? '进入固定打卡页 ›' : '打开报名 H5 ›'}</b></div>
      </div>
    </button>`;
  }).join('');

  return `<article class="page challenge-page">${header('挑战赛',true)}
    <div class="nc-section-title"><span>新版挑战赛（可同时参加多个 · 任务共享）</span><small>${ongoingCount ? `进行中 ${ongoingCount} 个` : '支持并行'}</small></div>
    <div class="nc-lobby-list">${ncCards}</div>
    <button class="nc-fullscreen-trigger" data-a="ncOpenFullscreenDemo">
      <span>🎯 演示：从「全屏弹窗」直接拉起挑战赛 SKU 支付</span>
      <b>体验 ›</b>
    </button>
    <div class="nc-section-title" style="margin-top:26px"><span>晚安博物馆（原原型）</span>${B('mcReset','重置演示','mc-map-btn')}</div>
    ${chips(['未报名','正在参加'],S.tab,'mcTab')}
    ${B('mcOpenTrip',`<span class="mc-banner-copy"><small>晚安博物馆</small><strong>21 天早睡挑战</strong>
      <span>${joined?`已收集 ${st.count} / 21 枚邮戳`:'连续打卡 21 天可返 ¥98'}</span>
      <b>${joined?'进入活动':'查看活动'} ›</b></span>
      <span aria-hidden="true" class="mc-banner-art">${cartoonMuseum(museumById.get('palace'))}</span>`,'mc-banner')}
    </article>`;
}

function ncEnroll() {
  const pg = NC_PAGES.find(p => p.id === S.ncPageId) || NC_PAGES[0];
  const selSkuId = (S.ncSkuId && pg.skus.includes(S.ncSkuId)) ? S.ncSkuId : pg.skus[0];
  const sku = NC_SKUS[selSkuId];
  const rule = NC_RULES[sku.ruleId];
  const existed = ncRecordByRule(rule.id);
  const isSameOngoing = !!(existed && existed.status === 'ongoing');

  const skuCards = pg.skus.map((sid, i) => {
    const sk = NC_SKUS[sid];
    const r = NC_RULES[sk.ruleId];
    return `<button class="nc-sku-art-card ${sid === selSkuId ? 'selected' : ''}" style="--nc-accent:${pg.accent}" data-a="ncPickSku" data-id="${sid}">
      ${i === 0 ? '<span class="nc-sku-ribbon">主推返现</span>' : ''}
      <div class="nc-sku-left">
        <span class="nc-sku-radio"></span>
        <div>
          <strong>${sk.name}</strong>
          <small>${sk.tag} · 规则 #${r.id}</small>
        </div>
      </div>
      <div class="nc-sku-price"><b>¥${sk.price}</b><span>${r.incentiveType}</span></div>
    </button>`;
  }).join('');

  return `<article class="page nc-enroll-page">
    <header class="nc-h5-topbar">
      ${B('ncLeaveEnroll',icon('back'),'circle','aria-label="返回挑战赛列表"')}
      <h1>${pg.title}</h1>
      <button class="nc-h5-rule-pill" data-a="ncToggleRuleBox">${S.ncRuleOpen ? '收起规则' : '活动规则'}</button>
    </header>
    <div class="nc-url-strip" title="${ncPageUrl(pg)}">🔗 ${ncPageUrl(pg)}</div>
    <div class="nc-hero-art">${ncHeroArtwork(pg)}</div>
    <div class="nc-enroll-body">
      ${S.ncRuleOpen ? `<div class="nc-detail-box"><h3>📋 活动规则文案（规则 #${rule.id}）</h3><p>${rule.ruleCopy}</p></div>` : ''}
      <div class="nc-section-title" style="margin-top:8px"><span>选择挑战方案（SKU 竖排）</span><small>点击切换不同 SKU</small></div>
      <div class="nc-sku-list">${skuCards}</div>
      <div class="nc-detail-art">${ncDetailArtwork(pg, rule)}</div>
      <div class="nc-detail-box">
        <h3>✨ 活动说明与打卡规则</h3>
        <p>· 打卡方式：${rule.modes.join(' + ')}${rule.monitorMin ? `（监测 ≥ ${rule.monitorMin} 分钟）` : ''}${rule.audioMin ? `（听音频 ≥ ${rule.audioMin} 分钟）` : ''}\n· 挑战周期：统一从报名次日 00:00 起算第 1 天，${rule.totalDays} 天内${rule.continuous ? '连续' : '累计'}打卡 ${rule.needDays} 天\n· 打卡方式：站内完成任务后，须于当日 23:59 前进入打卡页点击「打卡」按钮才算完成（0 点清空）\n· 打卡时间：${ncTimeWindowText(rule)}（监测意外中断统一判本次打卡失败）\n· 达标奖励：挑战成功后 3 天内二选一——领取会员（按所购同 SKU 新建 0 元订单）或 全额退款（自动生单）</p>
      </div>
    </div>
    <div class="nc-fixed-cta">
      <button class="nc-cta-btn" style="background:${pg.btnColor}" data-a="ncStartPay">
        ${isSameOngoing ? '已参加本挑战（点击进入打卡页）' : `¥${sku.price} 立即参与 · 达标享${rule.incentiveType}`}
      </button>
    </div>
  </article>`;
}

function ncCheckin() {
  const rec = ncActive();
  if (!rec) {
    return `<article class="page nc-checkin-page"><header class="toolbar">${B('ncBackLobby',icon('back'),'circle','aria-label="返回挑战赛列表"')}<h1>挑战打卡页</h1></header><div class="empty">当前暂无进行中的挑战赛<br>${B('ncBackLobby','返回挑战赛列表','primary','style="margin-top:16px"')}</div></article>`;
  }
  if (rec.status === 'success') return ncSuccess();
  if (rec.status === 'failed') return ncFail();

  const rule = NC_RULES[rec.ruleId];

  const calCells = Array.from({ length: rule.totalDays }, (_, i) => {
    const dayIdx = i + 1;
    const isDone = rec.checkedDays.includes(dayIdx);
    const isToday = dayIdx === rec.checkedDays.length + 1;
    return `<div class="nc-cal-cell ${isDone ? 'done' : (isToday ? 'today' : '')}">
      <b>第${dayIdx}天</b>
      <span>${isDone ? '✓ 已打' : (isToday ? '今日' : '待打')}</span>
    </div>`;
  }).join('');

  const checkinBtn = !rec.startedNextDay
    ? `<button class="nc-cta-btn" style="background:#334155;margin-top:14px" disabled>明日 00:00 正式开启第 1 天打卡</button>
       <p class="muted" style="text-align:center;font-size:12px;margin:8px 0 0">报名当晚可正常开启睡眠监测，次日起床进入本页即可打第 1 天卡</p>`
    : rec.todayReady
      ? `<button class="nc-cta-btn" style="background:linear-gradient(100deg,#14b8a6,#0ea5e9);margin-top:14px" data-a="ncClickCheckin">✓ 立即打卡（今日有效至 23:59）</button>`
      : `<button class="nc-cta-btn" style="background:#334155;margin-top:14px" disabled>请先在站内完成今日任务后点击打卡</button>
         <p class="muted" style="text-align:center;font-size:12px;margin:8px 0 0">完成任务后须于当日 23:59 前点击本按钮才算打卡成功，0 点清零</p>`;

  return `<article class="page nc-checkin-page">
    <header class="toolbar">
      ${B('ncBackLobby',icon('back'),'circle','aria-label="返回挑战赛列表"')}
      <h1>${rule.name}</h1>
    </header>

    <section class="nc-task-card">
      <h3><span>打卡进度（共 ${rule.totalDays} 天 · 需${rule.continuous ? '连续' : '累计'} ${rule.needDays} 天）</span><small>已打卡 ${rec.checkedDays.length} 天</small></h3>
      <div class="nc-cal-grid">${calCells}</div>
      ${checkinBtn}
    </section>

    <section class="nc-demo-panel">
      <small>⚡ 原型交互快捷演示（也可直接去首页做监测 / 助眠页听音频触发站内达标）</small>
      <div class="nc-demo-btns">
        ${!rec.startedNextDay ? '<button data-a="ncSimStartDay1">模拟到报名次日 00:00（开启第 1 天）</button>' : ''}
        ${rec.startedNextDay ? '<button data-a="ncSimDay">模拟站内完成任务（点亮打卡按钮）</button>' : ''}
        ${rec.startedNextDay ? '<button data-a="ncSimAudioSync">模拟音频播放中实时同步</button>' : ''}
        ${rec.startedNextDay ? '<button data-a="ncSimInterrupt">模拟监测意外中断（判失败）</button>' : ''}
        <button data-a="ncSimWin">一键模拟挑战成功</button>
        <button data-a="ncSimFail">模拟断签/超期失败</button>
        <button data-a="ncClearActive">重置挑战状态</button>
      </div>
    </section>

    <section class="nc-detail-box">
      <h3>📋 活动规则</h3>
      <p>${rule.ruleCopy}</p>
    </section>
  </article>`;
}

function ncSuccess() {
  const rec = ncActive();
  if (!rec) return challenge();
  const rule = NC_RULES[rec.ruleId];
  const sku = NC_SKUS[rec.skuId];

  let actionBlock = '';
  if (rec.claimed) {
    actionBlock = `<div class="nc-ticket-box">
      <b>✓ 奖励已领取（二选一已生效）</b><br>
      ${rec.claimedType === 'member'
        ? `· 已选择「领取会员」：按所购 SKU ${sku.id}（${sku.name}）新建 0 元订单 <b>${rec.memberOrderNo}</b>，会员权益已自动到账`
        : `· 已选择「全额退款」：已自动生成全额退款工单 <b>${rec.ticketNo}</b>（¥${sku.price}，进入后台审核打款）`}
    </div>
    <div style="display:flex;gap:10px;width:100%;margin-top:12px">
      <button class="nc-cta-btn" style="flex:1;background:#334155" disabled>${rec.claimedType === 'member' ? '已领取会员' : '领取会员（已失效）'}</button>
      <button class="nc-cta-btn" style="flex:1;background:#334155" disabled>${rec.claimedType === 'refund' ? '已申请全额退款' : '全额退款（已失效）'}</button>
    </div>`;
  } else if (rec.expired) {
    actionBlock = `<div class="nc-expire-note" style="color:#fca5a5;border-color:#ef444466;background:#ef444422">⏰ 已超过挑战成功后 3 天领奖有效期，奖励已失效</div>
    <div style="display:flex;gap:10px;width:100%;margin-top:12px">
      <button class="nc-cta-btn" style="flex:1;background:#334155" disabled>领取会员（已过期）</button>
      <button class="nc-cta-btn" style="flex:1;background:#334155" disabled>全额退款（已过期）</button>
    </div>`;
  } else {
    actionBlock = `<div class="nc-coupon-card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <span class="nc-pill gold">专属达标奖励 · 二选一</span>
        <small style="color:#fde68a">有效期 3 天</small>
      </div>
      <strong style="display:block;font-size:15px;color:#fff;margin-bottom:4px">方案一：领取会员（按所购 ${sku.name} 新建 0 元订单）</strong>
      <small style="color:#cbd5e1">方案二：全额退款 ¥${sku.price}（自动生成退款工单审核打款）</small>
    </div>
    <div style="display:flex;gap:10px;width:100%;margin-top:12px">
      <button class="nc-cta-btn" style="flex:1;background:linear-gradient(100deg,#f59e0b,#ea580c)" data-a="ncChooseReward" data-type="member">领取会员</button>
      <button class="nc-cta-btn" style="flex:1;background:linear-gradient(100deg,#6366f1,#4f46e5)" data-a="ncChooseReward" data-type="refund">全额退款</button>
    </div>`;
  }

  return `<article class="page nc-result-page">
    <div style="width:100%"><header class="toolbar">${B('ncBackLobby',icon('back'),'circle','aria-label="返回挑战赛列表"')}<h1>挑战成功</h1></header></div>
    <div class="nc-trophy-art">${ncTrophyArtwork(false)}</div>
    <h2 style="font-size:24px;margin:0 0 6px;color:#fef3c7">恭喜挑战成功！</h2>
    <p class="muted" style="margin:0">已完成「${rule.name}」全部打卡目标</p>
    <div class="nc-result-box">
      <div class="nc-result-row"><span>参与 SKU</span><b>${sku.name}（¥${sku.price}）</b></div>
      <div class="nc-result-row"><span>完成进度</span><b>${rec.checkedDays.length} / ${rule.needDays} 天（${rule.continuous ? '连续' : '累计'}）</b></div>
      <div class="nc-result-row"><span>打卡方式</span><b>${rule.modes.join(' + ')}</b></div>
      <div class="nc-result-row"><span>达标奖励</span><b>领取会员 / 全额退款（二选一）</b></div>
    </div>
    ${actionBlock}
    <div class="nc-demo-panel" style="width:100%;margin-top:16px;text-align:left">
      <small>⚡ 原型状态演示</small>
      <div class="nc-demo-btns">
        <button data-a="ncSimNextDay">模拟到次日（可再进 H5 报名）</button>
        ${!rec.claimed && !rec.expired ? '<button data-a="ncSimExpire">模拟超过3天未领（过期）</button>' : ''}
        <button data-a="ncClearActive">结束并回到挑战赛列表</button>
      </div>
    </div>
  </article>`;
}

function ncFail() {
  const rec = ncActive();
  if (!rec) return challenge();
  const rule = NC_RULES[rec.ruleId];
  const sku = NC_SKUS[rec.skuId];
  return `<article class="page nc-result-page fail">
    <div style="width:100%"><header class="toolbar">${B('ncBackLobby',icon('back'),'circle','aria-label="返回挑战赛列表"')}<h1>挑战失败</h1></header></div>
    <div class="nc-trophy-art">${ncTrophyArtwork(true)}</div>
    <h2 style="font-size:22px;margin:0 0 6px">很遗憾，本次挑战未达标</h2>
    <p class="muted" style="margin:0">${rec.failReason || (rule.continuous ? '连续打卡中断且剩余天数不足以完成目标' : '挑战窗口期已结束，未满规定打卡天数')}</p>
    <div class="nc-result-box">
      <div class="nc-result-row"><span>挑战规则</span><b>${rule.name}</b></div>
      <div class="nc-result-row"><span>最终进度</span><b>${rec.checkedDays.length} / ${rule.needDays} 天</b></div>
      <div class="nc-result-row"><span>会员权益</span><b style="color:#5eead4">已购 ${sku.name} 权益继续有效</b></div>
    </div>
    <button class="nc-cta-btn" style="background:linear-gradient(100deg,#6c80ff,#4f46e5)" data-a="ncClearActive">重新参与其他挑战</button>
    <div class="nc-demo-panel" style="width:100%;margin-top:16px;text-align:left">
      <small>⚡ 原型状态演示</small>
      <div class="nc-demo-btns">
        <button data-a="ncSimNextDay">模拟到次日（可再进 H5 报名）</button>
        <button data-a="ncClearActive">重置并回到挑战赛列表</button>
      </div>
    </div>
  </article>`;
}

function museumTrip() {
  const book=S.passport, st=passportStatus(book);
  const preview=S.tab==='未报名';
  const status=st.done?'已完成，请联系客服返还 98 元':st.failed?'挑战已结束，剩余会员权益继续有效':
    st.today?'今晚已打卡':st.day<book.start?'明晚 20:00 开始打卡':'20:00–23:00 开放打卡';
  const navRegions=`<nav class="mc-world-nav" aria-label="快速定位大洲">${Object.keys(boardRegions).map(r=>B('mcRegion',r,'',`data-value="${r}"`)).join('')}</nav>`;
  return `<article class="page challenge-page mc-trip ${preview?(S.peekId?'mc-before inspecting':'mc-before'):''}">
    <section class="mc-board-frame ${S.worldOverview?'overview':''}" aria-label="博物馆旅行棋盘">
      ${museumMap(preview?{...book,entries:[]}:book)}
    </section>
    <div class="mc-trip-head">${header('21 天早睡挑战',true)}
      ${preview?B('mcRules','活动规则','mc-map-btn',`aria-expanded="${!!S.mcRulesOpen}"`):
        B('mcHistory',`<span class="mc-book-icon"><b>21</b></span><small>集章日历</small>`,'mc-log')}
    </div>
    <div class="mc-map-tools">${B('mcOverview',S.worldOverview?'回到近景':'看全图','mc-map-btn')}
      ${B('mcReset','重置演示','mc-map-btn')}</div>
    ${preview?`<footer class="mc-join-dock">${navRegions}
      <section class="mc-admission" aria-label="挑战报名">
        <div class="mc-admission-head"><div><small>晚安博物馆</small><h2>早睡挑战入场券</h2></div>
        ${museumSeal(museumById.get('palace'))}</div>
        <p>每晚为一件展品熄灯。连续集章 21 晚，可联系客服返还 98 元。</p>
        ${S.mcRulesOpen?`<ol class="mc-terms"><li>支付 98 元报名，获得一年会员。</li>
          <li>每晚 20:00–23:00 选择一家新馆，启动睡眠监测即算打卡成功。</li>
          <li>连续完成 21 天可联系客服返还报名费；中断则不返还，两种结果都可继续使用剩余会员时长。</li></ol>`:''}
        <div class="mc-admission-foot"><span><b>¥98</b><small>含一年会员</small></span>
        ${B('mcEnroll',book.demo?'模拟报名':'查看我的挑战','mc-join-button')}</div>
      </section></footer>`:`<footer class="mc-depart">${navRegions}
      <div class="mc-flight-row"><span>${status}</span><small>${book.demo?'演示':'北京'}时间 ${st.clock}</small></div>
      <div class="mc-flight-head"><strong>第 ${st.number} 天</strong><span>已收集 <b>${st.count}</b> / 21 枚邮戳</span></div>
      <progress max="21" value="${st.count}" aria-label="邮戳收集进度"></progress>
    </footer>`}</article>`;
}

function challengeCalendar() {
  const book=S.passport, st=passportStatus(book);
  const cards=Array.from({length:21},(_,i)=>{
    const day=book.start+i, today=day===st.day;
    const entry=book.entries.find(e=>e.day===day);
    const m=entry && museumById.get(entry.id);
    const date=new Date(day*oneDay).toISOString().slice(0,10);
    const label=today?'今日待打卡':day<st.day?'未打卡':'待打卡';
    const minutes=entry?.minutes;
    return `<li class="mc-leaf ${m?'stamped':''}" ${today?'aria-current="date"':''}>
      <div class="mc-dayline"><b>第 ${i+1} 天</b><time datetime="${date}">${today?'今日':date.slice(5).replace('-','/')}</time></div>
      ${m?museumSeal(m):'<span class="mc-empty" aria-hidden="true">☾</span>'}
      <strong>${m?objectByMuseum.get(m.id).name:label}</strong>${m?`<small>${m.name}</small>`:''}${m?`<small>${minutes==null?'睡眠报告待生成':`睡了 ${Math.floor(minutes/60)} 小时 ${minutes%60} 分钟`}</small>`:''}</li>`;
  }).join('');
  return `<article class="page challenge-page mc-calendar-page">${header('集章日历',true)}
    <section class="mc-album"><header class="mc-album-cover">
      <svg class="mc-cover-map" viewBox="1070 150 400 350" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${boardTerrain()}</svg>
      <div><h2>21 天早睡挑战</h2><p>已收集 <b>${st.count}</b> / 21 枚邮戳</p></div>
    </header><ol class="mc-calendar">${cards}</ol>
    <p class="mc-report-note">睡眠时长为原型示例报告数据</p></section></article>`;
}

function stampTool() {
  // 镜头沿章柄轴线看向纸面，只能看到木底座背板、黄铜箍与握柄尾端。
  return `<svg class="mc-stamp-tool" viewBox="0 0 144 144" aria-hidden="true">
    <defs>
      <radialGradient id="mc-knob" cx=".32" cy=".23" r=".83">
        <stop stop-color="#9bc3aa"/><stop offset=".36" stop-color="#649881"/>
        <stop offset=".78" stop-color="#376e62"/><stop offset="1" stop-color="#285649"/>
      </radialGradient>
      <linearGradient id="mc-backplate" x2=".85" y2="1">
        <stop stop-color="#f2d5a0"/><stop offset=".6" stop-color="#cfa470"/><stop offset="1" stop-color="#b88756"/>
      </linearGradient>
    </defs>
    <circle cx="72" cy="72" r="66" fill="#95594a" stroke="#694a3d" stroke-width="2"/>
    <circle cx="72" cy="71" r="62" fill="url(#mc-backplate)" stroke="#956d49" stroke-width="2"/>
    <g fill="none" stroke="#ab8057" stroke-width="1.3" stroke-linecap="round" opacity=".8">
      <path d="M28 48q12-12 26-15m-33 47q10-8 17-10m68-24 9-4m-10 51q12-7 19-10m-67 34q14-12 31-18"/>
      <circle cx="72" cy="71" r="56"/>
    </g>
    <ellipse cx="75" cy="76" rx="29" ry="26" fill="#86684b" opacity=".3"/>
    <circle cx="72" cy="72" r="25" fill="#b38b52" stroke="#8b6a43" stroke-width="2"/>
    <circle cx="72" cy="72" r="21" fill="#e3c78c"/>
    <ellipse cx="73" cy="74" rx="16" ry="18" fill="#355748"/>
    <rect x="37" y="58" width="70" height="29" rx="14" fill="#345b4e" stroke="#395746" stroke-width="1.8"/>
    <rect x="37" y="55" width="69" height="28" rx="14" fill="url(#mc-knob)" stroke="#44705e" stroke-width="1.5"/>
    <path d="M45 65q2-6 10-6h18" fill="none" stroke="#c3d5b8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
}

function stampAlbum() {
  const entries=S.passport.entries, entry=entries[entries.length-1];
  const m=museumById.get(entry.id), item=objectByMuseum.get(entry.id);
  const date=new Date(entry.day*oneDay).toISOString().slice(0,10).replaceAll('-','.');
  const recent=entries.slice(-4,-1);
  return `<article class="page challenge-page night-album-page ${S.museumStampBusy?'inking':''}">
    <div class="night-spread">
      <header class="night-running-head"><span>晚安博物馆 · 集章册</span><time>${date}</time></header>
      <div class="night-index"><b>第 ${entries.length} 夜</b><span>/ 21</span></div>
      <section class="night-impression" aria-label="今日入册">
        <div class="night-postage"><div class="night-print-bed">${museumSeal(m)}${S.museumStampBusy?stampTool():''}</div></div>
        <h2>${item.name}</h2><p>${m.city} · ${m.name}</p>
      </section>
      <div class="night-archive"><h3>此前的收藏</h3>
        ${recent.length?`<ul>${recent.map(e=>`<li>${museumSeal(museumById.get(e.id))}<span>${objectByMuseum.get(e.id).name}</span></li>`).join('')}</ul>`:'<p>从今晚开始，收集你的第一枚晚安邮戳。</p>'}</div>
      <footer class="night-folio" role="status"><span>${S.museumStampBusy?'正在盖章':'已收入集章册'}</span><b>${String(entries.length).padStart(2,'0')} / 21</b></footer>
    </div></article>`;
}

async function revealMuseumStamp(card) {
  const light=card.querySelector('.night-light'), motion=motionEnabled();
  // 展柜底色始终为暗色。只衰减展灯和展品的受光，不淡出整张卡片。
  if (motion) {
    const dim={duration:800,easing:'ease-in-out',fill:'forwards'};
    await Promise.all([
      light.animate([{opacity:1},{opacity:0}],dim).finished,
      card.querySelector('.night-object').animate([
        {filter:'brightness(1) drop-shadow(0 3px 2px #26282966)'},
        {filter:'brightness(.27) drop-shadow(0 3px 2px #26282922)'}
      ],dim).finished
    ]);
  }
  if (S.page!=='museumTrip') return;
  go('stampAlbum');
  app.inert=true;
  const page=app.querySelector('.night-album-page'), tool=page.querySelector('.mc-stamp-tool');
  const print=page.querySelector('.night-print-bed .mc-seal');
  if (motion) {
    const bed=print.parentElement;
    const above={transform:'perspective(600px) translateZ(96px)',filter:'drop-shadow(0 7px 7px #684a3547)'};
    const contact={transform:'perspective(600px) translateZ(0)',filter:'drop-shadow(0 1px 1px #684a3580)'};
    await page.querySelector('.night-spread').animate([
      {opacity:.7,transform:'perspective(900px) rotateY(-12deg)'},{opacity:1,transform:'none'}
    ],{duration:300,endDelay:240,easing:'ease-out'}).finished;
    // 先举章对准，之后单独压实。避免把接触纸面简化成一个一闪而过的关键帧。
    await tool.animate([
      {opacity:0,transform:'perspective(600px) translateZ(138px)'},{opacity:1,...above}
    ],{duration:420,endDelay:130,easing:'ease-out',fill:'forwards'}).finished;
    await tool.animate([above,contact],{duration:360,easing:'ease-in',fill:'forwards'}).finished;
    const pressed={transform:'scale(.983)',boxShadow:'inset 0 0 18px #b29b6950'};
    const flat={transform:'scale(1)',boxShadow:'inset 0 0 0 transparent'};
    await bed.animate([flat,pressed],{duration:110,endDelay:440,easing:'ease-out',fill:'forwards'}).finished;
    // 纸面回弹与抬章同步。墨迹留在原处，不随章柄飞起。
    await Promise.all([
      bed.animate([pressed,flat],{duration:210,easing:'ease-out',fill:'forwards'}).finished,
      tool.animate([{opacity:1,...contact},{opacity:1,...above,offset:.65},
        {opacity:0,transform:'perspective(600px) translateZ(135px)'}],
        {duration:540,easing:'ease-in-out',fill:'forwards'}).finished,
      print.animate([{opacity:0},{opacity:1}],{delay:215,duration:210,fill:'forwards'}).finished
    ]);
  }
  tool.remove(); page.classList.remove('inking');
  page.querySelector('.night-folio span').textContent='已收入集章册';
  await new Promise(resolve=>setTimeout(resolve,motion?850:550));
}

async function stampTonight() {
  if (S.page !== 'museumTrip' || S.tab !== '正在参加' || S.museumStampBusy) return;
  const book = read(passportKey,S.passport), st = passportStatus(book);
  const m = museumById.get(S.peekId);
  S.passport = book;
  if (!m || book.entries.some(e=>e.id===m.id)) {
    render(); toast('请选择一家尚未集章的博物馆'); return;
  }
  if (!st.canStamp) {
    render(); toast(st.today?'今晚已打卡':st.failed?'本期挑战已结束':'请在 20:00–23:00 开始监测'); return;
  }
  if (S.monitorStart) { toast('已有监测正在进行，请结束后再打卡'); return; }
  // 沿用原型的监测启动状态。以启动时刻归属挑战日，盖章动画不影响判定。
  const started = Date.now();
  S.monitorStart = started;
  S.museumStampBusy = true;
  book.entries.push({id:m.id,day:st.day,started,minutes:null});
  save(passportKey,book);
  app.inert=true;
  try {
    await revealMuseumStamp(app.querySelector('.night-case'));
  } finally {
    app.inert=false; S.museumStampBusy=false;
    if (['stampAlbum','museumTrip'].includes(S.page) && S.monitorStart === started) {
      S.peekId = ''; execute('monitor');
    }
  }
}

// 原型没有真实睡眠报告。只在对应的监测结束后写入一份示例报告，
// 不把手机处于监测页的时长当成用户的睡眠时长。
function finishMuseumReport() {
  const book = read(passportKey,null);
  const entry = book?.entries.find(e=>e.started === S.monitorStart && e.minutes == null);
  if (!entry) return;
  entry.minutes = 444;
  save(passportKey,book);
  S.passport = book;
}

function mixes(count){return `<div class="rail">${Array.from({length:count},(_,i)=>`<button class="card mix" data-track="t0-${i%6}"><div class="cover"><i>☂</i><i>♨</i><i>≈</i><i>♬</i></div><strong>${['我的雨夜','午后小憩','山林微风','海边晚安','冬日壁炉','安静时光'][i]}</strong><small>雨声 · 火炉 · 风声</small></button>`).join('')}</div>`}
function mixMore(){return `<button class="card mix mix-more" data-a="favorites" aria-label="查看全部我的混音"><div class="cover"><span class="mix-more-arrow">${icon('chevron')}</span></div><strong>更多混音</strong></button>`}
function mixRows(count){let names=['我的雨夜','午后小憩','山林微风','海边晚安','冬日壁炉','安静时光'];return Array.from({length:count},(_,i)=>`<div class="row-track"><button class="thumb mix-thumb" data-track="t0-${i%6}" aria-label="查看${names[i]}"><span class="mix-thumb-grid"><i></i><i></i><i></i><i></i></span></button><button class="copy" data-track="t0-${i%6}"><strong>${names[i]}</strong><small>雨声 · 火炉 · 风声</small></button>${B('play','▶','play',`data-id="t0-${i%6}" aria-label="播放${names[i]}"`)}</div>`).join('')}
function typeFolder(){
 const title={'助眠冥想':'冥想','钵音疗愈':'钵音','深睡眠脑波':'脑波'}[S.tab];
 return B('h5',`<svg class="folder-layers" viewBox="0 0 360 142" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="folderBack" x2="1" y2="1"><stop stop-color="#596482"/><stop offset="1" stop-color="#3e4f78"/></linearGradient><linearGradient id="folderFace" x1="0" y1="0" x2=".25" y2="1"><stop stop-color="#8b95b0"/><stop offset=".48" stop-color="#6479ad"/><stop offset="1" stop-color="#222e48"/></linearGradient></defs><path d="M32 20V9Q32 2 40 2H91Q98 2 104 8L113 17H314Q325 17 324 27L310 128H46Z" fill="url(#folderBack)" stroke="#9baaca" stroke-opacity=".25"/><path d="M13 18H65Q70 18 75 23L87 31H345Q357 31 353 44L329 128Q327 137 317 137H44Q34 137 31 127L3 32Q0 18 13 18Z" fill="url(#folderFace)" stroke="#c8d3e5" stroke-opacity=".45" stroke-width="1.3"/></svg><strong>什么是${title}？</strong><small>你想了解的都在这里</small><span class="circle">${icon('chevron')}</span>`,'folder',`aria-label="什么是${title}？查看类型介绍"`);
}
const brainSamples=[['2HZ深度放松','brain',44.2,38.06],['8HZ睡前放松','wave',26.8,45.13],['9HZ午间放松','sea',44.2,52.91],['14HZ提高注意力','deep',26.8,60.69],['陪伴你的整晚','music2',44.2,68.43],['感受此刻的宁静','sea',26.8,76.15]];
brainSamples.forEach(([title,art],i)=>tracks.push({id:'brain-demo-'+i,title,art,type:'深睡眠脑波',duration:1800,effect:effects[i%effects.length],paid:'',series:false}));
function brainIntro(){return `<div class="page brain-intro-page"><header class="brain-intro-toolbar">${B('back','‹','circle','aria-label="返回脑波分类"')}</header><div class="brain-intro-art"><img src="assets/brain-intro.png" width="1125" height="9330" alt="深睡眠脑波介绍：脑波与频率、Delta、Theta、Alpha、Beta、组合频率、疗愈频率及使用建议。">${brainSamples.map(([title,art,left,top],i)=>B('play','<span class="sr-only">立即试听：'+title+'</span>','brain-hotspot',`data-id="brain-demo-${i}" style="left:${left}%;top:${top}%" aria-label="立即试听：${title}"`)).join('')}</div></div>`}

function category(){let list=tracks.filter(t=>t.type===S.tab&&!t.series);if(S.tab==='白噪音')return `${section('精选混音',list,true,'',true)}<section class="section"><div class="heading"><h2>自定义混音</h2>${B('favorites','更多 ›','more')}</div>${mixes(6)}</section><section class="section"><h2>白噪音类型</h2>${chips(['课堂','雨声','哄睡','大自然声','城市','沉浸音效','生活之声','动物','电子噪音'],S.noise,'noise')}<div class="noise-grid">${Array.from({length:25},(_,i)=>`<button data-track="t0-${i%6}"><b>${['≈','☂','♧','♬','☁'][i%5]}</b>${S.noise}${i%5?i%5+1:''}</button>`).join('')}</div></section>`;let folder=['助眠冥想','钵音疗愈','深睡眠脑波'].includes(S.tab);if(S.tab==='钵音疗愈')return `${typeFolder()}<section class="section bowl-featured"><div class="heading"><h2>精选钵音</h2></div><div class="grid">${list.map(t=>card(t)).join('')}</div></section>`;return `${folder?typeFolder():''}${groups[S.tab].map((title,i)=>S.tab==='睡前故事'&&i===0?featuredStories():section(title,[...list.slice(i%3),...list.slice(0,i%3)].map((t,j)=>S.tab==='舒眠音乐'&&i===0?{...t,art:['record1','record2','record3'][j%3]}:t),!(S.tab==='舒眠音乐'&&i===0),i===0?(S.tab==='睡前故事'?'story-shelf':S.tab==='舒眠音乐'?'record-section':'portrait-section'):i===1?'wide-section':'compact-section')).join('')}`}
function latestSection(){
  const items=tracks.slice(12,17).map((t,i)=>({...t,art:['newsea','newsand','newwave','sea','wave'][i],releaseDate:['2026-11-01','2026-10-31','2026-10-30','2026-10-29','2026-10-28'][i]}));
  const latestCard=(t,i)=>`<button class="card latest-card" data-track="${t.id}" aria-label="查看${t.title}"><div class="cover">${artwork(t.art)}${i%items.length<2?'<span class="new-badge">new</span>':''}</div><strong>${t.title}</strong><small><time datetime="${t.releaseDate}">${t.releaseDate.slice(5).replace('-','.')} 上新</time> · ${t.type}</small></button>`;
  return `<section class="section latest" aria-label="最近上新"><div class="rail loop" data-count="${items.length}" tabindex="0" aria-label="最近上新，共${items.length}个音频，可左右滑动">${[...items,...items,...items].map(latestCard).join('')}</div><div class="latest-dots" aria-hidden="true">● ○ ○</div></section>`;
}
function audioContent(){return S.tab==='推荐'?`${latestSection()}${nearSection()}${privatePicksSection()}${section('精选音频',tracks.slice(0,6))}${seriesSection()}${effectSection('听你所需')}`:category()}
function audio(){let rec=S.tab==='推荐';return `<div class="page audio-page ${rec?'recommend-page':'star-page'}">${header('助眠音频')}<div class="tabs">${['推荐',...types].map(t=>B('tab',t,S.tab===t?'active':'',`data-value="${t}"`)).join('')}</div><div class="audio-content">${audioContent()}</div></div>${nav('audio')}${S.fromMonitor?B('returnMonitor','☾<br>返回监测','float'):''}`}
function moreIconSvg(key){
  const icons={
    note:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17V6l10-2v11"/><circle cx="6.5" cy="17.5" r="2.5"/><circle cx="16.5" cy="15.5" r="2.5"/></svg>',
    mixer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M5 4v5M5 15v5M12 4v9M12 19v1M19 4v2M19 12v8"/><circle cx="5" cy="12" r="2"/><circle cx="12" cy="16" r="2"/><circle cx="19" cy="9" r="2"/></svg>',
    meditation:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.6" r="2.1"/><path d="M12 7.8c-2.4 0-3.4 1.9-3.4 3.9 0 1.9 1.5 3.2 3.4 3.2s3.4-1.3 3.4-3.2c0-2-1-3.9-3.4-3.9Z"/><path d="M4.2 18.6c2 0 3.3-1.3 4.3-2.7M19.8 18.6c-2 0-3.3-1.3-4.3-2.7"/></svg>',
    music:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l11 2v10"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="17" r="3"/><path d="M9 9l11 2"/></svg>',
    book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h5.5A2.5 2.5 0 0 1 13 6.5V20a2.5 2.5 0 0 0-2.5-2.5H5Z"/><path d="M19 4h-5.5A2.5 2.5 0 0 0 11 6.5V20a2.5 2.5 0 0 1 2.5-2.5H19Z"/></svg>',
    bowl:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11.5h16c0 4.2-2.8 7.5-8 7.5s-8-3.3-8-7.5Z"/><path d="M7 19h10"/><path d="M9 7.4c1-1.4 3-1.4 4 0"/><path d="M10.5 4.6c.8-.8 2.2-.8 3 0"/></svg>',
    wave:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M3 12h1.5M7 12V8.6M7.01 15.4M11 12V5.5M11.01 18.5M15 12V8.6M15.01 15.4M19 12h1.5M9 12h2M13 12h2"/></svg>'
  };
  return icons[key]||icons.note;
}
function moreIconKey(title){
  if(title==='精选音频')return 'note';
  if(title==='精选混音')return 'mixer';
  const map={'助眠冥想':'meditation','舒眠音乐':'music','睡前故事':'book','钵音疗愈':'bowl','深睡眠脑波':'wave'};
  for(const type of ['助眠冥想','舒眠音乐','睡前故事','钵音疗愈','深睡眠脑波']){
    if(title===type||groups[type].includes(title))return map[type];
  }
  return 'note';
}
function morePageCard(t){
  if(typeof t==='string')t=get(t);
  return `<button class="more-card-2" data-track="${t.id}" aria-label="查看${t.title}"><span class="more-card-cover">${artwork(t.art)}<span class="more-card-shade"></span><span class="more-card-copy"><strong>${t.title}</strong><small>${Math.round(t.duration/60)}分钟·${t.effect}</small></span><span class="more-card-play">${icon('play',true)}</span></span></button>`;
}
function morePage(){
  return `<div class="more-page">${B('close','×','circle more-close','aria-label="关闭弹窗"')}<div class="more-hero"><span class="more-icon">${moreIconSvg(moreIconKey(S.moreTitle))}</span><h2>${S.moreTitle}</h2></div><div class="more-grid-2">${S.moreIds.map(morePageCard).join('')}</div></div>`;
}
function openMore(title,ids){clearTimeout(S.recommendTimer);S.loading=false;S.moreTitle=title;S.moreIds=ids;S.modal='more';renderModal()}
function search(){let result=tracks.filter(t=>`${t.title}${t.type}${t.effect}`.includes(S.query));return `<div class="page search-page"><form class="search-form" id="search-form"><div class="search-input-wrap">${icon('search')}<input aria-label="搜索音频" name="q" value="${esc(S.query)}" placeholder="助眠音乐" autocomplete="off" enterkeyhint="search">${B('clearQuery',S.query?'×':'','clear-input','aria-label="清空搜索"')}</div>${B('back','取消','cancel-search')}</form>${S.searched?`<div class="result-count">“${esc(S.query)}” 的搜索结果 · ${result.length} 个音频</div>${result.length?rows(result):'<div class="empty">暂未找到相关音频<br>试试「雨」「冥想」或「快速入睡」</div>'}`:`<section class="search-block search-history"><div class="small-heading"><span>搜索历史</span>${S.searchHistory.length?B('clearHistory','清空历史'):''}</div><div class="search-chips">${S.searchHistory.map(t=>`<span class="history-chip">${B('keyword',esc(t),'history-keyword',`data-value="${esc(t)}"`)}${B('deleteHistory',icon('close'),'history-delete',`data-value="${esc(t)}" aria-label="删除搜索历史：${esc(t)}"`)}</span>`).join('')}</div></section><section class="search-block discovery"><div class="small-heading">搜索发现</div><div class="search-chips">${[['睡前故事','hot'],['提升深睡','new'],['快速入睡','hot']].map(([t,tag])=>B('keyword',`${t}${tag==='hot'?'<sup class="discovery-tag hot">🔥热🔥</sup>':'<sup class="discovery-tag new">new</sup>'}`, 'search-chip',`data-value="${t}"`)).join('')}</div></section>${searchRanks()}`}</div>`}
function intro(){let t=get(S.track);return `<div class="page"><div class="intro-hero">${artwork(t.art)}<div class="toolbar">${B('back','‹','circle','aria-label="返回"')}<div style="flex:1"></div>${B('favorite',S.favs.includes(t.id)?'♥':'♡','circle','aria-label="收藏音频"')}${B('share','↗','circle','aria-label="分享"')}</div>${t.series?'<div class="intro-people"><span class="intro-avatars"><i>&#x1F642;</i><i>&#x1F634;</i><i>&#x1F98A;</i></span>824个人在这里</div>':''}</div><section class="intro-panel">${t.series?`<div class="labels">${t.paid?`<span class="badge">${t.paid}</span>`:`<span class="badge">免费</span>`}<span class="badge">${t.effect}</span><span class="badge">${t.type}</span></div>`:`<div class="labels">${t.paid?`<span class="badge">${t.paid}</span>`:''}<span class="badge">${t.type}</span><span class="badge">${t.effect}</span></div>`}<h1>${t.title}</h1>${t.series?`<div class="description">睡不好，往往不只是困意不足，也可能与身体紧绷、睡前想太多和环境声音有关。<br>计划分三个阶段：先让身体和思绪慢下来，再稳定睡前状态，最后把熟悉的方法逐渐变成自己的睡前流程。<br>每晚完成一项睡前练习，按自己的节奏推进，逐渐找到适合自己的放松方式。</div>`:`<div class="description ${S.expanded?'':'collapsed'}">给今晚留一段安静的时间。${t.title}陪你放慢节奏，让身体与思绪慢慢安定下来。<br>选择一个舒适的姿势，轻轻闭上眼睛，把注意力带回自己的呼吸。不用刻意追求某种状态，只需跟随声音，感受此刻。<br>每晚完成一项睡前练习，按自己的节奏推进，逐渐找到适合自己的放松方式。你可以重复喜欢的段落，将它变成熟悉的睡前仪式。<br>今晚，放下白天的忙碌，好好休息。</div>${B('expand',S.expanded?'收起 ⌃':'展开全部 ⌄','expand')}`}${t.series?`<section class="section course-content"><h2>课程内容 <small>共${t.id==='course'?21:7}节</small></h2>${lessonRows(t)}</section>`:''}${t.series?'':section('相关推荐',tracks.filter(x=>x.type===t.type&&x.id!==t.id).slice(0,4),false)}</section></div>${!t.series?`<div class="fixed-play">${t.paid?B('unlock',`${icon('lock')}解锁内容`,'primary','data-a="unlock"'):B('play','▶ 开始播放','primary',`data-id="${t.id}"`)}</div>`:''}`}
function lessonRows(t){return Array.from({length:t.id==='course'?21:7},(_,i)=>`<div class="lesson-row ${S.page==='player'&&S.episode===i?'current':''}"><span class="lesson-index">${String(i+1).padStart(2,'0')}</span><span class="lesson-thumb">${artwork(t.art)}</span><span class="copy"><strong>${lessons[i%7]}</strong><small>${9+i%4*3}分钟</small></span>${B('lesson',icon('play',true),'lesson-play',`data-episode="${i}" data-id="${t.id}" aria-label="播放第${i+1}节"`)}</div>`).join('')}
const fmt=n=>`${Math.floor(n/60)}:${String(Math.floor(n%60)).padStart(2,'0')}`;
const fmtElapsed=n=>`${String(Math.floor(n/60)).padStart(2,'0')}:${String(Math.floor(n%60)).padStart(2,'0')}`;
function playerFavorite(id) {
  const saved = S.favs.includes(id);
  return B('favorite', saved ? '♥' : '♡', 'circle',
    `aria-label="${saved ? '取消收藏' : '收藏'}" aria-pressed="${saved}"`);
}
function player(){let t=get(S.playerTrack);return `<div class="page player"><div class="player-background"></div><div class="player-shade"></div><header class="toolbar player-toolbar">${B('back','‹','circle','aria-label="返回"')}<div class="player-actions">${playerFavorite(t.id)}${B('switchScene',icon('scene'),'circle','aria-label="换场景" title="换场景"')}${B('share','↗','circle','aria-label="分享"')}</div></header><div class="player-controls"><div class="player-title"><div><small class="scene-category">${t.type}</small><h1>${t.series?lessons[S.episode%7]:t.title}</h1>${t.series?`<small>${t.title} · 第${S.episode+1}节</small>`:''}</div>${B('toggle',icon(S.playing?'pause':'play',!S.playing),'big-play','aria-label="播放或暂停"')}</div><div class="player-progress"><span id="elapsed">${fmt(S.position)}</span><input class="progress" id="progress" aria-label="播放进度" type="range" min="0" max="${duration()}" value="${S.position}" style="--progress:${S.position/duration()*100}%"><span>${fmt(duration())}</span></div><div class="player-tools">${B('settings',`${icon('sliders')}<span>播放设置</span>`)}${t.series?B('playlist',`${icon('list')}<span>播放列表(${t.id==='course'?21:7})</span>`):''}${B('monitor',`${icon('moon')}<span>去睡觉</span>`)}</div></div></div>`}
function collectionContent(){
  const favorites=S.page==='favorites',ids=favorites?S.favs:S.history;
  return ids.length?rows(ids.map(get)):`<div class="empty">${favorites?'♡ 暂无收藏<br>点击音频介绍或播放器的爱心收藏':'◷ 暂无播放记录<br>开始播放后，会自动保存在这里'}</div>`;
}
function collection(){
  return `<div class="page collection-page">${header(S.page==='favorites'?'我的收藏':'历史播放',true)}<div class="library-tabs" role="tablist" aria-label="我的音频" style="--active-tab:${S.page==='history'?1:0}">${[['favorites','我的收藏'],['history','历史播放']].map(([value,label])=>B('collectionTab',label,S.page===value?'active':'',`data-value="${value}" id="library-tab-${value}" role="tab" aria-selected="${S.page===value}" aria-controls="library-panel" tabindex="${S.page===value?0:-1}"`)).join('')}</div><div id="library-panel" role="tabpanel" aria-labelledby="library-tab-${S.page}">${collectionContent()}</div></div>`;
}
function switchCollectionTab(value){
  if(!['history','favorites'].includes(value)||S.page===value)return;
  const direction=value==='history'?1:-1;S.page=value;
  app.querySelector('.toolbar h1').textContent=value==='favorites'?'我的收藏':'历史播放';
  const tabs=app.querySelector('.library-tabs'),panel=$('#library-panel');
  tabs.style.setProperty('--active-tab',value==='history'?1:0);
  tabs.querySelectorAll('[role="tab"]').forEach(button=>{const selected=button.dataset.value===value;button.classList.toggle('active',selected);button.setAttribute('aria-selected',selected);button.tabIndex=selected?0:-1});
  panel.setAttribute('aria-labelledby',`library-tab-${value}`);panel.innerHTML=collectionContent();app.scrollTop=0;
  animateContent(panel,direction,12,320);
}
function monitorDuration(seconds){const n=Math.max(0,Math.floor(seconds));return n<60?`已监测${n}秒`:n<3600?`已监测${Math.floor(n/60)}分钟`:`已监测${Math.floor(n/3600)}小时${Math.floor(n%3600/60)}分钟`}
function alarmLabel(){return S.alarmKind==='关闭'?'闹钟已关闭':`${S.alarmKind} ${S.alarmTime.replace(/^0(?=\d:)/,'')}`}
function monitor(){
 return `<div class="page monitor-page star-page"><div class="monitor-meteors" aria-hidden="true"></div><section class="monitor-summary" aria-label="睡眠监测"><div class="monitor-clock" id="monitor-clock">${new Date().toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false})}</div>${B('alarm',alarmLabel(),'monitor-alarm')}<p id="monitor-time">${monitorDuration((Date.now()-S.monitorStart)/1000)}</p></section><div class="monitor-carousel rail" aria-label="今日专属推荐音频">${[todayPicks()[0].id].map(id=>{const t=get(id),active=S.playerTrack===t.id,pos=active?S.position:0;return `<article class="monitor-audio ${active?'current':''}" data-monitor-id="${id}"><div class="monitor-cover">${artwork(t.art)}</div><div class="monitor-card-shade"></div><span class="monitor-ribbon">${t.paid||'免费'}</span><div class="monitor-card-title"><small>今日专属推荐</small><h2>${t.title}</h2><p>ⓘ 为你推荐了一段适合睡前聆听的助眠音频</p></div>${B('monitorPlay',`<span>${active&&S.playing?'暂停':'播放'}</span>${icon(active&&S.playing?'pause':'play',!(active&&S.playing))}`,'monitor-play',`data-id="${id}" aria-label="${active&&S.playing?'暂停':'播放'}${t.title}"`)}<div class="monitor-track-time"><span data-monitor-elapsed="${id}">${fmtElapsed(active?pos:0)}</span><span>${fmt(t.duration)}</span></div><div class="monitor-track-progress"><i data-monitor-progress="${id}" style="width:${active?pos/t.duration*100:0}%"></i></div><footer>${B('monitorTimer',`${icon('timer')}<span>${S.timer?'定时 '+S.timer+'分钟':'定时播放'}</span>`)}${B('monitorAudio',`${icon('list')}<span>更多音频</span>`)}</footer></article>`}).join('')}</div><div class="monitor-exit-area">${B('endMonitor','退出','monitor-exit')}<p class="analysis-line">睡眠分析中<span class="analysis-dots">…</span></p></div><div class="monitor-noise"><svg viewBox="0 0 402 22" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="noise-line"><stop stop-color="#81dce7"/><stop offset="1" stop-color="#9ee773"/></linearGradient></defs><path d="M0 12 Q40 13 75 12 T150 11 T225 12 T300 13 T402 12" fill="none" stroke="url(#noise-line)" stroke-width="2"/></svg><small>当前环境噪音61分贝 可能会影响睡眠质量</small></div></div>`;
}

function featuredStories(){
 const all=tracks.filter(t=>t.type==='睡前故事'),list=all.slice(S.storyBatch%2*3,S.storyBatch%2*3+3);
 return `<section class="section featured-stories"><div class="heading"><h2>⭐ 精选故事</h2>${B('storyRefresh','换一批 '+icon('refresh'),'more')}</div><div class="book-shelf">${list.map(t=>`<button class="story-book" data-track="${t.id}" aria-label="查看${t.title}">${artwork(t.art)}<span class="book-label"><strong>${t.title}</strong><small>${Math.round(t.duration/60)}分钟</small></span></button>`).join('')}<i class="shelf-glass" aria-hidden="true"></i></div></section>`;
}
function openAudio(id){if(get(id).type==='白噪音')play(id);else go('intro',{track:id})}
function buildFolderStage(folderEl,fr,pr){
  const stage=document.createElement('div');
  stage.className='h5-stage';
  stage.style.cssText='position:absolute;inset:0;z-index:24;pointer-events:none;overflow:hidden';
  const wrap=document.createElement('div');
  wrap.className='h5-folder';
  wrap.style.cssText=`position:absolute;left:${fr.left-pr.left}px;top:${fr.top-pr.top}px;width:${fr.width}px;height:${fr.height}px;perspective:1100px;z-index:5`;
  const cloneH5=folderEl.cloneNode(true);
  cloneH5.removeAttribute('aria-label');
  cloneH5.setAttribute('aria-hidden','true');
  cloneH5.style.cssText='position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;pointer-events:none';
  const svg=cloneH5.querySelector('svg.folder-layers');
  let faceSvg=null;
  if(svg){
    const faceCandidate=svg.cloneNode(true);
    const facePaths=faceCandidate.querySelectorAll(':scope > path');
    if(facePaths.length>1){facePaths[0].remove();faceSvg=faceCandidate;}
    const backPaths=svg.querySelectorAll(':scope > path');
    for(let i=1;i<backPaths.length;i++)backPaths[i].remove();
    svg.style.cssText='position:absolute;inset:0;width:100%;height:100%';
  }
  const face=document.createElement('div');
  face.className='h5-face';
  face.style.cssText='position:absolute;inset:0;transform-origin:center bottom;backface-visibility:hidden;will-change:transform;z-index:2';
  if(faceSvg){faceSvg.style.cssText='position:absolute;inset:0;width:100%;height:100%';face.appendChild(faceSvg)}
  [...cloneH5.children].forEach(child=>{if(child!==svg)face.appendChild(child)});
  cloneH5.appendChild(face);
  wrap.appendChild(cloneH5);
  stage.appendChild(wrap);
  $('#phone').appendChild(stage);
  return {stage,wrap,face,clone:cloneH5};
}
function openBrainH5(el){
  if(!el||!motionEnabled()){go('brainIntro');return}
  if(document.querySelector('.h5-stage'))return;
  const folderEl=el.closest('.folder')||el;
  const phone=$('#phone'),pr=phone.getBoundingClientRect();
  const fr=folderEl.getBoundingClientRect();
  const {stage,clone,face}=buildFolderStage(folderEl,fr,pr);
  const backdrop=clonePageLeaving('.bottom,.float');
  if(backdrop)backdrop.querySelectorAll('.folder').forEach(el=>{el.style.visibility='hidden'});
  resetRecommendModule();clearRecommendation();
  S.stack.push(snapshot());
  Object.assign(S,{page:'brainIntro',modal:'',expanded:false,fromMonitor:false});
  render();app.scrollTop=0;
  const page=app.querySelector('.brain-intro-page');
  if(!page){stage.remove();if(backdrop)backdrop.remove();return}
  page.style.visibility='hidden';
  const pw=pr.width,ph=pr.height;
  const w0=Math.round(fr.width*0.58),h0=Math.round(fr.height*0.92);
  const x0=Math.round((fr.width-w0)/2),y0=Math.round(fr.height-h0-6);
  // 白纸：H5 尚未加载，纸面为纯白；从文件夹里抽出后放大，直到铺满全屏
  const paper=document.createElement('div');
  paper.className='h5-paper';
  paper.style.cssText=`position:absolute;left:${x0}px;top:${y0}px;width:${w0}px;height:${h0}px;border-radius:14px;overflow:hidden;background:#fff;z-index:1;box-shadow:0 22px 60px #000000a6,0 0 0 1px #ffffff12;opacity:0`;
  clone.appendChild(paper);
  face.animate([{transform:'perspective(1100px) rotateX(0deg)',opacity:1,offset:0},{transform:'perspective(1100px) rotateX(58deg)',opacity:1,offset:.6},{transform:'perspective(1100px) rotateX(78deg)',opacity:0,offset:1}],{duration:440,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards',delay:20});
  const paperAnim=paper.animate([
    {left:`${x0}px`,top:`${y0}px`,width:`${w0}px`,height:`${h0}px`,borderRadius:'14px',opacity:0,transform:'rotate(-6deg)',easing:'ease-out',offset:0},
    {opacity:1,offset:.08},
    {left:`${x0}px`,top:`${y0-h0*0.55}px`,width:`${w0}px`,height:`${h0}px`,borderRadius:'14px',transform:'rotate(-6deg)',easing:'ease-out',offset:.2},
    {left:`${x0-8}px`,top:`${y0-h0*1.18}px`,width:`${w0*1.04}px`,height:`${h0*1.04}px`,borderRadius:'14px',transform:'rotate(-4deg)',easing:'cubic-bezier(.2,.8,.2,1)',offset:.36},
    {left:`${-Math.round(fr.left-pr.left)}px`,top:`${-Math.round(fr.top-pr.top)}px`,width:`${pw}px`,height:`${ph}px`,borderRadius:'0px',opacity:1,transform:'rotate(0deg)',offset:1}
  ],{duration:820,delay:240,fill:'both'});
  setTimeout(()=>{paper.style.zIndex='3'},420);
  // 纸铺满全屏 = 开始加载 H5；白屏保持 H5_LOAD_MS，随后 H5 内容淡入、白纸淡出
  paperAnim.finished.catch(()=>{}).then(()=>{
    // 纸已铺满、完全遮住下层：撤掉离场页，并隐藏文件夹外壳，只留白纸
    if(backdrop)backdrop.remove();
    [...clone.children].forEach(c=>{if(c!==paper)c.style.display='none'});
    setTimeout(()=>{
      if(!stage.isConnected)return;
      page.style.opacity='0';
      page.style.visibility='';
      page.animate([{opacity:0},{opacity:1}],{duration:260,easing:'ease-out',fill:'both'});
      const out=paper.animate([{opacity:1},{opacity:0}],{duration:260,easing:'ease-out',fill:'forwards'});
      out.finished.catch(()=>{}).then(()=>{page.style.opacity='';stage.remove();if(backdrop)backdrop.remove()});
    },H5_LOAD_MS);
  });
  setTimeout(()=>{if(stage.isConnected){page.style.opacity='';page.style.visibility='';stage.remove();if(backdrop)backdrop.remove()}},H5_LOAD_MS+2600);
}
function closeBrainH5(){
  if(document.querySelector('.h5-stage'))return;
  if(!motionEnabled()){back();return}
  const phone=$('#phone'),pr=phone.getBoundingClientRect();
  const cur=app.querySelector('.brain-intro-page');
  if(!cur){back();return}
  const pageClone=cur.cloneNode(true);
  const prev=S.stack[S.stack.length-1];
  S.stack.pop();Object.assign(S,prev);render();app.scrollTop=prev.scroll||0;
  app.querySelectorAll('.rail,.tabs,.chips').forEach((el,i)=>el.scrollLeft=prev.rails?prev.rails[i]||0:0);
  const folderEl=app.querySelector('.folder');
  if(!folderEl){return}
  const fr=folderEl.getBoundingClientRect();
  const {stage,clone,face}=buildFolderStage(folderEl,fr,pr);
  face.style.transform='perspective(1100px) rotateX(78deg)';
  const pw=pr.width,ph=pr.height;
  const w0=Math.round(fr.width*0.58),h0=Math.round(fr.height*0.92),s0=w0/pw;
  const x0=Math.round((fr.width-w0)/2),y0=Math.round(fr.height-h0-6);
  const paper=document.createElement('div');
  paper.className='h5-paper';
  paper.style.cssText=`position:absolute;left:${-Math.round(fr.left-pr.left)}px;top:${-Math.round(fr.top-pr.top)}px;width:${pw}px;height:${ph}px;border-radius:0;overflow:hidden;background:#030308;z-index:3;box-shadow:0 18px 44px #0007`;
  const inner=pageClone;
  inner.removeAttribute('id');
  inner.style.cssText=`position:absolute;left:0;top:0;width:${pw}px;transform-origin:top left;transform:scale(1)`;
  paper.appendChild(inner);
  clone.appendChild(paper);
  paper.animate([
    {left:`${-Math.round(fr.left-pr.left)}px`,top:`${-Math.round(fr.top-pr.top)}px`,width:`${pw}px`,height:`${ph}px`,borderRadius:'0px',transform:'rotate(0deg)',easing:'cubic-bezier(.4,0,.2,1)'},
    {left:`${x0-10}px`,top:`${y0-h0*1.1}px`,width:`${w0*1.08}px`,height:`${h0*1.08}px`,borderRadius:'14px',transform:'rotate(-4deg)',easing:'ease-in',offset:.62},
    {left:`${x0}px`,top:`${y0}px`,width:`${w0}px`,height:`${h0}px`,borderRadius:'14px',transform:'rotate(-5deg)'}
  ],{duration:780,fill:'forwards'});
  inner.animate([{transform:'scale(1)'},{transform:`scale(${s0})`}],{duration:780,easing:'cubic-bezier(.4,0,.2,1)',fill:'forwards'});
  setTimeout(()=>{paper.style.zIndex='1'},1080);
  setTimeout(()=>{
    face.style.opacity='0';const closeAnim=face.animate([{transform:'perspective(1100px) rotateX(78deg)',opacity:0,offset:0},{transform:'perspective(1100px) rotateX(58deg)',opacity:1,offset:.4},{transform:'perspective(1100px) rotateX(0deg)',opacity:1,offset:1}],{duration:400,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards'});
    closeAnim.finished.catch(()=>{}).then(()=>stage.remove());
    setTimeout(()=>stage.remove(),1000);
  },1000);
}
function openStory(id,el){
  if(!el||!motionEnabled()){openAudio(id);return}
  const t=get(id);
  const phone=$('#phone'),pr=phone.getBoundingClientRect();
  const srcEl=el.querySelector('.art')||el;
  const sr=srcEl.getBoundingClientRect();
  const stage=document.createElement('div');
  stage.className='story-stage';
  stage.style.cssText='position:absolute;inset:0;z-index:24;pointer-events:none;overflow:hidden';
  const backdrop=clonePageLeaving('.bottom,.float');
  if(backdrop)backdrop.querySelectorAll('.story-book').forEach(b=>{if(b.dataset.track===id)b.style.visibility='hidden'});
  const coverWrap=document.createElement('div');
  coverWrap.style.cssText=`position:absolute;left:${sr.left-pr.left}px;top:${sr.top-pr.top}px;width:${sr.width}px;height:${sr.height}px;perspective:1100px;z-index:5`;
  const cover=el.cloneNode(true);
  cover.removeAttribute('data-track');
  cover.setAttribute('aria-hidden','true');
  cover.style.cssText='position:absolute;inset:0;width:100%;height:100%;margin:0;padding:0;pointer-events:none;transform-origin:left center;backface-visibility:hidden;border-radius:6px;overflow:hidden;will-change:transform';
  coverWrap.appendChild(cover);
  stage.appendChild(coverWrap);
  phone.appendChild(stage);
  resetRecommendModule();clearRecommendation();
  app.querySelectorAll('.page,.audio-content,#library-panel').forEach(x=>x.getAnimations().forEach(a=>a.cancel()));
  S.stack.push(snapshot());
  Object.assign(S,{page:'intro',track:id,modal:'',expanded:false,fromMonitor:false});
  render();app.scrollTop=0;
  const page=app.querySelector('.page');
  if(!page){stage.remove();if(backdrop)backdrop.remove();return}
  page.style.visibility='hidden';
  const fixed=app.querySelector('.fixed-play');
  if(fixed)fixed.style.opacity='0';
  const pw=pr.width,ph=pr.height;
  const w0=Math.max(64,Math.round(sr.width*0.86)),h0=Math.max(96,Math.round(sr.height*0.9)),s0=w0/pw;
  const x0=Math.round(sr.left-pr.left+(sr.width-w0)/2),y0=Math.round(sr.top-pr.top+(sr.height-h0)/2);
  const paper=document.createElement('div');
  paper.className='story-paper';
  paper.style.cssText=`position:absolute;left:${x0}px;top:${y0}px;width:${w0}px;height:${h0}px;border-radius:8px;overflow:hidden;background:#020713;z-index:3;box-shadow:0 18px 44px #000000a6;opacity:0`;
  const inner=page.cloneNode(true);
  inner.removeAttribute('id');
  inner.style.cssText=`position:absolute;left:0;top:0;width:${pw}px;transform-origin:top left;transform:scale(${s0})`;
  paper.appendChild(inner);
  if(fixed){
    const cta=fixed.cloneNode(true);
    cta.removeAttribute('id');
    cta.style.cssText=`position:absolute;left:0;right:0;bottom:0;width:${pw}px;transform-origin:left bottom;transform:scale(${s0})`;
    paper.appendChild(cta);
    cta.animate([{transform:`scale(${s0})`},{transform:'scale(1)'}],{duration:820,delay:190,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
  }
  stage.appendChild(paper);
  cover.animate([{transform:'perspective(1100px) rotateY(0deg)'},{transform:'perspective(1100px) rotateY(-118deg)'}],{duration:560,easing:'cubic-bezier(.3,.7,.2,1)',fill:'forwards',delay:30});
  const paperAnim=paper.animate([
    {left:`${x0}px`,top:`${y0}px`,width:`${w0}px`,height:`${h0}px`,borderRadius:'8px',opacity:0,transform:'rotate(-4deg)',easing:'ease-out',offset:0},
    {opacity:1,offset:.1},
    {left:`${x0-6}px`,top:`${y0-16}px`,width:`${w0*1.05}px`,height:`${h0*1.05}px`,borderRadius:'8px',transform:'rotate(-2deg)',easing:'ease-out',offset:.22},
    {left:`${x0-Math.round(w0*0.05)}px`,top:`${y0-30}px`,width:`${w0*1.12}px`,height:`${h0*1.12}px`,borderRadius:'8px',transform:'rotate(-1deg)',easing:'cubic-bezier(.2,.8,.2,1)',offset:.34},
    {left:'0px',top:'0px',width:`${pw}px`,height:`${ph}px`,borderRadius:'0px',opacity:1,transform:'rotate(0deg)',offset:1}
  ],{duration:820,delay:190,fill:'both'});
  inner.animate([{transform:`scale(${s0})`},{transform:'scale(1)'}],{duration:820,delay:190,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both'});
  setTimeout(()=>{paper.style.zIndex='6'},520);
  const finishStory=()=>{
    if(!stage.isConnected)return;
    page.style.visibility='';
    if(fixed){fixed.style.opacity='';fixed.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'})}
    stage.remove();
    if(backdrop)backdrop.remove();
  };
  paperAnim.finished.catch(()=>{}).then(finishStory);
  setTimeout(finishStory,2800);
}
function renderNoiseBar(){
 let bar=$('#noise-player');if(!bar){bar=document.createElement('div');bar.id='noise-player';$('#phone').append(bar)}
 const show=S.miniNoise&&S.page!=='player'&&S.page!=='monitor';bar.hidden=!show;$('#phone').classList.toggle('has-noise-bar',show);
 if(!show){bar.innerHTML='';return}
 const t=get(S.playerTrack);bar.classList.toggle('above-nav',!!app.querySelector('.bottom')&&!S.modal);bar.classList.toggle('above-fixed',!!app.querySelector('.fixed-play'));
 bar.innerHTML=`<button class="noise-open" data-a="openPlayer" aria-label="打开播放器"><span class="noise-thumb">${artwork(t.art)}</span><span class="noise-copy"><strong>${t.title}</strong><small>${S.playing?'正在播放':'已暂停'} · ${t.type}</small></span></button>${B('toggle',icon(S.playing?'pause':'play',!S.playing),'noise-toggle',`aria-label="${S.playing?'暂停':'播放'}"`)}${B('stopNoise',icon('close'),'noise-stop','aria-label="关闭播放条"')}`;
}
function returnToMonitor(){
 resetRecommendModule();clearRecommendation();
 const index=S.stack.findIndex(item=>item.page==='monitor');
 const origin=index>=0?S.stack[index]:null;
 if(index>=0)S.stack=S.stack.slice(0,index);
 transitionPage(()=>{if(origin)Object.assign(S,origin);Object.assign(S,{page:'monitor',modal:'',fromMonitor:false});render();app.scrollTop=origin?.scroll||0},-1);
}
function railMore(action,label){return B(action,`<span>${icon('chevron')}</span><strong>${label}</strong>`,'rail-more')}

function todayPicks(){return tracks.slice(30,34)}
function monitorPickCard(t){
  return `<button class="monitor-pick" data-track="${t.id}" aria-label="查看${t.title}"><span class="monitor-pick-cover">${artwork(t.art)}<span class="monitor-pick-tags"><span class="monitor-pick-tag">${icon('moon')}监测到你昨日深睡偏少</span><span class="monitor-pick-tag">↗ 为你推荐专属提高深睡的睡眠音频</span></span><span class="monitor-pick-play">${icon('play',true)}</span></span><span class="monitor-pick-title"><i>✦</i>${t.title}<i>✦</i></span><span class="monitor-pick-meta">${Math.round(t.duration/60)}分钟·${t.effect}</span></button>`;
}
function nearSection(){
  const tab=S.nearTab==='favorites'?'favorites':'recent';
  const ids=(tab==='favorites'?S.favs:S.history).filter(id=>tracks.some(t=>t.id===id)).slice(0,5);
  const items=ids.map(get);
  return `<section class="section near-section"><div class="heading near-heading"><div class="near-tabs" role="tablist">${[['recent','最近'],['favorites','收藏']].map(([v,l])=>B('nearTab',l,tab===v?'active':'',`data-value="${v}" role="tab" aria-selected="${tab===v}"`)).join('')}</div></div><div class="rail near-rail">${items.map(t=>`<button class="near-card" data-track="${t.id}"><span class="near-thumb">${artwork(t.art)}</span><span class="near-copy"><strong>${t.title}</strong><small>${trackMeta(t)}</small></span></button>`).join('')}<button class="near-card near-more" data-a="${tab==='favorites'?'favorites':'history'}" aria-label="查看全部${tab==='favorites'?'收藏':'最近播放'}"><span class="near-more-arrow">${icon('chevron')}</span><strong>更多</strong></button></div>${items.length?'':'<p class="near-empty">'+(tab==='favorites'?'还没有收藏的音频':'还没有播放记录')+'</p>'}</section>`;
}
function updateNear(scope){replaceSection(scope,'.near-section',nearSection())}
function startRecommendation(scope){
  clearTimeout(S.recommendTimer);
  const sleepLabel=S.filterSleep,typeLabel=S.filterType;
  S.loading=true;updateRecommender(scope);
  S.recommendTimer=setTimeout(()=>{
    const typeMap={'白噪音':'白噪音','舒眠音乐':'舒眠音乐','睡前故事':'睡前故事','钵音':'钵音疗愈','脑波':'深睡眠脑波','冥想':'助眠冥想','不限':'不限'};
    const effectMap={'快速入睡':'快速入睡','提高深睡':'提升深睡','舒缓心绪':'舒缓心绪','屏蔽杂音':'遮蔽杂音','放松身体':'放松身体','陪伴入眠':'陪伴入眠','专注':'专注'};
    const type=typeMap[typeLabel]||'不限';
    const effect=effectMap[sleepLabel];
    let pool=tracks.filter(t=>!t.series&&(type==='不限'||t.type===type));
    if(effect)pool.sort((a,b)=>Number(b.effect===effect)-Number(a.effect===effect));
    S.resultType=typeLabel;S.resultSleep=sleepLabel;
    S.recommended=pool.slice(0,3).map(t=>t.id);S.recommendIndex=0;S.loading=false;
    updateRecommender(scope);
  },1000);
}
function monitorSheet(){
 return `<section class="section today-picks"><div class="heading"><h2>今日专属推荐</h2></div><div class="rail today-rail">${todayPicks().slice(0,4).map(monitorPickCard).join('')}</div></section>${nearSection()}${privatePicksSection()}${effectSection('听你所需')}<section class="section monitor-categories"><h2>更多内容</h2><div class="rail">${types.map((type,i)=>`<button class="category-tile" data-a="monitorCategory" data-value="${type}">${artwork(keys[i][0])}<span><strong>${type}</strong><small>${tracks.filter(t=>t.type===type&&!t.series).length}个音频</small><i>⌄</i></span></button>`).join('')}</div></section>`;
}

function renderModal(){renderNoiseBar();const entering=!!S.modal&&modal.dataset.kind!==S.modal;modal.dataset.kind=S.modal;app.inert=!!S.modal;if(!S.modal){modal.innerHTML='';return}let title='',body='',full=false,t=get(S.playerTrack);if(S.modal==='more'){title='';body=morePage();full=true}else if(S.modal==='monitorAudio'){body=monitorSheet();full=true}else if(S.modal==='monitorTimer'){title='定时播放';body=`<p class="muted">时间到后停止音频，睡眠监测继续。</p>${chips(['关闭','15','30','45','60','自定义'],S.timer?String(S.timer):'关闭','timer')}${S.customTimer?'<form id="timer-form" class="custom-time"><input aria-label="自定义分钟" type="number" name="minutes" min="61" max="1440" placeholder="61–1440分钟" required><button type="submit">确定</button></form>':''}` }else if(S.modal==='settings'){title='播放设置';body=`<h3>播放模式</h3>${chips(['单曲一次','单曲循环',...(t.series?['列表一次','列表循环']:[])],S.mode,'mode')}<h3>定时关闭</h3>${chips(['关闭','15','30','45','60','自定义'],S.timer?String(S.timer):'关闭','timer')}${S.customTimer?'<form id="timer-form" class="custom-time"><input aria-label="自定义分钟" type="number" name="minutes" min="61" max="1440" placeholder="61–1440分钟" required><button type="submit">确定</button></form>':''}<p class="muted">${S.timer?'将在 '+S.timer+' 分钟后停止播放':'未设置定时关闭'}</p>`}else if(S.modal==='playlist'){title='播放列表 · '+(t.id==='course'?21:7)+'个音频';body=lessonRows(t)}else if(S.modal==='h5'){title='什么是'+S.tab+'？';body='<div class="empty">类型介绍 H5 尚未完成<br>此处保留页面入口</div>'}else if(S.modal==='alarm'){title='闹钟设置';body=`${chips(['闹钟','任务闹钟','智能闹钟','关闭'],S.alarmKind,'alarmKind')}<form id="alarm-form"><label for="alarm-time">响铃时间</label><input id="alarm-time" name="alarmTime" type="time" value="${S.alarmTime}" required ${S.alarmKind==='关闭'?'disabled':''}>${B('saveAlarm','保存','primary')}</form>`}else if(S.modal==='ncPay'){const sk=NC_SKUS[S.ncPaySkuId||'5198'],rl=NC_RULES[sk.ruleId];title='确认报名支付';body=`<div class="nc-retain-card"><strong>${sk.name} · ¥${sk.price}</strong><p>绑定挑战规则 #${rl.id}（${rl.totalDays}天${rl.continuous?'连续':'累计'}打卡${rl.needDays}天）<br>支付成功后自动进入固定打卡页，报名前行为不计入打卡。</p></div><div style="display:flex;gap:10px;margin-top:16px">${B('ncCancelPay','取消支付','mc-map-btn','style="flex:1;padding:12px;border-radius:20px;text-align:center"')}${B('ncConfirmPay','确认支付 ¥'+sk.price,'primary','style="flex:1"')}</div>`}else if(S.modal==='ncCancelRetain'){const sk=NC_SKUS[S.ncPaySkuId||'5198'];title='真的要放弃挑战机会吗？';body=`${ncRetainArtwork('取消挽留 · 取消支付触发','达标即可享专属奖励','完成打卡就能领福利，现在继续立省到底')}<div class="nc-retain-card"><strong>${sk.name} · ¥${sk.price}</strong><p>立即完成支付即可激活挑战并解锁会员权益。</p></div><div style="display:flex;gap:10px;margin-top:16px">${B('close','残忍离开','mc-map-btn','style="flex:1;padding:12px;border-radius:20px;text-align:center"')}${B('ncConfirmPay','继续支付 ¥'+sk.price,'primary','style="flex:1"')}</div>`}else if(S.modal==='ncCloseRetain'){const pg=NC_PAGES.find(p=>p.id===S.ncPageId)||NC_PAGES[0],sk=NC_SKUS[S.ncSkuId||pg.skus[0]];title='等等，福利即将失效';body=`${ncRetainArtwork('关闭挽留 · 退出页面触发',pg.title,'退出将错失本次打卡返现/赠会员名额')}<div class="nc-retain-card"><strong>${sk.name} · ¥${sk.price}</strong><p>确定要放弃参与本次挑战吗？</p></div><div style="display:flex;gap:10px;margin-top:16px">${B('ncForceLeave','确认退出','mc-map-btn','style="flex:1;padding:12px;border-radius:20px;text-align:center"')}${B('ncStartPay','立即报名 ¥'+sk.price,'primary','style="flex:1"')}</div>`}else if(S.modal==='ncFullscreenDemo'){const sk=NC_SKUS['5169'],rl=NC_RULES[sk.ruleId];title='全屏弹窗（直接拉起挑战赛 SKU）';body=`<div class="nc-hero-card" style="background:linear-gradient(135deg,#4f46e5,#0ea5e9);margin-bottom:12px"><small>站内全屏弹窗 · 不经 H5 报名页</small><h2>${rl.name}</h2><p>直接拉起 SKU ${sk.id}（¥${sk.price}），支付后自动读取关联规则 #${rl.id} 进入固定打卡页！</p></div>${B('ncFullscreenPay','¥'+sk.price+' 立即拉起支付（全屏直购）','primary')}`}else if(S.modal==='ncConfirmReward'){const rec=ncActive(),sk=rec&&NC_SKUS[rec.skuId],isMember=S.ncPendingRewardType==='member';title=isMember?'确认领取会员？':'确认申请全额退款？';body=`<div class="nc-retain-card"><strong>${isMember?`领取同款会员：${sk?.name||''}`:`全额退款：¥${sk?.price||0}`}</strong><p>${isMember?`确认后将按您下单的 SKU ${sk?.id||''} 新建一笔 0 元订单直接发放会员权益。`:`确认后将自动生成一条退款工单进入后台审核并原路退回报名费。`}<br><b style="color:#fde68a">注意：「领取会员」与「全额退款」为二选一，确认后不可更改！</b></p></div><div style="display:flex;gap:10px;margin-top:16px">${B('close','再想想','mc-map-btn','style="flex:1;padding:12px;border-radius:20px;text-align:center"')}${B('ncConfirmReward',isMember?'确认领取会员':'确认全额退款','primary','style="flex:1"')}</div>`}else {title='提示';body='<p>该功能不在本次原型范围内。</p>'}modal.innerHTML=`<div class="sheet-backdrop"><div class="sheet-scrim" aria-hidden="true"></div><section class="sheet ${full?'full':''} ${S.modal==='more'?'more-sheet':''}" role="dialog" aria-modal="true" aria-label="${title||'选择音频'}"><div class="handle"></div>${(S.modal==='monitorAudio'||S.modal==='more')?'':`<header class="${title?'':'no-title'}">${title?`<h2>${title}</h2>`:''}${B('close','×','circle','aria-label="关闭弹窗"')}</header>`}${body}</section></div>`;fitRecommendViewport(modal);if(entering&&motionEnabled()){modal.querySelector('.sheet').animate([{transform:'translate3d(0,32px,0)',opacity:.85},{transform:'translate3d(0,0,0)',opacity:1}],{duration:400,easing:'cubic-bezier(.16,1,.3,1)'});modal.querySelector('.sheet-scrim').animate([{opacity:0},{opacity:1}],{duration:280,easing:'ease-out'})}}
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function starLayer(){
  const rnd=mulberry32(20261031);let out='';
  for(let i=0;i<132;i++){
    const x=(rnd()*100).toFixed(2),y=Math.round(rnd()*1560),size=(0.9+rnd()*1.5).toFixed(2);
    const dur=(4+rnd()*6).toFixed(2),delay=(-rnd()*dur).toFixed(2);
    const mid=(0.32+rnd()*0.3).toFixed(2),lo=(0.04+rnd()*0.03).toFixed(2);
    out+=`<i style="left:${x}%;top:${y}px;width:${size}px;height:${size}px;--dur:${dur}s;--delay:${delay}s;--mid:${mid};--lo:${lo}"></i>`;
  }
  return `<div class="star-field" aria-hidden="true">${out}</div>`;
}
function mountStars(){
  document.querySelectorAll('.star-page').forEach(page=>{
    if(!page.querySelector(':scope > .star-field'))page.insertAdjacentHTML('afterbegin',starLayer());
  });
}
function render(){let fn = {
  home, audio, search, intro, player, history:collection, favorites:collection,
  monitor, brainIntro, challenge, museumTrip, challengeCalendar, stampAlbum,
  ncEnroll, ncCheckin, ncSuccess, ncFail
};
const enteringPlayer = S.page === 'player' && !app.querySelector('.player');
app.innerHTML=(fn[S.page]||home)();
const playerPage = app.querySelector('.player');
$('#scene-notes').hidden = !playerPage;
if (enteringPlayer) playerPage.classList.add('entering-player');
PlayerScene.mount(playerPage, () => S.playing, motionEnabled);
fitRecommendViewport(app);if(S.fromMonitor&&S.page!=='monitor'&&!app.querySelector('[data-a="returnMonitor"]'))app.insertAdjacentHTML('beforeend',B('returnMonitor','☾<br>返回监测','float'));renderModal();app.querySelector('.tabs .active')?.scrollIntoView({block:'nearest',inline:'center'});bindPageInteractions();mountStars()}
function bindPageInteractions(){bindMuseumBoard();let loop=app.querySelector('.loop');if(loop){let cards=[...loop.children],count=Number(loop.dataset.count),unit=cards[1].offsetLeft-cards[0].offsetLeft,group=unit*count,base=cards[count].offsetLeft-(loop.clientWidth-cards[count].offsetWidth)/2;const update=()=>{let center=loop.scrollLeft+loop.clientWidth/2;let nearest=cards.reduce((a,c)=>Math.abs(c.offsetLeft+c.offsetWidth/2-center)<Math.abs(a.offsetLeft+a.offsetWidth/2-center)?c:a);cards.forEach(c=>c.classList.toggle('current',c===nearest));let dots=$('.latest-dots');if(dots)dots.textContent=Array.from({length:count},(_,i)=>i===cards.indexOf(nearest)%count?'●':'○').join(' ')};loop.scrollLeft=base;update();loop.addEventListener('scroll',()=>{if(loop.scrollLeft<base-group/2)loop.scrollLeft+=group;else if(loop.scrollLeft>base+group/2)loop.scrollLeft-=group;update()})}let searchRail=$('.rank-scroll');if(searchRail)searchRail.addEventListener('scroll',()=>{let i=Math.round(searchRail.scrollLeft/(searchRail.firstElementChild.getBoundingClientRect().width+16));document.querySelectorAll('.rank-dots button').forEach((b,n)=>b.classList.toggle('active',n===i))});let ranks=$('.ranks');if(ranks)ranks.addEventListener('scroll',()=>{$('.dots').textContent=Array.from({length:ranks.children.length},(_,i)=>i===Math.round(ranks.scrollLeft/ranks.clientWidth)?'●':'○').join(' ')});}
function redraw(){let pos=app.scrollTop,sheet=$('.sheet.full')?.scrollTop||0;render();app.scrollTop=pos;if($('.sheet.full'))$('.sheet.full').scrollTop=sheet}
function replaceSection(scope,selector,html){
  const cur=scope.querySelector(selector);if(!cur)return false;
  const host=document.createElement('div');host.innerHTML=html;
  const fresh=host.firstElementChild;if(!fresh)return false;
  cur.replaceWith(fresh);return true;
}
function updateRecommender(scope=app){replaceSection(scope,'.private-picks',privatePicksSection());fitRecommendViewport(scope)}
function updateEffectSection(scope=app){replaceSection(scope,'.effect-section',effectSection('听你所需'))}
function duration(){let t=get(S.playerTrack);return t.series?(9+S.episode%4*3)*60:t.duration}
function record(id){S.history=[id,...S.history.filter(x=>x!==id)].slice(0,40);save('history',S.history)}
function play(id,episode=0){ncRecordInAppBehavior('audio');if(get(id).type==='白噪音'){if(S.playerTrack!==id)S.position=0;S.playerTrack=id;S.playing=true;S.miniNoise=true;S.mode='单曲循环';record(id);renderNoiseBar();return}S.miniNoise=true;let t=get(id),changed=S.playerTrack!==id;if(changed||S.episode!==episode)S.position=0;if(changed)S.mode=t.series?'列表一次':'单曲一次';if(S.position>=duration())S.position=0;S.playerTrack=id;S.episode=episode;S.playing=true;record(id);PlayerScene.start();if(S.page!=='player')go('player');else{S.modal='';render()}}
function execute(a,e){switch(a){case'previewPlayer':go('intro',{track:'t2-1',fromMonitor:false});break;case'clearQuery':S.query='';S.searched=false;render();break;case'rankSlide':{let rail=$('.rank-scroll');rail.scrollTo({left:Number(e.dataset.index)*(rail.firstElementChild.getBoundingClientRect().width+16),behavior:'smooth'});break}case'home':go('home',{fromMonitor:false});break;case'audio':go('audio',{tab:'推荐',fromMonitor:false});break;case'back':back();break;case'tab':switchTab(e.dataset.value);break;case'collectionTab':switchCollectionTab(e.dataset.value);break;case'search':go('search',{query:'',searched:false});break;case'history':go('history');break;case'favorites':go('favorites');break;case'more':openMore(e.dataset.title,e.dataset.ids.split(','));break;case'intro':openAudio(e.dataset.id);break;case'stopNoise':S.playing=false;S.miniNoise=false;renderNoiseBar();break;case'openPlayer':go('player');break;case'storyRefresh':S.storyBatch++;redraw();break;case'play':play(e.dataset.id);break;case'unlock':toast('原型演示：开通会员后即可收听');break;case'lesson':play(e.dataset.id,Number(e.dataset.episode));break;case'switchScene':toast('已切换到' + PlayerScene.switchScene());break;case'toggle':S.playing=!S.playing;if(S.playing){if(S.position>=duration())S.position=0;record(S.playerTrack)}else{ncRecordInAppBehavior('audio')}if(S.page==='player'){e.innerHTML=icon(S.playing?'pause':'play',!S.playing);PlayerScene.sync()}else redraw();break;case'favorite':{let id=S.page==='player'?S.playerTrack:S.track;S.favs=S.favs.includes(id)?S.favs.filter(x=>x!==id):[id,...S.favs];save('favorites',S.favs);if(S.page==='player'){e.setAttribute('aria-pressed',String(S.favs.includes(id)));e.setAttribute('aria-label',S.favs.includes(id)?'取消收藏':'收藏');e.innerHTML=icon('heart',S.favs.includes(id))}else redraw();break}case'expand':S.expanded=!S.expanded;redraw();break;case'close':closeModal();break;case'h5':if(S.tab==='深睡眠脑波')openBrainH5(e);else{S.modal='h5';renderModal()}break;case'monitorTimer':case'settings':case'playlist':case'alarm':S.modal=a;S.customTimer=false;renderModal();break;case'mode':S.mode=e.dataset.value;renderModal();break;case'timer':if(e.dataset.value==='自定义'){S.customTimer=true;renderModal()}else{setTimer(e.dataset.value==='关闭'?0:Number(e.dataset.value));renderModal()}break;case'filterType':case'filterSleep':S[a]=e.dataset.value;updateRecommender(e.closest('#modal')?modal:app);break;case'sleepChoice':{const scope=e.closest('#modal')?modal:app;clearTimeout(S.stepTimer);S.filterSleep=e.dataset.value;S.filterType='';clearRecommendation();updateRecommender(scope);S.stepTimer=setTimeout(()=>{S.recommendStep='type';if(scope.isConnected)slideRecommendStep(scope,'type',()=>{if(scope.isConnected)updateRecommender(scope)})},260);break;}case'typeChoice':{S.recommendStep='type';S.filterType=e.dataset.value;startRecommendation(e.closest('#modal')?modal:app);break;}case'resetRecommend':{const scope=e.closest('#modal')?modal:app;clearTimeout(S.recommendTimer);clearTimeout(S.stepTimer);const track=scope.querySelector('.recommend-track');const reversing=!!(track&&track.classList.contains('show-type'));S.recommended=null;S.recommendIndex=0;S.loading=false;S.recommendStep='sleep';S.filterType='';S.filterSleep='';S.resultType='';S.resultSleep='';if(reversing){scope.querySelector('.recommender')?.classList.add('recommend-resetting');slideRecommendStep(scope,'sleep',()=>{if(scope.isConnected)updateRecommender(scope)})}else updateRecommender(scope);break;}case'nearTab':S.nearTab=e.dataset.value==='favorites'?'favorites':'recent';updateNear(e.closest('#modal')?modal:app);break;case'effect':S.effect=e.dataset.value;updateEffectSection(e.closest('#modal')?modal:app);break;case'noise':S.noise=e.dataset.value;redraw();break;case'recommend':{const selectedType=S.filterType,selectedSleep=S.filterSleep,scope=e.closest('#modal')?modal:app;clearRecommendation();S.loading=true;updateRecommender(scope);S.recommendTimer=setTimeout(()=>{let pool=tracks.filter(t=>!t.series&&(selectedType==='不限'||t.type===selectedType));let effect={'入睡困难':'快速入睡','睡眠浅':'提升深睡','容易早醒':'陪伴入眠','夜间易醒':'遮蔽杂音','睡前焦虑':'舒缓心绪'}[selectedSleep];pool.sort((a,b)=>Number(b.effect===effect)-Number(a.effect===effect));S.resultType=selectedType;S.resultSleep=selectedSleep;S.recommended=pool.slice(0,3).map(t=>t.id);S.recommendIndex=0;S.loading=false;updateRecommender(scope)},850);break}case'nextRecommendation':if(S.recommended?.length&&!S.loading){const scope=e.closest('#modal')?modal:app;clearTimeout(S.recommendTimer);S.loading=true;updateRecommender(scope);S.recommendTimer=setTimeout(()=>{S.recommendIndex=(S.recommendIndex+1)%S.recommended.length;S.loading=false;updateRecommender(scope)},700)}break;case'pickBySleep':(e.closest('.sheet')||app).querySelector('.effect-section')?.scrollIntoView({behavior:motionEnabled()?'smooth':'auto',block:'start'});break;case'refresh':S.refresh++;redraw();toast('已为你换一组推荐');break;case'keyword':searchFor(e.dataset.value);break;case'deleteHistory':S.searchHistory=S.searchHistory.filter(t=>t!==e.dataset.value);save('search',S.searchHistory);redraw();break;case'clearHistory':S.searchHistory=[];save('search',[]);redraw();break;case'alarmKind':S.alarmTime=$('#alarm-time')?.value||S.alarmTime;S.alarmKind=e.dataset.value;renderModal();break;case'saveAlarm':S.alarmTime=$('#alarm-time')?.value||S.alarmTime;S.modal='';redraw();break;case'monitorPlay':{const id=e.dataset.id;if(id===S.playerTrack)S.playing=!S.playing;else{S.playerTrack=id;S.position=0;S.playing=true;S.mode='单曲一次'}S.miniNoise=true;if(S.playing)record(id);redraw();break}case'monitor':if(S.monitorStart&&S.stack.some(item=>item.page==='monitor'))returnToMonitor();else{if(!S.monitorStart)S.monitorStart=Date.now();go('monitor')}break;case'monitorAudio':S.modal='monitorAudio';renderModal();break;case'monitorCategory':go('audio',{tab:e.dataset.value,fromMonitor:true});break;case'returnMonitor':returnToMonitor();break;case'endMonitor':finishMuseumReport();ncRecordInAppBehavior('monitor_and_report');resetRecommendModule();clearRecommendation();S.monitorIds=[];S.monitorStart=0;S.playing=false;S.miniNoise=false;S.fromMonitor=false;S.stack=[];transitionPage(()=>{S.page='home';S.modal='';render();app.scrollTop=0},-1);toast('监测已结束（原型模拟）');break;case'plans':openMore('专属定制计划',['course','course2']);break;
case 'quick':
  if (e.dataset.value === '挑战赛') openMuseumChallenge();
  else if (e.dataset.value === '助眠声音') go('audio',{tab:'推荐'});
  else go('intro',{track:'course'});
  break;

case 'mcReset': {
  if (S.museumStampBusy) break;
  const previous=read(passportKey,S.passport);
  if (S.monitorStart && previous.entries.some(entry=>entry.started===S.monitorStart)) {
    S.monitorStart=0;
    S.monitorIds=[];
  }
  S.passport=demoPassport();
  save(passportKey,S.passport);
  Object.assign(S,{peekId:'',boardCenter:boardRegions['亚洲'],worldOverview:false,mcRulesOpen:false});
  render();
  toast('已恢复演示：第 10 天，已集 9 枚邮戳');
  break;
}
case 'mcRules':
  S.mcRulesOpen=!S.mcRulesOpen; S.peekId='';
  redraw();
  break;
case 'mcTab':
  S.tab = e.dataset.value;
  render();
  break;
case 'mcEnroll': {
  const book = read(passportKey,S.passport);
  if (book.demo) {
    const now = Date.now();
    const afterWindow = clockFormat.format(now) > '23:00';
    S.passport = {demo:false,offset:0,start:dayNumber(now)+Number(afterWindow),entries:[]};
    save(passportKey,S.passport);
    toast(afterWindow?'模拟报名成功，明晚开始第 1 天':'模拟报名成功，今晚开始第 1 天');
  } else {
    S.passport = book;
  }
  Object.assign(S,{tab:'正在参加',peekId:'',boardCenter:boardRegions['亚洲'],worldOverview:false,mcRulesOpen:false});
  render();
  break;
}
case 'mcOpenTrip':
  go('museumTrip',{peekId:'',mcRulesOpen:false,boardCenter:boardRegions['亚洲'],worldOverview:false});
  break;
case 'mcRegion':
  if (!boardRegions[e.dataset.value]) break;
  S.boardCenter=boardRegions[e.dataset.value]; S.worldOverview=false; S.peekId='';
  redraw();
  break;
case 'mcOverview':
  S.worldOverview=!S.worldOverview; S.peekId='';
  redraw();
  break;
case 'mcPoint': {
  const id=e.dataset.id;
  if (!museumById.has(id)) break;
  S.worldOverview=false; S.boardCenter=boardStops[id]; S.peekId=id; S.mcRulesOpen=false;
  redraw();
  const popup=app.querySelector('.mc-pop');
  if (popup && motionEnabled()) popup.animate([
    {opacity:0,transform:'translateY(15px) scale(.92)'},{opacity:1,transform:'none'}
  ],{duration:220,easing:'ease-out'});
  popup?.querySelector('.mc-pop-close')?.focus({preventScroll:true});
  break;
}
case 'mcClosePoint':
  S.peekId=''; redraw();
  break;
case 'mcHistory':
  go('challengeCalendar');
  break;
case 'mcStamp':
  void stampTonight();
  break;
case 'ncOpenLobby':
  openMuseumChallenge();
  break;
case 'ncBackLobby':
  ncReturnToChallengeList();
  break;
case 'ncOpenPage': {
  const pid = Number(e.dataset.id);
  const pg = NC_PAGES.find(p => p.id === pid) || NC_PAGES[0];
  const firstRuleId = NC_SKUS[pg.skus[0]].ruleId;
  const rec = ncRecordByRule(firstRuleId);
  S.ncRetainShownOnce = false;
  const canReEnroll = !!(rec && (rec.status === 'success' || rec.status === 'failed') && rec.nextDayPassed);
  if (rec && !canReEnroll) {
    if (S.playing) ncRecordInAppBehavior('audio');
    S.ncActiveRuleId = firstRuleId;
    go('ncCheckin');
  } else {
    go('ncEnroll', { ncPageId: pg.id, ncSkuId: pg.skus[0], ncRuleOpen: false });
  }
  break;
}
case 'ncPickSku':
  S.ncSkuId = e.dataset.id;
  redraw();
  break;
case 'ncToggleRuleBox':
  S.ncRuleOpen = !S.ncRuleOpen;
  redraw();
  break;
case 'ncLeaveEnroll': {
  const pg = NC_PAGES.find(p => p.id === S.ncPageId) || NC_PAGES[0];
  if (pg.closeRetain && !S.ncRetainShownOnce) {
    S.ncRetainShownOnce = true;
    S.modal = 'ncCloseRetain';
    renderModal();
  } else {
    ncReturnToChallengeList();
  }
  break;
}
case 'ncForceLeave':
  S.modal = '';
  ncReturnToChallengeList();
  break;
case 'ncStartPay': {
  const pg = NC_PAGES.find(p => p.id === S.ncPageId) || NC_PAGES[0];
  const targetSkuId = (S.ncSkuId && pg.skus.includes(S.ncSkuId)) ? S.ncSkuId : pg.skus[0];
  const targetRuleId = NC_SKUS[targetSkuId].ruleId;
  const existed = ncRecordByRule(targetRuleId);
  if (existed && existed.status === 'ongoing') {
    S.ncActiveRuleId = targetRuleId;
    S.modal = '';
    go('ncCheckin');
    break;
  }
  S.ncPaySkuId = targetSkuId;
  S.ncPaySource = '挑战赛 H5 报名页';
  S.modal = 'ncPay';
  renderModal();
  break;
}
case 'ncOpenFullscreenDemo':
  S.modal = 'ncFullscreenDemo';
  renderModal();
  break;
case 'ncFullscreenPay':
  S.ncPaySkuId = '5169';
  S.ncPaySource = '全屏弹窗直购';
  ncEnrollWithSku('5169', '全屏弹窗直购');
  break;
case 'ncCancelPay': {
  const pg = NC_PAGES.find(p => p.id === S.ncPageId) || NC_PAGES[0];
  if (pg.cancelRetain) {
    S.modal = 'ncCancelRetain';
    renderModal();
  } else {
    S.modal = '';
    renderModal();
  }
  break;
}
case 'ncConfirmPay':
  ncEnrollWithSku(S.ncPaySkuId || '5198', S.ncPaySource || '挑战赛 H5 报名页');
  break;
case 'ncSimStartDay1': {
  const list = ncReadRecords();
  list.forEach(r => { if (r.status === 'ongoing') r.startedNextDay = true; });
  ncSaveRecords(list);
  toast('已到达报名次日 00:00：第 1 天挑战正式开启，完成站内任务后即可点击打卡');
  redraw();
  break;
}
case 'ncClickCheckin': {
  const rec = ncActive();
  if (!rec || rec.status !== 'ongoing' || !rec.startedNextDay || !rec.todayReady) break;
  const res = ncAdvanceDayIfComplete(rec);
  ncUpsertRecord(rec);
  if (res === 'success') {
    toast('🎉 打卡成功，已达标进入挑战成功页（3 天内二选一领奖）');
    render();
  } else {
    toast(`✓ 今日打卡成功（${rec.checkedDays.length}/${NC_RULES[rec.ruleId].needDays} 天）`);
    redraw();
  }
  break;
}
case 'ncSimDay': {
  const list = ncReadRecords();
  const ongoing = list.filter(r => r.status === 'ongoing' && r.startedNextDay);
  if (!ongoing.length) {
    toast('请先点击「模拟到报名次日 00:00」开启第 1 天');
    break;
  }
  ongoing.forEach(r => {
    r.todayTasks = { report: true, monitor: true, audio: true };
    r.todayReady = true;
  });
  ncSaveRecords(list);
  toast(ongoing.length > 1 ? `✓ 站内一次任务同步点亮 ${ongoing.length} 个挑战的今日打卡按钮，请点击「立即打卡」` : '✓ 站内任务已达标，请于今日 23:59 前点击「立即打卡」按钮');
  redraw();
  break;
}
case 'ncSimWin': {
  const rec = ncActive();
  if (!rec) break;
  const rule = NC_RULES[rec.ruleId];
  rec.checkedDays = Array.from({ length: rule.needDays }, (_, i) => i + 1);
  rec.status = 'success';
  rec.completedAt = Date.now();
  ncUpsertRecord(rec);
  toast('🎉 已达标进入挑战成功页（3 天内可领取奖励）');
  render();
  break;
}
case 'ncSimAudioSync': {
  const list = ncReadRecords();
  const ongoing = list.filter(r => r.status === 'ongoing');
  if (!ongoing.length) break;
  const audioMatched = ongoing.filter(r => (NC_RULES[r.ruleId]?.modes || []).includes('听音频'));
  if (!audioMatched.length) {
    toast('当前进行中的挑战未包含「听音频」任务，无需同步');
    break;
  }
  ncRecordInAppBehavior('audio');
  redraw();
  break;
}
case 'ncSimInterrupt': {
  const rec = ncActive();
  if (!rec) break;
  const rule = NC_RULES[rec.ruleId];
  if (rule.continuous) {
    rec.status = 'failed';
    rec.failReason = '睡眠监测过程中 APP 被系统杀死导致意外中断，按规则统一判定为本次打卡失败（连续打卡已中断）';
    ncUpsertRecord(rec);
    toast('睡眠监测意外中断：按规则统一判定为打卡失败');
    render();
  } else {
    toast('睡眠监测意外中断：本次打卡判定失败（不计入今日进度，次日 14:00 截单）');
  }
  break;
}
case 'ncSimFail': {
  const rec = ncActive();
  if (!rec) break;
  rec.status = 'failed';
  rec.failReason = '';
  ncUpsertRecord(rec);
  toast('已模拟挑战失败状态');
  render();
  break;
}
case 'ncChooseReward': {
  const rec = ncActive();
  if (!rec || rec.status !== 'success' || rec.claimed || rec.expired) break;
  S.ncPendingRewardType = e.dataset.type === 'member' ? 'member' : 'refund';
  S.modal = 'ncConfirmReward';
  renderModal();
  break;
}
case 'ncConfirmReward': {
  const rec = ncActive();
  if (!rec || rec.status !== 'success' || rec.claimed || rec.expired) break;
  const sku = NC_SKUS[rec.skuId];
  const type = S.ncPendingRewardType === 'member' ? 'member' : 'refund';
  rec.claimed = true;
  rec.claimedType = type;
  if (type === 'member') {
    rec.memberOrderNo = 'ORD-FREE-' + String(Date.now()).slice(-6);
  } else {
    rec.ticketNo = 'TK-' + String(Date.now()).slice(-6);
  }
  ncUpsertRecord(rec);
  S.modal = '';
  toast(type === 'member'
    ? `已领取会员！按 SKU ${sku.id} 新建 0 元订单 ${rec.memberOrderNo}`
    : `已提交全额退款！自动生成退款工单 ${rec.ticketNo}`);
  render();
  break;
}
case 'ncSimNextDay': {
  const rec = ncActive();
  if (!rec || (rec.status !== 'success' && rec.status !== 'failed')) break;
  rec.nextDayPassed = true;
  ncUpsertRecord(rec);
  toast('已模拟到次日：现在点击该挑战 H5 可再次报名开启新一轮');
  ncReturnToChallengeList();
  break;
}
case 'ncSimExpire': {
  const rec = ncActive();
  if (!rec) break;
  rec.expired = true;
  ncUpsertRecord(rec);
  toast('已模拟超过 3 天领奖有效期（奖励失效）');
  render();
  break;
}
case 'ncClearActive': {
  const rec = ncActive();
  if (rec) ncRemoveRecord(rec.ruleId);
  toast('已重置本条挑战状态');
  ncReturnToChallengeList();
  break;
}
case'share':toast('原型演示：分享入口');break;case'report':case'profile':toast('该页面不在本次原型范围内');break;}}
function searchFor(q){q=q.trim();if(!q){toast('请输入搜索内容');return}S.query=q;S.searched=true;S.searchHistory=[q,...S.searchHistory.filter(x=>x!==q)].slice(0,10);save('search',S.searchHistory);render()}
function setTimer(n){S.timer=n;S.timerEnd=n?Date.now()+n*60000:0;S.customTimer=false;}
document.addEventListener('click',e=>{let book=e.target.closest('.story-book');if(book){openStory(book.dataset.track,book);return}let track=e.target.closest('[data-track]');if(track){openAudio(track.dataset.track);return}let b=e.target.closest('[data-a]');if(b){execute(b.dataset.a,b);return}if(e.target.classList.contains('sheet-backdrop'))closeModal()});
document.addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='search-form')searchFor(new FormData(e.target).get('q'));if(e.target.id==='timer-form'){let n=Number(new FormData(e.target).get('minutes'));if(n>=61&&n<=1440){setTimer(n);renderModal()}else toast('请输入61–1440分钟')}});
document.addEventListener('input',e=>{if(e.target.id==='progress'){S.position=Number(e.target.value);$('#elapsed').textContent=fmt(S.position);e.target.style.setProperty('--progress',S.position/duration()*100+'%')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.modal)closeModal();const tab=e.target.closest('[data-a="collectionTab"]');if(tab&&['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const value=e.key==='ArrowLeft'||e.key==='Home'?'favorites':'history';switchCollectionTab(value);app.querySelector(`[data-a="collectionTab"][data-value="${value}"]`)?.focus({preventScroll:true})}});
let last=Date.now();setInterval(()=>{let now=Date.now(),delta=(now-last)/1000;last=now;if(S.playing){S.position+=delta;if(S.position>=duration()){let t=get(S.playerTrack),max=t.id==='course'?21:7;if(S.mode==='单曲循环')S.position=0;else if(t.series&&(S.mode==='列表一次'||S.mode==='列表循环')){if(S.episode<max-1){S.episode++;S.position=0}else if(S.mode==='列表循环'){S.episode=0;S.position=0}else{S.position=duration();S.playing=false}}else{S.position=duration();S.playing=false}if(S.page==='player'||S.page==='monitor')redraw();else renderNoiseBar()}}if(S.timerEnd&&now>=S.timerEnd){S.playing=false;setTimer(0);toast('定时已到，播放已停止');if(S.page==='player'||S.page==='monitor')redraw();else renderNoiseBar()}if($('#progress')){$('#progress').value=S.position;$('#progress').style.setProperty('--progress',S.position/duration()*100+'%')};if($('#elapsed'))$('#elapsed').textContent=fmt(S.position);if($('#monitor-time'))$('#monitor-time').textContent=monitorDuration((now-S.monitorStart)/1000);if($('#monitor-clock'))$('#monitor-clock').textContent=new Date(now).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit',hour12:false});document.querySelectorAll('[data-monitor-elapsed]').forEach(el=>el.textContent=fmtElapsed(el.dataset.monitorElapsed===S.playerTrack?S.position:0));document.querySelectorAll('[data-monitor-progress]').forEach(el=>el.style.width=(el.dataset.monitorProgress===S.playerTrack?S.position/duration()*100:0)+'%')},500);
$('#shortcuts').innerHTML=[['previewPlayer','播放器演示'],['home','首页'],['ncOpenLobby','挑战赛（新）'],['audio','助眠推荐'],['search','搜索'],['monitor','睡眠监测'],['history','历史播放'],['favorites','收藏']].map(([a,t])=>B(a,t)).join('')+types.map(t=>B('monitorlessCategory',t,'',`data-value="${t}"`)).join('');document.addEventListener('click',e=>{let b=e.target.closest('[data-a="monitorlessCategory"]');if(b)go('audio',{tab:b.dataset.value,fromMonitor:false})});
render();

function seriesSection(){let list=tracks.filter(t=>t.series);return `<section class="section"><div class="heading"><h2>精选系列课</h2></div><div class="rail">${list.map(t=>`<button class="series-card" data-track="${t.id}"><div class="series-copy"><strong>${t.title}</strong><p>慢慢放松身心<br>找回安稳的睡前时光</p><div><span>${t.id==='course'?'21':'7'}节</span><span>${t.type==='助眠冥想'?'冥想':'脑波'}</span></div></div><div class="series-art">${artwork(t.art)}</div></button>`).join('')}</div></section>`}
function rankedRows(list){return list.map((t,i)=>`<button class="rank-audio" data-track="${t.id}"><span class="rank-number">${i+1}</span><span class="rank-cover">${artwork(t.art)}</span><span class="rank-info"><strong>${t.title}</strong><span class="rank-tags"><span>${t.type}</span><span>${t.effect}</span></span></span></button>`).join('')}
function searchRanks(){return `<section class="search-rankings"><div class="rank-scroll rail">${['上新榜','热门榜'].map((title,i)=>`<section class="rank-card"><div class="rank-heading"><h3>${title}</h3></div><div class="rank-entries">${rankedRows(tracks.slice(i*6,i*6+5))}</div></section>`).join('')}</div><div class="rank-dots">${[0,1].map((n)=>B('rankSlide','<span></span>',n===0?'active':'',`data-index="${n}" aria-label="切换到${n?'热门榜':'上新榜'}"`)).join('')}</div></section>`}

function moreCard(id){let t=get(id);return `<button class="more-audio-card" data-track="${id}" aria-label="查看${t.title}">${artwork(t.art)}${t.series?'<span class="badge">系列课</span>':''}<span class="more-card-copy"><strong>${t.title}</strong><small>${t.series?(t.id==='course'?21:7)+'节 · 系列课':trackMeta(t,'分钟')}</small></span><span class="mini-play">${icon('play',true)}</span></button>`}
