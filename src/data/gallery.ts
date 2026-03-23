export interface GalleryImage {
  src: string;
  alt: string;
  category: "chef" | "pastry" | "savory" | "event";
  featured?: boolean;
}

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/chef.jpg",
    alt: "Chef Michelle Fielding at work in the kitchen",
    category: "chef",
    featured: true,
  },
  {
    src: "/images/pastry.jpg",
    alt: "Handcrafted berry charlotte with fresh raspberries and blackberries",
    category: "pastry",
    featured: true,
  },
  {
    src: "/images/savory-1.jpg",
    alt: "Stuffed tomatoes with burrata and chive cream on radicchio",
    category: "savory",
    featured: true,
  },
  {
    src: "/images/savory-2.jpg",
    alt: "White and green asparagus with herb salad and vinaigrette",
    category: "savory",
    featured: true,
  },
];
