(() => {
  'use strict';

  const members = {
    stone: { id: 'stone', name: '磐响', role: '岩壳守护者', symbol: '◈', skill: '稳稳踏步', skillText: '稳住附近的机关与水流。', startXp: 0 },
    kite: { id: 'kite', name: '风邮', role: '风筝鳐旅者', symbol: '◇', skill: '借风滑翔', skillText: '读懂风向，拨动古老风舵。', startXp: 0 },
    prism: { id: 'prism', name: '棱灯', role: '盐晶学者', symbol: '⬡', skill: '盐晶折光', skillText: '引导光线，唤醒沉睡的水闸。', startXp: 0 },
  };

  const memoryOrder = ['goldBell', 'blueBell'];
  const bellNames = { goldBell: '金潮铃', blueBell: '蓝潮铃' };
  const itemCatalog = {
    windKnot: { name: '长者的风结珠', icon: '〰' },
    dewCrystal: { name: '露水晶', icon: '💧' },
    tideBadge: { name: '潮铃徽章', icon: '♧' },
    saltShell: { name: '盐岩护符', icon: '◈' },
  };

  const ui = {
    start: document.querySelector('#startScreen'),
    game: document.querySelector('#gameScreen'),
    finish: document.querySelector('#finishScreen'),
    startButton: document.querySelector('#startButton'),
    homeButton: document.querySelector('#homeButton'),
    parentButton: document.querySelector('#parentButton'),
    parentDialog: document.querySelector('#parentDialog'),
    closeParentButton: document.querySelector('#closeParentButton'),
    dialogOkayButton: document.querySelector('#dialogOkayButton'),
    challengeDialog: document.querySelector('#challengeDialog'),
    challengeContent: document.querySelector('#challengeContent'),
    closeChallengeButton: document.querySelector('#closeChallengeButton'),
    worldScene: document.querySelector('#worldScene'),
    partyList: document.querySelector('#partyList'),
    locationPath: document.querySelector('#locationPath'),
    questTitle: document.querySelector('#questTitle'),
    questDescription: document.querySelector('#questDescription'),
    questSteps: document.querySelector('#questSteps'),
    progressBar: document.querySelector('#progressBar'),
    progressText: document.querySelector('#progressText'),
    hintText: document.querySelector('#hintText'),
    inventoryItems: document.querySelector('#inventoryItems'),
    inventoryCount: document.querySelector('#inventoryCount'),
    activeSkillIcon: document.querySelector('#activeSkillIcon'),
    activeSkillName: document.querySelector('#activeSkillName'),
    activeSkillDescription: document.querySelector('#activeSkillDescription'),
    sceneLocationName: document.querySelector('#sceneLocationName'),
    sceneLocationStatus: document.querySelector('#sceneLocationStatus'),
    interactionIcon: document.querySelector('#interactionIcon'),
    interactionKicker: document.querySelector('#interactionKicker'),
    interactionTitle: document.querySelector('#interactionTitle'),
    interactionText: document.querySelector('#interactionText'),
    interactButton: document.querySelector('#interactButton'),
    feedback: document.querySelector('#feedback'),
    feedbackText: document.querySelector('#feedbackText'),
    dialoguePortrait: document.querySelector('#dialoguePortrait'),
    dialogueSpeaker: document.querySelector('#dialogueSpeaker'),
    dialogueText: document.querySelector('#dialogueText'),
    dialogueContinueButton: document.querySelector('#dialogueContinueButton'),
    repeatButton: document.querySelector('#repeatButton'),
    hintButton: document.querySelector('#hintButton'),
    restartButton: document.querySelector('#restartButton'),
    repeatMemoryButton: document.querySelector('#replayMemoryButton'),
    journalHintButton: document.querySelector('#journalHintButton'),
    repeatInstructionButton: document.querySelector('#repeatInstructionButton'),
    memoryPattern: document.querySelector('#memoryPattern'),
    finishXp: document.querySelector('#finishXp'),
    finishItems: document.querySelector('#finishItems'),
    replayButton: document.querySelector('#replayButton'),
    finishHomeButton: document.querySelector('#finishHomeButton'),
  };

  const hotspotInfo = {
    elder: { icon: '♧', name: '潮壳长者', kicker: 'STORY ENCOUNTER', description: '听听这座浮岛上发生的事。', action: '交谈', location: '倒雨台' },
    wind: { icon: '⌁', name: '风舵', kicker: 'WORLD OBJECT', description: '风舵上的云朵符号似乎指向蓝色。', action: '调查风舵', location: '倒雨台' },
    plate: { icon: '⏣', name: '稳流板', kicker: 'ANCIENT MECHANISM', description: '厚实的齿轮板需要一位可靠伙伴帮忙。', action: '查看机关', location: '倒雨台' },
    gate: { icon: '⇅', name: '倒流水闸', kicker: 'ANCIENT MECHANISM', description: '两滴露水和三滴露水能唤醒它吗？', action: '检查水闸', location: '倒雨台' },
    goldBell: { icon: '♧', name: '金潮铃', kicker: 'TIDE-BELL', description: '金色铃铛的声音听起来很熟悉。', action: '敲响潮铃', location: '倒雨台' },
    blueBell: { icon: '♧', name: '蓝潮铃', kicker: 'TIDE-BELL', description: '蓝色铃铛的声音听起来很熟悉。', action: '敲响潮铃', location: '倒雨台' },
    pool: { icon: '✿', name: '蓄水窝', kicker: 'SAFE HAVEN', description: '雨籽兽的家就在云朵后方。', action: '护送伙伴回家', location: '蓄水窝' },
  };

  let state = createState();

  function createState() {
    return {
      started: false,
      finished: false,
      questAccepted: false,
      selectedMember: 'stone',
      selectedHotspot: 'elder',
      location: 'terrace',
      windAligned: false,
      waterBraced: false,
      gateCharged: false,
      bellIndex: 0,
      bellMisses: 0,
      challengeAttempts: 0,
      memoryVisible: false,
      memoryTimer: null,
      memoryVersion: 0,
      inventory: [],
      xp: { stone: 0, kite: 0, prism: 0 },
      hints: 0,
      dialogueQueue: [],
      lastDialogue: { speaker: '潮壳长者', icon: '♧', text: '欢迎来到浮脊群屿，小旅人。溪流正倒着往天空爬，雨籽兽被困在旧蓄水窝。你愿意帮我找回失去的风向吗？' },
      audioContext: null,
    };
  }

  function showScreen(screen) {
    [ui.start, ui.game, ui.finish].forEach((item) => item.classList.add('is-hidden'));
    screen.classList.remove('is-hidden');
  }

  function tone(kind = 'tap') {
    try {
      if (!state.audioContext) state.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const context = state.audioContext;
      if (context.state === 'suspended') context.resume();
      const presets = { tap: [440, .045, .08], good: [660, .07, .17], hint: [520, .04, .12], soft: [270, .035, .1], reward: [790, .09, .3] };
      const [frequency, volume, duration] = presets[kind] || presets.tap;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.0001, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(volume, context.currentTime + .015);
      gain.gain.exponentialRampToValueAtTime(.0001, context.currentTime + duration);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + duration + .03);
    } catch (error) {
      return;
    }
  }

  function speak(text, lang = 'zh-CN') {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = lang === 'en-US' ? .82 : .9;
    utterance.pitch = 1.02;
    window.speechSynthesis.speak(utterance);
  }

  function setFeedback(message, kind = '') {
    ui.feedback.classList.remove('good', 'soft');
    if (kind) ui.feedback.classList.add(kind);
    ui.feedbackText.textContent = message;
  }

  function setDialogue(speaker, icon, text, queue = []) {
    state.lastDialogue = { speaker, icon, text };
    state.dialogueQueue = [...queue];
    renderDialogue();
  }

  function renderDialogue() {
    ui.dialogueSpeaker.textContent = state.lastDialogue.speaker;
    ui.dialoguePortrait.textContent = state.lastDialogue.icon;
    ui.dialogueText.textContent = state.lastDialogue.text;
    ui.dialogueContinueButton.innerHTML = state.dialogueQueue.length ? '继续 <b>→</b>' : '听完啦 <b>✓</b>';
  }

  function advanceDialogue() {
    if (state.dialogueQueue.length) {
      state.lastDialogue = state.dialogueQueue.shift();
      renderDialogue();
      tone('tap');
      return;
    }
    setFeedback('线索已经记进日志。继续探索场景，寻找发光的地点。', 'good');
    tone('tap');
  }

  function objectiveFlags() {
    return {
      elder: state.questAccepted,
      wind: state.windAligned,
      gate: state.waterBraced && state.gateCharged,
      bells: state.bellIndex === memoryOrder.length,
      rescue: state.finished,
    };
  }

  function allMechanismsReady() {
    return state.windAligned && state.waterBraced && state.gateCharged && state.bellIndex === memoryOrder.length;
  }

  function renderQuest() {
    const flags = objectiveFlags();
    Object.entries(flags).forEach(([key, complete], index) => {
      const item = ui.questSteps.querySelector(`[data-step="${key}"]`);
      if (!item) return;
      item.classList.toggle('done', complete);
      const nextIncomplete = Object.entries(flags).find(([stepKey, stepComplete]) => !stepComplete)?.[0];
      item.classList.toggle('current', !complete && key === nextIncomplete);
      item.querySelector('span').textContent = complete ? '✓' : String(index + 1);
    });
    const count = Object.values(flags).filter(Boolean).length;
    ui.progressText.textContent = `${count} / 5`;
    ui.progressBar.style.width = `${count * 20}%`;
    if (!state.questAccepted) {
      ui.questTitle.textContent = '修好倒流的水闸';
      ui.questDescription.textContent = '向岛上的潮壳长者打听水流异常的线索。';
    } else if (!state.windAligned) {
      ui.questTitle.textContent = '修好倒流的水闸';
      ui.questDescription.textContent = '转动风舵，让逆流溪水重新找到方向。';
    } else if (!state.waterBraced || !state.gateCharged) {
      ui.questTitle.textContent = '修好倒流的水闸';
      ui.questDescription.textContent = '稳住齿轮板，再用露水晶唤醒旧水闸。';
    } else if (state.bellIndex < memoryOrder.length) {
      ui.questTitle.textContent = '修好倒流的水闸';
      ui.questDescription.textContent = '按你记下的顺序，依次敲响两枚潮铃。';
    } else if (!state.finished) {
      ui.questTitle.textContent = '送雨籽兽回家';
      ui.questDescription.textContent = '水路恢复了，蓄水窝已经亮起。去看看雨籽兽吧。';
    } else {
      ui.questTitle.textContent = '章节完成';
      ui.questDescription.textContent = '这段旅程写进了风盐小队的旅行日志。';
    }
  }

  function renderLocationPath() {
    ui.locationPath.querySelectorAll('[data-location]').forEach((button) => {
      const location = button.dataset.location;
      button.classList.toggle('complete', location === 'cloudport' && state.questAccepted);
      button.classList.toggle('current', location === 'terrace' && !state.finished);
      button.classList.toggle('current', location === 'pool' && state.finished);
      button.classList.toggle('locked', location === 'pool' && !allMechanismsReady());
      if (location === 'pool') button.disabled = !allMechanismsReady();
    });
    ui.sceneLocationName.textContent = state.finished ? '蓄水窝' : state.location === 'cloudport' ? '云港' : '倒雨台';
    ui.sceneLocationStatus.textContent = state.finished ? '雨籽兽的安全家园' : state.questAccepted ? '主线委托 · 寻找水闸线索' : '潮壳长者等候你';
  }

  function renderMemory() {
    ui.memoryPattern.classList.toggle('hidden', !state.memoryVisible);
    if (state.memoryVisible) {
      ui.memoryPattern.innerHTML = '<span aria-label="金色潮铃">♧</span><i>→</i><span aria-label="蓝色潮铃">♧</span>';
      ui.memoryPattern.classList.add('revealed');
    } else {
      ui.memoryPattern.innerHTML = '<span>？</span><i>→</i><span>？</span>';
      ui.memoryPattern.classList.remove('revealed');
    }
  }

  function renderParty() {
    const member = members[state.selectedMember];
    ui.partyList.querySelectorAll('[data-party-member]').forEach((button) => {
      const id = button.dataset.partyMember;
      const selected = id === state.selectedMember;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
      const percent = Math.min(100, state.xp[id]);
      button.querySelector(`[data-xp="${id}"]`).style.width = `${percent}%`;
      button.querySelector('.party-copy strong small').textContent = `Lv. ${1 + Math.floor(state.xp[id] / 100)}`;
    });
    ui.activeSkillIcon.textContent = member.symbol;
    ui.activeSkillName.textContent = member.skill;
    ui.activeSkillDescription.textContent = member.skillText;
  }

  function renderInventory() {
    ui.inventoryCount.textContent = `${state.inventory.length} 件`;
    if (!state.inventory.length) {
      ui.inventoryItems.innerHTML = '<span class="empty-item">找到的物品会放在这里</span>';
      return;
    }
    ui.inventoryItems.innerHTML = state.inventory.map((id) => `<span class="inventory-item"><b>${itemCatalog[id].icon}</b>${itemCatalog[id].name}</span>`).join('');
  }

  function hotspotComplete(id) {
    if (id === 'elder') return state.questAccepted;
    if (id === 'wind') return state.windAligned;
    if (id === 'plate') return state.waterBraced;
    if (id === 'gate') return state.gateCharged;
    if (id === 'goldBell') return state.bellIndex > 0;
    if (id === 'blueBell') return state.bellIndex > 1;
    return id === 'pool' && state.finished;
  }

  function hotspotLocked(id) {
    if (id === 'pool') return !allMechanismsReady();
    if (id === 'blueBell' || id === 'goldBell') return !state.gateCharged;
    return false;
  }

  function renderHotspots() {
    ui.worldScene.querySelectorAll('[data-hotspot]').forEach((button) => {
      const id = button.dataset.hotspot;
      button.classList.toggle('selected', id === state.selectedHotspot);
      button.classList.toggle('complete', hotspotComplete(id));
      button.classList.toggle('locked', hotspotLocked(id));
      button.disabled = hotspotLocked(id);
    });
  }

  function getInteraction() {
    const target = hotspotInfo[state.selectedHotspot];
    const member = members[state.selectedMember];
    if (!state.questAccepted && state.selectedHotspot !== 'elder') return { icon: target.icon, kicker: 'QUEST LOCKED', title: '先听听长者的委托', text: '和潮壳长者聊过后，再调查浮岛上的机关。', action: '返回长者', disabled: true };
    if (state.selectedHotspot === 'elder') {
      return state.questAccepted
        ? { icon: target.icon, kicker: target.kicker, title: '潮壳长者', text: '长者微笑着指向上方的风舵。', action: '再次交谈' }
        : { icon: target.icon, kicker: target.kicker, title: '长者想和小队说话', text: '点击潮壳长者，听听水闸发生了什么。', action: '交谈' };
    }
    if (state.selectedHotspot === 'wind') {
      if (state.windAligned) return { icon: target.icon, kicker: target.kicker, title: '风舵已经转向蓝云', text: '风从浮岛上方轻轻吹过。', action: '查看风舵', disabled: true };
      if (member.id !== 'kite') return { icon: member.symbol, kicker: 'PARTNER SKILL', title: `请让风邮来帮忙`, text: '风邮最会听风，选中他再使用借风滑翔。', action: '选择风邮', disabled: true };
      return { icon: target.icon, kicker: target.kicker, title: '云朵标记指向蓝色', text: '使用借风滑翔，把风舵转向蓝云。', action: '使用借风滑翔' };
    }
    if (state.selectedHotspot === 'plate') {
      if (state.waterBraced) return { icon: target.icon, kicker: target.kicker, title: '水道已经安定', text: '稳流板固定住了摇晃的溪道。', action: '查看稳流板', disabled: true };
      if (member.id !== 'stone') return { icon: member.symbol, kicker: 'PARTNER SKILL', title: '这个机关需要磐响', text: '换磐响来稳稳踩住厚重的齿轮板。', action: '选择磐响', disabled: true };
      if (!state.windAligned) return { icon: target.icon, kicker: target.kicker, title: '稳流板仍被风压住', text: '先把风舵转向蓝云，再来操作稳流板。', action: '等待风向稳定', disabled: true };
      return { icon: target.icon, kicker: target.kicker, title: '齿轮板摇晃着', text: '使用磐响的稳稳踏步，让水流暂时停下来。', action: '稳住水流' };
    }
    if (state.selectedHotspot === 'gate') {
      if (state.gateCharged) return { icon: target.icon, kicker: target.kicker, title: '旧水闸恢复了', text: '水流向前流动，通往潮铃的小路出现了。', action: '查看水闸', disabled: true };
      if (!state.windAligned || !state.waterBraced) return { icon: target.icon, kicker: target.kicker, title: '水闸还不能启动', text: '先转风舵、稳住水流，再让棱灯来折射光线。', action: '准备机关', disabled: true };
      if (member.id !== 'prism') return { icon: member.symbol, kicker: 'PARTNER SKILL', title: '这个机关需要棱灯', text: '选中棱灯，让盐晶折光对准露水槽。', action: '选择棱灯', disabled: true };
      return { icon: target.icon, kicker: target.kicker, title: '露水槽等着发光', text: '两滴露水加三滴露水，一共需要几滴？', action: '使用盐晶折光' };
    }
    if (state.selectedHotspot === 'goldBell' || state.selectedHotspot === 'blueBell') {
      if (!state.gateCharged) return { icon: target.icon, kicker: target.kicker, title: '潮铃被旧水闸隔开', text: '先修好水闸，石桥才会落下来。', action: '查看潮铃', disabled: true };
      const expected = memoryOrder[state.bellIndex];
      if (!expected) return { icon: target.icon, kicker: target.kicker, title: '两枚潮铃都响过了', text: '蓄水窝的道路已经连通。', action: '返回蓄水窝' };
      if (expected !== state.selectedHotspot) return { icon: target.icon, kicker: 'TIDE-BELL MEMORY', title: `下一枚要敲${bellNames[expected]}`, text: '听过的顺序可以随时重播；选错不会扣分。', action: `先找${bellNames[expected]}` };
      return { icon: target.icon, kicker: target.kicker, title: `找到${bellNames[expected]}啦`, text: `按记忆敲响第 ${state.bellIndex + 1} 枚潮铃。`, action: `敲响${bellNames[expected]}` };
    }
    if (state.selectedHotspot === 'pool') {
      if (state.finished) return { icon: target.icon, kicker: target.kicker, title: '雨籽兽的新家', text: '小小的雨籽兽在蓄水窝里快乐地转圈。', action: '看看蓄水窝' };
      return { icon: target.icon, kicker: target.kicker, title: '蓄水窝的路打开了', text: '三只雨籽兽就在等你们。', action: '送它们回家' };
    }
    return { icon: target.icon, kicker: target.kicker, title: target.name, text: target.description, action: target.action };
  }

  function renderInteraction() {
    const interaction = getInteraction();
    ui.interactionIcon.textContent = interaction.icon;
    ui.interactionKicker.textContent = interaction.kicker;
    ui.interactionTitle.textContent = interaction.title;
    ui.interactionText.textContent = interaction.text;
    ui.interactButton.querySelector('span').textContent = interaction.action;
    ui.interactButton.disabled = Boolean(interaction.disabled) || state.finished;
  }

  function renderGame() {
    renderQuest();
    renderLocationPath();
    renderMemory();
    renderParty();
    renderInventory();
    renderHotspots();
    renderInteraction();
  }

  function startMission() {
    clearTimeout(state.memoryTimer);
    state = createState();
    state.started = true;
    showScreen(ui.game);
    renderGame();
    setFeedback('欢迎来到浮脊群屿。先和潮壳长者交谈，接下这段旅程。');
    setDialogue('潮壳长者', '♧', '欢迎来到浮脊群屿，小旅人。溪水正倒着往天空爬，雨籽兽被困在旧蓄水窝。你愿意帮我找回失去的风向吗？', [
      { speaker: '潮壳长者', icon: '♧', text: '先拜访倒雨台的风舵工坊。把风舵指向蓝云，溪水就会记起回家的方向。' },
      { speaker: '风邮', icon: '◇', text: '我能听见风的声音！有需要的话，记得带上我。' },
    ]);
  }

  function selectMember(id) {
    if (!members[id] || state.finished) return;
    state.selectedMember = id;
    renderParty();
    renderInteraction();
    const member = members[id];
    setFeedback(`${member.name}加入了对话。${member.skillText}`, 'good');
    tone('tap');
  }

  function selectHotspot(id) {
    if (!hotspotInfo[id]) return;
    if (hotspotLocked(id)) {
      setFeedback(id === 'pool' ? '蓄水窝还在远处。先完成风舵、水闸与潮铃的委托。' : '这处地点现在还无法前往。', 'soft');
      tone('soft');
      return;
    }
    state.selectedHotspot = id;
    renderHotspots();
    renderInteraction();
    const target = hotspotInfo[id];
    setFeedback(`发现了${target.name}。查看右侧线索，决定让谁来互动。`, 'good');
    tone('tap');
  }

  function addItem(itemId) {
    if (!state.inventory.includes(itemId)) state.inventory.push(itemId);
  }

  function awardXp(memberId, value) {
    state.xp[memberId] += value;
    renderParty();
  }

  function acceptQuest() {
    state.questAccepted = true;
    addItem('windKnot');
    awardXp('stone', 8);
    renderGame();
    revealMemory(2600);
    setDialogue('潮壳长者', '♧', '谢谢你们。记住，先敲金潮铃，再敲蓝潮铃——那是我们祖辈留下的回家歌。');
    setFeedback('委托已记入日志，长者把一枚风结珠放进了旅行袋。', 'good');
    tone('good');
  }

  function interact() {
    if (state.finished) return;
    const hotspot = state.selectedHotspot;
    const member = members[state.selectedMember];
    if (hotspot === 'elder') {
      if (!state.questAccepted) acceptQuest();
      else {
        setDialogue('潮壳长者', '♧', state.windAligned ? '风向已经找回来了！现在让磐响稳住齿轮板，再请棱灯照亮水闸。' : '风舵旁有一圈蓝色的云纹。把它对准蓝云，风路就会重新接上。');
        setFeedback('长者又给了你一个温柔提示。', 'good');
      }
      return;
    }

    if (!state.questAccepted) {
      setFeedback('先和潮壳长者交谈，了解岛上的委托。', 'soft');
      return;
    }

    if (hotspot === 'wind') {
      if (state.windAligned) return;
      if (member.id !== 'kite') {
        setFeedback('风舵需要风邮的借风滑翔。先在左侧选中风邮。', 'soft');
        return;
      }
      openChallenge('english');
      return;
    }

    if (hotspot === 'plate') {
      if (state.waterBraced) {
        setFeedback('稳流板已经固定，不必重复操作。');
        return;
      }
      if (!state.windAligned) {
        setFeedback('风舵还没对准蓝云。先顺着风把风舵转好，再回来稳住水流。', 'soft');
        return;
      }
      if (member.id !== 'stone') {
        setFeedback('这里需要磐响的稳稳踏步。选中磐响再试。', 'soft');
        return;
      }
      state.waterBraced = true;
      awardXp(member.id, 25);
      addItem('saltShell');
      renderGame();
      setDialogue('磐响', '◈', '石板不再晃了！溪水听见了风声，终于不再往天空跑。');
      setFeedback('磐响稳住了齿轮板。小队得到一枚盐岩护符。', 'good');
      tone('good');
      return;
    }

    if (hotspot === 'gate') {
      if (state.gateCharged) {
        setFeedback('旧水闸已经亮起来，石桥通往潮铃平台。', 'good');
        return;
      }
      if (!state.windAligned || !state.waterBraced) {
        setFeedback('水闸暂时不回应。先转风舵，再稳住齿轮板。', 'soft');
        return;
      }
      if (member.id !== 'prism') {
        setFeedback('棱灯最懂盐晶折光。选中棱灯来唤醒水闸。', 'soft');
        return;
      }
      openChallenge('math');
      return;
    }

    if (hotspot === 'goldBell' || hotspot === 'blueBell') {
      if (!state.gateCharged) {
        setFeedback('潮铃平台还没有接通。先用露水晶唤醒水闸。', 'soft');
        return;
      }
      const expected = memoryOrder[state.bellIndex];
      if (!expected) {
        setFeedback('两枚潮铃都响过了。蓄水窝已经可以前往。', 'good');
        return;
      }
      if (hotspot !== expected) {
        state.bellMisses += 1;
        setFeedback(`顺序线索：先敲${bellNames[expected]}。不会扣分，再试一次。`, 'soft');
        setDialogue('棱灯', '⬡', '我在手册里看到两道光：先是金色，然后是蓝色。');
        if (state.bellMisses >= 2) revealMemory(2400);
        tone('soft');
        return;
      }
      state.bellIndex += 1;
      state.bellMisses = 0;
      if (state.bellIndex === 1) {
        addItem('dewCrystal');
        awardXp(member.id, 18);
        renderGame();
        setDialogue(member.name, member.symbol, '金潮铃响了。它的回声正指向蓝色的那一枚。');
        setFeedback('记忆顺序的第一步完成！棱灯把一颗露水晶送给了你。', 'good');
      } else {
        addItem('tideBadge');
        awardXp(member.id, 22);
        renderGame();
        setDialogue('潮壳长者', '♧', '两枚潮铃都听见你们的歌了。雨籽兽就在上方的蓄水窝里！');
        setFeedback('你按正确顺序敲响了两枚潮铃，蓄水窝的云桥展开了。', 'good');
      }
      tone('good');
      return;
    }

    if (hotspot === 'pool') {
      if (!allMechanismsReady()) {
        setFeedback('还差一个故事线索。看看日志里还没完成的委托。', 'soft');
        return;
      }
      state.finished = true;
      state.location = 'pool';
      state.xp.stone += 12;
      state.xp.kite += 12;
      state.xp.prism += 12;
      ui.finishXp.textContent = '+80';
      ui.finishItems.textContent = String(state.inventory.length);
      renderGame();
      setDialogue('风盐小队', '✿', '三只雨籽兽都回到蓄水窝啦。溪水也重新流向云港。');
      setFeedback('章节完成！新的冒险记录已经写进旅行袋。', 'good');
      tone('reward');
      window.setTimeout(() => showScreen(ui.finish), 500);
    }
  }

  function openChallenge(type) {
    state.challengeAttempts = 0;
    if (type === 'english') {
      ui.challengeContent.innerHTML = `<span class="panel-kicker">WIND VANE · ENGLISH WORD</span><div class="challenge-icon">🪁</div><h2 id="challengeTitle">风舵在寻找蓝云</h2><p>风邮看见了 <strong>BLUE CLOUD</strong>。BLUE 是哪一种颜色？</p><div class="challenge-options"><button class="challenge-option" type="button" data-answer="blue"><span>🔹</span><small>blue</small></button><button class="challenge-option" type="button" data-answer="coral"><span>🟠</span><small>coral</small></button></div><p class="dialog-feedback" id="dialogFeedback">选错也可以再试。可以点语音线索重听。</p><button class="replay-memory" id="speakChallengeButton" type="button">听一听：Turn to the blue cloud ♬</button>`;
      if (typeof ui.challengeDialog.showModal === 'function') ui.challengeDialog.showModal();
      document.querySelector('#speakChallengeButton').addEventListener('click', () => speak('Turn to the blue cloud. Blue.', 'en-US'));
      speak('Turn to the blue cloud. Blue.', 'en-US');
      return;
    }
    ui.challengeContent.innerHTML = `<span class="panel-kicker">OLD GATE · NUMBER CLUE</span><div class="challenge-icon">💧</div><h2 id="challengeTitle">露水槽需要五滴</h2><p>把图里的露水放在一起。两滴加三滴，一共是多少？</p><div class="count-model"><span>💧 💧</span><b>＋</b><span>💧 💧 💧</span></div><div class="challenge-equation">2 + 3 = ?</div><div class="challenge-options">${[4, 5, 6].map((number) => `<button class="challenge-option" type="button" data-answer="${number}">${number}</button>`).join('')}</div><p class="dialog-feedback" id="dialogFeedback">可以慢慢数图里的露水。错误答案不会消耗任何东西。</p>`;
    if (typeof ui.challengeDialog.showModal === 'function') ui.challengeDialog.showModal();
  }

  function answerChallenge(answer) {
    const member = members[state.selectedMember];
    const isEnglish = !state.windAligned && member.id === 'kite';
    const expected = isEnglish ? 'blue' : '5';
    const feedback = document.querySelector('#dialogFeedback');
    state.challengeAttempts += 1;
    if (answer !== expected) {
      tone('soft');
      feedback.textContent = isEnglish
        ? '蓝色的英文是 blue。看蓝色小菱形，再试一次。'
        : state.challengeAttempts >= 2 ? '两滴，再加三滴：数到 5 就对啦。' : '可以把两边的露水一个一个数起来，再试一次。';
      return;
    }
    ui.challengeDialog.close();
    if (isEnglish) {
      state.windAligned = true;
      awardXp(member.id, 25);
      addItem('windKnot');
      renderGame();
      setDialogue('风邮', '◇', 'BLUE! 风舵听懂了我的呼唤，水流现在会沿着蓝色风路前进。');
      setFeedback('风舵转向蓝云。风邮找到了一枚新的风结珠。', 'good');
    } else {
      state.gateCharged = true;
      awardXp(member.id, 25);
      addItem('dewCrystal');
      renderGame();
      setDialogue('棱灯', '⬡', '两滴加三滴等于五滴。盐晶把露水的光送进闸门，旧水路恢复了！');
      setFeedback('五滴露水启动水闸，通往潮铃平台的小桥打开了。', 'good');
    }
    tone('good');
  }

  function revealMemory(duration = 2400) {
    clearTimeout(state.memoryTimer);
    const version = ++state.memoryVersion;
    state.memoryVisible = true;
    renderMemory();
    state.memoryTimer = window.setTimeout(() => {
      if (state.memoryVersion !== version || state.finished) return;
      state.memoryVisible = false;
      renderMemory();
    }, duration);
  }

  function giveHint() {
    if (!state.started || state.finished) return;
    const hint = !state.questAccepted
      ? '先点左侧的潮壳长者，听他讲讲浮岛上的委托。'
      : !state.windAligned
        ? '选中风邮，再点场景里的风舵；BLUE 是蓝色。'
        : !state.waterBraced
          ? '选中磐响，再点稳流板，让溪水先安定下来。'
          : !state.gateCharged
            ? '选中棱灯，再点旧水闸；数一数两滴和三滴露水。'
            : state.bellIndex < memoryOrder.length
              ? `下一枚是${bellNames[memoryOrder[state.bellIndex]]}。可以重播潮铃笔记。`
              : '点亮蓄水窝，把雨籽兽安全送回家。';
    ui.hintText.textContent = hint;
    setFeedback(hint, 'good');
    if (hint.includes('潮铃笔记')) revealMemory(2400);
    tone('hint');
  }

  function repeatCurrentLine() {
    speak(state.lastDialogue.text);
    setFeedback('正在重播当前对话。');
    tone('hint');
  }

  function repeatInstruction() {
    let text = '和潮壳长者交谈，接下修复水闸的委托。';
    if (state.questAccepted && !state.windAligned) text = '选中风邮，再调查风舵。把风舵指向蓝云。';
    else if (state.windAligned && !state.waterBraced) text = '选择磐响，调查稳流板。';
    else if (state.waterBraced && !state.gateCharged) text = '选择棱灯，调查水闸。两滴加三滴等于五滴。';
    else if (state.gateCharged && state.bellIndex < 2) text = `按记忆敲响${bellNames[memoryOrder[state.bellIndex]]}。`;
    else if (allMechanismsReady()) text = '所有机关都启动了。前往蓄水窝送雨籽兽回家。';
    speak(text);
    setFeedback(text);
    tone('hint');
  }

  function resetMission() {
    if (!state.started) return;
    clearTimeout(state.memoryTimer);
    if (ui.parentDialog.open) ui.parentDialog.close();
    if (ui.challengeDialog.open) ui.challengeDialog.close();
    startMission();
  }

  function goHome() {
    clearTimeout(state.memoryTimer);
    state.started = false;
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (ui.parentDialog.open) ui.parentDialog.close();
    if (ui.challengeDialog.open) ui.challengeDialog.close();
    showScreen(ui.start);
  }

  ui.startButton.addEventListener('click', startMission);
  ui.replayButton.addEventListener('click', startMission);
  ui.homeButton.addEventListener('click', goHome);
  ui.finishHomeButton.addEventListener('click', goHome);
  ui.parentButton.addEventListener('click', () => ui.parentDialog.showModal());
  ui.closeParentButton.addEventListener('click', () => ui.parentDialog.close());
  ui.dialogOkayButton.addEventListener('click', () => ui.parentDialog.close());
  ui.closeChallengeButton.addEventListener('click', () => ui.challengeDialog.close());
  ui.challengeContent.addEventListener('click', (event) => {
    const answerButton = event.target.closest('[data-answer]');
    if (answerButton) answerChallenge(answerButton.dataset.answer);
  });
  ui.partyList.addEventListener('click', (event) => {
    const button = event.target.closest('[data-party-member]');
    if (button) selectMember(button.dataset.partyMember);
  });
  ui.worldScene.addEventListener('click', (event) => {
    const hotspot = event.target.closest('[data-hotspot]');
    if (hotspot) selectHotspot(hotspot.dataset.hotspot);
  });
  ui.interactButton.addEventListener('click', interact);
  ui.dialogueContinueButton.addEventListener('click', advanceDialogue);
  ui.hintButton.addEventListener('click', giveHint);
  ui.journalHintButton.addEventListener('click', giveHint);
  ui.repeatButton.addEventListener('click', repeatCurrentLine);
  ui.repeatInstructionButton.addEventListener('click', repeatInstruction);
  ui.repeatMemoryButton.addEventListener('click', () => revealMemory(2600));
  ui.restartButton.addEventListener('click', resetMission);
  ui.locationPath.addEventListener('click', (event) => {
    const button = event.target.closest('[data-location]');
    if (!button) return;
    if (button.dataset.location === 'cloudport') {
      setDialogue('风邮', '◇', '我们从云港出发，沿着漂浮的溪流来到了这里。现在要先把风的方向找回来。');
      setFeedback('云港已经记在旅行地图上。你们现在正在倒雨台探索。');
    } else if (button.dataset.location === 'pool' && allMechanismsReady()) {
      selectHotspot('pool');
    }
  });
  ui.parentDialog.addEventListener('click', (event) => { if (event.target === ui.parentDialog) ui.parentDialog.close(); });

  showScreen(ui.start);
})();
