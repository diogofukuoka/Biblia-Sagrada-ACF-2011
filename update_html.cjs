const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

// Replace secondary header
const t1 = `<div style="display: flex; gap: 8px; align-items: center;">
                            <select id="sec-book-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                            <select id="sec-chapter-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer;"></select>
                            <select id="sec-verse-select" style="background: var(--bg); border: 1px solid var(--border); color: var(--text-primary); border-radius: var(--radius-sm); padding: 4px; font-size: 0.75rem; font-weight: 600; outline: none; cursor: pointer; display: none;"></select>
                        </div>`;
const r1 = `<div style="display: flex; gap: 8px; align-items: center;">
                            <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary);">Janela de Anotações 2</span>
                        </div>`;
code = code.replace(t1, r1);

// Add target window selector
const t2 = `          <div class="trigger-chevron">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </button>`;
const r2 = `          <div class="trigger-chevron">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </button>
        <select id="target-window-select" title="Escolha qual janela receberá o versículo" style="margin-left: 8px; border-radius: var(--radius-md); border: 1px solid var(--border); background-color: var(--ui-bg); color: var(--text-primary); padding: 0 8px; font-size: 0.85rem; font-weight: 600; cursor: pointer; outline: none; height: 44px;">
          <option value="primary">Janela 1</option>
          <option value="secondary">Janela 2</option>
        </select>`;
code = code.replace(t2, r2);

fs.writeFileSync('index.html', code);
console.log("Replaced HTML");
