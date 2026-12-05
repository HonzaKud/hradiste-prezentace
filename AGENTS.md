# Prezentace Obce Hradiště

Statická prezentace bez buildu a závislostí. Vstup `index.html`, vzhled `style.css`, ovládání `app.js`, obsah `slides.js`, optimalizované obrázky `assets/photos`.

Při změnách vycházej z aktuální schválené místní prezentace a synchronizuj jen veřejný obsah. Nikdy nekopíruj originály fotografií, interní projektové poznámky, soukromé cesty nebo evidenci kontrolních součtů. Datum ani okolnosti fotografií nevymýšlej. Zachovej stabilní ID a schválené popisky.

Ověř `node --check app.js` a `node --check slides.js`, existenci všech odkazovaných fotografií a skutečné ovládání, pokud je dostupný prohlížeč. Před publikací zkontroluj přesně přidávané soubory. Nepoužívej `git add .`. Push a veřejné publikování vyžadují konkrétní zadání.

GitHub Pages používá větev `main` a kořen repozitáře, bez sestavení. Relativní cesty musí fungovat i pod `/hradiste-prezentace/`.
