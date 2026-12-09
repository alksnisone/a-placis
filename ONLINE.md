# A-PLACIS online: kā ieslēgt (apm. 10 min)

Spēlē jau ir gatavs online režīms: konti (e-pasts + parole vai Google), saglabāšana datubāzē
(Firebase Firestore), tops un karte ar citiem spēlētājiem. Trūkst tikai TAVA Firebase projekta.

## 1. Izveido projektu
1. Atver https://console.firebase.google.com un ielogojies ar savu Google kontu.
2. **Add project** → nosaukums, piem. `a-placis` → Google Analytics var izslēgt → **Create**.

## 2. Ieslēdz kontus
1. Kreisajā izvēlnē **Build → Authentication → Get started**.
2. **Sign-in method** → ieslēdz **Email/Password** un **Google** (Google: izvēlies savu e-pastu kā "support email").
3. **Settings → Authorized domains** → **Add domain** → ieraksti savu Netlify adresi (piem. `kaut-kas.netlify.app`).

## 3. Ieslēdz datubāzi
1. **Build → Firestore Database → Create database** → atrašanās vieta `eur3 (europe-west)` → **Start in production mode**.
2. Cilne **Rules** → izdzēs visu un ielīmē faila `firestore.rules` saturu no šīs mapes → **Publish**.
   (Noteikumi: katrs redz un maina tikai savu saglabājumu; topu var lasīt visi.)

## 4. Paņem konfigurāciju
1. Zobrats ⚙️ blakus "Project Overview" → **Project settings**.
2. Lejā **Your apps** → ikona `</>` (Web) → nosaukums `placis` → **Register app**.
3. Tiks parādīts `const firebaseConfig = { apiKey: "...", authDomain: "...", ... }`.
   **Nokopē šo bloku un iesūti man čatā.** (Tas nav slepens: tas tik un tā ir redzams katra spēlētāja pārlūkā; datus sargā noteikumi no 3. soļa.)

Es to ielikšu spēlē, pārbūvēšu, un tev atliks vēlreiz ievilkt mapi `telefonam` Netlify Drop.

## Kā tas strādās
- Pirmajā atvēršanā spēle prasa reģistrēties vai ielogoties.
- Progress glabājas mākonī ik pēc ~15 s un pie iziešanas: var spēlēt uz telefona un turpināt datorā.
- Jauns konts vienmēr sāk no nulles: vārds, plača nosaukums, pilsēta, savs auto un pirmais auto pārdošanai.
- Tops un karte rāda īstus spēlētājus.
