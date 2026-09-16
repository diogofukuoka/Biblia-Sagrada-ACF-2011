const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

const t = `                <div id="notes-primary-panel" style="flex: 1; display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; position: relative;">
                    <div id="note-editor" class="notes-editor" contenteditable="true" style="display:none;"></div>
                    <textarea id="note-textarea" class="notes-textarea" style="display:none;"></textarea>
                    <div id="mobile-notes-feed" class="mobile-notes-feed" style="display: block; width: 100%; height: 100%;"></div>
                </div>
                
                <div id="notes-secondary-panel" style="flex: 1; display: none; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; position: relative;">
                    <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); padding: 8px 16px; background: var(--ui-bg); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; z-index: 10;">
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary);">Janela de Anotações 2</span>
                        </div>
                        <button id="btn-close-secondary" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem; line-height: 1; padding: 0 4px;" title="Fechar visão dupla">&times;</button>
                    </div>`;

const r = `                <div id="notes-primary-panel" style="flex: 1; display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; position: relative;">
                    <div id="header-janela-1" style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); padding: 8px 16px; background: var(--ui-bg); border-bottom: 1px solid var(--border); display: none; justify-content: space-between; align-items: center; z-index: 10;">
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary);">Janela 1</span>
                        </div>
                    </div>
                    <div id="note-editor" class="notes-editor" contenteditable="true" style="display:none;"></div>
                    <textarea id="note-textarea" class="notes-textarea" style="display:none;"></textarea>
                    <div id="mobile-notes-feed" class="mobile-notes-feed" style="display: block; width: 100%; height: 100%;"></div>
                </div>
                
                <div id="notes-secondary-panel" style="flex: 1; display: none; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden; position: relative;">
                    <div style="font-size: 0.75rem; font-weight: 600; color: var(--text-muted); padding: 8px 16px; background: var(--ui-bg); border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; z-index: 10;">
                        <div style="display: flex; gap: 8px; align-items: center;">
                            <span style="font-size: 0.85rem; font-weight: 700; color: var(--text-primary);">Janela 2</span>
                        </div>
                        <button id="btn-close-secondary" style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem; line-height: 1; padding: 0 4px;" title="Fechar visão dupla">&times;</button>
                    </div>`;

code = code.replace(t, r);
fs.writeFileSync('index.html', code);
console.log("Updated HTML for headers");
