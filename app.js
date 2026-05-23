// Firebase Configuration
const firebaseConfig = {
  projectId: "ai-firebase-ab9e6",
  appId: "1:221321729368:web:0d02cfa54ae6235ade812d",
  storageBucket: "ai-firebase-ab9e6.firebasestorage.app",
  apiKey: "AIzaSyD3JssK3v1QC3idYx6KcNcIR2r2rAnBMj0",
  authDomain: "ai-firebase-ab9e6.firebaseapp.com",
  messagingSenderId: "221321729368",
  measurementId: "G-JZ4RJQR21T",
  projectNumber: "221321729368"
};

// Initialize Firebase & Firestore
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const collectionName = "hku_tour_records";

// Landmarks Data
const buildingsData = {
  "A": {
    name: "行政大樓",
    tag: "A棟",
    img: "assets/hku_admin.png",
    script: "各位來賓、同學，歡迎來到弘光科技大學。這棟行政大樓是本校的行政核心樞紐。我們弘光的前身是創立於民國56年（西元1967年）的『弘光護理專科學校』，由創辦人甄鐸進先生秉持『弘毅博愛』的校訓精神所籌建。大樓設計簡明開闊，代表本校求真、實務的學術風氣。這裡不僅是校長室與行政處室辦公的中心，更是引導每一位新鮮人踏上夢想旅程的出發點。",
    points: [
      "創校背景：民國56年創立的『弘光護理專科學校』，是中部著名護理搖籃。",
      "核心校訓：『弘毅博愛』，勉勵學子在專業上精進並懷抱慈悲博愛之心。",
      "行政中樞：校長室、教務處、學務處、總務處等一級行政單位所在地。"
    ],
    flashcards: [
      { q: "弘光科技大學的前身是什麼專科學校？", a: "弘光護理專科學校" },
      { q: "弘光科技大學創立於哪一年？", a: "民國56年（西元1967年）" },
      { q: "弘光科大的創辦人與校訓分別是什麼？", a: "創辦人為甄鐸進先生，校訓為『弘毅博愛』" }
    ],
    audioText: "歡迎來到弘光科技大學行政大樓。這裡是學校的行政大腦，創立於一九六七年，弘毅博愛是我們的校訓。"
  },
  "E": {
    name: "護理大樓",
    tag: "E棟",
    img: "assets/hku_nursing.png",
    script: "現在我們看到的是護理大樓。護理學院是弘光的起家學院，代表著本校最資深的醫學學術底蘊。大樓內部配備了全台灣最先進的臨床實習示範教室，以及符合國際標準的客觀結構化臨床考試（OSCE）中心。學生們在這裡利用高保真度模擬假人，演練重症加護、產科急救與小兒重症護理。弘光護理的畢業生在各大醫院均獲得極高評價，考照率與就業率皆居全國前茅。",
    points: [
      "黃金科系：護理學院為弘光最著名的招牌學院，培育全台最多的優良護理人員。",
      "國際標準設備：設有OSCE (客觀結構化臨床考試) 中心，提供仿真臨床情境檢定。",
      "先進智慧教室：建置有模擬ICU加護病房、產房與居家護理實習中心。"
    ],
    flashcards: [
      { q: "弘光科技大學歷史最悠久、全台知名的王牌學院是哪一個？", a: "護理學院" },
      { q: "護理大樓內設有哪項符合國際標準的臨床技能考試中心？", a: "OSCE (客觀結構化臨床考試) 檢定中心" },
      { q: "護理大樓內的臨床教室能模擬哪些真實醫療環境？", a: "重症加護病房 (ICU)、產房、嬰兒房與居家護理病房" }
    ],
    audioText: "這是護理大樓，弘光科技大學的王牌學院所在地。我們擁有國際級的臨床技能考試中心與智慧模擬病房。"
  },
  "P": {
    name: "綜合教學大樓 (實習餐飲)",
    tag: "P棟",
    img: "assets/hku_culinary.png",
    script: "各位請看這裡，這是綜合教學大樓。它是民生創新學院各系的創意實踐基地。本大樓最著名的特色在於擁有多個對外營業的學生實習餐廳，包括提供精緻套餐與下午茶的『弘櫻館』、推廣茶藝特調與茶葉文化的『弘茶館』，以及每日供應新鮮出爐歐式麵包與精緻甜點的『弘磨坊』烘焙坊。在這裡，學生在教師指導下親自包辦內場烹飪與外場服務，落實『做中學』的就業接軌。",
    points: [
      "做中學精神：餐旅系與食品科技系學生在校進行實體餐廳運營演練。",
      "弘櫻館實習餐飲：提供中西式餐點，對外營業，是校內極具口碑的美食景點。",
      "弘茶館與弘磨坊：結合茶藝與現代西點烘焙，磨練學生創業及經營的核心技術。"
    ],
    flashcards: [
      { q: "P棟綜合大樓中最著名、供餐旅系學生實習運營的精緻餐館叫什麼？", a: "弘櫻館" },
      { q: "除了弘櫻館，P棟還有哪些學生實習的特調茶品與麵包西點場所？", a: "弘茶館 與 弘磨坊" },
      { q: "P棟實習場所經營的最大特色是什麼？", a: "由學生包辦研發、內場烹飪、外場服務，並且對外正式營業" }
    ],
    audioText: "歡迎光臨綜合教學大樓。這裡有學生實習的弘櫻館、弘茶館與弘磨坊，歡迎品嚐由我們親手製作的美味餐點。"
  },
  "G": {
    name: "圖書資訊大樓",
    tag: "G棟",
    img: "assets/hku_library.png",
    script: "這座宏偉大器的建築是我們的圖書資訊大樓，也是全校的知識寶庫與數位資源中心。館內空間明亮寬敞，除了典藏數十萬冊圖書，更大量配置了數位檢索區、多人智慧討論室、靜音讀書區以及創客空間。近年來館方也導入了智慧借書系統與豐富的線上數據庫，幫助同學在無紙化的環境下，高效率地查閱國內外文獻、討論小組報告，是本校智慧校園的指標性象徵。",
    points: [
      "知識樞紐：典藏圖書量豐富，提供全校師生強大的電子文獻數據庫檢索。",
      "現代化空間：內設智慧討論室、雲端檢索區與靜音閱覽座席。",
      "智慧創客空間：配置3D列印與創意設計工具，提供多功能研究探索環境。"
    ],
    flashcards: [
      { q: "G棟大樓的主要用途與核心地位為何？", a: "為全校的圖書資訊中心與數位學術資源樞紐" },
      { q: "圖書資訊大樓除了一般圖書，還為學生報告小組討論提供了什麼空間？", a: "智慧討論室、雲端學習檢索區" },
      { q: "圖書館為因應現代智慧科技，導入了哪些系統？", a: "智慧借書系統、數位電子資料庫及創客空間設施" }
    ],
    audioText: "這裡是圖書資訊大樓，全校的學術文獻與數位資源核心。歡迎大家進來享受寧靜與智慧學習的氛圍。"
  },
  "L": {
    name: "生活應用大樓",
    tag: "L棟",
    img: "assets/hku_student.png",
    script: "最後，我們來到的是生活應用大樓。這棟大樓是弘光校園生活的重心。大樓內配備了大型『國際會議廳』，是學校舉辦重大國際學術論壇的指定場地。此外，校內的生活機能設施如『7-11便利商店』、『摩爾書局』亦設於本大樓。大樓前的開闊廣場，是社團發表、二手跳蚤市場以及各類文藝市集最喜愛租借的熱點，展現了弘光學子青春洋溢、熱情活潑的課外活力。",
    points: [
      "國際研討要地：國際會議廳常用於國際級學術年會、專家論壇與重大典禮。",
      "生活便利機能：內部設有7-11、摩爾書局、複印店等校園生活核心設施。",
      "活動廣場中心：大樓前廣場是各大社團迎新、成果展與市集活動的核心聚集地。"
    ],
    flashcards: [
      { q: "生活應用大樓(L棟)裡，主要提供學生買書、買文具與購買日常物資的場所是？", a: "摩爾書局與 7-11 便利商店" },
      { q: "大樓內設有什麼場地，常舉辦重大國際學術研討會與典禮？", a: "國際會議廳" },
      { q: "L棟大樓前方的戶外廣場通常是做什麼用途？", a: "提供學生社團舉辦發表、市集、成果展演與日常互動的聚集場所" }
    ],
    audioText: "這是生活應用大樓。我們有國際會議廳、7-11與摩爾書局。前面的廣場是社團活動與交流的最愛。"
  }
};

// Quiz Bank (15 questions)
const quizBank = [
  {
    q: "弘光科技大學的前身是下列哪一所專科學校？",
    options: ["弘光工商專科學校", "弘光護理專科學校", "弘光家政專科學校", "弘光科技專科學校"],
    correctIndex: 1,
    tag: "A棟 行政大樓"
  },
  {
    q: "弘光科技大學成立於哪一年？",
    options: ["民國56年（西元1967年）", "民國66年（西元1977年）", "民國46年（西元1957年）", "民國76年（西元1987年）"],
    correctIndex: 0,
    tag: "A棟 行政大樓"
  },
  {
    q: "弘光科技大學秉持創辦人的籌建精神，其核心「校訓」是什麼？",
    options: ["禮義廉恥", "誠樸勤毅", "弘毅博愛", "自信自強"],
    correctIndex: 2,
    tag: "A棟 行政大樓"
  },
  {
    q: "護理大樓(E棟)內設置了哪項著名的國際級醫學檢定與實習考試中心？",
    options: ["OSCE 客觀結構化臨床考試中心", "TOEFL 美語檢定中心", "烘焙食品乙/丙級術科考試中心", "智慧物聯網技術認證中心"],
    correctIndex: 0,
    tag: "E棟 護理大樓"
  },
  {
    q: "關於護理學院的歷史地位，以下哪一項敘述是正確的？",
    options: ["是近年新創立的邊緣學科", "是弘光的起家與最具招牌的學院", "純屬理論研究，無實習病房", "屬於民生創新學院的下屬科系"],
    correctIndex: 1,
    tag: "E棟 護理大樓"
  },
  {
    q: "護理大樓內設有的實習教室可以模擬哪些真實醫療環境？",
    options: ["重症加護病房 (ICU)、產房與嬰兒房", "中醫針灸房與牙科診療室", "寵物美容沙龍與手術室", "無菌晶圓封裝廠潔淨室"],
    correctIndex: 0,
    tag: "E棟 護理大樓"
  },
  {
    q: "餐旅管理系與食品科技系學生在綜合教學大樓(P棟)親自經營的中西餐實習餐廳叫什麼？",
    options: ["櫻花館餐廳", "弘櫻館", "弘磨坊咖啡", "弘茶坊餐館"],
    correctIndex: 1,
    tag: "P棟 綜合大樓"
  },
  {
    q: "由食品科技系等學生實習，每日提供新鮮歐式麵包與烘焙西點的場所是？",
    options: ["弘茶館", "弘櫻館", "弘磨坊", "摩爾書坊"],
    correctIndex: 2,
    tag: "P棟 綜合大樓"
  },
  {
    q: "關於P棟實習場所（如弘茶館、弘磨坊、弘櫻館）的營運方式，以下何者正確？",
    options: ["由校外餐飲集團承包，學生僅在旁觀看", "完全由學生在教師指導下營運，對外正式營業", "只供展示用，不提供真實餐點", "純免費發送給學生，不收費"],
    correctIndex: 1,
    tag: "P棟 綜合大樓"
  },
  {
    q: "校園中扮演全校的文史典藏庫、數位檢索與智慧討論空間的是哪一棟大樓？",
    options: ["A棟 行政大樓", "E棟 護理大樓", "G棟 圖書資訊大樓", "L棟 生活應用大樓"],
    correctIndex: 2,
    tag: "G棟 圖書資訊大樓"
  },
  {
    q: "圖書資訊大樓(G棟)除了借閱圖書，還為學生研究討論提供了哪些現代化空間？",
    options: ["智慧討論室、雲端學習檢索區與創客空間", "OSCE實習病房與護理講堂", "中西餐烹飪教室與實習酒吧", "便利商店與複印店"],
    correctIndex: 0,
    tag: "G棟 圖書資訊大樓"
  },
  {
    q: "生活應用大樓(L棟)內，主要提供學生購買書籍、日常文具與生活用品的商家是？",
    options: ["敦煌書局與全家便利商店", "摩爾書局與 7-11 超商", "金石堂書局與萊爾富", "校友書坊與OK超商"],
    correctIndex: 1,
    tag: "L棟 生活應用大樓"
  },
  {
    q: "舉辦學校重大國際級學術研討會議與成果發表的「國際會議廳」位於哪一棟大樓？",
    options: ["圖書資訊大樓 (G棟)", "行政大樓 (A棟)", "生活應用大樓 (L棟)", "護理大樓 (E棟)"],
    correctIndex: 2,
    tag: "L棟 生活應用大樓"
  },
  {
    q: "作為一名專業的校園導覽解說員，在迎賓開始導覽時，以下哪種儀態與禮儀最為合適？",
    options: ["雙手插口袋，嚼著口香糖說『喂』", "保持親切微笑，鞠躬致意並說出主動熱情的歡迎詞", "催促來賓跟上，並大聲抱怨工作辛苦", "一言不發直接快步走，讓來賓自己跟隨"],
    correctIndex: 1,
    tag: "導覽員服務禮儀"
  },
  {
    q: "導覽過程中如果有來賓提出您無法確定的校園文史問題時，最專業的回答是？",
    options: ["當場隨意編造一個答案以維護權威", "誠懇致歉並坦承目前不確定，記錄問題並承諾查證後回覆", "拒絕回答並指責對方不該提問", "假裝沒有聽到，並立刻轉移話題"],
    correctIndex: 1,
    tag: "解說員危機處理"
  }
];

// App Local State
let currentStudent = {
  name: "",
  id: "",
  class: "",
  completedBuildings: [], // List of building IDs (e.g. ['A', 'P'])
  quizScore: null,
  quizGrade: "",
  quizDate: null
};

let activeBuildingId = null;
let currentCardIndex = 0;
let activeTestQuestions = [];
let currentTestIndex = 0;
let testScore = 0;
let selectedOptionIndex = null;

// Speech synthesis object
const synth = window.speechSynthesis;
let currentUtterance = null;

// DOM Load Setup
document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  setupLoginForm();
  setupMapInteractions();
  setupDetailTabs();
  setupFlashcards();
  setupQuizModule();
  setupAdminBackend();
});

// 1. Navigation Controller
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  const tabContents = document.querySelectorAll(".tab-content");

  navItems.forEach(item => {
    item.addEventListener("click", () => {
      if (item.classList.contains("disabled")) return;
      
      const targetTab = item.getAttribute("data-tab");
      
      // Update Nav active
      navItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");
      
      // Update View active
      tabContents.forEach(tc => tc.classList.remove("active"));
      document.getElementById(targetTab).classList.add("active");

      // Stop speech synthesis if playing
      stopSpeech();

      // Trigger load if entering admin dashboard
      if (targetTab === "tab-admin") {
        loadAdminRecords();
      }
    });
  });
}

// 2. Student Login Form
function setupLoginForm() {
  const loginForm = document.getElementById("login-form");
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Save to state
    currentStudent.name = document.getElementById("student-name").value.trim();
    currentStudent.id = document.getElementById("student-id").value.trim();
    currentStudent.class = document.getElementById("student-class").value.trim();
    currentStudent.completedBuildings = [];
    currentStudent.quizScore = null;
    currentStudent.quizGrade = "";
    
    // Unlock map tab
    document.getElementById("nav-map").classList.remove("disabled");
    document.getElementById("nav-map").removeAttribute("disabled");
    
    // Auto switch to Map tab
    document.getElementById("nav-map").click();
    
    // Update dashboard labels
    document.getElementById("cert-student-name").textContent = currentStudent.name;
    document.getElementById("cert-student-id").textContent = currentStudent.id;
    document.getElementById("cert-student-class").textContent = currentStudent.class;
    
    // Reset Map Card UI status badges
    document.querySelectorAll(".building-card").forEach(card => {
      card.classList.remove("completed");
    });
    updateProgressBar();
  });
}

// 3. Map & Building Detail Panel
function setupMapInteractions() {
  const buildingCards = document.querySelectorAll(".building-card");
  
  buildingCards.forEach(card => {
    card.addEventListener("click", () => {
      // Toggle card active visual
      buildingCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
      
      const bId = card.getAttribute("data-building");
      showBuildingDetails(bId);
    });
  });

  // Mark building complete button
  const btnComplete = document.getElementById("btn-complete-building");
  btnComplete.addEventListener("click", () => {
    if (!activeBuildingId) return;
    
    if (!currentStudent.completedBuildings.includes(activeBuildingId)) {
      currentStudent.completedBuildings.push(activeBuildingId);
      
      // Update UI map card complete badge
      const activeCard = document.querySelector(`.building-card[data-building="${activeBuildingId}"]`);
      if (activeCard) {
        activeCard.classList.add("completed");
      }
      
      // Save/Update student session data in Firebase
      saveStudentProgress();
      
      // Update progress bars
      updateProgressBar();
    }
  });

  // TTS Speech Audio Play
  const btnAudio = document.getElementById("btn-play-audio");
  btnAudio.addEventListener("click", () => {
    if (!activeBuildingId) return;
    playSpeech(buildingsData[activeBuildingId].audioText);
  });
}

function showBuildingDetails(id) {
  activeBuildingId = id;
  const data = buildingsData[id];
  
  // Hide empty state, show active content
  document.getElementById("building-empty-state").classList.add("hidden");
  const activeState = document.getElementById("building-active-state");
  activeState.classList.remove("hidden");
  
  // Populate text
  document.getElementById("detail-img").src = data.img;
  document.getElementById("detail-tag").textContent = data.tag;
  document.getElementById("detail-title").textContent = data.name;
  document.getElementById("detail-script-text").textContent = data.script;
  
  // Populate bullet points
  const pointsList = document.getElementById("detail-points-list");
  pointsList.innerHTML = "";
  data.points.forEach(pt => {
    const li = document.createElement("li");
    li.textContent = pt;
    pointsList.appendChild(li);
  });

  // Set up Flashcards
  currentCardIndex = 0;
  loadFlashcard();
  
  // Update complete button text
  const btnComplete = document.getElementById("btn-complete-building");
  if (currentStudent.completedBuildings.includes(id)) {
    btnComplete.disabled = true;
    btnComplete.innerHTML = `<i class="fa-solid fa-circle-check"></i> 此地標已研讀完畢`;
  } else {
    btnComplete.disabled = false;
    btnComplete.innerHTML = `<i class="fa-solid fa-check-double"></i> 標記為已研讀完畢`;
  }

  // Reset tab to Script
  document.querySelector('.detail-tab-btn[data-detail-tab="script"]').click();
}

function setupDetailTabs() {
  const tabBtns = document.querySelectorAll(".detail-tab-btn");
  const tabContents = document.querySelectorAll(".detail-tab-content");
  
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-detail-tab");
      
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      
      tabContents.forEach(content => {
        content.classList.remove("active");
        if (content.id === `detail-tab-${targetId}`) {
          content.classList.add("active");
        }
      });

      // Stop speech
      stopSpeech();
    });
  });
}

// 4. Flashcards Interactivity
function setupFlashcards() {
  const cardElement = document.getElementById("flashcard-element");
  cardElement.addEventListener("click", () => {
    cardElement.classList.toggle("flipped");
  });

  document.getElementById("btn-prev-card").addEventListener("click", () => {
    if (currentCardIndex > 0) {
      currentCardIndex--;
      loadFlashcard();
    }
  });

  document.getElementById("btn-next-card").addEventListener("click", () => {
    if (activeBuildingId && currentCardIndex < buildingsData[activeBuildingId].flashcards.length - 1) {
      currentCardIndex++;
      loadFlashcard();
    }
  });
}

function loadFlashcard() {
  if (!activeBuildingId) return;
  const cards = buildingsData[activeBuildingId].flashcards;
  const curCard = cards[currentCardIndex];
  
  // Reset flipped status
  document.getElementById("flashcard-element").classList.remove("flipped");
  
  document.getElementById("flashcard-question").textContent = curCard.q;
  document.getElementById("flashcard-answer").textContent = curCard.a;
  document.getElementById("flashcard-index").textContent = `${currentCardIndex + 1} / ${cards.length}`;
}

function updateProgressBar() {
  const total = Object.keys(buildingsData).length;
  const completed = currentStudent.completedBuildings.length;
  const pct = Math.round((completed / total) * 100);
  
  document.getElementById("global-progress-txt").textContent = `${completed} / ${total}`;
  document.getElementById("global-progress-bar").style.width = `${pct}%`;
  
  // Check if at least 3 buildings completed to unlock test tab
  const navTest = document.getElementById("nav-test");
  if (completed >= 3) {
    navTest.classList.remove("disabled");
    navTest.removeAttribute("disabled");
  } else {
    navTest.classList.add("disabled");
    navTest.setAttribute("disabled", "true");
  }
}

// 5. Quiz Assessment Module
function setupQuizModule() {
  // Start quiz button
  document.getElementById("btn-start-test").addEventListener("click", () => {
    document.getElementById("test-intro-panel").classList.add("hidden");
    document.getElementById("test-active-panel").classList.remove("hidden");
    
    startQuiz();
  });

  // Next question button
  document.getElementById("btn-next-question").addEventListener("click", () => {
    // Process score check
    if (selectedOptionIndex === activeTestQuestions[currentTestIndex].correctIndex) {
      testScore += 10;
    }
    
    currentTestIndex++;
    if (currentTestIndex < 10) {
      showQuestion();
    } else {
      finishQuiz();
    }
  });

  // Restart quiz button
  document.getElementById("btn-restart-test").addEventListener("click", () => {
    document.getElementById("test-result-panel").classList.add("hidden");
    document.getElementById("test-intro-panel").classList.remove("hidden");
  });

  // Capture/Print Certificate button
  document.getElementById("btn-print-cert").addEventListener("click", () => {
    const certArea = document.getElementById("certificate-print");
    html2canvas(certArea, {
      backgroundColor: "#060a0f",
      scale: 2 // Improve download quality
    }).then(canvas => {
      const link = document.createElement("a");
      link.download = `弘光導覽員合格證書-${currentStudent.name}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });
  });
}

function startQuiz() {
  testScore = 0;
  currentTestIndex = 0;
  
  // Shuffle and pull 10 random questions
  const shuffled = [...quizBank].sort(() => 0.5 - Math.random());
  activeTestQuestions = shuffled.slice(0, 10);
  
  showQuestion();
}

function showQuestion() {
  const qData = activeTestQuestions[currentTestIndex];
  selectedOptionIndex = null;
  
  // Hide next button
  document.getElementById("test-next-box").classList.add("hidden");
  
  // Update header text
  document.getElementById("test-question-num").textContent = `第 ${currentTestIndex + 1} / 10 題`;
  document.getElementById("test-score-txt").textContent = `${testScore} 分`;
  
  // Update bar
  const pct = Math.round(((currentTestIndex + 1) / 10) * 100);
  document.getElementById("test-progress-bar").style.width = `${pct}%`;
  
  // Question text
  document.getElementById("q-building-tag").textContent = qData.tag;
  document.getElementById("q-text").textContent = qData.q;
  
  // Pop options
  const optionsContainer = document.getElementById("q-options-container");
  optionsContainer.innerHTML = "";
  
  qData.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = opt;
    btn.addEventListener("click", () => handleOptionSelection(btn, idx));
    optionsContainer.appendChild(btn);
  });
}

function handleOptionSelection(btn, idx) {
  if (selectedOptionIndex !== null) return; // Prevent double clicking
  
  selectedOptionIndex = idx;
  const qData = activeTestQuestions[currentTestIndex];
  const allBtns = document.querySelectorAll(".option-btn");
  
  allBtns.forEach((b, bIdx) => {
    b.classList.add("disabled");
    if (bIdx === qData.correctIndex) {
      b.classList.add("correct");
    } else if (bIdx === idx) {
      b.classList.add("wrong");
    }
  });
  
  // Show next button
  document.getElementById("test-next-box").classList.remove("hidden");
}

function finishQuiz() {
  document.getElementById("test-active-panel").classList.add("hidden");
  document.getElementById("test-result-panel").classList.remove("hidden");
  
  // Evaluate rank/grade
  let grade = "待加強";
  let certClass = "medal-failed";
  let certHtml = `<i class="fa-solid fa-triangle-exclamation medal-failed"></i>`;
  let title = "未通過檢定！";
  let sub = "答題分數未達及格門檻，請再次研讀校園地標重新挑戰！";
  
  if (testScore >= 90) {
    grade = "卓越導覽員";
    certClass = "medal-gold";
    certHtml = `<i class="fa-solid fa-award medal-gold"></i>`;
    title = "完美通過導覽檢定！";
    sub = "表現卓越！具備極高水準的導覽解說能力！";
  } else if (testScore >= 60) {
    grade = "合格導覽員";
    certClass = "medal-gold"; // Silver
    certHtml = `<i class="fa-solid fa-award text-glow-blue"></i>`;
    title = "恭喜通過導覽檢定！";
    sub = "表現優良！恭喜您成為弘光合格校園導覽員！";
  }
  
  // Save to state
  currentStudent.quizScore = testScore;
  currentStudent.quizGrade = grade;
  currentStudent.quizDate = new Date();
  
  // Update cert views
  document.getElementById("result-headline").textContent = title;
  document.getElementById("result-sub").textContent = sub;
  document.getElementById("result-icon").innerHTML = certHtml;
  
  document.getElementById("cert-score").textContent = testScore;
  document.getElementById("cert-grade").textContent = grade;
  
  const formattedDate = new Date().toLocaleDateString("zh-TW", { year: "numeric", month: "2-digit", day: "2-digit" });
  document.getElementById("cert-date-txt").textContent = formattedDate;

  // Save/Upload to Firebase Firestore
  uploadStudentFinalRecord();
}

// 6. Firebase Firestore Operations
async function saveStudentProgress() {
  if (!currentStudent.id) return;
  
  try {
    await db.collection(collectionName).doc(currentStudent.id).set({
      name: currentStudent.name,
      id: currentStudent.id,
      class: currentStudent.class,
      completedBuildings: currentStudent.completedBuildings,
      lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (error) {
    console.error("Firestore progress save error:", error);
  }
}

async function uploadStudentFinalRecord() {
  if (!currentStudent.id) return;
  
  try {
    await db.collection(collectionName).doc(currentStudent.id).set({
      name: currentStudent.name,
      id: currentStudent.id,
      class: currentStudent.class,
      completedBuildings: currentStudent.completedBuildings,
      quizScore: currentStudent.quizScore,
      quizGrade: currentStudent.quizGrade,
      quizDate: currentStudent.quizDate,
      lastUpdated: firebase.firestore.FieldValue.serverTimestamp()
    }, { merge: true });
  } catch (error) {
    console.error("Firestore final record upload error:", error);
  }
}

// 7. Teacher Dashboard Backend
let allDatabaseRecords = [];

function setupAdminBackend() {
  const modal = document.getElementById("admin-password-modal");
  
  // Gate click
  document.getElementById("btn-admin-gate").addEventListener("click", () => {
    modal.classList.add("active");
    document.getElementById("admin-password-input").value = "";
    document.getElementById("password-error").classList.add("hidden");
  });

  // Close modal
  document.getElementById("btn-close-modal").addEventListener("click", () => {
    modal.classList.remove("active");
  });

  // Verify password
  document.getElementById("btn-verify-password").addEventListener("click", () => {
    verifyAdminPassword();
  });

  document.getElementById("admin-password-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      verifyAdminPassword();
    }
  });

  // Search filter
  document.getElementById("admin-search").addEventListener("input", filterBackendTable);
  document.getElementById("admin-filter-class").addEventListener("change", filterBackendTable);

  // CSV Export
  document.getElementById("btn-export-csv").addEventListener("click", exportRecordsToCSV);

  // Reset database records
  document.getElementById("btn-admin-reset").addEventListener("click", resetAllFirestoreRecords);
}

function verifyAdminPassword() {
  const pwdInput = document.getElementById("admin-password-input").value;
  
  if (pwdInput === "hku888") {
    document.getElementById("admin-password-modal").classList.remove("active");
    
    // Unlock and show admin navigation tab
    const navAdmin = document.getElementById("nav-admin");
    navAdmin.classList.remove("hidden");
    navAdmin.click();
  } else {
    document.getElementById("password-error").classList.remove("hidden");
  }
}

// Load records from Firestore (with real-time updates)
function loadAdminRecords() {
  db.collection(collectionName)
    .orderBy("lastUpdated", "desc")
    .onSnapshot((snapshot) => {
      allDatabaseRecords = [];
      const classesSet = new Set();
      
      snapshot.forEach(doc => {
        const data = doc.data();
        allDatabaseRecords.push(data);
        if (data.class) {
          classesSet.add(data.class);
        }
      });
      
      // Update filters dropdown
      const classSelect = document.getElementById("admin-filter-class");
      const currentSelected = classSelect.value;
      classSelect.innerHTML = `<option value="all">所有班級 / 科系</option>`;
      classesSet.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c;
        opt.textContent = c;
        classSelect.appendChild(opt);
      });
      classSelect.value = currentSelected;
      
      renderBackendDashboard();
    }, (error) => {
      console.error("Firestore admin load error:", error);
      alert("讀取後台資料失敗！請檢查資料庫權限設定！");
    });
}

function renderBackendDashboard() {
  // 1. Calculate stats
  const total = allDatabaseRecords.length;
  let testCount = 0;
  let scoreSum = 0;
  let passedCount = 0;
  let studyCountSum = 0;

  allDatabaseRecords.forEach(rec => {
    studyCountSum += rec.completedBuildings ? rec.completedBuildings.length : 0;
    if (rec.quizScore !== undefined && rec.quizScore !== null) {
      testCount++;
      scoreSum += rec.quizScore;
      if (rec.quizScore >= 60) {
        passedCount++;
      }
    }
  });

  const avgScore = testCount > 0 ? (scoreSum / testCount).toFixed(1) : "0.0";
  const passRate = testCount > 0 ? Math.round((passedCount / testCount) * 100) + "%" : "0%";
  const avgStudyCount = total > 0 ? (studyCountSum / total).toFixed(1) : "0.0";

  document.getElementById("admin-stat-total").textContent = total;
  document.getElementById("admin-stat-avg").textContent = `${avgScore} 分`;
  document.getElementById("admin-stat-pass").textContent = passRate;
  document.getElementById("admin-stat-study").textContent = `${avgStudyCount} / 5`;

  filterBackendTable();
}

function filterBackendTable() {
  const searchVal = document.getElementById("admin-search").value.toLowerCase().trim();
  const classFilter = document.getElementById("admin-filter-class").value;
  const tbody = document.getElementById("admin-table-body");
  
  tbody.innerHTML = "";
  
  const filtered = allDatabaseRecords.filter(rec => {
    const matchSearch = (rec.name && rec.name.toLowerCase().includes(searchVal)) || 
                          (rec.id && rec.id.toLowerCase().includes(searchVal));
    const matchClass = classFilter === "all" || rec.class === classFilter;
    
    return matchSearch && matchClass;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="text-center text-muted">無符合條件之學生紀錄！</td></tr>`;
    return;
  }

  filtered.forEach(rec => {
    const tr = document.createElement("tr");
    
    // Parse fields
    const id = rec.id || "-";
    const name = rec.name || "-";
    const cls = rec.class || "-";
    const buildingsCount = rec.completedBuildings ? rec.completedBuildings.length : 0;
    
    let scoreDisplay = "-";
    let scoreClass = "";
    if (rec.quizScore !== undefined && rec.quizScore !== null) {
      scoreDisplay = `${rec.quizScore} 分`;
      scoreClass = rec.quizScore >= 60 ? "passed" : "failed";
    }

    let gradeDisplay = "未測驗";
    let gradeClass = "text-muted";
    if (rec.quizGrade) {
      gradeDisplay = rec.quizGrade;
      gradeClass = rec.quizGrade === "卓越導覽員" ? "rank-badge rank-ex" : (rec.quizGrade === "合格導覽員" ? "rank-badge rank-pass" : "rank-badge rank-fail");
    }

    let dateDisplay = "-";
    if (rec.lastUpdated) {
      const d = rec.lastUpdated.toDate ? rec.lastUpdated.toDate() : new Date(rec.lastUpdated);
      dateDisplay = d.toLocaleString("zh-TW", { hour12: false });
    }

    tr.innerHTML = `
      <td>${id}</td>
      <td><strong>${name}</strong></td>
      <td>${cls}</td>
      <td>
        <div class="progress-mini">
          <span>${buildingsCount} / 5</span>
          <div class="mini-bar">
            <div class="mini-bar-fill" style="width: ${Math.round((buildingsCount/5)*100)}%"></div>
          </div>
        </div>
      </td>
      <td><span class="score-badge ${scoreClass}">${scoreDisplay}</span></td>
      <td><span class="${gradeClass}">${gradeDisplay}</span></td>
      <td>${dateDisplay}</td>
    `;
    tbody.appendChild(tr);
  });
}

function exportRecordsToCSV() {
  if (allDatabaseRecords.length === 0) {
    alert("資料庫中無任何資料可供匯出！");
    return;
  }

  // Define headers
  const csvRows = [["學號", "姓名", "班級科系", "研讀地標數", "檢定分數", "評鑑等級", "最後更新時間"]];
  
  allDatabaseRecords.forEach(rec => {
    const buildingsCount = rec.completedBuildings ? rec.completedBuildings.length : 0;
    const score = rec.quizScore !== undefined && rec.quizScore !== null ? rec.quizScore : "";
    const grade = rec.quizGrade || "";
    let dateStr = "";
    if (rec.lastUpdated) {
      const d = rec.lastUpdated.toDate ? rec.lastUpdated.toDate() : new Date(rec.lastUpdated);
      dateStr = d.toLocaleString("zh-TW");
    }

    csvRows.push([
      `"${rec.id || ''}"`,
      `"${rec.name || ''}"`,
      `"${rec.class || ''}"`,
      buildingsCount,
      score,
      `"${grade}"`,
      `"${dateStr}"`
    ]);
  });

  // Convert to CSV string with UTF-8 BOM for Excel compatibility
  const csvContent = "\uFEFF" + csvRows.map(row => row.join(",")).join("\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `弘光導覽解說評量數據-${new Date().toISOString().slice(0,10)}.csv`;
  link.click();
}

async function resetAllFirestoreRecords() {
  if (!confirm("⚠️ 確定要重置並清除資料庫中的所有學生紀錄嗎？此動作將會永久刪除所有學生的進度與合格證書！無法復原！")) {
    return;
  }

  try {
    const snapshot = await db.collection(collectionName).get();
    const batch = db.batch();
    
    snapshot.docs.forEach(doc => {
      batch.delete(doc.ref);
    });
    
    await batch.commit();
    alert("資料庫已成功重置！");
  } catch (error) {
    console.error("Firestore database reset error:", error);
    alert("重置失敗！請檢查權限設定！");
  }
}

// 8. TTS Speech Synthesis Functions
function playSpeech(text) {
  stopSpeech();
  
  if (!text) return;
  
  currentUtterance = new SpeechSynthesisUtterance(text);
  currentUtterance.lang = "zh-TW";
  currentUtterance.rate = 1.0;
  currentUtterance.pitch = 1.0;
  
  currentUtterance.onend = () => {
    currentUtterance = null;
    const btn = document.getElementById("btn-play-audio");
    if (btn) btn.innerHTML = `<i class="fa-solid fa-volume-high"></i> 播放語音解說`;
  };
  
  currentUtterance.onerror = () => {
    currentUtterance = null;
    const btn = document.getElementById("btn-play-audio");
    if (btn) btn.innerHTML = `<i class="fa-solid fa-volume-high"></i> 播放語音解說`;
  };

  const btn = document.getElementById("btn-play-audio");
  btn.innerHTML = `<i class="fa-solid fa-circle-stop"></i> 停止語音解說`;
  
  // Toggle button actions on click
  btn.onclick = () => {
    if (synth.speaking) {
      stopSpeech();
    } else {
      playSpeech(text);
    }
  };

  synth.speak(currentUtterance);
}

function stopSpeech() {
  if (synth.speaking) {
    synth.cancel();
  }
  currentUtterance = null;
  const btn = document.getElementById("btn-play-audio");
  if (btn) {
    btn.innerHTML = `<i class="fa-solid fa-volume-high"></i> 播放語音解說`;
    btn.onclick = () => {
      if (activeBuildingId) playSpeech(buildingsData[activeBuildingId].audioText);
    };
  }
}
