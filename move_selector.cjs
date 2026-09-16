const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `          <div class="trigger-chevron">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </button>
        <select id="target-window-select" title="Escolha qual janela receberá o versículo" style="margin-left: 8px; border-radius: var(--radius-md); border: 1px solid var(--border); background-color: var(--ui-bg); color: var(--text-primary); padding: 0 8px; font-size: 0.85rem; font-weight: 600; cursor: pointer; outline: none; height: 44px;">
          <option value="primary">Janela 1</option>
          <option value="secondary">Janela 2</option>
        </select>

        <!-- POPOVER SEQUENCIAL ACOPLADO AO CAMPO NO TOPO -->
        <div class="top-picker-dropdown" id="top-picker-dropdown" role="dialog" aria-modal="true" aria-label="Seletor Bíblico Sequencial">
          
          <div class="picker-app-header">
            <button type="button" class="btn-app-back" id="btn-app-back" aria-label="Voltar">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
            </button>
            <h2 class="app-header-title" id="app-header-title">Selecionar Livro</h2>
          </div>`;

const r = `          <div class="trigger-chevron">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="m6 9 6 6 6-6"/></svg>
          </div>
        </button>

        <!-- POPOVER SEQUENCIAL ACOPLADO AO CAMPO NO TOPO -->
        <div class="top-picker-dropdown" id="top-picker-dropdown" role="dialog" aria-modal="true" aria-label="Seletor Bíblico Sequencial">
          
          <div class="picker-app-header" style="justify-content: space-between;">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <button type="button" class="btn-app-back" id="btn-app-back" aria-label="Voltar">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>
              </button>
              <h2 class="app-header-title" id="app-header-title">Selecionar Livro</h2>
            </div>
            <select id="target-window-select" title="Escolha qual janela receberá o versículo" style="border-radius: var(--radius-md); border: 1px solid var(--border); background-color: var(--ui-bg); color: var(--text-primary); padding: 0 8px; font-size: 0.85rem; font-weight: 600; cursor: pointer; outline: none; height: 32px;">
              <option value="primary">Janela 1</option>
              <option value="secondary">Janela 2</option>
            </select>
          </div>`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Moved selector successfully");
