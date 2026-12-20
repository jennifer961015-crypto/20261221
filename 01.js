let scene = "home";
let stars = [];
let clouds = [];
let buttonBounds;
let storyStartedAt = 0;
let storyScroll = 0;
let autoScrollStory = true;
let trainOffset = 0;
let completedStations = [];
let journeyLog = [];
let selectedStation = -1;
let selectedAnswer = -1;
let answerFeedback = "";
let journalOpen = false;
let ticketsOpen = false;
let mapTargets = [];
let forestQuestionIndex = 0;
let forestSelectedAnswer = -1;
let forestMessage = "";
let forestAnswerCorrect = false;
let forestPhase = "playing";
let forestLeaveAt = 0;
let historyQuestionIndex = 0;
let historyChoiceOrder = [];
let historySelectedOrder = [];
let historyMessage = "";
let historyAnswerCorrect = false;
let historyPhase = "playing";
let historyLeaveAt = 0;
let planetQuestionIndex = 0;
let planetSelectedAnswer = -1;
let planetMessage = "";
let planetAnswerCorrect = false;
let planetPhase = "playing";
let planetLeaveAt = 0;
let futureQuestionIndex = 0;
let futureSelectedAnswer = -1;
let futureMessage = "";
let futureAnswerCorrect = false;
let futurePhase = "playing";
let futureLeaveAt = 0;
let finaleStartedAt = 0;
let bgmEnabled = true;
let bgmVolume = 0.58;
let bgmUnlocked = false;
let bgmUnlocking = false;
let bgmAudioContext = null;
let bgmVoices = null;
let bgmMasterGain = null;
let bgmCurrentTrack = null;
let bgmRequestedTrack = null;
let bgmPendingTrack = null;
let bgmTransitionAt = 0;
let bgmStep = 0;
let bgmNextStepAt = 0;
let bgmSliderDragging = false;

const forestQuestions = [
  {
    question: "植物在光照下進行光合作用，主要吸收哪些原料？",
    choices: ["二氧化碳和水", "氧氣和葡萄糖", "氮氣和氧氣", "水和氧氣"],
    answer: 0,
    hint: "想想看：植物會從空氣吸收哪種氣體，再利用根部吸收什麼？",
    explanation: "答對了！植物利用光能，將二氧化碳和水合成葡萄糖，並釋出氧氣。"
  },
  {
    question: "食物鏈為「植物 → 毛毛蟲 → 青蛙 → 蛇」。假設青蛙是蛇在此食物鏈中的唯一食物，若青蛙數量減少，短期內最可能如何？",
    choices: ["毛毛蟲增加，蛇減少", "毛毛蟲減少，蛇增加", "植物增加，蛇增加", "毛毛蟲和蛇都增加"],
    answer: 0,
    hint: "青蛙會捕食毛毛蟲，也提供蛇食物；想想兩種動物各自失去了什麼。",
    explanation: "答對了！青蛙減少會使毛毛蟲較少被捕食，而蛇也會失去食物來源。"
  },
  {
    question: "若森林生產者儲存 20,000 kJ 能量，約有 10% 傳遞給下一營養階層，草食昆蟲約可獲得多少能量？",
    choices: ["2,000 kJ", "200 kJ", "20,000 kJ", "18,000 kJ"],
    answer: 0,
    hint: "將生產者的能量乘以 10%，也就是除以 10。",
    explanation: "答對了！能量傳遞效率約為 10%，所以草食昆蟲約可獲得 2,000 kJ。"
  }
];

const historyQuestions = [
  {
    title: "第一組・中國王朝更替",
    instruction: "將秦、漢與新朝的建立事件，依照發生時間由早到晚排列。",
    events: [
      "秦始皇統一六國，建立秦朝",
      "劉邦建立西漢",
      "王莽建立新朝",
      "劉秀建立東漢"
    ],
    displayOrder: [2, 0, 3, 1],
    hint: "秦朝最早；西漢之後，王莽建立新朝，劉秀再建立東漢。",
    explanation: "秦朝（前221年）→西漢（前202年）→新朝（9年）→東漢（25年）。王朝更替也反映了當時的政治變動。"
  },
  {
    title: "第二組・臺灣歷史",
    instruction: "將臺灣歷史上的政權更迭，依照發生時間由早到晚排列。",
    events: [
      "荷蘭人在臺灣南部建立據點",
      "鄭成功攻臺，建立鄭氏政權",
      "清朝取得臺灣並納入版圖",
      "日本開始統治臺灣"
    ],
    displayOrder: [1, 3, 0, 2],
    hint: "荷蘭勢力早於鄭氏政權；清朝接續鄭氏，日本統治則在更晚的時期。",
    explanation: "荷蘭據點（1624年）→鄭氏政權（1662年）→清朝統治（1683年）→日本統治（1895年）。"
  },
  {
    title: "第三組・書籍與印刷文化",
    instruction: "將東西方印刷技術與書籍發展，依照時間由早到晚排列。",
    events: [
      "東漢蔡倫改良造紙術",
      "唐代雕版印刷逐漸發展",
      "北宋畢昇發明活字印刷",
      "十五世紀古騰堡改良金屬活字印刷"
    ],
    displayOrder: [2, 0, 3, 1],
    hint: "造紙術的改良在東漢；雕版印刷、畢昇活字印刷接續出現，古騰堡則是十五世紀人物。",
    explanation: "造紙術改良（東漢）→雕版印刷（唐代）→畢昇活字印刷（北宋）→古騰堡金屬活字印刷（十五世紀）。"
  }
];

const planetQuestions = [
  {
    question: "湯匙放進透明水杯後，看起來像是彎折了，主要是什麼原因？",
    choices: ["光線在水和空氣交界處發生折射", "湯匙遇水後真的彎曲", "水把光線完全吸收", "光線沿直線反射回眼睛"],
    answer: 0,
    hint: "光從水進入空氣時，前進方向會改變。",
    explanation: "答對了！光線通過水和空氣的交界面時會折射，因此湯匙看起來像是彎折。"
  },
  {
    question: "把耳朵貼在桌面上，為什麼能聽見桌子另一端較輕微的敲擊聲？",
    choices: ["聲音振動能透過固體桌面傳播", "桌面把聲音變成光", "聲音只能在真空中傳播", "敲擊讓桌面產生新的聲源"],
    answer: 0,
    hint: "聲音是振動；除了空氣，固體也能傳遞振動。",
    explanation: "答對了！聲音能透過固體傳播，振動沿著桌面傳到耳朵，所以貼著桌面更容易聽見。"
  },
  {
    question: "窗邊的盆栽莖逐漸朝光源彎曲，這種生長現象稱為什麼？",
    choices: ["向光性", "向地性", "蒸散作用", "光合作用"],
    answer: 0,
    hint: "名稱就在現象裡：植物的莖朝著「光」的方向生長。",
    explanation: "答對了！植物莖具有向光性，光線會影響生長素分布，使背光側細胞伸長較多，莖便朝光源彎曲。"
  }
];

const futureQuestions = [
  {
    question: "生成式 AI 可以協助整理長篇文章，哪種使用方式最恰當？",
    choices: ["請 AI 整理重點，再回原文核對", "不檢查就直接交出 AI 的答案", "讓 AI 代替自己判斷所有事情", "認為 AI 提供的內容一定正確"],
    answer: 0,
    hint: "AI 可以協助整理，但仍要核對資料並由自己做判斷。",
    explanation: "答對了！AI 能協助摘要與整理，但可能出錯；使用者應回到原始資料核對，並對成果負責。"
  },
  {
    question: "看到網路貼文宣稱「某種飲料可以治好所有疾病」，應該怎麼做？",
    choices: ["立刻轉傳給所有朋友", "查證可靠來源並詢問醫療專業人員", "只看留言數就相信", "照貼文停止原本的治療"],
    answer: 1,
    hint: "健康資訊要找有根據的可靠來源，不能只憑貼文或人氣判斷。",
    explanation: "答對了！網路內容不一定正確；應查閱可信的醫療資訊，必要時詢問醫療專業人員。"
  },
  {
    question: "一個聊天網站要求你輸入住址和學校帳號，才能使用一般聊天功能，最安全的做法是什麼？",
    choices: ["全部填寫，方便網站認識你", "先公開在聊天室詢問大家", "不要提供不必要的個人資料，先確認服務與隱私規範", "使用同學的帳號代替"],
    answer: 2,
    hint: "住址和帳號都屬於個人資料；先想想這些資料是否真的必要。",
    explanation: "答對了！使用網路服務時應保護個人資料，確認蒐集目的與隱私規範，不提供不必要資訊。"
  }
];

const stations = [
  {
    name: "奇幻森林",
    topic: "自然與生態",
    color: [108, 183, 142],
    icon: "❧",
    question: "森林裡的蜜蜂正在減少，哪一種行動最能幫助植物繁衍？",
    choices: ["保護授粉昆蟲的棲地", "移除所有野花", "只種植一種樹木", "夜晚打開強烈照明"],
    answer: 0,
    hint: "想想看：誰會把花粉從一朵花帶到另一朵花？"
  },
  {
    name: "時光古城",
    topic: "歷史與文化",
    color: [210, 157, 105],
    icon: "⌂",
    question: "考古學家發現一件古代器物，怎麼做最能了解它的歷史？",
    choices: ["記錄出土位置並研究紋飾", "立刻丟掉不熟悉的器物", "只猜它的用途不做記錄", "把它清洗到看不見痕跡"],
    answer: 0,
    hint: "器物的出土位置和表面線索都能提供重要證據。"
  },
  {
    name: "知識星球",
    topic: "科學與生活",
    color: [119, 170, 223],
    icon: "✧",
    question: "夏天的冰塊放在桌上，最後變成水，這是什麼變化？",
    choices: ["凝固", "融化", "蒸發", "燃燒"],
    answer: 1,
    hint: "冰吸收周圍的熱，從固態變成液態。"
  },
  {
    name: "未來之城",
    topic: "AI與科技",
    color: [178, 137, 220],
    icon: "⌘",
    question: "使用 AI 整理資料時，哪個做法最負責任？",
    choices: ["不檢查就相信每個答案", "分享所有個人資料", "核對重要資訊並保護隱私", "讓 AI 代替自己做所有決定"],
    answer: 2,
    hint: "科技可以協助思考，但重要資訊仍要查證，也要保護個人資料。"
  }
];

const backgroundMusicTracks = {
  home: {
    tempo: 720, root: 60, gain: 0.62,
    scale: [0, 2, 4, 7, 9],
    chords: [[0, 4, 7], [5, 9, 12], [3, 7, 10], [4, 7, 11]],
    melody: [0, -1, 2, 4, -1, 2, 1, -1, 0, -1, 4, 2, -1, 1, 2, -1]
  },
  story: {
    tempo: 880, root: 57, gain: 0.37,
    scale: [0, 2, 3, 5, 7, 8, 10],
    chords: [[0, 3, 7], [5, 8, 12], [3, 7, 10], [4, 7, 11]],
    melody: [0, -1, -1, 2, -1, 1, 0, -1, 3, -1, 2, -1, 1, -1, -1, -1]
  },
  map: {
    tempo: 470, root: 62, gain: 0.6,
    scale: [0, 2, 4, 7, 9, 12],
    chords: [[0, 4, 7], [5, 9, 12], [3, 7, 10], [4, 7, 11]],
    melody: [0, 2, 4, -1, 5, 4, 2, -1, 4, 5, 7, -1, 6, 4, 2, -1]
  },
  forest: {
    tempo: 610, root: 65, gain: 0.52,
    scale: [0, 2, 4, 7, 9],
    chords: [[0, 4, 7], [5, 9, 12], [3, 7, 10], [0, 4, 7]],
    melody: [0, 2, -1, 4, 2, -1, 1, -1, 0, -1, 2, 4, -1, 2, 1, -1]
  },
  history: {
    tempo: 690, root: 60, gain: 0.49,
    scale: [0, 2, 4, 5, 7, 9, 11],
    chords: [[0, 4, 7], [2, 5, 9], [5, 9, 12], [4, 7, 11]],
    melody: [0, 2, 4, 2, 5, -1, 4, 2, 0, 3, 5, 4, 2, -1, 1, -1]
  },
  planet: {
    tempo: 650, root: 57, gain: 0.46,
    scale: [0, 3, 5, 7, 10],
    chords: [[0, 3, 7], [5, 8, 12], [3, 7, 10], [0, 3, 7]],
    melody: [0, -1, 2, -1, 4, 2, -1, 1, 0, -1, 3, -1, 2, -1, 1, -1]
  },
  future: {
    tempo: 440, root: 62, gain: 0.54,
    scale: [0, 2, 4, 6, 7, 9, 11],
    chords: [[0, 4, 7], [2, 6, 9], [5, 9, 12], [4, 7, 11]],
    melody: [0, 2, 4, 6, 4, 2, -1, 4, 5, 6, 4, 2, 1, -1, 2, -1]
  },
  finale: {
    tempo: 760, root: 60, gain: 0.68,
    scale: [0, 2, 4, 7, 9, 12],
    chords: [[0, 4, 7], [5, 9, 12], [3, 7, 10], [4, 7, 11]],
    melody: [0, 2, 4, -1, 7, 5, 4, 2, 0, -1, 2, 4, 5, 4, 2, -1]
  }
};

const story = [
  "在一個寧靜的夜晚，你收到了一張沒有目的地的神祕車票。",
  "車票上只寫著一句話：「下一站，是未知。」",
  "當你踏上月台，一輛閃爍著星光的列車緩緩駛來。車門打開，裡面只有一位神祕的列車長。",
  "「歡迎搭乘夢境列車。這趟旅程沒有固定的終點，每一站都藏著不同的知識與挑戰。你可能會走進奇妙的自然世界、穿越古老的歷史，也可能抵達充滿科技的未來城市。」",
  "列車長遞給你一張任務地圖。",
  "「準備好了嗎？真正的冒險不只是抵達目的地，而是在旅途中發現新的世界。」",
  "汽笛響起，列車正式啟程……"
].join("\n\n");

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("sans-serif");
  textAlign(CENTER, CENTER);
  makeSky();
  loadJourneyProgress();
}

function makeSky() {
  randomSeed(24);
  stars = [];
  clouds = [];
  const count = Math.floor((width * height) / 6500);
  for (let i = 0; i < count; i++) {
    stars.push({
      x: random(width),
      y: random(height),
      size: random(1, 3.2),
      phase: random(TWO_PI),
      speed: random(0.7, 1.8)
    });
  }
  for (let i = 0; i < 5; i++) {
    clouds.push({
      x: random(width),
      y: height * random(0.17, 0.83),
      size: random(0.7, 1.5),
      speed: random(0.12, 0.35),
      alpha: random(12, 30)
    });
  }
}

function draw() {
  drawSky();
  mapTargets = [];
  trainOffset = sin(millis() * 0.0007) * min(width, height) * 0.008;
  if (scene === "home") drawHome();
  if (scene === "story") drawStory();
  if (scene === "onboard") drawOnboard();
  if (scene === "map") drawDreamMap();
  if (scene === "station") drawStation();
  if (scene === "forest") drawForest();
  if (scene === "history") drawHistory();
  if (scene === "planet") drawPlanet();
  if (scene === "future") drawFuture();
  if (scene === "finale") drawFinale();
  updateBackgroundMusic();
  drawMusicControls();
}

function getBackgroundMusicTrack() {
  if (scene === "story") return "story";
  if (scene === "onboard" || scene === "map") return "map";
  if (scene === "forest") return "forest";
  if (scene === "history") return "history";
  if (scene === "planet") return "planet";
  if (scene === "future") return "future";
  if (scene === "finale") return "finale";
  if (scene === "station") {
    if (selectedStation === 0) return "forest";
    if (selectedStation === 1) return "history";
    if (selectedStation === 2) return "planet";
    if (selectedStation === 3) return "future";
  }
  return "home";
}

function updateBackgroundMusic() {
  const requestedTrack = getBackgroundMusicTrack();
  if (requestedTrack !== bgmRequestedTrack) {
    bgmRequestedTrack = requestedTrack;
    if (bgmUnlocked && bgmEnabled) requestBackgroundMusicTrack(requestedTrack);
  }

  if (!bgmUnlocked || !bgmEnabled || !bgmVoices) return;
  if (bgmPendingTrack && millis() >= bgmTransitionAt) {
    startBackgroundMusicTrack(bgmPendingTrack);
  }
  if (!bgmPendingTrack && bgmCurrentTrack && millis() >= bgmNextStepAt) {
    playBackgroundMusicStep();
    bgmNextStepAt = millis() + backgroundMusicTracks[bgmCurrentTrack].tempo;
  }
}

function unlockBackgroundMusicFromGesture(initialTrack) {
  if (bgmUnlocked || bgmUnlocking) return;
  const firstTrack = initialTrack || getBackgroundMusicTrack();
  bgmUnlocking = true;
  userStartAudio().then(() => {
    bgmUnlocking = false;
    bgmUnlocked = true;
    if (!bgmEnabled) return;
    createBackgroundMusicVoices();
    bgmCurrentTrack = null;
    bgmRequestedTrack = firstTrack;
    requestBackgroundMusicTrack(bgmRequestedTrack);
  }).catch((error) => {
    bgmUnlocking = false;
    console.warn("背景音樂無法啟動：", error);
  });
}

function resumeBackgroundMusicFromGesture() {
  if (!bgmUnlocked || bgmUnlocking) return;
  bgmUnlocking = true;
  userStartAudio().then(() => {
    bgmUnlocking = false;
    if (!bgmEnabled) return;
    createBackgroundMusicVoices();
    bgmCurrentTrack = null;
    bgmPendingTrack = null;
    bgmTransitionAt = 0;
    bgmRequestedTrack = getBackgroundMusicTrack();
    requestBackgroundMusicTrack(bgmRequestedTrack);
  }).catch((error) => {
    bgmUnlocking = false;
    console.warn("背景音樂無法恢復：", error);
  });
}

function createBackgroundMusicVoices() {
  if (bgmVoices) return;
  bgmAudioContext = getAudioContext();
  bgmMasterGain = bgmAudioContext.createGain();
  bgmMasterGain.gain.setValueAtTime(0, bgmAudioContext.currentTime);
  bgmMasterGain.connect(bgmAudioContext.destination);
  const voices = {
    pad: createBackgroundMusicVoice("triangle", 48),
    harmony: createBackgroundMusicVoice("sine", 60),
    bass: createBackgroundMusicVoice("sine", 36),
    lead: createBackgroundMusicVoice("triangle", 72),
    harp: createBackgroundMusicVoice("sine", 84)
  };
  bgmVoices = voices;
}

function createBackgroundMusicVoice(waveform, midiNote) {
  const oscillator = bgmAudioContext.createOscillator();
  const gain = bgmAudioContext.createGain();
  oscillator.type = waveform;
  oscillator.frequency.setValueAtTime(
    midiNoteToFrequency(midiNote), bgmAudioContext.currentTime
  );
  gain.gain.setValueAtTime(0, bgmAudioContext.currentTime);
  oscillator.connect(gain);
  gain.connect(bgmMasterGain);
  oscillator.start();
  return { oscillator, gain };
}

function midiNoteToFrequency(note) {
  return 440 * Math.pow(2, (note - 69) / 12);
}

function requestBackgroundMusicTrack(trackKey) {
  if (!bgmEnabled || !bgmUnlocked || !bgmVoices) return;
  if (trackKey === bgmCurrentTrack && !bgmPendingTrack) return;
  if (trackKey === bgmPendingTrack) return;

  if (trackKey === bgmCurrentTrack && bgmPendingTrack) {
    bgmPendingTrack = null;
    bgmTransitionAt = 0;
    setBackgroundMusicOutput(0.45);
    bgmNextStepAt = millis();
    return;
  }
  if (!bgmCurrentTrack) {
    startBackgroundMusicTrack(trackKey);
    return;
  }

  bgmPendingTrack = trackKey;
  bgmTransitionAt = millis() + 560;
  rampBackgroundMusicGain(bgmMasterGain.gain, 0, 0.48);
}

function startBackgroundMusicTrack(trackKey) {
  bgmCurrentTrack = trackKey;
  bgmPendingTrack = null;
  bgmTransitionAt = 0;
  bgmStep = 0;
  playBackgroundMusicStep();
  bgmNextStepAt = millis() + backgroundMusicTracks[trackKey].tempo;
  setBackgroundMusicOutput(0.9);
}

function playBackgroundMusicStep() {
  const track = backgroundMusicTracks[bgmCurrentTrack];
  if (!track || !bgmVoices) return;
  const step = bgmStep++;
  const chord = track.chords[Math.floor(step / 4) % track.chords.length];

  if (step % 4 === 0) {
    setBackgroundMusicFrequency(bgmVoices.pad,
      midiNoteToFrequency(track.root + chord[0] + 12), 0.55);
    setBackgroundMusicLevel(bgmVoices.pad, 0.07, 0.7);
    setBackgroundMusicFrequency(bgmVoices.harmony,
      midiNoteToFrequency(track.root + chord[1] + 12), 0.65);
    setBackgroundMusicLevel(bgmVoices.harmony, 0.04, 0.8);
    setBackgroundMusicFrequency(bgmVoices.bass,
      midiNoteToFrequency(track.root + chord[0] - 12), 0.35);
    setBackgroundMusicLevel(bgmVoices.bass, 0.045, 0.45);
  }

  const degree = track.melody[step % track.melody.length];
  if (degree < 0) return;
  const note = track.root + track.scale[degree % track.scale.length] + 12 +
    Math.floor(degree / track.scale.length) * 12;
  triggerBackgroundMusicNote(bgmVoices.lead, midiNoteToFrequency(note),
    0.15, 0.07, 0.42);

  if (step % 4 === 0 || step % 4 === 2) {
    const harpDegree = degree + 2;
    const harpNote = track.root + track.scale[harpDegree % track.scale.length] + 24 +
      Math.floor(harpDegree / track.scale.length) * 12;
    triggerBackgroundMusicNote(bgmVoices.harp, midiNoteToFrequency(harpNote),
      0.1, 0.025, 0.58);
  }
}

function rampBackgroundMusicGain(param, target, rampTime) {
  if (!bgmAudioContext || !param) return;
  const now = bgmAudioContext.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.linearRampToValueAtTime(target, now + max(0.01, rampTime));
}

function setBackgroundMusicFrequency(voice, frequency, rampTime) {
  const param = voice.oscillator.frequency;
  const now = bgmAudioContext.currentTime;
  param.cancelScheduledValues(now);
  param.setValueAtTime(param.value, now);
  param.linearRampToValueAtTime(frequency, now + max(0.01, rampTime));
}

function setBackgroundMusicLevel(voice, level, rampTime) {
  rampBackgroundMusicGain(voice.gain.gain, level, rampTime);
}

function triggerBackgroundMusicNote(voice, frequency, peak, attack, decay) {
  setBackgroundMusicFrequency(voice, frequency, 0.04);
  const gain = voice.gain.gain;
  const now = bgmAudioContext.currentTime;
  gain.cancelScheduledValues(now);
  gain.setValueAtTime(max(gain.value, 0.0001), now);
  gain.exponentialRampToValueAtTime(peak, now + attack);
  gain.exponentialRampToValueAtTime(0.0001, now + attack + decay);
}

function setBackgroundMusicOutput(rampTime) {
  if (!bgmMasterGain || !bgmEnabled || !bgmUnlocked || !bgmCurrentTrack) {
    if (bgmMasterGain) rampBackgroundMusicGain(bgmMasterGain.gain, 0, rampTime);
    return;
  }
  const track = backgroundMusicTracks[bgmCurrentTrack];
  rampBackgroundMusicGain(bgmMasterGain.gain, bgmVolume * track.gain, rampTime);
}

function toggleBackgroundMusic() {
  bgmEnabled = !bgmEnabled;
  if (!bgmEnabled) {
    bgmPendingTrack = null;
    bgmTransitionAt = 0;
    if (bgmVoices) {
      for (const voice of Object.values(bgmVoices)) {
        setBackgroundMusicLevel(voice, 0, 0.28);
      }
    }
    if (bgmMasterGain) rampBackgroundMusicGain(bgmMasterGain.gain, 0, 0.28);
    return;
  }
  if (bgmUnlocked) resumeBackgroundMusicFromGesture();
}

function musicControlLayout() {
  const panelW = min(width - 20, min(210, max(168, width * 0.22)));
  const panelH = 66;
  const x = width - panelW - 10;
  const y = 10;
  return {
    x, y, w: panelW, h: panelH,
    toggle: { x: x + 7, y: y + 6, w: panelW - 14, h: 25 },
    sliderStart: x + 49,
    sliderEnd: x + panelW - 37,
    sliderY: y + 48
  };
}

function drawMusicControls() {
  const bounds = musicControlLayout();
  noStroke();
  fill(12, 17, 47, 220);
  roundedRect(bounds.x, bounds.y, bounds.w, bounds.h, 15);
  stroke(205, 184, 145, 110);
  strokeWeight(1);
  noFill();
  roundedRect(bounds.x, bounds.y, bounds.w, bounds.h, 15);

  noStroke();
  fill(bgmEnabled ? color(207, 183, 135, 44) : color(131, 135, 164, 40));
  roundedRect(bounds.toggle.x, bounds.toggle.y, bounds.toggle.w, bounds.toggle.h, 10);
  fill(bgmEnabled ? color(255, 231, 183) : color(183, 186, 205));
  textAlign(CENTER, CENTER);
  textSize(12);
  const status = bgmUnlocking ? "音樂啟動中" :
    bgmEnabled ? (bgmUnlocked ? "♫ 背景音樂　開啟" : "♫ 背景音樂　待啟動") :
      "♫ 背景音樂　關閉";
  text(status, bounds.x + bounds.w / 2, bounds.y + 18);

  fill(208, 206, 226);
  textAlign(LEFT, CENTER);
  textSize(10);
  text("音量", bounds.x + 11, bounds.sliderY);
  stroke(93, 93, 133);
  strokeWeight(4);
  line(bounds.sliderStart, bounds.sliderY, bounds.sliderEnd, bounds.sliderY);
  stroke(238, 210, 154);
  line(bounds.sliderStart, bounds.sliderY,
    lerp(bounds.sliderStart, bounds.sliderEnd, bgmVolume), bounds.sliderY);
  noStroke();
  fill(255, 235, 192);
  circle(lerp(bounds.sliderStart, bounds.sliderEnd, bgmVolume), bounds.sliderY, 11);
  fill(219, 215, 232);
  textAlign(RIGHT, CENTER);
  text(floor(bgmVolume * 100) + "%", bounds.x + bounds.w - 8, bounds.sliderY);
  textAlign(CENTER, CENTER);
}

function handleMusicControlPress() {
  const bounds = musicControlLayout();
  if (mouseX < bounds.x || mouseX > bounds.x + bounds.w ||
      mouseY < bounds.y || mouseY > bounds.y + bounds.h) return false;

  if (mouseX >= bounds.toggle.x && mouseX <= bounds.toggle.x + bounds.toggle.w &&
      mouseY >= bounds.toggle.y && mouseY <= bounds.toggle.y + bounds.toggle.h) {
    toggleBackgroundMusic();
  } else if (mouseY >= bounds.y + 34 && mouseY <= bounds.y + bounds.h - 4) {
    bgmSliderDragging = true;
    updateBackgroundMusicVolumeFromPointer(bounds);
  }
  return true;
}

function updateBackgroundMusicVolumeFromPointer(bounds) {
  bgmVolume = constrain((mouseX - bounds.sliderStart) /
    (bounds.sliderEnd - bounds.sliderStart), 0, 1);
  if (bgmUnlocked && bgmEnabled && !bgmPendingTrack) {
    setBackgroundMusicOutput(0.12);
  }
}

function mouseDragged() {
  if (bgmSliderDragging) updateBackgroundMusicVolumeFromPointer(musicControlLayout());
  return false;
}

function mouseReleased() {
  bgmSliderDragging = false;
}

function drawSky() {
  background(8, 12, 38);
  noStroke();
  for (let i = 0; i < 10; i++) {
    fill(24 + i * 2, 20 + i, 62 + i * 5, 28);
    ellipse(width * 0.52, height * (0.18 + i * 0.105), width * (1.2 - i * 0.055), height * 0.55);
  }
  for (let i = 0; i < stars.length; i++) {
    const star = stars[i];
    const twinkle = 0.48 + 0.52 * sin(millis() * 0.001 * star.speed + star.phase);
    fill(220, 229, 255, 95 + twinkle * 150);
    circle(star.x, star.y, star.size * (0.65 + twinkle * 0.6));
    if (star.size > 2.5) {
      stroke(215, 224, 255, twinkle * 90);
      line(star.x - 4, star.y, star.x + 4, star.y);
      line(star.x, star.y - 4, star.x, star.y + 4);
      noStroke();
    }
  }
  drawMoon();
  drawMeteor();
  for (const cloud of clouds) {
    cloud.x += cloud.speed;
    if (cloud.x > width + 140) cloud.x = -140;
    drawCloud(cloud.x, cloud.y, cloud.size, cloud.alpha);
  }
  drawHorizon();
}

function drawMoon() {
  const x = width * 0.82;
  const y = height * 0.19;
  const r = min(width, height) * 0.075;
  noStroke();
  for (let i = 5; i > 0; i--) {
    fill(239, 226, 190, 8);
    circle(x, y, r * (1.4 + i * 0.35));
  }
  fill(247, 239, 214, 230);
  circle(x, y, r);
  fill(223, 218, 210, 115);
  circle(x - r * 0.18, y - r * 0.19, r * 0.16);
  circle(x + r * 0.22, y + r * 0.12, r * 0.11);
}

function drawMeteor() {
  const cycle = (millis() * 0.000035) % 1;
  if (cycle < 0.48) return;
  const progress = (cycle - 0.48) / 0.52;
  const x = width * (0.12 + progress * 0.42);
  const y = height * (0.12 + progress * 0.2);
  stroke(245, 231, 197, 130 * (1 - progress));
  strokeWeight(2);
  line(x, y, x - 45, y - 25);
  noStroke();
  fill(255, 241, 207, 190 * (1 - progress));
  circle(x, y, 4);
}

function drawCloud(x, y, scale, alpha) {
  noStroke();
  fill(142, 145, 196, alpha);
  ellipse(x, y, 130 * scale, 26 * scale);
  ellipse(x - 31 * scale, y - 8 * scale, 48 * scale, 35 * scale);
  ellipse(x + 2 * scale, y - 15 * scale, 62 * scale, 45 * scale);
  ellipse(x + 37 * scale, y - 5 * scale, 47 * scale, 32 * scale);
}

function drawHorizon() {
  noStroke();
  fill(12, 14, 43, 115);
  ellipse(width * 0.5, height * 1.08, width * 1.3, height * 0.4);
  fill(10, 13, 35, 175);
  rect(0, height * 0.89, width, height * 0.11);
  stroke(211, 189, 147, 32);
  strokeWeight(1);
  line(0, height * 0.89, width, height * 0.89);
  noStroke();
}

function drawHome() {
  const titleSize = constrain(width * 0.045, 25, 52);
  const subtitleSize = constrain(width * 0.019, 14, 22);
  textAlign(CENTER, CENTER);
  const titleY = height * 0.12;
  glowingText("夢境列車：下一站是未知", width / 2, titleY, titleSize, color(248, 240, 222));
  fill(211, 213, 237, 225);
  textSize(subtitleSize);
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 112;
  text("一場穿越知識與想像的冒險旅程。",
    width / 2, subtitleY);

  drawTrain(width / 2 + trainOffset, height * 0.66, min(width * 0.72, height * 0.78) / 650);
  drawConductor(width * 0.78, height * 0.56, min(width, height) * 0.07);

  const labelSize = constrain(width * 0.018, 13, 20);
  fill(247, 217, 153);
  textSize(labelSize);
  text("✦　目的地：未知　✦", width / 2, height * 0.82);
  drawButton("開始旅程", width / 2, height * 0.91, constrain(width * 0.17, 164, 230), 52);
}

function drawStory() {
  const titleSize = constrain(width * 0.034, 22, 38);
  textAlign(CENTER, CENTER);
  glowingText("月台上的神祕邀請", width / 2, height * 0.105, titleSize, color(248, 237, 211));

  const conductorSize = min(width * 0.1, height * 0.13, 88);
  drawConductor(width * 0.86, height * 0.2, conductorSize);
  fill(231, 218, 177, 225);
  textSize(constrain(width * 0.014, 11, 15));
  text("列車長", width * 0.86, height * 0.2 + conductorSize * 0.72);

  const left = width * 0.09;
  const boxTop = height * 0.24;
  const boxBottom = height * 0.84;
  const boxWidth = width * 0.82;
  const fontSize = constrain(width * 0.019, 14, 21);
  const lineHeight = fontSize * 1.72;
  const visibleStory = story.substring(0, floor((millis() - storyStartedAt) / 34));
  const lines = wrapStory(visibleStory, boxWidth - 38, fontSize);
  const contentHeight = lines.length * lineHeight + 20;
  const viewportHeight = boxBottom - boxTop;
  if (autoScrollStory) storyScroll = max(0, contentHeight - viewportHeight);
  storyScroll = constrain(storyScroll, 0, max(0, contentHeight - viewportHeight));

  noStroke();
  fill(15, 20, 52, 188);
  roundedRect(left, boxTop, boxWidth, viewportHeight, 20);
  stroke(198, 185, 218, 70);
  strokeWeight(1);
  noFill();
  roundedRect(left, boxTop, boxWidth, viewportHeight, 20);
  noStroke();

  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(left + 8, boxTop + 8, boxWidth - 16, viewportHeight - 16, 15);
  drawingContext.clip();
  textAlign(LEFT, TOP);
  textSize(fontSize);
  fill(237, 236, 248);
  for (let i = 0; i < lines.length; i++) {
    const y = boxTop + 20 + i * lineHeight - storyScroll;
    if (y + lineHeight > boxTop && y < boxBottom) text(lines[i], left + 22, y);
  }
  drawingContext.restore();

  const complete = visibleStory.length >= story.length;
  if (complete) {
    fill(203, 207, 229, 155);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.013, 11, 14));
    text("滑動閱讀故事", width / 2, height * 0.865);
    drawButton("登上列車", width / 2, height * 0.93, constrain(width * 0.19, 170, 245), 50);
  } else {
    fill(235, 214, 167, 190);
    textAlign(CENTER, CENTER);
    textSize(constrain(width * 0.013, 11, 14));
    text("故事正在展開……", width / 2, height * 0.93);
  }
}

function drawOnboard() {
  textAlign(CENTER, CENTER);
  glowingText("旅程，現在開始", width / 2, height * 0.18, constrain(width * 0.045, 27, 50), color(248, 239, 218));
  fill(220, 221, 240);
  textSize(constrain(width * 0.021, 16, 23));
  text("「歡迎登上夢境列車，旅人。下一站，將由你親自揭曉。」", width / 2, height * 0.28);
  drawTrain(width / 2 + trainOffset, height * 0.65, min(width * 0.72, height * 0.78) / 650);
  drawConductor(width / 2, height * 0.47, min(width, height) * 0.12);
  fill(246, 218, 164);
  textSize(constrain(width * 0.017, 13, 19));
  text("星光列車正駛向未知的遠方……", width / 2, height * 0.86);
  drawActionButton("查看夢境地圖", width / 2, height * 0.94, constrain(width * 0.24, 190, 280), 48, "map");
}

function drawDreamMap() {
  const titleSize = constrain(width * 0.034, 22, 38);
  textAlign(CENTER, CENTER);
  glowingText("夢境列車・旅程地圖", width / 2, height * 0.065, titleSize, color(248, 239, 218));

  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.085, 46, 68);
  const bubbleX = width / 2;
  const bubbleY = height * 0.17;
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(241, 235, 248);
  drawCenteredTextInBox(
    "旅客您好，接下來將前往四個不同的世界，請準備好你的好奇心！",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.017, 12, 18)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 38, 64));

  const points = getMapPoints();
  drawDreamRail(points);
  for (let i = 0; i < stations.length; i++) {
    drawMapStation(i, points[i]);
  }
  if (completedStations.length === stations.length) {
    drawFinalMapStation(points[4]);
  } else {
    drawLockedFinalMapStation(points[4]);
  }

  const progressY = height * 0.84;
  fill(222, 220, 239, 225);
  textSize(constrain(width * 0.016, 12, 17));
  text("旅程進度　" + completedStations.length + " / " + stations.length, width / 2, progressY);
  noStroke();
  fill(58, 60, 98, 210);
  roundedRect(width * 0.28, progressY + 17, width * 0.44, 9, 5);
  fill(233, 202, 139, 235);
  const progressWidth = width * 0.44 * completedStations.length / stations.length;
  if (progressWidth > 0) roundedRect(width * 0.28, progressY + 17, progressWidth, 9, 5);

  const controlsY = height * 0.94;
  drawActionButton("我的車票收藏", width * 0.36, controlsY, constrain(width * 0.22, 160, 230), 44, "tickets");
  drawActionButton("旅程日誌", width * 0.64, controlsY, constrain(width * 0.19, 145, 210), 44, "journal");

  if (ticketsOpen) drawTicketsModal();
  if (journalOpen) drawJournalModal();
}

function getMapPoints() {
  return [
    { x: width * 0.22, y: height * 0.34 },
    { x: width * 0.72, y: height * 0.44 },
    { x: width * 0.25, y: height * 0.56 },
    { x: width * 0.73, y: height * 0.67 },
    { x: width * 0.5, y: height * 0.755 }
  ];
}

function drawDreamRail(points) {
  noFill();
  stroke(239, 203, 133, 34);
  strokeWeight(constrain(width * 0.025, 12, 24));
  beginShape();
  curveVertex(points[0].x, points[0].y);
  for (let i = 0; i < 5; i++) curveVertex(points[i].x, points[i].y);
  curveVertex(points[4].x, points[4].y);
  endShape();
  stroke(255, 222, 153, 170);
  strokeWeight(3);
  beginShape();
  curveVertex(points[0].x, points[0].y);
  for (let i = 0; i < 5; i++) curveVertex(points[i].x, points[i].y);
  curveVertex(points[4].x, points[4].y);
  endShape();
  stroke(228, 230, 249, 140);
  strokeWeight(1);
  beginShape();
  curveVertex(points[0].x, points[0].y + 6);
  for (let i = 0; i < 5; i++) curveVertex(points[i].x, points[i].y + 6);
  curveVertex(points[4].x, points[4].y + 6);
  endShape();
  noStroke();
}

function drawMapStation(index, point) {
  const station = stations[index];
  const unlocked = index === 0 || completedStations.includes(index - 1);
  const done = completedStations.includes(index);
  const radius = constrain(min(width, height) * 0.055, 34, 54);
  noStroke();
  for (let glow = 3; glow > 0; glow--) {
    fill(station.color[0], station.color[1], station.color[2], unlocked ? 18 : 8);
    circle(point.x, point.y, radius * (1.35 + glow * 0.38));
  }
  fill(unlocked ? color(station.color[0], station.color[1], station.color[2], 235) : color(74, 77, 104, 220));
  circle(point.x, point.y, radius * 1.35);
  fill(22, 26, 58, 235);
  circle(point.x, point.y, radius * 1.05);
  fill(unlocked ? color(station.color[0], station.color[1], station.color[2]) : color(112, 115, 137));
  textAlign(CENTER, CENTER);
  textSize(radius * 0.72);
  text(unlocked ? station.icon : "🔒", point.x, point.y - 1);
  if (done) {
    fill(246, 216, 152);
    circle(point.x + radius * 0.48, point.y - radius * 0.48, radius * 0.44);
    fill(37, 43, 69);
    textSize(radius * 0.26);
    text("✓", point.x + radius * 0.48, point.y - radius * 0.49);
  }

  const labelX = point.x < width * 0.48 ? point.x + width * 0.17 : point.x - width * 0.17;
  const labelW = min(width * 0.3, 250);
  const labelH = constrain(height * 0.07, 42, 60);
  noStroke();
  fill(20, 25, 57, 205);
  roundedRect(labelX - labelW / 2, point.y - labelH / 2, labelW, labelH, 13);
  stroke(station.color[0], station.color[1], station.color[2], unlocked ? 135 : 55);
  noFill();
  roundedRect(labelX - labelW / 2, point.y - labelH / 2, labelW, labelH, 13);
  noStroke();
  fill(unlocked ? color(244, 238, 224) : color(147, 149, 166));
  textSize(constrain(width * 0.017, 12, 18));
  text(station.name, labelX, point.y - 7);
  fill(unlocked ? color(210, 212, 232) : color(127, 130, 151));
  textSize(constrain(width * 0.012, 10, 14));
  text(station.topic, labelX, point.y + 13);
  if (unlocked) addMapTarget(point.x, point.y, radius * 2.2, radius * 2.2, "station", index);
}

function drawFinalMapStation(point) {
  const radius = constrain(min(width, height) * 0.046, 30, 46);
  noStroke();
  for (let i = 3; i > 0; i--) {
    fill(246, 215, 147, 17);
    circle(point.x, point.y, radius * (1.3 + i * 0.4));
  }
  fill(239, 208, 145);
  circle(point.x, point.y, radius * 1.35);
  fill(36, 36, 73);
  circle(point.x, point.y, radius);
  fill(255, 227, 162);
  textSize(radius * 0.55);
  text("✦", point.x, point.y);
  fill(248, 235, 203);
  textSize(constrain(width * 0.015, 11, 16));
  text("夢境終點站", point.x, point.y + radius * 1.3);
  addMapTarget(point.x, point.y, radius * 2.4, radius * 2.4, "finale");
}

function drawLockedFinalMapStation(point) {
  const radius = constrain(min(width, height) * 0.04, 28, 40);
  fill(76, 80, 111, 130);
  circle(point.x, point.y, radius * 1.3);
  fill(151, 153, 173, 180);
  textSize(radius * 0.6);
  text("🔒", point.x, point.y);
  fill(155, 157, 176, 190);
  textSize(constrain(width * 0.014, 10, 15));
  text("夢境終點站", point.x, point.y + radius * 1.15);
}

function drawStation() {
  const station = stations[selectedStation];
  if (!station) {
    scene = "map";
    return;
  }
  const alreadyDone = completedStations.includes(selectedStation);
  const titleY = height * 0.09;
  textAlign(CENTER, CENTER);
  glowingText(station.name, width / 2, titleY, constrain(width * 0.038, 25, 42), color(248, 239, 218));
  fill(station.color[0], station.color[1], station.color[2]);
  textSize(constrain(width * 0.017, 13, 18));
  text(station.topic, width / 2, height * 0.16);

  const conductorSize = constrain(min(width, height) * 0.095, 55, 82);
  drawConductor(width * 0.85, height * 0.27, conductorSize);
  drawSpeechBubble(width * 0.45, height * 0.27, min(width * 0.62, 560), 54);
  fill(240, 235, 246);
  textSize(constrain(width * 0.014, 11, 16));
  text(alreadyDone ? "這一站的知識已收入你的旅程，做得真棒！" : station.hint,
    width * 0.45, height * 0.27, min(width * 0.59, 530), 42);

  const questionX = width * 0.08;
  const questionY = height * 0.39;
  const questionW = width * 0.84;
  const questionH = height * 0.13;
  noStroke();
  fill(18, 22, 55, 210);
  roundedRect(questionX, questionY, questionW, questionH, 18);
  stroke(station.color[0], station.color[1], station.color[2], 130);
  noFill();
  roundedRect(questionX, questionY, questionW, questionH, 18);
  noStroke();
  fill(248, 241, 222);
  textSize(constrain(width * 0.019, 14, 21));
  text(station.question, width / 2, questionY + questionH / 2, questionW - 36, questionH - 16);

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.105, 50, 72);
  const optionXs = [width * 0.29, width * 0.71];
  const optionYs = [height * 0.61, height * 0.73];
  for (let i = 0; i < station.choices.length; i++) {
    const optionX = optionXs[i % 2];
    const optionY = optionYs[Math.floor(i / 2)];
    drawChoiceButton(station.choices[i], optionX, optionY, optionW, optionH, i);
  }

  if (answerFeedback) {
    fill(selectedAnswer === station.answer ? color(186, 226, 190) : color(244, 183, 174));
    textSize(constrain(width * 0.015, 12, 17));
    text(answerFeedback, width / 2, height * 0.84);
  }
  if (alreadyDone) {
    drawActionButton("返回夢境地圖", width / 2, height * 0.93, 210, 46, "map");
  } else if (selectedAnswer === station.answer) {
    drawActionButton("領取紀念車票", width / 2, height * 0.93, 220, 46, "claim");
  } else {
    drawActionButton("返回夢境地圖", width / 2, height * 0.93, 210, 46, "map");
  }
}

function drawForest() {
  drawForestBackground();
  if (forestPhase === "complete") {
    drawForestCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.017, 12, 18);
  const titleY = height * 0.055;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("第一站・奇幻森林", width / 2, titleY,
    titleSize, color(232, 247, 215));
  fill(247, 220, 159);
  textSize(subtitleSize);
  text("國中自然挑戰：森林生態", width / 2, subtitleY);

  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.09, 50, 70);
  const bubbleX = width / 2;
  const bubbleY = subtitleY + subtitleSize / 2 + 12 + bubbleH / 2;
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(241, 242, 226);
  drawCenteredTextInBox(
    "歡迎來到奇幻森林！一起用自然科學知識，探索森林生態的奧祕吧。",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.015, 11, 17)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = forestQuestions[forestQuestionIndex];
  const questionNumberY = max(height * 0.305, bubbleY + bubbleH / 2 + height * 0.025);
  fill(247, 220, 159);
  textSize(constrain(width * 0.014, 11, 16));
  text("第 " + (forestQuestionIndex + 1) + " 題 / " + forestQuestions.length, width / 2, questionNumberY);

  const panelX = width * 0.08;
  const panelY = max(height * 0.345, questionNumberY + height * 0.045);
  const panelW = width * 0.84;
  const panelH = height * 0.14;
  noStroke();
  fill(18, 35, 44, 225);
  roundedRect(panelX, panelY, panelW, panelH, 17);
  stroke(190, 218, 183, 135);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 17);
  noStroke();
  fill(244, 241, 220);
  drawCenteredTextInBox(
    question.question, width / 2, panelY + panelH / 2, panelW - 32, panelH - 16,
    constrain(width * 0.018, 13, 20)
  );

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.09, 52, 70);
  const optionXs = [width * 0.29, width * 0.71];
  const firstOptionY = max(height * 0.56, panelY + panelH + optionH / 2 + 12);
  const optionYs = [firstOptionY, max(height * 0.68, firstOptionY + optionH + 12)];
  for (let i = 0; i < question.choices.length; i++) {
    drawForestAnswerButton(
      ["A", "B", "C", "D"][i] + "．" + question.choices[i],
      optionXs[i % 2],
      optionYs[Math.floor(i / 2)],
      optionW,
      optionH,
      i
    );
  }

  if (forestMessage) {
    fill(forestAnswerCorrect ? color(196, 237, 191) : color(249, 216, 174));
    textSize(constrain(width * 0.014, 11, 16));
    const feedbackY = max(height * 0.79, optionYs[1] + optionH / 2 + 14);
    drawCenteredTextInBox(forestMessage, width / 2, feedbackY, width * 0.86, 38,
      constrain(width * 0.014, 11, 16));
  }
  const feedbackY = forestMessage ? max(height * 0.79, optionYs[1] + optionH / 2 + 14) : height * 0.79;
  const progressY = max(height * 0.855, feedbackY + 38);
  fill(222, 226, 211, 210);
  textSize(constrain(width * 0.012, 10, 14));
  text("答對即可解鎖下一題", width / 2, progressY);

  const buttonY = max(height * 0.94, progressY + height * 0.04);
  drawActionButton("返回地圖", width * 0.18, buttonY, 136, 42, "map");
  if (forestAnswerCorrect) {
    drawActionButton(
      forestQuestionIndex === forestQuestions.length - 1 ? "完成任務" : "下一題",
      width * 0.77, buttonY, 150, 42, "forestNext"
    );
  }
}

function drawForestBackground() {
  noStroke();
  fill(15, 50, 48, 150);
  rect(0, 0, width, height);
  fill(32, 82, 71, 155);
  ellipse(width * 0.15, height * 0.52, width * 0.72, height * 0.58);
  ellipse(width * 0.88, height * 0.5, width * 0.68, height * 0.62);
  fill(28, 91, 73, 185);
  ellipse(width * 0.5, height * 0.98, width * 1.4, height * 0.62);

  drawForestTree(width * 0.025, height * 0.6, 1.1, [55, 102, 76]);
  drawForestTree(width * 0.13, height * 0.57, 0.78, [65, 123, 86]);
  drawForestTree(width * 0.91, height * 0.58, 0.9, [60, 113, 79]);
  drawForestTree(width * 0.99, height * 0.63, 1.15, [49, 96, 71]);

  noFill();
  stroke(116, 208, 207, 100);
  strokeWeight(max(18, width * 0.035));
  beginShape();
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.48, height * 0.91);
  curveVertex(width * 0.43, height * 0.78);
  curveVertex(width * 0.55, height * 0.68);
  curveVertex(width * 0.55, height * 0.68);
  endShape();
  stroke(190, 245, 228, 90);
  strokeWeight(3);
  beginShape();
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.37, height * 1.08);
  curveVertex(width * 0.48, height * 0.91);
  curveVertex(width * 0.43, height * 0.78);
  curveVertex(width * 0.55, height * 0.68);
  curveVertex(width * 0.55, height * 0.68);
  endShape();
  noStroke();

  for (let i = 0; i < 13; i++) {
    const phase = millis() * 0.001 + i * 1.71;
    const x = width * (0.12 + ((i * 37) % 76) / 100) + sin(phase) * 8;
    const y = height * (0.27 + ((i * 23) % 48) / 100) + cos(phase * 0.8) * 9;
    fill(185, 255, 170, 20);
    circle(x, y, 15 + sin(phase) * 3);
    fill(219, 255, 175, 205);
    circle(x, y, 3.5);
  }
  drawForestAnimal(0, width * 0.1, height * 0.82, 34);
  drawForestAnimal(1, width * 0.58, height * 0.91, 30);
  drawForestAnimal(2, width * 0.89, height * 0.81, 32);
  drawForestFlower(width * 0.075, height * 0.9, 1);
  drawForestFlower(width * 0.94, height * 0.87, 0.85);
}

function drawForestTree(x, y, size, leafColor) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(79, 57, 56, 205);
  rect(-13, -110, 26, 132, 8);
  fill(118, 83, 66, 180);
  rect(-5, -103, 5, 96, 3);
  fill(leafColor[0], leafColor[1], leafColor[2], 225);
  circle(-30, -111, 63);
  circle(17, -128, 74);
  circle(42, -96, 57);
  circle(-2, -82, 64);
  fill(154, 198, 129, 95);
  circle(-22, -124, 17);
  circle(17, -146, 18);
  pop();
}

function drawForestFlower(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  stroke(130, 196, 123, 190);
  strokeWeight(3);
  line(0, 4, 0, 30);
  noStroke();
  fill(224, 169, 205, 220);
  for (let i = 0; i < 5; i++) {
    const angle = TWO_PI * i / 5;
    circle(cos(angle) * 8, sin(angle) * 8, 10);
  }
  fill(255, 223, 146);
  circle(0, 0, 8);
  pop();
}

function drawForestAnswerButton(label, x, y, w, h, index) {
  const question = forestQuestions[forestQuestionIndex];
  const selected = forestSelectedAnswer === index;
  const correct = forestAnswerCorrect && index === question.answer;
  noStroke();
  fill(correct ? color(67, 117, 78, 235) : color(18, 35, 44, 225));
  roundedRect(x - w / 2, y - h / 2, w, h, 17);
  stroke(correct ? color(200, 237, 177, 235) :
    selected ? color(247, 220, 148, 240) : color(190, 218, 183, 135));
  strokeWeight(selected ? 3 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 17);
  noStroke();
  fill(244, 239, 218);
  drawCenteredTextInBox(label, x, y, w - 24, h - 10, constrain(width * 0.014, 11, 16));
  if (!forestAnswerCorrect) addMapTarget(x, y, w, h, "forestAnswer", index);
}

function drawForestAnimal(index, x, y, size) {
  push();
  translate(x, y);
  scale(size / 100);
  noStroke();
  if (index === 0) {
    fill(111, 76, 62);
    ellipse(0, 27, 68, 51);
    circle(-22, -15, 28);
    circle(22, -15, 28);
    fill(151, 105, 80);
    circle(0, -4, 58);
    fill(241, 213, 180);
    ellipse(0, 8, 34, 24);
    fill(47, 42, 44);
    circle(-10, -5, 5);
    circle(10, -5, 5);
    ellipse(0, 6, 7, 5);
  } else if (index === 1) {
    fill(104, 189, 199);
    triangle(-27, 0, -55, -22, -55, 22);
    ellipse(0, 0, 67, 45);
    fill(147, 220, 216);
    triangle(-5, -16, 10, -34, 19, -13);
    fill(39, 54, 64);
    circle(18, -5, 6);
    stroke(223, 249, 226, 190);
    strokeWeight(3);
    line(5, -10, 8, 10);
    noStroke();
  } else {
    fill(119, 79, 60);
    ellipse(0, 26, 46, 54);
    circle(-23, -8, 27);
    circle(23, -8, 27);
    fill(178, 126, 91);
    circle(0, -7, 53);
    fill(243, 211, 170);
    ellipse(0, 4, 35, 29);
    fill(43, 42, 43);
    circle(-9, -10, 5);
    circle(9, -10, 5);
    arc(0, 6, 15, 10, 0, PI);
    stroke(119, 79, 60);
    strokeWeight(7);
    noFill();
    arc(23, 31, 28, 36, -HALF_PI, PI);
    noStroke();
  }
  pop();
}

function drawForestCompletion() {
  const elapsed = millis() - forestLeaveAt;
  textAlign(CENTER, CENTER);
  glowingText("森林守護任務完成！", width / 2, height * 0.16,
    constrain(width * 0.042, 27, 48), color(238, 247, 213));
  fill(239, 240, 222);
  text("太棒了！三道國中自然挑戰全部通過。", width / 2, height * 0.24);
  drawForestTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(222, 236, 206, 225);
  textSize(constrain(width * 0.015, 11, 16));
  text("獲得第一張紀念車票　·　旅程日誌與進度已更新", width / 2, height * 0.57);
  fill(223, 224, 205, 220);
  text("列車長帶著大家，準備前往下一段旅程……", width / 2, height * 0.68);

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  const trainScale = min(width * 0.38, height * 0.34) / 650;
  drawTrain(trainX, height * 0.84, trainScale);
  if (elapsed >= 4300) {
    scene = "map";
    forestPhase = "playing";
  }
}

function drawForestTicket(x, y, w, h) {
  noStroke();
  fill(27, 49, 49, 235);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(231, 210, 153, 215);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(107, 177, 123);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  drawForestTree(x - w * 0.31, y + h * 0.22, 0.36, [60, 123, 80]);
  fill(248, 239, 207);
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.02, 14, 22));
  text("奇幻森林紀念車票", x - w * 0.16, y - 10);
  fill(204, 225, 194);
  textSize(constrain(width * 0.013, 10, 15));
  text("自然與生態・第一站收藏", x - w * 0.16, y + 18);
  textAlign(CENTER, CENTER);
}

function drawHistory() {
  drawHistoryBackground();
  if (historyPhase === "complete") {
    drawHistoryCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.016, 12, 17);
  const titleY = height * 0.06;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("第二站・時光古城", width / 2, titleY,
    titleSize, color(248, 226, 187));
  fill(224, 199, 157);
  textSize(subtitleSize);
  text("歷史與文化", width / 2, subtitleY);

  const bubbleX = width / 2;
  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.085, 46, 68);
  const bubbleY = subtitleY + subtitleSize / 2 + 14 + bubbleH / 2;
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(246, 235, 213);
  drawCenteredTextInBox(
    "歡迎來到時光古城！準備好搭乘時光機，探索過去的故事了嗎？",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.015, 11, 17)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = historyQuestions[historyQuestionIndex];
  const questionTitleSize = constrain(width * 0.016, 12, 18);
  const questionTitleY = max(height * 0.275,
    bubbleY + bubbleH / 2 + 18 + questionTitleSize / 2);
  fill(244, 215, 164);
  textSize(questionTitleSize);
  text(question.title, width / 2, questionTitleY);

  const promptW = width * 0.84;
  const promptH = constrain(height * 0.09, 52, 78);
  const promptY = max(height * 0.35,
    questionTitleY + questionTitleSize / 2 + 20 + promptH / 2);
  noStroke();
  fill(33, 30, 48, 225);
  roundedRect(width * 0.08, promptY - promptH / 2, promptW, promptH, 16);
  stroke(218, 183, 132, 140);
  noFill();
  roundedRect(width * 0.08, promptY - promptH / 2, promptW, promptH, 16);
  noStroke();
  fill(243, 234, 215);
  drawCenteredTextInBox(question.instruction, width / 2, promptY,
    promptW - 28, promptH - 12, constrain(width * 0.014, 11, 16));

  const sequenceShift = 76;
  const orderHeadingY = height * 0.435 + sequenceShift;
  fill(221, 211, 191);
  textSize(constrain(width * 0.012, 10, 14));
  text("依序排列（由早到晚）", width / 2, orderHeadingY);
  const slotW = min(width * 0.2, 190);
  const slotH = constrain(height * 0.09, 48, 68);
  const slotXs = [width * 0.14, width * 0.38, width * 0.62, width * 0.86];
  for (let i = 0; i < 4; i++) {
    drawHistoryOrderSlot(i, historySelectedOrder[i], slotXs[i],
      height * 0.485 + sequenceShift, slotW, slotH);
  }

  const eventW = width * 0.39;
  const eventH = constrain(height * 0.095, 58, 78);
  const eventXs = [width * 0.29, width * 0.71];
  const eventYs = [
    height * 0.605 + sequenceShift,
    height * 0.72 + sequenceShift
  ];
  for (let i = 0; i < historyChoiceOrder.length; i++) {
    const eventIndex = historyChoiceOrder[i];
    drawHistoryEventCard(
      question.events[eventIndex],
      eventIndex,
      eventXs[i % 2],
      eventYs[Math.floor(i / 2)],
      eventW,
      eventH
    );
  }

  const eventBottom = eventYs[1] + eventH / 2;
  const feedbackY = max(height * 0.825, eventBottom + 24);
  if (historyMessage) {
    fill(historyAnswerCorrect ? color(197, 232, 183) : color(249, 216, 174));
    drawCenteredTextInBox(historyMessage, width / 2, feedbackY,
      width * 0.86, 38, constrain(width * 0.013, 10, 15));
  }
  const statusY = max(height * 0.875, feedbackY + (historyMessage ? 30 : 0));
  fill(224, 218, 204, 215);
  textSize(constrain(width * 0.012, 10, 14));
  text("已選 " + historySelectedOrder.length + " / 4 個事件", width / 2, statusY);

  const controlsY = max(height * 0.94, statusY + 30);
  drawActionButton("返回地圖", width * 0.16, controlsY, min(width * 0.23, 150), 44, "map");
  if (historyAnswerCorrect) {
    drawActionButton(
      historyQuestionIndex === historyQuestions.length - 1 ? "完成任務" : "下一組",
      width * 0.84, controlsY, min(width * 0.23, 150), 44, "historyNext"
    );
  } else if (historySelectedOrder.length === 4) {
    drawActionButton("檢查順序", width * 0.84, controlsY, min(width * 0.23, 150), 44, "historyCheck");
  }
}

function drawHistoryBackground() {
  noStroke();
  fill(43, 35, 54, 165);
  rect(0, 0, width, height);
  fill(73, 54, 65, 160);
  ellipse(width * 0.14, height * 0.72, width * 0.8, height * 0.42);
  ellipse(width * 0.88, height * 0.73, width * 0.72, height * 0.4);
  fill(47, 42, 59, 220);
  rect(0, height * 0.69, width, height * 0.31);

  drawAncientBuilding(width * 0.11, height * 0.73, width * 0.2, height * 0.34, [102, 76, 72]);
  drawAncientBuilding(width * 0.34, height * 0.75, width * 0.17, height * 0.28, [92, 72, 75]);
  drawAncientBuilding(width * 0.66, height * 0.74, width * 0.19, height * 0.32, [103, 78, 70]);
  drawAncientBuilding(width * 0.91, height * 0.75, width * 0.18, height * 0.3, [83, 68, 75]);
  drawCastleTower(width * 0.025, height * 0.78, min(width, height) * 0.0039);
  drawCastleTower(width * 0.975, height * 0.78, min(width, height) * 0.0034);
  drawHistoryClock(width * 0.79, height * 0.43, min(width, height) * 0.07);
  drawHistoryBook(width * 0.13, height * 0.91, min(width, height) * 0.00115);
  drawHistoryArtifact(width * 0.88, height * 0.9, min(width, height) * 0.0007);

  for (let i = 0; i < 12; i++) {
    const phase = millis() * 0.0008 + i * 1.3;
    const x = width * (0.08 + ((i * 29) % 84) / 100) + sin(phase) * 7;
    const y = height * (0.25 + ((i * 19) % 48) / 100) + cos(phase) * 8;
    fill(248, 208, 143, 28);
    circle(x, y, 13);
    fill(255, 224, 166, 175);
    circle(x, y, 2.5);
  }
}

function drawAncientBuilding(x, baseY, buildingW, buildingH, stoneColor) {
  push();
  translate(x, baseY);
  scale(buildingW / 100, buildingH / 100);
  noStroke();
  fill(stoneColor[0], stoneColor[1], stoneColor[2], 225);
  rect(-42, -88, 84, 88, 3);
  fill(stoneColor[0] + 15, stoneColor[1] + 12, stoneColor[2] + 10, 230);
  triangle(-49, -86, 0, -112, 49, -86);
  rect(-47, -88, 94, 8, 2);
  fill(44, 37, 52, 220);
  for (let i = 0; i < 3; i++) {
    rect(-29 + i * 21, -64, 10, 22, 5, 5, 0, 0);
    rect(-29 + i * 21, -31, 10, 22, 5, 5, 0, 0);
  }
  strokeWeight(1);
  fill(190, 145, 105, 75);
  stroke(190, 145, 105, 75);
  line(-35, -79, 35, -79);
  noStroke();
  pop();
}

function drawCastleTower(x, baseY, size) {
  push();
  translate(x, baseY);
  scale(size);
  noStroke();
  fill(83, 66, 73, 235);
  rect(-30, -115, 60, 115);
  rect(-38, -123, 76, 12);
  for (let i = 0; i < 5; i++) rect(-34 + i * 17, -132, 9, 12);
  fill(123, 87, 80, 225);
  triangle(-35, -120, 0, -168, 35, -120);
  fill(245, 204, 139, 190);
  rect(-5, -101, 10, 29, 5, 5, 0, 0);
  circle(0, -150, 5);
  pop();
}

function drawHistoryClock(x, y, size) {
  noStroke();
  fill(242, 200, 136, 35);
  circle(x, y, size * 2.2);
  fill(220, 183, 130, 235);
  circle(x, y, size * 1.6);
  fill(56, 46, 62, 245);
  circle(x, y, size * 1.36);
  stroke(242, 214, 163, 205);
  strokeWeight(max(1, size * 0.035));
  for (let i = 0; i < 12; i++) {
    const angle = TWO_PI * i / 12;
    const inner = size * 0.55;
    const outer = size * 0.62;
    line(x + cos(angle) * inner, y + sin(angle) * inner,
      x + cos(angle) * outer, y + sin(angle) * outer);
  }
  strokeWeight(max(1, size * 0.055));
  line(x, y, x, y - size * 0.34);
  line(x, y, x + size * 0.28, y + size * 0.12);
  noStroke();
  fill(250, 220, 161);
  circle(x, y, size * 0.1);
}

function drawHistoryBook(x, y, size) {
  push();
  translate(x, y);
  rotate(-0.14);
  scale(size);
  noStroke();
  fill(54, 39, 54, 220);
  quad(-52, -25, -4, -31, -4, 25, -52, 20);
  fill(222, 194, 146, 230);
  quad(-47, -22, -7, -27, -7, 18, -47, 14);
  fill(126, 67, 68, 235);
  quad(4, -31, 52, -24, 52, 20, 4, 25);
  fill(227, 205, 159, 235);
  quad(8, -27, 47, -21, 47, 14, 8, 18);
  stroke(148, 106, 77, 165);
  strokeWeight(1.5);
  line(0, -27, 0, 26);
  for (let i = 0; i < 3; i++) {
    line(-40, -12 + i * 8, -15, -15 + i * 8);
    line(15, -15 + i * 8, 40, -12 + i * 8);
  }
  pop();
}

function drawHistoryArtifact(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(190, 142, 94, 235);
  ellipse(0, 0, 43, 57);
  rect(-13, -31, 26, 13, 4);
  ellipse(0, -30, 26, 8);
  fill(90, 62, 64, 220);
  ellipse(0, 3, 28, 33);
  fill(224, 186, 128, 200);
  ellipse(0, 3, 10, 19);
  fill(190, 142, 94, 235);
  ellipse(-23, -8, 12, 21);
  ellipse(23, -8, 12, 21);
  pop();
}

function drawHistoryOrderSlot(position, eventIndex, x, y, w, h) {
  noStroke();
  fill(eventIndex === undefined ? color(39, 34, 50, 205) : color(92, 69, 65, 235));
  roundedRect(x - w / 2, y - h / 2, w, h, 12);
  stroke(eventIndex === undefined ? color(197, 173, 139, 115) : color(240, 203, 143, 200));
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 12);
  noStroke();
  fill(243, 221, 180);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.011, 9, 13));
  text("第 " + (position + 1) + " 順位", x, y - h * 0.27);
  const label = eventIndex === undefined ? "待排序" :
    Array.from(historyQuestions[historyQuestionIndex].events[eventIndex]).slice(0, 6).join("") + "…";
  fill(eventIndex === undefined ? color(162, 155, 151) : color(255, 240, 210));
  drawCenteredTextInBox(label, x, y + h * 0.12, w - 10, h * 0.4,
    constrain(width * 0.011, 9, 13));
}

function drawHistoryEventCard(label, eventIndex, x, y, w, h) {
  const orderIndex = historySelectedOrder.indexOf(eventIndex);
  noStroke();
  fill(orderIndex >= 0 ? color(93, 70, 65, 238) : color(34, 32, 49, 230));
  roundedRect(x - w / 2, y - h / 2, w, h, 15);
  stroke(orderIndex >= 0 ? color(245, 208, 145, 220) : color(210, 181, 139, 120));
  strokeWeight(orderIndex >= 0 ? 2 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 15);
  noStroke();
  fill(245, 236, 214);
  const content = orderIndex >= 0 ? (orderIndex + 1) + ". " + label : label;
  drawCenteredTextInBox(content, x, y, w - 24, h - 12,
    constrain(width * 0.013, 10, 15));
  if (!historyAnswerCorrect) addMapTarget(x, y, w, h, "historyEvent", eventIndex);
}

function drawHistoryCompletion() {
  const elapsed = millis() - historyLeaveAt;
  textAlign(CENTER, CENTER);
  glowingText("時光古城任務完成！", width / 2, height * 0.16,
    constrain(width * 0.042, 27, 48), color(248, 228, 190));
  fill(242, 233, 214);
  text("三組歷史時序挑戰全部完成，做得真好！", width / 2, height * 0.24);
  drawHistoryTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(226, 212, 188, 225);
  textSize(constrain(width * 0.015, 11, 16));
  text("第二張紀念車票已收藏　·　旅程日誌與進度已更新", width / 2, height * 0.57);
  fill(232, 222, 203, 220);
  text("列車長正帶你前往下一段未知旅程……", width / 2, height * 0.68);

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  drawTrain(trainX, height * 0.84, min(width * 0.38, height * 0.34) / 650);
  if (elapsed >= 4300) {
    scene = "map";
    historyPhase = "playing";
  }
}

function drawHistoryTicket(x, y, w, h) {
  noStroke();
  fill(47, 38, 51, 240);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(235, 199, 142, 220);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(190, 142, 94);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  fill(84, 58, 62);
  circle(x - w * 0.31, y, min(w, h) * 0.42);
  fill(246, 216, 160);
  textSize(min(w, h) * 0.25);
  text("⌂", x - w * 0.31, y);
  fill(249, 237, 211);
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.02, 14, 22));
  text("時光古城紀念車票", x - w * 0.16, y - 10);
  fill(220, 194, 155);
  textSize(constrain(width * 0.013, 10, 15));
  text("歷史與文化・第二站收藏", x - w * 0.16, y + 18);
  textAlign(CENTER, CENTER);
}

function drawPlanet() {
  drawPlanetBackground();
  if (planetPhase === "complete") {
    drawPlanetCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.016, 12, 17);
  const titleY = height * 0.06;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("第三站・知識星球", width / 2, titleY,
    titleSize, color(221, 237, 255));
  fill(180, 209, 245);
  textSize(subtitleSize);
  text("科學與生活", width / 2, subtitleY);

  const bubbleX = width / 2;
  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.085, 46, 68);
  const bubbleY = max(height * 0.19, subtitleY + subtitleSize / 2 + 14 + bubbleH / 2);
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(231, 240, 252);
  drawCenteredTextInBox(
    "歡迎來到知識星球！宇宙中藏著許多有趣的科學秘密，讓我們一起探索吧！",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.015, 11, 17)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = planetQuestions[planetQuestionIndex];
  fill(210, 224, 251);
  textSize(constrain(width * 0.014, 11, 16));
  text("生活科學挑戰　第 " + (planetQuestionIndex + 1) + " / " + planetQuestions.length,
    width / 2, height * 0.305);

  const panelX = width * 0.08;
  const panelY = height * 0.345;
  const panelW = width * 0.84;
  const panelH = height * 0.14;
  noStroke();
  fill(17, 26, 62, 225);
  roundedRect(panelX, panelY, panelW, panelH, 17);
  stroke(145, 183, 238, 140);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 17);
  noStroke();
  fill(244, 241, 231);
  drawCenteredTextInBox(question.question, width / 2, panelY + panelH / 2,
    panelW - 32, panelH - 16, constrain(width * 0.018, 13, 20));

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.09, 52, 70);
  const optionXs = [width * 0.29, width * 0.71];
  const optionYs = [height * 0.56, height * 0.68];
  for (let i = 0; i < question.choices.length; i++) {
    drawPlanetAnswerButton(
      ["A", "B", "C", "D"][i] + "．" + question.choices[i],
      optionXs[i % 2],
      optionYs[Math.floor(i / 2)],
      optionW,
      optionH,
      i
    );
  }

  if (planetMessage) {
    fill(planetAnswerCorrect ? color(196, 232, 212) : color(249, 216, 174));
    drawCenteredTextInBox(planetMessage, width / 2, height * 0.79,
      width * 0.86, 38, constrain(width * 0.014, 11, 16));
  }
  fill(212, 224, 245, 220);
  textSize(constrain(width * 0.012, 10, 14));
  text("答對即可解鎖下一題", width / 2, height * 0.855);

  drawActionButton("返回地圖", width * 0.18, height * 0.94, 136, 42, "map");
  if (planetAnswerCorrect) {
    drawActionButton(
      planetQuestionIndex === planetQuestions.length - 1 ? "完成任務" : "下一題",
      width * 0.77, height * 0.94, 150, 42, "planetNext"
    );
  }
}

function drawPlanetBackground() {
  noStroke();
  fill(10, 17, 60, 170);
  rect(0, 0, width, height);
  drawSpacePlanet(width * 0.1, height * 0.42, min(width, height) * 0.12, [91, 132, 205]);
  drawSpacePlanet(width * 0.87, height * 0.62, min(width, height) * 0.09, [151, 103, 194]);
  drawSpacecraft(width * 0.12, height * 0.78, min(width, height) * 0.00115);
  drawSpaceLab(width * 0.89, height * 0.82, min(width, height) * 0.0009);
  drawSpaceCreature(width * 0.92, height * 0.42, min(width, height) * 0.00062);

  for (let i = 0; i < 10; i++) {
    const phase = millis() * 0.0009 + i * 1.37;
    const x = width * (0.18 + ((i * 31) % 70) / 100) + sin(phase) * 9;
    const y = height * (0.3 + ((i * 17) % 53) / 100) + cos(phase) * 8;
    fill(158, 194, 255, 24);
    circle(x, y, 14);
    fill(220, 235, 255, 190);
    circle(x, y, 2.5);
  }
}

function drawSpacePlanet(x, y, radius, planetColor) {
  push();
  translate(x, y);
  noFill();
  stroke(187, 211, 255, 105);
  strokeWeight(max(2, radius * 0.045));
  ellipse(0, 0, radius * 2.8, radius * 0.72);
  noStroke();
  fill(planetColor[0], planetColor[1], planetColor[2], 25);
  circle(0, 0, radius * 2.5);
  fill(planetColor[0], planetColor[1], planetColor[2], 220);
  circle(0, 0, radius * 2);
  fill(196, 219, 255, 55);
  ellipse(-radius * 0.3, -radius * 0.18, radius * 0.88, radius * 0.4);
  fill(56, 83, 148, 105);
  ellipse(radius * 0.25, radius * 0.42, radius * 1.25, radius * 0.38);
  noFill();
  stroke(224, 232, 255, 155);
  strokeWeight(max(1, radius * 0.025));
  ellipse(0, 0, radius * 2.8, radius * 0.72);
  noStroke();
  pop();
}

function drawSpacecraft(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(75, 110, 178, 210);
  triangle(-42, 4, -65, 26, -28, 22);
  triangle(34, 4, 57, 25, 27, 21);
  fill(180, 197, 229, 235);
  ellipse(0, 0, 94, 35);
  fill(91, 140, 212, 235);
  arc(0, -5, 48, 36, PI, TWO_PI);
  fill(230, 239, 255, 220);
  circle(-12, -9, 8);
  circle(0, -12, 9);
  circle(12, -9, 8);
  fill(252, 206, 132, 225);
  circle(-28, 10, 6);
  circle(28, 10, 6);
  fill(255, 183, 112, 190);
  triangle(-10, 17, 0, 43 + sin(millis() * 0.02) * 4, 10, 17);
  pop();
}

function drawSpaceLab(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(54, 72, 131, 235);
  rect(-52, -15, 104, 49, 9);
  fill(121, 160, 207, 220);
  arc(0, -14, 88, 70, PI, TWO_PI);
  fill(180, 216, 250, 90);
  arc(0, -17, 61, 43, PI, TWO_PI);
  fill(235, 222, 169, 210);
  rect(-35, 2, 20, 20, 5);
  rect(15, 2, 20, 20, 5);
  fill(28, 45, 93);
  circle(-25, 12, 7);
  circle(25, 12, 7);
  fill(237, 198, 134, 220);
  rect(-57, 32, 114, 7, 3);
  pop();
}

function drawSpaceCreature(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(111, 205, 176, 230);
  ellipse(0, 15, 44, 49);
  circle(0, -10, 43);
  ellipse(-20, -8, 15, 21);
  ellipse(20, -8, 15, 21);
  fill(27, 46, 78);
  ellipse(-8, -11, 7, 11);
  ellipse(8, -11, 7, 11);
  fill(249, 247, 225);
  circle(-9, -13, 2.5);
  circle(7, -13, 2.5);
  fill(235, 141, 156, 140);
  ellipse(-16, 1, 8, 5);
  ellipse(16, 1, 8, 5);
  stroke(111, 205, 176, 220);
  strokeWeight(3);
  line(0, -30, 0, -43);
  noStroke();
  fill(246, 209, 143);
  circle(0, -45, 8);
  fill(247, 221, 173);
  circle(0, 27, 6);
  pop();
}

function drawPlanetAnswerButton(label, x, y, w, h, index) {
  const question = planetQuestions[planetQuestionIndex];
  const selected = planetSelectedAnswer === index;
  const correct = planetAnswerCorrect && index === question.answer;
  noStroke();
  fill(correct ? color(55, 110, 111, 235) : color(19, 30, 69, 225));
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  stroke(correct ? color(177, 231, 224, 235) :
    selected ? color(245, 215, 151, 230) : color(159, 189, 235, 125));
  strokeWeight(selected ? 3 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  noStroke();
  fill(239, 241, 250);
  drawCenteredTextInBox(label, x, y, w - 24, h - 10, constrain(width * 0.014, 11, 16));
  if (!planetAnswerCorrect) addMapTarget(x, y, w, h, "planetAnswer", index);
}

function drawPlanetCompletion() {
  const elapsed = millis() - planetLeaveAt;
  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 48);
  const subtitleSize = constrain(width * 0.019, 14, 22);
  const titleY = height * 0.1;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("知識星球任務完成！", width / 2, titleY,
    titleSize, color(221, 237, 255));
  fill(231, 238, 251);
  textSize(subtitleSize);
  text("三道生活科學挑戰全部完成，太空探險家！", width / 2, subtitleY);
  drawPlanetTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(210, 226, 249, 225);
  textSize(constrain(width * 0.015, 11, 16));
  text("第三張紀念車票已收藏　·　旅程日誌與進度已更新", width / 2, height * 0.57);
  fill(222, 231, 248, 220);
  text("列車長正帶你前往下一段未知旅程……", width / 2, height * 0.68);

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  drawTrain(trainX, height * 0.84, min(width * 0.38, height * 0.34) / 650);
  if (elapsed >= 4300) {
    scene = "map";
    planetPhase = "playing";
  }
}

function drawPlanetTicket(x, y, w, h) {
  noStroke();
  fill(20, 29, 66, 240);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(169, 201, 244, 220);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(102, 158, 220, 230);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  fill(47, 64, 130, 245);
  circle(x - w * 0.31, y, min(w, h) * 0.4);
  fill(241, 226, 171);
  textSize(min(w, h) * 0.25);
  text("✧", x - w * 0.31, y);
  fill(239, 244, 255);
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.02, 14, 22));
  text("知識星球紀念車票", x - w * 0.16, y - 10);
  fill(193, 214, 246);
  textSize(constrain(width * 0.013, 10, 15));
  text("科學與生活・第三站收藏", x - w * 0.16, y + 18);
  textAlign(CENTER, CENTER);
}

function drawFuture() {
  drawFutureBackground();
  if (futurePhase === "complete") {
    drawFutureCompletion();
    return;
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.034, 23, 38);
  const subtitleSize = constrain(width * 0.016, 12, 17);
  const titleY = height * 0.06;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("第四站・未來之城", width / 2, titleY,
    titleSize, color(226, 218, 255));
  fill(211, 191, 251);
  textSize(subtitleSize);
  text("AI 與資訊判斷", width / 2, subtitleY);

  const bubbleX = width / 2;
  const bubbleW = min(width * 0.68, 690);
  const bubbleH = constrain(height * 0.085, 46, 68);
  const bubbleY = max(height * 0.19, subtitleY + subtitleSize / 2 + 14 + bubbleH / 2);
  drawSpeechBubble(bubbleX, bubbleY, bubbleW, bubbleH);
  fill(240, 233, 255);
  drawCenteredTextInBox(
    "最後一站，未來之城！在這個世界裡，人工智慧已經融入生活，你準備好迎接科技挑戰了嗎？",
    bubbleX, bubbleY, bubbleW - 28, bubbleH - 12,
    constrain(width * 0.014, 11, 16)
  );
  drawConductor(width * 0.91, bubbleY, constrain(min(width, height) * 0.065, 40, 64));

  const question = futureQuestions[futureQuestionIndex];
  const panelX = width * 0.08;
  const panelW = width * 0.84;
  const panelH = height * 0.14;
  const questionLabelY = bubbleY + bubbleH / 2 + 14;
  const panelY = max(height * 0.345, questionLabelY + 24);
  fill(218, 207, 255);
  textSize(constrain(width * 0.014, 11, 16));
  text("AI 與資訊判斷　第 " + (futureQuestionIndex + 1) + " / " + futureQuestions.length,
    width / 2, questionLabelY);
  noStroke();
  fill(21, 20, 58, 230);
  roundedRect(panelX, panelY, panelW, panelH, 17);
  stroke(181, 145, 245, 155);
  noFill();
  roundedRect(panelX, panelY, panelW, panelH, 17);
  noStroke();
  fill(246, 239, 255);
  drawCenteredTextInBox(question.question, width / 2, panelY + panelH / 2,
    panelW - 32, panelH - 16, constrain(width * 0.018, 13, 20));

  const optionW = width * 0.39;
  const optionH = constrain(height * 0.09, 52, 70);
  const optionXs = [width * 0.29, width * 0.71];
  const firstOptionY = max(height * 0.56, panelY + panelH + optionH / 2 + 16);
  const optionGap = max(height * 0.12, optionH + 20);
  const optionYs = [firstOptionY, firstOptionY + optionGap];
  for (let i = 0; i < question.choices.length; i++) {
    drawFutureAnswerButton(
      ["A", "B", "C", "D"][i] + "．" + question.choices[i],
      optionXs[i % 2],
      optionYs[Math.floor(i / 2)],
      optionW,
      optionH,
      i
    );
  }

  if (futureMessage) {
    fill(futureAnswerCorrect ? color(196, 232, 212) : color(249, 216, 174));
    const feedbackY = max(height * 0.79, optionYs[1] + optionH / 2 + 20);
    drawCenteredTextInBox(futureMessage, width / 2, feedbackY,
      width * 0.86, 38, constrain(width * 0.014, 11, 16));
  }
  fill(221, 214, 244, 220);
  textSize(constrain(width * 0.012, 10, 14));
  const helpY = max(height * 0.855, optionYs[1] + optionH / 2 + (futureMessage ? 48 : 22));
  text("答對即可解鎖下一題", width / 2, helpY);

  drawActionButton("返回地圖", width * 0.18, height * 0.94, 136, 42, "map");
  if (futureAnswerCorrect) {
    drawActionButton(
      futureQuestionIndex === futureQuestions.length - 1 ? "完成任務" : "下一題",
      width * 0.77, height * 0.94, 150, 42, "futureNext"
    );
  }
}

function drawFutureBackground() {
  noStroke();
  fill(17, 12, 55, 180);
  rect(0, 0, width, height);
  const baseY = height * 0.91;
  for (let i = 0; i < 12; i++) {
    const x = width * (i + 0.5) / 12;
    const buildingW = width * (0.075 + (i % 3) * 0.012);
    const buildingH = height * (0.23 + ((i * 7) % 5) * 0.055);
    const hue = i % 2 === 0 ? [64, 75, 141] : [77, 57, 127];
    drawFutureBuilding(x, baseY, buildingW, buildingH, hue, i);
  }
  drawFutureTraffic();
  drawFutureRobot(width * 0.07, height * 0.78, min(width, height) * 0.00072);
  drawFutureRobot(width * 0.94, height * 0.78, min(width, height) * 0.00064);
  for (let i = 0; i < 12; i++) {
    const phase = millis() * 0.001 + i * 1.53;
    const x = width * (0.12 + ((i * 29) % 76) / 100) + sin(phase) * 6;
    const y = height * (0.26 + ((i * 17) % 45) / 100) + cos(phase) * 7;
    fill(205, 127, 255, 24);
    circle(x, y, 13);
    fill(219, 205, 255, 180);
    circle(x, y, 2.5);
  }
}

function drawFutureBuilding(x, baseY, buildingW, buildingH, buildingColor, index) {
  const topY = baseY - buildingH;
  noStroke();
  fill(buildingColor[0] - 15, buildingColor[1] - 10, buildingColor[2] + 15, 225);
  roundedRect(x - buildingW / 2, topY, buildingW, buildingH, 8);
  fill(buildingColor[0] + 12, buildingColor[1] + 10, buildingColor[2] + 30, 180);
  if (index % 3 === 0) {
    triangle(x - buildingW * 0.55, topY + 12, x, topY - buildingH * 0.09,
      x + buildingW * 0.55, topY + 12);
  } else {
    rect(x - buildingW * 0.18, topY - 15, buildingW * 0.36, 16, 5, 5, 0, 0);
  }
  stroke(index % 2 === 0 ? color(77, 220, 244, 95) : color(222, 113, 255, 95));
  strokeWeight(1);
  noFill();
  roundedRect(x - buildingW / 2, topY, buildingW, buildingH, 8);
  noStroke();

  const cols = max(2, floor(buildingW / 18));
  const rows = max(2, floor(buildingH / 29));
  const gapX = buildingW / (cols + 1);
  const gapY = buildingH / (rows + 1);
  for (let row = 1; row <= rows; row++) {
    for (let col = 1; col <= cols; col++) {
      const blink = 110 + 100 * (0.5 + 0.5 * sin(millis() * 0.001 + row * 2 + col + index));
      fill(index % 2 === 0 ? color(104, 225, 250, blink) : color(220, 154, 255, blink));
      rect(x - buildingW / 2 + col * gapX - 2, topY + row * gapY - 4, 4, 8, 2);
    }
  }
}

function drawFutureTraffic() {
  noFill();
  stroke(92, 207, 255, 75);
  strokeWeight(2);
  bezier(width * 0.08, height * 0.36, width * 0.34, height * 0.23,
    width * 0.65, height * 0.41, width * 0.94, height * 0.28);
  stroke(212, 129, 255, 65);
  bezier(width * 0.08, height * 0.48, width * 0.35, height * 0.32,
    width * 0.67, height * 0.52, width * 0.94, height * 0.39);
  noStroke();
  const travel = (millis() * 0.00005) % 1;
  drawFlyingCar(width * (0.08 + travel * 0.84), height * (0.36 + sin(travel * TWO_PI) * 0.035),
    min(width, height) * 0.00045);
  drawFlyingCar(width * (0.92 - travel * 0.84), height * (0.46 + cos(travel * TWO_PI) * 0.03),
    min(width, height) * 0.00038);
}

function drawFlyingCar(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(77, 220, 246, 100);
  ellipse(0, 19, 84, 15);
  fill(37, 45, 93, 240);
  ellipse(0, 0, 72, 26);
  fill(144, 186, 239, 230);
  arc(0, -3, 43, 34, PI, TWO_PI);
  fill(248, 213, 144, 225);
  circle(-26, 5, 6);
  circle(26, 5, 6);
  fill(94, 210, 245, 180);
  rect(-44, 13, 88, 3, 2);
  pop();
}

function drawFutureRobot(x, y, size) {
  push();
  translate(x, y);
  scale(size);
  noStroke();
  fill(60, 75, 126, 235);
  rect(-29, -4, 58, 54, 11);
  fill(145, 177, 225, 240);
  rect(-34, -42, 68, 43, 12);
  fill(21, 32, 73);
  rect(-22, -30, 15, 12, 5);
  rect(7, -30, 15, 12, 5);
  fill(101, 236, 255);
  circle(-15, -24, 5);
  circle(14, -24, 5);
  stroke(170, 197, 250, 230);
  strokeWeight(4);
  line(-33, 10, -45, 30);
  line(33, 10, 45, 30);
  line(-14, 47, -18, 63);
  line(14, 47, 18, 63);
  noStroke();
  fill(232, 155, 255);
  rect(-9, -10, 18, 5, 2);
  fill(250, 212, 141);
  circle(0, 15, 8);
  stroke(145, 220, 255, 230);
  strokeWeight(3);
  line(0, -42, 0, -54);
  noStroke();
  fill(251, 205, 139);
  circle(0, -57, 8);
  pop();
}

function drawFutureAnswerButton(label, x, y, w, h, index) {
  const question = futureQuestions[futureQuestionIndex];
  const selected = futureSelectedAnswer === index;
  const correct = futureAnswerCorrect && index === question.answer;
  noStroke();
  fill(correct ? color(65, 105, 117, 240) : color(24, 25, 68, 230));
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  stroke(correct ? color(157, 231, 236, 235) :
    selected ? color(245, 215, 151, 230) : color(185, 155, 242, 130));
  strokeWeight(selected ? 3 : 1);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  noStroke();
  fill(244, 239, 255);
  drawCenteredTextInBox(label, x, y, w - 24, h - 10, constrain(width * 0.014, 11, 16));
  if (!futureAnswerCorrect) addMapTarget(x, y, w, h, "futureAnswer", index);
}

function drawFutureCompletion() {
  const elapsed = millis() - futureLeaveAt;
  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 48);
  const subtitleSize = constrain(width * 0.019, 14, 22);
  const titleY = height * 0.1;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("未來之城任務完成！", width / 2, titleY,
    titleSize, color(229, 221, 255));
  fill(240, 234, 255);
  textSize(subtitleSize);
  text("三道 AI 與資訊判斷挑戰全部完成！", width / 2, subtitleY);
  drawFutureTicket(width / 2, height * 0.43, min(width * 0.48, 360), min(height * 0.23, 155));
  fill(217, 205, 246, 225);
  textSize(constrain(width * 0.015, 11, 16));
  text("第四張紀念車票已收藏　·　旅程日誌與進度已更新", width / 2, height * 0.57);
  fill(230, 222, 248, 220);
  text("夢境終點站已解鎖，列車即將啟程……", width / 2, height * 0.68);

  const progress = constrain(elapsed / 4300, 0, 1);
  const trainX = width * 0.34 + width * 1.18 * progress;
  drawTrain(trainX, height * 0.84, min(width * 0.38, height * 0.34) / 650);
  if (elapsed >= 4300) {
    scene = "map";
    futurePhase = "playing";
  }
}

function drawFutureTicket(x, y, w, h) {
  noStroke();
  fill(25, 23, 67, 240);
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  stroke(201, 164, 248, 225);
  strokeWeight(2);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 18);
  noStroke();
  fill(133, 95, 204, 235);
  circle(x - w * 0.31, y, min(w, h) * 0.54);
  fill(46, 43, 111, 240);
  circle(x - w * 0.31, y, min(w, h) * 0.4);
  fill(244, 225, 174);
  textSize(min(w, h) * 0.25);
  text("⌘", x - w * 0.31, y);
  fill(245, 239, 255);
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.02, 14, 22));
  text("未來之城紀念車票", x - w * 0.16, y - 10);
  fill(211, 196, 244);
  textSize(constrain(width * 0.013, 10, 15));
  text("AI 與科技・第四站收藏", x - w * 0.16, y + 18);
  textAlign(CENTER, CENTER);
}

function drawFinale() {
  const elapsed = millis() - finaleStartedAt;
  drawFinaleStation();

  const arrival = constrain(elapsed / 4200, 0, 1);
  const easedArrival = 1 - pow(1 - arrival, 3);
  const trainX = lerp(-width * 0.72, width * 0.5, easedArrival);
  const trainScale = min(width * 0.55, height * 0.6) / 650;
  drawTrain(trainX, height * 0.45, trainScale);

  if (arrival >= 1) {
    const glow = 0.5 + 0.5 * sin(millis() * 0.002);
    noStroke();
    fill(255, 223, 157, 22 + glow * 22);
    ellipse(width * 0.5, height * 0.47, width * 0.56, height * 0.2);
  }

  textAlign(CENTER, CENTER);
  const titleSize = constrain(width * 0.042, 27, 46);
  glowingText("恭喜完成夢境之旅！", width / 2, height * 0.065,
    titleSize, color(255, 234, 185));
  const story = "從奇幻森林到時光古城，從知識星球到未來之城，你走過了四個不同的世界，也帶回了滿滿的知識與回憶。\n\n或許這趟旅程已經結束，但探索未知的冒險，永遠不會停止。";
  fill(239, 233, 250);
  drawCenteredTextInBox(story, width / 2, height * 0.19,
    width * 0.78, height * 0.19, constrain(width * 0.016, 12, 17));

  drawFinaleConductor();
  drawFinaleCertificate();
  drawActionButton("重新開始", width / 2, height * 0.95, 205, 48, "restart");
}

function drawFinaleStation() {
  const pulse = 0.5 + 0.5 * sin(millis() * 0.0016);
  const stationTop = height * 0.29;
  const stationBottom = height * 0.51;
  const stationW = width * 0.62;

  noStroke();
  fill(20, 23, 62, 155);
  roundedRect(width / 2 - stationW / 2, stationTop, stationW, stationBottom - stationTop, 28);
  stroke(236, 205, 143, 125 + pulse * 80);
  strokeWeight(3);
  noFill();
  roundedRect(width / 2 - stationW / 2, stationTop, stationW, stationBottom - stationTop, 28);

  noStroke();
  fill(61, 58, 112, 235);
  roundedRect(width * 0.24, height * 0.32, width * 0.08, height * 0.19, 16);
  roundedRect(width * 0.68, height * 0.32, width * 0.08, height * 0.19, 16);
  fill(248, 217, 153, 165);
  rect(width * 0.265, height * 0.35, width * 0.03, height * 0.13, 7);
  rect(width * 0.705, height * 0.35, width * 0.03, height * 0.13, 7);

  for (let i = 0; i < 5; i++) {
    fill(247, 215, 151, 15 + pulse * 16);
    ellipse(width / 2, height * 0.35, width * (0.25 + i * 0.09), height * (0.09 + i * 0.025));
  }
  fill(255, 229, 174);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.022, 16, 24));
  text("夢境終點站", width / 2, height * 0.35);

  noStroke();
  fill(218, 198, 155, 115);
  rect(0, height * 0.51, width, 3);
  fill(16, 20, 51, 125);
  rect(0, height * 0.52, width, height * 0.48);
  drawCloud(width * 0.14 + sin(millis() * 0.00015) * 24, height * 0.86, width / 330, 32);
  drawCloud(width * 0.48 + cos(millis() * 0.00012) * 19, height * 0.91, width / 370, 26);
  drawCloud(width * 0.84 + sin(millis() * 0.00017) * 21, height * 0.85, width / 340, 34);
}

function drawFinaleConductor() {
  const conductorSize = constrain(min(width, height) * 0.075, 48, 74);
  const conductorX = width * 0.92;
  const conductorY = height * 0.405;
  drawConductor(conductorX, conductorY, conductorSize);
}

function drawFinaleCertificate() {
  const panelW = min(width * 0.9, 900);
  const panelH = height * 0.37;
  const panelX = (width - panelW) / 2;
  const panelY = height * 0.52;
  drawNotebookPanel(panelX, panelY, panelW, panelH);

  textAlign(CENTER, CENTER);
  glowingText("夢境探索者證書", width / 2, panelY + panelH * 0.08 - 19,
    constrain(width * 0.031, 21, 33), color(255, 231, 179));

  const badgeX = panelX + panelW * 0.88;
  const badgeY = panelY + panelH * 0.1;
  noStroke();
  fill(235, 198, 127, 45);
  circle(badgeX, badgeY, min(width, height) * 0.09);
  fill(247, 220, 159);
  textSize(constrain(width * 0.019, 14, 21));
  text("4/4", badgeX, badgeY);

  for (let i = 0; i < stations.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cardX = panelX + panelW * (col === 0 ? 0.28 : 0.72);
    const cardY = panelY + panelH * (0.25 + row * 0.12);
    noStroke();
    fill(38, 42, 78, 210);
    roundedRect(cardX - panelW * 0.21, cardY - panelH * 0.045,
      panelW * 0.42, panelH * 0.09, 10);
    fill(stations[i].color[0], stations[i].color[1], stations[i].color[2]);
    textSize(constrain(width * 0.014, 11, 16));
    text(stations[i].name + "　·　" + stations[i].topic, cardX, cardY);
  }

  fill(246, 222, 169);
  textSize(constrain(width * 0.013, 10, 14));
  text("旅程紀念車票　✦　四張全數收藏", width / 2, panelY + panelH * 0.47);

  const ticketGap = 10;
  const ticketW = (panelW - ticketGap * 5) / 4;
  const ticketH = min(panelH * 0.22, 86);
  const ticketY = panelY + panelH * 0.70;
  for (let i = 0; i < stations.length; i++) {
    const ticketX = panelX + ticketGap + ticketW / 2 + i * (ticketW + ticketGap);
    drawFinaleTicket(ticketX, ticketY, ticketW, ticketH, stations[i]);
  }
}

function drawFinaleTicket(x, y, w, h, station) {
  noStroke();
  fill(28, 34, 69, 245);
  roundedRect(x - w / 2, y - h / 2, w, h, 11);
  stroke(station.color[0], station.color[1], station.color[2], 220);
  strokeWeight(1.5);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 11);
  noStroke();
  fill(station.color[0], station.color[1], station.color[2], 230);
  circle(x - w * 0.31, y, min(w, h) * 0.55);
  fill(24, 28, 58);
  textAlign(CENTER, CENTER);
  textSize(min(w, h) * 0.3);
  text(station.icon, x - w * 0.31, y);
  fill(248, 239, 218);
  textAlign(LEFT, CENTER);
  textSize(constrain(min(width * 0.014, w * 0.09), 8, 15));
  text(station.name, x - w * 0.08, y);
  textAlign(CENTER, CENTER);
}

function restartJourney() {
  completedStations = [];
  journeyLog = [];
  selectedStation = -1;
  selectedAnswer = -1;
  answerFeedback = "";
  ticketsOpen = false;
  journalOpen = false;
  storyStartedAt = 0;
  storyScroll = 0;
  autoScrollStory = true;
  finaleStartedAt = 0;
  saveJourneyProgress();
  scene = "home";
}

function drawSpeechBubble(x, y, w, h) {
  noStroke();
  fill(19, 24, 57, 225);
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  stroke(222, 205, 162, 95);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 16);
  noStroke();
}

function drawCenteredTextInBox(value, centerX, centerY, maxWidth, maxHeight, fontSize) {
  const lines = wrapStory(value, maxWidth, fontSize);
  const lineHeight = fontSize * 1.3;
  const totalHeight = min(lines.length * lineHeight, maxHeight);
  textAlign(CENTER, CENTER);
  textSize(fontSize);
  for (let i = 0; i < lines.length; i++) {
    const lineY = centerY - totalHeight / 2 + lineHeight * (i + 0.5);
    text(lines[i], centerX, lineY);
  }
}

function drawChoiceButton(label, x, y, w, h, index) {
  const selected = index === selectedAnswer;
  const station = stations[selectedStation];
  noStroke();
  fill(selected ? color(station.color[0], station.color[1], station.color[2], 90) : color(23, 29, 65, 220));
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  stroke(selected ? color(station.color[0], station.color[1], station.color[2], 210) : color(204, 198, 226, 90));
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  noStroke();
  fill(241, 237, 247);
  textAlign(CENTER, CENTER);
  textSize(constrain(width * 0.014, 11, 16));
  text(label, x, y, w - 24, h - 8);
  addMapTarget(x, y, w, h, "answer", index);
}

function drawTicketsModal() {
  drawModalBackdrop();
  const panelW = min(width * 0.88, 760);
  const panelH = min(height * 0.72, 600);
  const x = (width - panelW) / 2;
  const y = (height - panelH) / 2;
  drawNotebookPanel(x, y, panelW, panelH);
  const titleSize = constrain(width * 0.027, 20, 30);
  const subtitleSize = constrain(width * 0.013, 11, 15);
  const titleY = y + 38;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("我的車票收藏", width / 2, titleY, titleSize, color(248, 239, 218));
  fill(218, 216, 234);
  textSize(subtitleSize);
  text("完成車站挑戰，收集四張夢境紀念車票", width / 2, subtitleY);

  const cardW = panelW * 0.42;
  const cardH = min(panelH * 0.24, 144,
    max(32, (panelH - 46 - subtitleY + y - subtitleSize / 2 - 32) / 2));
  const firstCardY = subtitleY - y + subtitleSize / 2 + 18 + cardH / 2;
  const secondCardY = firstCardY + cardH + 14;
  for (let i = 0; i < stations.length; i++) {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const cx = width / 2 + (col === 0 ? -panelW * 0.24 : panelW * 0.24);
    const cy = y + (row === 0 ? firstCardY : secondCardY);
    const earned = completedStations.includes(i);
    drawTicketCard(cx, cy, cardW, cardH, i, earned);
  }
  drawActionButton("關閉", width / 2, y + panelH - 26, 120, 40, "closeTickets");
}

function drawTicketCard(x, y, w, h, index, earned) {
  const station = stations[index];
  const ink = earned ? station.color : [116, 119, 140];
  noStroke();
  fill(earned ? color(30, 37, 71, 245) : color(47, 49, 69, 230));
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  stroke(ink[0], ink[1], ink[2], earned ? 210 : 100);
  noFill();
  roundedRect(x - w / 2, y - h / 2, w, h, 14);
  noStroke();
  fill(ink[0], ink[1], ink[2], earned ? 245 : 130);
  circle(x - w * 0.32, y, min(w, h) * 0.48);
  fill(earned ? color(25, 30, 59) : color(69, 72, 91));
  textSize(min(w, h) * 0.28);
  text(earned ? station.icon : "?", x - w * 0.32, y);
  fill(earned ? color(246, 236, 212) : color(153, 155, 171));
  textAlign(LEFT, CENTER);
  textSize(constrain(width * 0.015, 11, 17));
  text(station.name + "紀念車票", x - w * 0.12, y - 10);
  textSize(constrain(width * 0.011, 9, 13));
  text(earned ? station.topic + "・已收藏" : "尚未取得", x - w * 0.12, y + 12);
  textAlign(CENTER, CENTER);
}

function drawJournalModal() {
  drawModalBackdrop();
  const panelW = min(width * 0.88, 760);
  const panelH = min(height * 0.74, 620);
  const x = (width - panelW) / 2;
  const y = (height - panelH) / 2;
  drawNotebookPanel(x, y, panelW, panelH);
  const titleSize = constrain(width * 0.027, 20, 30);
  const subtitleSize = constrain(width * 0.013, 11, 15);
  const titleY = y + 38;
  const subtitleY = titleY + titleSize / 2 + subtitleSize / 2 + 76;
  glowingText("旅程日誌", width / 2, titleY, titleSize, color(248, 239, 218));
  fill(218, 216, 234);
  textSize(subtitleSize);
  text("每一次探索都是給自己的新故事", width / 2, subtitleY);

  const listTop = subtitleY + subtitleSize / 2 + 18;
  const listBottom = y + panelH - 64;
  if (journeyLog.length === 0) {
    fill(190, 191, 213);
    textSize(constrain(width * 0.016, 12, 18));
    text("日誌還是空白的，完成第一站後就會留下紀錄。", width / 2, (listTop + listBottom) / 2);
  } else {
    const rowH = min(74, (listBottom - listTop) / journeyLog.length);
    for (let i = 0; i < journeyLog.length; i++) {
      const entry = journeyLog[i];
      const rowY = listTop + rowH * (i + 0.5);
      noStroke();
      fill(28, 35, 69, 210);
      roundedRect(x + 24, rowY - rowH * 0.42, panelW - 48, rowH * 0.84, 12);
      fill(238, 211, 159);
      textAlign(LEFT, CENTER);
      textSize(constrain(width * 0.015, 11, 17));
      text((i + 1) + ". " + entry.name + "　·　" + entry.topic,
        x + 42, rowY - 9, panelW - 90, 24);
      fill(183, 218, 189);
      textSize(constrain(width * 0.012, 10, 14));
      text("✓ 已完成" + (entry.date ? "　" + entry.date : ""),
        x + 42, rowY + 13, panelW - 90, 20);
      textAlign(CENTER, CENTER);
    }
  }
  drawActionButton("關閉", width / 2, y + panelH - 28, 120, 40, "closeJournal");
}

function drawNotebookPanel(x, y, w, h) {
  noStroke();
  fill(14, 19, 48, 248);
  roundedRect(x, y, w, h, 22);
  stroke(223, 199, 147, 150);
  strokeWeight(2);
  noFill();
  roundedRect(x, y, w, h, 22);
  stroke(203, 191, 160, 35);
  for (let i = 1; i < 5; i++) line(x + 16, y + i * h / 6, x + w - 16, y + i * h / 6);
  noStroke();
}

function drawModalBackdrop() {
  noStroke();
  fill(5, 7, 25, 190);
  rect(0, 0, width, height);
}

function drawActionButton(label, x, y, w, h, action) {
  drawButton(label, x, y, w, h);
  addMapTarget(x, y, w, h, action);
}

function addMapTarget(x, y, w, h, action, data) {
  mapTargets.push({ x: x - w / 2, y: y - h / 2, w, h, action, data });
}

function handleMapTarget(target) {
  if (target.action === "map") {
    scene = "map";
    ticketsOpen = false;
    journalOpen = false;
  } else if (target.action === "tickets") {
    ticketsOpen = true;
    journalOpen = false;
  } else if (target.action === "journal") {
    journalOpen = true;
    ticketsOpen = false;
  } else if (target.action === "closeTickets") {
    ticketsOpen = false;
  } else if (target.action === "closeJournal") {
    journalOpen = false;
  } else if (target.action === "station") {
    if (target.data > 0 && !completedStations.includes(target.data - 1)) return;
    if (target.data === 0) {
      startForestMission();
      return;
    }
    if (target.data === 1) {
      startHistoryMission();
      return;
    }
    if (target.data === 2) {
      startPlanetMission();
      return;
    }
    if (target.data === 3) {
      startFutureMission();
      return;
    }
    selectedStation = target.data;
    selectedAnswer = completedStations.includes(selectedStation) ? stations[selectedStation].answer : -1;
    answerFeedback = completedStations.includes(selectedStation) ? "你已完成這一站，紀念車票已收藏。" : "";
    scene = "station";
    ticketsOpen = false;
    journalOpen = false;
  } else if (target.action === "answer") {
    selectedAnswer = target.data;
    const station = stations[selectedStation];
    answerFeedback = selectedAnswer === station.answer ?
      "答對了！你已掌握這一站的重要知識。" : "再想一想提示，再試一次吧！";
  } else if (target.action === "claim") {
    if (selectedAnswer !== stations[selectedStation].answer) return;
    completeSelectedStation();
    scene = "map";
  } else if (target.action === "finale") {
    if (completedStations.length === stations.length) {
      finaleStartedAt = millis();
      scene = "finale";
    }
  } else if (target.action === "restart") {
    restartJourney();
  } else if (target.action === "forestAnswer") {
    if (forestAnswerCorrect) return;
    const question = forestQuestions[forestQuestionIndex];
    forestSelectedAnswer = target.data;
    forestAnswerCorrect = forestSelectedAnswer === question.answer;
    forestMessage = forestAnswerCorrect ?
      question.explanation : "再想一想：" + question.hint;
  } else if (target.action === "forestNext") {
    if (!forestAnswerCorrect) return;
    if (forestQuestionIndex < forestQuestions.length - 1) {
      forestQuestionIndex++;
      forestSelectedAnswer = -1;
      forestAnswerCorrect = false;
      forestMessage = "";
    } else {
      forestPhase = "complete";
      forestLeaveAt = millis();
      awardStation(0);
    }
  } else if (target.action === "historyEvent") {
    if (historyAnswerCorrect) return;
    const selectedIndex = historySelectedOrder.indexOf(target.data);
    if (selectedIndex >= 0) {
      historySelectedOrder.splice(selectedIndex, 1);
    } else if (historySelectedOrder.length < 4) {
      historySelectedOrder.push(target.data);
    }
  } else if (target.action === "historyCheck") {
    if (historySelectedOrder.length !== 4 || historyAnswerCorrect) return;
    historyAnswerCorrect = historySelectedOrder.every((eventIndex, orderIndex) =>
      eventIndex === orderIndex);
    const question = historyQuestions[historyQuestionIndex];
    if (historyAnswerCorrect) {
      historyMessage = "答對了！" + question.explanation;
    } else {
      historyMessage = "順序還不完全正確，提示：" + question.hint;
      historySelectedOrder = [];
    }
  } else if (target.action === "historyNext") {
    if (!historyAnswerCorrect) return;
    if (historyQuestionIndex < historyQuestions.length - 1) {
      historyQuestionIndex++;
      historySelectedOrder = [];
      historyMessage = "";
      historyAnswerCorrect = false;
      setHistoryChoices();
    } else {
      historyPhase = "complete";
      historyLeaveAt = millis();
      awardStation(1);
    }
  } else if (target.action === "planetAnswer") {
    if (planetAnswerCorrect) return;
    const question = planetQuestions[planetQuestionIndex];
    planetSelectedAnswer = target.data;
    planetAnswerCorrect = planetSelectedAnswer === question.answer;
    planetMessage = planetAnswerCorrect ?
      question.explanation : "再試一次，提示：" + question.hint;
  } else if (target.action === "planetNext") {
    if (!planetAnswerCorrect) return;
    if (planetQuestionIndex < planetQuestions.length - 1) {
      planetQuestionIndex++;
      planetSelectedAnswer = -1;
      planetAnswerCorrect = false;
      planetMessage = "";
    } else {
      planetPhase = "complete";
      planetLeaveAt = millis();
      awardStation(2);
    }
  } else if (target.action === "futureAnswer") {
    if (futureAnswerCorrect) return;
    const question = futureQuestions[futureQuestionIndex];
    futureSelectedAnswer = target.data;
    futureAnswerCorrect = futureSelectedAnswer === question.answer;
    futureMessage = futureAnswerCorrect ?
      question.explanation : "再試一次，提示：" + question.hint;
  } else if (target.action === "futureNext") {
    if (!futureAnswerCorrect) return;
    if (futureQuestionIndex < futureQuestions.length - 1) {
      futureQuestionIndex++;
      futureSelectedAnswer = -1;
      futureAnswerCorrect = false;
      futureMessage = "";
    } else {
      futurePhase = "complete";
      futureLeaveAt = millis();
      awardStation(3);
    }
  }
}

function startForestMission() {
  selectedStation = 0;
  forestQuestionIndex = 0;
  forestSelectedAnswer = -1;
  forestMessage = "";
  forestAnswerCorrect = false;
  forestPhase = "playing";
  forestLeaveAt = 0;
  scene = "forest";
}

function startHistoryMission() {
  selectedStation = 1;
  historyQuestionIndex = 0;
  historySelectedOrder = [];
  historyMessage = "";
  historyAnswerCorrect = false;
  historyPhase = "playing";
  historyLeaveAt = 0;
  setHistoryChoices();
  scene = "history";
}

function setHistoryChoices() {
  historyChoiceOrder = historyQuestions[historyQuestionIndex].displayOrder.slice();
}

function startPlanetMission() {
  selectedStation = 2;
  planetQuestionIndex = 0;
  planetSelectedAnswer = -1;
  planetMessage = "";
  planetAnswerCorrect = false;
  planetPhase = "playing";
  planetLeaveAt = 0;
  scene = "planet";
}

function startFutureMission() {
  selectedStation = 3;
  futureQuestionIndex = 0;
  futureSelectedAnswer = -1;
  futureMessage = "";
  futureAnswerCorrect = false;
  futurePhase = "playing";
  futureLeaveAt = 0;
  scene = "future";
}

function completeSelectedStation() {
  if (!stations[selectedStation] || selectedAnswer !== stations[selectedStation].answer ||
      completedStations.includes(selectedStation)) return;
  awardStation(selectedStation);
}

function awardStation(index) {
  if (!stations[index] || completedStations.includes(index)) return;
  completedStations.push(index);
  const station = stations[index];
  journeyLog.push({
    name: station.name,
    topic: station.topic,
    status: "已完成",
    date: new Date().toLocaleDateString("zh-TW")
  });
  saveJourneyProgress();
}

function loadJourneyProgress() {
  try {
    const saved = localStorage.getItem("dream-train-journey-v1");
    if (!saved) return;
    const progress = JSON.parse(saved);
    if (progress && Array.isArray(progress.completedStations) && Array.isArray(progress.journeyLog)) {
      completedStations = progress.completedStations.filter(index =>
        Number.isInteger(index) && index >= 0 && index < stations.length);
      journeyLog = progress.journeyLog.filter(entry =>
        entry && typeof entry.name === "string" && typeof entry.topic === "string");
    }
  } catch (error) {
    console.warn("無法讀取夢境列車旅程紀錄：", error);
  }
}

function saveJourneyProgress() {
  try {
    localStorage.setItem("dream-train-journey-v1", JSON.stringify({
      completedStations,
      journeyLog
    }));
  } catch (error) {
    console.warn("無法儲存夢境列車旅程紀錄：", error);
  }
}

function wrapStory(value, maxWidth, fontSize) {
  textSize(fontSize);
  const lines = [];
  let line = "";
  for (const character of value) {
    if (character === "\n") {
      lines.push(line);
      line = "";
      continue;
    }
    if (line && textWidth(line + character) > maxWidth) {
      lines.push(line);
      line = character;
    } else {
      line += character;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function drawTrain(x, y, trainScale) {
  push();
  translate(x, y);
  scale(trainScale);
  noStroke();
  for (let i = 5; i > 0; i--) {
    fill(245, 205, 124, 9);
    ellipse(0, 5, 760 + i * 40, 180 + i * 20);
  }
  fill(14, 18, 46, 210);
  rect(-410, 92, 820, 8);
  stroke(225, 203, 159, 100);
  strokeWeight(3);
  line(-410, 100, 410, 100);
  noStroke();

  // Carriages
  for (let i = 0; i < 3; i++) {
    const cx = -280 + i * 175;
    fill(39, 43, 88);
    rect(cx - 77, 7, 154, 80, 14);
    fill(192, 169, 125);
    rect(cx - 80, 3, 160, 7, 4);
    rect(cx - 80, 82, 160, 6, 3);
    for (let w = 0; w < 3; w++) {
      fill(251, 218, 149, 220);
      rect(cx - 52 + w * 43, 24, 24, 32, 7);
      fill(255, 234, 178, 45);
      ellipse(cx - 40 + w * 43, 41, 47, 51);
    }
    fill(20, 24, 52);
    circle(cx - 42, 91, 24);
    circle(cx + 43, 91, 24);
    fill(191, 176, 150);
    circle(cx - 42, 91, 9);
    circle(cx + 43, 91, 9);
  }

  // Locomotive
  fill(45, 50, 94);
  rect(170, 16, 145, 69, 14, 14, 5, 5);
  fill(69, 71, 121);
  rect(183, -12, 74, 34, 8, 8, 2, 2);
  fill(247, 218, 153, 230);
  rect(196, -2, 19, 20, 5);
  rect(224, -2, 19, 20, 5);
  fill(177, 155, 117);
  rect(187, -17, 68, 7, 3);
  fill(56, 59, 105);
  rect(192, -49, 21, 37, 5);
  fill(199, 175, 126);
  rect(188, -52, 29, 7, 3);
  fill(237, 204, 139, 230);
  circle(310, 52, 27);
  fill(255, 224, 158, 28);
  circle(310, 52, 61);
  fill(22, 27, 55);
  circle(205, 91, 31);
  circle(282, 91, 31);
  fill(207, 188, 151);
  circle(205, 91, 12);
  circle(282, 91, 12);
  fill(197, 172, 125);
  rect(169, 79, 146, 8, 4);
  fill(234, 218, 177);
  textSize(12);
  textAlign(CENTER, CENTER);
  text("夢", 246, 61);
  // Floating steam
  noFill();
  stroke(222, 226, 249, 65);
  strokeWeight(4);
  const steam = (millis() * 0.03) % 32;
  ellipse(198, -67 - steam, 28 + steam * 0.25, 20 + steam * 0.2);
  ellipse(222, -88 - steam, 22 + steam * 0.2, 16 + steam * 0.15);
  pop();
}

function drawConductor(x, y, size) {
  push();
  translate(x, y);
  scale(size / 100);
  noStroke();
  for (let i = 4; i > 0; i--) {
    fill(244, 211, 143, 7);
    circle(0, 0, 75 + i * 18);
  }
  fill(22, 27, 60);
  ellipse(0, 42, 73, 72);
  fill(54, 60, 106);
  ellipse(-24, 34, 22, 35);
  ellipse(24, 34, 22, 35);
  fill(37, 43, 86);
  beginShape();
  vertex(-31, 70);
  vertex(-27, 27);
  vertex(-17, 18);
  vertex(17, 18);
  vertex(27, 27);
  vertex(31, 70);
  endShape(CLOSE);
  fill(86, 81, 137);
  triangle(-25, 30, -10, 22, -15, 54);
  triangle(25, 30, 10, 22, 15, 54);
  fill(245, 224, 185);
  triangle(-11, 18, 0, 31, -3, 17);
  triangle(11, 18, 0, 31, 3, 17);
  fill(190, 150, 203);
  triangle(-4, 28, 4, 28, 0, 43);
  fill(246, 216, 145);
  circle(0, 34, 5);
  circle(0, 49, 5);
  circle(0, 62, 4);

  fill(81, 49, 62);
  ellipse(0, -3, 53, 56);
  ellipse(-22, 7, 15, 29);
  ellipse(22, 7, 15, 29);
  fill(238, 210, 178);
  ellipse(0, -5, 44, 49);
  fill(248, 224, 194, 180);
  ellipse(-10, -16, 12, 14);
  fill(81, 49, 62);
  arc(0, -15, 48, 39, PI, TWO_PI);
  ellipse(-19, -4, 10, 25);
  ellipse(19, -5, 10, 24);

  fill(43, 41, 58);
  stroke(76, 47, 51);
  strokeWeight(1.7);
  line(-14, -11, -7, -13);
  line(7, -13, 14, -11);
  noStroke();
  fill(58, 46, 55);
  ellipse(-9, -5, 5, 6);
  ellipse(9, -5, 5, 6);
  fill(255, 247, 224);
  circle(-10, -6, 1.8);
  circle(8, -6, 1.8);
  fill(226, 151, 151, 105);
  ellipse(-16, 5, 9, 5);
  ellipse(16, 5, 9, 5);
  noFill();
  stroke(143, 75, 76);
  strokeWeight(1.5);
  arc(0, 5, 10, 7, 0, PI);
  noStroke();

  fill(28, 32, 70);
  rect(-24, -45, 48, 22, 6, 6, 2, 2);
  fill(62, 66, 115);
  rect(-18, -50, 36, 25, 7, 7, 1, 1);
  fill(245, 219, 166);
  rect(-29, -26, 58, 7, 4);
  fill(153, 111, 161);
  rect(-25, -27, 50, 2, 1);
  fill(245, 219, 166);
  circle(0, -38, 11);
  fill(74, 65, 111);
  textSize(8);
  textAlign(CENTER, CENTER);
  text("✦", 0, -38);
  fill(231, 211, 171);
  triangle(20, -42, 33, -50, 27, -34);
  fill(147, 195, 175);
  triangle(22, -41, 30, -47, 26, -38);
  pop();
}

function glowingText(value, x, y, size, ink) {
  textSize(size);
  noStroke();
  fill(242, 211, 146, 28);
  text(value, x, y, 0, size * 1.5);
  fill(ink);
  text(value, x, y, 0, size * 1.5);
}

function drawButton(label, x, y, w, h) {
  const hover = mouseX >= x - w / 2 && mouseX <= x + w / 2 &&
    mouseY >= y - h / 2 && mouseY <= y + h / 2;
  noStroke();
  fill(246, 209, 137, hover ? 50 : 28);
  roundedRect(x - w / 2 - 7, y - h / 2 - 7, w + 14, h + 14, h / 2);
  fill(hover ? color(255, 232, 181) : color(236, 202, 139));
  roundedRect(x - w / 2, y - h / 2, w, h, h / 2);
  fill(43, 39, 68);
  textAlign(CENTER, CENTER);
  textSize(constrain(w * 0.105, 17, 21));
  text(label, x, y - 1);
  buttonBounds = { x: x - w / 2, y: y - h / 2, w, h };
}

function roundedRect(x, y, w, h, radius) {
  rect(x, y, w, h, radius);
}

function mousePressed() {
  if (handleMusicControlPress()) return;
  if (scene === "onboard" || scene === "map" || scene === "station" ||
      scene === "forest" || scene === "history" || scene === "planet" ||
      scene === "future" || scene === "finale") {
    if (scene === "map" && (ticketsOpen || journalOpen)) {
      for (let i = mapTargets.length - 1; i >= 0; i--) {
        const target = mapTargets[i];
        if (target.action !== "closeTickets" && target.action !== "closeJournal") continue;
        if (mouseX >= target.x && mouseX <= target.x + target.w &&
            mouseY >= target.y && mouseY <= target.y + target.h) {
          handleMapTarget(target);
          return;
        }
      }
      return;
    }
    for (let i = mapTargets.length - 1; i >= 0; i--) {
      const target = mapTargets[i];
      if (mouseX >= target.x && mouseX <= target.x + target.w &&
          mouseY >= target.y && mouseY <= target.y + target.h) {
        handleMapTarget(target);
        return;
      }
    }
    return;
  }
  if (!buttonBounds || mouseX < buttonBounds.x || mouseX > buttonBounds.x + buttonBounds.w ||
      mouseY < buttonBounds.y || mouseY > buttonBounds.y + buttonBounds.h) return;
  if (scene === "home") {
    unlockBackgroundMusicFromGesture(getBackgroundMusicTrack());
    scene = "story";
    storyStartedAt = millis();
    storyScroll = 0;
    autoScrollStory = true;
  } else if (scene === "story" && millis() - storyStartedAt >= story.length * 34) {
    scene = "onboard";
    buttonBounds = null;
  }
}

function mouseWheel(event) {
  if (scene === "story" && millis() - storyStartedAt >= story.length * 34) {
    storyScroll += event.delta;
    autoScrollStory = false;
  }
  return false;
}

function keyPressed() {
  if (keyCode === ENTER || keyCode === RETURN) {
    if (scene === "home") {
      unlockBackgroundMusicFromGesture(getBackgroundMusicTrack());
      scene = "story";
      storyStartedAt = millis();
      storyScroll = 0;
      autoScrollStory = true;
    } else if (scene === "story" && millis() - storyStartedAt >= story.length * 34) {
      scene = "onboard";
      buttonBounds = null;
    } else if (scene === "onboard") {
      scene = "map";
    } else if (scene === "station" && selectedAnswer === stations[selectedStation].answer &&
               !completedStations.includes(selectedStation)) {
      completeSelectedStation();
      scene = "map";
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  makeSky();
}
