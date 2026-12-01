import {execFileSync} from 'node:child_process'
import {
  cpSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs'
import {join} from 'node:path'

const outDir = join('dist', 'itch')
const zipPath = join('dist', 'can-you-stop-them-itch.zip')
const exclude = new Set([
  'drill.html',
  'daily.html',
  'campaign.html',
  'bridge.js',
  'bridge.js.map',
])

rmSync(outDir, {recursive: true, force: true})
mkdirSync(outDir, {recursive: true})

cpSync('public', outDir, {
  recursive: true,
  filter: src => {
    const name = src.split(/[\\/]/).pop() ?? ''
    return !exclude.has(name)
  },
})

const indexPath = join(outDir, 'index.html')
const html = readFileSync(indexPath, 'utf8')
  .replace(' data-platform="reddit"', '')
  .replace('<script type="module" src="./bridge.js"></script>\n', '')
  .replace('<script type="module" src="./bridge.js"></script>\r\n', '')
writeFileSync(indexPath, html, 'utf8')

rmSync(zipPath, {force: true})
if (process.platform === 'win32') {
  execFileSync(
    'powershell',
    [
      '-NoProfile',
      '-Command',
      `Compress-Archive -Path '${join(outDir, '*')}' -DestinationPath '${zipPath}' -Force`,
    ],
    {stdio: 'inherit'},
  )
} else {
  execFileSync('zip', ['-r', join('..', 'can-you-stop-them-itch.zip'), '.'], {
    cwd: outDir,
    stdio: 'inherit',
  })
}

console.log(`Built itch.io package: ${zipPath}`)
