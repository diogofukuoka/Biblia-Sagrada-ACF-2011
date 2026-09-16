const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const nextTarget = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, nextChap, false);
          }`;

const nextReplace = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, nextChap, false, "mobile-notes-feed");
            if (document.getElementById("mobile-notes-feed-secondary")) {
                appendNotesChapterToFeed(bookObj.name, nextChap, false, "mobile-notes-feed-secondary");
            }
          }`;

code = code.replace(nextTarget, nextReplace);

const prevTarget = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, prevChap, true);
          }`;

const prevReplace = `          if (elNotesSidebar && elNotesSidebar.classList.contains("open")) {
            appendNotesChapterToFeed(bookObj.name, prevChap, true, "mobile-notes-feed");
            if (document.getElementById("mobile-notes-feed-secondary")) {
                appendNotesChapterToFeed(bookObj.name, prevChap, true, "mobile-notes-feed-secondary");
            }
          }`;

code = code.replace(prevTarget, prevReplace);
fs.writeFileSync('index.html', code);
console.log("Success fix scroll append");
