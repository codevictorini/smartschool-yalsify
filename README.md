# Yalsify

Yalsify is een onafhankelijke browserextensie voor Smartschool. Ze voegt extra hulpmiddelen, persoonlijke instellingen, puntenoverzichten, spelletjes en een community-chat toe aan Smartschool.

Yalsify is niet gemaakt door of officieel verbonden aan Smartschool.

## Functies

### Punten en resultaten

- Open favoriete pagina’s met het quick menu en bewaar huiswerk bij elkaar.

- Punten worden lokaal bijgehouden wanneer je Smartschool gebruikt.
- Bekijk je gewogen gemiddelde, het aantal punten en je beste en zwakste vakken.
- Krijg een melding wanneer er nieuwe punten zijn of wanneer er punten ontbreken.
- Toon een streak op de startpagina.
- Bekijk resultaten per periode, vak en week.
- Bekijk trends en veranderingen in je gemiddelde.
- Gebruik de kalender om drukke toetsperiodes te herkennen.
- Simuleer een mogelijk nieuw punt of bereken welk punt je nodig hebt voor een doelgemiddelde.
- Exporteer een overzicht als PDF.
- Vergelijk je gemiddelde per vak met een klasgenoot via een link. Alleen gemiddelden worden gedeeld; afzonderlijke punten worden niet verstuurd.
- Maak optioneel klasgroepen met een join-link. Leden kunnen elkaars gemiddelden per vak bekijken.
- Bekijk, wanneer Smartschool die informatie beschikbaar maakt, ook het klasgemiddelde.

### Smartschool aanpassen

Via de Yalsify-knop in Smartschool kun je onder andere:

- je weergavenaam en profielfoto aanpassen;
- de navigatie- en achtergrondkleur kiezen;
- een lettertype, thema of achtergrondafbeelding instellen;
- een thema delen of een thema uit de thema-bibliotheek toepassen, waaronder rustig bos, rustig strand en neon;
- echte, lokaal opgeslagen fotoachtergronden gebruiken voor bos, strand en neon;
- het Yalsify-menu aan- en uitzetten en de volgorde wijzigen;
- namen en pictogrammen van topbar-items aanpassen;
- de plaats van de Yalsify-knop in de topbar kiezen;
- het Yalsify-logo of een eigen favicon voor het Smartschool-tabblad gebruiken;
- de Yalsify-samenvatting op de startpagina tonen, verbergen en aanpassen;
- sneltoetsen instellen;
- instellingen exporteren en op een ander apparaat herstellen;
- Rossi als zwevend hulpje tonen.

De instellingen worden lokaal in de browser opgeslagen. Chat-aanmeldgegevens worden niet opgenomen in een geëxporteerde back-up.

### Hulpmiddelen

- Rekenmachine
- Notitieblok
- Flashcards met eigen stapels en oefenmodus
- Pomodoro-timer met instelbare focus- en pauzeduur
- Gewone timer
- Planner-integratie waarmee opdrachten uit Smartschool kunnen worden overgenomen
- Rossi met verschillende looks, een verjaardagsinstelling en vrij te spelen opties via je streak

### Minigames

De extensie bevat de volgende spelletjes:

- Snake
- Flappy Bird
- Tetris
- 2048
- Memory

Snake en Flappy Bird hebben aanpasbare kleuren en snelheid. Snake heeft ook een instelbare rastergrootte. Persoonlijke records worden lokaal bewaard. Wanneer de database is ingesteld, kunnen scores ook in gedeelde scoreborden verschijnen.

### Chat en community

Yalsify bevat een chat met gebruikersprofielen, statussen, bio’s, rollen en emoji’s. De chat ondersteunt onder andere:

- algemene chat en Counting;
- Woordenslang en Raad het getal;
- profielkaarten met avatar, banner, status en bio;
- Google-aanmelding en sessiebeheer;
- meldingen, zoeken en sneltoetsen;
- moderatie door moderators, admins en owners;
- berichten verwijderen, rapporteren, blokkeren en automatisch dempen;
- botcommando’s en Rossi.

Owners kunnen via Chatbeheer thema’s, community-iconen, gebruikers, rollen en minigames beheren. Afhankelijk van de toegekende rol kunnen medewerkers ook het minigamebeheer gebruiken.

### AI-studiehulp

De AI-chat ondersteunt Gemini en Groq. Je voert zelf een API-sleutel in via de AI-instellingen. De sleutel wordt lokaal en onversleuteld in de browserextensie bewaard en rechtstreeks naar de gekozen provider gebruikt. Gebruik kan kosten veroorzaken bij de provider; deel geen persoonlijke gegevens en gebruik geen gedeelde browser voor opgeslagen sleutels.

## Installeren

### Chrome

1. Download of clone deze repository.
2. Open `chrome://extensions`.
3. Schakel **Ontwikkelaarsmodus** in.
4. Kies **Uitgepakte extensie laden**.
5. Selecteer de map `chrome/`.

De extensie is ook beschikbaar in de [Chrome Web Store](https://chromewebstore.google.com/detail/yalsify-smartschool/milkjfkemfcabnobbbobmimndgbfgmcp?authuser=0&hl=en).

### Firefox

Laad de map `firefox/` als tijdelijke of ontwikkel-extensie via `about:debugging`. De Firefox-versie vereist Firefox 109 of nieuwer.

## Website

De websiteversie staat in [`website/`](website/) en gebruikt dezelfde chat, profielen, resultaten, spelletjes en chatacties als de extensie.

- Website: <https://codevictorini.github.io/yalsifyweb/>
- Chat: <https://codevictorini.github.io/yalsifyweb/chat.html>
- Vergelijken: <https://codevictorini.github.io/yalsifyweb/html/compare.html>

De website kan de lokaal opgeslagen punten en accentkleur lezen wanneer ze in dezelfde browser wordt geopend. Punten worden daarvoor niet naar een Yalsify-server gestuurd. De website en de extensie gebruiken wel dezelfde backend voor de chat en gedeelde scoreborden.

## Machtigingen en privacy

Yalsify gebruikt browseropslag voor lokale instellingen, punten, notities, flashcards, spelinstellingen en persoonlijke records. De extensie vraagt daarnaast machtigingen voor meldingen, identiteitsaanmelding en het detecteren van andere geïnstalleerde Smartschool-extensies.

De extensie werkt op Smartschool-pagina’s onder `*.smartschool.be`. Ze gebruikt netwerktoegang voor de Yalsify-website, Supabase en de gekozen AI-provider. Controleer officiële punten en schoolinformatie altijd in Smartschool zelf.

## Licentie

Yalsify is propriëtair. Alle rechten zijn voorbehouden. Zie [`LICENSE`](LICENSE) voor de voorwaarden.
