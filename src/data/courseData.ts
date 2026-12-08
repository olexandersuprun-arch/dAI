export type ModuleCategory = 'all' | 'foundations' | 'composition' | 'production';

export interface CourseModule {
  id: string;
  number: string;
  category: Exclude<ModuleCategory, 'all'>;
  categoryLabel: string;
  title: string;
  duration: string;
  lessonsCount: number;
  imageUrl?: string;
  imageAlt?: string;
  diagramType?: 'typography-grid' | 'controlnet-flow' | 'ethics-pipeline';
  summary: string;
  outcomes: string[];
  tools: string[];
  practicalTask: string;
  relatedPdfUrl?: string;
  relatedPdfLabel?: string;
}

export interface LectureMaterial {
  id: string;
  number: string;
  title: string;
  pagesLabel: string;
  moduleRef: string;
  pdfUrl: string;
  summary: string;
  keyConcepts: string[];
  tools: string[];
  samplePrompts?: { label: string; prompt: string }[];
}

export interface VideoLecture {
  id: string;
  index: string;
  title: string;
  moduleRef: string;
  duration: string;
  focus: string;
  keyTakeaways: string[];
  pdfUrl?: string;
  pdfTitle?: string;
}

export interface LabTaskItem {
  title: string;
  description: string;
  examplePrompt?: string;
}

export interface LabWork {
  id: string;
  number: string;
  title: string;
  week: string;
  maxPoints: number;
  pdfUrl: string;
  brief: string;
  tools: string[];
  tasks: LabTaskItem[];
  deliverables: string[];
  checklist: string[];
  controlQuestions: string[];
}

export interface RubricCriterion {
  id: string;
  name: string;
  weight: number;
  levels: {
    level: 'Початковий' | 'Достатній' | 'Високий' | 'Еталонний';
    points: number;
    description: string;
  }[];
}

export const PLAYLIST_URL =
  'https://youtube.com/playlist?list=PLSB-kJdxV6lQ&si=i6zjORyTyYrlIOR5';
export const PLAYLIST_EMBED_URL =
  'https://www.youtube.com/embed/videoseries?list=PLSB-kJdxV6lQ';

export const INSTRUCTOR_PHOTO_URL = '/assets/aistudio/_________________27fbf6af.png';
export const SELF_STUDY_PDF_URL =
  '/assets/aistudio/___________________________________________________________________________________________________________250737ea.pdf';

export const LECTURE_MATERIALS: LectureMaterial[] = [
  {
    id: 'lec-pdf-1-2',
    number: 'Лекція 1, 2',
    title: 'ШІ: міфи і реальність. Тести ШІ',
    pagesLabel: '50 слайдів · PDF',
    moduleRef: 'Модуль 01',
    pdfUrl: '/assets/aistudio/_______1__2.______________________._________._7a036ec8.pdf',
    summary:
      'Фундаментальне розмежування природного й штучного інтелекту, інтелектуальних та алгоритмічних задач, біологічного та прагматичного підходів, тесту Тьюринга, фатичного діалогу (ЕЛІЗА і ДОКТОР Дж. Вейценбаума) та 9 властивостей інтелектуальних систем за Л.Т. Кузіним.',
    keyConcepts: [
      'Біологічний та прагматичний підходи до побудови ШІ-систем',
      'Тест Тьюринга та 5 варіантів фатичного діалогу (модель ЕЛІЗА / ДОКТОР)',
      'Категорії машинного навчання: з учителем, без учителя та з підкріпленням',
      'Історичні віхи: Deep Blue, IBM Watson, AlphaGo (4:1 проти Лі Седоля), робот Софія',
      '9 властивостей ШІ за Л.Т. Кузіним (поповнення знань, дедуктивний вивід, діалог)',
      'Три (+ нульовий) закони робототехніки Айзека Азімова',
    ],
    tools: ['ELIZA / DOCTOR', 'Штучні нейронні мережі', 'Computer Vision'],
  },
  {
    id: 'lec-pdf-2-3',
    number: 'Лекція 2, 3',
    title: 'Інструменти штучного інтелекту для генерації медіа (ШІ для MEDIA)',
    pagesLabel: '40 слайдів · PDF',
    moduleRef: 'Модуль 03',
    pdfUrl: '/assets/aistudio/_______2__3.____________________________________________________0b2bf86e.pdf',
    summary:
      'Огляд чотирьох мультимедійних доменів генерації — Текст, Зображення, Звук і Відео — з практичними кейсами для дизайнерів, аналізом AI-фейків (Борис Ельдагсен, Dead End AI Gallery) та порівнянням провідних моделей.',
    keyConcepts: [
      '4 мультимедійні домени ШІ: зображення, відео, текст, звук/музика',
      '7 ознак розпізнавання AI-фейків (очі, логотипи, відображення, «пластикова» шкіра)',
      'Кейси: «Alice and Sparkle» (Аммар Реші), стилізація робіт Холлі Менгерт, студентська команда ХНУРЕ',
      'Порівняння DALL-E 3, Midjourney v6.1, Stable Diffusion 3 та OpenAI Sora',
    ],
    tools: [
      'Leonardo.ai',
      'Fontjoy',
      'Kittl',
      'Udio',
      'Uberduck',
      'ToonComposer',
      'AutoDraw',
    ],
  },
  {
    id: 'lec-pdf-4',
    number: 'Лекція 4',
    title: 'Сервіси штучного інтелекту для дизайнерів',
    pagesLabel: '18 слайдів · PDF',
    moduleRef: 'Модуль 02',
    pdfUrl: '/assets/aistudio/_______4.___________________________________________f328845b.pdf',
    summary:
      'Практичний огляд графічних, презентаційних та освітніх ШІ-сервісів у щоденній роботі дизайнера, візуалізація поезії Лесі Українки («Contra spem spero!») та аналіз викривлень тексту в генеративній графіці.',
    keyConcepts: [
      'Чітке формулювання запитів та роль критичного мислення при роботі з LLM',
      'Порівняння генерації на основі українських і англійських промптів (Ideogram)',
      'Візуальний аналіз типографічних помилок ШІ на прикладі художнього постеру',
      'Швидке прототипування презентацій та тестів із підтримкою української мови',
    ],
    tools: ['Ideogram', 'Canva + DALL-E', 'DeepAI', 'Adobe Firefly', 'Gamma.app', 'Wepik', 'Tome', 'Conker.ai'],
    samplePrompts: [
      {
        label: 'Візуалізація тексту в Ideogram',
        prompt:
          'Poster illustration inspired by Contra spem spero, expressive bold typography, dramatic contrasts, balanced editorial composition',
      },
    ],
  },
  {
    id: 'lec-pdf-5',
    number: 'Лекція 5',
    title: 'GPT для покращення навчання, письма та продуктивності',
    pagesLabel: '18 сторінок · PDF',
    moduleRef: 'Модуль 02',
    pdfUrl: '/assets/aistudio/_______5._GPT___________________________________________________b49eecbe.pdf',
    summary:
      'Класифікація GPT-систем (загальні, користувацькі теговані, галузеві), розбір 15 освітніх GPT-асистентів для досліджень, діаграм і кодингу, феномен галюцинацій та 4 критерії оцінки ШІ-інструментів.',
    keyConcepts: [
      '3 типи GPT: загальні, користувацькі теги та спеціалізовані галузеві асистенти',
      '15 інструментів продуктивності: Scholar GPT, Consensus, ShowMe (діаграми), Canva GPT, AskYourPDF',
      'Поняття «галюцинацій» ШІ та обов’язкова верифікація фактів дизайнером',
      '4 критерії оцінювання GPT: простота, функціональність, точність, гнучкість налаштувань',
    ],
    tools: ['ChatGPT', 'Scholar GPT', 'Consensus', 'ShowMe Diagrams', 'Canva GPT', 'AskYourPDF', 'Wolfram'],
  },
  {
    id: 'lec-pdf-7',
    number: 'Лекція 7',
    title: 'Створення мистецтва у ШІ',
    pagesLabel: '31 сторінка · PDF',
    moduleRef: 'Модуль 04',
    pdfUrl: '/assets/aistudio/_______7.__________________________de4c7d41.pdf',
    summary:
      'Еволюція алгоритмічного та генеративного мистецтва від системи AARON Гарольда Коена (1973–1978) до сучасних мультимодельних пайплайнів, 8 мистецьких категорій AI та 10 знакових арт- і бренд-кейсів.',
    keyConcepts: [
      '8 напрямів AI-мистецтва: стиль художника, поп-культура, портрети, пейзажі, архітектура, істоти, патерни',
      'Історичні та сучасні кейси: AARON, «Портрет Едмона де Беламі» ($432 500), DeepDream, Рефік Анадол, Софія Креспо',
      'Комерційні кейси BMW, Nutella та питання авторського права у титрах Marvel «Secret Invasion»',
      'Робота зі стилістичними референсами (Фріда Кало, Магрітт, Тамара де Лемпіцька, Укійо-е, 64×64 піксель-арт)',
    ],
    tools: ['DALL-E 3', 'Midjourney', 'Google Imagen 2', 'Adobe Firefly', 'Microsoft Designer', 'Canva Magic Media'],
    samplePrompts: [
      {
        label: 'Ізометричний піксель-арт (Лекція 7)',
        prompt:
          'Isometric 64x64 pixel art design studio corner, crisp edges, warm desk lamp, clean retro palette, no anti-aliasing blur',
      },
    ],
  },
  {
    id: 'lec-pdf-8',
    number: 'Лекція 8',
    title: 'Stable Diffusion для приголомшливих візуалів',
    pagesLabel: '21 сторінка · PDF',
    moduleRef: 'Модуль 05',
    pdfUrl: '/assets/aistudio/_______8._Stable_Diffusion_____________________________d38006f4.pdf',
    summary:
      'Внутрішня будова Latent Diffusion (VAE, U-Net, CLIP ViT-L/14), 4-кроковий фреймворк інженерії промптів, керування оптикою та освітленням (Рембрандт f/1.8, PBR, Octane Render) і 36 перевірених промпт-шаблонів.',
    keyConcepts: [
      'Архітектура Latent Diffusion: кодувальник VAE, шумоподавлення U-Net та CLIP ViT-L/14',
      'Базова формула: [Тема] + [Дія/Поза] + [Оточення] + [Художній стиль] + [Освітлення/Колір]',
      'Керування композицією через перспективу, обрамлення та студійне світло',
      'Негативні підказки (Negative Prompts) та PBR / фрактальні текстури (Вороний, Перлін, Мандельброт)',
    ],
    tools: ['Stable Diffusion', 'CLIP ViT-L/14', 'VAE / U-Net', 'ControlNet'],
    samplePrompts: [
      {
        label: 'Студійне світло Рембрандта (Лекція 8)',
        prompt:
          'Editorial portrait of industrial designer in studio, Rembrandt lighting, 85mm lens f/1.8, subtle film grain, neutral slate backdrop, high detail',
      },
    ],
  },
  {
    id: 'lec-pdf-9',
    number: 'Лекція 9',
    title: 'Google Gemini AI',
    pagesLabel: '28 сторінок · PDF',
    moduleRef: 'Модуль 02',
    pdfUrl: '/assets/aistudio/_______9._Google_Gemini_AI_23e2d780.pdf',
    summary:
      'Мультимодальна архітектура Google Gemini (Ultra, Pro, Nano), екосистема дослідницьких та агентних інструментів (Deep Research, Project Astra, Project Mariner, Jules), Google AI Studio та 4-компонентна формула структурованої підказки.',
    keyConcepts: [
      'Рівні моделей Gemini (Ultra, Pro, Nano) та нативна мультимодальність (текст, зображення, аудіо, відео, код)',
      'Екосистема Google: Deep Research, Project Astra, Project Mariner, Jules, Workspace та Imagen 2',
      '4 складові структурованого запиту: Запит + Контекст + Формат/Тон + Налаштування',
      '30 прикладів практичних підказок та 6 системних обмежень (безпека даних, галюцинації, декомпозиція)',
    ],
    tools: ['Google Gemini', 'Google AI Studio', 'Deep Research', 'Imagen 2', 'Project Astra'],
    samplePrompts: [
      {
        label: 'Структурований бриф для Gemini',
        prompt:
          'Ти — арт-директор дизайн-студії. [Контекст: запуск екологічного пакування для локальної кав’ярні]. Запропонуй 3 візуальні напрями у форматі таблиці: назва, колірна палітра (HEX), типографіка та тональність.',
      },
    ],
  },
  {
    id: 'lec-pdf-10',
    number: 'Лекція 10',
    title: 'Генерація відео за допомогою ШІ — безкоштовно в Adobe Firefly',
    pagesLabel: '9 сторінок · PDF',
    moduleRef: 'Модуль 06',
    pdfUrl: '/assets/aistudio/_______10._________________________________________________Adobe_Firefly_ec4a7246.pdf',
    summary:
      'Комерційно безпечний відеопродакшн у Adobe Firefly (навчання на ліцензованому Adobe Stock): Text-to-Video з керуванням рухом камери, Image-to-Video за ключовими кадрами, стилізація, переклад мовлення і зв’язка з Premiere Pro.',
    keyConcepts: [
      'Комерційна безпека Adobe Firefly та використання бібліотеки Adobe Stock',
      'Text-to-Video: параметри камери (розмір кадру, кут зйомки, траєкторія руху)',
      'Image-to-Video з контролем початкового та фінального ключових кадрів',
      'Пресети стилізації (глина, аніме, 2D), Генеративне видалення та вертикальний формат 9:16',
    ],
    tools: ['Adobe Firefly Video', 'Adobe Premiere Pro', 'After Effects', 'Photoshop'],
  },
  {
    id: 'self-study-pdf',
    number: 'Методвказівки',
    title: 'Методичні вказівки до самостійної роботи студентів',
    pagesLabel: '19 сторінок · PDF',
    moduleRef: 'Самостійна робота',
    pdfUrl: SELF_STUDY_PDF_URL,
    summary:
      'Офіційний посібник кафедри МСТ для наскрізного проєктування: 5 комплексних завдань (логотип у вектор, рекламний постер із Generative Fill, елементи брендбуку, 15-секундний відеоролик, презентація та вікторина) й 40 контрольних питань для самоперевірки.',
    keyConcepts: [
      'Конвергенція трьох доменів: Зображення (логотип, постер, брендбук), Текст (сценарій, тези) та Відео/Звук',
      'Ланцюговий робочий процес: ChatGPT/Gemini → Midjourney/Leonardo → Firefly → Pictory/Synthesia',
      'Text-to-Vector Graphics та очищення опорних точок у векторних редакторах',
      '40 питань для підсумкової самоперевірки за філософією та практикою ШІ',
    ],
    tools: ['Adobe Firefly', 'Midjourney', 'Leonardo AI', 'Fontjoy', 'Pictory', 'Synthesia', 'Gamma.app', 'Conker.ai'],
    samplePrompts: [
      {
        label: 'Мінімалістичний логотип (Завдання 1 СР)',
        prompt:
          'Minimalist wheat and coffee grain logo, flat design, vector, two colour only, clean lines, white background, no text, no shadow --ar 1:1 --s 250',
      },
    ],
  },
];

export const COURSE_MODULES: CourseModule[] = [
  {
    id: 'mod-01',
    number: '01',
    category: 'foundations',
    categoryLabel: 'Основи генерації',
    title: 'Філософія ШІ, тести інтелекту та дифузійна модель',
    duration: '4 год',
    lessonsCount: 2,
    imageUrl: '/src/assets/images/module_composition_diffusion_1796716991227.jpg',
    imageAlt: 'Візуалізація переходу від шуму до структурованої геометричної форми',
    summary:
      'Біологічний та прагматичний підходи до ШІ, тест Тьюринга і фатичний діалог (ЕЛІЗА/ДОКТОР), властивості систем за Л.Т. Кузіним і базова логіка дифузійного денойзингу.',
    outcomes: [
      'Розмежування інтелектуальних і суто алгоритмічних задач у дизайні',
      'Розуміння 9 властивостей ШІ за Л.Т. Кузіним на практичних кейсах',
      'Усвідомлення ролі латентного простору та параметрів дифузії',
    ],
    tools: ['ELIZA / DOCTOR', 'Diffusion Models', 'Seed / CFG Scale'],
    practicalTask:
      'Проаналізувати прагматичний підхід ШІ на прикладі розбору 5 кейсів тестування інтелектуальності та дифузійних ітерацій.',
    relatedPdfUrl: LECTURE_MATERIALS[0].pdfUrl,
    relatedPdfLabel: 'Лекція 1, 2 (PDF)',
  },
  {
    id: 'mod-02',
    number: '02',
    category: 'foundations',
    categoryLabel: 'Основи генерації',
    title: 'GPT-асистенти, Google Gemini AI та бриф-інжиніринг',
    duration: '6 год',
    lessonsCount: 3,
    imageUrl: '/src/assets/images/module_generative_typography_1796716990137.jpg',
    imageAlt: 'Креслення композиційної сітки та інструменти проєктування',
    summary:
      'Використання LLM (GPT-4o, Google Gemini) для перетворення розмитих запитів клієнта у структуроване ТЗ, неймінгу, UX-копірайтингу та адаптації текстів під аудиторії й платформи.',
    outcomes: [
      'Побудова 4-компонентної структури запиту (Запит, Контекст, Формат, Налаштування)',
      'Критична перевірка фактів і виявлення «галюцинацій» ШІ',
      'Використання 15 галузевих GPT-асистентів та Google AI Studio',
    ],
    tools: ['ChatGPT (GPT-4o)', 'Google Gemini AI', 'Scholar GPT', 'Consensus'],
    practicalTask:
      'Виконати 7 завдань ЛБ №1: від генерації 20+ назв і слоганів до A/B тестування CTA-кнопок на основі user personas.',
    relatedPdfUrl: LECTURE_MATERIALS[6].pdfUrl,
    relatedPdfLabel: 'Лекція 9: Google Gemini AI (PDF)',
  },
  {
    id: 'mod-03',
    number: '03',
    category: 'production',
    categoryLabel: 'Брендинг та продакшн',
    title: 'ШІ для медіа, айдентика, патерни та Text-to-Vector',
    duration: '6 год',
    lessonsCount: 3,
    imageUrl: '/src/assets/images/module_brand_systems_1796716991463.jpg',
    imageAlt: 'Фірмовий стиль, зразки паперу та колірна палітра бренду',
    summary:
      'Мультимедійні домени генерації, розробка логотипів, безшовних корпоративних патернів (--tile / Seamless Textures), підбір HEX-палітр через LLM та векторизація результатів.',
    outcomes: [
      'Оцінка AI-фейків за 7 візуальними ознаками у медіасередовищі',
      'Генерація логотипів, іконок та рекламних постерів у єдиному стилі',
      'Переведення растрових ескізів у векторні макети (Text-to-Vector та clean-up)',
    ],
    tools: ['Adobe Firefly', 'Ideogram', 'REVE', 'Leonardo AI', 'Fontjoy'],
    practicalTask:
      'Створити серію візуалів для бренду кав’ярні, еко-логотип, рекламний постер фестивалю та безшовний патерн упаковки (ЛБ №2–3).',
    relatedPdfUrl: LECTURE_MATERIALS[1].pdfUrl,
    relatedPdfLabel: 'Лекція 2, 3: ШІ для MEDIA (PDF)',
  },
  {
    id: 'mod-04',
    number: '04',
    category: 'composition',
    categoryLabel: 'Композиція та UI',
    title: 'Створення мистецтва у ШІ та типографічна гармонія',
    duration: '4 год',
    lessonsCount: 2,
    diagramType: 'typography-grid',
    summary:
      '8 напрямів AI-мистецтва від AARON до сучасних бренд-колаборацій, візуалізація поезії, робота зі шрифтовими парами у Fontjoy та UX-мікрокопія інтерфейсів.',
    outcomes: [
      'Підбір контрастних і доповнювальних шрифтових пар через Fontjoy',
      'Композиційна інтеграція текстів і графіки без типографічних викривлень',
      'Проєктування емоційно коректної мікрокопії для мобільних застосунків',
    ],
    tools: ['Ideogram', 'Fontjoy', 'Canva Magic Media', 'Gamma.app'],
    practicalTask:
      'Опрацювати стилістичні референси з Лекції 7 та зібрати елементи брендбуку (палітра, шрифтова пара, іконки) для студії інтер’єру.',
    relatedPdfUrl: LECTURE_MATERIALS[4].pdfUrl,
    relatedPdfLabel: 'Лекція 7: Мистецтво у ШІ (PDF)',
  },
  {
    id: 'mod-05',
    number: '05',
    category: 'composition',
    categoryLabel: 'Композиція та UI',
    title: 'Stable Diffusion, реставрація та Inpainting / Outpainting',
    duration: '6 год',
    lessonsCount: 2,
    diagramType: 'controlnet-flow',
    summary:
      'Внутрішня архітектура Latent Diffusion (VAE, U-Net, CLIP ViT-L/14), 4-кроковий фреймворк промптингу, відновлення пошкоджених фото, заміна фону та розширення полотна.',
    outcomes: [
      'Побудова промптів із точним зазначенням камери, перспективи, PBR-текстур та світла',
      'Проведення ретуші без зміни оригінальної композиції',
      'Виконання Inpainting та Outpainting зі збереженням природного освітлення',
    ],
    tools: ['Stable Diffusion', 'Leonardo AI', 'Adobe Firefly Generative Fill', 'REVE'],
    practicalTask:
      'Виконати 6 завдань ЛБ №3: окремий об’єкт на нейтральному фоні, сцену інтер’єру, безшовну текстуру бетону та реставрацію фото.',
    relatedPdfUrl: LECTURE_MATERIALS[5].pdfUrl,
    relatedPdfLabel: 'Лекція 8: Stable Diffusion (PDF)',
  },
  {
    id: 'mod-06',
    number: '06',
    category: 'production',
    categoryLabel: 'Брендинг та продакшн',
    title: 'Генерація аудіо, голосу й відео в Adobe Firefly та етика ШІ',
    duration: '5 год',
    lessonsCount: 2,
    diagramType: 'ethics-pipeline',
    summary:
      'Синтез фонової музики й пісень (Udio, Suno AI), голосові інтерфейси та TTS, відеогенерація в Adobe Firefly і GROK, автоматичні субтитри та правова етика комерційного використання.',
    outcomes: [
      'Побудова наскрізного аудіо- та відеопайплайну від сценарію до субтитрів',
      'Налаштування руху камери та ключових кадрів у Adobe Firefly Video',
      'Забезпечення доступності відео (accessibility) та прозорості авторських прав',
    ],
    tools: ['Adobe Firefly Video', 'GROK Video', 'Udio', 'Suno AI', 'TurboScribe'],
    practicalTask:
      'Реалізувати аудіосупровід та голосові сценарії у ЛБ №4, а також згенерувати, оживити й субтитрувати відеофрагменти у ЛБ №5.',
    relatedPdfUrl: LECTURE_MATERIALS[7].pdfUrl,
    relatedPdfLabel: 'Лекція 10: Відео в Adobe Firefly (PDF)',
  },
];

export const VIDEO_LECTURES: VideoLecture[] = [
  {
    id: 'lec-01',
    index: '01',
    title: 'ШІ: міфи і реальність. Тести інтелектуальності (Лекції 1–2)',
    moduleRef: 'Модуль 01',
    duration: '24 хв',
    focus:
      'Біологічний та прагматичний підходи до ШІ, тест Тьюринга, фатичний діалог у ЕЛІЗА/ДОКТОР та 9 властивостей інтелектуальних систем за Л.Т. Кузіним.',
    keyTakeaways: [
      'Різниця між алгоритмічною та творчою інтелектуальною задачею',
      'Як оцінювати ШІ-інструмент через призму прагматичної користі дизайнеру',
      'Роль Азімовських законів і етичної відповідальності автора результату',
    ],
    pdfUrl: LECTURE_MATERIALS[0].pdfUrl,
    pdfTitle: 'Конспект Лекції 1, 2 (PDF)',
  },
  {
    id: 'lec-02',
    index: '02',
    title: 'ШІ для MEDIA: 4 мультимедійні домени та AI-фейки (Лекції 2–3)',
    moduleRef: 'Модуль 03',
    duration: '31 хв',
    focus:
      'Комплексна конвергенція тексту, зображень, звуку та відео; аналіз відомих кейсів і 7 критеріїв верифікації реалістичних AI-генерацій.',
    keyTakeaways: [
      'Зв’язка інструментів: Leonardo.ai, Fontjoy, Kittl, Udio, Uberduck',
      'Візуальний аудит дефектів генерації: очі, відображення, написи',
      'Порівняння DALL-E 3, Midjourney v6.1 та Stable Diffusion 3',
    ],
    pdfUrl: LECTURE_MATERIALS[1].pdfUrl,
    pdfTitle: 'Конспект Лекції 2, 3 (PDF)',
  },
  {
    id: 'lec-03',
    index: '03',
    title: 'Сервіси ШІ для дизайнерів та освітні GPT-системи (Лекції 4–5)',
    moduleRef: 'Модуль 02',
    duration: '28 хв',
    focus:
      'Практичний розбір Ideogram, Canva, Adobe Firefly, Gamma.app та 15 спеціалізованих GPT-асистентів для досліджень і дизайн-брифінгу.',
    keyTakeaways: [
      'Візуалізація поезії та типографічний контроль у Ideogram',
      'Оцінка GPT-сервісів за простотою, точністю й гнучкістю',
      'Виявлення галюцинацій та обмежень автоматичної верстки презентацій',
    ],
    pdfUrl: LECTURE_MATERIALS[3].pdfUrl,
    pdfTitle: 'Конспект Лекції 5 (PDF)',
  },
  {
    id: 'lec-04',
    index: '04',
    title: 'Створення мистецтва у ШІ та робота зі стилями (Лекція 7)',
    moduleRef: 'Модуль 04',
    duration: '35 хв',
    focus:
      'Історія генеративного мистецтва від AARON до сучасних бренд-кейсів, 8 напрямів стилізації та питання авторського права.',
    keyTakeaways: [
      'Використання референсів живопису, архітектури та піксель-арту',
      'Комерційна практика: кейси BMW, Nutella та Christie’s',
      'Юридичні ризики й баланс між авторською ідеєю та машинною генерацією',
    ],
    pdfUrl: LECTURE_MATERIALS[4].pdfUrl,
    pdfTitle: 'Конспект Лекції 7 (PDF)',
  },
  {
    id: 'lec-05',
    index: '05',
    title: 'Stable Diffusion та архітектура точного промпту (Лекція 8)',
    moduleRef: 'Модуль 05',
    duration: '29 хв',
    focus:
      'Latent Diffusion (VAE, U-Net, CLIP), 4-крокова формула промпту, керування світлом, перспективою та безшовними текстурами.',
    keyTakeaways: [
      'Формула: [Тема] + [Дія] + [Оточення] + [Стиль] + [Освітлення]',
      'Застосування Negative Prompts для усунення типових спотворень',
      'PBR-матеріали, освітлення Рембрандта f/1.8 та оптичні параметри',
    ],
    pdfUrl: LECTURE_MATERIALS[5].pdfUrl,
    pdfTitle: 'Конспект Лекції 8 (PDF)',
  },
  {
    id: 'lec-06',
    index: '06',
    title: 'Google Gemini AI та відеогенерація в Adobe Firefly (Лекції 9–10)',
    moduleRef: 'Модуль 06',
    duration: '26 хв',
    focus:
      'Мультимодальні можливості Gemini (Deep Research, AI Studio, Imagen 2) і комерційно безпечний відеопродакшн у Adobe Firefly Video.',
    keyTakeaways: [
      'Чотири складові структурованого промпту у Google Gemini AI',
      'Text-to-Video та Image-to-Video з керуванням рухом камери у Firefly',
      'Робота з ключовими кадрами, перекладом відео й субтитрами',
    ],
    pdfUrl: LECTURE_MATERIALS[7].pdfUrl,
    pdfTitle: 'Конспект Лекції 10 (PDF)',
  },
];

export const LAB_WORKS: LabWork[] = [
  {
    id: 'lab-1',
    number: 'ЛБ №1',
    title:
      'Використання GPT та Google Gemini AI для навчання, написання текстів і підвищення продуктивності дизайнера',
    week: '7 обов’язкових завдань',
    maxPoints: 20,
    pdfUrl:
      '/assets/aistudio/___1._______________GPT____Google_Gemini_AI_______________________________________________________________________45ab4ec7.pdf',
    brief:
      'Опанувати бриф-інжиніринг, неймінг, UX-мікрокопію, персоніфікацію та адаптацію контенту, проєктування діалогів для чат-ботів і швидке A/B-тестування дизайнерських гіпотез за допомогою GPT-4 / GPT-4o та Google Gemini AI.',
    tools: ['ChatGPT (GPT-4 / GPT-4o)', 'Google Gemini AI', 'Google Docs / Word'],
    tasks: [
      {
        title: '1. Генерація імен та слоганів',
        description:
          'Для 5 об’єктів (додаток планування часу, кав’ярня, онлайн-платформа для дизайнерів, еко-упаковка, фестиваль мистецтва) згенерувати ≥20 назв і слоганів (до 6 слів) та аргументовано відібрати по 5 найкращих.',
        examplePrompt:
          'Створи 20 варіантів назв і слоганів для мобільного додатку з планування часу. Цільова аудиторія — дизайнери та креативні фахівці. Стиль: сучасний, мінімалістичний, без кліше. Назви мають бути короткі, легко запам’ятовувані. Слогани — до 6 слів.',
      },
      {
        title: '2. Бриф-інжиніринг',
        description:
          'Перетворити 5 неструктурованих запитів клієнта («Хочу щось сучасне для соцмереж», «Зробіть красиво і недорого», «Потрібен логотип...» тощо) на повноцінне ТЗ із цілями, аудиторією, стилем та обмеженнями.',
        examplePrompt:
          'Клієнт звернувся з таким запитом: "Зробіть щось трендове для молоді". Перетвори цей запит у структуроване технічне завдання для дизайнера. Включи: цілі проєкту, цільову аудиторію, стиль, формат, обмеження та очікуваний результат.',
      },
      {
        title: '3. Копірайтинг для UI/UX',
        description:
          'Розробити коротку, зрозумілу та емоційно коректну мікрокопію (екрани onboarding, помилки, підтвердження дії) для фітнес-додатка, mental health сервісу, банкінгу, освітньої платформи та трекера звичок.',
        examplePrompt:
          'Напиши тексти для onboarding-екрану мобільного додатку для mental health. Тон: підтримуючий, спокійний, без тиску. Формат: заголовок, короткий опис, текст кнопки.',
      },
      {
        title: '4. Персоніфікація контенту',
        description:
          'Адаптувати єдиний базовий меседж («Наш застосунок допомагає планувати день і зменшувати стрес») для 5 аудиторій: підлітки, молоді професіонали, батьки, люди 50+, креативні фахівці.',
        examplePrompt:
          'Адаптуй цей текст для різних аудиторій: підлітки, молоді професіонали, люди 50+. Зміни стиль, лексику та акценти, зберігаючи основну ідею.',
      },
      {
        title: '5. Адаптація контенту для різних платформ',
        description:
          'Трансформувати універсальний вихідний текст під специфіку Instagram, LinkedIn, блогу, email-розсилки та лендингу з аналізом ритму й структури.',
        examplePrompt:
          'Перепиши цей текст для: Instagram — коротко та емоційно, LinkedIn — професійно, блогу — розгорнуто та інформативно.',
      },
      {
        title: '6. Створення контенту для чат-ботів',
        description:
          'Описати роль бота та згенерувати логічні діалоги по 5–7 реплік для сфери банкінгу, онлайн-магазину, освітнього, туристичного сервісу та волонтерської платформи.',
      },
      {
        title: '7. Прототипування та тестування ідей (GPT + Gemini)',
        description:
          'Для кав’ярні, онлайн-курсу, mental health додатка, фестивалю та соціальної кампанії створити 2–3 user personas, сценарії використання та провести оцінку 3 варіантів CTA-кнопки.',
        examplePrompt:
          'Створи 3 user personas для мобільного додатку з mental health. Опиши вік, потреби, страхи та мотивацію. Потім запропонуй 3 варіанти CTA-кнопки та оціни їхню ефективність.',
      },
    ],
    deliverables: [
      'Файл звіту у форматі PDF або DOCX (титульна сторінка, мета, усі 7 завдань, висновки)',
      'Збережені вихідні промпти, згенеровані результати та авторські правки дизайнера',
      'Сформований критичний аналіз ролі дизайнера у співпраці з LLM',
    ],
    checklist: [
      'Для кожного з 5 об’єктів у Завданні 1 відібрано 5 назв із 20+ згенерованих та обґрунтовано вибір',
      'Усі 5 «сирих» клієнтських запитів перетворено на структуровані ТЗ і відредаговано вручну',
      'Мікрокопія для 5 типів застосунків перевірена на відсутність тривожного або наказового тону',
      'Створено 2–3 user personas та порівняно щонайменше 3 варіанти CTA для кожного проєкту',
    ],
    controlQuestions: [
      'Яку роль відіграє штучний інтелект у роботі дизайнера та в чому полягає основна різниця між ChatGPT і Google Gemini AI?',
      'Що таке бриф-інжиніринг і як перетворити розмитий запит клієнта «зробіть щось сучасне» у конкретне ТЗ?',
      'У чому специфіка створення UI/UX-мікрокопії за допомогою ШІ та чому дизайнер обов’язково має редагувати результат?',
      'Як змінюється лексика й тональність при адаптації одного повідомлення для різних вікових груп та платформ (Instagram vs LinkedIn)?',
      'Як AI допомагає у створенні user personas та які обмеження має для креативних завдань?',
    ],
  },
  {
    id: 'lab-2',
    number: 'ЛБ №2',
    title: 'Генерація нерухомих зображень за допомогою ШІ',
    week: '5 обов’язкових завдань',
    maxPoints: 20,
    pdfUrl: '/assets/aistudio/____2._______________________________________________12fc8775.pdf',
    brief:
      'Навчитися створювати якісний візуальний контент за текстовими описами у рекламному дизайні й брендингу, підтримувати стилістичну цілісність серії та критично аналізувати роботу Adobe Firefly, REVE, Ideogram, Gemini та GPT.',
    tools: ['Adobe Firefly', 'REVE', 'Ideogram', 'Google Gemini', 'GPT Image'],
    tasks: [
      {
        title: '1. Генерація зображення за текстовим описом (Adobe Firefly / GPT)',
        description:
          'Створити зображення креативного робочого простору дизайнера, структуруючи промпт за простором, об’єктами, освітленням і деталізацією, та скоригувати запит за результатами аналізу.',
        examplePrompt:
          'Modern creative designer workspace. Minimalist interior, large window, natural daylight. Laptop, graphic tablet, sketchbook on desk. Warm neutral colors, cozy and calm atmosphere. High detail, realistic style.',
      },
      {
        title: '2. AI-дизайн у рекламі: постер молодіжного фестивалю (Ideogram / REVE)',
        description:
          'Виконати підготовчий аналіз аудиторії 18–30 років та згенерувати рекламний постер із коректним інтегрованим текстом у Ideogram, оцінивши читабельність типографіки.',
        examplePrompt:
          'Youth art festival poster. Bold bright colors, experimental layout. Street art and abstract shapes. Modern typography, festival name clearly visible. Energetic and creative mood.',
      },
      {
        title: '3. Застосування ШІ у брендингу: логотип еко-бренду (Adobe Firefly / GPT)',
        description:
          'Згенерувати концепти логотипу для екологічного бренду упаковки, перевірити їх на шаблонність та сформувати висновок щодо необхідності подальшого доопрацювання.',
        examplePrompt:
          'Logo for eco-friendly packaging brand. Simple geometric shapes, leaf or recycling symbol. Green and beige color palette. Flat design, modern and clean style.',
      },
      {
        title: '4. Генерація серії з 3 зображень у єдиному стилі (REVE / Firefly)',
        description:
          'Створити три узгоджені візуали для бренду кав’ярні з мінімальними варіаціями базового промпту та порівняти колірну гаму, освітлення і загальний настрій.',
        examplePrompt:
          'Cozy coffee shop interior. Warm lighting, wooden textures. Scandinavian minimalist style. Soft shadows, calm atmosphere.',
      },
      {
        title: '5. Наскрізне тестування: опис (Gemini) → візуал (Firefly / GPT)',
        description:
          'Згенерувати текстовий опис локального бренду кави в Gemini, побудувати візуал за цим описом та зафіксувати сильні сторони й неточності AI.',
        examplePrompt:
          'Artisan coffee brand visual. Warm brown tones, handcrafted feeling. Minimal design, premium look.',
      },
    ],
    deliverables: [
      'Робочий документ (звіт) з усіма використаними промптами та 2–3 згенерованими варіантами на завдання',
      'Порівняльна таблиця сильних сторін і типових помилок Adobe Firefly, Ideogram, REVE та GPT',
      'Аналітичний висновок про роль дизайнера як куратора й редактора AI-контенту',
    ],
    checklist: [
      'Сформовано структуровані промпти (тип зображення, стиль, атмосфера, кольори, ключові об’єкти)',
      'Проведено ітеративне покращення результату після виявлення неточностей першої генерації',
      'Постер з Ideogram перевірено на коректність і читабельність вбудованого тексту',
      'Підтверджено стилістичну єдність серії з 3 зображень для бренду кав’ярні',
    ],
    controlQuestions: [
      'Які особливості має Adobe Firefly (бренд-безпечність) порівняно з REVE та Ideogram?',
      'У яких випадках для рекламних постерів доцільно обирати Ideogram і які обмеження має ШІ при роботі з типографією?',
      'Чому згенерований логотип не є фінальним продуктом і як перевірити його унікальність?',
      'Як підтримувати єдиний стиль при генерації серії зображень та яку допоміжну роль тут виконують GPT і Gemini?',
      'Які типові помилки й етичні питання виникають при генерації зображень у брендингу?',
    ],
  },
  {
    id: 'lab-3',
    number: 'ЛБ №3',
    title:
      'Генерація об’єктів і сцен. Робота з текстурами та редагування зображень за допомогою ШІ',
    week: '6 обов’язкових завдань',
    maxPoints: 20,
    pdfUrl:
      '/assets/aistudio/____3.__________________________.______________________________________________________________b2716cf2.pdf',
    brief:
      'Навчитися генерувати ізольовані предметні об’єкти та сюжетні сцени, створювати безшовні (seamless) текстури й патерни, реставрувати старі фото й редагувати композицію методами Inpainting / Outpainting без ручного монтажу.',
    tools: ['REVE', 'Leonardo AI', 'GPT Image', 'Nana Banana (Google Gemini)'],
    tasks: [
      {
        title: '1. Генерація окремого об’єкта без фону (Leonardo / GPT)',
        description:
          'Створити предметний об’єкт дизайнерського крісла для каталогу з чіткою формою, текстурою дерева й тканини на нейтральному студійному фоні.',
        examplePrompt:
          'Modern designer chair. Minimalist shape, smooth curves. Materials: wood and fabric. Neutral background, studio lighting. High detail, product design style.',
      },
      {
        title: '2. Генерація сюжетної сцени інтер’єру студії (REVE)',
        description:
          'Побудувати багатопланову композицію інтер’єру креативної студії з урахуванням середовища, наповнення об’єктами, освітлення та глибини простору.',
        examplePrompt:
          'Creative studio interior. Large windows, natural light. Designer workspace, plants, modern furniture. Warm colors, artistic atmosphere. Wide-angle view.',
      },
      {
        title: '3. Створення безшовних текстур і матеріалів (Leonardo / GPT)',
        description:
          'Згенерувати безшовну (tileable) текстуру натурального бетону без зайвих об’єктів і різких тіней та перевірити стикування країв.',
        examplePrompt:
          'Seamless concrete texture. Neutral gray color. Subtle rough surface. High resolution, tileable. No shadows, no objects.',
      },
      {
        title: '4. Генерація геометричного патерну для упаковки',
        description:
          'Створити повторюваний декоративний патерн у стилі flat design з обмеженою пастельною палітрою, придатний для брендингу й поліграфії.',
        examplePrompt:
          'Seamless geometric pattern. Simple shapes, repeating elements. Soft pastel colors. Flat design, minimal style.',
      },
      {
        title: '5. Відновлення та ретуш пошкоджених зображень',
        description:
          'Покращити чіткість, прибрати шуми й дефекти старої фотографії, заборонивши ШІ змінювати початкову композицію та автентичність кадру.',
        examplePrompt:
          'Restore old photo. Improve sharpness and clarity. Reduce noise and artifacts. Keep natural colors. Do not change composition.',
      },
      {
        title: '6. Заміна фону та розширення кадру (Inpainting / Outpainting)',
        description:
          'Замінити фон навколо головного об’єкта зі збереженням природних тіней (Inpainting) та розширити межі сцени в інтер’єрі (Outpainting).',
        examplePrompt:
          'Replace background with light neutral studio background. Keep the main object unchanged. Natural shadows, realistic lighting.',
      },
    ],
    deliverables: [
      'Звіт із 2–3 згенерованими варіантами на кожне із 6 завдань, фінальними промптами та поясненнями',
      'Перевірка повторюваності безшовних текстур і патернів у дизайні упаковки чи вебу',
      'Порівняння ступеня контролю в REVE, Leonardo AI, GPT та Gemini',
    ],
    checklist: [
      'Окремий об’єкт має чистий силует без сторонніх предметів на фоні',
      'У промптах текстур та патернів застосовано параметри seamless / tileable без спрямованих тіней',
      'При реставрації фото збережено вихідну композицію без синтетичних артефактів',
      'При Inpainting / Outpainting межі, перспектива й світло узгоджені без «склеєного» ефекту',
    ],
    controlQuestions: [
      'У чому принципова різниця між генерацією предметної композиції (об’єкта) та сюжетної сцени?',
      'Чому ключове слово seamless і відсутність тіней є критичними при генерації текстур?',
      'Чим реставрація фото за допомогою ШІ відрізняється від художньої стилізації та які ризики виникають?',
      'У чому різниця між Inpainting та Outpainting і як дизайнер перевіряє відсутність «склеєного» ефекту?',
      'Коли використання AI-монтажу є недоцільним порівняно з ручною обробкою?',
    ],
  },
  {
    id: 'lab-4',
    number: 'ЛБ №4',
    title: 'Генерація аудіоконтенту та голосових інтерфейсів за допомогою ШІ',
    week: '4 комплексні завдання',
    maxPoints: 20,
    pdfUrl: '/assets/aistudio/___4._________________________________________________________________._a0c0a495.pdf',
    brief:
      'Опанувати генерацію фонової й тематичної музики (Udio), створення пісень із вокалом (Suno AI), написання сценаріїв для голосових інтерфейсів (VUI) та синтез дикторського голосу через Text-to-Speech (TTS).',
    tools: ['Udio', 'Suno AI', 'Text-to-Speech сервіси', 'GPT / Google Gemini'],
    tasks: [
      {
        title: '1. Генерація фонової або тематичної музики (Udio)',
        description:
          'Визначити настрій, темп і жанр (фон, що не відволікає) та створити аудіотрек для мобільного застосунку, відеопрезентації чи інтерактивного сайту.',
        examplePrompt:
          'Background music for a creative app. Calm, modern, minimal. Soft electronic sounds. Slow to medium tempo. No vocals.',
      },
      {
        title: '2. Генерація пісні з текстом і вокалом (GPT/Gemini + Suno AI)',
        description:
          'Скласти українськомовну лірику (2 куплети і приспів) для соціальної або рекламної кампанії за допомогою LLM, після чого згенерувати вокальну композицію в Suno AI.',
        examplePrompt:
          'Напиши короткий текст пісні для соціальної кампанії. Тема — підтримка і надія. Мова — українська. Простий ритм, 2 куплети і приспів. | Suno: Emotional pop song. Soft vocals. Inspirational mood. Medium tempo.',
      },
      {
        title: '3. Створення контенту для голосових інтерфейсів (Alexa / Google Assistant / Siri)',
        description:
          'Написати короткі, орієнтовані на слухове сприйняття голосові відповіді без складних конструкцій (погода, нагадування, події дня) з оцінкою UX.',
        examplePrompt:
          'Створи короткі голосові відповіді для розумного асистента. Сценарій: користувач запитує про погоду, нагадування та події дня. Тон — доброзичливий, нейтральний.',
      },
      {
        title: '4. Дикторське озвучення за допомогою Text-to-Speech (TTS)',
        description:
          'Озвучити текст для відеопрезентації або онбордингу застосунку, налаштувавши тип голосу, темп, інтонацію й перевіривши природність дикції.',
        examplePrompt:
          'Ласкаво просимо до нашого додатку. Ми допоможемо вам організувати день просто і зручно.',
      },
    ],
    deliverables: [
      'Згенеровані аудіофайли: фоновий трек (Udio), пісня з вокалом (Suno AI) та дикторська доріжка (TTS)',
      'Текстові сценарії голосового інтерфейсу та лірика з промптами в GPT/Gemini',
      'Письмовий звіт із порівнянням музики, вокалу, синтезу мовлення та аналізом етичних ризиків',
    ],
    checklist: [
      'Фонова музика з Udio не перевантажує сприйняття і придатна для циклічного відтворення',
      'Тексти голосового інтерфейсу лаконічні та комфортні саме на слух, а не лише для читання',
      'У TTS налаштовано оптимальний темп, інтонацію та перевірено відсутність помилок наголосу',
      'У висновках описано етичні аспекти та відповідальність дизайнера за AI-аудіо',
    ],
    controlQuestions: [
      'У чому різниця між фоновою та тематичною музикою і які параметри задають настрій у Udio?',
      'Яку роль відіграє структура тексту пісні у Suno AI та яку відповідальність несе дизайнер при використанні треку?',
      'Чим голосовий UX відрізняється від традиційного текстового інтерфейсу?',
      'Які параметри налаштовуються в Text-to-Speech та які типові помилки виникають при AI-озвученні?',
      'Які етичні дилеми пов’язані з використанням синтезованих голосів замість живих дикторів?',
    ],
  },
  {
    id: 'lab-5',
    number: 'ЛБ №5',
    title: 'Генерація відео, анімації та робота з відеоконтентом за допомогою ШІ',
    week: '5 обов’язкових завдань',
    maxPoints: 20,
    pdfUrl: '/assets/aistudio/____5.______________________________________________________________________d4872028.pdf',
    brief:
      'Отримати практичні навички генерації короткої motion-анімації (Adobe Firefly Video), оживлення статичних ілюстрацій і фото (GROK), створення сцен Text-to-Video, концептуального монтажу й автоматичного субтитрування (Speech-to-Text).',
    tools: [
      'Adobe Firefly Video',
      'GROK (Video / Animate Image)',
      'GPT / Google Gemini',
      'TurboScribe / Respeecher / Clipto',
    ],
    tasks: [
      {
        title: '1. Генерація короткого motion- або відеофрагмента (Adobe Firefly)',
        description:
          'Створити коротку 3–5 секундну motion-анімацію з плавним рухом без візуального шуму та різких переходів для цифрового дизайну.',
        examplePrompt:
          'Short motion animation. Minimalist abstract shapes. Smooth slow movement. Modern design style. Soft neutral colors.',
      },
      {
        title: '2. AI-анімація статичного зображення (GROK Image-to-Video)',
        description:
          'Завантажити підготовлену ілюстрацію або фото у GROK (режим Animate Image) і задати делікатний природний рух без деформації форми й стилю.',
        examplePrompt:
          'Animate this image. Add subtle natural movement. Keep original style. No distortion. Smooth animation.',
      },
      {
        title: '3. Генерація відео з нуля за текстовим описом (Firefly / GROK Text-to-Video)',
        description:
          'Сформувати сценарій у GPT або Gemini та згенерувати кінематографічну сцену, перевіривши її логічність і візуальну цілісність.',
        examplePrompt:
          'Short cinematic video. Designer working in a modern studio. Morning light. Creative atmosphere. Slow camera movement.',
      },
      {
        title: '4. Комбінування AI-відео та motion-анімації',
        description:
          'Відібрати сумісні фрагменти з попередніх завдань і описати концептуальний монтаж, узгоджений за палітрою, темпом та атмосферою.',
      },
      {
        title: '5. Автоматичні субтитри та транскрипція відео (Speech-to-Text)',
        description:
          'Транскрибувати аудіодоріжку через TurboScribe, Respeecher або Clipto, виправити помилки й пунктуацію за допомогою Gemini/GPT та оформити синхронні субтитри.',
      },
    ],
    deliverables: [
      'Збережені відео- та motion-фрагменти з Adobe Firefly і GROK для завдань 1–3',
      'Концептуальний план монтажу (колірна єдність, ритм переходів) та виправлений SRT/текст субтитрів',
      'Звіт із порівнянням генераторів відео та оцінкою ролі дизайнера в контролі результату',
    ],
    checklist: [
      'Motion-анімація тривалістю 3–5 с має плавну динаміку без різких артефактів',
      'При оживленні фото у GROK збережено анатомію/геометрію та авторський стиль без спотворень',
      'Виконано ручну корекцію пунктуації та таймінгу після автоматичної Speech-to-Text транскрипції',
      'У висновках описано вимоги доступності (accessibility) та межі застосування AI-відео',
    ],
    controlQuestions: [
      'Чим motion-анімація відрізняється від повноцінної відеогенерації та які можливості камери надає Adobe Firefly?',
      'Які задачі вирішує GROK (Animate Image) та які ризики спотворень виникають при оживленні фотографій?',
      'Як забезпечити єдину палітру й ритм при комбінуванні фрагментів із різних AI-генераторів?',
      'Чому субтитри важливі для доступності (accessibility) відео та які типові помилки робить AI-транскрипція?',
      'У яких випадках комерційний AI-відеопродакшн є доцільним, а коли не замінить класичний монтаж?',
    ],
  },
  {
    id: 'self-study',
    number: 'Самостійна',
    title: 'Наскрізний проєкт: 5 завдань конвергенції ШІ-доменів (Методвказівки)',
    week: 'Самостійна робота',
    maxPoints: 100,
    pdfUrl: SELF_STUDY_PDF_URL,
    brief:
      'Комплексна інтеграція мультимедійних доменів «Зображення + Текст + Відео/Звук» за методичними вказівками кафедри МСТ: перетворення дизайнера на дизайнера-інженера промптів від ідеї в ChatGPT/Gemini до векторного логотипу, брендбуку, промо-ролика та інтерактивної презентації.',
    tools: [
      'Midjourney / Leonardo AI',
      'Adobe Firefly (Generative Fill & Text-to-Vector)',
      'ChatGPT / Google Gemini',
      'Fontjoy',
      'Pictory / Synthesia',
      'Gamma.app / Conker.ai',
    ],
    tasks: [
      {
        title: 'Завдання 1: Логотип компанії + Text-to-Vector («Зерно життя»)',
        description:
          'Сформувати бренд-концепт веганської пекарні «Зерно життя», згенерувати мінімалістичний логотип або 3D-маскота з негативним промптингом, оцінити унікальність та виконати векторизацію з ручним clean-up опорних точок.',
        examplePrompt:
          'Minimalist wheat and bread logo, flat design, vector, two colour only, clean lines, white background, no text, no shadow --ar 1:1 --s 250',
      },
      {
        title: 'Завдання 2: Рекламний постер із Generative Fill / Expand та Text Effects',
        description:
          'Створити постер для високотехнологічних навушників у науково-фантастичному мінімалізмі, розширити кадр до 9:16 (Generative Expand), вбудувати об’єкт із коректними тінями (Generative Fill) та застосувати AI Text Effects до слогану «Hear the Future».',
        examplePrompt:
          'Abstract futuristic laboratory, clean white walls, a single bright neon stripe of magenta light, empty pedestal in the center, cinematic still, high detail, 16k photo --ar 3:2',
      },
      {
        title: 'Завдання 3: Елементи брендбуку студії «Proстір»',
        description:
          'Вивести 5 обґрунтованих HEX-кодів через рольовий промпт в LLM, створити 2 безшовні патерни (--tile / Seamless Texture), підібрати шрифтову пару у Fontjoy та серію узгоджених line-art іконок.',
        examplePrompt:
          'Ти — провідний колорист і бренд-консультант. Створи палітру з 5 HEX-кодів для студії дизайну інтер’єру "Proстір". Кольори мають асоціюватися з натуральністю та спокоєм. Обґрунтуй вибір кожного: Основний, Акцентний, Фон, 2 Вторинні.',
      },
      {
        title: 'Завдання 4: Рекламний відеоролик (ChatGPT → Pictory → Synthesia → Final Cut)',
        description:
          'Згенерувати структурований 15-секундний сценарій (3 сцени: 3 с / 7 с / 5 с), підібрати візуальний ряд у Pictory, озвучити цифровим аватаром у Synthesia та оцінити економію часу порівняно з традиційним продакшном.',
        examplePrompt:
          'Створи сценарій 15-секундного рекламного ролика для ШІ-курсу. Тон: впевнений, інноваційний. Ключове повідомлення: "ШІ — це ваш новий інструмент, а не заміна". Розбий на 3 сцени: (3 сек.), (7 сек.), (5 сек.).',
      },
      {
        title: 'Завдання 5: Генерація презентації (Gamma.app) та вікторини (Conker.ai)',
        description:
          'Створити 8-слайдову презентацію на основі 5–7 тез у Gamma.app, зафіксувати 3 її обмеження та згенерувати українськомовний тест у Conker.ai про фатичний діалог (ЕЛІЗА / ДОКТОР).',
        examplePrompt:
          'Створи вікторину (Quiz) на 4 запитання про Фатичний діалог та його роль у ранньому розвитку ШІ, використовуючи українську мову. Обов’язково включи питання про програми ЕЛІЗА та ДОКТОР.',
      },
    ],
    deliverables: [
      'Векторний SVG-логотип після ручного очищення вузлів та набір згенерованих ескізів',
      'Рекламний постер (3:2 та вертикальна адаптація 9:16) із задокументованими кроками Firefly',
      'Міні-брендбук: таблиця 5 HEX-кодів, 2 безшовні текстури, обґрунтування Fontjoy-пари та 2–3 іконки',
      'Опис відео-пайплайну (сценарій + підбір кліпів + аватар), Gamma-дек і згенерована вікторина Conker.ai',
    ],
    checklist: [
      'Логотип переведено з растру у чистий масштабований вектор без злитих ліній',
      'У постері використано негативні промпти або послідовне уточнення освітлення в Generative Fill',
      'Обидва корпоративні патерни перевірено на безшовне стикування країв (--tile)',
      'Зафіксовано переваги й 3 конкретні технічні обмеження Gamma.app (анімація, шрифти, імпорт)',
    ],
    controlQuestions: [
      'У чому полягає Прагматичний підхід до ШІ та як властивості за Л.Т. Кузіним (дедуктивний вивід, поповнення знань) проявляються у Generative Fill?',
      'Що таке негативний промптинг (--no text) і стилістичні ваги (::2.0) при генерації логотипу?',
      'Чому Text-to-Vector Graphics та подальший ручний clean-up є необхідним етапом професійного брендингу?',
      'Як працює ланцюгове використання ШІ (ChatGPT → Pictory → Synthesia) та яку економію часу воно дає?',
      'Які 3 обмеження демонструє Gamma.app і як Conker.ai застосовує ШІ для автоматизації перевірки знань?',
    ],
  },
];

export const RUBRIC_CRITERIA: RubricCriterion[] = [
  {
    id: 'crit-concept',
    name: 'Концептуальна ідея та арт-дирекція',
    weight: 25,
    levels: [
      { level: 'Початковий', points: 10, description: 'Ідея фрагментарна, відсутній єдиний візуальний задум.' },
      { level: 'Достатній', points: 16, description: 'Зрозуміла концепція, але часткове наслідування шаблонних рішень.' },
      { level: 'Високий', points: 21, description: 'Цілісна авторська ідея з продуманим культурним або комерційним контекстом.' },
      { level: 'Еталонний', points: 25, description: 'Оригінальний концепт, переконлива арт-дирекція та бездоганна стилістична єдність.' },
    ],
  },
  {
    id: 'crit-prompt',
    name: 'Промпт-інженерія та контроль генерації',
    weight: 25,
    levels: [
      { level: 'Початковий', points: 10, description: 'Випадкові запити без контролю параметрів та фіксації ітерацій.' },
      { level: 'Достатній', points: 16, description: 'Коректні базові промпти, часткове використання референсів.' },
      { level: 'Високий', points: 21, description: 'Системний контроль світла, ракурсу, негативних промптів або стилізації.' },
      { level: 'Еталонний', points: 25, description: 'Повна керованість пайплайном, точне попадання в бриф, повний промпт-журнал.' },
    ],
  },
  {
    id: 'crit-composition',
    name: 'Композиція, сітка та мультимедійна цілісність',
    weight: 25,
    levels: [
      { level: 'Початковий', points: 10, description: 'Порушено баланс мас, слабка читабельність та ієрархія тексту.' },
      { level: 'Достатній', points: 16, description: 'Застосовано базову структуру, проте ритм і контрасти потребують доопрацювання.' },
      { level: 'Високий', points: 21, description: 'Продумана композиція, узгоджена шрифтова гармонія та впевнений візуальний акцент.' },
      { level: 'Еталонний', points: 25, description: 'Студійна точність верстки, виразна динаміка композиції та бездоганна подача.' },
    ],
  },
  {
    id: 'crit-tech',
    name: 'Критичний аналіз і технічна доробка',
    weight: 25,
    levels: [
      { level: 'Початковий', points: 10, description: 'Помітні AI-артефакти (зайві деталі, мило, розірвані краї текстур).' },
      { level: 'Достатній', points: 16, description: 'Базова ретуш виконана, але відсутній порівняльний аналіз інструментів.' },
      { level: 'Високий', points: 21, description: 'Чиста ретуш/векторизація, безшовні патерни та аргументований аналіз помилок AI.' },
      { level: 'Еталонний', points: 25, description: 'Професійне доопрацювання, чистий вектор/растр/аудіо-відео й глибока саморефлексія.' },
    ],
  },
];
