// ============================================================
//  BLOSSOM BUD PLAY SCHOOL — CENTRALIZED BRANCH DATA
//  ONE SOURCE OF TRUTH FOR ALL BRANCH INFORMATION
// ============================================================

export const BRANCHES = {
  mudichur: {
    id: "mudichur",
    label: "Mudichur",
    name: "Blossom Bud Play School",
    tagline: "Where Little Minds Bloom",
    shortDescription:
      "Creating happy beginnings for young learners in Mudichur, Chennai.",
    longDescription:
      "Blossom Bud Play School is a kindergarten and play school in Lakshmi Nagar, Mudichur, Chennai, creating a warm and welcoming environment for young children and families. We believe every child's first steps into education should be filled with joy, curiosity, and discovery.",

    address: {
      line1: "Co-Operative Colony, 1/276, Lakshmi Nagar",
      line2: "Mudichur, Chennai",
      state: "Tamil Nadu",
      pin: "600048",
      country: "India",
      full: "Co-Operative Colony, 1/276, Lakshmi Nagar, Mudichur, Chennai, Tamil Nadu – 600048",
      short: "Mudichur, Chennai",
    },

    phone: "+91 93443 22396",
    phoneRaw: "+919344322396",
    phoneLink: "tel:+919344322396",
    whatsappLink: "https://wa.me/919344722396",

    email: null,

    hours: {
      weekdays: "Monday – Saturday",
      time: "8:30 AM – 6:00 PM",
      sunday: "Closed",
    },

    geo: {
      lat: 12.9047639,
      lng: 80.0678111,
    },

    mapsUrl: "https://maps.app.goo.gl/hXsnua8VvxEZCk336",
    mapsDirectionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=12.9047639,80.0678111",

    mapsEmbedUrl:
      "https://maps.google.com/maps?q=12.9047639,80.0678111&z=16&output=embed",

    principal: null,
  },
  tambaram: {
    id: "tambaram",
    label: "Tambaram",
    name: "Blossom Bud Play School",
    tagline: "Where Little Minds Bloom",
    shortDescription:
      "Creating happy beginnings for young learners in Tambaram, Chennai.",
    longDescription:
      "Blossom Bud Play School is a kindergarten and play school in West Tambaram, Chennai, creating a warm and welcoming environment for young children and families. We believe every child's first steps into education should be filled with joy, curiosity, and discovery.",

    address: {
      line1: "3rd Street, CTO Colony",
      line2: "West Tambaram, Tambaram, Chennai",
      state: "Tamil Nadu",
      pin: "600045",
      country: "India",
      full: "3rd Street, CTO Colony, West Tambaram, Tambaram, Chennai, Tamil Nadu – 600045, India",
      short: "Tambaram, Chennai",
    },

    phone: "+91 93447 22396",
    phoneRaw: "+919344722396",
    phoneLink: "tel:+919344722396",
    whatsappLink: "https://wa.me/919344722396",

    email: null,

    hours: {
      weekdays: "Monday – Saturday",
      time: "8:30 AM – 6:00 PM",
      sunday: "Closed",
    },

    geo: null,

    mapsUrl: "https://maps.app.goo.gl/ACuk8DhbJsHtw9vU7",
    mapsDirectionsUrl: "https://maps.app.goo.gl/ACuk8DhbJsHtw9vU7",

    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Blossom+Bud+Play+School,+Tambaram,+Chennai&z=15&output=embed",

    principal: null,
  }
};

// ============================================================
//  BACKWARD-COMPATIBLE ALIAS — points to Mudichur branch
//  Existing components that import SCHOOL continue to work.
//  Prefer using useBranch() hook for branch-aware components.
// ============================================================
export const SCHOOL = BRANCHES.mudichur;

// ============================================================
//  NAV LINKS — shared across both branches
// ============================================================
export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Programs", path: "/programs" },
  { label: "Gallery", path: "/gallery" },
  { label: "Admissions", path: "/admissions" },
  { label: "Contact", path: "/contact" },
];

// ============================================================
//  GALLERY IMAGES — shared / general school photos
// ============================================================
export const GALLERY_IMAGES = [
  {
    src: "/images/Tambaram branch/IMG_20260819_181342.jpg",
    alt: "Children participating in activities at Blossom Bud Play School",
    caption: "Joyful Learning",
  },
  {
    src: "/images/Mudichur branch/Screenshot_20260819_182101.jpg",
    alt: "Children engaging in educational activities at Blossom Bud Play School",
    caption: "Early Education",
  },
  {
    src: "/images/Tambaram branch/IMG_20260819_181557.jpg",
    alt: "Children engaged in a creative learning activity",
    caption: "Engaging Activities",
  },
  {
    src: "/images/Mudichur branch/Screenshot_20260819_182227.jpg",
    alt: "Child participating in a learning activity",
    caption: "Curious Minds",
  },
  {
    src: "/images/Tambaram branch/IMG_20260819_181645.jpg",
    alt: "Child enjoying a play-based activity",
    caption: "Play Environment",
  },
  {
    src: "/images/Mudichur branch/Screenshot_20260819_182051.jpg",
    alt: "Child participating in a creative activity at Blossom Bud Play School",
    caption: "Creative Learning",
  },
  {
    src: "/images/Tambaram branch/IMG_20260819_181333.jpg",
    alt: "Playful moments at Blossom Bud Play School",
    caption: "Happy Moments",
  },
  {
    src: "/images/Mudichur branch/Screenshot_20260819_182143.jpg",
    alt: "Children playing and learning at Blossom Bud Play School",
    caption: "Together at Blossom Bud",
  },
];

// ============================================================
//  BRANCH GALLERY IMAGES — Mudichur Branch
// ============================================================
export const MUDICHUR_GALLERY = [
  { src: "/images/Mudichur branch/Screenshot_20260819_182026.jpg", alt: "Blossom Bud Play School Mudichur branch — classroom environment", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182051.jpg", alt: "Children engaged in a creative activity at Blossom Bud Play School Mudichur", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182101.jpg", alt: "Young learners at Blossom Bud Play School Mudichur, Lakshmi Nagar, Chennai", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182109.jpg", alt: "Play-based learning activity at Blossom Bud Play School Mudichur", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182121.jpg", alt: "Children learning together at Blossom Bud Play School Mudichur branch", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182130.jpg", alt: "Joyful learning moment at Blossom Bud Play School Mudichur, Chennai", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182143.jpg", alt: "Child participating in early education activity at Blossom Bud Mudichur", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182154.jpg", alt: "Preschool activity session at Blossom Bud Play School Mudichur branch", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182203.jpg", alt: "Nursery class at Blossom Bud Play School Mudichur, Tamil Nadu", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182214.jpg", alt: "Children playing and discovering at Blossom Bud Play School Mudichur", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182227.jpg", alt: "Kindergarten children at Blossom Bud Play School Mudichur, Chennai", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182238.jpg", alt: "Child enjoying a learning activity at Blossom Bud Play School Mudichur", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182245.jpg", alt: "Happy children at Blossom Bud Play School Mudichur branch, Chennai", caption: "Mudichur Branch" },
  { src: "/images/Mudichur branch/Screenshot_20260819_182256.jpg", alt: "Early learning classroom at Blossom Bud Play School Mudichur, Tamil Nadu", caption: "Mudichur Branch" },
];

// ============================================================
//  BRANCH GALLERY IMAGES — Tambaram Branch
// ============================================================
export const TAMBARAM_GALLERY = [
  { src: "/images/Tambaram branch/IMG_20260819_181333.jpg", alt: "Blossom Bud Play School Tambaram branch — school environment", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181342.jpg", alt: "Children participating in activities at Blossom Bud Play School Tambaram", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181351.jpg", alt: "Young learners at Blossom Bud Play School West Tambaram, Chennai", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181429.jpg", alt: "Play-based learning at Blossom Bud Play School Tambaram, CTO Colony", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181444.jpg", alt: "Child enjoying a play activity at Blossom Bud Play School Tambaram", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181504.jpg", alt: "Preschool children at Blossom Bud Play School Tambaram branch, Chennai", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181515.jpg", alt: "Joyful activity session at Blossom Bud Play School Tambaram", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181534.jpg", alt: "Children learning and exploring at Blossom Bud Play School Tambaram", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181557.jpg", alt: "Creative learning moment at Blossom Bud Play School Tambaram, Tamil Nadu", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181619.jpg", alt: "Kindergarten class at Blossom Bud Play School West Tambaram, Chennai", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181631.jpg", alt: "Happy children at Blossom Bud Play School Tambaram branch", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181645.jpg", alt: "Children engaged in a creative learning activity at Blossom Bud Tambaram", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181658.jpg", alt: "Nursery school activity at Blossom Bud Play School Tambaram, Chennai", caption: "Tambaram Branch" },
  { src: "/images/Tambaram branch/IMG_20260819_181727.jpg", alt: "Early education environment at Blossom Bud Play School Tambaram branch", caption: "Tambaram Branch" },
];
