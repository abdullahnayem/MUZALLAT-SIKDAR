import type { L } from "@/lib/localize";

/** Genuine company videos (portrait or landscape, compressed). Muted, lazy, with poster fallback. */
export type VideoItem = {
  id: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  title: L;
  caption: L;
};

export const videos: VideoItem[] = [
  {
    id: "dome-stained-polycarbonate",
    src: "/videos/dome-stained-polycarbonate.mp4",
    poster: "/videos/dome-stained-polycarbonate-poster.webp",
    width: 478,
    height: 850,
    title: {
      en: "Coloured-panel dome gazebo",
      ar: "مظلة قبة بألواح ملونة",
    },
    caption: {
      en: "A look up inside a dome-roofed gazebo with coloured translucent panels and a hanging lantern.",
      ar: "نظرة من الداخل إلى مظلة بسقف على شكل قبة بألواح شفافة ملونة وفانوس معلّق.",
    },
  },
  {
    id: "entrance-wood-ceiling",
    src: "/videos/entrance-wood-ceiling.mp4",
    poster: "/videos/entrance-wood-ceiling-poster.webp",
    width: 476,
    height: 848,
    title: {
      en: "Covered entrance with wood-effect ceiling",
      ar: "مدخل مغطى بسقف بمظهر الخشب",
    },
    caption: {
      en: "An evening walk-through of a covered entrance with a slatted wood-effect ceiling and recessed lighting.",
      ar: "جولة مسائية في مدخل مغطى بسقف شرائحي بمظهر الخشب وإضاءة مدمجة.",
    },
  },
  {
    id: "carport-laser-cut-led-night",
    src: "/videos/carport-laser-cut-led-night.mp4",
    poster: "/videos/carport-laser-cut-led-night-poster.webp",
    width: 848,
    height: 478,
    title: {
      en: "Carport with laser-cut panels at night",
      ar: "مظلة سيارات بألواح مفرغة بالليزر في الليل",
    },
    caption: {
      en: "A night walk-through of a carport with LED-lit roof edges, laser-cut decorative panels on the columns and recessed ceiling lights.",
      ar: "جولة ليلية في مظلة سيارات بحواف سقف مضاءة بـ LED وألواح زخرفية مفرغة بالليزر على الأعمدة وإضاءة سقفية مدمجة.",
    },
  },
  {
    id: "glass-roof-steel-frame",
    src: "/videos/glass-roof-steel-frame.mp4",
    poster: "/videos/glass-roof-steel-frame-poster.webp",
    width: 540,
    height: 960,
    title: {
      en: "Glass roof on a black steel frame",
      ar: "سقف زجاجي على هيكل حديدي أسود",
    },
    caption: {
      en: "A look up inside a glass-roofed enclosure on a black steel frame, with recessed downlights.",
      ar: "نظرة من الداخل إلى حيّز بسقف زجاجي على هيكل حديدي أسود مع إضاءة سقفية مدمجة.",
    },
  },
];
