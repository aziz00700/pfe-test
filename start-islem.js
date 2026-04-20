const { spawn } = require('child_process');
const path = require('path');

console.log("\x1b[36m🚀 Starting PFE Systeo Digitale from 'islem' folder...\x1b[0m");

const islemPath = path.join(__dirname, 'islem');

function startProcess(name, script) {
    console.log(`\x1b[32m[Launcher] Starting ${name}...\x1b[0m`);
    const child = spawn('node', [script], { 
        cwd: islemPath, 
        shell: true,
        stdio: 'inherit' 
    });
    
    child.on('error', (err) => {
        console.error(`\x1b[31m[Launcher Error] Failed to start ${name}: ${err.message}\x1b[0m`);
    });
}

// Start Backend and Frontend
startProcess('Backend Services', 'run-all-back.js');
startProcess('Frontend Micro-frontends', 'run-all-front.js');
