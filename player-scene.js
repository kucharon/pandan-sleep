const PlayerScene = (() => {
  const film = document.createElement('video');
  film.className = 'scene-film';
  film.muted = true;
  film.playsInline = true;
  film.preload = 'none';
  film.poster = 'assets/player-intro.jpg';
  film.src = 'assets/player-intro.mp4';
  const room = new Image();
  room.src = 'assets/player-winter.jpg';
  const library = new Image();
  library.src = 'assets/player-library.jpg';
  const ready = image => image.complete && image.naturalWidth > 0;
  let snowFrame, snowAssets, snowSeconds = 0;
  let stage, intro = false, inLibrary = false, isPlaying, allowsMotion;
  function surface(w,h) {
    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    return canvas.getContext('2d');
  }
  function prepareSnow(){
    if(snowAssets)return snowAssets;
    if(!ready(room))return null;
    const S=2.5, CW=300*S, CH=650*S;
    const mask=surface(CW,CH), sky=surface(CW,CH);
    if(!mask || !sky)return null;
    mask.scale(S,S);sky.scale(S,S);
    const columns=[[55.5,115.1],[121.2,181.1],[195.4,257],[263.1,300]];
    const rows=[[106.7,202.5],[212.6,287.9],[295.4,364.6],[371.8,441.1]];
    for(const [left,right] of columns){
      for(const [top,bottom] of rows)mask.fillRect(left,top,right-left,bottom-top);
    }
    // Subtract indoor foreground silhouettes so snow only falls outside the glass.
    mask.globalCompositeOperation='destination-out';
    mask.fill(new Path2D('M75.5 322 Q78 320 81.5 323 L84.5 331 Q96 333 111 349.5 L86.5 367 Q79 357 77 337 L74 330Z'));
    mask.beginPath();mask.moveTo(49,340.5);mask.quadraticCurveTo(62,333,76.5,327.5);
    mask.lineWidth=3.2;mask.lineCap='round';mask.stroke();
    mask.fill(new Path2D('M48 384 Q82 379 115 377.5 Q132 377.5 139 391 L158 422 L163 424 Q180 419 198 418 Q214 419 226 430 Q235 438 240 446 L242 454 L45 454Z'));
    mask.fill(new Path2D('M300 364 Q290 368 286 376 L279 382 Q286 388 300 392Z'));
    mask.fill(new Path2D('M266 437 L278 434 L279 427 Q286 422 290 421 Q294 426 300 427 L300 448 L266 448Z'));

    // Erase the stationary photographed flakes from the open night sky (Row 1 and
    // Row 2 above the skyline) via clamped darken shifts—no getImageData, works offline.
    const sx=room.naturalWidth/300, sy=room.naturalHeight/650;
    function cleanSky(x1,y1,x2,y2,il,ir,it,ib,ft,fl,fr,fb){
      const pw=Math.ceil((x2-x1)*S), ph=Math.ceil((y2-y1)*S);
      if(pw<=4 || ph<=4)return;
      const pad=surface(pw,ph), res=surface(pw,ph);
      if(!pad || !res)return;
      const dx=Math.round(il*S), dy=Math.round(it*S);
      const dw=Math.max(1,pw-Math.round((il+ir)*S)), dh=Math.max(1,ph-Math.round((it+ib)*S));
      const rx=(x1+il)*sx, ry=(y1+it)*sy, rw=Math.max(1,(x2-x1-il-ir)*sx), rh=Math.max(1,(y2-y1-it-ib)*sy);
      pad.drawImage(room,rx,ry,rw,rh,dx,dy,dw,dh);
      if(dy>0)pad.drawImage(room,rx,ry,rw,Math.max(1,sy),dx,0,dw,dy);
      if(dy+dh<ph)pad.drawImage(room,rx,ry+rh-Math.max(1,sy),rw,Math.max(1,sy),dx,dy+dh,dw,ph-dy-dh);
      if(dx>0)pad.drawImage(pad.canvas,dx,0,1,ph,0,0,dx,ph);
      if(dx+dw<pw)pad.drawImage(pad.canvas,dx+dw-1,0,1,ph,dx+dw,0,pw-dx-dw,ph);
      res.drawImage(pad.canvas,0,0);
      res.globalCompositeOperation='darken';
      const shx=Math.min(Math.round(4.2*S),Math.floor(pw/3));
      const shy=Math.min(Math.round(4.2*S),Math.floor(ph/3));
      if(shx>0){
        res.drawImage(pad.canvas,0,0,pw-shx,ph,shx,0,pw-shx,ph);
        res.drawImage(pad.canvas,0,0,1,ph,0,0,shx,ph);
        res.drawImage(pad.canvas,shx,0,pw-shx,ph,0,0,pw-shx,ph);
        res.drawImage(pad.canvas,pw-1,0,1,ph,pw-shx,0,shx,ph);
      }
      if(shy>0){
        res.drawImage(pad.canvas,0,0,pw,ph-shy,0,shy,pw,ph-shy);
        res.drawImage(pad.canvas,0,0,pw,1,0,0,pw,shy);
        res.drawImage(pad.canvas,0,shy,pw,ph-shy,0,0,pw,ph-shy);
        res.drawImage(pad.canvas,0,ph-1,pw,1,0,ph-shy,pw,shy);
      }
      if(ft||fl||fr||fb){
        res.globalCompositeOperation='destination-in';
        if(ft>0){const g=res.createLinearGradient(0,0,0,ft*S);g.addColorStop(0,'transparent');g.addColorStop(1,'#000');res.fillStyle=g;res.fillRect(0,0,pw,ph);}
        if(fb>0){const g=res.createLinearGradient(0,ph-fb*S,0,ph);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');res.fillStyle=g;res.fillRect(0,0,pw,ph);}
        if(fl>0){const g=res.createLinearGradient(0,0,fl*S,0);g.addColorStop(0,'transparent');g.addColorStop(1,'#000');res.fillStyle=g;res.fillRect(0,0,pw,ph);}
        if(fr>0){const g=res.createLinearGradient(pw-fr*S,0,pw,0);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');res.fillStyle=g;res.fillRect(0,0,pw,ph);}
      }
      sky.drawImage(res.canvas,x1,y1,x2-x1,y2-y1);
    }
    columns.forEach(([left,right],i)=>{
      cleanSky(left,106.7,right,202.5,2.5,i===3?0:2.5,2.8,2.5,0,0,0,0);
    });
    const row2Sky=[
      [55.5,212.6,115.1,242.0,2.5,2.5,2.8,1.5,0,0,0,4.0],
      [55.5,239.0,85.5,260.0,2.5,1.5,0,1.5,3.0,0,3.0,5.0],
      [121.2,212.6,181.1,222.5,2.5,2.5,2.8,1.0,0,0,0,2.5],
      [121.2,220.5,130.8,259.0,2.5,1.2,0,1.5,2.0,0,2.5,5.0],
      [159.2,220.5,181.1,252.5,1.2,2.5,0,1.5,2.0,2.5,0,5.0],
      [195.4,212.6,257.0,234.5,2.5,2.5,2.8,1.5,0,0,0,4.0],
      [195.4,232.0,219.0,252.5,2.5,1.5,0,1.5,3.0,0,3.0,5.0],
      [241.5,232.0,257.0,250.5,1.5,2.5,0,1.5,3.0,3.0,0,5.0],
      [263.1,212.6,300.0,241.0,2.5,0,2.8,1.5,0,0,0,4.0],
      [263.1,238.5,279.0,259.0,2.5,1.5,0,1.5,3.0,0,3.0,5.0]
    ];
    for(const r of row2Sky)cleanSky(...r);

    // Pre-render soft photographic bokeh snowflake sprites for 3 depth layers.
    function makeSprite(stops){
      const sp=surface(32,32);
      const g=sp.createRadialGradient(16,16,0,16,16,16);
      for(const [stop,color] of stops)g.addColorStop(stop,color);
      sp.fillStyle=g;sp.fillRect(0,0,32,32);
      return sp.canvas;
    }
    const sprites=[
      makeSprite([[0,'rgba(232,241,255,.95)'],[.36,'rgba(222,235,255,.48)'],[.74,'rgba(212,228,255,.10)'],[1,'rgba(212,228,255,0)']]),
      makeSprite([[0,'rgba(244,248,255,.98)'],[.38,'rgba(232,242,255,.68)'],[.72,'rgba(218,232,255,.20)'],[1,'rgba(218,232,255,0)']]),
      makeSprite([[0,'rgba(248,251,255,.88)'],[.48,'rgba(234,243,255,.52)'],[.80,'rgba(220,235,255,.14)'],[1,'rgba(220,235,255,0)']])
    ];
    let seed=8153;
    function random(){seed=seed*16807%2147483647;return seed/2147483647;}
    const flakes=[];
    function addLayer(count,layer,rMin,rMax,sMin,sMax,aMin,aMax,swMin,swMax,fMin,fMax,drift){
      for(let i=0;i<count;i++){
        const k=random();
        flakes.push({
          layer,
          x:random()*262,
          y:random()*362,
          r:rMin+k*(rMax-rMin),
          speed:sMin+k*(sMax-sMin),
          alpha:aMin+random()*(aMax-aMin),
          sway:swMin+random()*(swMax-swMin),
          freq:fMin+random()*(fMax-fMin),
          phase:random()*Math.PI*2,
          drift
        });
      }
    }
    addLayer(95,0,.95,1.65,11,19,.28,.50,1.6,3.2,.35,.55,-1.5);
    addLayer(80,1,1.6,2.7,22,35,.48,.78,3.2,6.0,.48,.76,-2.5);
    addLayer(28,2,2.8,4.4,37,54,.28,.48,4.8,8.5,.55,.85,-3.8);
    snowAssets={S,CW,CH,mask:mask.canvas,sky:sky.canvas,sprites,flakes};
    return snowAssets;
  }
  function windowSnow(playing,motion){
    const assets=prepareSnow();
    if(!assets)return null;
    const ctx=surface(assets.CW,assets.CH);
    if(!ctx)return null;
    const canvas=ctx.canvas;
    canvas.className='window-snow';
    canvas.setAttribute('aria-hidden','true');
    ctx.scale(assets.S,assets.S);
    let previous;
    function draw(now){
      if(!canvas.isConnected)return;
      if(!motion()){canvas.hidden=true;previous=undefined;return;}
      if(previous!==undefined && playing())snowSeconds+=Math.min(now-previous,100)/1000;
      previous=now;
      ctx.clearRect(0,0,300,650);
      ctx.drawImage(assets.sky,0,0,300,650);
      for(const flake of assets.flakes){
        const y=94+(flake.y+snowSeconds*flake.speed)%362;
        const rawX=(flake.x+snowSeconds*flake.drift)%262;
        const x=46+(rawX<0?rawX+262:rawX)+flake.sway*Math.sin(flake.phase+snowSeconds*flake.freq);
        const r=flake.r;
        ctx.globalAlpha=flake.alpha*(.88+.12*Math.sin(flake.phase*1.7+snowSeconds*1.1));
        ctx.drawImage(assets.sprites[flake.layer],x-r,y-r,r*2,r*2.08);
      }
      ctx.globalAlpha=1;
      ctx.globalCompositeOperation='destination-in';
      ctx.drawImage(assets.mask,0,0,300,650);
      ctx.globalCompositeOperation='source-over';
      if(playing())snowFrame=requestAnimationFrame(draw);
    }
    return {canvas, start(){draw(performance.now());}};
  }

  function note() {
    if (!stage) return;
    const name = inLibrary ? '暖灯书房' : '雪夜窗边';
    const phase = !isPlaying() ? 'paused' : intro ? 'intro' : 'room';
    stage.closest('.player').dataset.phase = phase;
    document.querySelector('#scene-note').textContent = phase === 'paused'
      ? '播放已暂停。可以换场景，继续播放时从当前进度接续。'
      : intro ? '开播依照参考视频完成落针、抬镜和落座，控件在片头渐显。'
      : '当前场景为' + name + '。点击右上角的换场景按钮可切换背景，音频和进度接续。';
  }

  function showRoom() {
    if (!stage) return;
    intro = false;
    film.pause();
    cancelAnimationFrame(snowFrame);
    const photo = inLibrary ? library : room;
    const image = photo.cloneNode();
    image.className = 'scene-photo';
    image.alt = '';
    stage.replaceChildren(image);
    if (!inLibrary && allowsMotion()) {
      const addSnow = () => {
        if (!image.isConnected || image.parentNode !== stage) return;
        const snow = windowSnow(isPlaying, allowsMotion);
        if (snow) {
          stage.append(snow.canvas);
          snow.start();
        }
      };
      if (ready(room)) addSnow();
      else room.addEventListener('load', addSnow, {once:true});
    }
    note();
  }

  function sync() {
    if (!stage) return;
    if (!intro || !allowsMotion()) { showRoom(); return; }
    if (film.parentNode !== stage) stage.replaceChildren(film);
    if (isPlaying()) film.play().catch(error => {
      if (error.name !== 'AbortError' && intro && stage) showRoom();
    });
    else film.pause();
    note();
  }
  film.addEventListener('ended', () => { if (intro) showRoom(); });
  film.addEventListener('error', () => { if (intro) showRoom(); });
  return {
    start() {
      film.pause();
      film.currentTime = 0;
      snowSeconds = 0;
      inLibrary = false;
      intro = true;
    },
    mount(page, playing, motion) {
      cancelAnimationFrame(snowFrame);
      if (!page) {
        film.pause();
        intro = false;
        stage = null;
        return;
      }
      stage = page.querySelector('.player-background');
      isPlaying = playing;
      allowsMotion = motion;
      sync();
    },
    switchScene() {
      inLibrary = !inLibrary;
      showRoom();
      return inLibrary ? '暖灯书房' : '雪夜窗边';
    },
    sync
  };
})();
