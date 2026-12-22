// npm run deploy
// Builds the static site and pushes ONLY the contents of ./out to the
// `deploy` branch on GitHub. On the server, public_html tracks that branch:
//   git fetch origin deploy && git reset --hard origin/deploy
//
// The deploy branch holds build output only; it is rewritten (force-pushed)
// on every deploy, so never commit to it by hand.

const { execFileSync } = require('child_process')
const fs = require('fs')
const os = require('os')
const path = require('path')

const ROOT = path.resolve(__dirname, '..')
const OUT = path.join(ROOT, 'out')
const BRANCH = 'deploy'
const REMOTE = 'origin'

const run = (cmd, args, cwd = ROOT) => execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: process.platform === 'win32' && cmd === 'npm' })
const git = (args, cwd = ROOT) => run('git', args, cwd)

// 1. Build
run('npm', ['run', 'build'])
if (!fs.existsSync(path.join(OUT, 'index.html'))) {
    console.error('Build did not produce out/index.html — aborting.')
    process.exit(1)
}

// 2. Commit out/ to a fresh orphan branch in a temporary worktree
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'kanisasoft-deploy-'))
const tmpBranch = `deploy-tmp-${Date.now()}`
const source = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: ROOT }).toString().trim()

try {
    git(['worktree', 'add', '--detach', tmp])
    git(['checkout', '--orphan', tmpBranch], tmp)
    git(['rm', '-rf', '-q', '.'], tmp)
    fs.cpSync(OUT, tmp, { recursive: true })
    git(['add', '-A', '-f'], tmp)
    git(['commit', '-q', '-m', `Deploy build of ${source} (${new Date().toISOString()})`], tmp)

    // 3. Push (force: the deploy branch is build output, not history)
    git(['push', '-f', REMOTE, `HEAD:${BRANCH}`], tmp)
    console.log(`\nDeployed ${source} to ${REMOTE}/${BRANCH}.`)
    console.log('On the server (in public_html): git fetch origin deploy && git reset --hard origin/deploy')
} finally {
    try { git(['worktree', 'remove', '--force', tmp]) } catch {}
    try { git(['branch', '-D', tmpBranch]) } catch {}
}
