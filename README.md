# PhotoMatch – felhasználói frontend

A PhotoMatch webes felhasználói felülete fotósok, céges megrendelők és magánszemélyek számára.

## Fő nézetek

- **Felfedezés** (`/`) – EXIF-adatokkal ellátott fotók böngészése, keresés, kategóriaszűrés, kedvelés és ajánlatkérés.
- **Feltöltés** (`/photographer/upload`) – új munka feltöltése és a képenkénti EXIF-láthatóság beállítása.
- **Ajánlatok** (`/photographer/inquiries`, `/inquiries`) – fotós fiókkal a beérkező megkeresések kezelése, magánszemély és céges fiókkal a kiküldött ajánlatkérések és állapotuk megtekintése.
- **Portfólió** (`/photographer/dashboard`, `/profile`) – testreszabható, portfólió-jellegű profil kiemelt munkákkal, szakterületekkel, bemutatkozással és EXIF-megjelenítési beállításokkal.

A fejléc kizárólag a logót, az alkalmazás nevét és a profil elérését tartalmazza. A fő nézetek közötti váltást Instagram-stílusú alsó navigációs sáv biztosítja.

## Admin felület

Ez a frontend kizárólag a felhasználói élményt szolgálja. Az adminisztrációs felület külön alkalmazásként kezelendő, itt nem találhatók admin oldalak, útvonalak vagy jogosultságok.

## Fejlesztés

```bash
npm install
npm run dev
npm run build
npm run lint
```
