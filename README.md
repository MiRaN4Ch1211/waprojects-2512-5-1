# LiquidGlass v2 · Cosmic Photo Showcase

Демо-сайт інноваційних анімацій переключення фото на новій LiquidGlass v2 — рідке скло
у стилі Apple iOS 26 з космічно чорно-синьою / космічно блакитною палітрою та
підтримкою світлої та темної тем.

## Що тут є

- **5 ефектів переходу між фото:**
  1. **Liquid Morph** — SVG `feDisplacementMap` з анімованою `scale` для ефекту «ртуті»
  2. **Glass Wipe** — скляна шторка з власним specular highlight
  3. **Cosmic Portal** — радіальна скляна лінза + хроматична аберація
  4. **Refraction Slide** — слайд із 200px смугою рідкого скла на стику
  5. **Liquify Pixels** — пікселізація → дисторсія → новий кадр
- **4-шарова glass-структура** (filter → overlay → specular → content)
- **Космічний фон** з кількома nebula-шарами та canvas-зорепадом
- **Light / dark тема** + два акценти (Cosmic Blue / Cosmic Sky), збереження в `localStorage`
- **Авто-плей**, клавіатура (`←`/`→`, `Space`, `1–5`, `T`, `C`), свайпи на мобільному
- **0 залежностей** — чистий HTML / CSS / JS

## Запуск локально

```bash
python3 -m http.server 8000
# або будь-який інший статичний сервер
```

Далі відкрий <http://localhost:8000>.

## Структура

```
.
├── index.html          # розмітка + SVG-фільтри
├── styles/
│   ├── main.css        # токени, лейаут, секції, типографіка
│   └── glass.css       # glass-примітив + 5 переходів
├── js/
│   └── main.js         # тема, акцент, viewer, transitions, starfield
└── README.md
```

## Сумісність

Оптимально на **Chromium 121+**, **Safari 17+**, **Firefox 128+**. У браузерах без
`backdrop-filter` glass-картки автоматично замінюються на матовий фон.

`prefers-reduced-motion: reduce` повністю вимикає анімації.
