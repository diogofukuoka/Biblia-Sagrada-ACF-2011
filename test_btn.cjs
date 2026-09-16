const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `<div class="notes-panel-header" id="notes-secondary-header">
          <h2 class="text-sm font-semibold text-gray-800" style="display: none;">Notas Auxiliares</h2>
          <div class="notes-panel-actions">`;
const r = `<div class="notes-panel-header" id="notes-secondary-header">
          <h2 class="text-sm font-semibold text-gray-800" style="display: none;">Notas Auxiliares</h2>
          <button onclick="loadSecPrevChapterScroll()" style="background: red; color: white;">UP</button>
          <button onclick="loadSecNextChapterScroll()" style="background: blue; color: white;">DN</button>
          <div class="notes-panel-actions">`;
code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Success test btn");
