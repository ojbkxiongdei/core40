import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { basename } from 'node:path'

const asData = (file, type) => 'data:' + type + ';base64,' + readFileSync('dist/' + file).toString('base64')
const text = (path) => readFileSync(path, 'utf8')
const libs = ['react', 'react-dom', 'scheduler', 'lucide-react', '@fontsource/barlow-condensed']
const licenses = libs.map((name) => name + '\n' + text('node_modules/' + name + '/LICENSE')).join('\n\n')
writeFileSync('dist/THIRD_PARTY_LICENSES.txt', licenses)

// 普通站点用独立的静态文件。另生成一个把字体和照片全部内嵌的本地版本。
const images = Object.fromEntries(
  readdirSync('dist/images')
    .filter((file) => file.endsWith('.webp'))
    .map((file) => [basename(file, '.webp'), asData('images/' + file, 'image/webp')]),
)
const html = text('dist/index.html')
  .replace('./mark.svg', asData('mark.svg', 'image/svg+xml'))
  .replace(/<link rel="stylesheet"[^>]*href="(.+?\.css)"[^>]*>/g, (_, file) => {
    const css = text('dist/' + file).replace(
      /url\(\.\/([^)]+?\.(woff2?))\)/g,
      (_, font, format) => 'url(' + asData('assets/' + font, 'font/' + format) + ')',
    )
    return '<style>' + css + '</style>'
  })
  .replace(/<script type="module"[^>]*src="(.+?\.js)"><\/script>/, (_, file) => {
    const js = text('dist/' + file).replace(/<\/script/gi, '<\\/script')
    return (
      '<script type="application/json" id="embedded-images">' +
      JSON.stringify(images) +
      '</script>\n<script type="module">' +
      js +
      '</script>'
    )
  })
  .replace('</body>', () => '<!--\n' + licenses.replaceAll('-->', '-- >') + '\n-->\n</body>')

if (!html.includes('id="embedded-images"') || html.includes('./assets/'))
  throw new Error('单文件打包失败，检查 Vite 输出。')
writeFileSync('dist/CORE40.html', html)
