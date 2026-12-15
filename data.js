// Данные каталога Стокдекор. Источники: sanmarco-vernici.ru, ru.san-marco.com и kraskibrizmoscow.ru.
// Изображения — локальные ассеты в assets/.

const products = [
  {
    "slug": "maggiore-bianco",
    "name": "Maggiore bianco",
    "header": "Краска Maggiore San Marco 1 класс 10л/4л/1л",
    "priceFrom": 2390,
    "prices": [
      {
        "pack": "10 л",
        "price": 16190
      },
      {
        "pack": "4 л",
        "price": 7290
      },
      {
        "pack": "1 л",
        "price": 2390
      }
    ],
    "consumption": "8–10 м² на литр",
    "features": [
      "Выдерживает 10 000+ циклов мойки",
      "Защита от плесени и грибка",
      "Для влажных помещений и балконов"
    ],
    "description": "Суперстойкая акриловая краска San Marco Maggiore образует защитную плёнку, устойчивую к химическим и механическим воздействиям. Она относится к 1 классу стойкости к влажной уборке (более 10 000 циклов) и подходит для самых нагруженных поверхностей, включая бетон, гаражи и балконы. Краска устойчива к влаге и перепадам температур. Приезжайте в Artplay — заколеруем в любой цвет по вееру NCS и при необходимости выполним покраску нашими мастерами.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/maggiore.html",
    "gallery": [
      "assets/products/maggiore-bianco/gal-1.webp",
      "assets/products/maggiore-bianco/gal-2.webp",
      "assets/products/maggiore-bianco/gal-3.webp",
      "assets/products/maggiore-bianco/gal-4.webp",
      "assets/products/maggiore-bianco/gal-5.webp"
    ]
  },
  {
    "slug": "riviera-bianco",
    "name": "Riviera bianco",
    "header": "Краска Riviera San Marco для ванной 10л/4л/1л",
    "priceFrom": 2490,
    "prices": [
      {
        "pack": "10 л",
        "price": 16990
      },
      {
        "pack": "4 л",
        "price": 7890
      },
      {
        "pack": "1 л",
        "price": 2490
      }
    ],
    "consumption": "8–10 м² на литр",
    "features": [
      "Защита от плесени на годы",
      "Силоксан — отталкивает воду",
      "Выдерживает 10 000+ циклов мойки"
    ],
    "description": "Супермоющаяся краска San Marco Riviera специально разработана для помещений с высоким уровнем влажности. В её составе силоксан и защита от плесени, что делает её идеальной для ванных комнат, бассейнов и кухонь. Она имеет 1 класс стойкости к мокрому истиранию, обладает высокими водоотталкивающими свойствами и низкой загрязняемостью. В шоуруме Artplay можно заколеровать краску в любой цвет по вееру NCS и сразу обсудить покраску с нашими мастерами.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/riviera.html",
    "gallery": [
      "assets/products/riviera-bianco/gal-1.webp",
      "assets/products/riviera-bianco/gal-2.webp",
      "assets/products/riviera-bianco/gal-3.webp",
      "assets/products/riviera-bianco/gal-4.webp",
      "assets/products/riviera-bianco/gal-5.webp",
      "assets/products/riviera-bianco/gal-6.webp"
    ]
  },
  {
    "slug": "interofis-1-2",
    "name": "Interofis 1:2",
    "header": "Грунт-концентрат Interofis San Marco 4л/1л",
    "priceFrom": 890,
    "prices": [
      {
        "pack": "4 л",
        "price": 1490
      },
      {
        "pack": "1 л",
        "price": 890
      }
    ],
    "consumption": "готового раствора: 4 л — до 80 м², 1 л — до 20 м²",
    "features": [
      "Укрепляет рыхлые стены",
      "Улучшает сцепление краски",
      "Разводится водой 1:2"
    ],
    "description": "Грунт глубокого проникновения San Marco Interofis — это концентрат, который разводится водой в пропорции 1:2. Он укрепляет основание, обеспыливает поверхность и улучшает адгезию краски, а также снижает её расход. Расход готового раствора: 4 л — до 80 м², 1 л — до 20 м². Этот грунт — обязательный этап перед покраской для долговечного результата. В шоуруме Artplay поможем подобрать систему грунтов и при необходимости выполним все работы нашими мастерами.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/interofis.html",
    "gallery": [
      "assets/products/interofis-1-2.webp"
    ]
  },
  {
    "slug": "tintofis",
    "name": "Tintofis",
    "header": "Колеруемый грунт Tintofis San Marco 10л/4л/1л",
    "priceFrom": 1490,
    "prices": [
      {
        "pack": "10 л",
        "price": 8290
      },
      {
        "pack": "4 л",
        "price": 3790
      },
      {
        "pack": "1 л",
        "price": 1490
      }
    ],
    "consumption": "10 л — до 100 м², 4 л — до 40 м², 1 л — до 10 м²",
    "features": [
      "Идеальная цветовая подложка",
      "Снижает расход краски на 30%",
      "Колеровка в любой оттенок NCS"
    ],
    "description": "Колеруемый грунт San Marco Tintofis позволяет подготовить поверхность под декоративные покрытия, создав идеальную цветовую подложку. Он обеспечивает равномерное впитывание краски и позволяет сэкономить дорогостоящий декоративный материал. Грунт можно колеровать в любой цвет по вееру NCS. Расход: 10 л — до 100 м², 4 л — до 40 м², 1 л — до 10 м². Рекомендуем для использования под декоративные краски San Marco. В шоуруме Artplay заколеруем в любой цвет и при необходимости выполним отделку нашими мастерами.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/tintofis.html",
    "gallery": [
      "assets/products/tintofis.webp"
    ]
  },
  {
    "slug": "colorquarzprimer",
    "name": "ColorQuarzPrimer",
    "header": "Грунт ColorQuarzPrimer San Marco 10л/4л/1л",
    "priceFrom": 990,
    "prices": [
      {
        "pack": "10 л",
        "price": 7790
      },
      {
        "pack": "4 л",
        "price": 3490
      },
      {
        "pack": "1 л",
        "price": 990
      }
    ],
    "consumption": "10 л — до 60 м², 4 л — до 25 м², 1 л — до 10 м²",
    "features": [
      "Создаёт шероховатую поверхность",
      "Улучшает сцепление в 2 раза",
      "Идеален под декоративную штукатурку"
    ],
    "description": "Колеруемый грунт San Marco ColorQuarzPrimer с кварцевым наполнителем создаёт шероховатую поверхность, которая значительно улучшает адгезию фактурных покрытий. Он идеален для подготовки под декоративные штукатурки, увеличивает сцепление в разы и создаёт эффект «наждачной бумаги». Расход: 10 л — до 60 м², 4 л — до 25 м², 1 л — до 10 м². Для фактурных покрытий это лучший выбор. В шоуруме Artplay заколеруем в любой цвет по вееру NCS и выполним отделку нашими мастерами.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/colorquarzprimer.html",
    "gallery": [
      "assets/products/colorquarzprimer.webp"
    ]
  },
  {
    "slug": "acsil-compatto-14-bianco",
    "name": "Acsil Compatto 1,4 bianco",
    "header": "Штукатурка Acsil Compatto 1,4 San Marco 25кг/1кг",
    "priceFrom": 1090,
    "prices": [
      {
        "pack": "25 кг",
        "price": 11490
      },
      {
        "pack": "1 кг",
        "price": 1090
      }
    ],
    "consumption": "до 16 м² в два слоя (25 кг), до 0,6 м² (1 кг)",
    "features": [
      "Защита от плесени и водорослей",
      "Паропроницаемая — фасад дышит",
      "Фактура «шуба», гранулы 1,4 мм"
    ],
    "description": "Acsil Compatto 1,4 — акрил-силоксановая фасадная штукатурка с компактным эффектом и гранулами 1,4 мм. Предназначена для создания тонкослойных декоративных покрытий с зернистой фактурой «шуба». Обладает высокой паропроницаемостью, предотвращает возникновение плесени и грибка. Устойчива к щелочным воздействиям и атмосферным осадкам. В шоуруме Artplay заколеруем в любой цвет по вееру NCS и выполним отделку нашими мастерами.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/acsil-compatto.html",
    "gallery": [
      "assets/products/acsil-compatto-14-bianco/gal-1.webp",
      "assets/products/acsil-compatto-14-bianco/gal-2.webp",
      "assets/products/acsil-compatto-14-bianco/gal-3.webp"
    ]
  },
  {
    "slug": "cadoro-bianco",
    "name": "Cadoro Bianco",
    "header": "Краска Cadoro Bianco San Marco 1л/4л",
    "priceFrom": 6390,
    "prices": [
      {
        "pack": "1 л",
        "price": 6390
      },
      {
        "pack": "4 л",
        "price": 20890
      }
    ],
    "consumption": "5 м² в два слоя (1 л), 20 м² (4 л)",
    "features": [
      "Эффект жидкого шёлка",
      "140 оттенков по вееру NCS",
      "Игра света и тени на стенах"
    ],
    "description": "Cadoro Bianco — декоративная краска с эффектом классического муарового шёлка. Создаёт на стенах благородное мерцание и глубину, играет со светом и подчёркивает фактуру поверхности. Колеруется в 140 оттенков по вееру NCS. Идеальна для гостиных, спален, ресторанов и бутиков. В шоуруме Artplay можно увидеть выкрасы и заказать нанесение нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226776/cadoro",
    "gallery": [
      "assets/products/cadoro-bianco/gal-1.webp",
      "assets/products/cadoro-bianco/gal-2.webp",
      "assets/products/cadoro-bianco/gal-3.webp",
      "assets/products/cadoro-bianco/gal-5.webp",
      "assets/products/cadoro-bianco/gal-6.webp",
      "assets/products/cadoro-bianco/sanmarco-1.webp",
      "assets/products/cadoro-bianco/sanmarco-3.webp",
      "assets/products/cadoro-bianco/sanmarco-4.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226776/cadoro",
      "description": "CADORO - декоративное покрытие для внутренних работ с утонченным рисунком, подобным мягкому и переливчатому муаровому шелку. Материал воссоздает классические и современные эффекты в отделке помещений. CADORO, при простоте в использовании, дает возможность реализовать декоративные эффекты, различающиеся как техникой нанесения, так и поверхностью стен, отражающей свет под разными углами.",
      "specs": [
        {
          "label": "Инструменты",
          "value": "кисть, кельма из нержавеющей стали/ пластиковая"
        },
        {
          "label": "Расход",
          "value": "4-6 м²/л в два слоя"
        },
        {
          "label": "Слои",
          "value": "2"
        },
        {
          "label": "Разбавление (кисть)",
          "value": "полностью готов"
        },
        {
          "label": "Готовность",
          "value": "готов к использованию"
        },
        {
          "label": "Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Экологичность",
          "value": "Life Cycle Assessment"
        },
        {
          "label": "Качество воздуха",
          "value": "A+"
        }
      ],
      "tools": [
        "кисть",
        "кельма из нержавеющей стали/ пластиковая"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Наносится на подготовленное прочное основание."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: 2. Инструмент: кисть, кельма из нержавеющей стали/ пластиковая. Расход: 4-6 м²/л в два слоя. Разбавление (кисть): полностью готов."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/CADORO/Scheda%20sicurezza/RU_379_CADORO_20250922_103135.pdf"
        },
        {
          "title": "Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/CADORO/Scheda%20tecnica%20allegata/RU_379_cadoro_v001.pdf"
        }
      ],
      "photos": [
        "assets/products/cadoro-bianco/sanmarco-1.webp",
        "assets/products/cadoro-bianco/sanmarco-3.webp",
        "assets/products/cadoro-bianco/sanmarco-4.webp"
      ]
    },
    "swatches": [
      "cadoro"
    ]
  },
  {
    "slug": "cavenier-argento",
    "name": "Cavenier Argento",
    "header": "Краска Cavenier Argento San Marco 1л/4л",
    "priceFrom": 5390,
    "prices": [
      {
        "pack": "1 л",
        "price": 5390
      },
      {
        "pack": "4 л",
        "price": 20590
      }
    ],
    "consumption": "5 м² в два слоя (1 л), 20 м² (4 л)",
    "features": [
      "Кристально-перламутровый блеск",
      "Наносится одним слоем",
      "Подходит для неровных стен"
    ],
    "description": "Cavenier Argento — декоративная краска с фактурным перламутровым эффектом шёлка. Создаёт глубокую текстуру с серебристым свечением, которая меняется в зависимости от освещения. Подходит для акцентных стен в гостиных, спальнях и коммерческих интерьерах. В шоуруме Artplay можно увидеть выкрасы и заказать нанесение нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226891/cavenier",
    "gallery": [
      "assets/products/cavenier-argento/gal-1.webp",
      "assets/products/cavenier-argento/gal-2.webp",
      "assets/products/cavenier-argento/gal-3.webp",
      "assets/products/cavenier-argento/gal-5.webp",
      "assets/products/cavenier-argento/sanmarco-1.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226891/cavenier",
      "description": "CAVENIER - декоративное покрытие для внутренних работ, единственное в своем роде, очень легкое в использовании. Благодаря особой пастообразной консистенции материал прекрасно наносится, быстро и просто создается декоративный эффект, в том числе на неровных поверхностях. Его текстура характеризуется кристаллическим и перламутровым аспектом создаваемым совокупностью минеральных частиц. База серебро (argento) позволяет реализовать различные хроматические вариации от теплых тонов наиболее классических отделок до более темных тонов для современной интерпретации. Многочисленные декоративные эффекты, варьируемые в зависимости от техники нанесения, позволяют индивидуализировать любое помещение. CAVENIER не содержит формальдегидов и пластификаторов.",
      "specs": [
        {
          "label": "Инструменты",
          "value": "кельма из нержавеющей стали"
        },
        {
          "label": "Расход",
          "value": "6-10 м²/л на один слой"
        },
        {
          "label": "Слои",
          "value": "1-2"
        },
        {
          "label": "Разбавление (кельма)",
          "value": "готов к использованию"
        },
        {
          "label": "Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Экологичность",
          "value": "Life Cycle Assessment"
        },
        {
          "label": "Качество воздуха",
          "value": "A+"
        }
      ],
      "tools": [
        "кельма из нержавеющей стали"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Наносится на подготовленное прочное основание."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: 1-2. Инструмент: кельма из нержавеющей стали. Расход: 6-10 м²/л на один слой. Разбавление (кельма): готов к использованию."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/CAVENIER/Scheda%20sicurezza/RU_023_CAVENIER_20250922_103135.pdf"
        },
        {
          "title": "Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/CAVENIER/Scheda%20tecnica%20allegata/RU_023_cavenier_v001.pdf"
        }
      ],
      "photos": [
        "assets/products/cavenier-argento/sanmarco-1.webp"
      ]
    }
  },
  {
    "slug": "cadoro-velvet-argento",
    "name": "Cadoro Velvet Argento",
    "header": "Краска Cadoro Velvet Argento San Marco 1л/4л",
    "priceFrom": 3990,
    "prices": [
      {
        "pack": "1 л",
        "price": 3990
      },
      {
        "pack": "4 л",
        "price": 14890
      }
    ],
    "consumption": "5 м² в два слоя (1 л), 20 м² (4 л)",
    "features": [
      "Бархатистая поверхность",
      "Мягкое серебристое свечение",
      "Богатство полутеней"
    ],
    "description": "Cadoro Velvet Argento — декоративная краска с эффектом текстуры вельвета. Создаёт на стенах мягкую бархатистую поверхность с деликатным серебристым свечением. Идеальна для спален, гостиных и зон отдыха. В шоуруме Artplay можно увидеть выкрасы и заказать нанесение нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226810/cadoro-velvet",
    "gallery": [
      "assets/products/cadoro-velvet-argento/gal-1.webp",
      "assets/products/cadoro-velvet-argento/gal-2.webp",
      "assets/products/cadoro-velvet-argento/gal-3.webp",
      "assets/products/cadoro-velvet-argento/sanmarco-1.webp",
      "assets/products/cadoro-velvet-argento/sanmarco-3.webp",
      "assets/products/cadoro-velvet-argento/sanmarco-4.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226810/cadoro-velvet",
      "description": "Элегантное и изысканное декоративное покрытие, создает эффект отделки стен мягким вельветом, с богатством полутеней и мягкое на ощупь, преображает пространство в помещениях, выполненных, как в классическом, так и в современном стилях. Позволяет воплощать самые изысканные требования к декорации помещений, согласно фантазии и техники нанесения. Легко наносится на основы, предварительно подготовленные ДЕКОРФОНД код 3880019.",
      "specs": [
        {
          "label": "Инструменты",
          "value": "кисть, кельма из нержавеющей стали/ пластиковая"
        },
        {
          "label": "Расход",
          "value": "3-5 м²/л в два слоя"
        },
        {
          "label": "Слои",
          "value": "2"
        },
        {
          "label": "Разбавление (кисть)",
          "value": "полностью готов"
        },
        {
          "label": "Готовность",
          "value": "готов к использованию"
        },
        {
          "label": "Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Экологичность",
          "value": "Life Cycle Assessment"
        },
        {
          "label": "Качество воздуха",
          "value": "A+"
        }
      ],
      "tools": [
        "кисть",
        "кельма из нержавеющей стали/ пластиковая"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Легко наносится на основы, предварительно подготовленные Декорфонд 3880019."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: 2. Инструмент: кисть, кельма из нержавеющей стали/ пластиковая. Расход: 3-5 м²/л в два слоя. Разбавление (кисть): полностью готов."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/CADORO%20VELVET/Scheda%20sicurezza/RU_377_CADORO_VELVET_20250922_103135.pdf"
        },
        {
          "title": "Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/CADORO%20VELVET/Scheda%20tecnica%20allegata/RU_377_cadoro-velvet_v001.pdf"
        }
      ],
      "photos": [
        "assets/products/cadoro-velvet-argento/sanmarco-1.webp",
        "assets/products/cadoro-velvet-argento/sanmarco-3.webp",
        "assets/products/cadoro-velvet-argento/sanmarco-4.webp"
      ]
    },
    "swatches": [
      "cadoro-velvet"
    ]
  },
  {
    "slug": "marco-polo-luxury-argento",
    "name": "Marco Polo Luxury Argento",
    "header": "Краска Marco Polo Luxury Argento 1л/4л",
    "priceFrom": 4690,
    "prices": [
      {
        "pack": "1 л",
        "price": 4690
      },
      {
        "pack": "4 л",
        "price": 14890
      }
    ],
    "consumption": "5 м² (1 л), 20 м² (4 л)",
    "features": [
      "Тонкая текстура цветных металлов",
      "Меняется в течение дня",
      "Наносится кистью в один слой"
    ],
    "description": "Marco Polo Luxury Argento — декоративная краска с эффектом классического перламутрового песка. Создаёт на стенах лёгкое мерцание, напоминающее блеск натурального песка под солнцем. Идеальна для гостиных, спален и коммерческих интерьеров. В шоуруме Artplay можно увидеть выкрасы и заказать нанесение нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226871/marcopolo-luxury",
    "gallery": [
      "assets/products/marco-polo-luxury-argento/gal-1.webp",
      "assets/products/marco-polo-luxury-argento/gal-2.webp",
      "assets/products/marco-polo-luxury-argento/gal-3.webp",
      "assets/products/marco-polo-luxury-argento/gal-5.webp",
      "assets/products/marco-polo-luxury-argento/gal-6.webp",
      "assets/products/marco-polo-luxury-argento/sanmarco-1.webp",
      "assets/products/marco-polo-luxury-argento/sanmarco-3.webp",
      "assets/products/marco-polo-luxury-argento/sanmarco-4.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226871/marcopolo-luxury",
      "description": "MARCOPOLO LUXURY - декоративное покрытие для внутренних работ, позволяет создавать приятную и привлекательную среду для классического и современного дизайна, реализуя на поверхности престижную отделку с изысканной тонкой текстурой цветных металлов. Состав, обогащенный специальными пигментами, создает переливающиеся, в зависимости от угла падения солнечного света, поверхности, контрастирующие по степени блеска.Материал очень легко наносится, воплощая многообразные эстетические эффекты, с игрой света и его отражения, что в состоянии удовлетворить самые широкие творческие запросы. MARCOPOLO LUXURY сочетает в себе высокие эстетические и качественные показатели, учитывая динамические нагрузки, которым подвержены стены с течением времени.",
      "specs": [
        {
          "label": "Инструменты",
          "value": "кисть и губка"
        },
        {
          "label": "Расход",
          "value": "4-6 м²/л"
        },
        {
          "label": "Слои",
          "value": "1"
        },
        {
          "label": "Растворитель",
          "value": "вода"
        },
        {
          "label": "Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Экологичность",
          "value": "Life Cycle Assessment"
        },
        {
          "label": "Качество воздуха",
          "value": "A"
        }
      ],
      "tools": [
        "кисть",
        "губка"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Наносится на подготовленное прочное основание."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: 1. Инструмент: кисть и губка. Расход: 4-6 м²/л."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/MARCOPOLO%20LUXURY/Scheda%20tecnica%20allegata/RU_020_marcopolo-luxury_20240923.pdf"
        },
        {
          "title": "Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/MARCOPOLO%20LUXURY/Scheda%20sicurezza/RU_020_MARCOPOLO_LUXURY_20250923_093027.pdf"
        }
      ],
      "photos": [
        "assets/products/marco-polo-luxury-argento/sanmarco-1.webp",
        "assets/products/marco-polo-luxury-argento/sanmarco-3.webp",
        "assets/products/marco-polo-luxury-argento/sanmarco-4.webp"
      ]
    },
    "swatches": [
      "marcopolo-luxury"
    ]
  },
  {
    "slug": "venere",
    "name": "Venere",
    "header": "Краска Venere San Marco эффект замши 1л/4л",
    "priceFrom": 4290,
    "prices": [
      {
        "pack": "1 л",
        "price": 4290
      },
      {
        "pack": "4 л",
        "price": 15690
      }
    ],
    "consumption": "5 м² в два слоя (1 л), 20 м² (4 л)",
    "features": [
      "Тактильный эффект кожи",
      "Мягкая матовая игра света",
      "Идеальна для спальни и гостиной"
    ],
    "description": "Venere — декоративная краска с матовым эффектом «замша». Создаёт на стенах мягкую бархатистую поверхность, которая приятна на ощупь и благородно выглядит в интерьере. Идеальна для спален, гостиных и зон отдыха. В шоуруме Artplay можно увидеть выкрасы и заказать нанесение нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/venere.html",
    "gallery": [
      "assets/products/venere.webp"
    ]
  },
  {
    "slug": "velature-neutro",
    "name": "Velature Neutro",
    "header": "Покрытие Velature Neutro San Marco 1л/4л",
    "priceFrom": 3490,
    "prices": [
      {
        "pack": "1 л",
        "price": 3490
      },
      {
        "pack": "4 л",
        "price": 11990
      }
    ],
    "consumption": "до 20 м² (1 л), до 80 м² (4 л)",
    "features": [
      "Благородный винтажный налёт",
      "Защищает декоративное покрытие",
      "Для интерьеров прованс и лофт"
    ],
    "description": "Velature Neutro — лессирующее защитное покрытие с эффектом «старения». Создаёт на поверхности благородный винтажный налёт, подчёркивает фактуру и защищает декоративное покрытие. Наносится губкой, кистью или перчаткой. Идеально для интерьеров в стиле прованс, шебби-шик и лофт. В шоуруме Artplay можно увидеть выкрасы и заказать нанесение нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226772/velature",
    "gallery": [
      "assets/products/velature-neutro/gal-1.webp",
      "assets/products/velature-neutro/gal-2.webp",
      "assets/products/velature-neutro/gal-3.webp",
      "assets/products/velature-neutro/sanmarco-1.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226772/velature",
      "description": "VELATURE - защитное декоративное покрытие стен для внутренних и внешних работ, на основе силоксановых модифицированных полимеров и специальных добавок, делающих материал высоко воздухопроницаемым и водоотталкивающим, отлично защищающим фасады и устойчивым к вредным факторам окружающей среды. Использование VELATURE, нанесенного поверх SCUDOSIL RIEMPITIVO s. 052, или SCUDOSIL KP s. 050/051, или, в особенности, на DECORFOND 3880019 во внутренних помещениях позволяет получить цветовые эффекты, похожие на старинную штукатурку. VELATURE вместе с системой SCUDOSIL представляет собой инновационное решение проблем высокой влажности, альтернатива минеральным материалам, они позволяют получить приятные эстетические эффекты, при высочайшей устойчивости, без проблематики, свойственной материалам на базе извести или силикатов. VELATURE было создано в соответствии с Теорией Kuenzle, основывающейся на том, что штукатурки для фасадов должны соответствовать одновременно следующим параметрам: - Способность впитывать воду W 0,5 кг/м² за ^0.5 часа. - Сопротивление к распространению пара Sd 2 м. - Материал должен быть W x Sd 0,1 VELATURE предназначено для защиты и декорирования поверхностей стен зданий, представляющих архитектурный интерес, при реставрации в исторических центрах, в системе по оздоровлению и осушению стен, в которых желательно получение декоративного состаренного эффекта.",
      "specs": [
        {
          "label": "Инструменты",
          "value": "кисть, губка, тампон, лоскут/тряпка"
        },
        {
          "label": "Расход",
          "value": "15-20 м²л"
        },
        {
          "label": "Слои",
          "value": "1"
        },
        {
          "label": "Растворитель",
          "value": "вода"
        },
        {
          "label": "Разбавление (кисть)",
          "value": "70-100%"
        },
        {
          "label": "Разбавление (губка)",
          "value": "70-100%"
        },
        {
          "label": "Разбавление (тампон)",
          "value": "70-100%"
        },
        {
          "label": "Разбавление (ткань)",
          "value": "70-100%"
        },
        {
          "label": "Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Экологичность",
          "value": "Life Cycle Assessment"
        }
      ],
      "tools": [
        "кисть",
        "губка",
        "тампон",
        "лоскут/тряпка"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Наносится поверх Scudosil Riempitivo s. 052, Scudosil KP s. 050/051 или DecorFond 3880019."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: 1. Инструмент: кисть, губка, тампон, лоскут/тряпка. Расход: 15-20 м²л. Разбавление (кисть): 70-100%; Разбавление (губка): 70-100%; Разбавление (тампон): 70-100%; Разбавление (ткань): 70-100%."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/VELATURE/Scheda%20tecnica%20allegata/RU_383_velature_20240923.pdf"
        },
        {
          "title": "Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/VELATURE/Scheda%20sicurezza/RU_383_VELATURE_20251029_141041.pdf"
        }
      ],
      "photos": [
        "assets/products/velature-neutro/sanmarco-1.webp"
      ]
    }
  },
  {
    "slug": "muratore-bianco",
    "name": "Muratore bianco",
    "header": "Штукатурка Muratore bianco San Marco 1кг/25кг",
    "priceFrom": 1190,
    "prices": [
      {
        "pack": "1 кг",
        "price": 1190
      },
      {
        "pack": "25 кг",
        "price": 10590
      }
    ],
    "consumption": "до 0,8 м² в два слоя (1 кг), до 20 м² (25 кг)",
    "features": [
      "Скрывает неровности стен",
      "Для внутренних и наружных работ",
      "Устойчива к мытью и осадкам"
    ],
    "description": "Muratore bianco — среднезернистая декоративная акриловая штукатурка. Создаёт на стенах выразительную фактуру с лёгким рельефом. Подходит для внутренних и наружных работ. Обладает высокой паропроницаемостью и устойчивостью к атмосферным воздействиям. В шоуруме Artplay заколеруем в любой цвет по вееру NCS и выполним отделку нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://sanmarco-vernici.ru/muratore.html",
    "gallery": [
      "assets/products/muratore-bianco/gal-1.webp",
      "assets/products/muratore-bianco/gal-2.webp",
      "assets/products/muratore-bianco/gal-3.webp"
    ]
  },
  {
    "slug": "intonachino-minerale",
    "name": "Intonachino Minerale",
    "header": "Штукатурка Intonachino Minerale San Marco 25кг",
    "priceFrom": 12890,
    "prices": [
      {
        "pack": "25 кг",
        "price": 12890
      }
    ],
    "consumption": "до 18 м² в два слоя",
    "features": [
      "Эффект венецианских фасадов",
      "Регулирует влажность в доме",
      "На 100% натуральная известь"
    ],
    "description": "Intonachino Minerale — среднезернистая декоративная известковая штукатурка. Создаёт на стенах натуральную минеральную фактуру с мягким матовым финишем. Обладает высокой паропроницаемостью, регулирует влажность в помещении, предотвращает появление плесени. Идеальна для экологичных интерьеров. В шоуруме Artplay заколеруем в любой цвет по вееру NCS и выполним отделку нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226765/intonachino-minerale-grana-media",
    "gallery": [
      "assets/products/intonachino-minerale/gal-1.webp",
      "assets/products/intonachino-minerale/gal-2.webp",
      "assets/products/intonachino-minerale/gal-3.webp",
      "assets/products/intonachino-minerale/gal-4.webp",
      "assets/products/intonachino-minerale/gal-5.webp",
      "assets/products/intonachino-minerale/gal-6.webp",
      "assets/products/intonachino-minerale/sanmarco-1.webp",
      "assets/products/intonachino-minerale/sanmarco-2.webp",
      "assets/products/intonachino-minerale/sanmarco-6.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226765/intonachino-minerale-grana-media",
      "description": "INTONACHINO MINERALE GM - ИНТОНАКИНО МИНЕРАЛЕ ГМ - настенное покрытие для внешних и внутренних работ, на основе минеральных связующих веществ, которое позволяет добиться отделки очень подобной цветной штукатурке, которая представлена на фасадах зданий Венеции. Произведено в округе Veneto, где его применение основано на многолетнем опыте использования натуральных штукатурок в Венеции. INTONACHINO MINERALE - наносится слоем достаточно плотным, оказывая высокое сопротивление к атмосферным осадкам и обладает повышенной воздухопроницаемостью. Доступны две фракции: Grana Media 1,4 мм и Fine Grain 0,7 мм.",
      "specs": [
        {
          "label": "Grana media · Инструменты",
          "value": "пластиковая кельма,кельма из нержавеющей стали, губка"
        },
        {
          "label": "Grana media · Гранулометрия",
          "value": "1,4 мм"
        },
        {
          "label": "Grana media · Расход",
          "value": "1,7-1,9 кг/м²"
        },
        {
          "label": "Grana media · Слои",
          "value": "1"
        },
        {
          "label": "Grana media · Готовность",
          "value": "готов к использованию"
        },
        {
          "label": "Grana media · Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Grana media · Качество воздуха",
          "value": "A+"
        },
        {
          "label": "Fine grain · Инструменты",
          "value": "пластиковая кельма,кельма из нержавеющей стали, губка"
        },
        {
          "label": "Fine grain · Гранулометрия",
          "value": "0,7 мм"
        },
        {
          "label": "Fine grain · Расход",
          "value": "1,3-1,5 кг/м² на один слой"
        },
        {
          "label": "Fine grain · Слои",
          "value": "2"
        },
        {
          "label": "Fine grain · Готовность",
          "value": "готов к использованию"
        },
        {
          "label": "Fine grain · Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Fine grain · Экологичность",
          "value": "Life Cycle Assessment"
        },
        {
          "label": "Fine grain · Качество воздуха",
          "value": "A+"
        }
      ],
      "tools": [
        "пластиковая кельма",
        "кельма из нержавеющей стали",
        "губка"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Наносится на подготовленное прочное основание."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: 1. Инструмент: пластиковая кельма,кельма из нержавеющей стали, губка. Расход: 1,7-1,9 кг/м²."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Grana media — Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/INTONACHINO%20MINERALE%20grana%20media/Scheda%20tecnica%20allegata/RU_938_intonachino-minerale-grana-media_20240924.pdf"
        },
        {
          "title": "Grana media — Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/INTONACHINO%20MINERALE%20grana%20media/Scheda%20sicurezza/RU_938_INTONACHINO_MINERALE_GM_20251015_115044.pdf"
        },
        {
          "title": "Fine grain — Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/INTONACHINO%20MINERALE%20grana%20fine/Scheda%20tecnica%20allegata/RU_939_intonachino-minerale-grana-fine_20240924.pdf"
        },
        {
          "title": "Fine grain — Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/INTONACHINO%20MINERALE%20grana%20fine/Scheda%20sicurezza/RU_939_INTONACHINO_MINERALE_GF_20251015_115044.pdf"
        }
      ],
      "photos": [
        "assets/products/intonachino-minerale/sanmarco-1.webp",
        "assets/products/intonachino-minerale/sanmarco-2.webp",
        "assets/products/intonachino-minerale/sanmarco-6.webp"
      ]
    }
  },
  {
    "slug": "marmorino",
    "name": "Marmorino",
    "header": "Штукатурка Marmorino San Marco 25кг",
    "priceFrom": 13690,
    "prices": [
      {
        "pack": "25 кг",
        "price": 13690
      }
    ],
    "consumption": "до 20 м² в два слоя",
    "features": [
      "Эффект шлифованного камня",
      "Гладкая поверхность с блеском",
      "Легко полируется без сложного нанесения"
    ],
    "description": "Marmorino — мелкозернистая известковая штукатурка с эффектом полированного мрамора. Создаёт на стенах глубокую текстуру с мягкими переливами, напоминающую срез натурального камня. Обладает высокой паропроницаемостью и экологичностью. Идеальна для гостиных, холлов и коммерческих интерьеров. В шоуруме Artplay заколеруем в любой цвет по вееру NCS и выполним отделку нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226767/marmorino-classico",
    "gallery": [
      "assets/products/marmorino/gal-1.webp",
      "assets/products/marmorino/gal-2.webp",
      "assets/products/marmorino/gal-3.webp",
      "assets/products/marmorino/gal-4.webp",
      "assets/products/marmorino/gal-5.webp",
      "assets/products/marmorino/gal-6.webp",
      "assets/products/marmorino/sanmarco-3.webp",
      "assets/products/marmorino/sanmarco-4.webp",
      "assets/products/marmorino/sanmarco-5.webp",
      "assets/products/marmorino/sanmarco-7.webp",
      "assets/products/marmorino/sanmarco-8.webp",
      "assets/products/marmorino/sanmarco-9.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226767/marmorino-classico",
      "description": "MARMORINO CLASSICO настенное минеральное покрытие под мрамор для внутренних и внешних работ, на основе минеральных связующих веществ, позволяет получить декоративную отделку, схожую с античными штукатурками, применяемыми в Венецианских Палаццо. Материал предоставляет широчайшие возможности по декорированию, различаюшиеся характерными глянцевыми переливами и хроматическими эффектами, зависящими от техники нанесения и степени его полировки. MARMORINO CLASSICO создает на поверхности толстый слой, устойчивый к агрессивным атмосферным воздействиям и обладающий высокой паропроницаемостью. Материал особенно подходит для реставрационных работ в зданиях, представляющих историко-архитектурный интерес. Доступны варианты Marmorino Classico (0,7 мм) и Marmorino Fine (0,5 мм).",
      "specs": [
        {
          "label": "Classico · Инструменты",
          "value": "кельма из нержавеющей стали/пластиковая, губка"
        },
        {
          "label": "Classico · Гранулометрия",
          "value": "0,7 мм макс."
        },
        {
          "label": "Classico · Расход",
          "value": "2,5-3 кг/м² в 2 слоя"
        },
        {
          "label": "Classico · Слои",
          "value": "не менее 2 для основы"
        },
        {
          "label": "Classico · Готовность",
          "value": "готов к использованию"
        },
        {
          "label": "Classico · Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Classico · Экологичность",
          "value": "Life Cycle Assessment"
        },
        {
          "label": "Classico · Качество воздуха",
          "value": "A+"
        },
        {
          "label": "Fine · Инструменты",
          "value": "кельма пластиковая или из нержавеющей стали"
        },
        {
          "label": "Fine · Гранулометрия",
          "value": "0,5 мм макс."
        },
        {
          "label": "Fine · Расход",
          "value": "0,8-1 кг/м² в два слоя"
        },
        {
          "label": "Fine · Слои",
          "value": "не менее 2 для основы"
        },
        {
          "label": "Fine · Готовность",
          "value": "готов к использованию"
        },
        {
          "label": "Fine · Качество воздуха",
          "value": "A+"
        }
      ],
      "tools": [
        "кельма из нержавеющей стали/пластиковая",
        "губка"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Наносится на подготовленное минеральное основание."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: не менее 2 для основы. Инструмент: кельма из нержавеющей стали/пластиковая, губка. Расход: 2,5-3 кг/м² в 2 слоя."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Classico — Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/MARMORINO%20CLASSICO/Scheda%20sicurezza/RU_947_20220809_124500.PDF"
        },
        {
          "title": "Classico — Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/MARMORINO%20CLASSICO/Scheda%20tecnica%20allegata/RU_947_marmorino-classico_20240924.pdf"
        },
        {
          "title": "Fine — Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/MARMORINO%20FINE/Scheda%20sicurezza/RU_963_20221122_154501.PDF"
        },
        {
          "title": "Fine — Технический паспорт (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/MARMORINO%20FINE/Scheda%20tecnica%20allegata/RU_963_marmorino-fine_20240924.pdf"
        }
      ],
      "photos": [
        "assets/products/marmorino/sanmarco-3.webp",
        "assets/products/marmorino/sanmarco-4.webp",
        "assets/products/marmorino/sanmarco-5.webp",
        "assets/products/marmorino/sanmarco-7.webp",
        "assets/products/marmorino/sanmarco-8.webp",
        "assets/products/marmorino/sanmarco-9.webp"
      ]
    }
  },
  {
    "slug": "stucco-veneto",
    "name": "Stucco Veneto",
    "header": "Штукатурка Stucco Veneto San Marco 25кг/1кг",
    "priceFrom": 1290,
    "prices": [
      {
        "pack": "25 кг",
        "price": 14590
      },
      {
        "pack": "1 кг",
        "price": 1290
      }
    ],
    "consumption": "до 30 м² (25 кг), до 1,2 м² (1 кг)",
    "features": [
      "Эффект полированного мрамора",
      "Глубина и объём на стенах",
      "Наносится в 2–3 слоя"
    ],
    "description": "Stucco Veneto — венецианская штукатурка премиум-класса. Создаёт на стенах текстуру полированного итальянского мрамора с глубиной и объёмом. Наносится в 2–3 слоя шпателем или кельмой. Идеальна для гостиных, холлов, ресторанов и бутиков. В шоуруме Artplay заколеруем в любой цвет по вееру NCS и выполним отделку нашими мастерами с гарантией 1 год.",
    "category": "Материалы",
    "sourceUrl": "https://ru.san-marco.com/product/20226771/stucco-veneziano",
    "gallery": [
      "assets/products/stucco-veneto/gal-1.webp",
      "assets/products/stucco-veneto/gal-2.webp",
      "assets/products/stucco-veneto/gal-3.webp",
      "assets/products/stucco-veneto/gal-4.webp",
      "assets/products/stucco-veneto/gal-5.webp",
      "assets/products/stucco-veneto/gal-6.webp",
      "assets/products/stucco-veneto/sanmarco-1.webp",
      "assets/products/stucco-veneto/sanmarco-3.webp"
    ],
    "sanmarco": {
      "url": "https://ru.san-marco.com/product/20226771/stucco-veneziano",
      "description": "STUCCO VENEZIANO - это утонченное настенное покрытие для интерьера, которое позволяет добиться декоративной отделки, воссоздающей классическую технику глянцевания, внешний вид которой напоминает штукатурку античных зданий Венеции. По ниже следующим общим методам нанесения результаты всегда различны и характеризуются оттенками и эффектами, зависящими от способностей декоратора. STUCCO VENEZIANO хорошо наносится, как на ровные поверхности, так и на особенные архитектурные элементы такие как карнизы и колонны.",
      "specs": [
        {
          "label": "Инструменты",
          "value": "кельма из нержавеющей стали для разравнивания грунтовки и шпатель из нержавеющей стали для отделки"
        },
        {
          "label": "Слои",
          "value": "2 основы+1 финишное покрытие"
        },
        {
          "label": "Готовность",
          "value": "готов к использованию"
        },
        {
          "label": "Разбавление (шпатель)",
          "value": "полностью готов"
        },
        {
          "label": "Колеровка",
          "value": "По Колеровочной системе Marcromie"
        },
        {
          "label": "Экологичность",
          "value": "Life Cycle Assessment"
        }
      ],
      "tools": [
        "кельма из нержавеющей стали для разравнивания грунтовки",
        "шпатель из нержавеющей стали для отделки"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Наносится на ровные поверхности и архитектурные элементы: карнизы, колонны."
        },
        {
          "title": "Нанесение",
          "text": "Слоёв: 2 основы+1 финишное покрытие. Инструмент: кельма из нержавеющей стали для разравнивания грунтовки и шпатель из нержавеющей стали для отделки. Разбавление (шпатель): полностью готов."
        },
        {
          "title": "Колеровка",
          "text": "По Колеровочной системе Marcromie."
        }
      ],
      "docs": [
        {
          "title": "Паспорт безопасности (PDF)",
          "url": "https://newpim.san-marco.com/SMG/Allegati/San%20Marco/STUCCO%20VENEZIANO/Scheda%20sicurezza/RU_943_STUCCO_VENEZIANO_20250923_092043.pdf"
        }
      ],
      "photos": [
        "assets/products/stucco-veneto/sanmarco-1.webp",
        "assets/products/stucco-veneto/sanmarco-3.webp"
      ]
    }
  }
];

const effects = [
  {
    "id": "sm-379-379-stucco-veneziano",
    "number": "379",
    "title": "379 Stucco Veneziano",
    "family": "Венецианские",
    "intro": "Классическая венецианская штукатурка Stucco Veneziano: первый слой кельмой заполняет поверхность, второй наносят в хаотичных направлениях — след кельмы и формирует рисунок, поэтому однонаправленных движений избегают. Третий слой добавляют для большей глубины. Грунт-краска Colore колеруется в цвет финиша, а защитный воск La lucentezza наносят кельмой или войлочным полотенцем.",
    "tools": [
      "Шпатель PAVAN венецианский 80 мм"
    ],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Colore наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore",
        "materialSlug": null
      },
      {
        "text": "Наносим венецианскую штукатурку Stucco Veneziano. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой после высыхания первого наносят кельмой или шпателем в хаотичных направлениях. Важно не допускать однонаправленных движений, так как след от кельмы будет формировать рисунок фактуры. Допускается нанесение третьего слоя для получения большей глубины рисунка.",
        "materialName": "Stucco Veneziano",
        "materialSlug": "stucco-veneto"
      },
      {
        "text": "Рекомендуется использование защитного воска La lucentezza для усиленной защите мокрой уборке. Наносится кельмой или войлочным полотенцем в 1 слой.",
        "materialName": "La lucentezza",
        "materialSlug": null
      }
    ],
    "tags": [
      "венецианская",
      "гладкое",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/379-stucco-veneziano.html",
    "mainLocal": "assets/effects/sm-379-379-stucco-veneziano/main.webp",
    "interiorLocal": [
      "assets/effects/sm-379-379-stucco-veneziano/interior-1.webp",
      "assets/effects/sm-379-379-stucco-veneziano/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore в цвет финиша, 1 слой, валик",
      "layers": "2–3 слоя: Colore → Stucco Veneziano → воск La lucentezza",
      "finish": "под защитным воском La lucentezza",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-379-379-stucco-veneziano/main.webp",
      "assets/effects/sm-379-379-stucco-veneziano/interior-1.webp",
      "assets/effects/sm-379-379-stucco-veneziano/interior-2.webp"
    ]
  },
  {
    "id": "sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70",
    "number": "301",
    "title": "301 Intonachino Minerale T511 + Velature A642 - 70%",
    "family": "Камень и минералы",
    "intro": "Известковая штукатурка Intonachino minerale ложится в два слоя, рисунок формируется уже при нанесении; затем по высохшей поверхности губкой проходят лессирующий состав Velature. Получается минеральная, слегка неоднородная плоскость с глубиной цвета. Основание — грунт глубокого проникновения Color Quarz Primer в один слой; работа ведётся кельмой PAVAN 803.",
    "tools": [
      "Кельма PAVAN 803 нерж. 240*100 с деревянной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Наносим известковую штукатурку Intonachino minerale в два слоя, создавая рисунок. Поверхностное высыхание при 25° и 65% влажности происходит через 2-3 часа, нанесение следующего слоя – не ранее, чем через 6 часов",
        "materialName": "Intonachino minerale",
        "materialSlug": "intonachino-minerale"
      },
      {
        "text": "Лессирующий состав Velature. Наносят губкой по высохшему предыдущему слою для создания декоративного эффекта.",
        "materialName": "Velature",
        "materialSlug": "velature-neutro"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70.html",
    "mainLocal": "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/main.webp",
    "interiorLocal": [
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/interior-1.webp",
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Intonachino minerale (2 слоя) → Velature",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/main.webp",
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/interior-1.webp",
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/interior-2.webp"
    ]
  },
  {
    "id": "sm-339-339-stucco-veneziano",
    "number": "339",
    "title": "339 Stucco Veneziano",
    "family": "Венецианские",
    "intro": "Stucco Veneziano в паре с грунт-краской Base: первый слой кельмой заполняет плоскость, второй ведут шпателем или кельмой в разных направлениях, оставляя характерные следы. Для глубины рисунка допускается третий слой. Финиш закрепляют воском Cera Di Veneziano — его наносят кельмой или войлочным полотенцем в один слой.",
    "tools": [
      "Шпатель PAVAN венецианский 120 мм"
    ],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Base наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Base",
        "materialSlug": null
      },
      {
        "text": "Наносим венецианскую штукатурку Stucco Veneziano. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой после высыхания первого наносят кельмой или шпателем в хаотичных направлениях. Важно не допускать однонаправленных движений, так как след от кельмы будет формировать рисунок фактуры. Допускается нанесение третьего слоя для получения большей глубины рисунка.",
        "materialName": "Stucco Veneziano",
        "materialSlug": "stucco-veneto"
      },
      {
        "text": "Рекомендуется использование защитного воска Cera Di Veneziano для усиленной защите мокрой уборке. Наносится кельмой или войлочным полотенцем в 1 слой.",
        "materialName": "Cera Di Veneziano",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/339-stucco-veneziano.html",
    "mainLocal": "assets/effects/sm-339-339-stucco-veneziano/main.webp",
    "interiorLocal": [
      "assets/effects/sm-339-339-stucco-veneziano/interior-1.webp",
      "assets/effects/sm-339-339-stucco-veneziano/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Base в цвет финиша, 1 слой",
      "layers": "2–3 слоя: Base → Stucco Veneziano → воск Cera Di Veneziano",
      "finish": "под защитным воском Cera Di Veneziano",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-339-339-stucco-veneziano/main.webp",
      "assets/effects/sm-339-339-stucco-veneziano/interior-1.webp",
      "assets/effects/sm-339-339-stucco-veneziano/interior-2.webp"
    ]
  },
  {
    "id": "sm-299-299-marmo-antico-119y---velature-a641-50",
    "number": "299",
    "title": "299 Marmo Antico 119Y + Velature A641-50%",
    "family": "Камень и минералы",
    "intro": "Marmo Antico даёт каменную фактуру: два слоя кельмой, на втором по сырому материалу проводят ребром кельмы, а затем приглаживают плоскость. Завершает композицию Velature — лессировку наносят губкой в технике патинирования, подбирая оттенок. Основание — Color Quarz Primer в один слой, нанесённый валиком.",
    "tools": [
      "Кельма PAVAN 844 нерж. 200*80 с резиновой ручкой box \"Золото Венеции\""
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Marmo Antico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. На втором слое по сырому материалу проводят ребром кельмы, а затем слой приглаживают.",
        "materialName": "Marmo Antico",
        "materialSlug": null
      },
      {
        "text": "При помощи губки нанести лессирующий состав Velature в выбранном цвете, пользуясь техникой патинирования.",
        "materialName": "губки",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/299-marmo-antico-119y---velature-a641-50.html",
    "mainLocal": "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/main.webp",
    "interiorLocal": [
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/interior-1.webp",
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmo Antico (2 слоя) → Velature",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/main.webp",
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/interior-1.webp",
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/interior-2.webp"
    ]
  },
  {
    "id": "sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza",
    "number": "304",
    "title": "304 Marmorino Classico T505 + Marmorino Classico T505-90% + Velature (база)",
    "family": "Венецианские",
    "intro": "Marmorino Classico наносят кельмой в два слоя: первый однородно закрывает плоскость, второй идёт участками со вторым оттенком и формирует рисунок. Сверху — Велатура, разведённая водой и нанесённая губкой или кистью хаотичными мазками. Основание — ColorQuarzPrimer с кварцевым наполнителем в один слой.",
    "tools": [
      "Кельма PAVAN 894 нерж. 200*80 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунтовка глубокого проникновения с кварцевым наполнителем ColorQuarzPrimer. Наносится валиком в один слой. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "ColorQuarzPrimer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Наносим известковую штукатурку Marmorino Classico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, добавляя второй оттенок и создавая рисунок.",
        "materialName": "Marmorino Classico",
        "materialSlug": "marmorino"
      },
      {
        "text": "Наносим декоративное покрытие Велатура в выбранном цвете. Материал разбавляется водой от 70 до 100%, наносится при помощи губки или кисти хаотичными мазками.",
        "materialName": "Велатура",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza.html",
    "mainLocal": "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/main.webp",
    "interiorLocal": [
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/interior-1.webp",
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/interior-2.webp"
    ],
    "specs": {
      "base": "Грунтовка глубокого проникновения ColorQuarzPrimer, 1 слой",
      "layers": "2 слоя: ColorQuarzPrimer → Marmorino Classico (2 слоя) → Велатура",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/main.webp",
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/interior-1.webp",
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/interior-2.webp"
    ]
  },
  {
    "id": "sm-302-302-rilievo---cadoro-0617",
    "number": "302",
    "title": "302 Rilievo + Cadoro 0617",
    "family": "Металл и перламутр",
    "intro": "Рильево кладут кельмой в один-два слоя хаотичными мазками — так складывается неровный каменный рисунок. По высохшей поверхности губкой проходят краску Cadoro в технике патинирования, и она проявляет рельеф цветом. Основание — Color Quarz Primer; между слоями штукатурки выдерживают технологические паузы.",
    "tools": [
      "Шпатель PAVAN венецианский 100 мм"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Рильево наносится кельмой в 1 -2 слоя хаотичными мазками. Формируется неровный, каменный рисунок. Поверхностное высыхание: 6 часов, нанесение последующих слоев через 24 часа",
        "materialName": "Рильево",
        "materialSlug": null
      },
      {
        "text": "При помощи губки нанести краску Cadoro в выбранном цвете, пользуясь техникой патинирования.",
        "materialName": "губки",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/302-rilievo---cadoro-0617.html",
    "mainLocal": "assets/effects/sm-302-302-rilievo---cadoro-0617/main.webp",
    "interiorLocal": [
      "assets/effects/sm-302-302-rilievo---cadoro-0617/interior-1.webp",
      "assets/effects/sm-302-302-rilievo---cadoro-0617/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "1–2 слоя: Color Quarz Primer → Рильево → Cadoro (патинирование)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-302-302-rilievo---cadoro-0617/main.webp",
      "assets/effects/sm-302-302-rilievo---cadoro-0617/interior-1.webp",
      "assets/effects/sm-302-302-rilievo---cadoro-0617/interior-2.webp"
    ],
    "swatches": [
      "cadoro"
    ]
  },
  {
    "id": "sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120",
    "number": "298",
    "title": "298 Marcopolo Luxury (Oro Zecchino) +Concret Art C124 + С120",
    "family": "Металл и перламутр",
    "intro": "Сначала кистью хаотичными мазками наносят Marcopolo luxury — именно этот слой даёт золотое сияние изнутри, и его можно положить не на всю стену, а на выбранные участки. Сверху кельмой идут Concret Art в выбранных цветах, создавая фактурный рисунок. Основание — Color Quarz Primer в один слой.",
    "tools": [
      "Кельма PAVAN 844 нерж. 200*80 с резиновой ручкой box \"Золото Венеции\""
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Наносим декоративное покрытие Marcopolo luxury в выбранном цвете. Материал наносится при помощи кисти хаотичными мазками. Для сокращения расхода материала, краску можно нанести не на всю стену, а на выбранные участки. Именно она дает золотое сияние изнутри.",
        "materialName": "Marcopolo luxury",
        "materialSlug": "marco-polo-luxury-argento"
      },
      {
        "text": "Фактурная штукатурка Concret Art,в выбранных цветах наносится кельмой участками, создавая рисунок.",
        "materialName": "Concret Art",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120.html",
    "mainLocal": "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/main.webp",
    "interiorLocal": [
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/interior-1.webp",
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "3 этапа: Color Quarz Primer → Marcopolo luxury → Concret Art",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/main.webp",
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/interior-1.webp",
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/interior-2.webp"
    ],
    "swatches": [
      "marcopolo-luxury"
    ]
  },
  {
    "id": "sm-297-297-concret-art-c140---baza",
    "number": "297",
    "title": "297 Concret Art C140 + база",
    "family": "Авторские",
    "intro": "Concret Art укладывают кельмой в два слоя: первый однородно закрывает поверхность, второй наносят участками, создавая рисунок, и вводят второй выбранный цвет. Поверхность читается как бетон с цветовыми переливами. Основание — Color Quarz Primer глубокого проникновения в один слой.",
    "tools": [
      "Кельма PAVAN 894 нерж. 200*80 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Concret Art. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, создавая рисунок. На втором слое так же добавляется второй выбранный цвет.",
        "materialName": "Concret Art",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/297-concret-art-c140---baza.html",
    "mainLocal": "assets/effects/sm-297-297-concret-art-c140---baza/main.webp",
    "interiorLocal": [
      "assets/effects/sm-297-297-concret-art-c140---baza/interior-1.webp",
      "assets/effects/sm-297-297-concret-art-c140---baza/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Concret Art (второй слой со вторым цветом)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-297-297-concret-art-c140---baza/main.webp",
      "assets/effects/sm-297-297-concret-art-c140---baza/interior-1.webp",
      "assets/effects/sm-297-297-concret-art-c140---baza/interior-2.webp"
    ]
  },
  {
    "id": "sm-296-296-fenice-t647---t617---baza",
    "number": "296",
    "title": "296 Fenice T647 + T617 + база",
    "family": "Авторские",
    "intro": "Fenice — венецианская штукатурка, которую наносят шпателем или кельмой в два-три слоя и заглаживают до глянцевого блеска. Тон и глубина зависят от числа слоёв и движения инструмента. Основание — Color Quarz Primer в один слой; между слоями штукатурки нужны технологические паузы.",
    "tools": [
      "Шпатель нержавеющий пластик. ручка Pennelli TIGRE"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Венецианскую штукатурку Fenice нанести при помощи шпателя или кельмы в 2 - 3 слоя, заглаживая до глянцевого блеска. Поверхностное высыхание: 6 часов, нанесение последующих слоев через 24 часа",
        "materialName": "Fenice",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/296-fenice-t647---t617---baza.html",
    "mainLocal": "assets/effects/sm-296-296-fenice-t647---t617---baza/main.webp",
    "interiorLocal": [
      "assets/effects/sm-296-296-fenice-t647---t617---baza/interior-1.webp",
      "assets/effects/sm-296-296-fenice-t647---t617---baza/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2–3 слоя: Color Quarz Primer → Fenice",
      "finish": "глянцевая, заглаживание до блеска",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-296-296-fenice-t647---t617---baza/main.webp",
      "assets/effects/sm-296-296-fenice-t647---t617---baza/interior-1.webp",
      "assets/effects/sm-296-296-fenice-t647---t617---baza/interior-2.webp"
    ]
  },
  {
    "id": "sm-293-293-marmo-antico---cadoro-velvet-baza",
    "number": "293",
    "title": "293 Marmo Antico + Cadoro Velvet база",
    "family": "Бархат и замша",
    "intro": "Marmo Antico даёт каменную основу: два слоя кельмой, на втором по сырому проводят ребром кельмы и приглаживают. Сверху губкой наносят Cadoro Velvet в технике патинирования — покрытие смягчает рисунок и добавляет бархатистую глубину. Основание — Color Quarz Primer в один слой.",
    "tools": [
      "Кельма PAVAN 894 нерж. 200*80 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Marmo Antico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. На втором слое по сырому материалу проводят ребром кельмы, а затем слой приглаживают.",
        "materialName": "Marmo Antico",
        "materialSlug": null
      },
      {
        "text": "При помощи губки нанести краску Cadoro Velvet в выбранном цвете, пользуясь техникой патинирования.",
        "materialName": "губки",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/293-marmo-antico---cadoro-velvet-baza.html",
    "mainLocal": "assets/effects/sm-293-293-marmo-antico---cadoro-velvet-baza/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmo Antico → Cadoro Velvet (патинирование)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-293-293-marmo-antico---cadoro-velvet-baza/main.webp",
      "assets/effects/sm-293-293-marmo-antico---cadoro-velvet-baza/extra-1.webp",
      "assets/effects/sm-293-293-marmo-antico---cadoro-velvet-baza/extra-2.webp",
      "assets/effects/sm-293-293-marmo-antico---cadoro-velvet-baza/extra-3.webp"
    ],
    "swatches": [
      "cadoro-velvet"
    ]
  },
  {
    "id": "sm-281-281-intonachino-minerale-t516-t524",
    "number": "281",
    "title": "281 Intonachino Minerale T516+T524",
    "family": "Камень и минералы",
    "intro": "Intonachino Minerale G.F. наносят кельмой в два слоя: первый однородно заполняет плоскость, второй идёт участками со вторым оттенком и формирует рисунок. Поверхность остаётся минеральной, с мягкой неоднородностью цвета. Основание — Color Quarz Primer глубокого проникновения.",
    "tools": [
      "Кельма PAVAN 894 нерж. 240*100 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Intonachino Minerale G.F.. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, добавляя второй оттенок и создавая рисунок.",
        "materialName": "Intonachino Minerale G.F.",
        "materialSlug": "intonachino-minerale"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/281-intonachino-minerale-t516-t524.html",
    "mainLocal": "assets/effects/sm-281-281-intonachino-minerale-t516-t524/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Intonachino Minerale G.F. (второй слой со вторым оттенком)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-281-281-intonachino-minerale-t516-t524/main.webp",
      "assets/effects/sm-281-281-intonachino-minerale-t516-t524/extra-3.webp"
    ]
  },
  {
    "id": "sm-200-200",
    "number": "200",
    "title": "200 Rilievo + Cadoro Velvet 0507 + Marcopolo Luxury alluminio",
    "family": "Бархат и замша",
    "intro": "Здесь три слоя работают на глубину: Рильево кельмой создаёт неровный каменный рисунок, Cadoro губкой патинирует его, а Marcopolo luxury губкой или кистью добавляет мягкое свечение. Каждый слой наносят по высохшему предыдущему. Основание — Color Quarz Primer в один слой.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Рильево наносится кельмой в 1 -2 слоя хаотичными мазками. Формируется неровный, каменный рисунок. Поверхностное высыхание: 6 часов, нанесение последующих слоев через 24 часа",
        "materialName": "Рильево",
        "materialSlug": null
      },
      {
        "text": "При помощи губки нанести краску Cadoro в выбранном цвете, пользуясь техникой патинирования.",
        "materialName": "губки",
        "materialSlug": null
      },
      {
        "text": "При помощи губки или кисти нанести краску Marcopolo luxury в выбранном цвете, пользуясь техникой патинирования.",
        "materialName": "губки",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/200.html",
    "mainLocal": "assets/effects/sm-200-200/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "3 слоя: Color Quarz Primer → Рильево → Cadoro → Marcopolo luxury",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-200-200/main.webp",
      "assets/effects/sm-200-200/extra-1.webp",
      "assets/effects/sm-200-200/extra-2.webp",
      "assets/effects/sm-200-200/extra-3.webp"
    ],
    "swatches": [
      "cadoro-velvet",
      "cadoro",
      "marcopolo-luxury"
    ]
  },
  {
    "id": "sm-278-278-intonachino-minerale-t515---velature-a641-70",
    "number": "278",
    "title": "156 Intonachino Minerale база + Velature A642",
    "family": "Камень и минералы",
    "intro": "Известковая Intonachino Minerale G.F. ложится в два слоя, второй создаёт рисунок участками, без добавления второго цвета. По высохшей поверхности губкой проходят Velatura — он проявляет фактуру и даёт дополнительную защиту. Основание — Color Quarz Primer в один слой; работа ведётся кельмой.",
    "tools": [
      "Кельма PAVAN 824 нерж. 200*80 с резиновой ручкой box"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Intonachino Minerale G.F.. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, создавая рисунок.",
        "materialName": "Intonachino Minerale G.F.",
        "materialSlug": "intonachino-minerale"
      },
      {
        "text": "Лессирующий состав Velatura. Наносят губкой по высохшему предыдущему слою для создания декоративного эффекта и дополнительной защиты материала.",
        "materialName": "Velatura",
        "materialSlug": "velature-neutro"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/278-intonachino-minerale-t515---velature-a641-70.html",
    "mainLocal": "assets/effects/sm-278-278-intonachino-minerale-t515---velature-a641-70/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Intonachino Minerale G.F. → Velatura",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-278-278-intonachino-minerale-t515---velature-a641-70/main.webp",
      "assets/effects/sm-278-278-intonachino-minerale-t515---velature-a641-70/extra-1.webp",
      "assets/effects/sm-278-278-intonachino-minerale-t515---velature-a641-70/extra-2.webp",
      "assets/effects/sm-278-278-intonachino-minerale-t515---velature-a641-70/extra-3.webp"
    ]
  },
  {
    "id": "sm-295-295-marcopolo-luxury-oro-zecchino---fenice",
    "number": "295",
    "title": "295 Marcopolo Luxury (Oro Zecchino) + Fenice",
    "family": "Металл и перламутр",
    "intro": "Золотой слой Marcopolo luxury наносят кистью хаотичными мазками — он светится изнутри и может закрывать не всю стену, а выбранные участки. Поверх шпателем или кельмой идут два-три слоя Fenice, местами оставляя золото видимым. Основание — Color Quarz Primer в один слой.",
    "tools": [
      "Кельма PAVAN 894 нерж. 240*100 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Наносим декоративное покрытие Marcopolo luxury в выбранном цвете. Материал наносится при помощи кисти хаотичными мазками. Для сокращения расхода материала, краску можно нанести не на всю стену, а на выбранные участки. Именно она дает золотое сияние изнутри.",
        "materialName": "Marcopolo luxury",
        "materialSlug": "marco-polo-luxury-argento"
      },
      {
        "text": "Венецианскую штукатурку Fenice нанести при помощи шпателя или кельмы в 2 - 3 слоя, оставляя в некоторых местах виднеться первый (золотой) слой. Поверхностное высыхание: 6 часов, нанесение последующих слоев через 24 часа",
        "materialName": "Fenice",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/295-marcopolo-luxury-oro-zecchino---fenice.html",
    "mainLocal": "assets/effects/sm-295-295-marcopolo-luxury-oro-zecchino---fenice/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "3 этапа: Color Quarz Primer → Marcopolo luxury → Fenice (2–3 слоя)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-295-295-marcopolo-luxury-oro-zecchino---fenice/main.webp",
      "assets/effects/sm-295-295-marcopolo-luxury-oro-zecchino---fenice/extra-1.webp",
      "assets/effects/sm-295-295-marcopolo-luxury-oro-zecchino---fenice/extra-2.webp",
      "assets/effects/sm-295-295-marcopolo-luxury-oro-zecchino---fenice/extra-3.webp"
    ],
    "swatches": [
      "marcopolo-luxury"
    ]
  },
  {
    "id": "sm-095-dekorativniy-effekt-095-cadoro-cadoro-velvet",
    "number": "095",
    "title": "095 Cadoro + Cadoro Velvet",
    "family": "Бархат и замша",
    "intro": "Cadoro кладут кельмой в два слоя хаотичными мазками: первый максимально тонко, второй — по высохшему, создавая шелковистый рисунок. Сверху тонким слоем идёт Кадоро Вельвет, сквозь который просвечивает нижний рисунок. Основание готовят грунтом Интерофис и грунтовочной базой Фондекор в цвет финиша.",
    "tools": [
      "Кельма PAVAN 894 нерж. 200*80 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт Интерофис. Наносится валиком в 1 слой для обеспыливания поверхности и выравнивания впитывающей способности основания. Время высыхания 4-6 часов. Разбавляется водой на 200% (на 1 литр грунтовки добавляем 2 литра воды).",
        "materialName": "Интерофис",
        "materialSlug": null
      },
      {
        "text": "Наносим грунтовочную базу Фондекор. Колеруется в цвет финишного покрытия, наносится валиком в 1 - 2 слоя. Время высыхания 4 - 6 часов. Создает однородную по цвету поверхность. Разбавляется водой на 5 - 15%.",
        "materialName": "Фондекор",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративное покрытие Cadoro в выбранном цвете. Материал нанести на поверхность кельмой в 2 слоя хаотичными мазками. Первый слой максимально тонко. Второй, после полного высыхания первого, создавая шелковистый рисунок. Время высыхания: поверхностное - 1 час, для повторного нанесения - 6 часов.",
        "materialName": "Cadoro",
        "materialSlug": "cadoro-bianco"
      },
      {
        "text": "Наносим декоративное покрытие Кадоро Вельвет кельмой тонким слоем, так чтобы было видно нижний рисунок.",
        "materialName": "Кадоро Вельвет",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-095-cadoro-cadoro-velvet.html",
    "mainLocal": "assets/effects/sm-095-dekorativniy-effekt-095-cadoro-cadoro-velvet/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт Интерофис + грунтовочная база Фондекор в цвет финиша",
      "layers": "2 слоя: Интерофис → Фондекор → Cadoro (2 слоя) → Кадоро Вельвет",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-095-dekorativniy-effekt-095-cadoro-cadoro-velvet/main.webp",
      "assets/effects/sm-095-dekorativniy-effekt-095-cadoro-cadoro-velvet/extra-1.webp",
      "assets/effects/sm-095-dekorativniy-effekt-095-cadoro-cadoro-velvet/extra-2.webp",
      "assets/effects/sm-095-dekorativniy-effekt-095-cadoro-cadoro-velvet/extra-3.webp"
    ],
    "swatches": [
      "cadoro",
      "cadoro-velvet"
    ]
  },
  {
    "id": "sm-231-dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159",
    "number": "231",
    "title": "231 Forma 0260 + Stucco Veneziano V159",
    "family": "Венецианские",
    "intro": "Здесь рисунок задаёт малярный скотч: основу из штукатурки Forma в один-два слоя оклеивают по разметке, поверх наносят Stucco Veneziano, заглаживают до глянцевого блеска и снимают скотч, пока материал не застыл. Вместо скотча можно использовать трафарет. Основание — ColorQuarzPrimer с кварцевым наполнителем.",
    "tools": [
      "Кельма PAVAN 894 нерж. 240*100 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунтовка глубокого проникновения с кварцевым наполнителем ColorQuarzPrimer. Наносится валиком в один слой. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "ColorQuarzPrimer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Forma в выбранном цвете наносится кельмой в 1-2 слоя для создания основы.",
        "materialName": "Forma",
        "materialSlug": null
      },
      {
        "text": "Перед нанесением следующего слоя необходимо проклеить получившуюся ранее основу малярным скотчем (именно он поможет сформировать рисунок). После проклейки скотча наносим штукатурку Stucco Venetsiano в выбранном цвете, хорошо заглаживаем, для получения глянцевого блеска. Не дожидаясь полного застывания материала аккуратно убираем малярный скотч.(Так же вы можете воспользоваться трафаретом.)",
        "materialName": "Stucco Venetsiano",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159.html",
    "mainLocal": "assets/effects/sm-231-dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунтовка глубокого проникновения ColorQuarzPrimer, 1 слой",
      "layers": "Forma (1–2 слоя) → Stucco Veneziano по скотчу или трафарету",
      "finish": "глянцевая, заглаживание до блеска",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-231-dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159/main.webp",
      "assets/effects/sm-231-dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159/extra-1.webp",
      "assets/effects/sm-231-dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159/extra-2.webp",
      "assets/effects/sm-231-dekorativniy-effekt-231-forma-0260-stucco-veneziano-v159/extra-3.webp"
    ]
  },
  {
    "id": "sm-283-283-fenice-t605-fenice-baza---patino-oro",
    "number": "283",
    "title": "283 Fenice T605+Fenice база + Patina oro",
    "family": "Металл и перламутр",
    "intro": "Fenice T605 наносят шпателем или кельмой в один слой, затем морской губкой добавляют цвета Т605 и Bianco, создавая эффект интрузии, и приглаживают кельмой. Завершает воск Patina в базе Oro — он патинирует поверхность и защищает её к влажной уборке. Основание — Color Quarz Primer.",
    "tools": [
      "Кельма PAVAN 803 нерж. 240*100 с деревянной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Венецианскую штукатурку Fenice нанести в цвете Т605 при помощи шпателя или кельмы в 1 слой. После этого второй слой при помощи морской губки нанести цвета Т605 и Bianco, создавая эффект интрузии и пригладить кельмой.",
        "materialName": "Fenice",
        "materialSlug": null
      },
      {
        "text": "Окончательно применяем воск Patina в базе Oro для патинирования и защиты к влажной уборке.",
        "materialName": "Patina",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/283-fenice-t605-fenice-baza---patino-oro.html",
    "mainLocal": "assets/effects/sm-283-283-fenice-t605-fenice-baza---patino-oro/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Fenice T605 (2 слоя) → воск Patina Oro",
      "finish": "под защитным воском Patina в базе Oro",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-283-283-fenice-t605-fenice-baza---patino-oro/main.webp",
      "assets/effects/sm-283-283-fenice-t605-fenice-baza---patino-oro/extra-1.webp",
      "assets/effects/sm-283-283-fenice-t605-fenice-baza---patino-oro/extra-2.webp"
    ]
  },
  {
    "id": "sm-277-277-forma---cadoro-c003",
    "number": "277",
    "title": "277 Forma + Cadoro C003",
    "family": "Металл и перламутр",
    "intro": "Forma наносят кельмой в один-два слоя, и уже на этом этапе задаётся рельеф; штукатурку можно колеровать в разные оттенки. Сверху губкой идёт Cadoro — лессировка хаотичными движениями, при необходимости в несколько слоёв. Основание — ColorQuarzPrimer, который при желании подцвечивают под фактурную основу.",
    "tools": [
      "Кельма PAVAN 844 нерж. 200*80 с резиновой ручкой box \"Золото Венеции\""
    ],
    "steps": [
      {
        "text": "Грунтовка глубокого проникновения с кварцевым наполнителем ColorQuarzPrimer. Наносится валиком в один слой. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности. При необходимости можно подколеровать в цвет фактурной основы.",
        "materialName": "ColorQuarzPrimer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Forma наносится кельмой в 1-2 слоя для создания рельефности нанесения. При необходимости возможна колеровка в разные оттенки.",
        "materialName": "Forma",
        "materialSlug": null
      },
      {
        "text": "Для лессировки используем состав Cadoro, который наносим губкой для придания патинирования хаотичными движениями. Колеруется в различные цвета, возможно нанесение в несколько слоев.",
        "materialName": "Cadoro",
        "materialSlug": "cadoro-bianco"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/277-forma---cadoro-c003.html",
    "mainLocal": "assets/effects/sm-277-277-forma---cadoro-c003/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунтовка глубокого проникновения ColorQuarzPrimer, 1 слой",
      "layers": "1–2 слоя: ColorQuarzPrimer → Forma → Cadoro (лессировка)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-277-277-forma---cadoro-c003/main.webp",
      "assets/effects/sm-277-277-forma---cadoro-c003/extra-1.webp",
      "assets/effects/sm-277-277-forma---cadoro-c003/extra-2.webp",
      "assets/effects/sm-277-277-forma---cadoro-c003/extra-3.webp"
    ],
    "swatches": [
      "cadoro"
    ]
  },
  {
    "id": "sm-211-dekorativniy-effekt-211-marmorino-classico-t464-baza",
    "number": "211",
    "title": "211 Marmorino Classico T464 + база",
    "family": "Венецианские",
    "intro": "Marmorino Classico в этой системе наносят шпателем или кельмой хаотичными мазками: первый слой создаёт фон, на втором местами добавляют второй цвет. Рисунок получается живописным, с мягкими цветовыми переходами. При желании поверхность проходят Velatura; основание — Color Quarz Primer в один слой.",
    "tools": [
      "Кельма PAVAN 803 нерж. 240*100 с деревянной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Наносим декоративное покрытие Marmorino Classico в выбранных цветах. Сначала наносится первый слой при помощи шпателя \\ кельмы, хаотичными мазками, создавая фон. На втором слое местами добавляется второй цвет для придания данного эстетического эффекта.",
        "materialName": "Marmorino Classico",
        "materialSlug": "marmorino"
      },
      {
        "text": "При необходимости можно нанести лессирующий состав Velatura. Наносят губкой по высохшему предыдущему слою для создания декоративного эффекта и дополнительной защиты материала.",
        "materialName": "Velatura",
        "materialSlug": "velature-neutro"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-211-marmorino-classico-t464-baza.html",
    "mainLocal": "assets/effects/sm-211-dekorativniy-effekt-211-marmorino-classico-t464-baza/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmorino Classico → Velatura (при необходимости)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-211-dekorativniy-effekt-211-marmorino-classico-t464-baza/main.webp",
      "assets/effects/sm-211-dekorativniy-effekt-211-marmorino-classico-t464-baza/extra-1.webp",
      "assets/effects/sm-211-dekorativniy-effekt-211-marmorino-classico-t464-baza/extra-2.webp",
      "assets/effects/sm-211-dekorativniy-effekt-211-marmorino-classico-t464-baza/extra-3.webp"
    ]
  },
  {
    "id": "sm-260-dekorativniy-effekt-260-cadoro-m404",
    "number": "260",
    "title": "260 Cadoro M404",
    "family": "Металл и перламутр",
    "intro": "Cadoro M404 строит шелковистую поверхность из двух слоёв кельмой: первый кладут максимально тонко, второй — по высохшему, хаотичными мазками. Основание готовят грунтом Интерофис и грунтовочной базой Фондекор в цвет финиша, чтобы плоскость была однородной по тону. Работа ведётся кельмой PAVAN.",
    "tools": [
      "Кельма PAVAN 825 нерж. 200*80 с деревянной ручкой",
      "Кельма PAVAN 817 пластиковая прозрачная 200*80"
    ],
    "steps": [
      {
        "text": "Грунт Интерофис. Наносится валиком в 1 слой для обеспыливания поверхности и выравнивания впитывающей способности основания. Время высыхания 4-6 часов. Разбавляется водой на 200% (на 1 литр грунтовки добавляем 2 литра воды).",
        "materialName": "Интерофис",
        "materialSlug": null
      },
      {
        "text": "Наносим грунтовочную базу Фондекор. Колеруется в цвет финишного покрытия, наносится валиком в 1 - 2 слоя. Время высыхания 4 - 6 часов. Создает однородную по цвету поверхность. Разбавляется водой на 5 - 15%.",
        "materialName": "Фондекор",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративное покрытие Cadoro в выбранном цвете. Материал нанести на поверхность кельмой в 2 слоя хаотичными мазками. Первый слой максимально тонко. Второй, после полного высыхания первого, создавая шелковистый рисунок. Время высыхания: поверхностное - 1 час, для повторного нанесения - 6 часов.",
        "materialName": "Cadoro",
        "materialSlug": "cadoro-bianco"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-260-cadoro-m404.html",
    "mainLocal": "assets/effects/sm-260-dekorativniy-effekt-260-cadoro-m404/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт Интерофис + грунтовочная база Фондекор в цвет финиша",
      "layers": "2 слоя: Интерофис → Фондекор → Cadoro",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-260-dekorativniy-effekt-260-cadoro-m404/main.webp",
      "assets/effects/sm-260-dekorativniy-effekt-260-cadoro-m404/extra-2.webp"
    ],
    "swatches": [
      "cadoro"
    ]
  },
  {
    "id": "sm-159-dekorativniy-effekt-159-intonachino-minerale-baza-velature-a651",
    "number": "159",
    "title": "160 Marmorino Classico Bianco + Velature A641",
    "family": "Венецианские",
    "intro": "Белый Marmorino Classico наносят кельмой в два слоя: первый однородно, второй участками, формируя рисунок. По высохшей поверхности губкой проходит Velatura — лессировка добавляет глубину и защиту. Основание — Color Quarz Primer глубокого проникновения в один слой.",
    "tools": [
      "Кельма PAVAN 824 нерж. 200*80 с резиновой ручкой box"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Marmorino Classico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, создавая рисунок.",
        "materialName": "Marmorino Classico",
        "materialSlug": "marmorino"
      },
      {
        "text": "Лессирующий состав Velatura. Наносят губкой по высохшему предыдущему слою для создания декоративного эффекта и дополнительной защиты материала.",
        "materialName": "Velatura",
        "materialSlug": "velature-neutro"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-159-intonachino-minerale-baza-velature-a651.html",
    "mainLocal": "assets/effects/sm-159-dekorativniy-effekt-159-intonachino-minerale-baza-velature-a651/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmorino Classico → Velatura",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-159-dekorativniy-effekt-159-intonachino-minerale-baza-velature-a651/main.webp",
      "assets/effects/sm-159-dekorativniy-effekt-159-intonachino-minerale-baza-velature-a651/extra-1.webp",
      "assets/effects/sm-159-dekorativniy-effekt-159-intonachino-minerale-baza-velature-a651/extra-2.webp",
      "assets/effects/sm-159-dekorativniy-effekt-159-intonachino-minerale-baza-velature-a651/extra-3.webp"
    ]
  },
  {
    "id": "sm-186-dekorativniy-effekt-186-marmo-antico-virato-bianco",
    "number": "186",
    "title": "186 Marmo Antico Virato Bianco",
    "family": "Камень и минералы",
    "intro": "Marmo Antico Virato Bianco — каменная фактура в белом тоне: два слоя кельмой, на втором по сырому материалу проводят ребром кельмы, а затем приглаживают. След инструмента и создаёт рисунок, без дополнительных лессировок. Основание — Color Quarz Primer в один слой.",
    "tools": [
      "Кельма PAVAN 803 нерж. 240*100 с деревянной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Marmo Antico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. На втором слое по сырому материалу проводят ребром кельмы, а затем слой приглаживают.",
        "materialName": "Marmo Antico",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-186-marmo-antico-virato-bianco.html",
    "mainLocal": "assets/effects/sm-186-dekorativniy-effekt-186-marmo-antico-virato-bianco/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmo Antico",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-186-dekorativniy-effekt-186-marmo-antico-virato-bianco/main.webp",
      "assets/effects/sm-186-dekorativniy-effekt-186-marmo-antico-virato-bianco/extra-1.webp",
      "assets/effects/sm-186-dekorativniy-effekt-186-marmo-antico-virato-bianco/extra-2.webp",
      "assets/effects/sm-186-dekorativniy-effekt-186-marmo-antico-virato-bianco/extra-3.webp"
    ]
  },
  {
    "id": "sm-185-dekorativniy-effekt-185-marmo-antico",
    "number": "185",
    "title": "185 Marmo Antico",
    "family": "Камень и минералы",
    "intro": "Marmo Antico здесь дополнен лессировкой: два слоя кельмой дают каменную основу с прочерченным ребром рисунком, а Velatura, нанесённая губкой по высохшей поверхности, добавляет глубину и защиту. Основание — Color Quarz Primer в один слой.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Marmo Antico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. На втором слое по сырому материалу проводят ребром кельмы, а затем слой приглаживают.",
        "materialName": "Marmo Antico",
        "materialSlug": null
      },
      {
        "text": "Лессирующий состав Velatura. Наносят губкой по высохшему предыдущему слою для создания декоративного эффекта и дополнительной защиты материала.",
        "materialName": "Velatura",
        "materialSlug": "velature-neutro"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-185-marmo-antico.html",
    "mainLocal": "assets/effects/sm-185-dekorativniy-effekt-185-marmo-antico/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmo Antico → Velatura",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-185-dekorativniy-effekt-185-marmo-antico/main.webp",
      "assets/effects/sm-185-dekorativniy-effekt-185-marmo-antico/extra-1.webp",
      "assets/effects/sm-185-dekorativniy-effekt-185-marmo-antico/extra-2.webp"
    ]
  },
  {
    "id": "sm-184-184-marmo-antico-baza",
    "number": "184",
    "title": "184 Marmo Antico база",
    "family": "Камень и минералы",
    "intro": "Базовая версия Marmo Antico обходится без лессировки: два слоя кельмой, на втором по сырому проводят ребром кельмы и приглаживают поверхность. Остаётся чистая каменная фактура с рисунком от инструмента. Основание — Color Quarz Primer глубокого проникновения в один слой.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Marmo Antico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. На втором слое по сырому материалу проводят ребром кельмы, а затем слой приглаживают.",
        "materialName": "Marmo Antico",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/184-marmo-antico-baza.html",
    "mainLocal": "assets/effects/sm-184-184-marmo-antico-baza/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmo Antico",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-184-184-marmo-antico-baza/main.webp",
      "assets/effects/sm-184-184-marmo-antico-baza/extra-1.webp",
      "assets/effects/sm-184-184-marmo-antico-baza/extra-2.webp"
    ]
  },
  {
    "id": "sm-183-183-marmo-antico-t455",
    "number": "183",
    "title": "183 Marmo Antico T455",
    "family": "Камень и минералы",
    "intro": "Marmo Antico в тоне T455: кельмой наносят два слоя, на втором по сырому материалу проходят ребром кельмы, создавая тонкие борозды, и приглаживают. Поверхность читается как камень с естественной неоднородностью. Основание — Color Quarz Primer в один слой.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Marmo Antico. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. На втором слое по сырому материалу проводят ребром кельмы, а затем слой приглаживают.",
        "materialName": "Marmo Antico",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/183-marmo-antico-t455.html",
    "mainLocal": "assets/effects/sm-183-183-marmo-antico-t455/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Marmo Antico",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-183-183-marmo-antico-t455/main.webp",
      "assets/effects/sm-183-183-marmo-antico-t455/extra-1.webp",
      "assets/effects/sm-183-183-marmo-antico-t455/extra-2.webp",
      "assets/effects/sm-183-183-marmo-antico-t455/extra-3.webp"
    ]
  },
  {
    "id": "sm-256-dekorativniy-effekt-256-sadoro-m456",
    "number": "256",
    "title": "256 Сadoro M456",
    "family": "Металл и перламутр",
    "intro": "В Cadoro M456 рисунок делают пластиковой шайбой: первый слой кельмой максимально тонко закрывает поверхность, второй наносят и, пока краска не высохла, рисуют шайбой восьмёрки — так появляется мелкий шелковистый узор. Основание — Интерофис и грунтовочная база Фондекор.",
    "tools": [
      "Кельма PAVAN 894 нерж. 200*80 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт Интерофис. Наносится валиком в 1 слой для обеспыливания поверхности и выравнивания впитывающей способности основания. Время высыхания 4-6 часов. Разбавляется водой на 200% (на 1 литр грунтовки добавляем 2 литра воды).",
        "materialName": "Интерофис",
        "materialSlug": null
      },
      {
        "text": "Наносим грунтовочную базу Фондекор. Колеруется в цвет финишного покрытия, наносится валиком в 1 - 2 слоя. Время высыхания 4 - 6 часов. Создает однородную по цвету поверхность. Разбавляется водой на 5 - 15%.",
        "materialName": "Фондекор",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративное покрытие Cadoro в выбранном цвете. Первым слоем хаотичными мазками, максимально тонко закрываем поверхность, используя кельму. Вторым слоем наносим материал на стену, и пока краска не высохла рисуем пластиковой шайбой восьмерки, создавая мелкий шелковистый рисунок. Время высыхания: поверхностное - 1 час, для повторного нанесения - 6 часов.",
        "materialName": "Cadoro",
        "materialSlug": "cadoro-bianco"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/dekorativniy-effekt-256-sadoro-m456.html",
    "mainLocal": "assets/effects/sm-256-dekorativniy-effekt-256-sadoro-m456/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт Интерофис + грунтовочная база Фондекор",
      "layers": "2 слоя: Интерофис → Фондекор → Cadoro (второй слой с рисунком шайбой)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-256-dekorativniy-effekt-256-sadoro-m456/main.webp",
      "assets/effects/sm-256-dekorativniy-effekt-256-sadoro-m456/extra-1.webp",
      "assets/effects/sm-256-dekorativniy-effekt-256-sadoro-m456/extra-2.webp",
      "assets/effects/sm-256-dekorativniy-effekt-256-sadoro-m456/extra-3.webp"
    ],
    "swatches": [
      "cadoro"
    ]
  }
];

const briz = {
  "brand": {
    "name": "Краски Бриз",
    "since": 2010,
    "city": "Ростов-на-Дону",
    "role": "Официальное представительство в Москве",
    "motto": "Возможно всё… по доступным ценам!",
    "facts": [
      "Российский производитель декоративных материалов с собственным производством в Ростове-на-Дону.",
      "Более 900 оттенков по веерам NCS и RAL — колеровка в шоуруме.",
      "Интерьерные и фасадные системы: минеральные штукатурки, краски, эмали, лаки, воски, пигменты.",
      "Представительство в Москве, шоурум и склад в Artplay."
    ],
    "priceNote": "Цены — за материал на 1 м² «от грунта до защитного слоя», без стоимости оттисков и трафаретов. Итог зависит от варианта и фасовки: расскажем после выбора эффекта.",
    "extra": [
      {
        "title": "Мастер-классы",
        "text": "Практические занятия по 3–4 часа, стоимость 4500 ₽, индивидуальное обучение и запись занятия."
      },
      {
        "title": "Обучение мастеров",
        "text": "Блочная программа подготовки декораторов по программе производителя, набор раз в полгода."
      },
      {
        "title": "Сертификаты",
        "text": "Паспорта безопасности, протоколы испытаний, свидетельства о госрегистрации, пожарные сертификаты, патенты, ISO."
      }
    ]
  },
  "groups": [
    {
      "slug": "art-beton",
      "title": "Арт-Бетон",
      "priceFrom": 550,
      "priceTo": 550,
      "variants": 8,
      "effects": [
        "бетон гладкий",
        "бетон грубый",
        "бетон с полуглянцем"
      ],
      "surfaces": "Интерьер и фасад",
      "palette": "Любой цвет",
      "description": "Ультрасовременные бетонные поверхности: от гладкого микроцемента до грубой опалубочной фактуры. Каждый вариант — своя степень зернистости и блеска.",
      "bullets": [
        "8 вариантов фактуры и степени глянца",
        "Подходит для стен, потолков и фасадов",
        "Колеровка в любой оттенок"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Очистка, выравнивание, грунт глубокого проникновения."
        },
        {
          "title": "Декоративный слой",
          "text": "Нанесение бетонной массы кельмой или шпателем в один-два слоя с проработкой фактуры."
        },
        {
          "title": "Защита",
          "text": "Финишный защитный состав под выбранную степень блеска."
        }
      ],
      "gallery": [
        "assets/briz/art-beton/photo-1.webp",
        "assets/briz/art-beton/photo-2.webp",
        "assets/briz/art-beton/photo-3.webp",
        "assets/briz/art-beton/photo-4.webp",
        "assets/briz/art-beton/photo-5.webp",
        "assets/briz/art-beton/photo-6.webp",
        "assets/briz/art-beton/photo-7.webp",
        "assets/briz/art-beton/photo-8.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, от грунта до защиты"
    },
    {
      "slug": "corrosione",
      "title": "Ржавчина и окислы",
      "priceFrom": 680,
      "priceTo": 950,
      "variants": 8,
      "effects": [
        "ржавчина",
        "окислы меди",
        "окислы латуни",
        "окислы бронзы",
        "высолы"
      ],
      "surfaces": "Интерьер и фасад",
      "palette": "Любой цвет",
      "description": "Натуральные поверхности корродированного металла: рыжая ржавчина, зелёная патина меди, голубые высолы. Система «Каталана» даёт живой неравномерный рисунок.",
      "bullets": [
        "8 вариантов от ржавчины до благородной патины",
        "Активатор коррозии и декоративные слои",
        "Сильный акцент для стен, ниш, фасадов"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Подготовка и грунтование плоскости, при необходимости — металлическая база."
        },
        {
          "title": "Активация",
          "text": "Нанесение декоративного слоя и активатора коррозии, формирование пятен и потёков."
        },
        {
          "title": "Защита",
          "text": "Фиксация результата защитным лаком."
        }
      ],
      "gallery": [
        "assets/briz/corrosione/photo-1.webp",
        "assets/briz/corrosione/photo-2.webp",
        "assets/briz/corrosione/photo-3.webp",
        "assets/briz/corrosione/photo-4.webp",
        "assets/briz/corrosione/photo-5.webp",
        "assets/briz/corrosione/photo-6.webp",
        "assets/briz/corrosione/photo-7.webp",
        "assets/briz/corrosione/photo-8.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, от грунта до защиты"
    },
    {
      "slug": "vintage",
      "title": "Винтаж и прованс",
      "priceFrom": 550,
      "priceTo": 900,
      "variants": 16,
      "effects": [
        "гладкий",
        "фактурный",
        "кракелюрный"
      ],
      "surfaces": "Интерьер и фасад",
      "palette": "Любой цвет",
      "description": "Состаренные поверхности в духе прованса и винтажа: мягкие потёртости, сетка кракелюра, гладкие и фактурные варианты. Самая большая группа — 16 вариантов.",
      "bullets": [
        "16 вариантов состаривания",
        "Гладкие, фактурные и кракелюрные поверхности",
        "Пастельная и насыщенная палитра"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Выравнивание, грунт, при необходимости — база под кракелюр."
        },
        {
          "title": "Декоративный слой",
          "text": "Нанесение основного цвета и проработка потёртостей, трещин или фактуры."
        },
        {
          "title": "Защита",
          "text": "Финишный воск или лак для закрепления эффекта."
        }
      ],
      "gallery": [
        "assets/briz/vintage/photo-1.webp",
        "assets/briz/vintage/photo-2.webp",
        "assets/briz/vintage/photo-3.webp",
        "assets/briz/vintage/photo-4.webp",
        "assets/briz/vintage/photo-5.webp",
        "assets/briz/vintage/photo-6.webp",
        "assets/briz/vintage/photo-7.webp",
        "assets/briz/vintage/photo-8.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, от грунта до защиты"
    },
    {
      "slug": "metalli",
      "title": "Металлы",
      "priceFrom": 680,
      "priceTo": 8000,
      "variants": 9,
      "effects": [
        "латунь",
        "бронза",
        "сталь",
        "медь",
        "серебро",
        "золото"
      ],
      "surfaces": "Интерьер и фасад",
      "palette": "Любая цветовая гамма",
      "description": "Двухкомпонентные материалы и эмали металлик с эффектом натурального металла: латунь, бронза, сталь, медь, серебро, золото. Разброс цен — от эмали до 2К-систем с реальными частицами металла.",
      "bullets": [
        "9 вариантов металлов и патин",
        "Двухкомпонентные составы и эмали металлик",
        "Для акцентных стен, панелей, мебели"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Подготовка по классу Q3, грунт под металл."
        },
        {
          "title": "Металлический слой",
          "text": "Нанесение 2К-материала или эмали металлик, формирование бликов и патины."
        },
        {
          "title": "Защита",
          "text": "Прозрачный защитный слой под интерьер или фасад."
        }
      ],
      "gallery": [
        "assets/briz/metalli/photo-1.webp",
        "assets/briz/metalli/photo-2.webp",
        "assets/briz/metalli/photo-3.webp",
        "assets/briz/metalli/photo-4.webp",
        "assets/briz/metalli/photo-5.webp",
        "assets/briz/metalli/photo-6.webp",
        "assets/briz/metalli/photo-7.webp",
        "assets/briz/metalli/photo-8.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, от грунта до защиты"
    },
    {
      "slug": "tessuti",
      "title": "Ткани и шёлк",
      "priceFrom": 420,
      "priceTo": 760,
      "variants": 10,
      "effects": [
        "шёлк",
        "вельвет",
        "песок",
        "антрацит",
        "кокс",
        "перламутр",
        "атлас",
        "рогожка"
      ],
      "surfaces": "Интерьер и фасад",
      "palette": "Любая по NCS",
      "description": "Тонкие поверхности с рисунком ткани: струящийся шёлк, мягкий вельвет, песчаная и льняная фактура, перламутровый атлас. Мягкий свет и деликатные переходы цвета.",
      "bullets": [
        "10 тканевых эффектов",
        "Шёлк, вельвет, атлас, рогожка, перламутр",
        "Колеровка по NCS"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Гладкая подготовленная плоскость и грунт в цвет покрытия."
        },
        {
          "title": "Декоративный слой",
          "text": "Нанесение краски и формирование тканевого рисунка кистью, валиком или шпателем."
        },
        {
          "title": "Защита",
          "text": "Лёгкий защитный слой, сохраняющий матовость."
        }
      ],
      "gallery": [
        "assets/briz/tessuti/photo-1.webp",
        "assets/briz/tessuti/photo-2.webp",
        "assets/briz/tessuti/photo-3.webp",
        "assets/briz/tessuti/photo-4.webp",
        "assets/briz/tessuti/photo-5.webp",
        "assets/briz/tessuti/photo-6.webp",
        "assets/briz/tessuti/photo-7.webp",
        "assets/briz/tessuti/photo-8.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, от грунта до защиты"
    },
    {
      "slug": "pietra",
      "title": "Камень и мрамор",
      "priceFrom": 390,
      "priceTo": 780,
      "variants": 17,
      "effects": [
        "камень",
        "травертин",
        "мрамор",
        "состаренный камень"
      ],
      "surfaces": "Интерьер и фасад",
      "palette": "Любая по NCS",
      "description": "Имитация природного камня, травертина и мрамора, в том числе с естественным старением. 17 вариантов — от светлого известняка до глубокого чёрного мрамора с прожилками.",
      "bullets": [
        "17 каменных фактур",
        "Мрамор, травертин, известняк, состаренный камень",
        "Самый доступный вход в группу — от 390 ₽/м²"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Выравнивание, кварцевый грунт."
        },
        {
          "title": "Каменный слой",
          "text": "Нанесение фактурной массы и прорисовка прожилок и сколов."
        },
        {
          "title": "Защита",
          "text": "Воск или лак — матовый либо с лёгким блеском."
        }
      ],
      "gallery": [
        "assets/briz/pietra/photo-1.webp",
        "assets/briz/pietra/photo-2.webp",
        "assets/briz/pietra/photo-3.webp",
        "assets/briz/pietra/photo-4.webp",
        "assets/briz/pietra/photo-5.webp",
        "assets/briz/pietra/photo-6.webp",
        "assets/briz/pietra/photo-7.webp",
        "assets/briz/pietra/photo-8.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, от грунта до защиты"
    },
    {
      "slug": "alcantara",
      "title": "Замша",
      "priceFrom": 560,
      "priceTo": 560,
      "variants": 7,
      "effects": [
        "замша"
      ],
      "surfaces": "Интерьер",
      "palette": "Любая цветовая гамма",
      "description": "Бархатистая матовая поверхность, похожая на замшу или нубук. Семь вариантов одного эффекта с разной глубиной ворса и оттенка.",
      "bullets": [
        "7 вариантов замшевой фактуры",
        "Глубокий матовый бархат",
        " Для спален, гардеробных, лобби"
      ],
      "steps": [
        {
          "title": "Основание",
          "text": "Ровная плоскость и грунт в тон."
        },
        {
          "title": "Замшевый слой",
          "text": "Нанесение декоративного состава и распределение ворса."
        },
        {
          "title": "Защита",
          "text": "Мягкая фиксация без потери бархатистости."
        }
      ],
      "gallery": [
        "assets/briz/alcantara/photo-1.webp",
        "assets/briz/alcantara/photo-2.webp",
        "assets/briz/alcantara/photo-3.webp",
        "assets/briz/alcantara/photo-4.webp",
        "assets/briz/alcantara/photo-5.webp",
        "assets/briz/alcantara/photo-6.webp",
        "assets/briz/alcantara/photo-7.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, от грунта до защиты"
    },
    {
      "slug": "microcement",
      "title": "Микробетон и микроцемент",
      "priceFrom": 2200,
      "priceTo": 2200,
      "variants": 3,
      "effects": [
        "фракция 0,8 мм",
        "фракция 200 мкм",
        "мелкодисперсный"
      ],
      "surfaces": "Пол, стены, фасад, мебель, столешницы",
      "palette": "Колеровка по NCS/RAL",
      "description": "Полимер-цементные покрытия без швов: полы, стены, лестницы, столешницы. Три фракции — от крупной 0,8 мм до мелкодисперсной.",
      "bullets": [
        "Бесшовное покрытие для пола и мебели",
        "Три фракции под задачу",
        "Полная система из пяти шагов"
      ],
      "steps": [
        {
          "title": "Грунт",
          "text": "Подготовка основания и грунтование."
        },
        {
          "title": "Кварцевый грунт",
          "text": "Создание шероховатой адгезионной базы."
        },
        {
          "title": "Микробетон",
          "text": "Нанесение базового слоя микробетона нужной фракции."
        },
        {
          "title": "Пропитка",
          "text": "Упрочняющая пропитка для плотности поверхности."
        },
        {
          "title": "Финиш",
          "text": "Защитный финишный слой под нагрузку."
        }
      ],
      "gallery": [
        "assets/briz/microcement/photo-1.webp",
        "assets/briz/microcement/photo-2.webp",
        "assets/briz/microcement/photo-3.webp"
      ],
      "unit": "м²",
      "priceNote": "материал, стоимость уточняйте при заказе"
    },
    {
      "slug": "mebel",
      "title": "Мебель",
      "priceLabel": "По согласованию",
      "variantsLabel": "Изготовление под заказ",
      "variants": 1,
      "effects": [
        "столешницы и раковины",
        "фасады и комоды",
        "кресла и мягкая мебель",
        "предметы интерьера"
      ],
      "surfaces": "Мебель, столешницы, фасады, предметы интерьера",
      "palette": "Колеровка по NCS/RAL",
      "description": "Наносим декоративные покрытия Краски Бриз на мебель и предметы интерьера: столешницы, фасады, тумбы, раковины и небольшие предметы. Поверхность получает нужную фактуру — от микроцемента и бетона до металла и патины — и защитный финиш под ежедневную нагрузку.",
      "bullets": [
        "Покрытие наносим на подготовленную мебель: ДСП, МДФ, дерево, металл",
        "Фактуру и цвет подбираем под интерьер — покажем выкрас в шоуруме",
        "Стоимость считаем по объёму работ и выбранной фактуре — по согласованию"
      ],
      "steps": [
        {
          "title": "Подбор",
          "text": "Выбираем фактуру и цвет, согласуем образец на вашей поверхности."
        },
        {
          "title": "Подготовка",
          "text": "Шлифуем и грунтуем основание, при необходимости ремонтируем кромки."
        },
        {
          "title": "Нанесение",
          "text": "Наносим декоративное покрытие в несколько слоёв и формируем фактуру."
        },
        {
          "title": "Защита",
          "text": "Фиксируем финишным защитным составом под нагрузку."
        }
      ],
      "gallery": [
        "assets/briz/mebel/photo-1.webp",
        "assets/briz/mebel/photo-2.webp",
        "assets/briz/mebel/photo-3.webp"
      ],
      "unit": "",
      "priceFrom": null,
      "priceTo": null,
      "priceNote": "стоимость рассчитываем индивидуально после выбора фактуры и объёма работ"
    }
  ]
};

const swatchSets = {
  "cadoro": {
    "title": "Cadoro",
    "items": [
      {
        "code": "Base",
        "item": "0019",
        "label": "Base 0019",
        "src": "assets/swatches/cadoro/001-base-0019.webp"
      },
      {
        "code": "Base",
        "item": "0070",
        "label": "Base 0070",
        "src": "assets/swatches/cadoro/002-base-0070.webp"
      },
      {
        "code": "Base",
        "item": "0170",
        "label": "Base 0170",
        "src": "assets/swatches/cadoro/003-base-0170.webp"
      },
      {
        "code": "Base",
        "item": "0180",
        "label": "Base 0180",
        "src": "assets/swatches/cadoro/004-base-0180.webp"
      },
      {
        "code": "Base",
        "item": "0190",
        "label": "Base 0190",
        "src": "assets/swatches/cadoro/005-base-0190.webp"
      },
      {
        "code": "Base",
        "item": "0195",
        "label": "Base 0195",
        "src": "assets/swatches/cadoro/006-base-0195.webp"
      },
      {
        "code": "M401",
        "item": "M401",
        "label": "M401",
        "src": "assets/swatches/cadoro/007-m401-m401.webp"
      },
      {
        "code": "M402",
        "item": "M402",
        "label": "M402",
        "src": "assets/swatches/cadoro/008-m402-m402.webp"
      },
      {
        "code": "M403",
        "item": "M403",
        "label": "M403",
        "src": "assets/swatches/cadoro/009-m403-m403.webp"
      },
      {
        "code": "M404",
        "item": "M404",
        "label": "M404",
        "src": "assets/swatches/cadoro/010-m404-m404.webp"
      },
      {
        "code": "M405",
        "item": "M405",
        "label": "M405",
        "src": "assets/swatches/cadoro/011-m405-m405.webp"
      },
      {
        "code": "M406",
        "item": "M406",
        "label": "M406",
        "src": "assets/swatches/cadoro/012-m406-m406.webp"
      },
      {
        "code": "M407",
        "item": "M407",
        "label": "M407",
        "src": "assets/swatches/cadoro/013-m407-m407.webp"
      },
      {
        "code": "M408",
        "item": "M408",
        "label": "M408",
        "src": "assets/swatches/cadoro/014-m408-m408.webp"
      },
      {
        "code": "M409",
        "item": "M409",
        "label": "M409",
        "src": "assets/swatches/cadoro/015-m409-m409.webp"
      },
      {
        "code": "M410",
        "item": "M410",
        "label": "M410",
        "src": "assets/swatches/cadoro/016-m410-m410.webp"
      },
      {
        "code": "M411",
        "item": "M411",
        "label": "M411",
        "src": "assets/swatches/cadoro/017-m411-m411.webp"
      },
      {
        "code": "M412",
        "item": "M412",
        "label": "M412",
        "src": "assets/swatches/cadoro/018-m412-m412.webp"
      },
      {
        "code": "M413",
        "item": "M413",
        "label": "M413",
        "src": "assets/swatches/cadoro/019-m413-m413.webp"
      },
      {
        "code": "M414",
        "item": "M414",
        "label": "M414",
        "src": "assets/swatches/cadoro/020-m414-m414.webp"
      },
      {
        "code": "M415",
        "item": "M415",
        "label": "M415",
        "src": "assets/swatches/cadoro/021-m415-m415.webp"
      },
      {
        "code": "M416",
        "item": "M416",
        "label": "M416",
        "src": "assets/swatches/cadoro/022-m416-m416.webp"
      },
      {
        "code": "M417",
        "item": "M417",
        "label": "M417",
        "src": "assets/swatches/cadoro/023-m417-m417.webp"
      },
      {
        "code": "M418",
        "item": "M418",
        "label": "M418",
        "src": "assets/swatches/cadoro/024-m418-m418.webp"
      },
      {
        "code": "M419",
        "item": "M419",
        "label": "M419",
        "src": "assets/swatches/cadoro/025-m419-m419.webp"
      },
      {
        "code": "M420",
        "item": "M420",
        "label": "M420",
        "src": "assets/swatches/cadoro/026-m420-m420.webp"
      },
      {
        "code": "M421",
        "item": "M421",
        "label": "M421",
        "src": "assets/swatches/cadoro/027-m421-m421.webp"
      },
      {
        "code": "M422",
        "item": "M422",
        "label": "M422",
        "src": "assets/swatches/cadoro/028-m422-m422.webp"
      },
      {
        "code": "M423",
        "item": "M423",
        "label": "M423",
        "src": "assets/swatches/cadoro/029-m423-m423.webp"
      },
      {
        "code": "M424",
        "item": "M424",
        "label": "M424",
        "src": "assets/swatches/cadoro/030-m424-m424.webp"
      },
      {
        "code": "M425",
        "item": "M425",
        "label": "M425",
        "src": "assets/swatches/cadoro/031-m425-m425.webp"
      },
      {
        "code": "M426",
        "item": "M426",
        "label": "M426",
        "src": "assets/swatches/cadoro/032-m426-m426.webp"
      },
      {
        "code": "M427",
        "item": "M427",
        "label": "M427",
        "src": "assets/swatches/cadoro/033-m427-m427.webp"
      },
      {
        "code": "M429",
        "item": "M429",
        "label": "M429",
        "src": "assets/swatches/cadoro/034-m429-m429.webp"
      },
      {
        "code": "M430",
        "item": "M430",
        "label": "M430",
        "src": "assets/swatches/cadoro/035-m430-m430.webp"
      },
      {
        "code": "M431",
        "item": "M431",
        "label": "M431",
        "src": "assets/swatches/cadoro/036-m431-m431.webp"
      },
      {
        "code": "M432",
        "item": "M432",
        "label": "M432",
        "src": "assets/swatches/cadoro/037-m432-m432.webp"
      },
      {
        "code": "M433",
        "item": "M433",
        "label": "M433",
        "src": "assets/swatches/cadoro/038-m433-m433.webp"
      },
      {
        "code": "M434",
        "item": "M434",
        "label": "M434",
        "src": "assets/swatches/cadoro/039-m434-m434.webp"
      },
      {
        "code": "M435",
        "item": "M435",
        "label": "M435",
        "src": "assets/swatches/cadoro/040-m435-m435.webp"
      },
      {
        "code": "M436",
        "item": "M436",
        "label": "M436",
        "src": "assets/swatches/cadoro/041-m436-m436.webp"
      },
      {
        "code": "M437",
        "item": "M437",
        "label": "M437",
        "src": "assets/swatches/cadoro/042-m437-m437.webp"
      },
      {
        "code": "M438",
        "item": "M438",
        "label": "M438",
        "src": "assets/swatches/cadoro/043-m438-m438.webp"
      },
      {
        "code": "M439",
        "item": "M439",
        "label": "M439",
        "src": "assets/swatches/cadoro/044-m439-m439.webp"
      },
      {
        "code": "M440",
        "item": "M440",
        "label": "M440",
        "src": "assets/swatches/cadoro/045-m440-m440.webp"
      },
      {
        "code": "M441",
        "item": "M441",
        "label": "M441",
        "src": "assets/swatches/cadoro/046-m441-m441.webp"
      },
      {
        "code": "M442",
        "item": "M442",
        "label": "M442",
        "src": "assets/swatches/cadoro/047-m442-m442.webp"
      },
      {
        "code": "M443",
        "item": "M443",
        "label": "M443",
        "src": "assets/swatches/cadoro/048-m443-m443.webp"
      },
      {
        "code": "M444",
        "item": "M444",
        "label": "M444",
        "src": "assets/swatches/cadoro/049-m444-m444.webp"
      },
      {
        "code": "M445",
        "item": "M445",
        "label": "M445",
        "src": "assets/swatches/cadoro/050-m445-m445.webp"
      },
      {
        "code": "M446",
        "item": "M446",
        "label": "M446",
        "src": "assets/swatches/cadoro/051-m446-m446.webp"
      },
      {
        "code": "M447",
        "item": "M447",
        "label": "M447",
        "src": "assets/swatches/cadoro/052-m447-m447.webp"
      },
      {
        "code": "M448",
        "item": "M448",
        "label": "M448",
        "src": "assets/swatches/cadoro/053-m448-m448.webp"
      },
      {
        "code": "M449",
        "item": "M449",
        "label": "M449",
        "src": "assets/swatches/cadoro/054-m449-m449.webp"
      },
      {
        "code": "M450",
        "item": "M450",
        "label": "M450",
        "src": "assets/swatches/cadoro/055-m450-m450.webp"
      },
      {
        "code": "M451",
        "item": "M451",
        "label": "M451",
        "src": "assets/swatches/cadoro/056-m451-m451.webp"
      },
      {
        "code": "M452",
        "item": "M452",
        "label": "M452",
        "src": "assets/swatches/cadoro/057-m452-m452.webp"
      },
      {
        "code": "M453",
        "item": "M453",
        "label": "M453",
        "src": "assets/swatches/cadoro/058-m453-m453.webp"
      },
      {
        "code": "M454",
        "item": "M454",
        "label": "M454",
        "src": "assets/swatches/cadoro/059-m454-m454.webp"
      },
      {
        "code": "M455",
        "item": "M455",
        "label": "M455",
        "src": "assets/swatches/cadoro/060-m455-m455.webp"
      },
      {
        "code": "M456",
        "item": "M456",
        "label": "M456",
        "src": "assets/swatches/cadoro/061-m456-m456.webp"
      },
      {
        "code": "M457",
        "item": "M457",
        "label": "M457",
        "src": "assets/swatches/cadoro/062-m457-m457.webp"
      },
      {
        "code": "M458",
        "item": "M458",
        "label": "M458",
        "src": "assets/swatches/cadoro/063-m458-m458.webp"
      },
      {
        "code": "M459",
        "item": "M459",
        "label": "M459",
        "src": "assets/swatches/cadoro/064-m459-m459.webp"
      },
      {
        "code": "M460",
        "item": "M460",
        "label": "M460",
        "src": "assets/swatches/cadoro/065-m460-m460.webp"
      },
      {
        "code": "M461",
        "item": "M461",
        "label": "M461",
        "src": "assets/swatches/cadoro/066-m461-m461.webp"
      },
      {
        "code": "M462",
        "item": "M462",
        "label": "M462",
        "src": "assets/swatches/cadoro/067-m462-m462.webp"
      },
      {
        "code": "M463",
        "item": "M463",
        "label": "M463",
        "src": "assets/swatches/cadoro/068-m463-m463.webp"
      },
      {
        "code": "M465",
        "item": "M465",
        "label": "M465",
        "src": "assets/swatches/cadoro/069-m465-m465.webp"
      },
      {
        "code": "M466",
        "item": "M466",
        "label": "M466",
        "src": "assets/swatches/cadoro/070-m466-m466.webp"
      },
      {
        "code": "M467",
        "item": "M467",
        "label": "M467",
        "src": "assets/swatches/cadoro/071-m467-m467.webp"
      },
      {
        "code": "M468",
        "item": "M468",
        "label": "M468",
        "src": "assets/swatches/cadoro/072-m468-m468.webp"
      },
      {
        "code": "M469",
        "item": "M469",
        "label": "M469",
        "src": "assets/swatches/cadoro/073-m469-m469.webp"
      },
      {
        "code": "M470",
        "item": "M470",
        "label": "M470",
        "src": "assets/swatches/cadoro/074-m470-m470.webp"
      },
      {
        "code": "M471",
        "item": "M471",
        "label": "M471",
        "src": "assets/swatches/cadoro/075-m471-m471.webp"
      },
      {
        "code": "M473",
        "item": "M473",
        "label": "M473",
        "src": "assets/swatches/cadoro/076-m473-m473.webp"
      },
      {
        "code": "M474",
        "item": "M474",
        "label": "M474",
        "src": "assets/swatches/cadoro/077-m474-m474.webp"
      },
      {
        "code": "M475",
        "item": "M475",
        "label": "M475",
        "src": "assets/swatches/cadoro/078-m475-m475.webp"
      },
      {
        "code": "M476",
        "item": "M476",
        "label": "M476",
        "src": "assets/swatches/cadoro/079-m476-m476.webp"
      },
      {
        "code": "M477",
        "item": "M477",
        "label": "M477",
        "src": "assets/swatches/cadoro/080-m477-m477.webp"
      },
      {
        "code": "M478",
        "item": "M478",
        "label": "M478",
        "src": "assets/swatches/cadoro/081-m478-m478.webp"
      },
      {
        "code": "M479",
        "item": "M479",
        "label": "M479",
        "src": "assets/swatches/cadoro/082-m479-m479.webp"
      },
      {
        "code": "M480",
        "item": "M480",
        "label": "M480",
        "src": "assets/swatches/cadoro/083-m480-m480.webp"
      },
      {
        "code": "M481",
        "item": "M481",
        "label": "M481",
        "src": "assets/swatches/cadoro/084-m481-m481.webp"
      },
      {
        "code": "M482",
        "item": "M482",
        "label": "M482",
        "src": "assets/swatches/cadoro/085-m482-m482.webp"
      },
      {
        "code": "M483",
        "item": "M483",
        "label": "M483",
        "src": "assets/swatches/cadoro/086-m483-m483.webp"
      },
      {
        "code": "M484",
        "item": "M484",
        "label": "M484",
        "src": "assets/swatches/cadoro/087-m484-m484.webp"
      },
      {
        "code": "M485",
        "item": "M485",
        "label": "M485",
        "src": "assets/swatches/cadoro/088-m485-m485.webp"
      },
      {
        "code": "M486",
        "item": "M486",
        "label": "M486",
        "src": "assets/swatches/cadoro/089-m486-m486.webp"
      },
      {
        "code": "M487",
        "item": "M487",
        "label": "M487",
        "src": "assets/swatches/cadoro/090-m487-m487.webp"
      },
      {
        "code": "M488",
        "item": "M488",
        "label": "M488",
        "src": "assets/swatches/cadoro/091-m488-m488.webp"
      },
      {
        "code": "M489",
        "item": "M489",
        "label": "M489",
        "src": "assets/swatches/cadoro/092-m489-m489.webp"
      },
      {
        "code": "M490",
        "item": "M490",
        "label": "M490",
        "src": "assets/swatches/cadoro/093-m490-m490.webp"
      },
      {
        "code": "M491",
        "item": "M491",
        "label": "M491",
        "src": "assets/swatches/cadoro/094-m491-m491.webp"
      },
      {
        "code": "M492",
        "item": "M492",
        "label": "M492",
        "src": "assets/swatches/cadoro/095-m492-m492.webp"
      }
    ]
  },
  "marcopolo-luxury": {
    "title": "Marcopolo Luxury",
    "items": [
      {
        "code": "Base",
        "item": "0070",
        "label": "Base Argento 0070",
        "src": "assets/swatches/marcopolo-luxury/001-base-argento-0070.webp"
      },
      {
        "code": "Base",
        "item": "0019",
        "label": "Base Bianco 0019",
        "src": "assets/swatches/marcopolo-luxury/002-base-bianco-0019.webp"
      },
      {
        "code": "Base",
        "item": "0170",
        "label": "Base Alluminio 0170",
        "src": "assets/swatches/marcopolo-luxury/003-base-alluminio-0170.webp"
      },
      {
        "code": "Base",
        "item": "0190",
        "label": "Base Oro 0190",
        "src": "assets/swatches/marcopolo-luxury/004-base-oro-0190.webp"
      },
      {
        "code": "Base",
        "item": "0195",
        "label": "Base OroZecchino 0195",
        "src": "assets/swatches/marcopolo-luxury/005-base-orozecchino-0195.webp"
      },
      {
        "code": "M001",
        "item": "M001",
        "label": "M001",
        "src": "assets/swatches/marcopolo-luxury/006-m001-m001.webp"
      },
      {
        "code": "M002",
        "item": "M002",
        "label": "M002",
        "src": "assets/swatches/marcopolo-luxury/007-m002-m002.webp"
      },
      {
        "code": "M003",
        "item": "M003",
        "label": "M003",
        "src": "assets/swatches/marcopolo-luxury/008-m003-m003.webp"
      },
      {
        "code": "M004",
        "item": "M004",
        "label": "M004",
        "src": "assets/swatches/marcopolo-luxury/009-m004-m004.webp"
      },
      {
        "code": "M005",
        "item": "M005",
        "label": "M005",
        "src": "assets/swatches/marcopolo-luxury/010-m005-m005.webp"
      },
      {
        "code": "M006",
        "item": "M006",
        "label": "M006",
        "src": "assets/swatches/marcopolo-luxury/011-m006-m006.webp"
      },
      {
        "code": "M007",
        "item": "M007",
        "label": "M007",
        "src": "assets/swatches/marcopolo-luxury/012-m007-m007.webp"
      },
      {
        "code": "M008",
        "item": "M008",
        "label": "M008",
        "src": "assets/swatches/marcopolo-luxury/013-m008-m008.webp"
      },
      {
        "code": "M009",
        "item": "M009",
        "label": "M009",
        "src": "assets/swatches/marcopolo-luxury/014-m009-m009.webp"
      },
      {
        "code": "M010",
        "item": "M010",
        "label": "M010",
        "src": "assets/swatches/marcopolo-luxury/015-m010-m010.webp"
      },
      {
        "code": "M011",
        "item": "M011",
        "label": "M011",
        "src": "assets/swatches/marcopolo-luxury/016-m011-m011.webp"
      },
      {
        "code": "M012",
        "item": "M012",
        "label": "M012",
        "src": "assets/swatches/marcopolo-luxury/017-m012-m012.webp"
      },
      {
        "code": "M013",
        "item": "M013",
        "label": "M013",
        "src": "assets/swatches/marcopolo-luxury/018-m013-m013.webp"
      },
      {
        "code": "M014",
        "item": "M014",
        "label": "M014",
        "src": "assets/swatches/marcopolo-luxury/019-m014-m014.webp"
      },
      {
        "code": "M015",
        "item": "M015",
        "label": "M015",
        "src": "assets/swatches/marcopolo-luxury/020-m015-m015.webp"
      },
      {
        "code": "M016",
        "item": "M016",
        "label": "M016",
        "src": "assets/swatches/marcopolo-luxury/021-m016-m016.webp"
      },
      {
        "code": "M017",
        "item": "M017",
        "label": "M017",
        "src": "assets/swatches/marcopolo-luxury/022-m017-m017.webp"
      },
      {
        "code": "M018",
        "item": "M018",
        "label": "M018",
        "src": "assets/swatches/marcopolo-luxury/023-m018-m018.webp"
      },
      {
        "code": "M019",
        "item": "M019",
        "label": "M019",
        "src": "assets/swatches/marcopolo-luxury/024-m019-m019.webp"
      },
      {
        "code": "M020",
        "item": "M020",
        "label": "M020",
        "src": "assets/swatches/marcopolo-luxury/025-m020-m020.webp"
      },
      {
        "code": "M021",
        "item": "M021",
        "label": "M021",
        "src": "assets/swatches/marcopolo-luxury/026-m021-m021.webp"
      },
      {
        "code": "M022",
        "item": "M022",
        "label": "M022",
        "src": "assets/swatches/marcopolo-luxury/027-m022-m022.webp"
      },
      {
        "code": "M023",
        "item": "M023",
        "label": "M023",
        "src": "assets/swatches/marcopolo-luxury/028-m023-m023.webp"
      },
      {
        "code": "M024",
        "item": "M024",
        "label": "M024",
        "src": "assets/swatches/marcopolo-luxury/029-m024-m024.webp"
      },
      {
        "code": "M025",
        "item": "M025",
        "label": "M025",
        "src": "assets/swatches/marcopolo-luxury/030-m025-m025.webp"
      },
      {
        "code": "M026",
        "item": "M026",
        "label": "M026",
        "src": "assets/swatches/marcopolo-luxury/031-m026-m026.webp"
      },
      {
        "code": "M027",
        "item": "M027",
        "label": "M027",
        "src": "assets/swatches/marcopolo-luxury/032-m027-m027.webp"
      },
      {
        "code": "M028",
        "item": "M028",
        "label": "M028",
        "src": "assets/swatches/marcopolo-luxury/033-m028-m028.webp"
      },
      {
        "code": "M029",
        "item": "M029",
        "label": "M029",
        "src": "assets/swatches/marcopolo-luxury/034-m029-m029.webp"
      },
      {
        "code": "M030",
        "item": "M030",
        "label": "M030",
        "src": "assets/swatches/marcopolo-luxury/035-m030-m030.webp"
      },
      {
        "code": "M031",
        "item": "M031",
        "label": "M031",
        "src": "assets/swatches/marcopolo-luxury/036-m031-m031.webp"
      },
      {
        "code": "M032",
        "item": "M032",
        "label": "M032",
        "src": "assets/swatches/marcopolo-luxury/037-m032-m032.webp"
      },
      {
        "code": "M033",
        "item": "M033",
        "label": "M033",
        "src": "assets/swatches/marcopolo-luxury/038-m033-m033.webp"
      },
      {
        "code": "M034",
        "item": "M034",
        "label": "M034",
        "src": "assets/swatches/marcopolo-luxury/039-m034-m034.webp"
      },
      {
        "code": "M035",
        "item": "M035",
        "label": "M035",
        "src": "assets/swatches/marcopolo-luxury/040-m035-m035.webp"
      },
      {
        "code": "M036",
        "item": "M036",
        "label": "M036",
        "src": "assets/swatches/marcopolo-luxury/041-m036-m036.webp"
      },
      {
        "code": "M037",
        "item": "M037",
        "label": "M037",
        "src": "assets/swatches/marcopolo-luxury/042-m037-m037.webp"
      },
      {
        "code": "M038",
        "item": "M038",
        "label": "M038",
        "src": "assets/swatches/marcopolo-luxury/043-m038-m038.webp"
      },
      {
        "code": "M039",
        "item": "M039",
        "label": "M039",
        "src": "assets/swatches/marcopolo-luxury/044-m039-m039.webp"
      },
      {
        "code": "M040",
        "item": "M040",
        "label": "M040",
        "src": "assets/swatches/marcopolo-luxury/045-m040-m040.webp"
      },
      {
        "code": "M041",
        "item": "M041",
        "label": "M041",
        "src": "assets/swatches/marcopolo-luxury/046-m041-m041.webp"
      },
      {
        "code": "M042",
        "item": "M042",
        "label": "M042",
        "src": "assets/swatches/marcopolo-luxury/047-m042-m042.webp"
      },
      {
        "code": "M043",
        "item": "M043",
        "label": "M043",
        "src": "assets/swatches/marcopolo-luxury/048-m043-m043.webp"
      },
      {
        "code": "M044",
        "item": "M044",
        "label": "M044",
        "src": "assets/swatches/marcopolo-luxury/049-m044-m044.webp"
      },
      {
        "code": "M045",
        "item": "M045",
        "label": "M045",
        "src": "assets/swatches/marcopolo-luxury/050-m045-m045.webp"
      },
      {
        "code": "M046",
        "item": "M046",
        "label": "M046",
        "src": "assets/swatches/marcopolo-luxury/051-m046-m046.webp"
      },
      {
        "code": "M047",
        "item": "M047",
        "label": "M047",
        "src": "assets/swatches/marcopolo-luxury/052-m047-m047.webp"
      },
      {
        "code": "M048",
        "item": "M048",
        "label": "M048",
        "src": "assets/swatches/marcopolo-luxury/053-m048-m048.webp"
      },
      {
        "code": "M049",
        "item": "M049",
        "label": "M049",
        "src": "assets/swatches/marcopolo-luxury/054-m049-m049.webp"
      },
      {
        "code": "M050",
        "item": "M050",
        "label": "M050",
        "src": "assets/swatches/marcopolo-luxury/055-m050-m050.webp"
      },
      {
        "code": "M051",
        "item": "M051",
        "label": "M051",
        "src": "assets/swatches/marcopolo-luxury/056-m051-m051.webp"
      },
      {
        "code": "M052",
        "item": "M052",
        "label": "M052",
        "src": "assets/swatches/marcopolo-luxury/057-m052-m052.webp"
      },
      {
        "code": "M053",
        "item": "M053",
        "label": "M053",
        "src": "assets/swatches/marcopolo-luxury/058-m053-m053.webp"
      },
      {
        "code": "M055",
        "item": "M055",
        "label": "M055",
        "src": "assets/swatches/marcopolo-luxury/059-m055-m055.webp"
      },
      {
        "code": "M056",
        "item": "M056",
        "label": "M056",
        "src": "assets/swatches/marcopolo-luxury/060-m056-m056.webp"
      },
      {
        "code": "M057",
        "item": "M057",
        "label": "M057",
        "src": "assets/swatches/marcopolo-luxury/061-m057-m057.webp"
      },
      {
        "code": "M058",
        "item": "M058",
        "label": "M058",
        "src": "assets/swatches/marcopolo-luxury/062-m058-m058.webp"
      },
      {
        "code": "M059",
        "item": "M059",
        "label": "M059",
        "src": "assets/swatches/marcopolo-luxury/063-m059-m059.webp"
      },
      {
        "code": "M060",
        "item": "M060",
        "label": "M060",
        "src": "assets/swatches/marcopolo-luxury/064-m060-m060.webp"
      },
      {
        "code": "M061",
        "item": "M061",
        "label": "M061",
        "src": "assets/swatches/marcopolo-luxury/065-m061-m061.webp"
      },
      {
        "code": "M062",
        "item": "M062",
        "label": "M062",
        "src": "assets/swatches/marcopolo-luxury/066-m062-m062.webp"
      },
      {
        "code": "M063",
        "item": "M063",
        "label": "M063",
        "src": "assets/swatches/marcopolo-luxury/067-m063-m063.webp"
      },
      {
        "code": "M064",
        "item": "M064",
        "label": "M064",
        "src": "assets/swatches/marcopolo-luxury/068-m064-m064.webp"
      },
      {
        "code": "M065",
        "item": "M065",
        "label": "M065",
        "src": "assets/swatches/marcopolo-luxury/069-m065-m065.webp"
      },
      {
        "code": "M066",
        "item": "M066",
        "label": "M066",
        "src": "assets/swatches/marcopolo-luxury/070-m066-m066.webp"
      },
      {
        "code": "M067",
        "item": "M067",
        "label": "M067",
        "src": "assets/swatches/marcopolo-luxury/071-m067-m067.webp"
      },
      {
        "code": "M068",
        "item": "M068",
        "label": "M068",
        "src": "assets/swatches/marcopolo-luxury/072-m068-m068.webp"
      },
      {
        "code": "M069",
        "item": "M069",
        "label": "M069",
        "src": "assets/swatches/marcopolo-luxury/073-m069-m069.webp"
      },
      {
        "code": "M070",
        "item": "M070",
        "label": "M070",
        "src": "assets/swatches/marcopolo-luxury/074-m070-m070.webp"
      },
      {
        "code": "M071",
        "item": "M071",
        "label": "M071",
        "src": "assets/swatches/marcopolo-luxury/075-m071-m071.webp"
      },
      {
        "code": "M072",
        "item": "M072",
        "label": "M072",
        "src": "assets/swatches/marcopolo-luxury/076-m072-m072.webp"
      },
      {
        "code": "M073",
        "item": "M073",
        "label": "M073",
        "src": "assets/swatches/marcopolo-luxury/077-m073-m073.webp"
      },
      {
        "code": "M074",
        "item": "M074",
        "label": "M074",
        "src": "assets/swatches/marcopolo-luxury/078-m074-m074.webp"
      },
      {
        "code": "M075",
        "item": "M075",
        "label": "M075",
        "src": "assets/swatches/marcopolo-luxury/079-m075-m075.webp"
      },
      {
        "code": "M076",
        "item": "M076",
        "label": "M076",
        "src": "assets/swatches/marcopolo-luxury/080-m076-m076.webp"
      }
    ]
  },
  "cadoro-velvet": {
    "title": "Cadoro Velvet",
    "items": [
      {
        "code": "Base",
        "item": "0019",
        "label": "Base 0019",
        "src": "assets/swatches/cadoro-velvet/001-base-0019.webp"
      },
      {
        "code": "Base",
        "item": "0070",
        "label": "Base 0070",
        "src": "assets/swatches/cadoro-velvet/002-base-0070.webp"
      },
      {
        "code": "M601",
        "item": "M601",
        "label": "M601",
        "src": "assets/swatches/cadoro-velvet/003-m601-m601.webp"
      },
      {
        "code": "M602",
        "item": "M602",
        "label": "M602",
        "src": "assets/swatches/cadoro-velvet/004-m602-m602.webp"
      },
      {
        "code": "M603",
        "item": "M603",
        "label": "M603",
        "src": "assets/swatches/cadoro-velvet/005-m603-m603.webp"
      },
      {
        "code": "M604",
        "item": "M604",
        "label": "M604",
        "src": "assets/swatches/cadoro-velvet/006-m604-m604.webp"
      },
      {
        "code": "M605",
        "item": "M605",
        "label": "M605",
        "src": "assets/swatches/cadoro-velvet/007-m605-m605.webp"
      },
      {
        "code": "M606",
        "item": "M606",
        "label": "M606",
        "src": "assets/swatches/cadoro-velvet/008-m606-m606.webp"
      },
      {
        "code": "M607",
        "item": "M607",
        "label": "M607",
        "src": "assets/swatches/cadoro-velvet/009-m607-m607.webp"
      },
      {
        "code": "M608",
        "item": "M608",
        "label": "M608",
        "src": "assets/swatches/cadoro-velvet/010-m608-m608.webp"
      },
      {
        "code": "M609",
        "item": "M609",
        "label": "M609",
        "src": "assets/swatches/cadoro-velvet/011-m609-m609.webp"
      },
      {
        "code": "M610",
        "item": "M610",
        "label": "M610",
        "src": "assets/swatches/cadoro-velvet/012-m610-m610.webp"
      },
      {
        "code": "M611",
        "item": "M611",
        "label": "M611",
        "src": "assets/swatches/cadoro-velvet/013-m611-m611.webp"
      },
      {
        "code": "M612",
        "item": "M612",
        "label": "M612",
        "src": "assets/swatches/cadoro-velvet/014-m612-m612.webp"
      },
      {
        "code": "M613",
        "item": "M613",
        "label": "M613",
        "src": "assets/swatches/cadoro-velvet/015-m613-m613.webp"
      },
      {
        "code": "M614",
        "item": "M614",
        "label": "M614",
        "src": "assets/swatches/cadoro-velvet/016-m614-m614.webp"
      },
      {
        "code": "M615",
        "item": "M615",
        "label": "M615",
        "src": "assets/swatches/cadoro-velvet/017-m615-m615.webp"
      },
      {
        "code": "M616",
        "item": "M616",
        "label": "M616",
        "src": "assets/swatches/cadoro-velvet/018-m616-m616.webp"
      },
      {
        "code": "M617",
        "item": "M617",
        "label": "M617",
        "src": "assets/swatches/cadoro-velvet/019-m617-m617.webp"
      },
      {
        "code": "M618",
        "item": "M618",
        "label": "M618",
        "src": "assets/swatches/cadoro-velvet/020-m618-m618.webp"
      },
      {
        "code": "M619",
        "item": "M619",
        "label": "M619",
        "src": "assets/swatches/cadoro-velvet/021-m619-m619.webp"
      },
      {
        "code": "M620",
        "item": "M620",
        "label": "M620",
        "src": "assets/swatches/cadoro-velvet/022-m620-m620.webp"
      },
      {
        "code": "M621",
        "item": "M621",
        "label": "M621",
        "src": "assets/swatches/cadoro-velvet/023-m621-m621.webp"
      },
      {
        "code": "M622",
        "item": "M622",
        "label": "M622",
        "src": "assets/swatches/cadoro-velvet/024-m622-m622.webp"
      },
      {
        "code": "M623",
        "item": "M623",
        "label": "M623",
        "src": "assets/swatches/cadoro-velvet/025-m623-m623.webp"
      },
      {
        "code": "M624",
        "item": "M624",
        "label": "M624",
        "src": "assets/swatches/cadoro-velvet/026-m624-m624.webp"
      },
      {
        "code": "M625",
        "item": "M625",
        "label": "M625",
        "src": "assets/swatches/cadoro-velvet/027-m625-m625.webp"
      },
      {
        "code": "M626",
        "item": "M626",
        "label": "M626",
        "src": "assets/swatches/cadoro-velvet/028-m626-m626.webp"
      },
      {
        "code": "M627",
        "item": "M627",
        "label": "M627",
        "src": "assets/swatches/cadoro-velvet/029-m627-m627.webp"
      },
      {
        "code": "M628",
        "item": "M628",
        "label": "M628",
        "src": "assets/swatches/cadoro-velvet/030-m628-m628.webp"
      },
      {
        "code": "M629",
        "item": "M629",
        "label": "M629",
        "src": "assets/swatches/cadoro-velvet/031-m629-m629.webp"
      },
      {
        "code": "M630",
        "item": "M630",
        "label": "M630",
        "src": "assets/swatches/cadoro-velvet/032-m630-m630.webp"
      },
      {
        "code": "M631",
        "item": "M631",
        "label": "M631",
        "src": "assets/swatches/cadoro-velvet/033-m631-m631.webp"
      },
      {
        "code": "M632",
        "item": "M632",
        "label": "M632",
        "src": "assets/swatches/cadoro-velvet/034-m632-m632.webp"
      },
      {
        "code": "M633",
        "item": "M633",
        "label": "M633",
        "src": "assets/swatches/cadoro-velvet/035-m633-m633.webp"
      },
      {
        "code": "M634",
        "item": "M634",
        "label": "M634",
        "src": "assets/swatches/cadoro-velvet/036-m634-m634.webp"
      },
      {
        "code": "M635",
        "item": "M635",
        "label": "M635",
        "src": "assets/swatches/cadoro-velvet/037-m635-m635.webp"
      },
      {
        "code": "M636",
        "item": "M636",
        "label": "M636",
        "src": "assets/swatches/cadoro-velvet/038-m636-m636.webp"
      },
      {
        "code": "M637",
        "item": "M637",
        "label": "M637",
        "src": "assets/swatches/cadoro-velvet/039-m637-m637.webp"
      },
      {
        "code": "M638",
        "item": "M638",
        "label": "M638",
        "src": "assets/swatches/cadoro-velvet/040-m638-m638.webp"
      },
      {
        "code": "M639",
        "item": "M639",
        "label": "M639",
        "src": "assets/swatches/cadoro-velvet/041-m639-m639.webp"
      },
      {
        "code": "M640",
        "item": "M640",
        "label": "M640",
        "src": "assets/swatches/cadoro-velvet/042-m640-m640.webp"
      },
      {
        "code": "M641",
        "item": "M641",
        "label": "M641",
        "src": "assets/swatches/cadoro-velvet/043-m641-m641.webp"
      },
      {
        "code": "M642",
        "item": "M642",
        "label": "M642",
        "src": "assets/swatches/cadoro-velvet/044-m642-m642.webp"
      },
      {
        "code": "M643",
        "item": "M643",
        "label": "M643",
        "src": "assets/swatches/cadoro-velvet/045-m643-m643.webp"
      },
      {
        "code": "M644",
        "item": "M644",
        "label": "M644",
        "src": "assets/swatches/cadoro-velvet/046-m644-m644.webp"
      },
      {
        "code": "M645",
        "item": "M645",
        "label": "M645",
        "src": "assets/swatches/cadoro-velvet/047-m645-m645.webp"
      },
      {
        "code": "M646",
        "item": "M646",
        "label": "M646",
        "src": "assets/swatches/cadoro-velvet/048-m646-m646.webp"
      },
      {
        "code": "M647",
        "item": "M647",
        "label": "M647",
        "src": "assets/swatches/cadoro-velvet/049-m647-m647.webp"
      },
      {
        "code": "M648",
        "item": "M648",
        "label": "M648",
        "src": "assets/swatches/cadoro-velvet/050-m648-m648.webp"
      },
      {
        "code": "M649",
        "item": "M649",
        "label": "M649",
        "src": "assets/swatches/cadoro-velvet/051-m649-m649.webp"
      },
      {
        "code": "M650",
        "item": "M650",
        "label": "M650",
        "src": "assets/swatches/cadoro-velvet/052-m650-m650.webp"
      },
      {
        "code": "M651",
        "item": "M651",
        "label": "M651",
        "src": "assets/swatches/cadoro-velvet/053-m651-m651.webp"
      },
      {
        "code": "M652",
        "item": "M652",
        "label": "M652",
        "src": "assets/swatches/cadoro-velvet/054-m652-m652.webp"
      },
      {
        "code": "M653",
        "item": "M653",
        "label": "M653",
        "src": "assets/swatches/cadoro-velvet/055-m653-m653.webp"
      },
      {
        "code": "M654",
        "item": "M654",
        "label": "M654",
        "src": "assets/swatches/cadoro-velvet/056-m654-m654.webp"
      },
      {
        "code": "M655",
        "item": "M655",
        "label": "M655",
        "src": "assets/swatches/cadoro-velvet/057-m655-m655.webp"
      },
      {
        "code": "M658",
        "item": "M658",
        "label": "M658",
        "src": "assets/swatches/cadoro-velvet/058-m658-m658.webp"
      },
      {
        "code": "M659",
        "item": "M659",
        "label": "M659",
        "src": "assets/swatches/cadoro-velvet/059-m659-m659.webp"
      }
    ]
  }
};
