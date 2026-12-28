/* 构建后处理（GitHub Pages 专用）
   ------------------------------------------------------------
   GitHub Pages 没有 Netlify 的 redirects 规则，而本站 vue-router
   用的是 history 模式。二级路径（/data、/trade/TJ-B-2601）直接打开
   或刷新时，Pages 找不到对应文件会返回 404 —— 它把 404.html 的
   内容原样吐出来，所以把 index.html 复制成 404.html，就可以让
   这些路径回落到前端路由，行为和 Netlify 下的 fallback 一致。

   .nojekyll 让 Pages 跳过 Jekyll 处理，避免下划线开头的文件被吞。 */
import { copyFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve(process.cwd(), 'dist')

try {
  copyFileSync(resolve(dist, 'index.html'), resolve(dist, '404.html'))
  writeFileSync(resolve(dist, '.nojekyll'), '')
  console.log('postbuild: 404.html / .nojekyll 已生成')
} catch (e) {
  console.error('postbuild 失败：' + e.message)
  process.exit(1)
}
