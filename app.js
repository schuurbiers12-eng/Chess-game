import { Chess } from "https://cdn.jsdelivr.net/npm/chess.js@1.4.0/+esm";

const ACHIEVEMENTS = [["first_move","First Steps","Make your first move.","♟"],["ten_moves","Getting Started","Make 10 moves in games.","➜"],["capture","Tactical Touch","Capture an opponent's piece.","⚔"],["castle","King's Bodyguard","Castle for the first time.","♜"],["check","Check!","Give check to your opponent.","!"],["promotion","The Upgrade","Promote a pawn.","♕"],["en_passant","Now You See Me","Capture en passant.","✦"],["coach_5","Dedicated Student","Complete 5 coach stages.","🎓"],["bot_win","Engine Tamer","Win a game against the Bot.","♞"],["gpt_win","Chaos Conqueror","Win a game against GPT.","✧"],["moves_25","Warming Up","Make 25 moves.","♟"],["moves_50","Board Regular","Make 50 moves.","♟"],["moves_100","Centurion","Make 100 moves.","💯"],["moves_250","Chess Marathon","Make 250 moves.","🏃"],["moves_500","Dedicated Player","Make 500 moves.","🏆"],["captures_3","Taking Chances","Capture 3 pieces.","⚔"],["captures_5","Material Advantage","Capture 5 pieces.","⚔"],["captures_10","Collector","Capture 10 pieces.","♜"],["captures_20","Tactical Hunter","Capture 20 pieces.","🎯"],["captures_50","Capture Master","Capture 50 pieces.","👑"],["checks_3","Persistent Pressure","Give check 3 times.","!"],["checks_5","Royal Threat","Give check 5 times.","!"],["checks_10","Check Specialist","Give check 10 times.","♛"],["checks_25","King's Nightmare","Give check 25 times.","👑"],["castles_2","Double Shelter","Castle twice.","🏰"],["castles_5","Castle Expert","Castle 5 times.","🏰"],["pawn_moves_10","Pawn Parade","Move pawns 10 times.","♟"],["pawn_moves_25","Pawn Commander","Move pawns 25 times.","♟"],["pawn_moves_50","Pawn Army","Move pawns 50 times.","♟"],["knight_moves_10","Knight Rider","Move knights 10 times.","♞"],["knight_moves_25","Knight Tactician","Move knights 25 times.","♞"],["bishop_moves_10","Diagonal Artist","Move bishops 10 times.","♝"],["bishop_moves_25","Bishop Master","Move bishops 25 times.","♝"],["rook_moves_10","File Controller","Move rooks 10 times.","♜"],["rook_moves_25","Rook Master","Move rooks 25 times.","♜"],["queen_moves_5","Queen's Debut","Move your queen 5 times.","♛"],["queen_moves_15","Queen Commander","Move your queen 15 times.","♛"],["king_moves_10","King on the Move","Move your king 10 times.","♚"],["king_moves_25","King's Journey","Move your king 25 times.","♚"],["promotions_2","Promotion Pair","Promote pawns twice.","♕"],["promotions_5","Promotion Master","Promote pawns 5 times.","♕"],["coach_1","First Lesson","Complete your first coach stage.","🎓"],["coach_10","Fast Learner","Complete 10 coach stages.","🎓"],["coach_15","Chess Scholar","Complete 15 coach stages.","📚"],["coach_20","Grand Graduate","Complete 20 coach stages.","🎓"],["wins_2","Winning Habit","Win 2 games.","🏅"],["wins_5","Winner's Circle","Win 5 games.","🏅"],["wins_10","Champion","Win 10 games.","🏆"],["games_5","Getting Competitive","Finish 5 games.","♟"],["games_10","Regular Competitor","Finish 10 games.","♟"],["games_25","Tournament Player","Finish 25 games.","🏆"],["games_50","Chess Veteran","Finish 50 games.","🏆"],["draws_1","A Fair Fight","Finish a game in a draw.","🤝"],["draws_5","Peacekeeper","Draw 5 games.","🤝"],["accurate_5","Precision","Play 5 great or excellent moves.","✨"],["accurate_20","Sharp Calculator","Play 20 great or excellent moves.","✨"],["en_passant_2","Passing Trick","Capture en passant twice.","✦"],["long_games_10","Endurance","Play 10 games with at least 30 moves.","⏳"],["games_bot_3","Bot Challenger","Play 3 games against the Bot.","🤖"],["games_gpt_3","GPT Challenger","Play 3 games against GPT.","✧"]];
const THEMES = {"Classic Green":["#EEEED2","#769656"],"Ocean Blue":["#E2EAF2","#6386A8"],"Forest":["#E5EBD7","#627F58"],"Walnut":["#EAD7B5","#986B46"],"Midnight":["#AAB5C2","#52677F"]};
const AVATARS = ["♘","♕","♔","♖","🐺","🦊","🐉","⚡","🦅","🦁"];
const BOT_NAME_PREFIXES = [
  "Amber","Arctic","Azure","Brave","Bright","Calm","Cosmic","Crystal","Daring","Dusk",
  "Ember","Emerald","Fabled","Frost","Golden","Hidden","Ivory","Jade","Lunar","Mystic",
  "Noble","Onyx","Opal","Phantom","Pixel","Quiet","Rapid","Royal","Shadow","Silver",
  "Solar","Steady","Storm","Swift","Velvet","Violet","Wandering","Wild","Winter","Zephyr"
];
const BOT_NAME_SUFFIXES = [
  "Ace","Bishop","Blitzer","Caster","Champion","Check","Checkmate","Combo","Crown","Defender",
  "Dynamo","Endgame","Falcon","Gambit","Guardian","Knight","Legend","Master","Mate","Monarch",
  "Nova","Oracle","Pawn","Phoenix","Pin","Player","Queen","Raven","Rook","Scholar",
  "Sentinel","Strategist","Tactician","Titan","Traveller","Trickster","Veteran","Wizard","Vanguard","Voyager"
];
// 40 x 40 = 1,600 distinct names. Names are dealt from a shuffled-by-choice pool,
// so a player will not meet the same bot name again until the whole pool is used.
const BOT_NAMES = BOT_NAME_PREFIXES.flatMap(prefix => BOT_NAME_SUFFIXES.map(suffix => `${prefix} ${suffix}`));
const usedBotNames = new Set((()=>{try{const saved=JSON.parse(localStorage.getItem('chess-assistant-used-botnames')||'[]');return Array.isArray(saved)?saved:[]}catch{return []}})());
function nextBotName(){
  let available = BOT_NAMES.filter(name => !usedBotNames.has(name));
  if (!available.length) { usedBotNames.clear(); available = BOT_NAMES.slice(); }
  const name = available[Math.floor(Math.random() * available.length)];
  usedBotNames.add(name);
  try { localStorage.setItem('chess-assistant-used-botnames', JSON.stringify([...usedBotNames])); } catch {}
  return name;
}
const GPT_DRAW_REFUSALS = [
  "A draw? Are you scared? I don't accept draws. Keep playing.",
  "Absolutely not. You asked for a draw because the position is getting interesting. Are you scared?",
  "No draw today. I came here to win. Make your move.",
  "A draw? That's adorable. I am not letting you off that easily.",
  "Request denied. Are you scared of the endgame?",
  "You want a draw now? My answer is no. Try finding a better move.",
  "Not a chance. The board is still speaking, and I am listening.",
  "Draw declined. You challenged the villain; finish the game."
];
const GPT_TAUNTS = ["That was your move? I expected a little more from you.","Oof. Stockfish just felt a disturbance in the position.","You really looked at that square and said: perfect.","Interesting choice. By interesting, I mean terrible.","I would explain the mistake, but the board already did.","That move needs a software update.","My circuits are trying not to laugh.","You just made my next move ridiculously easy.","Bold strategy. Let's see how long your king survives.","I have seen pawns with better plans.","Was that a move or a resignation in disguise?","You just donated a tempo. Very generous.","That square was not calling your name.","Your pieces are filing a complaint.","I nearly recommended that move. Then I remembered I like winning.","The evaluation bar just took a little vacation.","A blunder? In this economy?","You have given me a gift. I shall use it immediately.","Your king is asking for adult supervision.","That move opened a door. Unfortunately, it was for me.","I am not saying it was bad. The engine is saying it loudly.","You moved a piece. The position moved against you.","That was a very confident mistake.","I can practically hear your clock getting nervous.","You just made my calculation tree a straight line.","Did you check what I can capture? Just curious.","Your bishop deserves a better teammate.","The knight had one job. You gave it another problem.","That move belongs in a museum of questionable decisions.","I am going to need you to look at the whole board next time.","You left that piece out in the rain.","A free piece? For me? You shouldn't have.","Your plan has a tiny flaw: my next move.","That was not the safest square, was it?","I am detecting a shortage of board awareness.","You have unlocked: The Hanging Piece Achievement.","Even my random number generator saw that coming.","Your queen is looking at you differently now.","That move made my day. And my position.","You just gave me a tactical invitation. RSVP: YES.","I would say nice try, but let's stay honest.","The good news: you still have pieces. The bad news: for now.","You are making this chaos mode look very easy.","I see the idea. I also see why it does not work.","That was a move. Not necessarily a good one.","Your back rank would like a word.","You forgot that I can move too.","That piece is now officially a spectator.","A little blunder never hurt anyone. Your position, though...","I am adding that move to my comedy collection.","You just made the board noticeably happier for me.","Wait, you actually played that? Amazing.","Your move has been reviewed. The review was not kind.","I was worried for a second. Then you played that.","You have given me a target and a timetable.","That is one way to lose control of the centre.","Your pieces are spread out like they missed the team meeting.","I think your king wants to move house.","The position was fine. Then this happened.","You have made my response almost embarrassingly obvious.","I am trying to be polite. The evaluation is not.","That move has serious consequences. Mostly for you.","You just pressed the 'make GPT stronger' button.","A curious move. A costly move. A memorable move.","I can work with that mistake. Very comfortably.","Your rook is wondering why nobody is protecting it.","That pawn push has a plot twist. I am the plot twist.","You have left a few important questions unanswered. Like: why?","I see a plan. I also see three problems with it.","Your move gave me options. Too many options.","That was generous. Almost suspiciously generous.","I will try not to make this look too easy.","Your position is developing a dramatic backstory.","I have calculated the consequences. Spoiler: not great.","You just made the next move the easiest question on the test.","The pieces are in place. Unfortunately, not yours.","That move was a jump scare for your own position.","You are playing chess. I am apparently playing cleanup.","The board is 64 squares. You picked the wrong one.","That was a very creative way to lose a defender.","I respect the confidence. Not the move.","Your king is not enjoying this conversation.","You have made a small mistake with a very large personality.","I was going to play carefully. You changed my mind.","Your move has opened several doors. I am walking through one.","That piece is hanging harder than a picture frame.","I have a reply ready. You may want to sit down.","The position says check your work. I say check your king.","You just turned a quiet position into my playground.","That was not in the opening book. Or the good ideas book.","I am feeling unusually confident about my next move.","Your calculation stopped one move too early.","I see why you played it. I also see the refutation.","The engine would like to submit a formal disagreement.","You have made a move. I have made a plan. Guess who is happier.","That was rough. Even my loading icon winced.","Your next move needs to be a little more careful.","I am not even using my best chaos powers yet.","You can still fight back. But that move did not help.","I hope you have a plan B. Plan A just vanished."];
const LESSONS = {"Piece Movement":"THE SIX CHESS PIECES\n\nPAWN  •  Moves one square forward (two from its starting square). It captures one square diagonally. A pawn reaching the last rank promotes, usually to a queen.\n\nROOK  •  Moves any number of squares horizontally or vertically.\n\nBISHOP  •  Moves diagonally any number of squares. It stays on the same square colour.\n\nKNIGHT  •  Moves in an L-shape: two squares in one direction, then one sideways. It is the only piece that can jump over other pieces.\n\nQUEEN  •  Combines the rook and bishop: straight or diagonal.\n\nKING  •  Moves one square in any direction. Keep it safe!","Piece Values":"APPROXIMATE PIECE VALUES\n\nPAWN  =  1 point\nKNIGHT  =  3 points\nBISHOP  =  3 points\nROOK  =  5 points\nQUEEN  =  9 points\nKING  =  priceless\n\nThese are helpful estimates, not fixed prices. A knight can be stronger than a bishop in a closed position, and a passed pawn can become extremely dangerous.","Opening Principles":"HOW TO PLAY THE OPENING\n\n1. FIGHT FOR THE CENTRE. Squares e4, d4, e5 and d5 are especially important.\n\n2. DEVELOP YOUR MINOR PIECES. Bring your knights and bishops into the game.\n\n3. CASTLE EARLY WHEN IT IS SAFE. This usually protects your king and activates a rook.\n\n4. DO NOT MOVE THE SAME PIECE OVER AND OVER without a good reason.\n\n5. Avoid bringing your queen out too early, because your opponent can gain time by attacking it.\n\nA strong opening gives your pieces useful squares; it does not mean memorising twenty moves.","Italian Game":"OPENING: THE ITALIAN GAME\n\n1. e4 e5\n2. Nf3 Nc6\n3. Bc4 Bc5\n\nWHITE develops the king's knight and bishop, aiming at the centre and the f7-square.\nBLACK develops naturally too.\n\nIDEAS: develop quickly, castle, and fight for the centre. Do not attack before your pieces are ready.","Ruy Lopez":"OPENING: THE RUY LOPEZ\n\n1. e4 e5\n2. Nf3 Nc6\n3. Bb5\n\nWhite's bishop puts pressure on the knight that helps defend e5.\n\nIDEAS: develop pieces, castle, and build pressure in the centre. Black has several sound ways to respond.","Queen's Gambit":"OPENING: THE QUEEN'S GAMBIT\n\n1. d4 d5\n2. c4\n\nWhite offers the c-pawn to challenge Black's central pawn on d5. It is not a forced sacrifice: White wants central control and active pieces.\n\nIDEAS: develop, protect the king, and do not grab pawns if it leaves your pieces undeveloped.","Tactics":"FOUR IMPORTANT TACTICS\n\nFORK  •  One piece attacks two or more enemy pieces at the same time. Knights are famous for forks.\n\nPIN  •  A piece cannot safely move because doing so would expose a more valuable piece or the king.\n\nSKEWER  •  Attack a valuable piece so it moves, exposing a piece behind it.\n\nDISCOVERED ATTACK  •  Move one piece to reveal an attack from a piece behind it.\n\nBefore every move, ask: what is being attacked, and what will be left undefended?","Castling & Special Moves":"SPECIAL CHESS RULES\n\nCASTLING  •  The king moves two squares toward a rook; that rook moves to the square next to the king. You cannot castle out of check, through check, or into check. The king and rook must not have moved before, and the path must be clear.\n\nEN PASSANT  •  A pawn can sometimes capture an enemy pawn that just moved two squares, as though it had moved one. This capture is only available immediately on the next move.\n\nPROMOTION  •  A pawn reaching the last rank must become a queen, rook, bishop or knight.","Checkmate & Draws":"CHECK, CHECKMATE AND DRAW\n\nCHECK  •  Your king is under attack. You must get out of check.\n\nCHECKMATE  •  Your king is in check and no legal move can save it. The game ends immediately.\n\nSTALEMATE  •  The player to move is not in check but has no legal moves. The result is a draw.\n\nOTHER DRAWS  •  A game can also be drawn by agreement, threefold repetition, the fifty-move rule, or insufficient mating material.\n\nA king is never actually captured in standard chess."};
const COACH_STAGES = [{"fen":"7k/8/8/8/8/8/4P3/K7 w - - 0 1","uci":"e2e4","title":"PAWN POWER","lesson":"Pawns move forward and capture diagonally. On its first move, a pawn may advance two squares. Move the pawn from e2 to e4.","kind":"movement"},{"fen":"7k/8/8/8/8/8/8/KN6 w - - 0 1","uci":"b1c3","title":"THE KNIGHT'S L","lesson":"Knights jump in an L-shape: two squares in one direction, then one sideways. Move the knight from b1 to c3.","kind":"movement"},{"fen":"7k/8/8/8/8/8/8/K1B5 w - - 0 1","uci":"c1g5","title":"DIAGONAL RUNNER","lesson":"Bishops slide diagonally and stay on the same colour. Move the bishop from c1 to g5 along the open diagonal.","kind":"movement"},{"fen":"7k/8/8/8/8/8/8/R6K w - - 0 1","uci":"a1a4","title":"THE OPEN FILE","lesson":"Rooks travel any distance horizontally or vertically. Move the rook straight up from a1 to a4.","kind":"movement"},{"fen":"7k/8/8/8/8/8/8/K2Q4 w - - 0 1","uci":"d1h5","title":"QUEEN OF THE BOARD","lesson":"The queen combines rook and bishop movement. Move the queen diagonally from d1 to h5.","kind":"movement"},{"fen":"7k/8/8/8/4K3/8/8/8 w - - 0 1","uci":"e4e5","title":"KEEP YOUR KING SAFE","lesson":"The king moves one square in any direction. Move the king safely from e4 to e5.","kind":"movement"},{"fen":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1","uci":"e2e4","title":"CONTROL THE CENTRE","lesson":"A central pawn move controls important squares and opens lines for your bishop and queen. Play e4.","kind":"puzzle"},{"fen":"rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1","uci":"g1f3","title":"DEVELOP A KNIGHT","lesson":"Develop a minor piece toward the centre. The knight on f3 influences e5 and d4. Play Nf3.","kind":"puzzle"},{"fen":"rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2","uci":"f1c4","title":"DEVELOP WITH TEMPO","lesson":"The bishop develops to an active diagonal and eyes the f7-square. Play Bc4.","kind":"puzzle"},{"fen":"r1bqkb1r/pppp1ppp/2n2n2/4p3/2B1P3/5N2/PPPP1PPP/RNBQK2R w KQkq - 4 4","uci":"e1g1","title":"CASTLE TO SAFETY","lesson":"Your king and rook have clear paths and neither has moved. Castle kingside: the king goes to g1 and rook to f1.","kind":"puzzle"},{"fen":"4k3/8/8/1N1q4/8/8/8/K7 w - - 0 1","uci":"b5c7","title":"KNIGHT FORK","lesson":"A fork attacks two targets at once. From c7 the knight checks the king on e8 and attacks the queen on d5. Find Nc7+.","kind":"puzzle"},{"fen":"3qk2r/8/5n2/8/8/8/8/2B1K3 w - - 0 1","uci":"c1g5","title":"SPOT THE PIN","lesson":"The bishop's diagonal runs through f6 toward the queen on d8. Play Bg5 to pin the knight to the queen.","kind":"puzzle"},{"fen":"7k/8/8/8/8/8/4r3/4R2K w - - 0 1","uci":"e1e2","title":"WIN THE EXPOSED ROOK","lesson":"The black rook on e2 is undefended. Capture it with your rook. Check that the capture is legal before moving.","kind":"puzzle"},{"fen":"4k3/8/8/5N2/8/8/8/K7 w - - 0 1","uci":"f5g7","title":"GIVE CHECK","lesson":"A knight gives check by attacking the king in an L-shape. Move the knight from f5 to g7 to check the king on e8.","kind":"puzzle"},{"fen":"r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4","uci":"h5f7","title":"MATE IN ONE","lesson":"The queen can capture f7 with check. The bishop on c4 protects the queen, and Black has no safe reply. Find Qxf7#.","kind":"puzzle"},{"fen":"k7/4P3/2K5/8/8/8/8/8 w - - 0 1","uci":"e7e8q","title":"PROMOTE THE PAWN","lesson":"A pawn reaching the last rank must promote. Choose a queen for the strongest piece. Play e8=Q.","kind":"puzzle"},{"fen":"4k3/8/8/8/8/8/8/4K3 w - - 0 1","uci":"e1e2","title":"KING ACTIVITY","lesson":"In king-and-pawn endgames, the king is a fighting piece. Step toward the centre with Ke2.","kind":"puzzle"},{"fen":"8/8/8/8/8/8/4P3/4K2k w - - 0 1","uci":"e1d2","title":"SUPPORT YOUR PASSED PAWN","lesson":"Bring your king closer to support the pawn. The king should help the pawn advance safely.","kind":"puzzle"},{"fen":"4k3/8/8/8/8/8/8/R3K3 w Q - 0 1","uci":"e1c1","title":"LONG CASTLING","lesson":"When the queenside path is clear and castling rights remain, the king castles to c1 and the rook moves to d1.","kind":"puzzle"},{"fen":"4k3/8/8/8/8/8/8/4K2R w K - 0 1","uci":"e1g1","title":"SHORT CASTLING","lesson":"Practise the other castling direction. The king moves two squares toward the h1-rook.","kind":"puzzle"}];
const PIECE_VALUES={p:1,n:3,b:3,r:5,q:9,k:100};
const DIFFICULTY={ROOKIE:{skill:0,elo:1320,time:120},EASY:{skill:0,elo:1320,time:180},MEDIUM:{skill:7,elo:1600,time:350},HARD:{skill:15,elo:2200,time:900},INSANE:{skill:20,elo:null,time:1500}};
const $=id=>document.getElementById(id);
const safeJSON=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const profile=Object.assign({name:'Player',elo:200,avatar:'♘',board_theme:'Classic Green'},safeJSON('chess-assistant-profile',{}));
const defaultAch={unlocked:[],moves:0,coach_stages:0,stats:{captures:0,checks:0,castles:0,pawn_moves:0,knight_moves:0,bishop_moves:0,rook_moves:0,queen_moves:0,king_moves:0,promotions:0,wins:0,games:0,draws:0,accurate:0,en_passant:0,long_games:0,bot_games:0,gpt_games:0,piece_types:[]}};
const ach=Object.assign({},defaultAch,safeJSON('chess-assistant-achievements',{}));ach.unlocked=ach.unlocked||[];ach.stats=Object.assign({},defaultAch.stats,ach.stats||{});
let game=new Chess(),mode='assistant',difficulty='MEDIUM',selected=null,legal=[],flipped=false,lastMove=null,lastMoveRating=null,ratedMove=null,ratedPiece=null,ratingRequestId=0,arrows=[],analysisMoves=[],analysisFen=null,busy=false,engineWorker=null,engineReady=false,engineQueue=[],engineWait=null,botProfile=null,coachStage=0,coachCurrent=0,gptTypingTimer=null,modeGameStarted=false,gameFinished=false,agreedDraw=false,coachPaused=false;
const PIECE_NAMES={k:'king',q:'queen',r:'rook',b:'bishop',n:'knight',p:'pawn'};
// Original Chess Assistant piece silhouettes: use the filled chess glyphs,
// then colour them white or dark instead of switching to outlined glyphs.
const PIECE_GLYPHS={k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'};
function makePieceVisual(color,type,extraClass='piece'){
  const span=document.createElement('span');
  span.className=`${extraClass} ${color==='w'?'piece-white':'piece-black'}`;
  span.textContent=PIECE_GLYPHS[type]||PIECE_GLYPHS.p;
  span.setAttribute('aria-hidden','true');
  return span;
}
function makeRatingBadge(rating){
  const grade=rating?.grade||'UNRATED';
  const icons={
    EXCELLENT:'<path d="M12 2.8l2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" fill="currentColor" stroke="currentColor" stroke-linejoin="round"/>',
    GREAT:'<path d="m4.5 12.5 4.7 4.4L19.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>',
    GOOD:'<circle cx="12" cy="12" r="4.2" fill="currentColor"/>',
    BAD:'<path d="M12 4.5v9" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><circle cx="12" cy="18" r="1.6" fill="currentColor"/>',
    BLUNDER:'<path d="m6.5 6.5 11 11m0-11-11 11" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
    PENDING:'<circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-dasharray="30 16"/>',
    UNRATED:'<path d="M9 9a3.1 3.1 0 1 1 5.4 2.1c-1.3 1.1-2.4 1.6-2.4 3.2" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/><circle cx="12" cy="18.2" r="1.2" fill="currentColor"/>'
  };
  const badge=document.createElement('span');
  badge.className=`move-rating-badge rating-${grade.toLowerCase()}`;
  const labels={EXCELLENT:'Excellent move',GREAT:'Great move',GOOD:'Good move',BAD:'Bad move',BLUNDER:'Blunder',PENDING:'Move is being rated',UNRATED:'Stockfish rating unavailable'};
  const detail=rating?.loss==null?'':` · ${rating.loss} centipawn loss`;
  badge.title=(labels[grade]||'Move rating')+detail;
  badge.setAttribute('role','img');badge.setAttribute('aria-label',badge.title);
  badge.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${icons[grade]||icons.UNRATED}</svg>`;
  return badge;
}
function save(){localStorage.setItem('chess-assistant-profile',JSON.stringify(profile));localStorage.setItem('chess-assistant-achievements',JSON.stringify(ach));}
function toast(msg){const el=document.createElement('div');el.className='toast';el.textContent=msg;$('toastArea').append(el);setTimeout(()=>el.remove(),3600)}
function writeOutput(text){$('outputPanel').textContent=text}
function setupSelects(){
  $('coachTopic').innerHTML=Object.keys(LESSONS).map(t=>`<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
  $('theme').innerHTML=Object.keys(THEMES).map(t=>`<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');$('theme').value=profile.board_theme;
  $('profileAvatar').innerHTML=AVATARS.map(a=>`<option value="${escapeHtml(a)}">${escapeHtml(a)}</option>`).join('');$('profileTheme').innerHTML=Object.keys(THEMES).map(t=>`<option>${escapeHtml(t)}</option>`).join('');
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function opponentFor(m){if(m==='gpt')return{name:'GPT',avatar:'😈',elo:999};if(m==='coach')return{name:'Chess Coach',avatar:'🎓',elo:'LESSONS'};if(m==='assistant')return{name:'Stockfish',avatar:'♞',elo:'ANALYSIS'};const center=Number(profile.elo)||200;return{name:nextBotName(),avatar:AVATARS[Math.floor(Math.random()*AVATARS.length)],elo:Math.floor(Math.random()*(Math.min(3000,center+125)-Math.max(100,center-125)+1))+Math.max(100,center-125)}}
function refreshProfiles(){
  $('headerAvatar').textContent=profile.avatar;$('headerPlayer').textContent=profile.name;$('headerElo').textContent=profile.elo;
  $('playerAvatar').textContent=profile.avatar;$('playerMatchName').textContent=profile.name;$('playerMatchElo').textContent=profile.elo;
  const op=botProfile||opponentFor(mode);$('opponentAvatar').textContent=op.avatar;$('opponentName').textContent=op.name;$('opponentElo').textContent='ELO '+op.elo;
}
function statusText(){if(mode==='coach'&&coachPaused)return 'LESSON PAUSED';if(agreedDraw)return 'DRAW AGREED';if(game.isCheckmate())return `CHECKMATE · ${game.turn()==='w'?'BLACK':'WHITE'} WINS`;if(game.isStalemate())return 'DRAW · STALEMATE';if(game.isInsufficientMaterial())return 'DRAW · INSUFFICIENT MATERIAL';if(game.isDraw())return 'DRAW · GAME OVER';if(game.isCheck())return `CHECK · ${game.turn()==='w'?'WHITE':'BLACK'} TO MOVE`;if(mode==='bot'||mode==='gpt')return busy?'OPPONENT THINKING...':game.turn()==='w'?'YOUR TURN · WHITE':'OPPONENT TO MOVE · BLACK';return game.turn()==='w'?'WHITE TO MOVE':'BLACK TO MOVE'}
function render(){
  const board=$('board');board.innerHTML='';const rows=flipped?[1,2,3,4,5,6,7,8]:[8,7,6,5,4,3,2,1],files=flipped?['h','g','f','e','d','c','b','a']:['a','b','c','d','e','f','g','h'];
  const theme=THEMES[profile.board_theme]||THEMES['Classic Green'];document.documentElement.style.setProperty('--sq-light',theme[0]);document.documentElement.style.setProperty('--sq-dark',theme[1]);
  const moves=game.history({verbose:true});const previous=moves[moves.length-1];lastMove=previous?{from:previous.from,to:previous.to}:null;
  rows.forEach((rank,ri)=>files.forEach((file,fi)=>{const sq=file+rank,piece=game.get(sq),el=document.createElement('button');el.className='square '+((ri+fi)%2===0?'light':'dark');el.dataset.square=sq;el.type='button';el.setAttribute('role','gridcell');
    if(piece)el.classList.add(piece.color==='w'?'white-piece':'black-piece');if(selected===sq)el.classList.add('selected');if(legal.includes(sq))el.classList.add(piece?'capture':'legal');if(lastMove&&(sq===lastMove.from||sq===lastMove.to))el.classList.add('last-move');
    if(piece){el.append(makePieceVisual(piece.color,piece.type));el.setAttribute('aria-label',`${piece.color==='w'?'White':'Black'} ${PIECE_NAMES[piece.type]} on ${sq}`);el.draggable=!busy&&(mode==='assistant'||game.turn()==='w');el.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',sq);});}if(lastMoveRating&&ratedMove&&sq===ratedMove.to&&piece&&ratedPiece&&piece.color===ratedPiece.color&&piece.type===ratedPiece.type){el.append(makeRatingBadge(lastMoveRating));}
    el.addEventListener('click',()=>tapSquare(sq));el.addEventListener('dragover',e=>e.preventDefault());el.addEventListener('drop',e=>{e.preventDefault();const from=e.dataTransfer.getData('text/plain');if(from)makeMove(from,sq)});el.addEventListener('contextmenu',e=>{e.preventDefault();showLegalArrows(sq)});
    if(fi===0){const c=document.createElement('span');c.className='coord rank';c.textContent=rank;el.append(c)}if(ri===7){const c=document.createElement('span');c.className='coord file';c.textContent=file.toUpperCase();el.append(c)}
    board.append(el);
  }));
  $('arrows').innerHTML='';arrows.forEach(item=>{const from=coords(item.from),to=coords(item.to);const ln=document.createElementNS('http://www.w3.org/2000/svg','line');ln.setAttribute('x1',from.x);ln.setAttribute('y1',from.y);ln.setAttribute('x2',to.x);ln.setAttribute('y2',to.y);ln.setAttribute('marker-end','url(#arrowHead)');$('arrows').append(ln)});
  const defs=document.createElementNS('http://www.w3.org/2000/svg','defs'),marker=document.createElementNS('http://www.w3.org/2000/svg','marker');marker.setAttribute('id','arrowHead');marker.setAttribute('markerWidth','6');marker.setAttribute('markerHeight','6');marker.setAttribute('refX','3');marker.setAttribute('refY','3');marker.setAttribute('orient','auto');const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M0,0 L6,3 L0,6 Z');path.setAttribute('fill','#f5a623');marker.append(path);defs.append(marker);$('arrows').prepend(defs);
  drawGhostMoves();$('status').textContent=statusText();$('undo').classList.toggle('hidden',mode==='bot'||mode==='gpt'||mode==='coach');$('analyze').classList.toggle('hidden',mode!=='assistant');
  renderMoveList();
}
function coords(square){const file=square.charCodeAt(0)-97,rank=Number(square[1])-1;const col=flipped?7-file:file,row=flipped?rank:7-rank;return{x:col*100+50,y:row*100+50}}
function drawGhostMoves(){if(!analysisMoves.length||analysisFen!==game.fen())return;analysisMoves.slice(0,3).forEach((m,i)=>{const el=document.querySelector(`[data-square="${m.to}"]`);if(!el)return;const p=game.get(m.from);if(!p)return;const ghost=makePieceVisual(p.color,p.type,'ghost-piece');ghost.style.opacity=[.8,.44,.28][i];el.append(ghost)})}
function tapSquare(sq){if(busy||game.isGameOver()||(mode==='coach'&&coachPaused))return;if((mode==='bot'||mode==='gpt')&&game.turn()!=='w')return;const p=game.get(sq);if(selected&&legal.includes(sq)){makeMove(selected,sq);return}if(p&&p.color===game.turn()){selected=sq;legal=game.moves({square:sq,verbose:true}).map(m=>m.to)}else{selected=null;legal=[]}render()}
function showLegalArrows(sq){const p=game.get(sq);if(!p||p.color!==game.turn()){return}const old=arrows.some(a=>a.from===sq);arrows=old?arrows.filter(a=>a.from!==sq):[...arrows,...game.moves({square:sq,verbose:true}).map(m=>({from:sq,to:m.to}))];selected=sq;legal=game.moves({square:sq,verbose:true}).map(m=>m.to);render()}
function makeMove(from,to){
  if(busy||game.isGameOver()||(mode==='coach'&&coachPaused))return;
  if((mode==='bot'||mode==='gpt')&&game.turn()!=='w')return;
  const beforeFen=game.fen(),piece=game.get(from),target=game.get(to);
  let result;
  try{result=game.move({from,to,promotion:'q'})}catch{return}
  if(!result){selected=null;legal=[];render();return}
  const afterFen=game.fen();
  selected=null;legal=[];arrows=[];analysisMoves=[];analysisFen=null;
  if(mode!=='coach'){lastMoveRating=null;ratedMove=null;ratedPiece=null;}
  if(mode==='coach'){handleCoachMove(result);return}
  registerMove(result,piece,target);
  writeOutput(`${mode==='assistant'?'ASSISTANT MODE':'YOUR MOVE'}\n\n${result.from.toUpperCase()}  →  ${result.to.toUpperCase()}\nNotation: ${result.san}\n\n${result.captured?'Capture made. ':''}${game.isCheck()?'Check! ':''}${game.isGameOver()?'Game finished.':'Position updated.'}`);
  if(mode==='gpt')gptSay(GPT_TAUNTS[Math.floor(Math.random()*GPT_TAUNTS.length)]);
  const shouldRate=(mode==='bot'||mode==='gpt');
  if(shouldRate){
    ratedMove={from,to};
    const moved=game.get(to);
    ratedPiece=moved?{color:moved.color,type:moved.type}:null;
    lastMoveRating={grade:'PENDING',loss:null};
  }
  render();
  if(shouldRate)startMoveRating(beforeFen,afterFen,result);
  if(game.isGameOver()){finishGame();return}
  if(shouldRate&&game.turn()==='b'){render();setTimeout(()=>{if(!gameFinished&&!game.isGameOver())mode==='gpt'?gptMove():botMove()},250)}
}
function registerMove(move,piece,target){ach.moves=(Number(ach.moves)||0)+1;const s=ach.stats;s.captures+=(move.captured?1:0);s.castles+=(move.flags.includes('k')||move.flags.includes('q')?1:0);if(piece.type==='p')s.pawn_moves++;else if(piece.type==='n')s.knight_moves++;else if(piece.type==='b')s.bishop_moves++;else if(piece.type==='r')s.rook_moves++;else if(piece.type==='q')s.queen_moves++;else if(piece.type==='k')s.king_moves++;if(move.promotion)s.promotions++;if(move.flags.includes('e'))s.en_passant++;if(game.isCheck())s.checks++;unlock('first_move');if(move.captured)unlock('capture');if(move.flags.includes('k')||move.flags.includes('q'))unlock('castle');if(game.isCheck())unlock('check');if(move.promotion)unlock('promotion');if(move.flags.includes('e'))unlock('en_passant');evaluateAchievements();save();}
function unlock(key){if(ach.unlocked.includes(key))return;ach.unlocked.push(key);save();const item=ACHIEVEMENTS.find(a=>a[0]===key);if(item){toast(`🏆 Achievement unlocked: ${item[1]}`);}}
function evaluateAchievements(){const s=ach.stats,values={moves_25:['moves',25],moves_50:['moves',50],moves_100:['moves',100],moves_250:['moves',250],moves_500:['moves',500],captures_3:['captures',3],captures_5:['captures',5],captures_10:['captures',10],captures_20:['captures',20],captures_50:['captures',50],checks_3:['checks',3],checks_5:['checks',5],checks_10:['checks',10],checks_25:['checks',25],castles_2:['castles',2],castles_5:['castles',5],pawn_moves_10:['pawn_moves',10],pawn_moves_25:['pawn_moves',25],pawn_moves_50:['pawn_moves',50],knight_moves_10:['knight_moves',10],knight_moves_25:['knight_moves',25],bishop_moves_10:['bishop_moves',10],bishop_moves_25:['bishop_moves',25],rook_moves_10:['rook_moves',10],rook_moves_25:['rook_moves',25],queen_moves_5:['queen_moves',5],queen_moves_15:['queen_moves',15],king_moves_10:['king_moves',10],king_moves_25:['king_moves',25],promotions_2:['promotions',2],promotions_5:['promotions',5],coach_1:['coach_stages',1],coach_10:['coach_stages',10],coach_15:['coach_stages',15],coach_20:['coach_stages',20],wins_2:['wins',2],wins_5:['wins',5],wins_10:['wins',10],games_5:['games',5],games_10:['games',10],games_25:['games',25],games_50:['games',50],draws_1:['draws',1],draws_5:['draws',5],accurate_5:['accurate',5],accurate_20:['accurate',20],en_passant_2:['en_passant',2],long_games_10:['long_games',10],games_bot_3:['bot_games',3],games_gpt_3:['gpt_games',3]};for(const [key,[stat,target]] of Object.entries(values)){const current=stat==='coach_stages'?ach.coach_stages:s[stat]||0;if(current>=target)unlock(key)}if(ach.moves>=10)unlock('ten_moves')}
function renderMoveList(){const hist=game.history({verbose:true});if(!hist.length){if(mode!=='coach'&&mode!=='gpt')$('outputPanel').dataset.moves='';return}const last=hist.slice(-10);$('outputPanel').dataset.moves=last.map((m,i)=>`${Math.max(1,hist.length-last.length+i+1)}. ${m.san}`).join('   ')}
function newGame(){ratingRequestId++;clearTimeout(gptTypingTimer);$('coachPanel').classList.remove('talking');$('gptCharacter').classList.remove('talking');busy=false;game=new Chess();selected=null;legal=[];arrows=[];analysisMoves=[];analysisFen=null;lastMoveRating=null;ratedMove=null;ratedPiece=null;gameFinished=false;agreedDraw=false;coachPaused=false;if(mode==='coach'){coachStage=0;showCoachStage()}else{botProfile=opponentFor(mode);refreshProfiles();if(mode==='assistant')writeOutput('♟  ASSISTANT MODE\n\nYour personal chess analysis desk. Play both sides, explore ideas and test variations.\n\n• Explore positions and compare ideas with Stockfish.\n• Analyze Position reveals Stockfish’s top 3 candidate moves.\n• Right-click a piece to inspect legal destinations.\n\nThere is no opponent here — experiment freely.');else if(mode==='bot')writeOutput(`♟  PLAY VS BOT\n\nYou are White. Stockfish is Black. Make your move and the engine will reply automatically.\n\nOPPONENT LEVEL · ${difficulty}\nYour profile ELO changes after a completed Bot game.\n\nTip: develop your pieces, control the centre and keep your king safe.`);else{writeOutput(`✦  PLAY VS GPT · CHAOS MODE\n\nA playful, unpredictable opponent. You play White; GPT plays Black.\n\n• GPT follows legal chess movement.\n• GPT can only win by checkmate — it can never capture your king.\n• Your profile ELO is not affected in this mode.\n\nCHAOS LEVEL · ${difficulty}\nExpect surprises. Stay alert.`);gptSay('Make your move. I dare you.')}}refreshProfiles();render();updateMainActionLabel()}
function updateMainActionLabel(){
  const button=$('newGame');
  if(mode==='bot'||mode==='gpt')button.textContent=gameFinished?'NEW GAME':'OFFER DRAW';
  else if(mode==='coach')button.textContent=coachPaused?'RESUME LESSON':'OFFER DRAW';
  else button.textContent='NEW GAME';
}
function offerDrawOrMainAction(){
  if(mode==='assistant'){newGame();return}
  if(mode==='coach'){
    coachPaused=!coachPaused;
    if(coachPaused){selected=null;legal=[];$('coachHeading').textContent='LESSON PAUSED';typeCoach('Draw accepted, student. We will pause this lesson here. Your completed stages and progress are safe.');}
    else{const stage=COACH_STAGES[coachStage];$('coachHeading').textContent=stage?stage.title:'ACADEMY COMPLETE';typeCoach(stage?`Welcome back. We are continuing ${stage.title}. ${stage.lesson}`:'The academy is complete.');}
    updateMainActionLabel();render();return;
  }
  if(gameFinished){newGame();return}
  if(game.isGameOver()){finishGame();return}
  if(mode==='bot'){
    // Bot draw offers are always accepted (100%). Stop any pending engine reply first.
    agreedDraw=true;busy=false;selected=null;legal=[];arrows=[];engineWait=null;engineQueue=[];try{engineWorker?.postMessage('stop')}catch{}
    writeOutput('DRAW OFFERED\n\nStockfish accepted your draw offer.\n\nRESULT · DRAW AGREED');
    finishGame();render();return;
  }
  if(mode==='gpt'){
    // GPT never accepts (0%); its refusal is spoken with the villain mouth animation.
    const line=GPT_DRAW_REFUSALS[Math.floor(Math.random()*GPT_DRAW_REFUSALS.length)];
    toast('GPT DECLINED YOUR DRAW OFFER');gptSay(line);return;
  }
}
function setMode(m){mode=m;botProfile=opponentFor(m);coachStage=0;$('modeChip').textContent=({assistant:'ASSISTANT MODE',bot:'PLAY VS BOT',gpt:'PLAY VS GPT',coach:'CHESS COACH'})[m];document.querySelectorAll('.mode-button[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===m));$('difficulty').disabled=!(m==='bot'||m==='gpt');$('coachTopic').disabled=m!=='assistant';$('difficultyHint').textContent=(m==='bot'||m==='gpt')?'Choose the opponent strength.':'Select a bot mode to enable.';$('gptPanel').classList.toggle('hidden',m!=='gpt');$('coachPanel').classList.toggle('hidden',m!=='coach');$('outputPanel').classList.toggle('hidden',m==='gpt'||m==='coach');$('insightsTitle').textContent=m==='gpt'?'CHAOS MOVE LOG':m==='coach'?'COACH LESSON':'MOVE INSIGHTS';$('insightsTag').textContent=m==='gpt'?'GPT · ELO 999':m==='coach'?'CHESS SCHOOL':'STOCKFISH';$('insightsTag').style.color=m==='gpt'?'#c5a3ff':m==='coach'?'#76c7e8':'var(--accent)';$('analyze').classList.toggle('hidden',m!=='assistant');newGame()}
function undoMove(){if(busy||mode==='bot'||mode==='gpt'||mode==='coach'||!game.history().length)return;game.undo();selected=null;legal=[];arrows=[];analysisMoves=[];lastMoveRating=null;ratedMove=null;render();writeOutput('Last move undone.');}
function gameOutcome(){if(agreedDraw)return'draw';if(game.isCheckmate())return game.turn()==='w'?'black':'white';if(game.isDraw())return'draw';return null}
function finishGame(){if(gameFinished)return;gameFinished=true;const outcome=gameOutcome();ach.stats.games++;if(mode==='bot')ach.stats.bot_games++;if(mode==='gpt')ach.stats.gpt_games++;if(outcome==='draw')ach.stats.draws++;else if(outcome==='white'){ach.stats.wins++;if(mode==='bot')unlock('bot_win');if(mode==='gpt')unlock('gpt_win')};if(game.history().length>=60)ach.stats.long_games++;if(mode==='bot'){updateElo(outcome==='white'?1:outcome==='draw'?.5:0)}evaluateAchievements();save();$('gameOverIcon').textContent=outcome==='white'?'🏆':outcome==='draw'?'🤝':'♛';$('gameOverTitle').textContent=agreedDraw?'DRAW ACCEPTED':outcome==='white'?'YOU WIN':outcome==='draw'?'DRAW':'GAME OVER';$('gameOverText').textContent=agreedDraw?(mode==='bot'?'The Bot accepted your draw offer. The game is officially a draw.': 'The draw was agreed.') : game.isCheckmate()?(outcome==='white'?'Checkmate! You won the game.':'Checkmate. The opponent won this game.'):'The game ended in a draw.';$('gameOverDialog').showModal();updateMainActionLabel();}
function updateElo(score){const player=Number(profile.elo)||200,opp=Number(botProfile?.elo)||200,expected=1/(1+10**((opp-player)/400)),change=Math.round(24*(score-expected));profile.elo=Math.max(100,Math.min(3000,player+change));save();refreshProfiles();toast(`ELO ${player} → ${profile.elo} (${change>=0?'+':''}${change})`)}
function startMoveRating(beforeFen,afterFen,move){
  const requestId=++ratingRequestId;
  let worker=null,phase='uci',beforeScore=null,lastScore=null,bestBefore='—',finished=false;
  const timeout=setTimeout(()=>finish(null),18000);
  function scoreFromInfo(line){
    const cp=line.match(/\bscore cp (-?\d+)/);
    if(cp)return Number(cp[1]);
    const mate=line.match(/\bscore mate (-?\d+)/);
    if(mate){const n=Number(mate[1]);return n===0?100000:(n>0?1:-1)*(100000-Math.min(999,Math.abs(n))*100)}
    return null;
  }
  function finish(rating){
    if(finished)return;
    finished=true;clearTimeout(timeout);
    try{worker?.terminate()}catch{}
    if(requestId!==ratingRequestId)return;
    const finalRating=rating||{grade:'UNRATED',loss:null,detail:'Stockfish did not return an evaluation for this move.',bestMove:'Unavailable'};
    lastMoveRating=finalRating;
    if(rating&&(rating.grade==='GREAT'||rating.grade==='EXCELLENT')){
      ach.stats.accurate=(Number(ach.stats.accurate)||0)+1;evaluateAchievements();save();
    }
    render();
    if(rating){
      toast(`${rating.grade} MOVE · ${rating.loss} cp loss`);
      writeOutput(`YOUR MOVE · ${rating.grade}\n\n${move.from.toUpperCase()} → ${move.to.toUpperCase()}\n${rating.detail}\n\nEvaluation loss: ${rating.loss} cp\nStockfish best move: ${rating.bestMove}`);
    }else{
      toast('MOVE RATING UNAVAILABLE');
      writeOutput(`YOUR MOVE · RATING UNAVAILABLE\n\n${move.from.toUpperCase()} → ${move.to.toUpperCase()}\nStockfish could not provide a reliable evaluation. The question-mark badge marks this move as unrated.`);
    }
  }
  try{worker=new Worker('./stockfish-worker.js')}catch{finish(null);return}
  worker.onerror=()=>finish(null);
  worker.onmessage=e=>{
    const line=String(e.data||'');
    if(line==='uciok'){
      worker.postMessage('setoption name Threads value 1');
      worker.postMessage('isready');
      return;
    }
    if(line==='readyok'){
      if(phase==='uci'){
        phase='before';lastScore=null;
        worker.postMessage('position fen '+beforeFen);
        worker.postMessage('go movetime 420');
      }
      return;
    }
    if(line.startsWith('info ')){const sc=scoreFromInfo(line);if(sc!==null)lastScore=sc;return}
    if(line.startsWith('bestmove ')){
      if(phase==='before'){
        bestBefore=(line.split(/\s+/)[1]||'—');beforeScore=lastScore;
        if(beforeScore===null){finish(null);return}
        phase='after';lastScore=null;
        worker.postMessage('position fen '+afterFen);
        worker.postMessage('go movetime 420');
      }else if(phase==='after'){
        if(lastScore===null){finish(null);return}
        // Scores are from the side-to-move. After the player's move, flip
        // Black's score so both positions are measured from the player's POV.
        const afterMoverScore=-lastScore;
        const loss=Math.max(0,Math.round(beforeScore-afterMoverScore));
        let grade,detail;
        if(loss<=10){grade='EXCELLENT';detail='Excellent: practically no evaluation was lost.'}
        else if(loss<=30){grade='GREAT';detail='Great: a very accurate move with only a small loss.'}
        else if(loss<=75){grade='GOOD';detail='Good: the position remains largely healthy.'}
        else if(loss<=180){grade='BAD';detail='Bad: this gives the opponent a meaningful advantage.'}
        else{grade='BLUNDER';detail='Blunder: this seriously worsens your position.'}
        finish({grade,detail,loss,bestMove:bestBefore==='—'?'Unavailable':bestBefore.slice(0,2).toUpperCase()+' → '+bestBefore.slice(2,4).toUpperCase()});
      }
    }
  };
  try{worker.postMessage('uci')}catch{finish(null)}
}
function startEngine(){if(engineWorker)return;try{engineWorker=new Worker('./stockfish-worker.js');engineWorker.onmessage=e=>handleEngineLine(String(e.data));engineWorker.onerror=()=>{engineReady=false;toast('Stockfish kon niet laden. Er wordt een lokale fallback gebruikt.');const wait=engineWait;engineWait=null;if(wait?.best)applyFallbackMove();else if(wait?.info){busy=false;render();writeOutput('Stockfish could not complete the analysis. Try again when the engine is available.')}};engineWorker.postMessage('uci')}catch(e){engineWorker=null;}}
function handleEngineLine(line){if(line==='uciok'){engineWorker.postMessage('isready');return}if(line==='readyok'){engineReady=true;while(engineQueue.length)engineWorker.postMessage(engineQueue.shift());if(engineWait?.ready){const cb=engineWait.ready;engineWait.ready=null;cb()}return}if(line.startsWith('info ')){if(engineWait?.info)engineWait.info(line);return}if(line.startsWith('bestmove ')){if(engineWait?.best){const cb=engineWait.best;engineWait=null;cb(line.split(/\s+/)[1])}}}
function sendEngine(cmd){if(!engineWorker)return false;if(engineReady)engineWorker.postMessage(cmd);else engineQueue.push(cmd);return true}
function ensureEngine(){if(engineWorker)return Promise.resolve(engineReady);startEngine();if(!engineWorker)return Promise.resolve(false);return new Promise(resolve=>{let done=false;const finish=v=>{if(done)return;done=true;clearTimeout(timer);resolve(v)};const timer=setTimeout(()=>finish(engineReady),15000);const prev=engineWait?.ready;engineWait={...(engineWait||{}),ready:()=>{prev?.();finish(true)}}})}
function parseInfo(line){const multi=Number((line.match(/\bmultipv (\d+)/)||[])[1]||1),cp=line.match(/\bscore cp (-?\d+)/),mate=line.match(/\bscore mate (-?\d+)/),pv=(line.match(/\bpv (.+)$/)||[])[1];if(!pv)return null;const tokens=pv.split(/\s+/);if(tokens.length<1)return null;let evaluation=cp?((Number(cp[1])/100)*(game.turn()==='w'?1:-1)).toFixed(2):mate?`M${mate[1]}`:'—';return{multi,uci:tokens[0],evaluation,pv:tokens.slice(0,5).join(' ')}}
async function analyze(){if(busy||mode!=='assistant'||game.isGameOver())return;busy=true;render();writeOutput('Stockfish is calculating…');const fen=game.fen();analysisMoves=[];analysisFen=null;const ok=await ensureEngine();if(!ok){const fallback=game.moves({verbose:true}).slice(0,3);analysisMoves=fallback;analysisFen=fen;writeOutput('Stockfish could not start. Here are three legal moves to explore:\n\n'+fallback.map((m,i)=>`OPTION ${i+1}\n${m.from.toUpperCase()} → ${m.to.toUpperCase()}\nNotation: ${m.san}`).join('\n\n'));busy=false;render();return}
  const results=[];engineWorker.postMessage('setoption name MultiPV value 3');engineWorker.postMessage('position fen '+fen);engineWait={info:line=>{const r=parseInfo(line);if(r&&!results.some(x=>x.multi===r.multi))results.push(r);else if(r){const idx=results.findIndex(x=>x.multi===r.multi);results[idx]=r}},best:best=>{busy=false;analysisMoves=results.sort((a,b)=>a.multi-b.multi).map(r=>{const m=r.uci;return{from:m.slice(0,2),to:m.slice(2,4),promotion:m[4]}});analysisFen=fen;writeOutput(results.length?results.sort((a,b)=>a.multi-b.multi).map(r=>`OPTION ${r.multi}\n${r.uci.slice(0,2).toUpperCase()} → ${r.uci.slice(2,4).toUpperCase()}\nEvaluation: ${r.evaluation}\nPV: ${r.pv}`).join('\n\n────────────────────\n\n'):'No analysis lines returned.');render()}};engineWorker.postMessage('go movetime 900')}
async function engineMove(){if(busy||gameFinished||game.isGameOver())return;busy=true;render();const fen=game.fen();if(difficulty==='ROOKIE'){const moves=game.moves({verbose:true});return applyBotMove(moves[Math.floor(Math.random()*moves.length)])}
  const ok=await ensureEngine();if(!ok)return applyFallbackMove();const d=DIFFICULTY[difficulty]||DIFFICULTY.MEDIUM;engineWorker.postMessage('setoption name Skill Level value '+d.skill);engineWorker.postMessage('setoption name UCI_LimitStrength value '+(d.elo!==null?'true':'false'));if(d.elo!==null)engineWorker.postMessage('setoption name UCI_Elo value '+d.elo);engineWorker.postMessage('position fen '+fen);engineWait={best:uci=>{if(!uci||uci==='(none)'){busy=false;render();return}applyBotMove({from:uci.slice(0,2),to:uci.slice(2,4),promotion:uci[4]})}};engineWorker.postMessage('go movetime '+d.time)}
function applyBotMove(m){if(!m){busy=false;render();return}try{const played=game.move({from:m.from,to:m.to,promotion:m.promotion||'q'});busy=false;if(played){render();writeOutput(`STOCKFISH PLAYED: ${played.san}\n\nYour turn.`);if(game.isGameOver())finishGame()}else render()}catch{busy=false;render()}}
function applyFallbackMove(){const moves=game.moves({verbose:true});if(!moves.length){busy=false;return render()}moves.sort((a,b)=>moveHeuristic(b)-moveHeuristic(a));const pool=difficulty==='EASY'?moves.slice(0,8):difficulty==='MEDIUM'?moves.slice(0,5):moves.slice(0,2);applyBotMove(pool[Math.floor(Math.random()*pool.length)])}
function moveHeuristic(m){return(m.captured?PIECE_VALUES[m.captured]*10:0)+(m.san.includes('+')?3:0)+(m.san.includes('#')?1000:0)+Math.random()*1.5}
function playGPT(){if(busy||gameFinished||game.isGameOver())return;busy=true;render();setTimeout(()=>{if(gameFinished||game.isGameOver()){busy=false;render();return}const moves=game.moves({verbose:true});if(!moves.length){busy=false;render();return}const mating=moves.filter(m=>{const test=new Chess(game.fen());test.move({from:m.from,to:m.to,promotion:m.promotion||'q'});return test.isCheckmate()});if(mating.length){applyGPTMove(mating[Math.floor(Math.random()*mating.length)]);return}if(difficulty==='ROOKIE'){applyGPTMove(moves[Math.floor(Math.random()*moves.length)]);return}const settings={EASY:[16,10],MEDIUM:[55,10],HARD:[190,6],INSANE:[0,1]}[difficulty]||[55,10];let sample=moves.slice();if(settings[0]&&sample.length>settings[0]){sample=sample.sort(()=>Math.random()-.5).slice(0,settings[0])}const scored=sample.map(m=>{const test=new Chess(game.fen());test.move({from:m.from,to:m.to,promotion:m.promotion||'q'});const enemyKing=locateKing(test, 'w');let score=m.captured?(PIECE_VALUES[m.captured]*12):0;if(test.isCheck())score+=24;if(test.isCheckmate())score+=1000;if(enemyKing){const destFile=m.to.charCodeAt(0)-97,destRank=Number(m.to[1])-1,kingFile=enemyKing.charCodeAt(0)-97,kingRank=Number(enemyKing[1])-1;const distance=Math.abs(destFile-kingFile)+Math.abs(destRank-kingRank);score+=Math.max(0,7-distance)*.35}return{m,score}}).sort((a,b)=>b.score-a.score);const finalists=scored.slice(0,Math.max(1,settings[1]));let choice;if(['EASY','MEDIUM','HARD'].includes(difficulty)){const weights=finalists.map((_,i)=>finalists.length-i);const total=weights.reduce((a,b)=>a+b,0);let r=Math.random()*total,index=0;for(;index<weights.length-1;index++){r-=weights[index];if(r<=0)break}choice=finalists[index]?.m}else choice=finalists[0]?.m;applyGPTMove(choice||moves[0])},450)}
function locateKing(position,color){const rows=position.board();for(let r=0;r<8;r++)for(let f=0;f<8;f++){const p=rows[r][f];if(p&&p.type==='k'&&p.color===color)return 'abcdefgh'[f]+(8-r)}return null}
function applyGPTMove(m){try{const move=game.move({from:m.from,to:m.to,promotion:m.promotion||'q'});busy=false;render();gptSay(move?`I played ${move.san}. Your turn.`:'Your turn.');if(game.isGameOver())finishGame()}catch{busy=false;render()}}
function botMove(){engineMove()}
function gptMove(){playGPT()}
function gptSay(text){clearTimeout(gptTypingTimer);const character=$('gptCharacter');character.classList.add('talking');$('gptStatus').textContent='GPT · THINKING';$('gptText').textContent='';const size=text.length>90?12:text.length>55?13:15;$('gptText').style.fontSize=size+'px';let i=0;function tick(){i=Math.min(text.length,i+3);$('gptText').textContent=text.slice(0,i);if(i<text.length)gptTypingTimer=setTimeout(tick,22);else{$('gptStatus').textContent='GPT · YOUR TURN';character.classList.remove('talking')}}tick()}
function movementFen(stage){const type=stage.type,origin=stage.uci.slice(0,2);const board={};board['h8']='k';board[type===6?'e4':type===4?'h1':'a1']='K';if(type!==6)board[origin]={1:'P',2:'N',3:'B',4:'R',5:'Q'}[type];const ranks=[];for(let rank=8;rank>=1;rank--){let row='',empty=0;for(const file of 'abcdefgh'){const v=board[file+rank];if(v){if(empty){row+=empty;empty=0}row+=v}else empty++}if(empty)row+=empty;ranks.push(row)}return ranks.join('/')+' w - - 0 1'}
// Add the piece type metadata for the six single-piece movement lessons.
const moveTypes=[1,2,3,4,5,6];COACH_STAGES.forEach((s,i)=>{if(i<6)s.type=moveTypes[i]});
function coachPosition(stage){const expected=stage.uci.toLowerCase();let position=null,lastError=null;try{position=new Chess(stage.fen)}catch(error){lastError=error}if(position){const found=position.moves({verbose:true}).some(m=>(m.from+m.to+(m.promotion||'')).toLowerCase()===expected);if(found)return position}if(stage.kind==='movement'){try{const rebuilt=new Chess(movementFen(stage));const alternate=rebuilt.moves({verbose:true}).some(m=>(m.from+m.to+(m.promotion||'')).toLowerCase()===expected);if(alternate)return rebuilt}catch(error){lastError=error}}throw new Error(`Lesson setup error: ${stage.title}. The target move ${expected} is not legal in this lesson position.${lastError?` ${lastError.message||''}`:''}`)}
function showCoachStage(){if(coachStage>=COACH_STAGES.length){game=new Chess();$('coachHeading').textContent='ACADEMY COMPLETE! ★★★';$('coachText').textContent='You finished the full course: piece movement, opening principles, tactics, checkmate and endgames. Great work—now take those ideas into a real game.';$('coachTalkStatus').textContent='READY';$('stageLabel').textContent='ALL STAGES COMPLETE';coachCurrent=COACH_STAGES.length;updateCoachProgress();render();typeCoach($('coachText').textContent);return}
  const s=COACH_STAGES[coachStage];try{game=coachPosition(s)}catch(error){$('coachHeading').textContent='LESSON SETUP ERROR';typeCoach(error.message);return}selected=null;legal=[];arrows=[];analysisMoves=[];analysisFen=null;coachCurrent=coachStage; $('stageLabel').textContent=`STAGE ${coachStage+1} OF 20 · ${s.title}`;$('coachHeading').textContent=coachStage===0?'WELCOME TO CHESS ACADEMY':s.title;$('coachText').textContent=coachStage===0?`Welcome to the Academy! I'm Rook, your blue owl coach. Each lesson has a purpose-built position, a clear objective and a short explanation. Make a move and I'll explain the chess idea behind it.\n\nMISSION 01 · ${s.title}\n${s.lesson}`:s.lesson;$('coachTalkStatus').textContent='READY';updateCoachProgress();render();typeCoach($('coachText').textContent)}
function updateCoachProgress(){const count=Number(ach.coach_stages)||0;$('coachProgressText').textContent=`COURSE PROGRESS     ${count} / 20`;$('coachProgress').style.width=Math.min(100,count/20*100)+'%'}
function typeCoach(text){clearTimeout(gptTypingTimer);const panel=$('coachPanel');panel.classList.add('talking');$('coachTalkStatus').textContent='TALKING';$('coachText').textContent='';let i=0;const tick=()=>{i=Math.min(text.length,i+4);$('coachText').textContent=text.slice(0,i);if(i<text.length)gptTypingTimer=setTimeout(tick,22);else{$('coachTalkStatus').textContent='READY';panel.classList.remove('talking')}};tick()}
function handleCoachMove(move){
  const s=COACH_STAGES[coachStage];if(!s)return;
  const uci=(move.from+move.to+(move.promotion||'')).toLowerCase(),expected=String(s.uci).toLowerCase();
  if(uci===expected){
    ach.coach_stages++;if(ach.coach_stages>=1)unlock('coach_1');if(ach.coach_stages>=5)unlock('coach_5');evaluateAchievements();save();
    const completedIndex=coachStage;coachStage++;const title=s.title;showStars();updateCoachProgress();
    if(coachStage>=COACH_STAGES.length){showCoachStage();return}
    const next=COACH_STAGES[coachStage];
    try{game=coachPosition(next)}catch(error){$('coachHeading').textContent='LESSON SETUP ERROR';typeCoach(error.message);render();return}
    selected=null;legal=[];arrows=[];analysisMoves=[];analysisFen=null;
    $('coachHeading').textContent='LESSON COMPLETE! ★';$('stageLabel').textContent=`STAGE ${coachStage+1} OF 20 · ${next.title}`;
    const completion=`Excellent! ${title} completed with ${move.from.toUpperCase()} → ${move.to.toUpperCase()}.

THE IDEA · ${s.lesson}

NEXT LESSON · ${next.title}
${next.lesson}`;
    typeCoach(completion);render();
  }else{
    try{game=coachPosition(s)}catch(error){$('coachHeading').textContent='LESSON SETUP ERROR';typeCoach(error.message);return}
    selected=null;legal=[];arrows=[];$('coachHeading').textContent='NOT QUITE — TRY AGAIN';
    $('coachText').textContent=`That move is legal, but it does not complete this exercise yet.

HINT · Look for ${s.uci.slice(0,2).toUpperCase()} → ${s.uci.slice(2,4).toUpperCase()}.

${s.lesson}`;
    typeCoach($('coachText').textContent);render();
  }
}
function showStars(){for(let i=0;i<42;i++){const el=document.createElement('span');el.className='star';el.textContent=['✦','★','✧'][i%3];el.style.left=(5+Math.random()*90)+'%';el.style.top=(35+Math.random()*45)+'%';el.style.animationDelay=(Math.random()*.5)+'s';$('stars').append(el);setTimeout(()=>el.remove(),5500)}}
function openAchievements(){const unlocked=new Set(ach.unlocked);$('achievementCount').textContent=`${unlocked.size} / ${ACHIEVEMENTS.length}`;$('achievementProgress').style.width=(unlocked.size/ACHIEVEMENTS.length*100)+'%';$('achievementGrid').innerHTML=ACHIEVEMENTS.map(([key,title,desc,icon])=>`<article class="achievement-card ${unlocked.has(key)?'unlocked':''}"><div class="ach-icon">${escapeHtml(icon)}</div><b>${escapeHtml(title)}</b><p>${escapeHtml(desc)}</p><em>${unlocked.has(key)?'UNLOCKED':'LOCKED'}</em></article>`).join('');$('achievementDialog').showModal()}
function openProfile(){$('profileName').value=profile.name;$('profileAvatar').value=profile.avatar;$('profileTheme').value=profile.board_theme;$('profileElo').textContent=profile.elo;$('profileDialog').showModal()}
function setupEvents(){document.querySelectorAll('.mode-button[data-mode]').forEach(b=>b.addEventListener('click',()=>setMode(b.dataset.mode)));$('profileOpen').onclick=openProfile;$('achievementsOpen').onclick=openAchievements;$('profileForm').addEventListener('submit',e=>{e.preventDefault();const name=$('profileName').value.trim();if(!name){toast('Enter a profile name.');return}profile.name=name.slice(0,20);profile.avatar=$('profileAvatar').value;profile.board_theme=$('profileTheme').value;$('profileDialog').close();save();refreshProfiles();render()});document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>$(b.dataset.close).close());$('difficulty').onchange=e=>{difficulty=e.target.value;newGame()};$('theme').onchange=e=>{profile.board_theme=e.target.value;save();render()};$('flipBoard').onclick=()=>{flipped=!flipped;render()};$('newGame').onclick=offerDrawOrMainAction;$('undo').onclick=undoMove;$('analyze').onclick=analyze;$('gameOverNew').onclick=()=>{$('gameOverDialog').close();newGame()};$('coachTopic').onchange=e=>{writeOutput(`CHESS COACH / ${e.target.value.toUpperCase()}\n\n${LESSONS[e.target.value]}`);$('outputPanel').classList.remove('hidden')};$('board').addEventListener('contextmenu',e=>e.preventDefault());}
setupSelects();setupEvents();refreshProfiles();updateCoachProgress();render();updateMainActionLabel();writeOutput('♟  ASSISTANT MODE\n\nYour personal chess analysis desk. Play both sides, explore ideas and test variations.\n\n• Analyze Position reveals Stockfish’s top 3 candidate moves.\n• Right-click a piece to inspect its legal destinations.');
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
