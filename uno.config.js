import { defineConfig, presetUno, presetIcons, presetWebFonts } from 'unocss'

import { BUTTON_ICON_NAMES } from './src/constants/buttonPresets.js'
import { MENU_ICON_NAMES } from './src/constants/menuIcons.js'

// Pug 점 표기법(div.class1.class2)에서 클래스 추출
const extractorPug = {
  name: 'pug',
  extract({ code }) {
    const result = new Set()
    const re = /(?:[a-zA-Z][\w-]*)?((?:\.[a-zA-Z][a-zA-Z0-9_-]*)+)/g
    let m
    while ((m = re.exec(code)) !== null) {
      m[1].split('.').filter(Boolean).forEach(cls => result.add(cls))
    }
    return result
  },
}

export default defineConfig({
  extractors: [extractorPug],
  // 동적 아이콘 클래스(:class="'i-lucide-' + name") 지원을 위해 큐레이션 목록만 safelist 등록
  safelist: [...MENU_ICON_NAMES, ...BUTTON_ICON_NAMES].map((n) => `i-lucide-${n}`),
  content: {
    pipeline: {
      include: [/\.(vue|pug|js|html)($|\?)/],
    },
  },
  presets: [
    presetUno(),
    presetIcons({
      scale: 1.2,
    }),
    presetWebFonts({
      fonts: {
        sans: 'Noto Sans KR',
      },
    }),
  ],
})