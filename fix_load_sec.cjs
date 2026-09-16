const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t1 = `      async function loadAndRenderSecondaryChapter(book, chapter) {
        state.secondaryBook = book;
        state.secondaryChapter = chapter;
        const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
        if (!mobileFeed2) return;
        
        mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Carregando versículos...</div>';
        
        const wrap = await buildSecChapterBlock(book, chapter, true);
        if (wrap) {
           mobileFeed2.innerHTML = \`
              <div id="notes-sentinel-top-2" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
           \`;
           mobileFeed2.appendChild(wrap);
           if (secChapterObserver) secChapterObserver.observe(wrap);
           
           const bottomSent = document.createElement("div");
           bottomSent.id = "notes-sentinel-bottom-2";
           bottomSent.className = "scroll-sentinel";
           bottomSent.style.cssText = "height: 1px; width: 100%;";
           mobileFeed2.appendChild(bottomSent);
           
           loadedChaptersSec.clear();
           loadedChaptersSec.add(chapter);
           
           setTimeout(() => {
               initSecScrollObserver();
               mobileFeed2.scrollTop = 0;
           }, 50);
        } else {`;

const r1 = `      async function loadAndRenderSecondaryChapter(book, chapter, verseToScrollTo = null) {
        state.secondaryBook = book;
        state.secondaryChapter = chapter;
        const mobileFeed2 = document.getElementById("mobile-notes-feed-secondary");
        if (!mobileFeed2) return;
        
        mobileFeed2.innerHTML = '<div style="padding: 20px; text-align: center; color: var(--text-muted);">Carregando versículos...</div>';
        
        const wrap = await buildSecChapterBlock(book, chapter, true);
        if (wrap) {
           mobileFeed2.innerHTML = \`
              <div id="notes-sentinel-top-2" class="scroll-sentinel" style="height: 1px; width: 100%;"></div>
           \`;
           mobileFeed2.appendChild(wrap);
           if (secChapterObserver) secChapterObserver.observe(wrap);
           
           const bottomSent = document.createElement("div");
           bottomSent.id = "notes-sentinel-bottom-2";
           bottomSent.className = "scroll-sentinel";
           bottomSent.style.cssText = "height: 1px; width: 100%;";
           mobileFeed2.appendChild(bottomSent);
           
           loadedChaptersSec.clear();
           loadedChaptersSec.add(chapter);
           
           setTimeout(() => {
               initSecScrollObserver();
               if (verseToScrollTo) {
                   const targetVEl = document.getElementById(\`mobile-feed-item-sec-\${chapter}-\${verseToScrollTo}\`);
                   if (targetVEl) {
                       const cRect = mobileFeed2.getBoundingClientRect();
                       const tRect = targetVEl.getBoundingClientRect();
                       const offset = tRect.top - cRect.top + mobileFeed2.scrollTop;
                       mobileFeed2.scrollTo({ top: Math.max(0, offset - 20), behavior: "smooth" });
                       
                       targetVEl.style.transition = "background-color 0.5s";
                       targetVEl.style.backgroundColor = "var(--accent-alpha)";
                       setTimeout(() => { targetVEl.style.backgroundColor = "transparent"; }, 1500);
                   } else {
                       mobileFeed2.scrollTop = 0;
                   }
               } else {
                   mobileFeed2.scrollTop = 0;
               }
           }, 50);
        } else {`;

code = code.replace(t1, r1);
fs.writeFileSync('index.html', code);
console.log("Updated loadAndRenderSecondaryChapter");
