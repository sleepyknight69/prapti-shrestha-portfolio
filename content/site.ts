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
    featured: true
  }
];

// The source PDF includes one genuine portrait. Add photographs only with accurate categories.
export const gallery: GalleryImage[] = [
  { id: "portfolio-portrait", src: site.portrait, alt: "Prapti Shrestha in a yellow dress at an indoor venue", category: "Portraits", caption: "Artist portrait", width: 1152, height: 1536 }
];

export const projectCategories: Array<"All Projects" | ProjectCategory> = ["All Projects", "Films", "Music Videos", "Dance Covers", "Advertisements", "Modeling", "Brand Promotions"];
export const galleryCategories: Array<"All Photos" | GalleryImage["category"]> = ["All Photos", "Portraits", "Fashion & Modeling", "Photoshoots", "Film & Acting", "Dance Performances", "Events & Achievements", "Behind the Scenes"];
