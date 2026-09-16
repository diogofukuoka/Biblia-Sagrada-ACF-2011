const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const target = `            const feedItem = document.createElement("div");
            feedItem.className = "mobile-feed-item";
            feedItem.id = \`mobile-feed-item-\${chapter}-\${vNum}\`;`;

const replace = `            const feedItem = document.createElement("div");
            feedItem.className = "mobile-feed-item";
            feedItem.id = containerId === "mobile-notes-feed" ? \`mobile-feed-item-\${chapter}-\${vNum}\` : \`mobile-feed-item-sec-\${chapter}-\${vNum}\`;`;

code = code.replace(target, replace);
fs.writeFileSync('index.html', code);
console.log("Success patch duplicate ID");
