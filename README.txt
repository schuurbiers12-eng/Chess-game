CHESS BOT PWA — EERSTE RECONSTRUCTIE

Inhoud:
- Responsive schaakinterface voor mobiel en pc.
- Legale schaakzetten via chess.js.
- Klikken en slepen om stukken te verplaatsen.
- Bot met vijf moeilijkheidsinstellingen (heuristische/random tegenstander).
- Profielnaam, avatar en ELO-instelling.
- Bordthema's, coachvenster, basisvoortgang en lokale opslag.
- PWA-manifest en service worker.

BELANGRIJK:
Dit is een nieuwe reconstructie op basis van de beschreven functies, niet een exacte omzetting van de oude Python-code.
De eerste versie bevat nog geen Stockfish-analyse, echte GPT-integratie, volledige 60 unieke achievements,
of de volledige originele ROOK-stagepuzzels. De knop 'Volgende coachstage' is momenteel een eenvoudige
voortgangsteller. De schaakbibliotheek wordt geladen via jsDelivr, dus de eerste keer is internet nodig.

TESTEN OP PC:
1. Pak de ZIP uit.
2. Open een terminal in de map.
3. Start een lokale server met: python -m http.server 8000
4. Open http://localhost:8000

Voor installatie als PWA is HTTPS vereist, behalve localhost.
Voor iPhone:
1. Zet de website online via een HTTPS-host (bijv. GitHub Pages).
2. Open de website in Safari.
3. Tik op Deel -> Zet op beginscherm.

Dit project is een webapp; het is geen native iOS-app.

TECHNISCHE UPDATE:
De schaakbibliotheek wordt als ES-module geladen via jsDelivr; hiervoor is internet nodig bij het starten/laden van de app.
