const fs = require('fs');
let code = fs.readFileSync('index.html', 'utf8');

code = code.replace(/if \(notesScrollObserverSec && topSentinel\) \{\s*notesScrollObserverSec\.unobserve\(topSentinel\);\s*notesScrollObserverSec\.observe\(topSentinel\);\s*\}/g, '');
code = code.replace(/if \(notesScrollObserverSec && bottomSentinel\) \{\s*notesScrollObserverSec\.unobserve\(bottomSentinel\);\s*notesScrollObserverSec\.observe\(bottomSentinel\);\s*\}/g, '');

fs.writeFileSync('index.html', code);
console.log("Success observer cleanup");
