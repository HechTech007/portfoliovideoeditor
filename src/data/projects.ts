export type Project = {
  slug: string;
  title: string;
  category: string; // e.g. "Short-form", "Ads"
  year: string;
  thumbnail: string; // /images/xxx.jpg
  videoUrl: string;  // Vimeo/YouTube link
  role: string;
  tools: string[];
  description: string;
};

export const projects: Project[] = [
  {
    slug: "brand-ad-espresso",
    title: "Espresso Brand Ad",
    category: "Ads",
    year: "2025",
    thumbnail: "/images/espresso.jpg",
    videoUrl: "https://vimeo.com/123456789",
    role: "Editing, Color, Sound",
    tools: ["Premiere Pro", "After Effects"],
    description: "30s product ad focused on fast pacing and punchy sound design.",
  },
];
