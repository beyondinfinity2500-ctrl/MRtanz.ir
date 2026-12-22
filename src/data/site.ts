export const siteConfig = {
  name: "مستر طنز",
  nameEn: "MrTanz",
  url: "https://www.mrtanz.ir",
  description: "کلیپ خنده‌دار، استندآپ کمدی، دوبلهٔ طنز و جوک کوتاه فارسی در مستر طنز",
  shortDescription: "کلیپ طنز، استندآپ کمدی و جوک فارسی",
  ogImage: "/mrtanz-logo.svg",
  locale: "fa-IR",
  language: "fa",
  dir: "rtl" as const,
};

export const youtubeConfig = {
  channelUrl: "https://youtube.com/playlist?list=PLLvRCj3YSoGMQ_4CO1dpQ12djpU1vudQt",
  comedyPlaylistUrl: "https://www.youtube.com/playlist?list=PLLvRCj3YSoGMQ_4CO1dpQ12djpU1vudQt",
  channelId: "UCiraniandiaspora",
  subscribeUrl: "https://youtube.com/@iraniandiaspora?sub_confirmation=1",
};

export const socialLinks = [
  { name: "یوتیوب", url: "https://youtube.com/@iraniandiaspora", icon: "youtube" as const },
  { name: "اینستاگرام", url: "https://www.instagram.com/y22.ir", icon: "instagram" as const },
];

export const navigationItems = [
  { label: "خانه", href: "/" },
  { label: "ویدیوها", href: "/videos/" },
  { label: "پلی‌لیست‌ها", href: "/playlists/" },
  { label: "جوک‌ها", href: "/jokes/" },
  { label: "مقاله‌ها", href: "/articles/" },
  { label: "تماس با ما", href: "/contact/" },
];

export const contactInfo = {
  whatsapp: "09120233665",
  email: null,
  instagram: "https://www.instagram.com/y22.ir",
};
