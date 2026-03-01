
let balance=0;
let player="";
let currentBet=0;
let bjPlayer=0;

const red=[1,3,5,7,9,12,14,16,18,19,21,23,25,27,30,32,34,36];
const black=[2,4,6,8,10,11,13,15,17,20,22,24,26,28,29,31,33,35];

function save(){
localStorage.setItem("player",player);
localStorage.setItem("balance",balance);
}

function load(){
if(localStorage.getItem("player")){
player=localStorage.getItem("player");
balance=parseInt(localStorage.getItem("balance"));
document.getElementById("welcome").classList.add("hidden");
document.getElementById("casino").classList.remove("hidden");
document.getElementById("playerName").innerText=player;
update();
updateBoard();
}
}

function startGame(){
player=document.getElementById("nickname").value;
if(!player)return;
balance=3000;
document.getElementById("welcome").classList.add("hidden");
document.getElementById("casino").classList.remove("hidden");
document.getElementById("playerName").innerText=player;
update();
}

function logout(){localStorage.clear();location.reload();}

function update(){document.getElementById("balance").innerText=balance;save();}

function showGame(id){
document.querySelectorAll(".game").forEach(g=>g.classList.add("hidden"));
document.getElementById(id).classList.remove("hidden");
}

/* SLOTS */
function spinSlots(){
let bet=parseInt(document.getElementById("slotBet").value);
if(!bet||bet<=0||bet>balance)return;
balance-=bet;
let symbols=["🍒","🍋","🍉","⭐","7️⃣"];
let r1=symbols[Math.floor(Math.random()*symbols.length)];
let r2=symbols[Math.floor(Math.random()*symbols.length)];
let r3=symbols[Math.floor(Math.random()*symbols.length)];
document.getElementById("slotReels").innerText=r1+" "+r2+" "+r3;
if(r1===r2&&r2===r3){balance+=bet*5;document.getElementById("slotResult").innerText="JACKPOT x5!";}
else{document.getElementById("slotResult").innerText="Спробуй ще!";}
update();updateBoard();
}

/* ROULETTE */
function spinRoulette(color){
let bet=parseInt(document.getElementById("rouletteBet").value);
if(!bet||bet<=0||bet>balance)return;
balance-=bet;
let number=Math.floor(Math.random()*37);
let result="green";
if(red.includes(number))result="red";
if(black.includes(number))result="black";
document.getElementById("wheel").style.transform="rotate("+(Math.random()*1440)+"deg)";
setTimeout(()=>{
if(result===color){balance+=bet*2;document.getElementById("rouletteResult").innerText="Випало "+number+" — WIN!";}
else{document.getElementById("rouletteResult").innerText="Випало "+number+" — LOSE!";}
update();updateBoard();
},3000);
}

/* BLACKJACK */
function startBlackjack(){
let bet=parseInt(document.getElementById("bjBet").value);
if(!bet||bet<=0||bet>balance)return;
balance-=bet;
currentBet=bet;
bjPlayer=Math.floor(Math.random()*11)+10;
document.getElementById("bjResult").innerText="Твої очки: "+bjPlayer;
update();
}

function hit(){
bjPlayer+=Math.floor(Math.random()*11)+1;
document.getElementById("bjResult").innerText="Твої очки: "+bjPlayer;
if(bjPlayer>21){document.getElementById("bjResult").innerText="BUST!";currentBet=0;}
}

function stand(){
if(currentBet<=0)return;
let dealer=Math.floor(Math.random()*11)+16;
if(dealer>21||bjPlayer>dealer){balance+=currentBet*2;document.getElementById("bjResult").innerText+=" — WIN!";}
else{document.getElementById("bjResult").innerText+=" — LOSE!";}
currentBet=0;
update();updateBoard();
}

/* LEADERBOARD */
function updateBoard(){
let board=JSON.parse(localStorage.getItem("board"))||{};
board[player]=balance;
localStorage.setItem("board",JSON.stringify(board));
let sorted=Object.entries(board).sort((a,b)=>b[1]-a[1]);
let list=document.getElementById("board");
if(!list)return;
list.innerHTML="";
sorted.forEach(p=>{
let li=document.createElement("li");
li.innerText=p[0]+" — "+p[1]+"₴";
list.appendChild(li);
});
}

window.onload=load;

// === SLOT SHAKE UPDATE ===
function spinSlots(){
let bet=parseInt(document.getElementById("slotBet").value);
if(!bet||bet<=0||bet>balance)return;

balance-=bet;

let reels=document.getElementById("slotReels");
reels.classList.add("shake");

setTimeout(()=>{
let symbols=["🍒","🍋","🍉","⭐","7️⃣"];
let r1=symbols[Math.floor(Math.random()*symbols.length)];
let r2=symbols[Math.floor(Math.random()*symbols.length)];
let r3=symbols[Math.floor(Math.random()*symbols.length)];

reels.innerText=r1+" "+r2+" "+r3;

if(r1===r2&&r2===r3){
balance+=bet*5;
document.getElementById("slotResult").innerText="JACKPOT x5!";
}else{
document.getElementById("slotResult").innerText="Спробуй ще!";
}

reels.classList.remove("shake");
update();
updateBoard();

},500);
}

// === CHANGE BACKGROUND FUNCTION ===
function changeBackground(event, gameId){
let file = event.target.files[0];
if(!file) return;

let reader = new FileReader();
reader.onload = function(e){
document.getElementById(gameId).style.backgroundImage = "url('"+e.target.result+"')";
}
reader.readAsDataURL(file);
}


// === SAVE BACKGROUND TO LOCALSTORAGE ===
function setGameBackground(gameId, imageUrl){
  const game = document.getElementById(gameId);
  if(!game) return;

  game.style.backgroundImage = "url('" + imageUrl + "')";
  localStorage.setItem("bg_" + gameId, imageUrl);
}

// === LOAD SAVED BACKGROUNDS ON START ===
window.addEventListener("DOMContentLoaded", () => {
  ["slotGame","rouletteGame","blackjackGame"].forEach(id=>{
    const saved = localStorage.getItem("bg_" + id);
    if(saved){
      const game = document.getElementById(id);
      if(game){
        game.style.backgroundImage = "url('" + saved + "')";
      }
    }
  });
});

// === FILE BACKGROUND CHANGE (UPDATED) ===
function changeBackground(event, gameId){
  let file = event.target.files[0];
  if(!file) return;

  let reader = new FileReader();
  reader.onload = function(e){
    setGameBackground(gameId, e.target.result);
  }
  reader.readAsDataURL(file);
}

// === URL BACKGROUND CHANGE ===
function changeBackgroundByURL(inputId, gameId){
  const url = document.getElementById(inputId).value;
  if(!url) return;
  setGameBackground(gameId, url);
}
