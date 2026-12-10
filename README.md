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
- een thema delen of een thema uit de thema-bibliotheek toepassen;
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

## Database instellen

De chat, klasgroepen, thema’s en gedeelde scoreborden gebruiken Supabase. De SQL-bestanden staan in [`sql/`](sql/). Voer ze uit in de SQL Editor van hetzelfde Supabase-project, in de volgorde die bij jouw installatie past.

Belangrijke scripts zijn:

- `chat-setup.sql` voor de basis van de chat;
- `yalsify-minigame-leaderboards.sql` voor gedeelde minigame-scoreborden en ownerbeheer;
- `yalsify-profile-themes.sql` voor de thema-bibliotheek;
- `yalsify-class-groups.sql` voor klasgroepen;
- de overige `chat-*.sql`- en `discord-*.sql`-bestanden voor extra chatfuncties, moderatie en Discord-webhooks.

Voor de website-chat moet `https://codevictorini.github.io/yalsifyweb/html/index.html` als redirect-URL zijn toegestaan in de Supabase Auth-configuratie.

## Machtigingen en privacy

Yalsify gebruikt browseropslag voor lokale instellingen, punten, notities, flashcards, spelinstellingen en persoonlijke records. De extensie vraagt daarnaast machtigingen voor meldingen, identiteitsaanmelding en het detecteren van andere geïnstalleerde Smartschool-extensies.

De extensie werkt op Smartschool-pagina’s onder `*.smartschool.be`. Ze gebruikt netwerktoegang voor de Yalsify-website, Supabase en de gekozen AI-provider. Controleer officiële punten en schoolinformatie altijd in Smartschool zelf.

## Mapstructuur

```text
chrome/             Chrome-extensie
firefox/            Firefox-extensie
website/            Website voor GitHub Pages
sql/                Supabase SQL-scripts
data/               Gegevensbestanden, zoals bannedwords.txt
store-screenshots/  Screenshots voor extensiewinkels
archive/            Oude back-ups en zip-bestanden
```

De extensiemappen bevatten elk:

```text
js/       JavaScript
html/     Popup en ondersteunende pagina’s
css/      Stijlen
images/   Logo’s, iconen en afbeeldingen
```

## Ontwikkeling

Het project gebruikt losse HTML-, CSS- en JavaScript-bestanden en heeft geen buildstap of package manager. Na een wijziging kun je de extensie opnieuw laden via de extensiebeheerpagina van Chrome of Firefox.

De JavaScript-bestanden kunnen syntactisch worden gecontroleerd met:

```text
node --check chrome/js/profile.js
node --check firefox/js/profile.js
node --check website/js/profile.js
```

## Licentie

Yalsify is propriëtair. Alle rechten zijn voorbehouden. Zie [`LICENSE`](LICENSE) voor de voorwaarden.
