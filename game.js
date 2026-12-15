(() => {
  'use strict';

  const phases = [
    { id: 'memory', number: '01', kicker: 'MEMORY TRAIL', title: '记住萤火虫的顺序', description: '闪光结束后，按相同顺序点亮花瓣。', rail: '先看看闪光的顺序，不用着急。' },
    { id: 'english', number: '02', kicker: 'WORD GARDEN', title: '找到对应的英文词', description: '看图选词，点一下就能听到发音。', rail: '图片和声音会一起帮你记住单词。' },
    { id: 'math', number: '03', kicker: 'DEW DROP MATH', title: '帮露露数一数', description: '把两朵露珠花合在一起，选出总数。', rail: '先数左边，再数右边，慢慢来。' },
    { id: 'order', number: '04', kicker: 'STORY ORDER', title: '安排正确的先后顺序', description: '故事有三步，按“先做什么”依次点亮。', rail: '想一想：准备好之后，下一步是什么？' },
    { id: 'route', number: '05', kicker: 'STAR ROUTE', title: '规划通往星芽塔的路', description: '每次走一格，带露露穿过发光的菌丝路。', rail: '相邻的格子都可以试试，走错也能回来。' },
  ];

  const memorySequence = ['coral', 'blue', 'gold'];
  const tokenMeta = {
    coral: { label: '珊瑚花', icon: '✿', className: 'token-coral' },
    blue: { label: '蓝铃花', icon: '✦', className: 'token-blue' },
    gold: { label: '金盏花', icon: '●', className: 'token-gold' },
    violet: { label: '紫藤花', icon: '◆', className: 'token-violet' },
  };
  const englishQuestion = { icon: '🍎', word: 'apple', caption: '苹果' };
  const englishChoices = [
    { word: 'apple', caption: '苹果', icon: '🍎' },
    { word: 'moon', caption: '月亮', icon: '🌙' },
    { word: 'fish', caption: '小鱼', icon: '🐟' },
  ];
  const orderSteps = [
    { id: 1, icon: '🧭', title: '找到罗盘', caption: 'Find the compass' },
    { id: 2, icon: '💧', title: '收集露珠', caption: 'Collect dew' },
    { id: 3, icon: '✨', title: '点亮星芽塔', caption: 'Light the tower' },
  ];
  const routePath = [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [3, 2], [3, 3], [4, 3], [4, 4]];
  const blockedCells = new Set(['0-2', '1-0', '1-3', '2-0', '2-3', '3-0', '3-1', '4-1']);

  const ui = {
    start: document.querySelector('#startScreen'),
    game: document.querySelector('#gameScreen'),
    finish: document.querySelector('#finishScreen'),
    startButton: document.querySelector('#startButton'),
    replayButton: document.querySelector('#replayButton'),
    homeButton: document.querySelector('#homeButton'),
    finishHomeButton: document.querySelector('#finishHomeButton'),
    parentButton: document.querySelector('#parentButton'),
    parentDialog: document.querySelector('#parentDialog'),
    closeParentButton: document.querySelector('#closeParentButton'),
    dialogOkayButton: document.querySelector('#dialogOkayButton'),
    speakButton: document.querySelector('#speakButton'),
    hintButton: document.querySelector('#hintButton'),
    undoButton: document.querySelector('#undoButton'),
    resetButton: document.querySelector('#resetButton'),
    phaseKicker: document.querySelector('#phaseKicker'),
    phaseTitle: document.querySelector('#phaseTitle'),
    progressBar: document.querySelector('#progressBar'),
    starMeter: document.querySelector('#starMeter'),
    missionNumber: document.querySelector('#missionNumber'),
    taskType: document.querySelector('#taskType'),
    taskHeading: document.querySelector('#taskHeading'),
    taskDescription: document.querySelector('#taskDescription'),
    taskArea: document.querySelector('#taskArea'),
    feedback: document.querySelector('#feedback'),
    feedbackText: document.querySelector('#feedbackText'),
    learningList: document.querySelector('#learningList'),
    railTipText: document.querySelector('#railTipText'),
    finishStars: document.querySelector('#finishStars'),
    finishHints: document.querySelector('#finishHints'),
  };

  const state = {
    phaseIndex: 0,
    phaseDone: false,
    memoryRevealed: true,
    memoryIndex: 0,
    orderIndex: 0,
    route: [0, 0],
    routeHistory: [],
    stars: 0,
    hints: 0,
    attempts: 0,
    started: false,
    audioContext: null,
    memoryTimer: null,
  };

  function showScreen(screen) {
    [ui.start, ui.game, ui.finish].forEach((item) => item.classList.add('is-hidden'));
    screen.classList.remove('is-hidden');
  }

  function tone(type = 'tap') {
    try {
      if (!state.audioContext) state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const ctx = state.audioContext;
      if (ctx.state === 'suspended') ctx.resume();
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      const settings = { tap: [440, 0.045, 0.08], good: [660, 0.075, 0.18], hint: [520, 0.04, 0.12], soft: [260, 0.035, 0.1], complete: [880, 0.09, 0.32] }[type] || [440, 0.04, 0.1];
      oscillator.type = 'sine';
      oscillator.frequency.value = settings[0];
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(settings[1], ctx.currentTime + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + settings[2]);
      oscillator.connect(gain).connect(ctx.destination);
      oscillator.start();
      oscillator.stop(ctx.currentTime + settings[2] + 0.03);
    } catch (error) {
      // Audio is an optional enhancement; visual feedback remains complete without it.
    }
  }

  function speak(text, lang = 'zh-CN') {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = lang === 'en-US' ? 0.83 : 0.9;
    utterance.pitch = 1.04;
    window.speechSynthesis.speak(utterance);
  }

  function setFeedback(message, kind = '') {
    ui.feedback.classList.remove('good', 'soft');
    if (kind) ui.feedback.classList.add(kind);
    ui.feedbackText.textContent = message;
  }

  function updateHeader() {
    const phase = phases[state.phaseIndex];
    ui.phaseKicker.textContent = `MISSION ${phase.number}`;
    ui.phaseTitle.textContent = phase.title;
    ui.progressBar.style.width = `${((state.phaseIndex + (state.phaseDone ? 1 : 0)) / phases.length) * 100}%`;
    ui.starMeter.textContent = `${'● '.repeat(state.stars)}${'○ '.repeat(5 - state.stars)}`.trim();
    ui.missionNumber.textContent = phase.number;
    ui.taskType.textContent = phase.kicker;
    ui.taskHeading.textContent = phase.title;
    ui.taskDescription.textContent = phase.description;
    ui.railTipText.textContent = phase.rail;
    [...ui.learningList.children].forEach((item, index) => item.classList.toggle('active', index === Math.min(state.phaseIndex, ui.learningList.children.length - 1)));
    ui.undoButton.disabled = state.phaseIndex !== 4 || state.routeHistory.length === 0 || state.phaseDone;
  }

  function startGame() {
    window.clearTimeout(state.memoryTimer);
    state.phaseIndex = 0;
    state.phaseDone = false;
    state.memoryRevealed = true;
    state.memoryIndex = 0;
    state.orderIndex = 0;
    state.route = [0, 0];
    state.routeHistory = [];
    state.stars = 0;
    state.hints = 0;
    state.attempts = 0;
    state.started = true;
    showScreen(ui.game);
    renderPhase();
  }

  function renderPhase() {
    const phase = phases[state.phaseIndex];
    state.phaseDone = false;
    updateHeader();
    setFeedback('观察一下，露露会陪你慢慢来。');
    if (phase.id === 'memory') renderMemory();
    if (phase.id === 'english') renderEnglish();
    if (phase.id === 'math') renderMath();
    if (phase.id === 'order') renderOrder();
    if (phase.id === 'route') renderRoute();
  }

  function renderMemory() {
    window.clearTimeout(state.memoryTimer);
    state.memoryRevealed = true;
    state.memoryIndex = 0;
    ui.taskArea.innerHTML = `<div class="sequence-wrap"><div class="sequence-status" id="sequenceStatus">闪光开始啦 · 看一看顺序</div><div class="sequence-strip">${memorySequence.map((token) => `<span class="memory-token ${tokenMeta[token].className}">${tokenMeta[token].icon}</span>`).join('')}</div><p class="sequence-note">一会儿会藏起来，再按相同顺序点回来。</p><div class="answer-row is-hidden" id="memoryAnswers"></div></div>`;
    state.memoryTimer = window.setTimeout(() => {
      if (!state.started || state.phaseIndex !== 0 || state.phaseDone) return;
      state.memoryRevealed = false;
      document.querySelector('.sequence-strip').innerHTML = memorySequence.map(() => '<span class="memory-token hidden-token">?</span>').join('');
      document.querySelector('#sequenceStatus').textContent = '轮到你啦 · 依次点亮';
      const answerRow = document.querySelector('#memoryAnswers');
      answerRow.classList.remove('is-hidden');
      const shuffled = ['gold', 'coral', 'blue'];
      answerRow.innerHTML = shuffled.map((token) => `<button class="memory-token ${tokenMeta[token].className}" type="button" data-memory="${token}" aria-label="${tokenMeta[token].label}">${tokenMeta[token].icon}</button>`).join('');
      state.memoryTimer = null;
    }, 2100);
  }

  function handleMemoryChoice(button) {
    if (state.phaseDone || state.memoryRevealed) return;
    const choice = button.dataset.memory;
    state.attempts += 1;
    if (choice !== memorySequence[state.memoryIndex]) {
      tone('soft');
      setFeedback(`再看看顺序：第 ${state.memoryIndex + 1} 个花瓣是 ${tokenMeta[memorySequence[state.memoryIndex]].label}。`, 'soft');
      button.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 260 });
      return;
    }
    tone('good');
    button.disabled = true;
    button.style.filter = 'saturate(.65)';
    state.memoryIndex += 1;
    if (state.memoryIndex === memorySequence.length) completePhase('你记住了 3 个花瓣的顺序！');
    else setFeedback(`找到了！继续找第 ${state.memoryIndex + 1} 个。`, 'good');
  }

  function renderEnglish() {
    ui.taskArea.innerHTML = `<div class="sequence-wrap"><div class="prompt-card"><div class="prompt-icon">${englishQuestion.icon}</div><div><strong>Which word is this?</strong><span>这是什么？点击词卡可以听发音。</span></div></div><div class="choice-grid" id="englishChoices">${englishChoices.map((choice) => `<button class="choice-card" type="button" data-english="${choice.word}"><span class="choice-visual">${choice.icon}</span><span class="choice-word">${choice.word}</span><span class="choice-caption">${choice.caption}</span></button>`).join('')}</div></div>`;
  }

  function handleEnglishChoice(button) {
    if (state.phaseDone) return;
    const word = button.dataset.english;
    state.attempts += 1;
    speak(word, 'en-US');
    if (word !== englishQuestion.word) {
      tone('soft');
      setFeedback('再看看图里的颜色和形状，试试另一张词卡。', 'soft');
      button.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 260 });
      return;
    }
    tone('good');
    completePhase('apple！你找到了 apple。');
  }

  function renderMath() {
    ui.taskArea.innerHTML = `<div class="sequence-wrap"><div class="prompt-card"><div class="prompt-icon">💧</div><div><strong>How many altogether?</strong><span>一共有几朵露珠？数一数两边的露珠花。</span></div></div><div class="math-model" aria-label="两朵露珠加三朵露珠"><div class="math-group"><span>💧 💧</span><small>2 朵</small></div><b>+</b><div class="math-group"><span>💧 💧 💧</span><small>3 朵</small></div></div><div class="math-equation">2 + 3 = ?</div><div class="math-options">${[4, 5, 6].map((value) => `<button class="math-option" type="button" data-math="${value}">${value}</button>`).join('')}</div></div>`;
  }

  function handleMathChoice(button) {
    if (state.phaseDone) return;
    const answer = Number(button.dataset.math);
    state.attempts += 1;
    if (answer !== 5) {
      tone('soft');
      setFeedback('先数左边的 2 朵，再数右边的 3 朵，还差一点点。', 'soft');
      button.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-3px)' }, { transform: 'translateY(0)' }], { duration: 280 });
      return;
    }
    tone('good');
    completePhase('2 加 3 等于 5！数得真清楚。');
  }

  function renderOrder() {
    const mixed = [orderSteps[1], orderSteps[2], orderSteps[0]];
    ui.taskArea.innerHTML = `<div class="order-wrap"><p class="order-guide">先点击第 1 步，再点击第 2 步，最后点击第 3 步。</p><div class="order-cards">${mixed.map((step) => `<button class="order-card ${step.id === 1 ? 'next' : ''}" type="button" data-order="${step.id}"><span class="order-icon">${step.icon}</span><strong>${step.title}</strong><small>${step.caption}</small></button>`).join('')}</div></div>`;
  }

  function handleOrderChoice(button) {
    if (state.phaseDone || button.classList.contains('done')) return;
    const choice = Number(button.dataset.order);
    state.attempts += 1;
    const expected = state.orderIndex + 1;
    if (choice !== expected) {
      tone('soft');
      setFeedback(`再想一想：先找到第 ${expected} 步。`, 'soft');
      button.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'translateX(0)' }], { duration: 260 });
      return;
    }
    tone('good');
    button.classList.add('done');
    button.classList.remove('next');
    state.orderIndex += 1;
    if (state.orderIndex === 3) completePhase('顺序排好啦！露露知道下一步该做什么。');
    else {
      const next = document.querySelector(`[data-order="${state.orderIndex + 1}"]`);
      if (next) next.classList.add('next');
      setFeedback(`第 ${state.orderIndex} 步完成！继续找下一步。`, 'good');
    }
  }

  function renderRoute() {
    const cells = [];
    for (let row = 0; row < 5; row += 1) {
      for (let col = 0; col < 5; col += 1) {
        const key = `${row}-${col}`;
        const isBlocked = blockedCells.has(key);
        const isCurrent = row === state.route[0] && col === state.route[1];
        const isTarget = row === 4 && col === 4;
        const onPath = routePath.some(([pathRow, pathCol]) => pathRow === row && pathCol === col);
        const content = isCurrent ? '🐇' : isTarget ? '✦' : isBlocked ? '·' : onPath ? '•' : '';
        cells.push(`<button class="route-cell ${isBlocked ? 'blocked' : ''} ${isCurrent ? 'current' : ''} ${isTarget ? 'target' : ''} ${onPath ? 'path' : ''}" type="button" data-row="${row}" data-col="${col}" ${isBlocked ? 'disabled' : ''}><span class="cell-label">${content}</span></button>`);
      }
    }
    ui.taskArea.innerHTML = `<div class="route-wrap"><div class="route-legend"><span>🐇 露露的当前位置</span><strong>✦ 星芽塔</strong></div><div class="route-grid">${cells.join('')}</div><p class="sequence-note">只走相邻格子，遇到石头就换一条路。</p></div>`;
  }

  function handleRouteChoice(button) {
    if (state.phaseDone || button.disabled) return;
    const row = Number(button.dataset.row);
    const col = Number(button.dataset.col);
    const [currentRow, currentCol] = state.route;
    const distance = Math.abs(row - currentRow) + Math.abs(col - currentCol);
    if (distance !== 1) {
      tone('soft');
      setFeedback('一次走一格，先看看露露旁边的发光格。', 'soft');
      button.animate([{ transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], { duration: 240 });
      return;
    }
    tone('tap');
    state.routeHistory.push([...state.route]);
    state.route = [row, col];
    if (row === 4 && col === 4) {
      completePhase('路线规划成功！星芽塔收到光啦。');
      return;
    }
    renderRoute();
    ui.undoButton.disabled = false;
    setFeedback('走得很好！继续沿着菌丝光点前进。', 'good');
  }

  function undoRoute() {
    if (state.phaseIndex !== 4 || state.routeHistory.length === 0 || state.phaseDone) return;
    state.route = state.routeHistory.pop();
    renderRoute();
    ui.undoButton.disabled = state.routeHistory.length === 0;
    setFeedback('已经退回一步，再试试另一条相邻的路。');
    tone('tap');
  }

  function completePhase(message) {
    state.phaseDone = true;
    state.stars = Math.min(5, state.stars + 1);
    tone(state.phaseIndex === phases.length - 1 ? 'complete' : 'good');
    setFeedback(message, 'good');
    const taskArea = ui.taskArea;
    taskArea.innerHTML = `<div class="completion-box"><div class="completion-icon">✦</div><h3>这一站完成啦</h3><p>${message}</p><button class="button button-primary" type="button" id="continueButton">继续探险 <b>→</b></button></div>`;
    updateHeader();
    ui.undoButton.disabled = true;
    document.querySelector('#continueButton').addEventListener('click', advancePhase, { once: true });
  }

  function advancePhase() {
    if (!state.phaseDone) return;
    if (state.phaseIndex === phases.length - 1) {
      finishGame();
      return;
    }
    state.phaseIndex += 1;
    state.orderIndex = 0;
    state.routeHistory = [];
    if (state.phaseIndex === 4) state.route = [0, 0];
    renderPhase();
    speak(phases[state.phaseIndex].description);
  }

  function finishGame() {
    ui.finishStars.textContent = String(state.stars);
    ui.finishHints.textContent = String(state.hints);
    showScreen(ui.finish);
    speak('星芽塔亮起来啦！你完成了五个小任务。');
    tone('complete');
  }

  function resetCurrentPhase() {
    if (!state.started) return;
    if (state.phaseDone) state.stars = Math.max(0, state.stars - 1);
    state.phaseDone = false;
    if (state.phaseIndex === 0) renderMemory();
    if (state.phaseIndex === 1) renderEnglish();
    if (state.phaseIndex === 2) renderMath();
    if (state.phaseIndex === 3) { state.orderIndex = 0; renderOrder(); }
    if (state.phaseIndex === 4) { state.route = [0, 0]; state.routeHistory = []; renderRoute(); }
    setFeedback('这一站重新开始，慢慢观察就好。');
    updateHeader();
    tone('tap');
  }

  function giveHint() {
    if (!state.started || state.phaseDone) return;
    state.hints += 1;
    tone('hint');
    if (state.phaseIndex === 0) setFeedback(`小线索：第 ${state.memoryIndex + 1} 个是 ${tokenMeta[memorySequence[state.memoryIndex]].label}。`, 'good');
    if (state.phaseIndex === 1) { setFeedback('小线索：苹果的英文是 apple。点一下听听。', 'good'); speak('apple', 'en-US'); }
    if (state.phaseIndex === 2) setFeedback('小线索：把 2 朵和 3 朵放在一起，一共是 5 朵。', 'good');
    if (state.phaseIndex === 3) setFeedback(`小线索：第 ${state.orderIndex + 1} 步是“${orderSteps[state.orderIndex].title}”。`, 'good');
    if (state.phaseIndex === 4) setFeedback('小线索：沿着浅绿色的菌丝光点，一次走一格。', 'good');
  }

  function repeatInstruction() {
    const phase = phases[state.phaseIndex];
    if (state.phaseIndex === 0) speak('记住萤火虫的顺序。闪光结束后，按相同顺序点亮花瓣。');
    if (state.phaseIndex === 1) speak('Which word is this? Apple.');
    if (state.phaseIndex === 2) speak('Two plus three. How many dew drops altogether?');
    if (state.phaseIndex === 3) speak('先找到罗盘，再收集露珠，最后点亮星芽塔。');
    if (state.phaseIndex === 4) speak('每次走一格，规划通往星芽塔的路。');
    setFeedback(phase.description);
    tone('hint');
  }

  function goHome() {
    state.started = false;
    window.clearTimeout(state.memoryTimer);
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    showScreen(ui.start);
  }

  ui.startButton.addEventListener('click', () => { tone('tap'); startGame(); speak('跟着露露开始探险吧！'); });
  ui.replayButton.addEventListener('click', () => { tone('tap'); startGame(); });
  ui.homeButton.addEventListener('click', goHome);
  ui.finishHomeButton.addEventListener('click', goHome);
  ui.hintButton.addEventListener('click', giveHint);
  ui.speakButton.addEventListener('click', repeatInstruction);
  ui.resetButton.addEventListener('click', resetCurrentPhase);
  ui.undoButton.addEventListener('click', undoRoute);
  ui.parentButton.addEventListener('click', () => { if (typeof ui.parentDialog.showModal === 'function') ui.parentDialog.showModal(); else ui.parentDialog.setAttribute('open', ''); });
  ui.closeParentButton.addEventListener('click', () => ui.parentDialog.close());
  ui.dialogOkayButton.addEventListener('click', () => ui.parentDialog.close());
  ui.parentDialog.addEventListener('click', (event) => { if (event.target === ui.parentDialog) ui.parentDialog.close(); });
  ui.taskArea.addEventListener('click', (event) => {
    const memoryButton = event.target.closest('[data-memory]');
    const englishButton = event.target.closest('[data-english]');
    const mathButton = event.target.closest('[data-math]');
    const orderButton = event.target.closest('[data-order]');
    const routeButton = event.target.closest('[data-row][data-col]');
    if (memoryButton) handleMemoryChoice(memoryButton);
    else if (englishButton) handleEnglishChoice(englishButton);
    else if (mathButton) handleMathChoice(mathButton);
    else if (orderButton) handleOrderChoice(orderButton);
    else if (routeButton) handleRouteChoice(routeButton);
  });

  showScreen(ui.start);
})();
