CHESS ASSISTANT — WEB/PWA PORT
================================
Deze map is de webversie die op basis van de laatste opgeslagen Python/Tkinter-broncode is opgebouwd.

Wat de port bevat:
- Vier modi: Assistant, Play vs Bot, Play vs GPT en Coach.
- Schaken via chess.js met legale zetten, rokade, en passant en promotie.
- Drag-and-drop en tik/klik bediening; rechtsklik toont legale bestemmingen.
- Profielnaam, profielicoon, ELO, vijf moeilijkheidsgraden en vijf bordthema's.
- Random botprofiel; ELO-aanpassing na Bot-partijen.
- GPT-karakter/chat en een lokale chaos-/tactische tegenstander die volgens de huidige opgeslagen Python-bron legale zetten gebruikt.
- ROOK-coach met de 6 stukbewegingsoefeningen plus de 14 FEN-puzzels uit de Python-bron.
- Alle 60 achievement-teksten uit de Python-bron en lokale voortgangsopslag.
- PWA-manifest en service worker voor iOS en desktop.
- Stockfish 19 lite single-threaded als browser-worker via jsDelivr; als de engine/CDN niet beschikbaar is, valt de Bot terug op een beperkte lokale zetselectie.

Eerlijke beperkingen t.o.v. de desktopcode:
- Dit is een port/reconstructie van de interface en kernlogica, geen pixel-perfecte Tkinter-kopie.
- De Python-code gebruikt lokale bestanden chess_profile.json/chess_achievements.json; de PWA bewaart die gegevens in localStorage op het betreffende apparaat. Data synchroniseert niet automatisch tussen pc en iPhone.
- Move-rating op basis van engine-centipawn-loss en enkele specifieke desktopanimaties zijn nog niet volledig overgezet.
- GPT-modus in de bijgeleverde laatste Python-bron selecteert legale zetten; de code bevat een methode voor ongewone zetten, maar die wordt in de actuele keuze-functie niet gebruikt.

Publiceren:
- Upload alle bestanden in deze map naar de hoofdmap van je GitHub Pages-repository.
- Ga naar Settings > Pages, selecteer main en /(root), Save.
- Open de live URL in Safari op iPhone > Deel > Zet op beginscherm.

Stockfish:
- Deze PWA laadt een Stockfish 19.0.1 lite single-threaded WebAssembly worker van jsDelivr.
- Het betreft de externe, onveranderde Stockfish.js-build (GPL-3.0). De enginebestanden worden niet in deze ZIP gebundeld; internet is nodig om de engine voor de eerste keer te laden.
- Bron- en pakketinformatie: https://www.npmjs.com/package/stockfish
