const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const target = `        const topSentinel = document.getElementById("notes-sentinel-top");
        const bottomSentinel = document.getElementById("notes-sentinel-bottom");`;

const replace = `        const isSecondary = containerId === "mobile-notes-feed-secondary";
        const topSentinel = document.getElementById(isSecondary ? "notes-sentinel-top-2" : "notes-sentinel-top");
        const bottomSentinel = document.getElementById(isSecondary ? "notes-sentinel-bottom-2" : "notes-sentinel-bottom");`;

code = code.replace(target, replace);
fs.writeFileSync('index.html', code);
console.log("Success fix sentinel");
