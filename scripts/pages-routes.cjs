const fs = require('node:fs');
const path = require('node:path');

// GitHub Pages needs an entry file for direct navigation to BrowserRouter routes.
const build = path.join(__dirname, '..', 'build');
const directory = path.join(build, 'changelog');
fs.mkdirSync(directory, { recursive: true });
fs.copyFileSync(path.join(build, 'index.html'), path.join(directory, 'index.html'));
