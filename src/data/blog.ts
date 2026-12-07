import type { L } from "@/lib/localize";
import type { MediaId } from "./media";
import type { ServiceSlug } from "./services";

/** General-guidance articles. They make no claims about specific projects, prices or results. */
export type BlogSection = { heading: L; body: L[] };

export type BlogPost = {
  slug: string;
  title: L;
  excerpt: L;
  /** ISO date. */
  date: string;
  image: MediaId;
  /** Related service: the article links to it (internal linking). */
  service?: ServiceSlug;
  sections: BlogSection[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "car-parking-shade-types-kuwait",
    title: {
      en: "Types of Car Parking Shades in Kuwait: A Practical Guide",
      ar: "أنواع مظلات السيارات في الكويت: دليل عملي",
    },
    excerpt: {
      en: "Tensioned fabric, curved roofs, solid panels and laser-cut screens: how the main types of car parking shades differ and where each one fits.",
      ar: "القماش المشدود والأسقف المقوّسة والألواح الصلبة والستائر المفرغة بالليزر: كيف تختلف أنواع مظلات السيارات الرئيسية وأين يناسب كل نوع.",
    },
    date: "2026-12-05",
    image: "parkingCommercial",
    service: "car-parking-shades",
    sections: [
      {
        heading: { en: "Tensioned-fabric shades", ar: "مظلات القماش المشدود" },
        body: [
          {
            en: "Fabric stretched over a steel frame gives a light, sculptural look and can cover curved or irregular layouts. It suits villas and entrances where the shade should feel like a design feature.",
            ar: "يمنح القماش المشدود على هيكل حديدي مظهراً خفيفاً ونحتياً ويمكنه تغطية المساحات المنحنية أو غير المنتظمة. ويناسب الفلل والمداخل التي ينبغي أن تبدو فيها المظلة عنصراً تصميمياً.",
          },
        ],
      },
      {
        heading: { en: "Curved-roof and solid-panel shades", ar: "مظلات الأسقف المقوّسة والألواح الصلبة" },
        body: [
          {
            en: "Roofs made of solid panels, flat or curved, give a more traditional profile and a clean underside. They are common for multi-bay residential and commercial car parks where a uniform look matters.",
            ar: "تمنح الأسقف المصنوعة من ألواح صلبة، المسطحة أو المقوّسة، شكلاً أكثر تقليدية وسطحاً سفلياً نظيفاً. وهي شائعة في مواقف السيارات السكنية والتجارية متعددة المواقف حيث يهم المظهر الموحد.",
          },
        ],
      },
      {
        heading: { en: "Laser-cut and decorative designs", ar: "التصاميم المفرغة بالليزر والزخرفية" },
        body: [
          {
            en: "Laser-cut steel panels can add patterns, including Islamic geometric designs, to the sides or roof of a carport. They filter light, add character and help the structure match the architecture of the house.",
            ar: "يمكن للألواح الحديدية المفرغة بالليزر أن تضيف زخارف، منها الأنماط الهندسية الإسلامية، إلى جوانب المظلة أو سقفها. فهي تُلطّف الضوء وتضيف شخصية وتساعد الهيكل على الانسجام مع عمارة المنزل.",
          },
        ],
      },
      {
        heading: { en: "Think about the columns", ar: "فكّر في الأعمدة" },
        body: [
          {
            en: "The position of the supports decides how easily cars can enter and park. Where space is tight, the structure can be planned to keep columns out of the way of doors and manoeuvring. Share photos and measurements and we can suggest a layout.",
            ar: "يحدد موضع الأعمدة مدى سهولة دخول السيارات ووقوفها. وحين تضيق المساحة يمكن تخطيط الهيكل بحيث تبقى الأعمدة بعيدة عن الأبواب ومسار المناورة. أرسل صوراً ومقاسات ويمكننا اقتراح التوزيع المناسب.",
          },
        ],
      },
    ],
  },
  {
    slug: "pergolas-in-kuwait-climate",
    title: {
      en: "Planning a Pergola in Kuwait's Climate",
      ar: "تخطيط برجولة تناسب مناخ الكويت",
    },
    excerpt: {
      en: "Sun direction, fixed or retractable roofs, and finishes made for outdoor use: what to think about before you build a pergola in Kuwait.",
      ar: "اتجاه الشمس والسقف الثابت أو القابل للسحب والتشطيبات المناسبة للاستخدام الخارجي: ما يجب التفكير فيه قبل بناء برجولة في الكويت.",
    },
    date: "2026-12-02",
    image: "pergolaGarden",
    service: "pergola-solutions",
    sections: [
      {
        heading: { en: "Start with the sun", ar: "ابدأ بالشمس" },
        body: [
          {
            en: "Notice when the space is used and where the sun falls at that time. The orientation of a pergola and the spacing of its slats or roof panels decide how much shade it gives when you need it most.",
            ar: "لاحظ متى يُستخدم المكان وأين تسقط الشمس في ذلك الوقت. يحدد اتجاه البرجولة وتباعد الشرائح أو ألواح السقف مقدار الظل الذي توفره حين تحتاجه أكثر.",
          },
        ],
      },
      {
        heading: { en: "Fixed or retractable roof", ar: "سقف ثابت أم قابل للسحب" },
        body: [
          {
            en: "A fixed slatted roof is simple and permanent. A retractable roof lets you choose between full shade and open sky, which is useful for spaces used both day and evening.",
            ar: "السقف الشرائحي الثابت بسيط ودائم، أما السقف القابل للسحب فيتيح لك الاختيار بين الظل الكامل والسماء المفتوحة، وهو مفيد للأماكن التي تُستخدم نهاراً ومساءً.",
          },
        ],
      },
      {
        heading: { en: "Materials and finishes for outdoor use", ar: "خامات وتشطيبات للاستخدام الخارجي" },
        body: [
          {
            en: "Outdoor structures face strong sun and dust, so choose materials and finishes made for exterior use, and plan for regular cleaning to keep them looking good.",
            ar: "تتعرض الهياكل الخارجية لشمس قوية وغبار، لذلك اختر خامات وتشطيبات مصممة للاستخدام الخارجي وخطط لتنظيف دوري يحافظ على مظهرها.",
          },
        ],
      },
      {
        heading: { en: "Plan lighting and furniture early", ar: "خطط للإضاءة والأثاث مبكراً" },
        body: [
          {
            en: "Deciding where lights, seating and a dining table will go before building lets the pergola be sized and wired correctly from the start.",
            ar: "تحديد أماكن الإضاءة والجلسات وطاولة الطعام قبل البناء يتيح تحديد مقاس البرجولة وتمديداتها بشكل صحيح من البداية.",
          },
        ],
      },
    ],
  },
  {
    slug: "parking-shade-price-factors-kuwait",
    title: {
      en: "What Affects the Price of a Car Parking Shade in Kuwait?",
      ar: "ما العوامل التي تحدد سعر مظلة السيارات في الكويت؟",
    },
    excerpt: {
      en: "Size, structure, roof material, design and site conditions: the factors behind a parking shade quote, and how to get an accurate one.",
      ar: "المساحة والهيكل وخامة السقف والتصميم وظروف الموقع: العوامل التي يقوم عليها عرض سعر مظلة السيارات، وكيف تحصل على عرض دقيق.",
    },
    date: "2026-11-28",
    image: "parkingTensile",
    service: "car-parking-shades",
    sections: [
      {
        heading: { en: "Area and number of cars", ar: "المساحة وعدد السيارات" },
        body: [
          {
            en: "The covered area and the number of bays are the starting point of any quote. A larger structure needs more steel, more roofing and more installation work.",
            ar: "المساحة المغطاة وعدد المواقف هما نقطة البداية في أي عرض سعر. فالهيكل الأكبر يحتاج حديداً وسقفاً وعمل تركيب أكثر.",
          },
        ],
      },
      {
        heading: { en: "Structure and roof material", ar: "الهيكل وخامة السقف" },
        body: [
          {
            en: "Tensioned fabric, solid panels and laser-cut elements are built and priced differently. The type of frame, the finish and whether columns are kept to a minimum also affect the result.",
            ar: "يختلف تصنيع وتسعير القماش المشدود والألواح الصلبة والعناصر المفرغة بالليزر. كما يؤثر نوع الهيكل والتشطيب وتقليل الأعمدة على النتيجة.",
          },
        ],
      },
      {
        heading: { en: "Design and site conditions", ar: "التصميم وظروف الموقع" },
        body: [
          {
            en: "Curved shapes, decorative details and tight or uneven sites take more design and fabrication effort than a simple rectangular layout.",
            ar: "الأشكال المنحنية والتفاصيل الزخرفية والمواقع الضيقة أو غير المستوية تتطلب جهد تصميم وتصنيع أكبر من التوزيع المستطيل البسيط.",
          },
        ],
      },
      {
        heading: { en: "How to get an accurate quote", ar: "كيف تحصل على عرض سعر دقيق" },
        body: [
          {
            en: "Send photos of the space, rough measurements and the number of cars on WhatsApp, along with any reference images you like. That is usually enough for us to advise on options and prepare a quote.",
            ar: "أرسل عبر واتساب صوراً للمكان ومقاسات تقريبية وعدد السيارات مع أي صور مرجعية تعجبك. وهذا يكفي عادةً لنوضح لك الخيارات ونجهز عرض سعر.",
          },
        ],
      },
    ],
  },
  {
    slug: "choosing-a-car-parking-shade",
    title: {
      en: "How to Choose the Right Car Parking Shade",
      ar: "كيف تختار مظلة مواقف السيارات المناسبة",
    },
    excerpt: {
      en: "Space, fabric or solid roof, and the look of your building: the questions worth answering before you commission a parking shade.",
      ar: "المساحة، والقماش أو السقف الصلب، ومظهر المبنى: أسئلة تستحق الإجابة قبل طلب مظلة مواقف.",
    },
    date: "2026-11-12",
    image: "parkingVilla",
    service: "car-parking-shades",
    sections: [
      {
        heading: { en: "Start with the space", ar: "ابدأ بالمساحة" },
        body: [
          {
            en: "Measure the area you want to cover and note how many vehicles you need to park now and in the future. The position of gates, walls and existing columns will shape what kind of structure is possible.",
            ar: "قم بقياس المساحة التي تريد تغطيتها ودوّن عدد المركبات التي تحتاجها الآن ومستقبلاً. سيحدد موقع البوابات والجدران والأعمدة القائمة نوع الهيكل الممكن.",
          },
        ],
      },
      {
        heading: { en: "Fabric or solid roofing", ar: "قماش أم سقف صلب" },
        body: [
          {
            en: "Tensioned fabric gives a light, sculptural look and works well for flowing shapes. Solid roofing panels give a more traditional profile. The right choice depends on the look you want and how the structure will be used.",
            ar: "يمنح القماش المشدود مظهراً خفيفاً ونحتياً ويناسب الأشكال المنسابة، بينما تعطي ألواح الأسقف الصلبة شكلاً أكثر تقليدية. يعتمد الاختيار الأنسب على المظهر الذي تريده وكيفية استخدام الهيكل.",
          },
        ],
      },
      {
        heading: { en: "Make it part of the building", ar: "اجعلها جزءاً من المبنى" },
        body: [
          {
            en: "A parking shade is often the first thing seen from the street. Matching its colours and lines to the facade helps it look like part of the original design rather than an add-on.",
            ar: "غالباً ما تكون مظلة المواقف أول ما يُرى من الشارع. ومطابقة ألوانها وخطوطها مع الواجهة تجعلها تبدو جزءاً من التصميم الأصلي لا إضافة لاحقة.",
          },
        ],
      },
    ],
  },
  {
    slug: "pergola-or-awning",
    title: {
      en: "Pergola or Awning: Which Suits Your Outdoor Space?",
      ar: "برجولا أم مظلة جانبية: أيهما يناسب مساحتك الخارجية؟",
    },
    excerpt: {
      en: "Both bring shade, but they work differently. A short guide to deciding between a pergola and an awning.",
      ar: "كلاهما يوفر الظل لكنهما يعملان بطريقة مختلفة. دليل مختصر للمفاضلة بين البرجولا والمظلة الجانبية.",
    },
    date: "2026-11-05",
    image: "pergolaGarden",
    service: "pergola-solutions",
    sections: [
      {
        heading: { en: "What a pergola offers", ar: "ما الذي توفره البرجولا" },
        body: [
          {
            en: "A pergola is a free-standing or wall-attached structure that defines an outdoor room. It suits gardens, terraces and rooftops where you want a lasting, architectural feature.",
            ar: "البرجولا هيكل قائم بذاته أو مثبت بالجدار يحدد غرفة خارجية. تناسب الحدائق والتراسات والأسطح حيث تريد عنصراً معمارياً دائماً.",
          },
        ],
      },
      {
        heading: { en: "What an awning offers", ar: "ما الذي توفره المظلة الجانبية" },
        body: [
          {
            en: "An awning attaches to an existing wall and projects outward. It is a slimmer solution for a patio, window or shopfront, and retractable versions can be folded away when you don't need shade.",
            ar: "تُثبَّت المظلة الجانبية على جدار قائم وتمتد إلى الخارج. هي حل أنحف للفناء أو النافذة أو واجهة المحل، ويمكن طي الأنواع القابلة للسحب عند عدم الحاجة إلى الظل.",
          },
        ],
      },
      {
        heading: { en: "How to decide", ar: "كيف تقرر" },
        body: [
          {
            en: "If you want a defined outdoor room, choose a pergola. If you need shade over a specific opening or a flexible, lighter solution, an awning may be the better fit. If you are unsure, send us photos of the space and we will advise.",
            ar: "إذا أردت غرفة خارجية محددة فاختر البرجولا، وإذا احتجت ظلاً فوق فتحة معينة أو حلاً أخف وأكثر مرونة فقد تكون المظلة الجانبية الأنسب. وإن لم تكن متأكداً فأرسل لنا صوراً للمكان لنقدم لك المشورة.",
          },
        ],
      },
    ],
  },
  {
    slug: "steel-structures-outdoors",
    title: {
      en: "What to Consider Before Building an Outdoor Steel Structure",
      ar: "ما الذي ينبغي مراعاته قبل إنشاء هيكل حديدي خارجي",
    },
    excerpt: {
      en: "Design intent, finish and detailing: the decisions that make an outdoor steel structure look right and last.",
      ar: "فكرة التصميم والتشطيب والتفاصيل: قرارات تجعل الهيكل الحديدي الخارجي يبدو جيداً ويدوم.",
    },
    date: "2026-10-29",
    image: "steelPavilion",
    service: "steel-structures",
    sections: [
      {
        heading: { en: "Define what it is for", ar: "حدّد الغرض منه" },
        body: [
          {
            en: "A canopy, a pavilion and a gateway have different needs. Being clear about the purpose helps determine the size, the supports and how the structure meets the ground and the building.",
            ar: "للمظلة والجناح والبوابة احتياجات مختلفة. ووضوح الغرض يساعد في تحديد الحجم والركائز وكيفية التقاء الهيكل بالأرض والمبنى.",
          },
        ],
      },
      {
        heading: { en: "Think about the finish", ar: "فكّر في التشطيب" },
        body: [
          {
            en: "Outdoor steel needs a suitable protective finish, and the colour affects how the structure sits in its surroundings. Discuss the finish early, as it influences both appearance and maintenance.",
            ar: "يحتاج الحديد الخارجي إلى تشطيب حماية مناسب، ويؤثر اللون في انسجام الهيكل مع محيطه. ناقش التشطيب مبكراً لأنه يؤثر في المظهر والصيانة معاً.",
          },
        ],
      },
      {
        heading: { en: "Details make the difference", ar: "التفاصيل تصنع الفرق" },
        body: [
          {
            en: "Clean connections, consistent lines and careful installation are what separate a structure that looks engineered from one that looks improvised.",
            ar: "الوصلات النظيفة والخطوط المتناسقة والتركيب الدقيق هي ما يميز هيكلاً يبدو مدروساً عن آخر يبدو مرتجلاً.",
          },
        ],
      },
    ],
  },
  {
    slug: "planning-your-outdoor-shade-project",
    title: {
      en: "Planning Your Outdoor Shade Project: A Simple Checklist",
      ar: "تخطيط مشروع الظل الخارجي: قائمة مراجعة بسيطة",
    },
    excerpt: {
      en: "What to have ready before you contact a shading contractor, so the first conversation is as useful as possible.",
      ar: "ما ينبغي تجهيزه قبل التواصل مع مقاول مظلات، ليكون أول حوار مفيداً قدر الإمكان.",
    },
    date: "2026-10-22",
    image: "heroDusk",
    service: "pergola-solutions",
    sections: [
      {
        heading: { en: "Gather the basics", ar: "جهّز الأساسيات" },
        body: [
          {
            en: "Photos of the space, rough measurements and any building drawings you have will help the discussion move quickly.",
            ar: "صور للمكان وقياسات تقريبية وأي مخططات للمبنى لديك ستساعد على تسريع النقاش.",
          },
        ],
      },
      {
        heading: { en: "Describe how you will use it", ar: "صف كيف ستستخدمه" },
        body: [
          {
            en: "Will it cover cars, a seating area or an entrance? How much shade do you want? Knowing this lets the design be shaped around real use.",
            ar: "هل سيغطي سيارات أم منطقة جلوس أم مدخلاً؟ وما مقدار الظل الذي تريده؟ معرفة ذلك تتيح بناء التصميم على الاستخدام الفعلي.",
          },
        ],
      },
      {
        heading: { en: "Share your references", ar: "شارك مراجعك" },
        body: [
          {
            en: "If you have seen a style or finish you like, share it. Reference images are the quickest way to align on the look you want.",
            ar: "إن رأيت أسلوباً أو تشطيباً أعجبك فشاركه معنا. الصور المرجعية أسرع وسيلة للاتفاق على المظهر المطلوب.",
          },
        ],
      },
    ],
  },
];

export const getPost = (slug: string) => blogPosts.find((p) => p.slug === slug);
