# ReWine

 

ReWine är ett fullstack projekt för kursen "Utveckling av webbapplikationer" på Jensen.


 

---

## Innehåll

- [Om projektet](#om-projektet)
- [Tekniker](#tekniker)
- [Installation](#installation)
  - [Backend (Python)](#backend-python)
  - [Frontend (React)](#frontend-react)
- [Användning](#användning)
- [Struktur](#struktur-valfritt)
- [Övrigt](#övrigt-valfritt)

---

 

## Om projektet

 
ReWine är ett försök att göra recenssioner av vin enkelt för oss icke-somlierer. 

---

## Tekniker

- Python 
- Node.js / React
- SQLite

---

 

## Installation


### Förutsättningar

- **Python**: version 3.12 installerad
- **Node.js**: version 25.5 installerad

---
1. Klona repot:

   ~~~bash
   git clone https://github.com/FredrikKaell/wineapp.git
   cd wineapp
   ~~~

### Backend (Python)
1. Skapa och aktivera virtuell miljö:

 

   ~~~bash
   cd server
   python -m venv venv
   source venv/bin/activate      # macOS / Linux
   # eller
   venv\Scripts\activate         # Windows
   ~~~

2. Installera Python-beroenden:

   ~~~bash
   pip install -r requirements.txt
   ~~~
 

3. Starta backend-servern:

   ~~~bash
   cd app
   uvicorn app:app --reload
   ~~~

 

---

 

### Frontend (React)

 

1. Gå till frontend-mappen:

 

   ~~~bash
   cd client          # ändra om din mapp heter något annat
   ~~~

 

2. Installera beroenden:
   ~~~bash
   npm install
   # eller
   yarn install
   ~~~

 

4. Starta utvecklingsservern:
   ~~~bash
   npm start
   # eller
   yarn start
   ~~~
 

Frontend nås vanligtvis på `http://localhost:3000`.
 

---

 

## Användning

 

Beskriv hur man använder projektet när allt är igång.

1

Exempel:

 

1. Starta backend (se ovan)

2. Starta frontend (se ovan)

3. Öppna `http://localhost:3000` i webbläsaren

4. Lägg till en författare

5. Skapa en recenssion.

 

