# Capybara House Тернопіль

Лендінг українською для продажу та оренди капібар у Тернополі на вул. Капібарова, 85. Сайт зберігає LiquidGlass motion design: рідке скло, SVG-рефракції, автоплей профілів і плавні переходи між фото.

## Що тут є

- **Вітрина капібар** з 6 профілями та фото.
- **5 motion-переходів між профілями:**
  1. **Lagoon Morph** — SVG `feDisplacementMap` з водяним морфом
  2. **Glass Wipe** — скляна шторка зі specular highlight
  3. **Spa Portal** — радіальна ripple-лінза
  4. **River Slide** — рефракційний слайд
  5. **Mango Liquify** — пікселізація → liquify-blur → новий профіль
- **Продаж:** Starter Capy, Family Duo, Care Concierge та індивідуальний підбір.
- **Оренда:** фотосесії, Reels, свята, бренд-активації, доглядач і безпечна логістика.
- **Контакти:** Тернопіль, вул. Капібарова, 85; `hello@capybara-house.ua`.
- **0 залежностей** — чистий HTML / CSS / JS.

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
