(function(){
  'use strict';

  const $ = id => document.getElementById(id);
  const faceWrap = $('faceWrap'), faceImg = $('faceImg'), speech = $('speech');
  const brain = $('brain'), brainImg = $('brainImg'), brainGlowVal = $('brainGlowVal');
  const zzz = $('zzz'), sweat = $('sweat');
  const mouthTarget = $('mouthTarget');
  const biteCountEl = $('biteCount'), pleasureNowEl = $('pleasureNow'), fullnessValEl = $('fullnessVal');
  const pleasureBar = $('pleasureBar'), fullnessBar = $('fullnessBar');
  const pleasurePill = $('pleasurePill'), fullnessPill = $('fullnessPill');
  const narration = $('narration'), narrText = $('narrText'), narrLabel = $('narrLabel');
  const replayPanel = $('replayPanel'), finalLine = $('finalLine');
  const hint = $('hint'), flash = $('flash'), vignette = $('vignette');
  const dragPiece = $('dragPiece'), clockHand = $('clockHand');
  const timeSlider = $('timeSlider'), firstBiteValue = $('firstBiteValue');
  const packet = $('packet'), packetImg = $('packetImg'), giftBox = $('giftBox');
  const plate = $('plate'), plateFood = $('plateFood');
  const trayWrap = $('trayWrap'), trayTabs = $('trayTabs'), trayTitle = $('trayTitle'), trayGrid = $('trayGrid');
  const muteBtn = $('muteBtn'), resetBtn = $('resetBtn');
  const revealCard = $('revealCard'), rvMain = $('rvMain');
  const brainMap = $('brainMap'), eqReadout = $('eqReadout'), mapHint = $('mapHint');
  const buildSlider = $('buildSlider'), recSlider = $('recSlider');
  const buildLabel = $('buildLabel'), recLabel = $('recLabel');
  const presetRow = $('presetRow');
  const logList = $('logList');
  const scienceBtn = $('scienceBtn'), sciencePanel = $('sciencePanel');
  const sciLine = $('sciLine'), sciStep = $('sciStep'), sciBarFill = $('sciBarFill');
  const sciBrainGlow = document.querySelector('.sci-brain .glow');
  const sciMiniBtn = $('sciMiniBtn');
  const miniDemo = $('miniDemo');
  const demoChocoBar = $('demoChocoBar'), demoChocoVal = $('demoChocoVal');
  const demoLemonBar = $('demoLemonBar'), demoLemonVal = $('demoLemonVal');

  // ---------- FOODS ----------
  const POSES = ['idle','blink','anticipating','open','chew','delight','bored','sick'];
  const BRAIN_POSES = ['awake','content','dim','asleep','poked','confused'];

  const FOODS = {
    chocolate: {
      name:'Chocolate', peak:100, decayK:0.62, bites:10, cols:5, fill:10,
      color:'#ffb45e', thumbType:'file', thumb:'chocolate.svg', stagePrefix:null,
      sound:'bite-crunch',
      reactions:{
        love:['Mmm!!','best thing ever','oh YES'],
        meh:['ok...','still good?','hmm'],
        bored:['why does it taste... less good?',"I'm over it",'meh.'],
        sick:['too much chocolate...','ugh. no more.']
      },
      hungryText:"That's a strong hit of pleasure. Your brain is paying full attention.",
      boredText:'Same chocolate. Almost no response. What changed?'
    },
    lemon: {
      name:'Lemon', peak:92, decayK:0.85, bites:6, cols:3, fill:9,
      color:'#ffe04a', thumbType:'file', thumb:'lemon.svg', stagePrefix:'lemon',
      sound:'bite-sour',
      reactions:{
        love:['WHOA—SOUR!','my face is tingling','electric!!'],
        meh:['ooh sour','pucker up','still zingy'],
        bored:['okay my mouth is tired','no more lemon','acid overload'],
        sick:['my tongue hurts','too sourrr','ow.']
      },
      hungryText:'Bright, sharp, electric. Your mouth wakes up!',
      boredText:'Even lemon gets old after a few bites.'
    },
    strawberry: {
      name:'Strawberry', peak:84, decayK:0.52, bites:6, cols:3, fill:9,
      color:'#ff6b8a', thumbType:'inline', thumb:'strawberry-full.svg', stagePrefix:'strawberry',
      sound:'bite-crunch',
      svg:`<svg viewBox="0 0 100 100"><path d="M50 12 C30 12 22 30 24 52 C26 74 42 90 50 92 C58 90 74 74 76 52 C78 30 70 12 50 12 Z" fill="#ff5b78" stroke="#2b1a0e" stroke-width="4"/><path d="M35 12 Q50 2 65 12 Q58 18 50 18 Q42 18 35 12 Z" fill="#4caf50" stroke="#2b1a0e" stroke-width="3"/><g fill="#fff5cc"><circle cx="38" cy="38" r="2"/><circle cx="60" cy="36" r="2"/><circle cx="48" cy="52" r="2"/><circle cx="66" cy="56" r="2"/><circle cx="36" cy="64" r="2"/><circle cx="52" cy="74" r="2"/></g></svg>`,
      reactions:{
        love:['sweet!!','so juicy','i love berries'],
        meh:['mmm berries','nice','not bad'],
        bored:["berries don't hit anymore",'ok done','meh.'],
        sick:['too many seeds...','blah.']
      },
      hungryText:'Sweet and gentle. Your brain likes this one.',
      boredText:'Strawberry holds on a little longer than chocolate.'
    },
    broccoli: {
      name:'Broccoli', peak:58, decayK:0.24, bites:6, cols:3, fill:6,
      color:'#6fbf4a', thumbType:'inline', thumb:'broccoli-full.svg', stagePrefix:'broccoli',
      sound:'bite-veggie',
      svg:`<svg viewBox="0 0 100 100"><rect x="42" y="60" width="16" height="30" rx="4" fill="#8bc34a" stroke="#2b1a0e" stroke-width="4"/><circle cx="34" cy="42" r="16" fill="#4caf50" stroke="#2b1a0e" stroke-width="4"/><circle cx="66" cy="42" r="16" fill="#4caf50" stroke="#2b1a0e" stroke-width="4"/><circle cx="50" cy="32" r="18" fill="#66bb6a" stroke="#2b1a0e" stroke-width="4"/></svg>`,
      reactions:{
        love:['crunchy!','actually good','green energy'],
        meh:['mmm broccoli','healthy...','crunch crunch'],
        bored:['this is just okay','meh. veggies.','why am I eating this'],
        sick:['no more greens','bleh.']
      },
      hungryText:"Not a huge hit — but your brain barely gets bored of it.",
      boredText:"Broccoli never hits big, so it never drops hard either."
    },
    icecream: {
      name:'Ice cream', peak:100, decayK:0.56, bites:5, cols:3, fill:10,
      color:'#a8dcff', thumbType:'inline', thumb:'icecream-full.svg', stagePrefix:'icecream',
      sound:'bite-crunch',
      svg:`<svg viewBox="0 0 100 100"><path d="M35 55 L50 92 L65 55 Z" fill="#d49a5e" stroke="#2b1a0e" stroke-width="4"/><circle cx="50" cy="42" r="22" fill="#fff0f5" stroke="#2b1a0e" stroke-width="4"/><circle cx="40" cy="38" r="12" fill="#ffc0cb" stroke="#2b1a0e" stroke-width="3"/><circle cx="60" cy="38" r="12" fill="#ffd9b3" stroke="#2b1a0e" stroke-width="3"/><circle cx="50" cy="30" r="10" fill="#a8dcff" stroke="#2b1a0e" stroke-width="3"/></svg>`,
      reactions:{
        love:['COLD SWEET!!','brain freeze!!','yes yes yes'],
        meh:['so creamy','mm cold','nice'],
        bored:['brain freeze...',"too cold now",'done'],
        sick:['my head hurts','no more cold','ugh.']
      },
      hungryText:'Rich, cold, intense — huge hit.',
      boredText:'Even ice cream eventually loses its shine.'
    },
    pizza: {
      name:'Pizza', peak:100, decayK:0.62, bites:5, cols:3, fill:10,
      color:'#ff9d5c', thumbType:'inline', thumb:'pizza-full.svg', stagePrefix:'pizza',
      sound:'bite-pizza',
      svg:`<svg viewBox="0 0 100 100"><path d="M50 10 L86 86 Q50 96 14 86 Z" fill="#ffd27a" stroke="#2b1a0e" stroke-width="4"/><ellipse cx="50" cy="30" rx="26" ry="7" fill="#c97a3c" stroke="#2b1a0e" stroke-width="3"/><circle cx="40" cy="54" r="6" fill="#d63a2f" stroke="#2b1a0e" stroke-width="2.5"/><circle cx="60" cy="64" r="6" fill="#d63a2f" stroke="#2b1a0e" stroke-width="2.5"/><circle cx="50" cy="76" r="5" fill="#d63a2f" stroke="#2b1a0e" stroke-width="2.5"/></svg>`,
      reactions:{
        love:['PIZZA!!','cheesy heaven','oh this is the good stuff'],
        meh:['mm pizza','okay slice','cheesy...'],
        bored:['ugh, greasy','why is it so heavy now?',"I'm over pizza"],
        sick:['too much cheese...','my stomach hurts','no more pizza...']
      },
      hungryText:'Hot, cheesy, intense — junk food hits hard.',
      boredText:'Even pizza eventually feels heavy and greasy.'
    }
  };

  // ---------- SOUND ----------
  const soundMap = {
    'packet-tear':0.7, 'gift-open':0.8, 'reveal-magic':0.7, 'pickup':0.45, 'drop-miss':0.5,
    'bite-crunch':0.7, 'bite-sour':0.7, 'bite-sweet':0.7, 'bite-veggie':0.7, 'bite-pizza':0.7,
    'sick':0.8, 'recover':0.7, 'poke':0.5, 'brain-poke':0.6,
    'reveal-ding':0.8, 'gift-reopen':0.7, 'reset':0.7, 'clock-tick':0.4, 'like':0.6, 'meh':0.5
  };
  const audioCache = {}, audioWarned = {};
  let muted = false;

  function playSound(name, volScale){
    if(muted) return;
    const baseVol = soundMap[name];
    if(baseVol === undefined) return;
    let a = audioCache[name];
    if(!a){
      a = new Audio(name + '.mp3');
      a.preload = 'auto';
      a.addEventListener('error', ()=>{
        if(!audioWarned[name]){
          audioWarned[name] = true;
          console.info('[sound skipped: missing ' + name + '.mp3]');
        }
      }, {once:true});
      audioCache[name] = a;
    }
    try{
      a.pause(); a.currentTime = 0;
      a.volume = Math.min(1, baseVol * (volScale || 1));
      const p = a.play();
      if(p && p.catch) p.catch(()=>{});
    }catch(e){}
  }
  muteBtn.addEventListener('click', ()=>{
    muted = !muted;
    muteBtn.textContent = muted ? '🔇 Muted' : '🔊 Sound';
    muteBtn.classList.toggle('active', muted);
  });

  // ---------- STATE ----------
  let gender = 'girl';
  let currentPose = 'idle', currentBrainPose = 'awake';
  let buildMul = 1, recoverMul = 1;

  function freshCounts(){ const c={}; Object.keys(FOODS).forEach(k=>c[k]=0); return c; }
  function freshSatiety(){ const s={}; Object.keys(FOODS).forEach(k=>s[k]=0); return s; }

  let state = {
    totalBites:0, foodBites:freshCounts(), fullness:0,
    timeSince:24, firstBite:100,
    isDragging:false, drag:null,
    currentFood:null, lastReward:100,
    giftOpen:false, sick:false, packetOpened:false,
    switchDiscovered:false, lastFoodEaten:null,
    trays:{}, giftFood:null,
    resetConfirm:false, resetTimer:null,
    mapTouched:false, logCount:0
  };
  let satiety = freshSatiety();

  // ---------- PRELOAD ----------
  ['girl','boy'].forEach(g => POSES.forEach(p => { new Image().src = `${g}-${p}.svg`; }));
  BRAIN_POSES.forEach(p => { new Image().src = `brain-${p}.svg`; });
  ['packet','packet-torn','chocolate','lemon','clock-hand'].forEach(n => { new Image().src = `${n}.svg`; });

  // ---------- POSE HELPERS ----------
  function setPose(pose){
    if(state.sick && pose !== 'sick' && pose !== 'idle' && pose !== 'blink') return;
    if(currentPose === pose) return;
    currentPose = pose;
    faceImg.classList.add('swapping');
    setTimeout(()=>{ faceImg.src = `${gender}-${pose}.svg`; faceImg.classList.remove('swapping'); }, 90);
  }
  function setBrainPose(pose){
    if(currentBrainPose === pose) return;
    currentBrainPose = pose;
    brainImg.classList.add('swapping');
    setTimeout(()=>{ brainImg.src = `brain-${pose}.svg`; brainImg.classList.remove('swapping'); }, 90);
  }

  // ---------- SPEECH (typewriter) ----------
  let speechTimer, typeTimer;
  function say(text, ms=1500){
    clearTimeout(speechTimer); clearInterval(typeTimer);
    speech.textContent = '';
    speech.classList.add('show');
    let i = 0;
    typeTimer = setInterval(()=>{
      if(i >= text.length){ clearInterval(typeTimer); return; }
      speech.textContent += text.charAt(i++);
    }, 22);
    speechTimer = setTimeout(()=>{ clearInterval(typeTimer); speech.classList.remove('show'); }, ms + text.length*22);
  }
  function pick(arr){ return arr[Math.floor(Math.random()*arr.length)]; }

  // ---------- LOG (Layer 6) ----------
  function logLine(html){
    const el = document.createElement('div');
    el.className = 'logLine';
    el.innerHTML = html;
    logList.appendChild(el);
    logList.scrollTop = logList.scrollHeight;
    state.logCount++;
    if(logList.children.length > 12) logList.removeChild(logList.firstChild);
  }

  // ---------- HUD ----------
  function updateHud(reward){
    biteCountEl.textContent = state.totalBites;
    if(reward !== undefined){
      pleasureNowEl.textContent = Math.round(reward);
      pleasureBar.style.width = Math.max(0, Math.min(100, reward)) + '%';
      pleasurePill.classList.toggle('pulse', reward > 65);
    }
    const f = Math.min(130, state.fullness);
    fullnessValEl.textContent = Math.round(f) + '%';
    fullnessBar.style.width = Math.min(100, f) + '%';
    fullnessPill.classList.toggle('over', f > 90);
  }

  // ---------- BRAIN ----------
  function updateBrainForReward(reward){
    brainGlowVal.textContent = Math.round(reward) + '%';
    let pose;
    if(reward > 70) pose = 'awake';
    else if(reward > 45) pose = 'content';
    else if(reward > 18) pose = 'dim';
    else pose = 'asleep';
    setBrainPose(pose);
    brain.classList.toggle('dim', pose === 'asleep');
    zzz.classList.toggle('show', pose === 'asleep');
    sweat.classList.toggle('show', pose === 'dim');
  }

  // ---------- REWARD ----------
  function rewardFor(foodKey, biteNum){
    const f = FOODS[foodKey];
    const sat = satiety[foodKey];
    const hunger = Math.max(10, 100 - state.fullness * 0.7);
    const freshness = Math.max(0.02, 1 - sat / 100);
    let r = f.peak * (hunger/100) * freshness;
    r *= Math.exp(-f.decayK * 0.15 * (biteNum - 1));
    return Math.max(2, Math.round(r));
  }
  function recovery(hours){ return 100 * (1 - Math.exp(-(hours/4) * recoverMul)); }
  function mouthCenter(){
    const r = mouthTarget.getBoundingClientRect();
    return {x:r.left+r.width/2, y:r.top+r.height/2, w:r.width, h:r.height};
  }

  // ---------- BRAIN MAP ----------
  function buildBrainMap(){
    brainMap.innerHTML = '';
    Object.keys(FOODS).forEach(key => {
      const f = FOODS[key];
      const ch = document.createElement('div');
      ch.className = 'channel';
      ch.dataset.food = key;
      const ico = f.thumbType === 'file'
        ? `<img src="${f.thumb}" alt="">`
        : (f.stagePrefix ? `<img src="${f.stagePrefix}-full.svg" alt="">` : f.svg);
      ch.innerHTML = `
        <div class="chIco">${ico}</div>
        <div class="chName">${f.name}</div>
        <div class="chBar"><i style="background:${f.color}"></i></div>
        <div class="chVal">0%</div>
      `;
      brainMap.appendChild(ch);
    });
    refreshBrainMap();
  }
  function refreshBrainMap(){
    brainMap.querySelectorAll('.channel').forEach(ch => {
      const key = ch.dataset.food;
      const sat = Math.round(satiety[key]);
      ch.querySelector('.chBar > i').style.width = sat + '%';
      ch.querySelector('.chVal').textContent = sat + '%';
      ch.classList.toggle('active', key === state.currentFood);
    });
    if(state.currentFood){
      const f = FOODS[state.currentFood];
      const hunger = Math.round(Math.max(10, 100 - state.fullness * 0.7));
      const fresh = Math.round(100 - satiety[state.currentFood]);
      eqReadout.innerHTML = `hunger <b>${hunger}%</b> × ${f.name.toLowerCase()} freshness <b>${fresh}%</b> → reward <b>${Math.round(state.lastReward)}</b>`;
    } else {
      eqReadout.textContent = 'reward = hunger × (1 − satiety of this food)';
    }
  }
  function pulseChannel(foodKey){
    const ch = brainMap.querySelector(`.channel[data-food="${foodKey}"]`);
    if(!ch) return;
    ch.classList.remove('pulse'); void ch.offsetWidth; ch.classList.add('pulse');
  }

  // ---------- SLIDERS + PRESETS (Layer 7) ----------
  const PRESETS = {
    you:    { build:1.0, rec:1.0, note:"You: balanced satiation and recovery." },
    snacker:{ build:2.0, rec:0.6, note:"Snacker: gets bored instantly, slow recovery. Loves switching foods." },
    enjoyer:{ build:0.45, rec:2.0, note:"Enjoyer: slow satiation, fast recovery. Can eat a lot of the same food." }
  };
  function applyPreset(name){
    const p = PRESETS[name];
    buildSlider.value = p.build; recSlider.value = p.rec;
    buildMul = p.build; recoverMul = p.rec;
    buildLabel.textContent = p.build.toFixed(2) + '×';
    recLabel.textContent = p.rec.toFixed(2) + '×';
    presetRow.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.preset === name));
    mapHint.textContent = p.note;
    satiety = freshSatiety();
    refreshBrainMap();
    markMapTouched();
    logLine('profile → <b>' + name + '</b>');
    playSound('clock-tick', 0.6);
  }
  presetRow.querySelectorAll('button').forEach(b => {
    b.addEventListener('click', ()=> applyPreset(b.dataset.preset));
  });
  buildSlider.addEventListener('input', ()=>{
    buildMul = parseFloat(buildSlider.value);
    buildLabel.textContent = buildMul.toFixed(2) + '×';
    presetRow.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    markMapTouched(); playSound('clock-tick', 0.6);
  });
  recSlider.addEventListener('input', ()=>{
    recoverMul = parseFloat(recSlider.value);
    recLabel.textContent = recoverMul.toFixed(2) + '×';
    presetRow.querySelectorAll('button').forEach(b => b.classList.remove('active'));
    markMapTouched(); playSound('clock-tick', 0.6);
  });
  function markMapTouched(){
    if(state.mapTouched) return;
    state.mapTouched = true;
    mapHint.textContent = "That's the mechanism. You're now holding the wheel of the whole machine.";
  }

  // ---------- PACKET ----------
  packet.addEventListener('pointerdown', e => {
    if(state.packetOpened) return;
    e.preventDefault();
    state.packetOpened = true;
    packet.classList.add('tearing');
    setPose('anticipating');
    say('chocolate!!', 900);
    playSound('packet-tear');
    logLine('packet opened → <b>chocolate</b>');
    setTimeout(()=>{
      packetImg.src = 'packet-torn.svg';
      setTimeout(()=>{
        packet.classList.add('opened');
        ensureTray('chocolate');
        showTray('chocolate');
        narrText.textContent = 'Take a piece. Drag it to your mouth — or tap the gift box for a mystery food!';
        hint.textContent = 'drag a chocolate piece to your mouth';
        hint.classList.add('show');
        setPose('idle');
      }, 350);
    }, 420);
  });

  // ---------- TRAYS ----------
  function pieceHTML(foodKey, remaining){
    const f = FOODS[foodKey];
    if(f.stagePrefix){
      const stages = f.bites;
      let stage = 0;
      const step = Math.max(1, Math.floor(stages/4));
      stage = Math.min(3, Math.floor((stages - remaining) / step));
      const file = stage === 0 ? `${f.stagePrefix}-full.svg` : `${f.stagePrefix}-bite${stage}.svg`;
      const fallback = f.thumbType === 'file' ? f.thumb : `${f.stagePrefix}-full.svg`;
      return `<img src="${file}" alt="" onerror="this.onerror=null;this.src='${fallback}';">`;
    }
    return f.thumbType === 'file' ? `<img src="${f.thumb}" alt="">` : f.svg;
  }
  function makeTrayEl(foodKey){
    const f = FOODS[foodKey];
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid;gap:7px;padding:12px;background:linear-gradient(145deg,#2b1a0e,#1f1108);border-radius:16px;box-shadow:0 22px 46px -18px rgba(0,0,0,.85),inset 0 1px 0 rgba(255,255,255,.06);';
    grid.style.gridTemplateColumns = `repeat(${f.cols},1fr)`;
    for(let i=0;i<f.bites;i++){
      const seg = document.createElement('div');
      seg.className = 'segment';
      seg.innerHTML = pieceHTML(foodKey, f.bites - i);
      seg.addEventListener('pointerdown', e => {
        if(seg.classList.contains('eaten')) return;
        e.preventDefault(); startDrag(e, foodKey, seg);
      });
      grid.appendChild(seg);
    }
    return grid;
  }
  function ensureTray(foodKey){ if(!state.trays[foodKey]) state.trays[foodKey] = makeTrayEl(foodKey); }
  function trayRemaining(foodKey){
    const g = state.trays[foodKey];
    return g ? g.querySelectorAll('.segment:not(.eaten)').length : FOODS[foodKey].bites;
  }
  function refreshPieceStages(foodKey){
    const g = state.trays[foodKey];
    if(!g) return;
    const segs = g.querySelectorAll('.segment:not(.eaten)');
    const n = segs.length;
    segs.forEach((seg, idx) => { seg.innerHTML = pieceHTML(foodKey, n - idx); });
  }
  function buildTrayTabs(){
    trayTabs.innerHTML = '';
    Object.keys(state.trays).forEach(k => {
      const rem = trayRemaining(k);
      if(rem <= 0) return;
      const f = FOODS[k];
      const btn = document.createElement('button');
      btn.className = 'trayTab' + (k === state.currentFood ? ' active' : '');
      const ico = f.thumbType === 'file' ? `<img src="${f.thumb}">` : (f.stagePrefix ? `<img src="${f.stagePrefix}-full.svg">` : f.svg);
      btn.innerHTML = `<span class="ico">${ico}</span>${f.name}<span style="opacity:.6">×${rem}</span>`;
      btn.addEventListener('click', ()=> showTray(k));
      trayTabs.appendChild(btn);
    });
  }
  function showTray(foodKey){
    if(trayRemaining(foodKey) <= 0){
      const avail = Object.keys(state.trays).filter(k => trayRemaining(k) > 0);
      if(avail.length) foodKey = avail[0];
      else { showGiftBox(); return; }
    }
    state.currentFood = foodKey;
    trayTitle.textContent = FOODS[foodKey].name;
    trayTitle.style.color = FOODS[foodKey].color;
    trayGrid.innerHTML = '';
    trayGrid.appendChild(state.trays[foodKey]);
    trayGrid.classList.add('glow');
    trayWrap.classList.add('show');
    giftBox.classList.add('spent');
    buildTrayTabs();
    refreshBrainMap();
    refreshPieceStages(foodKey);
    hint.textContent = `drag a ${FOODS[foodKey].name.toLowerCase()} piece to your mouth`;
    hint.classList.add('show');
  }
  function showGiftBox(){
    trayWrap.classList.remove('show');
    giftBox.classList.remove('spent');
    state.currentFood = null;
    refreshBrainMap();
  }

  // ---------- GIFT ----------
  function pickRandomFood(){
    const keys = Object.keys(FOODS).filter(k => k !== 'chocolate');
    const untried = keys.filter(k => state.foodBites[k] === 0);
    if(untried.length && Math.random() < 0.75) return pick(untried);
    return pick(keys);
  }
  function openGift(){
    if(state.giftOpen || giftBox.classList.contains('spent')) return;
    state.giftOpen = true;
    giftBox.classList.add('opening');
    say('ooh what is it??', 900);
    setPose('anticipating');
    playSound('gift-open');
    setTimeout(()=>{
      giftBox.classList.add('untied');
      setTimeout(()=>{
        giftBox.classList.add('opened');
        setTimeout(()=>{
          const key = pickRandomFood();
          state.giftFood = key;
          revealFoodFromGift(key);
        }, 380);
      }, 280);
    }, 280);
  }
  function thumbForPlate(foodKey){
    const f = FOODS[foodKey];
    if(f.thumbType === 'file') return `<img src="${f.thumb}" alt="">`;
    if(f.stagePrefix){
      return `<img src="${f.stagePrefix}-full.svg" alt="" onerror="this.onerror=null;this.parentNode.innerHTML=f.svg;">`;
    }
    return f.svg;
  }
  function revealFoodFromGift(foodKey){
    const f = FOODS[foodKey];
    plateFood.innerHTML = f.thumbType === 'file'
      ? `<img src="${f.thumb}" alt="">`
      : (f.stagePrefix ? `<img src="${f.stagePrefix}-full.svg" alt="">` : f.svg);
    plate.classList.add('show');
    playSound('reveal-magic');
    setTimeout(()=>plate.classList.remove('show'), 900);

    const isLemonHate = (foodKey === 'lemon' && state.lastFoodEaten && state.lastFoodEaten !== 'lemon' && state.foodBites.lemon === 0);
    const isBored = state.foodBites[foodKey] >= 3;

    if(isLemonHate){
      setPose('bored');
      say("ew sour?? I'll pass", 1800);
      narrLabel.className = 'after';
      narrText.textContent = `Ew, ${f.name.toLowerCase()}? Your brain says no. But you can still try to feed it...`;
      logLine('lemon detected → <b>no thanks</b>');
    } else if(isBored){
      setPose('bored');
      say("again? nah I'm over this", 1800);
      narrLabel.className = 'after';
      narrText.textContent = `You've already had ${state.foodBites[foodKey]} bites of ${f.name.toLowerCase()}. Your brain is bored of it.`;
      logLine('gift reveal → <b>' + foodKey + '</b> (already bored)');
    } else {
      setPose('idle');
      say(`${f.name}!`, 900);
      narrLabel.className = '';
      narrText.textContent = `It's ${f.name.toLowerCase()}! Drag a piece to your mouth.`;
      logLine('gift reveal → <b>' + foodKey + '</b>');
    }

    ensureTray(foodKey);
    setTimeout(()=>{
      giftBox.classList.remove('opened','untied','opening');
      giftBox.classList.add('spent');
      state.giftOpen = false;
      showTray(foodKey);
      playSound('gift-reopen');
    }, 900);
  }
  giftBox.addEventListener('pointerdown', e => {
    e.preventDefault();
    if(state.giftOpen || giftBox.classList.contains('spent')) return;
    openGift();
  });

  // ---------- DRAG ----------
  function startDrag(e, foodKey, sourceEl){
    state.isDragging = true;
    sourceEl.style.opacity = '0';
    const f = FOODS[foodKey];
    dragPiece.innerHTML = f.thumbType === 'file'
      ? `<img src="${f.thumb}">`
      : (f.stagePrefix ? `<img src="${f.stagePrefix}-full.svg" onerror="this.onerror=null;this.parentNode.innerHTML=f.svg;">` : f.svg);
    dragPiece.classList.add('show');
    dragPiece.style.left = e.clientX + 'px';
    dragPiece.style.top = e.clientY + 'px';
    dragPiece.style.transform = 'translate(-50%,-50%) scale(1.1) rotate(0deg)';
    faceWrap.classList.add('squash');
    setTimeout(()=>faceWrap.classList.remove('squash'), 150);
    playSound('pickup');
    state.drag = {foodKey, sourceEl, lastX:e.clientX, lastTime:performance.now(), velX:0};
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
  }
  function onPointerMove(e){
    if(!state.drag) return;
    const d = state.drag, now = performance.now();
    const dt = Math.max(1, now - d.lastTime);
    d.velX = (e.clientX - d.lastX) / dt * 16;
    d.lastX = e.clientX; d.lastTime = now;
    const tilt = Math.max(-18, Math.min(18, d.velX*1.4));
    dragPiece.style.left = e.clientX + 'px';
    dragPiece.style.top = e.clientY + 'px';
    dragPiece.style.transform = `translate(-50%,-50%) scale(1.1) rotate(${tilt}deg)`;
    const mc = mouthCenter();
    const dist = Math.hypot(e.clientX - mc.x, e.clientY - mc.y);
    if(dist < mc.w*0.72) setPose('open');
    else if(currentPose === 'open') setPose(state.sick ? 'sick' : 'anticipating');
  }
  function onPointerUp(e){
    if(!state.drag) return;
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup', onPointerUp);
    window.removeEventListener('pointercancel', onPointerUp);
    const d = state.drag;
    const mc = mouthCenter();
    const dist = Math.hypot(e.clientX - mc.x, e.clientY - mc.y);
    const threshold = Math.max(mc.w, mc.h) * 0.6;
    dragPiece.classList.remove('show');
    if(dist < threshold){
      d.sourceEl.classList.add('eaten');
      consumeFood(d.foodKey);
    } else {
      d.sourceEl.style.opacity = '1';
      setPose(state.sick ? 'sick' : 'idle');
      playSound('drop-miss');
    }
    state.drag = null; state.isDragging = false;
  }

  // ---------- CONSUME ----------
  function consumeFood(foodKey){
    const f = FOODS[foodKey];
    if(state.sick){ say("no—I can't...", 1100); return; }

    const isLemonHate = (foodKey === 'lemon' && state.lastFoodEaten && state.lastFoodEaten !== 'lemon' && state.foodBites.lemon === 0);
    if(isLemonHate){
      state.sick = true;
      setPose('sick');
      say('EWW NO— my face!!', 2000);
      playSound('sick');
      narrLabel.className = 'after';
      narrText.textContent = "They told you they didn't want it. Tap them to help them recover.";
      state.fullness = Math.min(130, state.fullness + 20);
      updateHud();
      updateBrainForReward(8);
      state.foodBites.lemon = 1;
      state.totalBites++;
      biteCountEl.textContent = state.totalBites;
      pleasureNowEl.textContent = '5';
      const mc = mouthCenter();
      fireBurst(mc.x, mc.y, 10, foodKey);
      floatNumber(mc.x, mc.y - 30, 5);
      refreshPieceStages('lemon');
      buildTrayTabs();
      faceWrap.classList.add('tremble');
      vignette.style.opacity = '0.5';
      logLine('force-fed lemon → <b>sick</b>');
      return;
    }

    state.foodBites[foodKey]++;
    state.totalBites++;
    satiety[foodKey] = Math.min(100, satiety[foodKey] + (100 / f.bites) * 1.15 * buildMul);
    pulseChannel(foodKey);

    const reward = rewardFor(foodKey, state.foodBites[foodKey]);
    state.lastReward = reward;
    updateHud(reward);
    logLine(`${foodKey} bite #${state.foodBites[foodKey]} → reward <b>${reward}</b> (satiety ${Math.round(satiety[foodKey])}%)`);

    state.fullness = Math.min(130, state.fullness + f.fill);
    updateHud();

    const switchedFood = state.lastFoodEaten && state.lastFoodEaten !== foodKey;
    if(switchedFood && reward > 50 && !state.switchDiscovered){
      state.switchDiscovered = true;
      setTimeout(()=>{
        narrLabel.className = 'lemon';
        narrText.innerHTML = `You weren't full. You were just bored of <em>${FOODS[state.lastFoodEaten].name.toLowerCase()}</em>. That's sensory-specific satiety.`;
        finalLine.textContent = "You weren't full. You were bored of the same food.";
        finalLine.classList.add('visible');
        narration.classList.add('revealGlow');
        rvMain.innerHTML = `You weren't full. You were just bored of <b>${FOODS[state.lastFoodEaten].name.toLowerCase()}</b>.`;
        revealCard.classList.add('show');
        playSound('reveal-ding');
        logLine('switch → <b>reveal</b>: new food wakes reward up');
        setTimeout(()=>revealCard.classList.remove('show'), 2600);
      }, 400);
    }
    state.lastFoodEaten = foodKey;

    setPose('open');
    playSound(f.sound);
    setTimeout(()=>{
      setPose('chew');
      setTimeout(()=>{
        if(state.fullness > 105 || reward < 6){
          state.sick = true;
          setPose('sick');
          say(pick(f.reactions.sick), 1600);
          playSound('sick');
          narrLabel.className = 'after';
          narrText.textContent = "Too much. Tap them to help them recover — or leave them be.";
          updateBrainForReward(5);
          faceWrap.classList.add('tremble');
          vignette.style.opacity = '0.55';
          logLine('overfed → <b>sick</b>');
          return;
        }
        if(reward > 65){
          setPose('delight');
          say(pick(f.reactions.love), 1100);
          playSound('like', 0.7);
        } else if(reward > 35){
          setPose('idle');
          say(pick(f.reactions.meh), 900);
        } else if(reward > 12){
          setPose('bored');
          say(pick(f.reactions.bored), 1100);
          playSound('meh', 0.7);
        } else {
          state.sick = true;
          setPose('sick');
          say(pick(f.reactions.sick), 1400);
          playSound('sick');
          faceWrap.classList.add('tremble');
          vignette.style.opacity = '0.55';
        }
      }, 340);
    }, 140);

    const mc = mouthCenter();
    fireBurst(mc.x, mc.y, reward, foodKey);
    floatNumber(mc.x, mc.y - 30, reward);
    doFlash(reward);
    updateBrainForReward(reward);

    if(!(switchedFood && reward > 50 && state.switchDiscovered)){
      narrText.classList.add('swap');
      setTimeout(()=>{
        if(reward > 65){ narrLabel.className=''; narrText.textContent = f.hungryText; }
        else if(reward > 35){ narrLabel.className=''; narrText.textContent = 'Still good — but the signal is already a little quieter.'; }
        else if(reward > 12){ narrLabel.className=''; narrText.textContent = 'Same food, same taste. Your brain is responding less.'; }
        else { narrLabel.className='after'; narrText.textContent = f.boredText; }
        narrText.classList.remove('swap');
      }, 300);
    }

    if(state.totalBites === 1) hint.classList.remove('show');

    refreshPieceStages(foodKey);
    buildTrayTabs();
    refreshBrainMap();

    if(trayRemaining(foodKey) <= 0){
      const others = Object.keys(state.trays).filter(k => trayRemaining(k) > 0);
      setTimeout(()=>{
        if(state.sick){
          hint.textContent = 'tap the character to help them recover';
          hint.classList.add('show');
          return;
        }
        if(others.length) showTray(others[0]);
        else {
          showGiftBox();
          hint.textContent = 'tap the gift box for the next food';
          hint.classList.add('show');
        }
        if(state.totalBites >= 6 && !replayPanel.classList.contains('visible')){
          setTimeout(showReplay, 1400);
        }
      }, 1500);
    }
  }

  // ---------- CHARACTER CLICK ----------
  faceWrap.addEventListener('click', ()=>{
    if(state.isDragging) return;
    faceWrap.classList.remove('poked'); void faceWrap.offsetWidth; faceWrap.classList.add('poked');
    setTimeout(()=>faceWrap.classList.remove('poked'), 600);

    if(state.sick){
      state.sick = false;
      setPose('idle');
      say("ugh... ok I'm okay now", 1400);
      playSound('recover');
      faceWrap.classList.remove('tremble');
      vignette.style.opacity = '0';
      narrLabel.className = '';
      narrText.textContent = "Recovered! Try a different food — or take a break.";
      state.fullness = Math.max(0, state.fullness - 25);
      if(state.lastFoodEaten && satiety[state.lastFoodEaten] > 20){
        satiety[state.lastFoodEaten] = Math.max(10, satiety[state.lastFoodEaten] - 25);
      }
      updateHud(state.lastReward);
      refreshBrainMap();
      logLine('recovered → satiety down, fullness down');
      if(!state.currentFood || trayRemaining(state.currentFood) <= 0){
        const others = Object.keys(state.trays).filter(k => trayRemaining(k) > 0);
        if(others.length) showTray(others[0]);
        else { showGiftBox(); hint.textContent = 'tap the gift box for a new food'; hint.classList.add('show'); }
      } else {
        hint.textContent = `drag a ${FOODS[state.currentFood].name.toLowerCase()} piece to your mouth`;
        hint.classList.add('show');
      }
      return;
    }
    playSound('poke');
    say(pick(['Hehe!','Boop!',"Don't poke me!",'Again?',':3',"I'm still hungry...",'hi :3']), 900);
  });

  // ---------- BRAIN POKE ----------
  brain.addEventListener('click', ()=>{
    brain.classList.add('poked');
    setBrainPose('poked');
    say("hey! that's my job", 1100);
    playSound('brain-poke');
    setTimeout(()=>{ brain.classList.remove('poked'); updateBrainForReward(state.lastReward); }, 850);
  });

  // ---------- FX ----------
  function fireBurst(x, y, reward, foodKey){
    const p = Math.max(3, Math.round(reward/100 * 28));
    const sizeBase = 3 + (reward/100)*8;
    const radius = 28 + (reward/100)*62;
    const hueMap = { chocolate:28, lemon:52, strawberry:345, broccoli:110, icecream:200, pizza:22 };
    const baseHue = hueMap[foodKey] || 28;
    for(let i=0;i<p;i++){
      const ang = Math.random()*Math.PI*2;
      const dist = radius*(0.45 + Math.random()*0.75);
      const dx = Math.cos(ang)*dist, dy = Math.sin(ang)*dist - 6;
      const size = sizeBase*(0.5 + Math.random()*0.8);
      const el = document.createElement('div');
      el.className = 'burst-particle';
      el.style.background = `hsl(${baseHue + (Math.random()*20-10)} 82% ${55+Math.random()*15}%)`;
      el.style.width = size+'px'; el.style.height = size+'px';
      el.style.left = x+'px'; el.style.top = y+'px';
      document.body.appendChild(el);
      const anim = el.animate([
        {transform:'translate(-50%,-50%) scale(1)', opacity:1},
        {transform:`translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.2)`, opacity:0}
      ], {duration: 520 + Math.random()*260, easing:'cubic-bezier(.15,.7,.3,1)'});
      anim.onfinish = ()=> el.remove();
    }
  }
  function floatNumber(x, y, reward){
    const el = document.createElement('div');
    el.className = 'float-num';
    el.textContent = '+' + Math.round(reward);
    el.style.left = x+'px'; el.style.top = y+'px';
    const scale = 0.85 + (reward/100)*0.85;
    el.style.fontSize = (14*scale)+'px';
    document.body.appendChild(el);
    const anim = el.animate([
      {transform:'translate(-50%,-50%) scale(0.6)', opacity:0},
      {transform:'translate(-50%,-70%) scale(1)', opacity:1, offset:0.25},
      {transform:'translate(-50%,-160%) scale(1)', opacity:0}
    ], {duration: 900, easing:'cubic-bezier(.2,.7,.3,1)'});
    anim.onfinish = ()=> el.remove();
  }
  function doFlash(reward){
    const op = Math.min(0.28, (reward/100)*0.2);
    flash.style.transition = 'none'; flash.style.opacity = op;
    requestAnimationFrame(()=>{ flash.style.transition = 'opacity .5s ease'; flash.style.opacity = 0; });
  }

  // ---------- RECOVERY CLOCK ----------
  function updateClockAndBrain(hours){
    const deg = (hours/24)*360;
    clockHand.style.transform = `translate(-50%,0) rotate(${deg}deg)`;
    const rec = recovery(hours);
    firstBiteValue.textContent = hours >= 23.5 ? '24 h — fully recovered' : `${hours} h — first bite ~${Math.round(rec)}`;
    Object.keys(satiety).forEach(k => { satiety[k] = Math.max(0, satiety[k] * (1 - rec/100 * 0.9)); });
    refreshBrainMap();
    if(!state.sick) updateBrainForReward(rec);
    state.firstBite = Math.max(15, rec);
  }
  timeSlider.addEventListener('input', function(){
    state.timeSince = parseFloat(this.value);
    playSound('clock-tick', 0.5);
    updateClockAndBrain(state.timeSince);
    if(state.timeSince >= 12 && currentPose !== 'open' && !state.sick) setPose('delight');
    else if(state.timeSince < 6 && currentPose !== 'open' && !state.sick) setPose('bored');
    if(state.totalBites >= 1) finalLine.classList.add('visible');
  });
  function showReplay(){
    replayPanel.classList.add('visible');
    updateClockAndBrain(state.timeSince);
  }

  // ---------- RESET ----------
  resetBtn.addEventListener('click', ()=>{
    if(!state.resetConfirm){
      state.resetConfirm = true;
      resetBtn.classList.add('confirm');
      resetBtn.textContent = 'Tap again to reset';
      clearTimeout(state.resetTimer);
      state.resetTimer = setTimeout(()=>{
        state.resetConfirm = false;
        resetBtn.classList.remove('confirm');
        resetBtn.textContent = '↺ Reset';
      }, 2400);
      return;
    }
    clearTimeout(state.resetTimer);
    state.resetConfirm = false;
    resetBtn.classList.remove('confirm');
    resetBtn.textContent = '↺ Reset';
    playSound('reset');
    resetAll();
  });

  function resetAll(){
    state.totalBites = 0;
    state.foodBites = freshCounts();
    state.fullness = 0;
    satiety = freshSatiety();
    state.timeSince = parseFloat(timeSlider.value);
    state.firstBite = Math.max(15, recovery(state.timeSince));
    state.currentFood = null;
    state.lastReward = 100;
    state.giftOpen = false;
    state.sick = false;
    state.packetOpened = false;
    state.switchDiscovered = false;
    state.lastFoodEaten = null;
    state.trays = {};
    state.giftFood = null;
    state.mapTouched = false;

    biteCountEl.textContent = '0';
    pleasureNowEl.textContent = '—';
    pleasureBar.style.width = '0%';
    fullnessValEl.textContent = '0%';
    fullnessBar.style.width = '0%';
    pleasurePill.classList.remove('pulse');
    fullnessPill.classList.remove('over');
    replayPanel.classList.remove('visible');
    narration.classList.remove('revealGlow');
    revealCard.classList.remove('show');
    vignette.style.opacity = '0';
    narrLabel.className = '';
    narrText.textContent = "Open the chocolate packet — or tap the gift box for a mystery food!";
    hint.textContent = 'open the chocolate packet or tap the gift box';
    hint.classList.add('show');
    finalLine.textContent = "The food didn't change. Your brain's response did.";
    finalLine.classList.remove('visible');
    faceWrap.classList.remove('tremble');
    currentPose = '';
    setPose('idle');
    updateBrainForReward(state.firstBite);
    clockHand.style.transform = `translate(-50%,0) rotate(${(state.timeSince/24)*360}deg)`;

    packet.classList.remove('opened','tearing');
    packetImg.src = 'packet.svg';
    giftBox.classList.remove('opened','untied','opening','spent');
    trayWrap.classList.remove('show');
    trayGrid.innerHTML = '';
    trayTabs.innerHTML = '';
    trayTitle.textContent = '';
    plate.classList.remove('show');
    refreshBrainMap();
    mapHint.textContent = "Drag the sliders — you're holding the wheel of the whole machine.";
    logList.innerHTML = '';
    applyPreset('you');
  }

  // ---------- GENDER ----------
  $('girlBtn').addEventListener('click', function(){
    this.classList.add('active'); $('boyBtn').classList.remove('active');
    gender = 'girl'; faceImg.src = `${gender}-${currentPose || 'idle'}.svg`;
  });
  $('boyBtn').addEventListener('click', function(){
    this.classList.add('active'); $('girlBtn').classList.remove('active');
    gender = 'boy'; faceImg.src = `${gender}-${currentPose || 'idle'}.svg`;
  });

  // ---------- SCIENCE PANEL ----------
  let sciIndex = 0;
  const sciLines = [
    {line:'Every bite sends the same signal: "food!"', glow:0.95, bar:95},
    {line:'Your taste buds fire, and dopamine floods the reward circuit.', glow:0.75, bar:72},
    {line:'But with each repeated bite of the same food, the brain responds less — satiety builds.', glow:0.45, bar:42},
    {line:'A new food wakes the reward circuit right back up.', glow:0.9, bar:88},
    {line:'That\'s sensory-specific satiety: you weren\'t full, you were just bored of that food.', glow:0.3, bar:28}
  ];
  function renderSci(){
    const s = sciLines[sciIndex];
    sciLine.classList.add('swap');
    setTimeout(()=>{ sciLine.textContent = s.line; sciLine.classList.remove('swap'); }, 200);
    sciBrainGlow.style.setProperty('--glow', s.glow);
    sciBarFill.style.height = s.bar + '%';
    sciStep.textContent = (sciIndex+1) + ' / ' + sciLines.length;
  }
  $('sciNext').addEventListener('click', ()=>{ sciIndex = (sciIndex+1) % sciLines.length; renderSci(); });
  $('sciPrev').addEventListener('click', ()=>{ sciIndex = (sciIndex-1 + sciLines.length) % sciLines.length; renderSci(); });

  scienceBtn.addEventListener('click', ()=>{
    const isOpen = sciencePanel.classList.toggle('expanded');
    scienceBtn.classList.toggle('open', isOpen);
    scienceBtn.querySelector('.lbl').textContent = isOpen ? 'Hide the science' : 'The science behind it';
  });

  // mini-demo
  sciMiniBtn.addEventListener('click', ()=>{
    if(sciMiniBtn.disabled) return;
    sciMiniBtn.disabled = true;
    sciMiniBtn.textContent = 'Running…';
    miniDemo.style.display = 'flex';
    demoChocoBar.style.height = '0%'; demoChocoVal.textContent = '0';
    demoLemonBar.style.height = '0%'; demoLemonVal.textContent = '0';
    let i = 0;
    const chocoRewards = [];
    let chocoSatiety = 0;
    const tick = setInterval(()=>{
      if(i < 5){
        chocoSatiety = Math.min(100, chocoSatiety + 20);
        const r = Math.round(100 * Math.max(0.03, 1 - chocoSatiety/100));
        chocoRewards.push(r);
        demoChocoBar.style.height = r + '%';
        demoChocoVal.textContent = r;
        i++;
      } else {
        // lemon bite — fresh channel
        const rL = 92;
        demoLemonBar.style.height = rL + '%';
        demoLemonVal.textContent = rL;
        clearInterval(tick);
        setTimeout(()=>{
          sciMiniBtn.disabled = false;
          sciMiniBtn.textContent = '▶ Run mini-demo';
        }, 2400);
      }
    }, 420);
  });
  renderSci();

  // ---------- BLINK ----------
  setInterval(()=>{
    if(state.isDragging || state.sick) return;
    if(currentPose !== 'idle' && currentPose !== 'anticipating') return;
    const prev = currentPose;
    setPose('blink');
    setTimeout(()=>{ if(currentPose === 'blink') setPose(prev === 'blink' ? 'idle' : prev); }, 130);
  }, 4200);

  // ---------- INIT ----------
  buildBrainMap();
  updateBrainForReward(100);
  setPose('idle');
  trayWrap.classList.remove('show');
  updateHud(100);
})();
