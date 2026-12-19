export type ProjectCategory = "Films" | "Music Videos" | "Dance Covers" | "Advertisements" | "Modeling" | "Brand Promotions";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  year?: string;
  role: string;
  status?: string;
  image?: string;
  imageAlt?: string;
  description: string;
  videoUrl?: string;
  featured?: boolean;
};

export type GalleryImage = {
  id: string;
  src: string;
  alt: string;
  category: "Portraits" | "Fashion & Modeling" | "Photoshoots" | "Film & Acting" | "Dance Performances" | "Events & Achievements" | "Behind the Scenes";
  caption?: string;
  width: number;
  height: number;
};

export const site = {
  name: "Prapti Shrestha",
  slogan: "Dream. Perform. Inspire.",
  location: "Kathmandu, Nepal",
  detailedLocation: "Banasthali, Kathmandu, Nepal",
  email: "prapti0shrestha@gmail.com",
  phone: "+977 9810352104",
  phoneHref: "+9779810352104",
  whatsapp: "https://wa.me/9779810352104",
  pdf: "/Prapti_Shrestha_Artist_Portfolio.pdf",
  portrait: "/images/prapti-portrait.webp",
  // Add verified profile URLs here. Icons appear only when a URL is present.
  socials: { instagram: "", facebook: "", tiktok: "", youtube: "" },
  navigation: [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Film & Projects", href: "#film-projects" },
    { label: "Dance & Experience", href: "#dance" },
    { label: "Achievements", href: "#achievements" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" }
  ],
  highlights: [
    { value: "20+", label: "Official music videos" },
    { value: "30+", label: "Dance cover videos" },
    { value: "2019", label: "Training since" },
    { value: "2024", label: "SEE Princess winner" },
    { value: "Black Belt", label: "Taekwondo" }
  ],
  facts: [
    { label: "Based in", value: "Kathmandu, Nepal" },
    { label: "Education", value: "Bachelor's Degree, First Year · KMC College" },
    { label: "Professional training", value: "The Cartoonz Crew Dance Studio" },
    { label: "Dance group", value: "The Cartoonz Crew Junior" },
    { label: "Special qualification", value: "Taekwondo Black Belt" },
    { label: "Driving licence", value: "Two-wheeler" }
  ],
  danceStyles: ["Bollywood", "Hip-Hop", "Modern", "Nepali", "B-boying", "Girly Style"],
  achievements: [
    { title: "SEE Princess 2024", detail: "Winner, Season 12", number: "01" },
    { title: "Corona School Dance Competition", detail: "Four-time winner", number: "02" },
    { title: "Let Me Dance School Champ", detail: "Top 50", number: "03" },
    { title: "Taekwondo", detail: "Black Belt holder", number: "04" },
    { title: "Taekwondo Championships", detail: "Multiple winner and runner-up recognitions", number: "05" }
  ],
  opportunities: ["Feature Films", "Short Films", "Web Series", "Music Videos", "TV Commercials", "Digital Advertisements", "Fashion Modeling", "Brand Promotions", "Promotional Photoshoots", "Dance Performances"]
};

// Only publish projects with confirmed details. Add a year, image, and videoUrl when verified.
export const projects: Project[] = [
  {
    id: "kangal-karodpati",
    title: "Kangal Karodpati",
    category: "Films",
    role: "Film debut · Actress",
    status: "Shooting completed",
    description: "Kangal Karodpati marks an important milestone in Prapti's artistic journey as her debut feature film, opening a new chapter in her screen acting career.",
    image: "/images/gallery/kangal-karodpati.webp",
    imageAlt: "Prapti holding the Kangal Karodpati clapperboard",
    featured: true
  }
];

export const gallery: GalleryImage[] = [
  { id: "black-gown", src: "/images/gallery/black-gown.webp", category: "Fashion & Modeling", alt: "Black gown in a sunlit room", width: 1283, height: 1800 },
  { id: "red-runway", src: "/images/gallery/red-runway.webp", category: "Fashion & Modeling", alt: "Red gown in motion on the runway", width: 1080, height: 1620 },
  { id: "camera", src: "/images/gallery/camera.webp", category: "Behind the Scenes", alt: "Prapti holding a slate beside a film camera", width: 1350, height: 1800 },
  { id: "pink-garden", src: "/images/gallery/pink-garden.webp", category: "Portraits", alt: "Pink dress beneath flowering branches", width: 1600, height: 1288 },
  { id: "winner", src: "/images/gallery/winner.webp", category: "Events & Achievements", alt: "Prapti on stage with a winner?s sash and trophy", width: 1201, height: 1800 },
  { id: "traditional-dress", src: "/images/gallery/traditional-dress.webp", category: "Fashion & Modeling", alt: "Red blouse and blue skirt by the windows", width: 1500, height: 1800 },
  { id: "kangal-karodpati", src: "/images/gallery/kangal-karodpati.webp", category: "Behind the Scenes", alt: "Prapti holding the Kangal Karodpati clapperboard", width: 1012, height: 1800 },
  { id: "white-green", src: "/images/gallery/white-green.webp", category: "Portraits", alt: "White and green dress under a leafy tree", width: 1440, height: 1440 },
  { id: "mountain-view", src: "/images/gallery/mountain-view.webp", category: "Fashion & Modeling", alt: "Black jumpsuit against a mountain landscape", width: 1312, height: 1800 },
  { id: "coronation", src: "/images/gallery/coronation.webp", category: "Events & Achievements", alt: "Prapti receiving her crown on stage", width: 1080, height: 1620 },
  { id: "roses", src: "/images/gallery/roses.webp", category: "Portraits", alt: "Prapti in red beside garden roses", width: 1800, height: 1800 },
  { id: "styling", src: "/images/gallery/styling.webp", category: "Behind the Scenes", alt: "Final hair adjustments before a shoot", width: 768, height: 1024 },
  { id: "runway", src: "/images/gallery/runway.webp", category: "Fashion & Modeling", alt: "Black evening dress on the runway", width: 1080, height: 1620 },
  { id: "courtyard", src: "/images/gallery/courtyard.webp", category: "Portraits", alt: "Pink gown by a courtyard fountain", width: 1800, height: 1800 },
  { id: "panel", src: "/images/gallery/panel.webp", category: "Events & Achievements", alt: "Prapti seated at an event table", width: 1080, height: 1620 },
  { id: "crew", src: "/images/gallery/crew.webp", category: "Behind the Scenes", alt: "Prapti in red with a crew member and clapperboard", width: 1350, height: 1800 },
  { id: "blossoms", src: "/images/gallery/blossoms.webp", category: "Portraits", alt: "Prapti looking back beneath pink blossoms", width: 1350, height: 1800 },
  { id: "mirror", src: "/images/gallery/mirror.webp", category: "Portraits", alt: "Prapti applying lip color at a mirror", width: 1200, height: 1600 },
  { id: "trophy", src: "/images/gallery/trophy.webp", category: "Events & Achievements", alt: "Prapti raising a trophy on stage", width: 1000, height: 1445 },
  { id: "hillside", src: "/images/gallery/hillside.webp", category: "Behind the Scenes", alt: "Outdoor shoot with the crew on a hillside", width: 720, height: 1280 },
  { id: "pink-suit", src: "/images/gallery/pink-suit.webp", category: "Fashion & Modeling", alt: "Pale pink suit on a shaded terrace", width: 1634, height: 1800 },
  { id: "awards", src: "/images/gallery/awards.webp", category: "Events & Achievements", alt: "Award presentation on stage", width: 1800, height: 1200 },
  { id: "poolside", src: "/images/gallery/poolside.webp", category: "Portraits", alt: "Traditional attire by a rooftop pool", width: 707, height: 882 },
  { id: "slate", src: "/images/gallery/slate.webp", category: "Behind the Scenes", alt: "Crew member holding the slate beside Prapti", width: 1350, height: 1800 },
  { id: "lights", src: "/images/gallery/lights.webp", category: "Portraits", alt: "Evening portrait framed by string lights", width: 1012, height: 1800 },
  { id: "judges", src: "/images/gallery/judges.webp", category: "Events & Achievements", alt: "Panelists at a long table", width: 1080, height: 720 },
  { id: "duo", src: "/images/gallery/duo.webp", category: "Portraits", alt: "Two performers posing together outdoors", width: 1200, height: 1600 },
  { id: "gathering", src: "/images/gallery/gathering.webp", category: "Events & Achievements", alt: "Group seated around a coffee table", width: 1800, height: 1200 },
  { id: "group", src: "/images/gallery/group.webp", category: "Portraits", alt: "Outdoor group portrait against the sky", width: 576, height: 1280 },
  { id: "conversation", src: "/images/gallery/conversation.webp", category: "Events & Achievements", alt: "Group conversation with a microphone", width: 1800, height: 1200 },
  { id: "press", src: "/images/gallery/press.webp", category: "Events & Achievements", alt: "Newspaper clipping of the crowning ceremony", width: 984, height: 1800 },
  { id: "portfolio-portrait", src: site.portrait, alt: "Prapti Shrestha in a yellow dress at an indoor venue", category: "Portraits", caption: "Artist portrait", width: 1152, height: 1536 }
];

export const projectCategories: Array<"All Projects" | ProjectCategory> = ["All Projects", "Films", "Music Videos", "Dance Covers", "Advertisements", "Modeling", "Brand Promotions"];
export const galleryCategories: Array<"All Photos" | GalleryImage["category"]> = ["All Photos", "Portraits", "Fashion & Modeling", "Events & Achievements", "Behind the Scenes"];
