export interface Category {
  id: number;
  titleAr: string;
  titleEn: string;
  status: "active" | "coming-soon";
  image: string;
  actionTextAr: string;
  actionTextEn: string;
  link?: string;
  subtitleAr?: string;
  subtitleEn?: string;
  tooltipAr?: string;
  tooltipEn?: string;
}

export const categories: Category[] = [
  {
    id: 1,
    titleAr: "أجهزة الكمبيوتر والإكسسوارات",
    titleEn: "Computers & Accessories",
    status: "active",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/1-2a3ef5?format=webp&width=800",
    actionTextAr: "زيارة الموقع",
    actionTextEn: "Visit Website",
    link: "https://pc.neomart.space/",
  },
  {
    id: 2,
    titleAr: "ملابس",
    titleEn: "Clothing",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/2-cc97fe?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 3,
    titleAr: "أحذية",
    titleEn: "Shoes",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/3-aef686?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 4,
    titleAr: "الأجهزة المنزلية وديكورات المطبخ",
    titleEn: "Home Appliances & Kitchen Decor",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/.4-374c6c?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 5,
    titleAr: "ملابس مطبوعة حسب الطلب",
    titleEn: "Custom Printed Clothing",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/5-7cab33?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 6,
    titleAr: "أجهزة الجوال",
    titleEn: "Mobile Devices",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/6-58675e?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 7,
    titleAr: "كتب",
    titleEn: "Books",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/7-d26e9e?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 8,
    titleAr: "عطور",
    titleEn: "Perfumes",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/8-1a21f1?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 9,
    titleAr: "كوزمتك",
    titleEn: "Cosmetics",
    status: "coming-soon",
    image:
      "https://cdn.builder.io/api/v1/assets/97b985acb5b541debf2808ced4384221/11-dbc3e6?format=webp&width=800",
    actionTextAr: "قريباً",
    actionTextEn: "Coming Soon",
  },
  {
    id: 10,
    titleAr: "الأكاديمية",
    titleEn: "Academy",
    status: "active",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F09a18c35d64f4ad7a372406d30ffba6d%2Fc57378d54fac4b0ea4d1d03f617fbe1a?format=webp&width=800",
    actionTextAr: "زيارة الموقع",
    actionTextEn: "Visit Website",
    link: "https://ac.neomart.space",
    subtitleAr: "دعم أكاديمي وخدمات بحثية",
    subtitleEn: "Academic support and research services",
    tooltipAr: "خدمات NEOMART الأكاديمية — إعداد البحوث والمشاريع الجامعية",
    tooltipEn: "NEOMART Academic Services — Research and university projects",
  },
];
