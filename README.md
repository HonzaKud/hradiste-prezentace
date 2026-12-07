# Obec Hradiště – proměny obce

Fotografická prezentace obecních projektů a života v obci v období 2023–2026.

Web: https://honzakud.github.io/hradiste-prezentace/

## Ovládání

Otevři `index.html` nebo webovou adresu. Šipky vlevo a vpravo přepínají snímky a pozastaví automatiku. V menu ⋯ je Spustit automaticky s pevným intervalem 12 sekund a volba celé obrazovky. Mezerník přehrává nebo pozastavuje. Celá obrazovka je dostupná tlačítkem nebo klávesou F11. Přehrávání se zastaví na konci.

## Úpravy

Pořadí, popisky a odkazy na fotografie jsou v `slides.js`. Zachovávej stabilní ID snímků. Fotografie pro web jsou v `assets/photos`; používej optimalizované kopie, nikoli velké originály.

GitHub Pages: nasazení z větve `main`, složka `/ (root)`. Není potřeba build ani externí knihovny. Soubor `.nojekyll` vypíná zpracování Jekyllem. Prezentace funguje také místně bez internetu.

## Velikost a načítání

Fotografie jsou ve WebP, nejvýše 1600 × 1200 px; aktuálně používané obrázky mají dohromady přibližně 13.85 MB; dvě titulní stránky dokumentů zůstávají PNG. Slide se přepne až po načtení a dekódování všech jeho obrázků. Přednačítá se pouze následující slide. Interval automatiky běží až od dokončeného zobrazení.

## Telefon

Na šířku jsou fotografie vedle sebe, přepíná se šipkami po stranách. Na výšku jsou fotografie pod sebou a dotykové šipky dole. Není zde spodní ovládací pruh; automatika a celá obrazovka jsou v menu ⋯.

## Původní vzhled a návrat

Před redesignem z 7. 12. 2026 byl uložen původní vzhled: [otevřít původní verzi](https://honzakud.github.io/hradiste-prezentace/puvodni-verze/). Jde o snímek stavu s 51 slidy k tomuto datu, s fotografiemi sdílenými z assets/photos. Samostatný Git tag: `design-pred-upravou-2026-12-07`.

Pro úplný návrat hlavní prezentace obnov jen tyto soubory z tagu, zkontroluj je a vytvoř nový commit (nepřepisuj historii):

```powershell
git restore --source design-pred-upravou-2026-12-07 -- index.html app.js style.css slides.js
git add -- index.html app.js style.css slides.js
git commit -m "Obnovit puvodni vzhled prezentace"
git push origin main
```

## Úvodní přelet

Na základní adrese se zobrazí úvod se Zemí. Spustí se kliknutím na Spustit přelet, pravou šipkou nebo mezerníkem. Tlačítko Přeskočit nebo Escape otevře první slide. Po konci videa se otevře první slide s vypnutou automatikou. Odkaz s konkrétním #sID intro přeskočí. MP4 se začne načítat až po spuštění, video je bez zvuku (muted/playsinline). Zdroje v assets/video/ZDROJE.md a v obraze.
