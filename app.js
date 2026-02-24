const tg = window.Telegram.WebApp;
tg.expand();

const state = {
  coins: 0,
  energy: 100,
  maxEnergy: 100,
  miningPower: 1,
  level: 1
};

const coinEl = document.getElementById("coinCounter");
const energyFill = document.getElementById("energyFill");
const mineBtn = document.getElementById("mineButton");

function loadUser() {
  const user = tg.initDataUnsafe?.user;
  if (user) {
    document.getElementById("username").innerText = user.username || user.first_name;
    document.getElementById("avatar").src =
      `https://api.dicebear.com/7.x/identicon/svg?seed=${user.id}`;
  }
}

function updateUI() {
  coinEl.innerText = Math.floor(state.coins);
  energyFill.style.width = (state.energy/state.maxEnergy*100)+"%";
  document.getElementById("level").innerText = state.level;
}

function mine() {
  if (state.energy <= 0) return;

  state.energy -= 1;
  state.coins += state.miningPower;

  tg.HapticFeedback?.impactOccurred("light");

  updateUI();
}

mineBtn.addEventListener("click", mine);

/* Energy Recharge */
setInterval(()=>{
  if(state.energy < state.maxEnergy){
    state.energy += 1;
    updateUI();
  }
}, 1000);

/* Smooth Coin Counter Animation */
let displayCoins = 0;
setInterval(()=>{
  if(displayCoins < state.coins){
    displayCoins += 1;
    coinEl.innerText = displayCoins;
  }
}, 10);

/* Navigation */
function switchPage(pageId){
  document.querySelectorAll(".page").forEach(p=>p.classList.add("hidden"));
  document.getElementById(pageId).classList.remove("hidden");
}

window.onload = ()=>{
  loadUser();
  setTimeout(()=>{
    document.getElementById("loadingScreen").classList.add("hidden");
    document.getElementById("app").classList.remove("hidden");
  },1500);
};