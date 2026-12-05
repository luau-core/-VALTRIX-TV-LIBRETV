import fs from 'node:fs';

function edit(path, changes) {
  let value = fs.readFileSync(path, 'utf8');
  for (const [from, to] of changes) {
    if (!value.includes(from)) throw new Error('No se encontró el texto esperado en ' + path + ': ' + from.slice(0, 70));
    value = value.replace(from, to);
  }
  fs.writeFileSync(path, value);
}

edit('src/components/header.tsx', [
  ['<Link href="/" aria-label="LibreTV 首页" className="flex items-center shrink-0">\n            {/* eslint-disable-next-line @next/next/no-img-element */}\n            <img src="/icons/icon-512.png" alt="LibreTV" className="w-7 h-7 rounded-lg" />\n          </Link>',
   '<Link href="/valtrix.html" aria-label="VALTRIX TV" className="flex items-center shrink-0"><span className="text-lg font-extrabold tracking-tight text-content">VΛLTRIX<span className="text-accent"> TV</span></span></Link>'],
  ['<HeaderLink href="/live" active={pathname === \'/live\'}>',
   '<HeaderLink href="/valtrix.html" active={pathname === \'/valtrix.html\'}>VALTRIX clásico</HeaderLink>\n            <HeaderLink href="/live" active={pathname === \'/live\'}>']
]);

edit('src/app/page.tsx', [
  ['<h1 className="text-4xl sm:text-5xl font-bold brand-gradient">LibreTV</h1>',
   '<h1 className="text-4xl sm:text-5xl font-bold brand-gradient">VALTRIX TV</h1>']
]);

edit('src/app/layout.tsx', [
  ["default: 'LibreTV - 免费在线视频搜索与观看平台',", "default: 'VALTRIX TV - Películas, series y streaming',"],
  ["template: '%s - LibreTV',", "template: '%s - VALTRIX TV',"],
  ["description:\n    'LibreTV 是一个免费的在线视频搜索平台，无广告、安全，提供来自多个视频源的内容搜索与观看服务，无需注册即可使用。',",
   "description: 'VALTRIX TV reúne un catálogo de películas y series y un buscador/reproductor online. Configura tus propias fuentes autorizadas.',"],
  ["<html lang=\"zh-CN\" suppressHydrationWarning>", "<html lang=\"es\" suppressHydrationWarning>"],
  ["themeColor: '#0b101a'", "themeColor: '#09040a'"]
]);

edit('src/app/manifest.ts', [
  ["name: 'LibreTV - 免费在线视频搜索与观看平台',", "name: 'VALTRIX TV',"],
  ["short_name: 'LibreTV',", "short_name: 'VALTRIX',"],
  ["description: '免费在线视频搜索与观看平台',", "description: 'Películas, series y reproductor online',"],
  ["theme_color: '#0b101a',", "theme_color: '#09040a',"]
]);

edit('src/app/globals.css', [
  ['--c-accent: 37 99 235;', '--c-accent: 215 31 51;'],
  ['--c-accent-hover: 29 78 216;', '--c-accent-hover: 185 28 48;'],
  ['--c-page: 11 16 26;', '--c-page: 9 4 10;'],
  ['--c-surface: 20 28 41;', '--c-surface: 21 10 13;'],
  ['--c-surface-raised: 20 28 41;', '--c-surface-raised: 21 10 13;'],
  ['--c-card: 13 20 31;', '--c-card: 17 7 11;'],
  ['--c-chip: 22 32 46;', '--c-chip: 33 16 21;'],
  ['--c-hover: 29 42 61;', '--c-hover: 48 20 28;'],
  ['--c-line: 34 48 69;', '--c-line: 58 25 32;'],
  ['--c-content: 230 242 255;', '--c-content: 247 237 237;'],
  ['--c-muted: 133 153 178;', '--c-muted: 183 157 161;'],
  ['--c-faint: 122 140 166;', '--c-faint: 166 137 143;'],
  ['--c-accent: 0 184 230;', '--c-accent: 225 35 57;'],
  ['--c-accent-hover: 51 214 255;', '--c-accent-hover: 255 66 86;'],
  ['--c-on-accent: 8 19 31;', '--c-on-accent: 255 255 255;'],
  ['background: linear-gradient(to right, #00ccff, #ff3c78);', 'background: linear-gradient(to right, #d71f33, #ff4256);']
]);
