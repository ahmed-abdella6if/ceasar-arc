/**
 * ─────────────────────────────────────────────────────────────
 *  CONTENT & IMAGES — edit this file to replace placeholders
 * ─────────────────────────────────────────────────────────────
 *  Text is bilingual: every visible value is written as { ar: '…', en: '…' }.
 *  All images live in /public/images. Paths here start with "/images/…".
 *
 *  ⚠ PLACEHOLDER ASSETS
 *  Every image under /public/images/placeholders is a temporary stock
 *  photo (Unsplash license) used for design only. They are NOT Caesar
 *  Architecture projects. Replace them with the office's real photos:
 *
 *   1. Put the real photo in /public/images/projects/ (any name).
 *   2. Change the matching `src` / `beforeImage` / `afterImage` path below.
 *   3. If the crop looks off, adjust the matching `…Position` value
 *      (CSS object-position, e.g. 'center', '50% 30%', 'left bottom').
 *
 *  Layout ratios are fixed by the components, so any photo size works;
 *  landscape photos ≥1600px wide look best for the before/after modules.
 */

const PH = '/images/placeholders' // PLACEHOLDER folder

export const heroImage = {
  src: `${PH}/hero-living.jpg`, // PLACEHOLDER
  alt: { ar: 'غرفة معيشة واسعة بتصميم معاصر وإضاءة طبيعية', en: 'Spacious contemporary living room with natural light' },
  position: 'center 60%',
}

const PROJ = '/images/projects' // Real Caesar Architecture project photos

/**
 * BEFORE & AFTER — real project photos. Every project in this list is shown.
 * Each project needs a `beforeImage` and an `afterImage`.
 * Set `orientation: 'portrait'` for upright photos so the slider isn't cropped to a strip.
 * `location` is optional — add { ar, en } once the owner confirms it.
 */
export const beforeAfterProjects = [
  {
    id: 'bathroom',
    title: { ar: 'حمام بتصميم معاصر', en: 'Contemporary Bathroom' },
    type: { ar: 'تصميم داخلي وتشطيب حمام', en: 'Bathroom design & finishing' },
    summary: {
      ar: 'حمام على الخرسانة اتحول لمساحة هادية: رخام رمادي، فواصل زجاج بإطار أسود، أرفف مدمجة بإضاءة مخفية، ومنطقة استحمام وبانيو متصممين على نفس البناء.',
      en: 'A bare concrete bathroom turned into a calm space: grey marble, black-framed glass partitions, built-in niches with hidden lighting, and a shower and bath shaped around the original build.',
    },
    scope: [
      { ar: 'تصميم الحمام', en: 'Bathroom design' },
      { ar: 'رخام وسيراميك', en: 'Marble & tiling' },
      { ar: 'فواصل زجاج', en: 'Glass partitions' },
      { ar: 'إضاءة مخفية', en: 'Hidden lighting' },
    ],
    beforeImage: `${PROJ}/bathroom-before.jpg`,
    afterImage: `${PROJ}/bathroom-after.jpg`,
    beforeAlt: { ar: 'حمام قبل التشطيب بحوائط خرسانة ومواسير ظاهرة', en: 'Bathroom before finishing, with concrete walls and exposed pipes' },
    afterAlt: { ar: 'نفس الحمام بعد التشطيب برخام رمادي وفواصل زجاج وإضاءة مخفية', en: 'The same bathroom after finishing, with grey marble, glass partitions and hidden lighting' },
    beforePosition: 'center',
    afterPosition: 'center',
    orientation: 'portrait',
  },
  {
    id: 'reception-hallway',
    featured: true, // shown as the preview on the Home page
    title: { ar: 'ريسبشن وممر', en: 'Reception & Hallway' },
    type: { ar: 'تشطيب كامل', en: 'Full finishing' },
    summary: {
      ar: 'مساحة خام بأسلاك ظاهرة اتحولت لريسبشن فاتح: أسقف جبس بخطوط إضاءة، نجف معاصر، أرضيات لامعة، وإضاءة حائط موزعة على طول الممر.',
      en: 'A raw space with exposed wiring turned into a bright reception: gypsum ceilings with light lines, contemporary chandeliers, glossy floors and wall lights along the hallway.',
    },
    scope: [
      { ar: 'أعمال الكهرباء', en: 'Electrical works' },
      { ar: 'أسقف جبس', en: 'Gypsum ceilings' },
      { ar: 'أرضيات ودهانات', en: 'Floors & paint' },
      { ar: 'تصميم الإضاءة', en: 'Lighting design' },
    ],
    beforeImage: `${PROJ}/reception-before.jpg`,
    afterImage: `${PROJ}/reception-after.jpg`,
    beforeAlt: { ar: 'ممر قبل التشطيب بحوائط خام وأسلاك كهرباء ظاهرة', en: 'Hallway before finishing, with raw walls and exposed wiring' },
    afterAlt: { ar: 'نفس الممر بعد التشطيب بأسقف جبس ونجف وأرضيات لامعة وركن جلوس', en: 'The same hallway after finishing, with gypsum ceilings, chandeliers, glossy floors and a seating corner' },
    beforePosition: 'center',
    afterPosition: 'center',
  },
  {
    id: 'living-linear-light',
    title: { ar: 'ليفينج بإضاءة خطية', en: 'Living Room with Linear Lighting' },
    type: { ar: 'تصميم داخلي وتشطيب كامل', en: 'Interior design & full finishing' },
    summary: {
      ar: 'مساحة طويلة على الخرسانة بقت ليفينج نضيف وهادي: إضاءة خطية في السقف، بانوهات على الحوائط، أرضية بلون خشب فاتح، وإضاءة حائط عمودية.',
      en: 'A long concrete shell became a clean, calm living room: linear ceiling lights, panelled wall mouldings, a light wood-tone floor and vertical wall lights.',
    },
    scope: [
      { ar: 'تخطيط الإضاءة', en: 'Lighting plan' },
      { ar: 'بانوهات الحوائط', en: 'Wall mouldings' },
      { ar: 'أرضيات', en: 'Flooring' },
      { ar: 'دهانات', en: 'Paint' },
    ],
    beforeImage: `${PROJ}/living-before.jpg`,
    afterImage: `${PROJ}/living-after.jpg`,
    beforeAlt: { ar: 'مساحة معيشة طويلة قبل التشطيب بحوائط وسقف خرسانة', en: 'Long living space before finishing, with concrete walls and ceiling' },
    afterAlt: { ar: 'نفس المساحة بعد التشطيب بإضاءة خطية وبانوهات وأرضية فاتحة', en: 'The same space after finishing, with linear lighting, wall mouldings and a light floor' },
    beforePosition: 'center',
    afterPosition: 'center',
  },
  {
    id: 'gypsum-ceiling',
    title: { ar: 'سقف جبس وإضاءة مخفية', en: 'Gypsum Ceiling & Cove Lighting' },
    type: { ar: 'أعمال جبس وتشطيبات', en: 'Gypsum & finishing works' },
    summary: {
      ar: 'غرفة على الخرسانة اتحولت لمساحة فاتحة وفخمة: سقف جبس بمستويات وإضاءة مخفية دافية، سبوتات موزعة، نجفة كريستال، وأرضية رخام لامعة.',
      en: 'A bare concrete room turned into a bright, refined space: a multi-level gypsum ceiling with warm cove lighting, spotlights, a crystal chandelier and a glossy marble floor.',
    },
    scope: [
      { ar: 'سقف جبس بمستويات', en: 'Multi-level gypsum ceiling' },
      { ar: 'إضاءة مخفية وسبوتات', en: 'Cove lights & spotlights' },
      { ar: 'أرضيات رخام', en: 'Marble flooring' },
    ],
    beforeImage: `${PROJ}/ceiling-before.jpg`,
    afterImage: `${PROJ}/ceiling-after.jpg`,
    beforeAlt: { ar: 'غرفة قبل التشطيب بحوائط وسقف خرسانة وشباك', en: 'Room before finishing, with concrete walls and ceiling and a window' },
    afterAlt: { ar: 'نفس الغرفة بعد التشطيب بسقف جبس وإضاءة مخفية دافية وأرضية رخام', en: 'The same room after finishing, with a gypsum ceiling, warm cove lighting and a marble floor' },
    beforePosition: 'center 45%',
    afterPosition: 'center 45%',
    orientation: 'portrait',
  },
]

export const services = [
  {
    id: 'interior',
    icon: 'interior',
    title: { ar: 'التصميم الداخلي', en: 'Interior Design' },
    text: { ar: 'تصميم مساحات تجمع بين الجمال والراحة والاستغلال الذكي لكل متر.', en: 'Spaces that balance beauty, comfort and smart use of every square metre.' },
  },
  {
    id: 'finishing',
    icon: 'finishing',
    title: { ar: 'أعمال التشطيبات', en: 'Finishing Works' },
    text: { ar: 'تنفيذ التشطيبات باهتمام بالتفاصيل وجودة الخامات.', en: 'Finishing executed with attention to detail and quality materials.' },
  },
  {
    id: 'architecture',
    icon: 'architecture',
    title: { ar: 'التصميم المعماري', en: 'Architectural Design' },
    text: { ar: 'حلول معمارية مدروسة تناسب طبيعة المساحة واحتياجاتك.', en: 'Considered architectural solutions suited to the site and your needs.' },
  },
  {
    id: 'supervision',
    icon: 'supervision',
    title: { ar: 'الإشراف على التنفيذ', en: 'Site Supervision' },
    text: { ar: 'متابعة مراحل العمل والتنسيق بين التفاصيل المختلفة للمشروع.', en: 'Following every phase of work and coordinating the project’s many details.' },
  },
]

export const aboutImages = {
  main: {
    src: `${PH}/about-main.jpg`, // PLACEHOLDER
    alt: { ar: 'ركن جلوس بإضاءة طبيعية وتفاصيل خشب ونباتات', en: 'Sunlit seating corner with wood details and plants' },
    position: 'center',
  },
  detail: {
    src: `${PH}/about-detail.jpg`, // PLACEHOLDER
    alt: { ar: 'تفصيلة كنبة رمادي ومخدات بخامات ناعمة', en: 'Detail of a grey sofa with soft textured cushions' },
    position: 'center',
  },
}

export const principles = [
  {
    title: { ar: 'اهتمام بالتفاصيل', en: 'Attention to detail' },
    text: { ar: 'من اختيار المقبض لحد خط الإضاءة، كل تفصيلة ليها دور في الإحساس النهائي.', en: 'From the choice of a handle to a line of light, every detail shapes the final feeling.' },
  },
  {
    title: { ar: 'تصميم يناسب احتياجاتك', en: 'Design that fits your needs' },
    text: { ar: 'بنبدأ من طريقة استخدامك للمساحة، مش من قالب جاهز.', en: 'We start from how you live in the space, not from a ready-made template.' },
  },
  {
    title: { ar: 'اختيار مدروس للخامات والتشطيبات', en: 'Thoughtful materials & finishes' },
    text: { ar: 'خامات بتعيش وتناسب الميزانية والطابع اللي بتدور عليه.', en: 'Lasting materials that suit your budget and the character you are after.' },
  },
  {
    title: { ar: 'وضوح في مراحل العمل والتواصل', en: 'Clear phases & communication' },
    text: { ar: 'هتكون عارف إحنا فين في المشروع وإيه الخطوة الجاية.', en: 'You always know where the project stands and what comes next.' },
  },
]

/**
 * GALLERY — `layout` controls the grid size on desktop (12-column grid):
 *   'feature' 6 cols × 2 rows · 'portrait' 3 cols × 2 rows · 'stack' / 'stackWide' 3 cols × 1 row
 *   (on tablet, 'feature' and 'stackWide' take a full row)
 * The current order/layout combination fills the grid with no gaps.
 */
export const gallery = [
  {
    id: 'g-reception',
    src: `${PH}/gallery-reception.jpg`, // PLACEHOLDER
    alt: { ar: 'منطقة استقبال بكاونتر رخام وتجاليد خشب', en: 'Reception area with a marble counter and wood cladding' },
    category: { ar: 'استقبال', en: 'Reception' },
    layout: 'feature',
    position: 'center',
  },
  {
    id: 'g-kitchen',
    src: `${PH}/gallery-kitchen.jpg`, // PLACEHOLDER
    alt: { ar: 'مطبخ فاتح بجزيرتين رخام وكراسي خيزران', en: 'Light kitchen with two marble islands and rattan stools' },
    category: { ar: 'مطبخ', en: 'Kitchen' },
    layout: 'portrait',
    position: 'center 60%',
  },
  {
    id: 'g-bathroom',
    src: `${PH}/gallery-bathroom.jpg`, // PLACEHOLDER
    alt: { ar: 'حمام برخام داكن وخشب ومراية دائرية مضيئة', en: 'Bathroom in dark marble and wood with a backlit round mirror' },
    category: { ar: 'حمام', en: 'Bathroom' },
    layout: 'stack',
    position: 'center',
  },
  {
    id: 'g-bedroom',
    src: `${PH}/gallery-bedroom.jpg`, // PLACEHOLDER
    alt: { ar: 'غرفة نوم بحائط داكن وثريا ذهبية وإطلالة على المدينة', en: 'Bedroom with a dark wall, gold chandelier and city view' },
    category: { ar: 'غرفة نوم', en: 'Bedroom' },
    layout: 'stackWide',
    position: '40% center',
  },
]

export const finalCtaImage = {
  src: `${PH}/cta-reception.jpg`, // PLACEHOLDER
  alt: '',
  position: 'center',
}

/** Contact-time options. The selected label is written into the WhatsApp message in the visitor's language. */
export const contactTimes = [
  { id: 'morning', ar: 'الصبح (9 صباحًا - 12 ظهرًا)', en: 'Morning (9 AM – 12 PM)' },
  { id: 'afternoon', ar: 'بعد الظهر (12 ظهرًا - 4 عصرًا)', en: 'Afternoon (12 PM – 4 PM)' },
  { id: 'evening', ar: 'المساء (4 عصرًا - 8 مساءً)', en: 'Evening (4 PM – 8 PM)' },
]

/** Governorate options for the consultation form. The label in the visitor's language goes into the WhatsApp message. */
export const governorates = [
  { id: 'cairo', ar: 'القاهرة', en: 'Cairo' },
  { id: 'giza', ar: 'الجيزة', en: 'Giza' },
  { id: 'alexandria', ar: 'الإسكندرية', en: 'Alexandria' },
  { id: 'qalyubia', ar: 'القليوبية', en: 'Qalyubia' },
  { id: 'sharqia', ar: 'الشرقية', en: 'Sharqia' },
  { id: 'dakahlia', ar: 'الدقهلية', en: 'Dakahlia' },
  { id: 'gharbia', ar: 'الغربية', en: 'Gharbia' },
  { id: 'monufia', ar: 'المنوفية', en: 'Monufia' },
  { id: 'beheira', ar: 'البحيرة', en: 'Beheira' },
  { id: 'kafr-el-sheikh', ar: 'كفر الشيخ', en: 'Kafr El Sheikh' },
  { id: 'damietta', ar: 'دمياط', en: 'Damietta' },
  { id: 'port-said', ar: 'بورسعيد', en: 'Port Said' },
  { id: 'ismailia', ar: 'الإسماعيلية', en: 'Ismailia' },
  { id: 'suez', ar: 'السويس', en: 'Suez' },
  { id: 'faiyum', ar: 'الفيوم', en: 'Faiyum' },
  { id: 'beni-suef', ar: 'بني سويف', en: 'Beni Suef' },
  { id: 'minya', ar: 'المنيا', en: 'Minya' },
  { id: 'asyut', ar: 'أسيوط', en: 'Asyut' },
  { id: 'sohag', ar: 'سوهاج', en: 'Sohag' },
  { id: 'qena', ar: 'قنا', en: 'Qena' },
  { id: 'luxor', ar: 'الأقصر', en: 'Luxor' },
  { id: 'aswan', ar: 'أسوان', en: 'Aswan' },
  { id: 'red-sea', ar: 'البحر الأحمر', en: 'Red Sea' },
  { id: 'new-valley', ar: 'الوادي الجديد', en: 'New Valley' },
  { id: 'matrouh', ar: 'مطروح', en: 'Matrouh' },
  { id: 'north-sinai', ar: 'شمال سيناء', en: 'North Sinai' },
  { id: 'south-sinai', ar: 'جنوب سيناء', en: 'South Sinai' },
  { id: 'outside-egypt', ar: 'خارج مصر', en: 'Outside Egypt' },
]

/** Dropdown options for the consultation form. The label in the visitor's language goes into the WhatsApp message. */
export const propertyStatuses = [
  { id: 'red-brick', ar: 'على الطوب الأحمر', en: 'Red Brick (Unfinished)' },
  { id: 'semi-finished', ar: 'نصف تشطيب', en: 'Semi-Finished' },
  { id: 'plastered', ar: 'على المحارة', en: 'Plastered' },
  { id: 'fully-finished', ar: 'تشطيب كامل', en: 'Fully Finished' },
  { id: 'other', ar: 'أخرى', en: 'Other' },
]

export const startTimeframes = [
  { id: 'asap', ar: 'في أقرب وقت', en: 'As Soon As Possible' },
  { id: '1-month', ar: 'خلال شهر', en: 'Within 1 Month' },
  { id: '3-months', ar: 'خلال 3 شهور', en: 'Within 3 Months' },
  { id: '6-months', ar: 'خلال 6 شهور', en: 'Within 6 Months' },
  { id: 'undecided', ar: 'لسه بحدد', en: 'Not Decided Yet' },
]

/**
 * OUR WORK PAGE — videos (public/videos) and 3D designs (public/images/3d).
 * Videos: H.264 MP4 with the index at the start so they begin playing before fully downloading,
 * plus a poster image shown until play. Keep each file under ~15 MB.
 */
export const workVideos = [
  {
    id: 'reception-mouldings',
    src: '/videos/reception-mouldings.mp4',
    poster: '/videos/reception-mouldings-poster.jpg',
    aspect: '9 / 16', // portrait phone video
    duration: '0:27',
    title: { ar: 'ريسبشن كلاسيك', en: 'Classic Reception' },
    caption: { ar: 'بانوهات حوائط، إضاءة مخفية وأرضية رخام', en: 'Wall mouldings, cove lighting and a marble floor' },
  },
  {
    id: 'marble-tv-walls',
    src: '/videos/marble-tv-walls.mp4',
    poster: '/videos/marble-tv-walls-poster.jpg',
    aspect: '9 / 16', // portrait phone video
    duration: '0:36',
    title: { ar: 'حوائط تلفزيون', en: 'TV Feature Walls' },
    caption: { ar: 'رخام، شرائح ديكورية وإضاءة مخفية', en: 'Marble, decorative slats and concealed lighting' },
  },
  {
    id: 'marble-bathroom',
    src: '/videos/marble-bathroom.mp4',
    poster: '/videos/marble-bathroom-poster.jpg',
    aspect: '9 / 16', // portrait phone video
    duration: '0:25',
    title: { ar: 'حمام رخام', en: 'Marble Bathroom' },
    caption: { ar: 'حوض رخام، خلاطات ذهبي وفواصل زجاج', en: 'Marble basin, gold fixtures and glass partitions' },
  },
]

/** 3D DESIGNS — grouped by project. `src` is the full image (viewer), `thumb` the small one (grid). */
export const designGroups = [
  { id: 'apartment', label: { ar: 'شقة سكنية', en: 'Residential Apartment' } },
  { id: 'bedroom', label: { ar: 'غرفة نوم مزدوجة', en: 'Twin Bedroom' } },
  { id: 'bathroom', label: { ar: 'حمام', en: 'Bathroom' } },
]

export const designViews = {
  board: { ar: 'لوحة تصميم 3D', en: '3D design board' },
  view: { ar: 'منظور 3D', en: '3D perspective' },
  top: { ar: 'مسقط علوي 3D', en: '3D top view' },
  plan: { ar: 'مخطط 2D', en: '2D plan' },
}

const D3 = '/images/3d'
const design = (id, group, view, alt) => ({ id, group, view, src: `${D3}/${id}.jpg`, thumb: `${D3}/${id}-sm.jpg`, alt })

export const designs3d = [
  design('apartment-board', 'apartment', 'board', { ar: 'لوحة تصميم لشقة: ليفينج، سفرة، مطبخ، غرف نوم وحمام', en: 'Apartment design board: living, dining, kitchen, bedrooms and bathroom' }),
  design('bedroom-view-1', 'bedroom', 'view', { ar: 'غرفة نوم بسريرين وحائط خشب وإضاءة معلقة', en: 'Twin bedroom with a timber wall and a pendant light' }),
  design('bedroom-view-2', 'bedroom', 'view', { ar: 'خلفية سرير خشب بشرائح وإضاءة مخفية', en: 'Slatted timber headboard wall with hidden lighting' }),
  design('bedroom-view-3', 'bedroom', 'view', { ar: 'منظور لغرفة النوم ودولاب أبيض بلمسات خشب', en: 'Bedroom view with a white wardrobe and timber accents' }),
  design('bedroom-view-4', 'bedroom', 'view', { ar: 'دولاب وتسريحة بجوار باب الغرفة', en: 'Wardrobe and dressing unit beside the door' }),
  design('bedroom-top-1', 'bedroom', 'top', { ar: 'مسقط علوي لغرفة النوم بأرضية رخام', en: 'Top view of the bedroom with a marble floor' }),
  design('bedroom-top-2', 'bedroom', 'top', { ar: 'مسقط علوي يوضح توزيع السريرين والدولاب', en: 'Top view showing the beds and wardrobe layout' }),
  design('bedroom-top-3', 'bedroom', 'top', { ar: 'مسقط علوي من زاوية الشباك', en: 'Top view from the window side' }),
  design('bedroom-top-4', 'bedroom', 'top', { ar: 'مسقط علوي من زاوية الباب', en: 'Top view from the door side' }),
  design('bathroom-view-1', 'bathroom', 'view', { ar: 'حمام بحوض معلق وشاور وشباك', en: 'Bathroom with a floating basin, shower and window' }),
  design('bathroom-view-2', 'bathroom', 'view', { ar: 'مدخل الحمام بباب خشب وتكسيات رخام', en: 'Bathroom entrance with a timber door and marble cladding' }),
  design('bathroom-view-3', 'bathroom', 'view', { ar: 'منظور لتكسيات الحمام الرخام', en: 'View of the marble bathroom cladding' }),
  design('bathroom-top', 'bathroom', 'top', { ar: 'مسقط علوي للحمام يوضح التوزيع', en: 'Top view showing the bathroom layout' }),
  design('bathroom-plan', 'bathroom', 'plan', { ar: 'مخطط 2D للحمام بالمقاسات', en: '2D bathroom plan with dimensions' }),
]
