import type { L } from "@/lib/localize";
import type { ServiceSlug } from "./services";

/**
 * Search-focused copy: per-service titles/descriptions and FAQs.
 * Written around what people in Kuwait actually search for (car parking shades, pergolas,
 * price, types, materials) while staying general: no invented prices, timelines, warranties,
 * client names or specs. Anything quote-dependent points to a quote via phone/WhatsApp.
 */
export type Faq = { q: L; a: L };

export const serviceSeo: Record<ServiceSlug, { title: L; description: L; faqs: Faq[] }> = {
  "pergola-solutions": {
    title: {
      en: "Pergola Design & Installation in Kuwait",
      ar: "تصميم وتركيب برجولات في الكويت",
    },
    description: {
      en: "Custom garden, rooftop and retractable pergolas in Kuwait, designed around your property and the sun. Send photos on WhatsApp for advice and a quote.",
      ar: "برجولات حدائق وأسطح وبرجولات قابلة للسحب في الكويت، مصممة وفق عقارك وأشعة الشمس. أرسل صور مساحتك عبر واتساب للحصول على استشارة وعرض سعر.",
    },
    faqs: [
      {
        q: {
          en: "What types of pergolas do you build in Kuwait?",
          ar: "ما أنواع البرجولات التي تنفذونها في الكويت؟",
        },
        a: {
          en: "We design and build garden pergolas, rooftop pergolas, retractable pergolas and fully custom designs, planned around the property, the shade you need and the finish you prefer.",
          ar: "نصمم وننفذ برجولات الحدائق وبرجولات الأسطح والبرجولات القابلة للسحب وتصاميم مخصصة بالكامل، وفق العقار ودرجة الظل المطلوبة والتشطيب الذي تفضله.",
        },
      },
      {
        q: {
          en: "How much does a pergola cost in Kuwait?",
          ar: "كم سعر البرجولة في الكويت؟",
        },
        a: {
          en: "The price depends on the size, the design, the roof type and the materials and finish. Send photos or measurements on WhatsApp and we will advise on options and prepare a quote for your space.",
          ar: "يعتمد السعر على المساحة والتصميم ونوع السقف والخامات والتشطيب. أرسل صوراً أو مقاسات عبر واتساب وسنوضح لك الخيارات ونجهز عرض سعر يناسب مساحتك.",
        },
      },
      {
        q: {
          en: "Can a pergola be built on a rooftop or terrace?",
          ar: "هل يمكن تركيب برجولة على السطح أو التراس؟",
        },
        a: {
          en: "Yes. Rooftop and terrace pergolas are planned around the structure of the building and how the space is used. Send us photos and we will advise what is possible.",
          ar: "نعم. تُخطَّط برجولات الأسطح والتراسات وفق الهيكل الإنشائي للمبنى وطريقة استخدام المكان. أرسل لنا صوراً وسنوضح ما هو ممكن.",
        },
      },
    ],
  },
  "car-parking-shades": {
    title: {
      en: "Car Parking Shades in Kuwait",
      ar: "مظلات سيارات في الكويت للفلل والمنشآت",
    },
    description: {
      en: "Tensioned-fabric, curved-roof and laser-cut car parking shades for villas and commercial sites in Kuwait. Custom design, fabrication and installation.",
      ar: "مظلات سيارات من القماش المشدود والأسقف المقوّسة والألواح المفرغة بالليزر للفلل والمواقع التجارية في الكويت. تصميم وتصنيع وتركيب حسب الطلب.",
    },
    faqs: [
      {
        q: {
          en: "What types of car parking shades are available in Kuwait?",
          ar: "ما أنواع مظلات السيارات المتوفرة في الكويت؟",
        },
        a: {
          en: "Common options include tensioned-fabric canopies, curved-roof structures, solid-panel roofs and decorative laser-cut designs. We build them for single villas and for larger multi-bay layouts.",
          ar: "من الخيارات الشائعة مظلات القماش المشدود، والهياكل ذات الأسقف المقوّسة، والأسقف ذات الألواح الصلبة، والتصاميم المفرغة بالليزر. ننفذها للفلل الفردية وللمواقف الكبيرة متعددة المواقف.",
        },
      },
      {
        q: {
          en: "How much does a car parking shade cost in Kuwait?",
          ar: "كم سعر مظلة السيارات في الكويت؟",
        },
        a: {
          en: "The price depends on the area covered, the number of cars, the structure and roof material, and the finish. Send photos or measurements on WhatsApp and we will prepare a quote for your driveway or car park.",
          ar: "يعتمد السعر على المساحة المغطاة وعدد السيارات ونوع الهيكل وخامة السقف والتشطيب. أرسل صوراً أو مقاسات عبر واتساب وسنجهز عرض سعر لمدخل منزلك أو موقف منشأتك.",
        },
      },
      {
        q: {
          en: "Do you build parking shades for villas and commercial sites?",
          ar: "هل تنفذون مظلات مواقف للفلل والمواقع التجارية؟",
        },
        a: {
          en: "Yes. We design residential shades for villa driveways and compounds, and multi-bay structures for offices, retail and commercial sites.",
          ar: "نعم. نصمم مظلات سكنية لمداخل الفلل والمجمعات، وهياكل متعددة المواقف للمكاتب والمحلات والمواقع التجارية.",
        },
      },
    ],
  },
  awnings: {
    title: {
      en: "Retractable & Outdoor Awnings in Kuwait",
      ar: "مظلات جانبية وقابلة للسحب في الكويت",
    },
    description: {
      en: "Outdoor and retractable awnings for villas, patios, windows and restaurant terraces in Kuwait, made to fit your space. Contact us for advice and a quote.",
      ar: "مظلات جانبية وقابلة للسحب للفلل والفناءات والنوافذ وتراسات المطاعم في الكويت، مصممة لتناسب مساحتك. تواصل معنا للاستشارة وعرض السعر.",
    },
    faqs: [
      {
        q: {
          en: "What is the difference between an awning and a pergola?",
          ar: "ما الفرق بين المظلة الجانبية والبرجولة؟",
        },
        a: {
          en: "An awning is usually attached to a wall and extends to give shade over a patio, window or entrance, and many can retract. A pergola is a freestanding or semi-freestanding structure that defines a whole outdoor area.",
          ar: "تُثبَّت المظلة الجانبية عادةً على الجدار وتمتد لتظلل الفناء أو النافذة أو المدخل، ويمكن لكثير منها الانسحاب. أما البرجولة فهيكل قائم بذاته أو شبه مستقل يحدد منطقة خارجية كاملة.",
        },
      },
      {
        q: {
          en: "Do you offer retractable awnings in Kuwait?",
          ar: "هل توفرون مظلات قابلة للسحب في الكويت؟",
        },
        a: {
          en: "Yes. Retractable awnings let you open them for shade and close them when you want open sky. Contact us with photos of the space and we will advise on options.",
          ar: "نعم. تتيح المظلات القابلة للسحب فتحها للظل وإغلاقها عند الرغبة في السماء المفتوحة. تواصل معنا مع صور المكان وسنوضح الخيارات المتاحة.",
        },
      },
    ],
  },
  "steel-structures": {
    title: {
      en: "Custom Steel Structures & Metalwork in Kuwait",
      ar: "هياكل حديدية وأعمال حدادة في الكويت",
    },
    description: {
      en: "Custom outdoor steel structures and architectural metalwork in Kuwait: frames, canopies, gateways, railings and more, fabricated and installed to your design.",
      ar: "هياكل حديدية خارجية وأعمال حدادة معمارية في الكويت: هياكل ومظلات وبوابات ودرابزين وغيرها، تُصنَّع وتُركَّب وفق تصميمك.",
    },
    faqs: [
      {
        q: {
          en: "What steel and metalwork do you do in Kuwait?",
          ar: "ما أعمال الحديد والحدادة التي تنفذونها في الكويت؟",
        },
        a: {
          en: "We fabricate custom outdoor steel structures and architectural steel elements such as frames, canopies, gateways and railings, designed around your property.",
          ar: "نصنّع هياكل حديدية خارجية مخصصة وعناصر حديدية معمارية مثل الهياكل والمظلات والبوابات والدرابزين، مصممة وفق عقارك.",
        },
      },
      {
        q: {
          en: "Can you build a steel structure from my own design or idea?",
          ar: "هل يمكنكم تنفيذ هيكل حديدي حسب تصميمي أو فكرتي؟",
        },
        a: {
          en: "Yes. Send us your sketch, reference photos or a description on WhatsApp and we will advise on how it can be built.",
          ar: "نعم. أرسل لنا رسمك أو صور مرجعية أو وصفاً عبر واتساب وسنوضح كيف يمكن تنفيذه.",
        },
      },
    ],
  },
  "stage-doors": {
    title: {
      en: "Custom Stage & Architectural Doors in Kuwait",
      ar: "أبواب مسارح وأبواب معمارية مخصصة في الكويت",
    },
    description: {
      en: "Custom stage doors and architectural entrance door solutions in Kuwait for venues, villas and commercial entrances. Contact us with your requirements.",
      ar: "أبواب مسارح وحلول أبواب معمارية مخصصة في الكويت للقاعات والفلل والمداخل التجارية. تواصل معنا مع متطلباتك.",
    },
    faqs: [
      {
        q: {
          en: "Do you make custom doors in Kuwait?",
          ar: "هل تصنعون أبواباً مخصصة في الكويت؟",
        },
        a: {
          en: "Yes. We design and build custom stage doors and architectural door solutions to suit the venue, the look you want and the way the entrance is used.",
          ar: "نعم. نصمم وننفذ أبواب مسارح وحلول أبواب معمارية مخصصة تناسب المكان والمظهر المطلوب وطريقة استخدام المدخل.",
        },
      },
    ],
  },
};

/** Homepage FAQ: the broad, high-intent questions about the company and the process. */
export const homeFaqs: Faq[] = [
  {
    q: {
      en: "What does MUZALLAT SIKDAR do in Kuwait?",
      ar: "ماذا تقدم مظلات سيكدار في الكويت؟",
    },
    a: {
      en: "We design, fabricate and install pergolas, car parking shades, awnings, custom steel structures and stage doors for homes and businesses in Kuwait.",
      ar: "نصمم ونصنّع ونركّب البرجولات ومظلات مواقف السيارات والمظلات الجانبية والهياكل الحديدية المخصصة وأبواب المسارح للمنازل والمنشآت في الكويت.",
    },
  },
  {
    q: {
      en: "How do I get a quote for a parking shade or pergola?",
      ar: "كيف أحصل على عرض سعر لمظلة سيارات أو برجولة؟",
    },
    a: {
      en: "Call or message us on WhatsApp with photos and rough measurements of the space and a short description of what you want. We will advise on options and prepare a quote.",
      ar: "اتصل بنا أو راسلنا عبر واتساب مع صور ومقاسات تقريبية للمكان ووصف مختصر لما تريده، وسنوضح لك الخيارات ونجهز عرض سعر.",
    },
  },
  {
    q: {
      en: "Do you work on both homes and commercial projects?",
      ar: "هل تنفذون مشاريع سكنية وتجارية؟",
    },
    a: {
      en: "Yes. We build for villas and residential compounds as well as offices, retail and other commercial sites.",
      ar: "نعم. ننفذ للفلل والمجمعات السكنية وكذلك للمكاتب والمحلات والمواقع التجارية الأخرى.",
    },
  },
  {
    q: {
      en: "Can you design something custom for my space?",
      ar: "هل يمكنكم تصميم شيء مخصص لمساحتي؟",
    },
    a: {
      en: "Yes. Every structure is designed around the site, how you use it and your taste, rather than taken from a catalogue.",
      ar: "نعم. يُصمَّم كل هيكل وفق الموقع وطريقة استخدامك له وذوقك، وليس من كتالوج جاهز.",
    },
  },
  {
    q: {
      en: "How can I contact you?",
      ar: "كيف يمكنني التواصل معكم؟",
    },
    a: {
      en: "Call or WhatsApp +965 9903 9678, or use the contact form on this site.",
      ar: "اتصل أو راسلنا عبر واتساب على +965 9903 9678، أو استخدم نموذج التواصل في الموقع.",
    },
  },
];
