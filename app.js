import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/+esm";

(() => {
  const game = new Chess();
  const $ = id => document.getElementById(id);
  const glyph = {w:{k:"♔",q:"♕",r:"♖",b:"♗",n:"♘",p:"♙"},b:{k:"♚",q:"♛",r:"♜",b:"♝",n:"♞",p:"♟"}};
  const state = JSON.parse(localStorage.getItem("chessbot-state") || "{}");
  const data = Object.assign({name:"Speler",avatar:"♟",elo:800,games:0,wins:0,achievements:[],coach:0,theme:"classic",mode:"bot",difficulty:"medium"},state);
  let selected=null, legal=[], flipped=false, botBusy=false, mode=data.mode;
  const boardEl=$("board");
  const themes={classic:["#e6dfce","#71879a"],forest:["#e8e4c9","#76936f"],blue:["#dce8f2","#6689ad"],purple:["#e8def1","#8972a9"]};
  function save(){localStorage.setItem("chessbot-state",JSON.stringify(data));}
  function renderBoard(){
    boardEl.innerHTML="";
    const files=flipped?["h","g","f","e","d","c","b","a"]:["a","b","c","d","e","f","g","h"];
    const ranks=flipped?[1,2,3,4,5,6,7,8]:[8,7,6,5,4,3,2,1];
    const colors=themes[data.theme]||themes.classic;
    ranks.forEach((rank,ri)=>files.forEach((file,fi)=>{
      const sq=file+rank, piece=game.get(sq), el=document.createElement("button");
      el.className="square "+((ri+fi)%2===0?"light":"dark"); el.dataset.square=sq; el.type="button";
      if(selected===sq)el.classList.add("selected");
      if(legal.includes(sq))el.classList.add(piece?"capture":"legal");
      el.style.background=((ri+fi)%2===0?colors[0]:colors[1]);
      if(piece){const span=document.createElement("span");span.className="piece";span.textContent=glyph[piece.color][piece.type];el.append(span);}
      el.addEventListener("click",()=>tapSquare(sq));
      el.addEventListener("dragover",e=>e.preventDefault());
      el.addEventListener("drop",e=>{e.preventDefault();const from=e.dataTransfer.getData("text/plain");makeMove(from,sq);});
      const p=piece&&piece.color==="w"?"white":"black";
      if(piece){el.draggable=true;el.addEventListener("dragstart",e=>e.dataTransfer.setData("text/plain",sq));}
      boardEl.append(el);
    }));
    $("status").textContent=game.isCheckmate()?"Schaakmat!":game.isDraw()?"Remise":game.isCheck()?"Schaak!":(game.turn()==="w"?"Wit":"Zwart")+" aan zet";
    $("moveCount").textContent="Zet "+(Math.floor(game.history().length/2)+1);
    $("turnLabel").textContent=game.turn()==="w"?"Wit aan zet":"Zwart aan zet";
    renderMoves();
  }
  function tapSquare(sq){
    if(botBusy||game.isGameOver())return;
    const piece=game.get(sq);
    if(selected && legal.includes(sq)){makeMove(selected,sq);return;}
    if(piece&&piece.color===game.turn()){selected=sq;legal=game.moves({square:sq,verbose:true}).map(m=>m.to);}
    else{selected=null;legal=[];}
    renderBoard();
  }
  function makeMove(from,to){
    if(botBusy||game.isGameOver())return;
    try{
      const move=game.move({from,to,promotion:"q"});
      if(!move){selected=null;legal=[];renderBoard();return;}
      selected=null;legal=[];renderBoard();afterMove();
    }catch(e){selected=null;legal=[];renderBoard();}
  }
  function afterMove(){
    updateCoach();
    if(game.isGameOver()){finishGame();return;}
    if(game.turn()==="b" && mode!=="coach"){botBusy=true;setTimeout(botMove,380);}
  }
  function botMove(){
    const moves=game.moves({verbose:true});
    if(!moves.length){botBusy=false;return;}
    // Difficulty changes the balance between random and capture/check-seeking choices.
    const level=data.difficulty;
    let chosen;
    const scored=moves.map(m=>({m,score:(m.captured?4:0)+(m.san.includes("+")?2:0)+(m.san.includes("#")?100:0)+Math.random()*2}));
    scored.sort((a,b)=>b.score-a.score);
    const randomChance={rookie:.95,easy:.72,medium:.48,hard:.22,insane:.08}[level]??.48;
    chosen=Math.random()<randomChance?moves[Math.floor(Math.random()*moves.length)]:scored[0].m;
    game.move(chosen);botBusy=false;renderBoard();updateCoach();
    if(game.isGameOver())finishGame();
  }
  function finishGame(){
    data.games++;if(game.isCheckmate()&&game.turn()==="b")data.wins++;
    if(data.games>=1)addAchievement("Eerste spel");
    if(data.wins>=1)addAchievement("Eerste overwinning");
    save();updateStats();
    $("coachTitle").textContent=game.isCheckmate()?"Schaakmat!":"Spel afgelopen";
    $("coachText").textContent=game.isCheckmate()?(game.turn()==="b"?"Goed gedaan, je hebt gewonnen!":"De tegenstander heeft gewonnen."):"Mooi gespeeld! Start gerust een nieuw potje.";
  }
  function renderMoves(){
    const hist=game.history();$("moveList").innerHTML=hist.length?hist.map((m,i)=>`<span class="move-chip">${i+1}. ${m}</span>`).join(""):"Nog geen zetten";
  }
  function updateCoach(){
    const n=game.history().length;
    if(n>=1)addAchievement("Eerste zet");
    if(n>=10)addAchievement("10 zetten gespeeld");
    $("coachTitle").textContent=game.isCheck()?"Pas op: schaak!":"Goed bezig!";
    $("coachText").textContent=game.isCheck()?"Je koning staat schaak. Zorg dat je hem veilig zet.":"Denk vooruit: kijk welke stukken je tegenstander kan aanvallen.";
  }
  function addAchievement(name){if(!data.achievements.includes(name)){data.achievements.push(name);save();updateStats();}}
  function updateStats(){
    $("playerName").textContent=data.name;$("avatar").textContent=data.avatar;$("elo").textContent=data.elo;
    $("games").textContent=data.games;$("wins").textContent=data.wins;
    $("achievements").textContent=data.achievements.length+"/60";
    $("progressBar").style.width=Math.min(100,data.coach/20*100)+"%";
    $("progressText").textContent=data.coach+" van 20 coachstages voltooid";
  }
  function newGame(){game.reset();selected=null;legal=[];botBusy=false;renderBoard();$("coachTitle").textContent="Nieuw spel gestart";$("coachText").textContent="Veel succes! Kijk goed naar de mogelijke zetten.";}
  $("newGame").onclick=newGame;
  $("undo").onclick=()=>{if(botBusy)return;game.undo();if(game.turn()==="b")game.undo();selected=null;legal=[];renderBoard();};
  $("flip").onclick=()=>{flipped=!flipped;renderBoard();};
  $("theme").value=data.theme;$("theme").onchange=e=>{data.theme=e.target.value;save();renderBoard();};
  $("difficulty").value=data.difficulty;$("difficulty").onchange=e=>{data.difficulty=e.target.value;save();};
  document.querySelectorAll(".mode").forEach(b=>b.onclick=()=>{mode=b.dataset.mode;data.mode=mode;document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("active",x===b));$("botName").textContent=mode==="gpt"?"GPT":mode==="coach"?"ROOK":"Chess Bot";$("botInfo").textContent=mode==="gpt"?"ELO 999 · Creatief":mode==="coach"?"Schaakcoach · 20 stages":"ELO 800 · "+data.difficulty;newGame();save();});
  $("profileBtn").onclick=()=>{$("nameInput").value=data.name;$("avatarInput").value=data.avatar;$("eloInput").value=data.elo;$("profileDialog").showModal();};
  $("profileForm").onsubmit=e=>{if(e.submitter&&e.submitter.id==="saveProfile"){data.name=$("nameInput").value.trim()||"Speler";data.avatar=$("avatarInput").value;data.elo=Math.max(100,Math.min(3000,Number($("eloInput").value)||800));save();updateStats();}};
  $("coachNext").onclick=()=>{data.coach=Math.min(20,data.coach+1);save();updateStats();$("coachTitle").textContent="Stage "+data.coach+" voltooid! ⭐";$("coachText").textContent=data.coach===20?"Je hebt alle coachstages doorlopen!":"Goed gedaan. Oefen nu met een nieuw doel: ontwikkel je stukken en bescherm je koning.";};
  updateStats();renderBoard();
  if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
  let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").hidden=false;});
  $("installBtn").onclick=async()=>{if(deferredPrompt){deferredPrompt.prompt();deferredPrompt=null;}};
})();