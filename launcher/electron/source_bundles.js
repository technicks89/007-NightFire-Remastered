// The games' source the launcher carries: a git bundle of this repository's HEAD (the games and their runtime, sdk) into
// out/source-bundles, shipped as the launcher's resources (package.json) so an install needs no download of it. It is
// named as the services look for it: the repository in each game's launcher/game.json. Committed work only.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const out = path.join(root, 'out', 'source-bundles');
const { repo } = JSON.parse(fs.readFileSync(path.join(root, 'games', 'nightfire', 'launcher', 'game.json'), 'utf8'));
const file = path.join(out, path.basename(repo, '.git') + '.bundle');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
execFileSync('git', ['-C', root, 'bundle', 'create', file, 'HEAD'], { stdio: 'inherit' });
console.log(path.basename(file), Math.round(fs.statSync(file).size / 1048576 * 10) / 10, 'MB');
