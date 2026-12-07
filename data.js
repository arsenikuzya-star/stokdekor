// Данные каталога Стокдекор. Источники: sanmarco-vernici.ru и kraskibrizmoscow.ru.
// Изображения — локальные ассеты в assets/. Файл генерируется, но правится вручную.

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
    "sourceUrl": "https://sanmarco-vernici.ru/cadoro.html",
    "gallery": [
      "assets/products/cadoro-bianco/gal-1.webp",
      "assets/products/cadoro-bianco/gal-2.webp",
      "assets/products/cadoro-bianco/gal-3.webp",
      "assets/products/cadoro-bianco/gal-4.webp",
      "assets/products/cadoro-bianco/gal-5.webp",
      "assets/products/cadoro-bianco/gal-6.webp"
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
    "sourceUrl": "https://sanmarco-vernici.ru/cavenier.html",
    "gallery": [
      "assets/products/cavenier-argento/gal-1.webp",
      "assets/products/cavenier-argento/gal-2.webp",
      "assets/products/cavenier-argento/gal-3.webp",
      "assets/products/cavenier-argento/gal-4.webp",
      "assets/products/cavenier-argento/gal-5.webp"
    ]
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
    "sourceUrl": "https://sanmarco-vernici.ru/cadoro-velvet.html",
    "gallery": [
      "assets/products/cadoro-velvet-argento/gal-1.webp",
      "assets/products/cadoro-velvet-argento/gal-2.webp",
      "assets/products/cadoro-velvet-argento/gal-3.webp"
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
    "sourceUrl": "https://sanmarco-vernici.ru/marcopolo-luxury.html",
    "gallery": [
      "assets/products/marco-polo-luxury-argento/gal-1.webp",
      "assets/products/marco-polo-luxury-argento/gal-2.webp",
      "assets/products/marco-polo-luxury-argento/gal-3.webp",
      "assets/products/marco-polo-luxury-argento/gal-4.webp",
      "assets/products/marco-polo-luxury-argento/gal-5.webp",
      "assets/products/marco-polo-luxury-argento/gal-6.webp"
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
    "sourceUrl": "https://sanmarco-vernici.ru/velatura.html",
    "gallery": [
      "assets/products/velature-neutro/gal-1.webp",
      "assets/products/velature-neutro/gal-2.webp",
      "assets/products/velature-neutro/gal-3.webp"
    ]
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
    "sourceUrl": "https://sanmarco-vernici.ru/intonachino-minerale.html",
    "gallery": [
      "assets/products/intonachino-minerale/gal-1.webp",
      "assets/products/intonachino-minerale/gal-2.webp",
      "assets/products/intonachino-minerale/gal-3.webp",
      "assets/products/intonachino-minerale/gal-4.webp",
      "assets/products/intonachino-minerale/gal-5.webp",
      "assets/products/intonachino-minerale/gal-6.webp"
    ]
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
    "sourceUrl": "https://sanmarco-vernici.ru/marmorino-classico---marmorino-klassiko---25kg.html",
    "gallery": [
      "assets/products/marmorino/gal-1.webp",
      "assets/products/marmorino/gal-2.webp",
      "assets/products/marmorino/gal-3.webp",
      "assets/products/marmorino/gal-4.webp",
      "assets/products/marmorino/gal-5.webp",
      "assets/products/marmorino/gal-6.webp"
    ]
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
    "sourceUrl": "https://sanmarco-vernici.ru/stucco-veneto-stucco-veneto.html",
    "gallery": [
      "assets/products/stucco-veneto/gal-1.webp",
      "assets/products/stucco-veneto/gal-2.webp",
      "assets/products/stucco-veneto/gal-3.webp",
      "assets/products/stucco-veneto/gal-4.webp",
      "assets/products/stucco-veneto/gal-5.webp",
      "assets/products/stucco-veneto/gal-6.webp"
    ]
  }
];

const effects = [
  {
    "id": "sm-392-392-rustik",
    "number": "392",
    "title": "392 Рустик",
    "family": "Фактурные",
    "intro": "Рустик — фактурная штукатурка, которую наносят в два слоя: первый кладут гладко, а второй, после полного высыхания, сразу прорабатывают кельмой, шпателем, жёсткой кистью или фактурным валиком. Выступающие места приглаживают, когда материал начинает подсыхать. Основание готовят грунтом глубокого проникновения Фикс Супер и грунтовкой Фон.",
    "tools": [
      "Кельма Pavan 816/PIT 200*80 трапеция из нержавеющей стали"
    ],
    "steps": [
      {
        "text": "Универсальный грунт глубокого проникновения Фикс Супер,материал разбавляется водой в соотношении 1 литр грунтовки к 1-1,5 литрам воды. Далее Грунтовка Фон Нанесение можно выполнять кистью, валиком или краскопультом. Допускается разбавление грунтовки Фон водой до 10% по массе.",
        "materialName": "",
        "materialSlug": null
      },
      {
        "text": "Штукатурку Рустик тщательно перемешать. Нанесение материала следует начинать с верхнего левого угла стены, двигаясь к правому нижнему. Нанесение первого слоя выполняется кельмой или шпателем гладко, полностью перекрывая основу. Второй слой материала наносится после полного высыхания первого слоя. Не дожидаясь высыхания материала, используем подходящий инструмент для создания фактурного рисунка: шпатель, кельму, кисть с жестким ворсом, фактурный валик и т.д. Как только поверхность материала начнет подсыхать, при необходимости, пригладить шпателем слишком выступающие места.",
        "materialName": "",
        "materialSlug": null
      }
    ],
    "tags": [
      "фактурное",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/392-rustik.html",
    "mainLocal": "assets/effects/sm-392-392-rustik/main.webp",
    "interiorLocal": [
      "assets/effects/sm-392-392-rustik/interior-1.webp",
      "assets/effects/sm-392-392-rustik/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Фикс Супер + грунтовка Фон",
      "layers": "2 слоя штукатурки Рустик по грунтам Фикс Супер и Фон",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-392-392-rustik/main.webp",
      "assets/effects/sm-392-392-rustik/interior-1.webp",
      "assets/effects/sm-392-392-rustik/interior-2.webp",
      "assets/effects/sm-392-392-rustik/step-1.webp",
      "assets/effects/sm-392-392-rustik/step-2.webp"
    ]
  },
  {
    "id": "sm-389-389-art-beton",
    "number": "389",
    "title": "389 Art Beton",
    "family": "Бетон и лофт",
    "intro": "Art Beton даёт поверхность, похожую на хорошо заглаженный бетон: тонкий слой Art beton наносят кельмой, сразу проходят велюровым валиком, создавая шагрень, а после лёгкого подсыхания приглаживают кельмой. Второй слой добавляют при желании, чтобы усилить глубину рисунка. Перед этим стены покрывают грунт-краской Colore Struttura; для защиты рекомендуются лаки VELETTA или BARRIERA.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Colore Struttura. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore Struttura",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную декоративную краску Art beton. Первый слой с помощью кельмы равномерным тонким слоем.Не дожидаясь высыхания, с помощью велюрового валика создать шагрень на всей поверхности.Дать материалу немного подсохнуть и с помощью кельмы пригладить всю поверхность.После полного высыхания первого слоя, при желании, можно нанести второй аналогичным способом.Для дополнительной защиты рекомендуем использовать лаки VELETTA или BARRIERA.",
        "materialName": "Art beton",
        "materialSlug": null
      }
    ],
    "tags": [
      "карта мира",
      "двухцветный",
      "фактурное",
      "повышенная",
      "шпатель/кельма"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/389-art-beton.html",
    "mainLocal": "assets/effects/sm-389-389-art-beton/main.webp",
    "interiorLocal": [
      "assets/effects/sm-389-389-art-beton/interior-1.webp",
      "assets/effects/sm-389-389-art-beton/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore Struttura с кварцевым наполнителем, 1 слой, валик",
      "layers": "2 слоя: Colore Struttura → Art beton (второй слой при желании)",
      "finish": "под защитным лаком VELETTA или BARRIERA",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-389-389-art-beton/main.webp",
      "assets/effects/sm-389-389-art-beton/interior-1.webp",
      "assets/effects/sm-389-389-art-beton/interior-2.webp",
      "assets/effects/sm-389-389-art-beton/step-1.webp",
      "assets/effects/sm-389-389-art-beton/step-2.webp"
    ]
  },
  {
    "id": "sm-387-387-plastica-decoro",
    "number": "387",
    "title": "387 Plastica-Decoro",
    "family": "Венецианские",
    "intro": "Plastica Decoro строит мягкую венецианскую поверхность из двух слоёв: первый кельмой заполняет плоскость однородно, второй наносят участками и, пока материал сырой, вводят второй оттенок и приглаживают. Такая последовательность даёт плавные переходы цвета и лёгкую глубину, без резких границ. Под штукатурку идёт грунт-краска Colore в один слой, нанесённая валиком.",
    "tools": [],
    "steps": [
      {
        "text": "На изначально прогрунтованные стены наносится грунт-краска Colore. Наносится валиком в один слой. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Plastica Decoro. Первый слой наносится кельмой, второй наносится по высохшему первому вначале кельмой и по сырому добавляется второй оттенок, после приглаживается. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, позволяя материалу лишь немного подсохнуть и после приглаживают.",
        "materialName": "Plastica Decoro",
        "materialSlug": null
      }
    ],
    "tags": [
      "двухцветный",
      "венецианская",
      "гладкое",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/387-plastica-decoro.html",
    "mainLocal": "assets/effects/sm-387-387-plastica-decoro/main.webp",
    "interiorLocal": [
      "assets/effects/sm-387-387-plastica-decoro/interior-1.webp",
      "assets/effects/sm-387-387-plastica-decoro/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore, 1 слой, валик",
      "layers": "2 слоя: Colore → Plastica Decoro (второй слой со вторым оттенком)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-387-387-plastica-decoro/main.webp",
      "assets/effects/sm-387-387-plastica-decoro/interior-1.webp",
      "assets/effects/sm-387-387-plastica-decoro/interior-2.webp",
      "assets/effects/sm-387-387-plastica-decoro/step-1.webp",
      "assets/effects/sm-387-387-plastica-decoro/step-2.webp"
    ]
  },
  {
    "id": "sm-385-385-travertino",
    "number": "385",
    "title": "385 Travertino",
    "family": "Травертин",
    "intro": "Известковая Travertino уложена в два слоя: второй идёт участками вторым цветом, и его приглаживают, пока материал не высох. Допускается наносить второй слой кельмой «на отлип» или валиком с последующим приглаживанием. Основание — Colore Struttura с кварцевым наполнителем; для защиты от влажной уборки поверх рекомендуют матовый лак Barriera.",
    "tools": [
      "Кельма PAVAN 894 нерж. 200*80 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Colore Struttura. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore Struttura",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Travertino. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят вторым цветом участками, позволяя материалу лишь немного подсохнуть, и приглаживают. Допускается нанесение второго слоя кельмой \"на отлип\" или валиком с последующим приглаживанием.",
        "materialName": "Travertino",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [
      "авторское",
      "фактурное",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/385-travertino.html",
    "mainLocal": "assets/effects/sm-385-385-travertino/main.webp",
    "interiorLocal": [
      "assets/effects/sm-385-385-travertino/interior-1.webp",
      "assets/effects/sm-385-385-travertino/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore Struttura, 1 слой, валик",
      "layers": "2 слоя: Colore Struttura → Travertino (второй слой вторым цветом)",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-385-385-travertino/main.webp",
      "assets/effects/sm-385-385-travertino/interior-1.webp",
      "assets/effects/sm-385-385-travertino/interior-2.webp",
      "assets/effects/sm-385-385-travertino/step-1.webp",
      "assets/effects/sm-385-385-travertino/step-2.webp"
    ]
  },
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
      "assets/effects/sm-379-379-stucco-veneziano/interior-2.webp",
      "assets/effects/sm-379-379-stucco-veneziano/step-1.webp",
      "assets/effects/sm-379-379-stucco-veneziano/step-2.webp"
    ]
  },
  {
    "id": "sm-378-378-sabbia-di-luna",
    "number": "378",
    "title": "378 Sabbia di Luna",
    "family": "Шёлк и песок",
    "intro": "Sabbia di Luna — декоративная краска с песчаной составляющей, которую наносят кистью всего в один слой. Пока материал не высох, песчинки распределяют кистью, собирая нужный узор; именно это движение и задаёт рисунок поверхности. Цвет финиша поддерживает грунт-краска Colore, а матовый лак Barriera добавляет стойкость к влажной уборке.",
    "tools": [
      "Кисть плоская для декора фуксия 102 мм"
    ],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Colore наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративную краску Sabbia di luna. Данный материал наносится кистью всего в один слой. При нанесении материала, необходимо пока он еще не высох, кистью распределить песчинки таким образом, чтобы они создали необходимый узор на стене.",
        "materialName": "Sabbia di luna",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [
      "песок",
      "двухцветный",
      "фактурное",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/378-sabbia-di-luna.html",
    "mainLocal": "assets/effects/sm-378-378-sabbia-di-luna/main.webp",
    "interiorLocal": [
      "assets/effects/sm-378-378-sabbia-di-luna/interior-1.webp",
      "assets/effects/sm-378-378-sabbia-di-luna/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore в цвет финиша, 1 слой",
      "layers": "1 слой: Colore → Sabbia di luna → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-378-378-sabbia-di-luna/main.webp",
      "assets/effects/sm-378-378-sabbia-di-luna/interior-1.webp",
      "assets/effects/sm-378-378-sabbia-di-luna/interior-2.webp",
      "assets/effects/sm-378-378-sabbia-di-luna/step-1.webp",
      "assets/effects/sm-378-378-sabbia-di-luna/step-2.webp"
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
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/interior-2.webp",
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/step-1.webp",
      "assets/effects/sm-301-dekorativniy-effekt-301-intonachino-minerale-t511-velature-a642-70/step-2.webp"
    ]
  },
  {
    "id": "sm-391-391-rustik",
    "number": "391",
    "title": "391 Рустик",
    "family": "Фактурные",
    "intro": "Второй слой Рустика не ждут до полного высыхания — по нему сразу работают шпателем, кельмой, жёсткой кистью или фактурным валиком, а слишком высокие выступы приглаживают шпателем. Первый слой кладут гладко, полностью перекрывая основу. Подготовка включает грунт Фикс Супер и грунтовку Фон, которую наносят кистью, валиком или краскопультом.",
    "tools": [],
    "steps": [
      {
        "text": "Универсальный грунт глубокого проникновения Фикс Супер,материал разбавляется водой в соотношении 1 литр грунтовки к 1-1,5 литрам воды. Далее Грунтовка Фон Нанесение можно выполнять кистью, валиком или краскопультом. Допускается разбавление грунтовки Фон водой до 10% по массе.",
        "materialName": "",
        "materialSlug": null
      },
      {
        "text": "Штукатурку Рустик тщательно перемешать. Нанесение материала следует начинать с верхнего левого угла стены, двигаясь к правому нижнему. Нанесение первого слоя выполняется кельмой или шпателем гладко, полностью перекрывая основу. Второй слой материала наносится после полного высыхания первого слоя. Не дожидаясь высыхания материала, используем подходящий инструмент для создания фактурного рисунка: шпатель, кельму, кисть с жестким ворсом, фактурный валик и т.д. Как только поверхность материала начнет подсыхать, при необходимости, пригладить шпателем слишком выступающие места.",
        "materialName": "",
        "materialSlug": null
      }
    ],
    "tags": [
      "авторское",
      "фактурное",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/391-rustik.html",
    "mainLocal": "assets/effects/sm-391-391-rustik/main.webp",
    "interiorLocal": [
      "assets/effects/sm-391-391-rustik/interior-1.webp",
      "assets/effects/sm-391-391-rustik/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт Фикс Супер + грунтовка Фон, кисть, валик или краскопульт",
      "layers": "2 слоя штукатурки Рустик по грунтам Фикс Супер и Фон",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-391-391-rustik/main.webp",
      "assets/effects/sm-391-391-rustik/interior-1.webp",
      "assets/effects/sm-391-391-rustik/interior-2.webp",
      "assets/effects/sm-391-391-rustik/step-1.webp",
      "assets/effects/sm-391-391-rustik/step-2.webp"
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
    "id": "sm-365-365-alcantara",
    "number": "365",
    "title": "365 Alcantara",
    "family": "Авторские",
    "intro": "Alcantara — декоративная краска, которую ведут кельмой: первый слой заполняет поверхность, второй идёт в хаотичных направлениях и создаёт тонкий рисунок следа. Грунт-краска Base колеруется в цвет финиша. Защитное матовое лессирующее покрытие Finitura наносят валиком в один слой — оно добавляет стойкость к мокрой уборке.",
    "tools": [
      "Кельма PAVAN 844 нерж. 200*80 с резиновой ручкой box \"Золото Венеции\"",
      "Шпатель PAVAN венецианский 60 мм"
    ],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Base наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Base",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративную краску Alcantara. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой после высыхания первого наносят кельмой в хаотичных направлениях. Важно не допускать однонаправленных движений, так как след от кельмы будет формировать рисунок фактуры.",
        "materialName": "Alcantara",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лессирующего покрытия Finitura для усиленной защиты к мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Finitura",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/365-alcantara.html",
    "mainLocal": "assets/effects/sm-365-365-alcantara/main.webp",
    "interiorLocal": [
      "assets/effects/sm-365-365-alcantara/interior-1.webp",
      "assets/effects/sm-365-365-alcantara/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Base в цвет финиша, 1 слой",
      "layers": "2 слоя: Base → Alcantara → Finitura",
      "finish": "матовая, под защитным матовым лессирующим покрытием Finitura",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-365-365-alcantara/main.webp",
      "assets/effects/sm-365-365-alcantara/interior-1.webp",
      "assets/effects/sm-365-365-alcantara/interior-2.webp"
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
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/interior-2.webp",
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/step-1.webp",
      "assets/effects/sm-299-299-marmo-antico-119y---velature-a641-50/step-2.webp"
    ]
  },
  {
    "id": "sm-390-390",
    "number": "390",
    "title": "390 Рустик",
    "family": "Фактурные",
    "intro": "Здесь Рустик показан как авторская фактура: штукатурку кладут в два слоя, и по второму, ещё влажному, прорабатывают рисунок подручным инструментом — шпателем, кельмой, жёсткой кистью или фактурным валиком. Выступающие места приглаживают, когда поверхность начинает подсыхать. Грунты Фикс Супер и Фон готовят основание и выравнивают впитывание.",
    "tools": [],
    "steps": [
      {
        "text": "Универсальный грунт глубокого проникновения Фикс Супер,материал разбавляется водой в соотношении 1 литр грунтовки к 1-1,5 литрам воды. Далее Грунтовка Фон Нанесение можно выполнять кистью, валиком или краскопультом. Допускается разбавление грунтовки Фон водой до 10% по массе.",
        "materialName": "",
        "materialSlug": null
      },
      {
        "text": "Штукатурку Рустик тщательно перемешать. Нанесение материала следует начинать с верхнего левого угла стены, двигаясь к правому нижнему. Нанесение первого слоя выполняется кельмой или шпателем гладко, полностью перекрывая основу. Второй слой материала наносится после полного высыхания первого слоя. Не дожидаясь высыхания материала, используем подходящий инструмент для создания фактурного рисунка: шпатель, кельму, кисть с жестким ворсом, фактурный валик и т.д. Как только поверхность материала начнет подсыхать, при необходимости, пригладить шпателем слишком выступающие места.",
        "materialName": "",
        "materialSlug": null
      }
    ],
    "tags": [
      "фактурное",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/390.html",
    "mainLocal": "assets/effects/sm-390-390/main.webp",
    "interiorLocal": [
      "assets/effects/sm-390-390/interior-1.webp",
      "assets/effects/sm-390-390/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт Фикс Супер + грунтовка Фон",
      "layers": "2 слоя штукатурки Рустик по грунтам Фикс Супер и Фон",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-390-390/main.webp",
      "assets/effects/sm-390-390/interior-1.webp",
      "assets/effects/sm-390-390/interior-2.webp",
      "assets/effects/sm-390-390/step-1.webp",
      "assets/effects/sm-390-390/step-2.webp"
    ]
  },
  {
    "id": "sm-347-347-seta-argento",
    "number": "347",
    "title": "347 Seta Argento",
    "family": "Металл и перламутр",
    "intro": "Seta Argento — декоративная краска с перламутровым отливом. После первого слоя кельмой второй наносят в два этапа: материал распределяют кельмой или валиком и, пока он сырой, прорабатывают кельмой или специальной шайбой, получая мерцающий рисунок. Завершает матовое лессирующее покрытие Finitura в один слой; грунт — Base в цвет финиша.",
    "tools": [
      "Кельма круглая пластик шайба 100/3 мм Kuhlen",
      "Шпатель PAVAN венецианский 100 мм"
    ],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Base наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Base",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративную краску Seta. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой после высыхания первого наносят в 2 этапа: сначала кельмой или валиком наносят материал на поверхность, и пока она еще сырая, кельмой или специальной шайбой начинают создавать данный эффект. Важно не допускать однонаправленных движений, так как след от кельмы будет формировать рисунок фактуры.",
        "materialName": "Seta",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лессирующего покрытия Finitura для усиленной защиты к мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Finitura",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/347-seta-argento.html",
    "mainLocal": "assets/effects/sm-347-347-seta-argento/main.webp",
    "interiorLocal": [
      "assets/effects/sm-347-347-seta-argento/interior-1.webp",
      "assets/effects/sm-347-347-seta-argento/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Base в цвет финиша, 1 слой",
      "layers": "2 слоя: Base → Seta → Finitura",
      "finish": "матовая, под защитным матовым лессирующим покрытием Finitura",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-347-347-seta-argento/main.webp",
      "assets/effects/sm-347-347-seta-argento/interior-1.webp",
      "assets/effects/sm-347-347-seta-argento/interior-2.webp",
      "assets/effects/sm-347-347-seta-argento/step-1.webp",
      "assets/effects/sm-347-347-seta-argento/step-2.webp"
    ]
  },
  {
    "id": "sm-364-364-traverta",
    "number": "364",
    "title": "364 Traverta",
    "family": "Авторские",
    "intro": "Traverta строит поверхность с кавернами и тонкими линиями: второй слой кладут почти полностью, а во время высыхания можно прочертить острым металлическим предметом борозды. Затем поверхность приглаживают. Для подчёркивания фактуры и защиты идёт матовый состав Cera Decor, который наносят губкой; основание — Primer Di Quarzo.",
    "tools": [
      "Кельма PAVAN 894 нерж. 240*100 с пластиковой ручкой",
      "Шпатель PAVAN венецианский 80 мм"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Traverta. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят почти полностью, оставляя небольшие каверны, и, позволяя материалу подсохнуть, приглаживают. Допускается прочерчивание металлическим острым предметом линий для создания эффекта геометрии (делается во время высыхания второго слоя).",
        "materialName": "Traverta",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на штукатурке и придания защиты к влажной уборке наносим защитный матовый лессирующий состав Cera Decor. Наносится губкой в 1 слой.",
        "materialName": "Cera Decor",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/364-traverta.html",
    "mainLocal": "assets/effects/sm-364-364-traverta/main.webp",
    "interiorLocal": [
      "assets/effects/sm-364-364-traverta/interior-1.webp",
      "assets/effects/sm-364-364-traverta/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "2 слоя: Primer Di Quarzo → Traverta → Cera Decor",
      "finish": "матовая, под защитным матовым составом Cera Decor",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-364-364-traverta/main.webp",
      "assets/effects/sm-364-364-traverta/interior-1.webp",
      "assets/effects/sm-364-364-traverta/interior-2.webp"
    ]
  },
  {
    "id": "sm-336-336-perline",
    "number": "336",
    "title": "336 Perline",
    "family": "Металл и перламутр",
    "intro": "Perline — декоративная краска, которую ведут кистью: оба слоя наносят однородно, но избегают однонаправленных движений, потому что след ворса и создаёт рисунок. Поверхность получается тонкой, с мягким переливом. Грунт-краска Colore колеруется в цвет финиша, а матовый лак Barriera в один слой защищает от влажной уборки.",
    "tools": [
      "Кисть плоская 120 мм"
    ],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Colore наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративную краску Perline. Первый слой наносится кистью, однородно, заполняя поверхность. Второй слой также наносят однородно кистью. Важно не допускать однонаправленных движений кистью, так как след от ворса будет формировать рисунок фактуры.",
        "materialName": "Perline",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/336-perline.html",
    "mainLocal": "assets/effects/sm-336-336-perline/main.webp",
    "interiorLocal": [
      "assets/effects/sm-336-336-perline/interior-1.webp",
      "assets/effects/sm-336-336-perline/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore в цвет финиша, 1 слой",
      "layers": "2 слоя: Colore → Perline → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-336-336-perline/main.webp",
      "assets/effects/sm-336-336-perline/interior-1.webp",
      "assets/effects/sm-336-336-perline/interior-2.webp",
      "assets/effects/sm-336-336-perline/step-1.webp",
      "assets/effects/sm-336-336-perline/step-2.webp"
    ]
  },
  {
    "id": "sm-340-340-travertino",
    "number": "340",
    "title": "340 Travertino",
    "family": "Травертин",
    "intro": "Известковая Travertino Naturale укладывается в два слоя: первый заполняет поверхность и задаёт рисунок, второй идёт участками и приглаживается по сырому. Фактура читается спокойно, без резкого рельефа. Под штукатурку — Primer Di Quarzo с кварцевым наполнителем, сверху — матовый защитный состав Pastello Vernici.",
    "tools": [
      "Кельма Pavan 816/PIT 200*80 трапеция из нержавеющей стали"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную известковую штукатурку Travertino Naturale. Первый слой наносится кельмой, однородно, заполняя поверхность и создавая необходимый рисунок. Второй слой наносят участками, создавая фактуру и приглаживают по сырому.",
        "materialName": "Travertino Naturale",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового состава Pastello Vernici для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Pastello Vernici",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/340-travertino.html",
    "mainLocal": "assets/effects/sm-340-340-travertino/main.webp",
    "interiorLocal": [
      "assets/effects/sm-340-340-travertino/interior-1.webp",
      "assets/effects/sm-340-340-travertino/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "2 слоя: Primer Di Quarzo → Travertino Naturale → Pastello Vernici",
      "finish": "матовая, под защитным матовым составом Pastello Vernici",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-340-340-travertino/main.webp",
      "assets/effects/sm-340-340-travertino/interior-1.webp",
      "assets/effects/sm-340-340-travertino/interior-2.webp"
    ]
  },
  {
    "id": "sm-363-363-barilievo",
    "number": "363",
    "title": "363 Barilievo",
    "family": "Авторские",
    "intro": "Barilievo — пластичная шпаклёвка, из которой строится тонко рельефная текстура: второй слой наносят шпателями участками и приглаживают по сырому, а после высыхания при необходимости проходят шкуркой. Первый слой кельмой закрывает плоскость. Фактуру подчёркивает перламутровый лак Perla Vernici, который наносят металлическим или резиновым шпателем.",
    "tools": [
      "Губка морская натуральная PAVAN",
      "Кельма PAVAN 825 нерж. 200*80 с деревянной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт-краска Base. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Base",
        "materialSlug": null
      },
      {
        "text": "Наносим пластичную шпаклевку Barilievo. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят шпателями участками, и по сырому начинают приглаживать, чтобы создать тонко рельефную текстуру. По высохшему второму слою допускается использование шкурки для удаления неровностей.",
        "materialName": "Barilievo",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на предыдущем слое и придания защиты к влажной уборке наносим защитный перламутровый лак Perla Vernici. Наносится металлическим или резиновым шпателем в 1 слой. Материал может колероваться в различные тона по каталогу.",
        "materialName": "Perla Vernici",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/363-barilievo.html",
    "mainLocal": "assets/effects/sm-363-363-barilievo/main.webp",
    "interiorLocal": [
      "assets/effects/sm-363-363-barilievo/interior-1.webp",
      "assets/effects/sm-363-363-barilievo/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Base, 1 слой",
      "layers": "2 слоя: Base → Barilievo → Perla Vernici",
      "finish": "под защитным перламутровым лаком Perla Vernici",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-363-363-barilievo/main.webp",
      "assets/effects/sm-363-363-barilievo/interior-1.webp",
      "assets/effects/sm-363-363-barilievo/interior-2.webp"
    ]
  },
  {
    "id": "sm-343-343-art-beton",
    "number": "343",
    "title": "343 Art Beton",
    "family": "Бетон и лофт",
    "intro": "В этом Art Beton под фактурной штукатуркой лежит перламутровая металлизированная краска Effetto Metallico — она даёт мягкое свечение из-под слоя. Перед нанесением Art Beton поверхность оклеивают малярным скотчем, задавая геометрию, штукатурку кладут кельмой в один слой, а после поверхностного высыхания скотч снимают. Основание — Primer Di Quarzo.",
    "tools": [
      "Кельма PAVAN 894 нерж. 240*100 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим перламутровую металлизированную краску Effetto Metallico. Наносится кельмой, однородно, заполняя поверхность.",
        "materialName": "Effetto Metallico",
        "materialSlug": null
      },
      {
        "text": "Перед нанесением штукатурки проклеиваем скотч , создавая желаемую геометрию поверхности. Далее наносим фактурную штукатурку Art Beton кельмой однородно в один слой. После поверхностного высыхания отрываем скотч.",
        "materialName": "Art Beton",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/343-art-beton.html",
    "mainLocal": "assets/effects/sm-343-343-art-beton/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "2 слоя: Primer Di Quarzo → Effetto Metallico → Art Beton (1 слой по скотчу)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-343-343-art-beton/main.webp",
      "assets/effects/sm-343-343-art-beton/extra-1.webp",
      "assets/effects/sm-343-343-art-beton/extra-2.webp",
      "assets/effects/sm-343-343-art-beton/extra-3.webp"
    ]
  },
  {
    "id": "sm-335-335-plastica---decoro",
    "number": "335",
    "title": "335 Plastica - Decoro",
    "family": "Металл и перламутр",
    "intro": "Plastica Decoro здесь работает как двухцветная фактура: первый слой кельмой ложится однородно, второй наносят участками и по сырому вводят второй оттенок, после чего приглаживают. Переходы получаются мягкими, с глубиной. Грунт-краска Colore в один слой готовит основание и задаёт общий тон.",
    "tools": [],
    "steps": [
      {
        "text": "На изначально прогрунтованные стены наносится грунт-краска Colore. Наносится валиком в один слой. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Plastica Decoro. Первый слой наносится кельмой, второй наносится по высохшему первому вначале кельмой и по сырому добавляется второй оттенок, после приглаживается. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, позволяя материалу лишь немного подсохнуть и после приглаживают.",
        "materialName": "Plastica Decoro",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/335-plastica---decoro.html",
    "mainLocal": "assets/effects/sm-335-335-plastica---decoro/main.webp",
    "interiorLocal": [
      "assets/effects/sm-335-335-plastica---decoro/interior-1.webp",
      "assets/effects/sm-335-335-plastica---decoro/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore, 1 слой",
      "layers": "2 слоя: Colore → Plastica Decoro (второй слой со вторым оттенком)",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-335-335-plastica---decoro/main.webp",
      "assets/effects/sm-335-335-plastica---decoro/interior-1.webp",
      "assets/effects/sm-335-335-plastica---decoro/interior-2.webp",
      "assets/effects/sm-335-335-plastica---decoro/step-1.webp",
      "assets/effects/sm-335-335-plastica---decoro/step-2.webp"
    ]
  },
  {
    "id": "sm-376-376-provence",
    "number": "376",
    "title": "376 Provence",
    "family": "Травертин",
    "intro": "Provence — фактурная штукатурка, которую наносят кельмой в один-два слоя в зависимости от нужной толщины рельефа; второй слой наращивает рисунок участками. После полного высыхания идёт полупрозрачный лессирующий слой Safari, который проявляет рельеф. Основание — Colore Struttura, защита — матовый лак Barriera.",
    "tools": [
      "Кельма PAVAN 817 PV пластиковая белая 240*100"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Colore Struttura. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore Struttura",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Provence. Материал наносится кельмой в 1-2 слоя, в зависимости от желаемой толщины и рельефа фактуры. Первый слой наносится однородно, заполняя поверхность. Второй слой при необходимости наносят участками, наращивая рельеф до необходимого. После полного высыхания наносят лессирующий слой полупрозрачного материала Safari.",
        "materialName": "Provence",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [
      "травертин",
      "фактурное",
      "повышенная"
    ],
    "sourceUrl": "https://sanmarco-vernici.ru/376-provence.html",
    "mainLocal": "assets/effects/sm-376-376-provence/main.webp",
    "interiorLocal": [
      "assets/effects/sm-376-376-provence/interior-1.webp",
      "assets/effects/sm-376-376-provence/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore Struttura, 1 слой",
      "layers": "1–2 слоя: Colore Struttura → Provence → Safari → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-376-376-provence/main.webp",
      "assets/effects/sm-376-376-provence/interior-1.webp",
      "assets/effects/sm-376-376-provence/interior-2.webp",
      "assets/effects/sm-376-376-provence/step-1.webp",
      "assets/effects/sm-376-376-provence/step-2.webp"
    ]
  },
  {
    "id": "sm-330-330-art-beton",
    "number": "330",
    "title": "330 Art Beton",
    "family": "Бетон и лофт",
    "intro": "Art Beton строит сдержанную бетонную плоскость: первый слой кельмой заполняет поверхность, второй наносят участками, дают подсохнуть и приглаживают. Второй слой можно вести другим цветом — тогда рисунок становится заметнее. Грунт-краска Colore Struttura с кварцевым наполнителем и матовый лак Barriera завершают систему.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Colore Struttura. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore Struttura",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Art Beton. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят участками, позволяя материалу подсохнуть, и приглаживают. Допускается нанесение второго слоя другим цветом с последующим приглаживанием.",
        "materialName": "Art Beton",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/330-art-beton.html",
    "mainLocal": "assets/effects/sm-330-330-art-beton/main.webp",
    "interiorLocal": [
      "assets/effects/sm-330-330-art-beton/interior-1.webp",
      "assets/effects/sm-330-330-art-beton/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore Struttura, 1 слой",
      "layers": "2 слоя: Colore Struttura → Art Beton → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-330-330-art-beton/main.webp",
      "assets/effects/sm-330-330-art-beton/interior-1.webp",
      "assets/effects/sm-330-330-art-beton/interior-2.webp",
      "assets/effects/sm-330-330-art-beton/step-1.webp",
      "assets/effects/sm-330-330-art-beton/step-2.webp"
    ]
  },
  {
    "id": "sm-311-311-art-beton",
    "number": "311",
    "title": "311 Art Beton",
    "family": "Бетон и лофт",
    "intro": "Бетонная фактура Art Beton держится на двух слоях штукатурки: первый кладут кельмой ровно, второй — участками, с приглаживанием по подсохшему материалу. Поверхность выходит матовой, с мягкими перепадами тона. Перед работой стены покрывают Colore Struttura в один слой, а для стойкости к влажной уборке рекомендуют матовый лак Barriera.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Colore Struttura. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore Struttura",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Art Beton. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят участками, позволяя материалу подсохнуть, и приглаживают. Допускается нанесение второго слоя другим цветом с последующим приглаживанием.",
        "materialName": "Art Beton",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/311-art-beton.html",
    "mainLocal": "assets/effects/sm-311-311-art-beton/main.webp",
    "interiorLocal": [
      "assets/effects/sm-311-311-art-beton/interior-1.webp",
      "assets/effects/sm-311-311-art-beton/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore Struttura, 1 слой",
      "layers": "2 слоя: Colore Struttura → Art Beton → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-311-311-art-beton/main.webp",
      "assets/effects/sm-311-311-art-beton/interior-1.webp",
      "assets/effects/sm-311-311-art-beton/interior-2.webp",
      "assets/effects/sm-311-311-art-beton/step-1.webp",
      "assets/effects/sm-311-311-art-beton/step-2.webp"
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
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/interior-2.webp",
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/step-1.webp",
      "assets/effects/sm-304-304-marmorino-classico-t505---marmorino-classico-t505-90---velature-baza/step-2.webp"
    ]
  },
  {
    "id": "sm-358-358-rustic",
    "number": "358",
    "title": "358 Rustic",
    "family": "Авторские",
    "intro": "Rustic — фактурная штукатурка, которую можно вести в один или два слоя, подбирая толщину под задуманный рельеф. Готовую поверхность закрепляют матовым лессирующим составом Cera Decor: его наносят губкой в один слой, и он же выделяет фактуру. Основание — Primer Di Quarzo с кварцевым наполнителем.",
    "tools": [
      "Губка целлюлоза полумесяц",
      "Кельма Pavan 816/PIT 240*100 трапеция из нержавеющей стали"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Rustic. Допускается нанесение в 1-2 слоя, в зависимости от выбранной фактуры.",
        "materialName": "Rustic",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на штукатурке и придания защиты к влажной уборке наносим защитный матовый лессирующий состав Cera Decor. Наносится губкой в 1 слой.",
        "materialName": "Cera Decor",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/358-rustic.html",
    "mainLocal": "assets/effects/sm-358-358-rustic/main.webp",
    "interiorLocal": [
      "assets/effects/sm-358-358-rustic/interior-1.webp",
      "assets/effects/sm-358-358-rustic/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "1–2 слоя: Primer Di Quarzo → Rustic → Cera Decor",
      "finish": "матовая, под защитным матовым лессирующим составом Cera Decor",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-358-358-rustic/main.webp",
      "assets/effects/sm-358-358-rustic/interior-1.webp",
      "assets/effects/sm-358-358-rustic/interior-2.webp"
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
      "assets/effects/sm-302-302-rilievo---cadoro-0617/interior-2.webp",
      "assets/effects/sm-302-302-rilievo---cadoro-0617/step-1.webp",
      "assets/effects/sm-302-302-rilievo---cadoro-0617/step-2.webp"
    ]
  },
  {
    "id": "sm-357-357-romano",
    "number": "357",
    "title": "357 Romano",
    "family": "Авторские",
    "intro": "Romano начинают с ровного тонкого слоя от угла до угла; после высыхания второй слой наносят фактурным валиком или кельмой и проходят специальной щёткой-гребёнкой, которая и создаёт рисунок. Завершает перламутровый лак Perla Vernici, нанесённый губкой или валиком в один слой, причём в несколько цветов. Основание — Primer Di Quarzo.",
    "tools": [
      "Губка целлюлоза полумесяц",
      "Кельма SB-PT-E нерж. 200*80 с эргономичной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Romano. Первый слой наносим ровно тонким слоем, заполняя поверхность от угла до угла. После высыхания, наносим второй слой фактурным валиком или кельмой, с последующим применением специальной щетки гребенки для создания подобного эффекта.",
        "materialName": "Romano",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на штукатурке и придания защиты к влажной уборке наносим защитный перламутровый лак Perla Vernici в несколько цветов. Наносится губкой или валиком в 1 слой.",
        "materialName": "Perla Vernici",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/357-romano.html",
    "mainLocal": "assets/effects/sm-357-357-romano/main.webp",
    "interiorLocal": [
      "assets/effects/sm-357-357-romano/interior-1.webp",
      "assets/effects/sm-357-357-romano/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "2 слоя: Primer Di Quarzo → Romano → Perla Vernici",
      "finish": "под защитным перламутровым лаком Perla Vernici",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-357-357-romano/main.webp",
      "assets/effects/sm-357-357-romano/interior-1.webp",
      "assets/effects/sm-357-357-romano/interior-2.webp"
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
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/interior-2.webp",
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/step-1.webp",
      "assets/effects/sm-298-298-marcopolo-luxury-oro-zecchino--concret-art-c124---s120/step-2.webp"
    ]
  },
  {
    "id": "sm-353-353-barilievo",
    "number": "353",
    "title": "353 Barilievo",
    "family": "Авторские",
    "intro": "В этой версии Barilievo второй слой наносят кельмой круговыми движениями, и на поверхности остаются завитки-вензели. Первый слой закрывает плоскость однородно, а после высыхания неровности при желании снимают шкуркой. Фактуру выделяет матовый восковой состав Cera Decor, нанесённый губкой в один слой.",
    "tools": [
      "Губка морская натуральная PAVAN",
      "Шпатель PAVAN венецианский 100 мм",
      "Кельма SB-PT-E нерж. 200*80 с эргономичной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт-краска Base. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Base",
        "materialSlug": null
      },
      {
        "text": "Наносим пластичную шпаклевку Barilievo. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят кельмой круговыми движениями, создавая фактуру вензелей. По высохшему второму слою допускается использование шкурки для удаления неровностей.",
        "materialName": "Barilievo",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на предыдущем слое и придания защиты к влажной уборке наносим защитный матовый лессирующий состав на основе воска Cera Decor. Наносится губкой в 1 слой. Материал может колероваться в различные тона по каталогу.",
        "materialName": "Cera Decor",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/353-barilievo.html",
    "mainLocal": "assets/effects/sm-353-353-barilievo/main.webp",
    "interiorLocal": [
      "assets/effects/sm-353-353-barilievo/interior-1.webp",
      "assets/effects/sm-353-353-barilievo/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Base, 1 слой",
      "layers": "2 слоя: Base → Barilievo → Cera Decor",
      "finish": "матовая, под защитным матовым восковым составом Cera Decor",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-353-353-barilievo/main.webp",
      "assets/effects/sm-353-353-barilievo/interior-1.webp",
      "assets/effects/sm-353-353-barilievo/interior-2.webp",
      "assets/effects/sm-353-353-barilievo/step-1.webp",
      "assets/effects/sm-353-353-barilievo/step-2.webp"
    ]
  },
  {
    "id": "sm-310-310-travertino",
    "number": "310",
    "title": "310 Travertino",
    "family": "Травертин",
    "intro": "Travertino ведут в два слоя: первый кельмой задаёт рисунок, второй наносят другим цветом участками, а затем проявляют лессирующим составом Pelle. Получается травертиновая плоскость с цветовой глубиной и спокойным рельефом. Под штукатурку — Colore Struttura, поверх — матовый лак Barriera для стойкости к мокрой уборке.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Colore Struttura. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore Struttura",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Travertino. Первый слой наносится кельмой, однородно, заполняя поверхность и создавая необходимый рисунок. Второй слой наносят в другом цвете участками, создавая фактуру. После используют лессирующий состав Pelle для придания декоративного эффекта.",
        "materialName": "Travertino",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/310-travertino.html",
    "mainLocal": "assets/effects/sm-310-310-travertino/main.webp",
    "interiorLocal": [
      "assets/effects/sm-310-310-travertino/interior-1.webp",
      "assets/effects/sm-310-310-travertino/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore Struttura, 1 слой",
      "layers": "2 слоя: Colore Struttura → Travertino → Pelle → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-310-310-travertino/main.webp",
      "assets/effects/sm-310-310-travertino/interior-1.webp",
      "assets/effects/sm-310-310-travertino/interior-2.webp",
      "assets/effects/sm-310-310-travertino/step-1.webp",
      "assets/effects/sm-310-310-travertino/step-2.webp"
    ]
  },
  {
    "id": "sm-350-350-traverta",
    "number": "350",
    "title": "350 Traverta",
    "family": "Авторские",
    "intro": "Traverta создаёт травертиновую поверхность с продирами: второй слой кладут полностью и по сырому процарапывают ребром кельмы или специальной щёткой, после чего приглаживают. Штукатурка колеруется по каталогу. Фактуру подчёркивает матовый лессирующий Pastello Vernici, нанесённый губкой; основание — Primer Di Quarzo.",
    "tools": [
      "Губка целлюлоза полумесяц",
      "Кельма PAVAN 894 нерж. 240*100 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Traverta. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят полностью, и по сырому начинают кельмой ребром продирать поверхность, создавая продиры. Как альтернатива, можно создавать продиры специальным декоративным инструментом (щеткой). Далее материалу дают немного подсохнуть и приглаживают. Штукатурка может колероваться в разные тона по каталогу.",
        "materialName": "Traverta",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на штукатурке и придания защиты к влажной уборке наносим защитный матовый лессирующий состав Pastello Vernici. Наносится губкой в 1 слой. Материал может колероваться в различные тона по каталогу.",
        "materialName": "Pastello Vernici",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/350-traverta.html",
    "mainLocal": "assets/effects/sm-350-350-traverta/main.webp",
    "interiorLocal": [
      "assets/effects/sm-350-350-traverta/interior-1.webp",
      "assets/effects/sm-350-350-traverta/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "2 слоя: Primer Di Quarzo → Traverta → Pastello Vernici",
      "finish": "матовая, под защитным матовым лессирующим составом Pastello Vernici",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-350-350-traverta/main.webp",
      "assets/effects/sm-350-350-traverta/interior-1.webp",
      "assets/effects/sm-350-350-traverta/interior-2.webp",
      "assets/effects/sm-350-350-traverta/step-1.webp",
      "assets/effects/sm-350-350-traverta/step-2.webp"
    ]
  },
  {
    "id": "sm-348-348-sollievo",
    "number": "348",
    "title": "348 Sollievo",
    "family": "Авторские",
    "intro": "Sollievo — фактурная штукатурка, которую кладут в один-два слоя, наращивая нужную толщину рельефа. Чем плотнее слой, тем заметнее игра света на выступах. Готовую поверхность закрепляют и подчёркивают матовым лессирующим составом Cera Decor, нанесённым губкой в один слой. Основание — Primer Di Quarzo с кварцевым наполнителем.",
    "tools": [
      "Губка искусственная для декора 160х110х60",
      "Кельма PAVAN 803 нерж. 240*100 с деревянной ручкой"
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Sollievo. Допускается нанесение в 1-2 слоя, в зависимости от необходимой толщины создаваемого рельефа.",
        "materialName": "Sollievo",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на штукатурке и придания защиты к влажной уборке наносим защитный матовый лессирующий состав Cera Decor. Наносится губкой в 1 слой.",
        "materialName": "Cera Decor",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/348-sollievo.html",
    "mainLocal": "assets/effects/sm-348-348-sollievo/main.webp",
    "interiorLocal": [
      "assets/effects/sm-348-348-sollievo/interior-1.webp",
      "assets/effects/sm-348-348-sollievo/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "1–2 слоя: Primer Di Quarzo → Sollievo → Cera Decor",
      "finish": "матовая, под защитным матовым лессирующим составом Cera Decor",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-348-348-sollievo/main.webp",
      "assets/effects/sm-348-348-sollievo/interior-1.webp",
      "assets/effects/sm-348-348-sollievo/interior-2.webp",
      "assets/effects/sm-348-348-sollievo/step-1.webp",
      "assets/effects/sm-348-348-sollievo/step-2.webp"
    ]
  },
  {
    "id": "sm-345-345-traverta",
    "number": "345",
    "title": "345 Traverta",
    "family": "Авторские",
    "intro": "Здесь Traverta завершает перламутровый состав Seta: травертиновую фактуру с продирами получают во втором слое, процарапывая его ребром кельмы или щёткой, а затем приглаживают. Seta наносят губкой в один слой, и он даёт мягкое мерцание. Основание — Primer Di Quarzo; штукатурка колеруется по каталогу.",
    "tools": [
      "Губка целлюлоза полумесяц",
      "Кельма PAVAN 844 нерж. 240*100 с резиновой ручкой box \"Золото Венеции\""
    ],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Traverta. Первый слой наносится кельмой, однородно, заполняя поверхность. Второй слой наносят полностью, и по сырому начинают кельмой ребром продирать поверхность, создавая продиры. Как альтернатива, можно создавать продиры специальным декоративным инструментом (щеткой). Далее материалу дают немного подсохнуть и приглаживают. Штукатурка может колероваться в разные тона по каталогу.",
        "materialName": "Traverta",
        "materialSlug": null
      },
      {
        "text": "Для выделения ранее созданной фактуры на штукатурке и придания защиты к влажной уборке наносим защитный перламутровый лессирующий состав Seta. Наносится губкой в 1 слой. Материал может колероваться в различные тона по каталогу.",
        "materialName": "Seta",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/345-traverta.html",
    "mainLocal": "assets/effects/sm-345-345-traverta/main.webp",
    "interiorLocal": [
      "assets/effects/sm-345-345-traverta/interior-1.webp",
      "assets/effects/sm-345-345-traverta/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Primer Di Quarzo, 1 слой",
      "layers": "2 слоя: Primer Di Quarzo → Traverta → Seta",
      "finish": "под защитным перламутровым лессирующим составом Seta",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-345-345-traverta/main.webp",
      "assets/effects/sm-345-345-traverta/interior-1.webp",
      "assets/effects/sm-345-345-traverta/interior-2.webp",
      "assets/effects/sm-345-345-traverta/step-1.webp",
      "assets/effects/sm-345-345-traverta/step-2.webp",
      "assets/effects/sm-345-345-traverta/step-3.webp"
    ]
  },
  {
    "id": "sm-344-344-lucetezza-alluminio",
    "number": "344",
    "title": "344 Lucetezza Alluminio",
    "family": "Авторские",
    "intro": "Lucetezza — декоративная краска с песчаной составляющей: её наносят кистью в один слой вертикальными движениями, а в первые минуты после нанесения распределяют песок по поверхности, формируя текстуру. Рисунок получается сдержанным, с лёгким металлическим отблеском. Грунт — Base в цвет финиша, защита — матовое покрытие Finitura.",
    "tools": [
      "Кисть плоская 120 мм",
      "Кисть плоская для декора фуксия 102 мм"
    ],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Base наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Base",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративную краску Lucetezza. Материал наносится в 1 слой, кистью, в вертикальных направлениях. После нанесения , в течении первых 15-20 минут, у мастера есть время чтобы распределить песок по поверхности, сформировав необходимую текстуру.",
        "materialName": "Lucetezza",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лессирующего покрытия Finitura для усиленной защиты к мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Finitura",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/344-lucetezza-alluminio.html",
    "mainLocal": "assets/effects/sm-344-344-lucetezza-alluminio/main.webp",
    "interiorLocal": [
      "assets/effects/sm-344-344-lucetezza-alluminio/interior-1.webp",
      "assets/effects/sm-344-344-lucetezza-alluminio/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Base в цвет финиша, 1 слой",
      "layers": "1 слой: Base → Lucetezza → Finitura",
      "finish": "матовая, под защитным матовым лессирующим покрытием Finitura",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-344-344-lucetezza-alluminio/main.webp",
      "assets/effects/sm-344-344-lucetezza-alluminio/interior-1.webp",
      "assets/effects/sm-344-344-lucetezza-alluminio/interior-2.webp",
      "assets/effects/sm-344-344-lucetezza-alluminio/step-1.webp",
      "assets/effects/sm-344-344-lucetezza-alluminio/step-2.webp",
      "assets/effects/sm-344-344-lucetezza-alluminio/step-3.webp"
    ]
  },
  {
    "id": "sm-337-337-materica",
    "number": "337",
    "title": "337 Materica",
    "family": "Авторские",
    "intro": "Materica — акриловая штукатурка, которую ведут в два слоя: первый равномерно закрывает плоскость, второй идёт горизонтально и местами оставляет кратеры, похожие на природные выщерблины. При приглаживании они читаются как рельеф камня. Сверху губкой наносят Velature — он укрепляет поверхность и добавляет стойкость к мытью. Основание — Color Quarz Primer.",
    "tools": [
      "Кельма Pavan 816/PIT 200*80 трапеция из нержавеющей стали"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Наносим акриловую штукатурку Materica в два слоя, создавая рисунок. Для этого первый слой наносим равномерно от угла до угла, заполняя поверхность. Второй слой наносим в горизонтальных направлениях, заполняя поверхность и оставляя в некоторых местах кратеры, которые потом при приглаживании будут образовать визуально похожие на природные выщерблины поверхности.",
        "materialName": "Materica",
        "materialSlug": null
      },
      {
        "text": "Для укрепления и стойкости к моющей способности наносим лессирующий состав Velature. Наносят губкой.",
        "materialName": "Velature",
        "materialSlug": "velature-neutro"
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/337-materica.html",
    "mainLocal": "assets/effects/sm-337-337-materica/main.webp",
    "interiorLocal": [
      "assets/effects/sm-337-337-materica/interior-1.webp",
      "assets/effects/sm-337-337-materica/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Materica → Velature",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-337-337-materica/main.webp",
      "assets/effects/sm-337-337-materica/interior-1.webp",
      "assets/effects/sm-337-337-materica/interior-2.webp"
    ]
  },
  {
    "id": "sm-327-327-bellisimo",
    "number": "327",
    "title": "327 Bellisimo",
    "family": "Авторские",
    "intro": "Bellissimo наносят кельмой в вертикальных направлениях: первый слой заполняет плоскость, второй идёт после высыхания, и по сырому вводится второй оттенок — неколерованная база. Для более контрастного или мягкого эффекта местами возвращают первый цвет. Грунт-краска Colore и матовый лак Barriera дополняют систему.",
    "tools": [],
    "steps": [
      {
        "text": "Колерованная под цвет финишного покрытия грунт-краска Colore наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore",
        "materialSlug": null
      },
      {
        "text": "Наносим декоративную краску Bellissimo. Первый слой наносится кельмой, однородно, заполняя поверхность. Наносить нужно в вертикальных направлениях. Второй слой после высыхания первого наносят кельмой также в вертикальных направлениях. По сырому , не высохшему слою добавляем второй оттенок, не колерованную базу. В зависимости от желаемого эффекта, более контрастного или менее, допускается сверху опять местами нанести первый цвет.",
        "materialName": "Bellissimo",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/327-bellisimo.html",
    "mainLocal": "assets/effects/sm-327-327-bellisimo/main.webp",
    "interiorLocal": [
      "assets/effects/sm-327-327-bellisimo/interior-1.webp",
      "assets/effects/sm-327-327-bellisimo/interior-2.webp"
    ],
    "specs": {
      "base": "Грунт-краска Colore в цвет финиша, 1 слой",
      "layers": "2 слоя: Colore → Bellissimo (второй слой со вторым оттенком) → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-327-327-bellisimo/main.webp",
      "assets/effects/sm-327-327-bellisimo/interior-1.webp",
      "assets/effects/sm-327-327-bellisimo/interior-2.webp",
      "assets/effects/sm-327-327-bellisimo/step-1.webp",
      "assets/effects/sm-327-327-bellisimo/step-2.webp"
    ]
  },
  {
    "id": "sm-306-306-barilievo-morskaya-gubka",
    "number": "306",
    "title": "306 Barilievo",
    "family": "Авторские",
    "intro": "В этой системе Barilievo получает выраженную фактуру: второй слой наносят морской губкой и затем приглаживают кельмой. Сверху идёт лессирующее покрытие Lucetezza, слегка разведённое водой и нанесённое губкой или кистью хаотичными мазками. Основание — Primer Di Quarzo в один слой.",
    "tools": [
      "Кельма PAVAN 894 нерж. 200*80 с пластиковой ручкой"
    ],
    "steps": [
      {
        "text": "Грунтовка глубокого проникновения с кварцевым наполнителем Primer Di Quarzo. Наносится валиком в один слой. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Primer Di Quarzo",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Barilievo. Первый слой наносится кельмой, второй наносится по высохшему первому вначале морской губкой, после приглаживается кельмой. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, позволяя материалу лишь немного подсохнуть.",
        "materialName": "Barilievo",
        "materialSlug": null
      },
      {
        "text": "Наносим лессирующее покрытие Lucetezza в выбранном цвете. Материал разбавляется немного водой, наносится при помощи губки или кисти хаотичными мазками.",
        "materialName": "Lucetezza",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/306-barilievo-morskaya-gubka.html",
    "mainLocal": "assets/effects/sm-306-306-barilievo-morskaya-gubka/main.webp",
    "interiorLocal": [
      "assets/effects/sm-306-306-barilievo-morskaya-gubka/interior-1.webp",
      "assets/effects/sm-306-306-barilievo-morskaya-gubka/interior-2.webp"
    ],
    "specs": {
      "base": "Грунтовка глубокого проникновения Primer Di Quarzo, 1 слой",
      "layers": "2 слоя: Primer Di Quarzo → Barilievo → Lucetezza",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-306-306-barilievo-morskaya-gubka/main.webp",
      "assets/effects/sm-306-306-barilievo-morskaya-gubka/interior-1.webp",
      "assets/effects/sm-306-306-barilievo-morskaya-gubka/interior-2.webp"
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
      "assets/effects/sm-297-297-concret-art-c140---baza/interior-2.webp",
      "assets/effects/sm-297-297-concret-art-c140---baza/step-1.webp",
      "assets/effects/sm-297-297-concret-art-c140---baza/step-2.webp"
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
      "assets/effects/sm-296-296-fenice-t647---t617---baza/interior-2.webp",
      "assets/effects/sm-296-296-fenice-t647---t617---baza/step-1.webp",
      "assets/effects/sm-296-296-fenice-t647---t617---baza/step-2.webp"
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
      "assets/effects/sm-281-281-intonachino-minerale-t516-t524/extra-1.webp",
      "assets/effects/sm-281-281-intonachino-minerale-t516-t524/extra-2.webp",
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
    ]
  },
  {
    "id": "sm-288-288-muratore-119y---perlaceo",
    "number": "288",
    "title": "288 Muratore 119Y + Perlaceo",
    "family": "Металл и перламутр",
    "intro": "Muratore наносят кельмой в два слоя: первый однородно, второй участками — так формируется рисунок. Завершает мерцающий Perlaceo, который наносят губкой по высохшей поверхности; он даёт перламутровый отблеск и дополнительную защиту. Основание — Color Quarz Primer в один слой.",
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
        "text": "Фактурная штукатурка Muratore. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, создавая рисунок.",
        "materialName": "Muratore",
        "materialSlug": "muratore-bianco"
      },
      {
        "text": "Мерцающий состав Perlaceo. Наносят губкой по высохшему предыдущему слою для создания декоративного эффекта и дополнительной защиты материала.",
        "materialName": "Perlaceo",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/288-muratore-119y---perlaceo.html",
    "mainLocal": "assets/effects/sm-288-288-muratore-119y---perlaceo/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Muratore → Perlaceo",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-288-288-muratore-119y---perlaceo/main.webp",
      "assets/effects/sm-288-288-muratore-119y---perlaceo/extra-1.webp",
      "assets/effects/sm-288-288-muratore-119y---perlaceo/extra-2.webp",
      "assets/effects/sm-288-288-muratore-119y---perlaceo/extra-3.webp"
    ]
  },
  {
    "id": "sm-287-287-muratore-131y---lunanuova-argento",
    "number": "287",
    "title": "287 Muratore 131Y + Lunanuova (argento)",
    "family": "Металл и перламутр",
    "intro": "Muratore даёт каменную основу из двух слоёв кельмой, второй из которых наносят участками. Сверху губкой или кистью идёт мерцающий Lunanuova в серебристом тоне — он проявляет фактуру и защищает материал. Основание — Color Quarz Primer глубокого проникновения в один слой.",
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
        "text": "Фактурная штукатурка Muratore. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, создавая рисунок.",
        "materialName": "Muratore",
        "materialSlug": "muratore-bianco"
      },
      {
        "text": "Мерцающий состав Lunanuova. Наносят губкой или кистью по высохшему предыдущему слою для создания декоративного эффекта и дополнительной защиты материала.",
        "materialName": "Lunanuova",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/287-muratore-131y---lunanuova-argento.html",
    "mainLocal": "assets/effects/sm-287-287-muratore-131y---lunanuova-argento/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Muratore → Lunanuova",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-287-287-muratore-131y---lunanuova-argento/main.webp",
      "assets/effects/sm-287-287-muratore-131y---lunanuova-argento/extra-1.webp",
      "assets/effects/sm-287-287-muratore-131y---lunanuova-argento/extra-2.webp"
    ]
  },
  {
    "id": "sm-315-315-travertino",
    "number": "315",
    "title": "315 Travertino",
    "family": "Травертин",
    "intro": "Двухцветный вариант Travertino: кельмой первый слой заполняет плоскость, второй наносят другим оттенком участками, а затем поверхность проходят составом Pelle, который добавляет глубину. Рисунок получается мягким, без жёсткого рельефа. Основание — Colore Struttura, финиш защищает матовый лак Barriera.",
    "tools": [],
    "steps": [
      {
        "text": "Грунт-краска с кварцевым наполнителем Colore Struttura. Наносится валиком в один слой на изначально прогрунтованные стены. Можно разбавить водой на 5-15% водой в зависимости от впитывающей способности поверхности.",
        "materialName": "Colore Struttura",
        "materialSlug": null
      },
      {
        "text": "Наносим фактурную штукатурку Travertino. Первый слой наносится кельмой, однородно, заполняя поверхность и создавая необходимый рисунок. Второй слой наносят в другом цвете участками, создавая фактуру. После используют лессирующий состав Pelle для придания декоративного эффекта.",
        "materialName": "Travertino",
        "materialSlug": null
      },
      {
        "text": "Рекомендуется использование защитного матового лака Barriera для усиленной защите мокрой уборке. Наносится валиком в 1 слой.",
        "materialName": "Barriera",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/315-travertino.html",
    "mainLocal": "assets/effects/sm-315-315-travertino/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт-краска Colore Struttura, 1 слой",
      "layers": "2 слоя: Colore Struttura → Travertino → Pelle → лак Barriera",
      "finish": "матовая, под защитным матовым лаком Barriera",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-315-315-travertino/main.webp",
      "assets/effects/sm-315-315-travertino/extra-1.webp",
      "assets/effects/sm-315-315-travertino/extra-2.webp",
      "assets/effects/sm-315-315-travertino/extra-3.webp"
    ]
  },
  {
    "id": "sm-284-284-muratore---easy-art-argento",
    "number": "284",
    "title": "284 Muratore + Easy Art (argento)",
    "family": "Металл и перламутр",
    "intro": "Muratore укладывают кельмой в два слоя, второй — участками, чтобы получился рисунок. Сверху губкой наносят лессирующий Easy Art в серебристом тоне: он подчёркивает фактуру и защищает материал. Основание — Color Quarz Primer, нанесённый валиком в один слой.",
    "tools": [
      "5674 100 Кельма нержавеющая с пластиковой ручкой 240*100"
    ],
    "steps": [
      {
        "text": "Грунт глубокого проникновения Color Quarz Primer. Наносится валиком в 1 слой. Время высыхания 4-6 часов. Создает на стене адгезивные свойства, а также выравнивает впитывающие свойства основания.",
        "materialName": "Color Quarz Primer",
        "materialSlug": "colorquarzprimer"
      },
      {
        "text": "Фактурная штукатурка Muratore. Наносится кельмой в 2 слоя. Первый слой наносят однородно, заполняя поверхность. Второй слой наносят участками, создавая рисунок.",
        "materialName": "Muratore",
        "materialSlug": "muratore-bianco"
      },
      {
        "text": "Лессирующий состав Easy Art. Наносят губкой по высохшему предыдущему слою для создания декоративного эффекта и дополнительной защиты материала.",
        "materialName": "Easy Art",
        "materialSlug": null
      }
    ],
    "tags": [],
    "sourceUrl": "https://sanmarco-vernici.ru/284-muratore---easy-art-argento.html",
    "mainLocal": "assets/effects/sm-284-284-muratore---easy-art-argento/main.webp",
    "interiorLocal": [],
    "specs": {
      "base": "Грунт глубокого проникновения Color Quarz Primer, 1 слой",
      "layers": "2 слоя: Color Quarz Primer → Muratore → Easy Art",
      "finish": "",
      "care": ""
    },
    "gallery": [
      "assets/effects/sm-284-284-muratore---easy-art-argento/main.webp",
      "assets/effects/sm-284-284-muratore---easy-art-argento/extra-1.webp"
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
      "assets/effects/sm-260-dekorativniy-effekt-260-cadoro-m404/extra-1.webp",
      "assets/effects/sm-260-dekorativniy-effekt-260-cadoro-m404/extra-2.webp",
      "assets/effects/sm-260-dekorativniy-effekt-260-cadoro-m404/extra-3.webp"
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
      "assets/effects/sm-185-dekorativniy-effekt-185-marmo-antico/extra-2.webp",
      "assets/effects/sm-185-dekorativniy-effekt-185-marmo-antico/extra-3.webp"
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
      "assets/effects/sm-184-184-marmo-antico-baza/extra-2.webp",
      "assets/effects/sm-184-184-marmo-antico-baza/extra-3.webp"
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
      "unit": "комплект",
      "priceNote": "комплект состава, уточняем при заказе"
    },
    {
      "slug": "3d-beton",
      "title": "3D бетонные элементы",
      "priceFrom": 650,
      "priceTo": 650,
      "variants": 2,
      "effects": [
        "серия 1",
        "серия 2"
      ],
      "surfaces": "Интерьер и фасад",
      "palette": "Любой цвет по RAL",
      "description": "Объёмные бетонные элементы двух серий с окраской по RAL. Рельефные панели и детали для акцентных зон.",
      "bullets": [
        "Две серии рельефа",
        "Окраска по RAL",
        "Цена от 650 ₽"
      ],
      "steps": [
        {
          "title": "Элемент",
          "text": "Выбор серии и размера элемента."
        },
        {
          "title": "Цвет",
          "text": "Окраска по RAL."
        },
        {
          "title": "Монтаж",
          "text": "Крепление и финишная защита."
        }
      ],
      "gallery": [
        "assets/briz/3d-beton/photo-1.webp"
      ],
      "unit": "элемент",
      "priceNote": "элемент с окраской по RAL"
    }
  ]
};
