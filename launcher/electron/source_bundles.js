// The games' source the launcher carries: git bundles of this repository's HEAD and of its runtime (sdk) into
// out/source-bundles, and of Agent Under Fire's (AUF_REPO, its repository's folder) into out/source-bundles-auf,
// and Everything or Nothing's (EON_REPO) into out/source-bundles-eon,
// shipped as the launcher's resources (package.json) so an install needs no download of them. Each game's service is
// given its own folder (main.js). A bundle is named as the service looks for it: the repository in launcher/game.json.
const { execFileSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '../..');
const bundles = (repo, out) => {
    fs.mkdirSync(out, { recursive: true });
    const bundle = (dir, name) => {
        const file = path.join(out, name + '.bundle');
        if (fs.existsSync(file)) fs.unlinkSync(file);
        execFileSync('git', ['-C', dir, 'bundle', 'create', file, 'HEAD'], { stdio: 'inherit' });
        console.log(path.basename(out) + '/' + name + '.bundle', Math.round(fs.statSync(file).size / 1048576 * 10) / 10, 'MB');
    };
    // the runtime must be the submodule checked out at the commit the repository names (not the parent repository)
    const sdk = path.join(repo, 'sdk');
    const named = execFileSync('git', ['-C', repo, 'ls-tree', 'HEAD', 'sdk']).toString().split(/\s+/)[2];
    const top = execFileSync('git', ['-C', sdk, 'rev-parse', '--show-toplevel']).toString().trim();
    const head = execFileSync('git', ['-C', sdk, 'rev-parse', 'HEAD']).toString().trim();
    if (path.resolve(top) !== path.resolve(sdk) || head !== named) {
        console.error(`${sdk} is not checked out at ${named} (git submodule update --init sdk)`);
        process.exit(1);
    }
    const url = JSON.parse(fs.readFileSync(path.join(repo, 'launcher', 'game.json'), 'utf8')).repo;
    bundle(repo, path.basename(url, '.git'));
    bundle(sdk, 'XboxXBERecomp');
};
bundles(root, path.join(root, 'out', 'source-bundles'));
// (the folder is made even without the game's repository: package.json ships it either way; empty, the service downloads
// the source)
for (const [name, env] of [['source-bundles-auf', 'AUF_REPO'], ['source-bundles-eon', 'EON_REPO']]) {
    const out = path.join(root, 'out', name);
    fs.rmSync(out, { recursive: true, force: true });
    fs.mkdirSync(out, { recursive: true });
    if (process.env[env]) bundles(path.resolve(process.env[env]), out);
    else console.log(`${env} is not set: no source bundles in ${name} (its service downloads the source)`);
}
