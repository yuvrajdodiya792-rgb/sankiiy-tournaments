const app = document.querySelector("#app");
let coins = 850;
let activeTab = "matches";
const joined = new Set();

const matches = [
  { id: "1", title: "SQUAD BATTLE", time: "Tonight • 8:30 PM", slots: 48, joined: 32, fee: 50, icon: "⚔" },
  { id: "2", title: "SOLO RUSH", time: "Tomorrow • 6:00 PM", slots: 100, joined: 67, fee: 25, icon: "🎯" },
  { id: "3", title: "CLASH NIGHT", time: "Friday • 9:00 PM", slots: 24, joined: 24, fee: 100, icon: "♛" }
];

function loginScreen() {
  app.innerHTML = `
    <section class="login">
      <div class="login-card">
        <div class="logo">♛</div>
        <div class="brand-name">SANKIIY</div>
        <div class="brand-sub">TOURNAMENTS</div>
        <p class="tagline">Custom Rooms • Live Leaderboard • Coin Wallet</p>
        <button class="google-button" id="googleSignIn">G &nbsp; Continue with Google</button>
      </div>
    </section>`;
  document.querySelector("#googleSignIn").addEventListener("click", () => {
    document.querySelector("#googleSignIn").textContent = "Signing in...";
    setTimeout(shell, 450);
  });
}

function shell() {
  app.innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="top-brand">SANKIIY<small>TOURNAMENTS</small></div>
        <div class="balance">🪙 <span id="coinCount">${coins}</span></div>
      </header>
      <div id="content"></div>
      <nav class="nav">
        <button data-tab="matches" class="active"><span>⚔</span>Matches</button>
        <button data-tab="ranks"><span>♜</span>Ranks</button>
        <button data-tab="coins"><span>🪙</span>Coins</button>
        <button data-tab="rules"><span>⚖</span>Rules</button>
      </nav>
    </div>`;
  document.querySelectorAll(".nav button").forEach(button => {
    button.addEventListener("click", () => {
      activeTab = button.dataset.tab;
      document.querySelectorAll(".nav button").forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      render();
    });
  });
  render();
}

function render() {
  const content = document.querySelector("#content");
  if (activeTab === "matches") content.innerHTML = matchesPage();
  if (activeTab === "ranks") content.innerHTML = ranksPage();
  if (activeTab === "coins") content.innerHTML = walletPage();
  if (activeTab === "rules") content.innerHTML = rulesPage();
  bindJoinButtons();
  bindAddCoins();
}

function matchesPage() {
  return `<section class="content">
    <h1 class="heading">Upcoming Matches</h1>
    ${matches.map(match => {
      const isJoined = joined.has(match.id);
      const percent = match.joined / match.slots * 100;
      return `<article class="match-card">
        <div class="match-head">
          <div class="match-icon">${match.icon}</div>
          <div class="match-info"><strong>${match.title}</strong><span>${match.time}</span></div>
          <div class="entry"><small>ENTRY</small><strong>${match.fee} Coins</strong></div>
        </div>
        <div class="slot-row"><span>${match.joined}/${match.slots} Joined</span><span>${match.slots - match.joined} slots left</span></div>
        <div class="progress ${match.joined === match.slots ? "full" : ""}"><div style="width:${percent}%"></div></div>
        <button class="join-button ${isJoined ? "joined" : ""}" data-match="${match.id}">
          ${isJoined ? "JOINED" : "JOIN MATCH"}
        </button>
      </article>`;
    }).join("")}
  </section>`;
}

function bindJoinButtons() {
  document.querySelectorAll(".join-button").forEach(button => {
    button.addEventListener("click", () => {
      const match = matches.find(item => item.id === button.dataset.match);
      if (joined.has(match.id)) return alert("Aap is match mein pehle se registered hain.");
      if (match.joined >= match.slots) return alert("Saare slots full ho chuke hain.");
      if (coins < match.fee) return alert(`Insufficient coins: ${match.fee} coins chahiye.`);
      coins -= match.fee;
      joined.add(match.id);
      document.querySelector("#coinCount").textContent = coins;
      render();
      alert(`${match.title} mein slot booked`);
    });
  });
}

function ranksPage() {
  const players = [["NIGHTRAIDER",12540],["SANKIIY",11280],["SHADOWOP",10520],["KINGPRO",9870],["XBLAZE",9210]];
  return `<section class="content">
    <h1 class="heading">Leaderboard</h1>
    ${players.map((player, index) => `
      <div class="leader-row ${index < 3 ? "top" : ""}">
        <div class="rank">${index + 1}</div>
        <div class="leader-name">${player[0]}</div>
        <div class="leader-score">${player[1].toLocaleString()}</div>
      </div>`).join("")}
  </section>`;
}

function walletPage() {
  return `<section class="content">
    <h1 class="heading">Coin Wallet</h1>
    <div class="wallet-card">
      <small>Available Balance</small>
      <div class="wallet-value">🪙 ${coins}</div>
    </div>
    <button class="add-button" id="addCoins">+ ADD COINS</button>
    <h2 class="heading">Recent Transactions</h2>
    <div class="transaction"><span>Match Entry</span><strong class="red">-50 Coins</strong></div>
    <div class="transaction"><span>Welcome Bonus</span><strong class="green">+500 Coins</strong></div>
  </section>`;
}

function bindAddCoins() {
  const button = document.querySelector("#addCoins");
  if (!button) return;
  button.addEventListener("click", () => {
    coins += 100;
    document.querySelector("#coinCount").textContent = coins;
    render();
  });
}

function rulesPage() {
  const rules = [
    ["Join Before Deadline", "Registration closes 10 minutes before match start."],
    ["Fair Play", "Any hack or third-party tool leads to permanent ban."],
    ["Room Details", "Room ID and password appear before match begins."],
    ["Result Submission", "Submit match screenshot within 15 minutes."]
  ];
  return `<section class="content">
    <h1 class="heading">Tournament Rules</h1>
    ${rules.map((rule, index) => `
      <div class="rule">
        <div class="rule-number">${index + 1}</div>
        <div><strong>${rule[0]}</strong><p>${rule[1]}</p></div>
      </div>`).join("")}
  </section>`;
}

loginScreen();
