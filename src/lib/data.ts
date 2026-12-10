import bioCombi from "@/assets/bio-combi.png.asset.json";
import sanjeevani from "@/assets/sanjeevani-plus.png.asset.json";
import sanjeevaniPack from "@/assets/sanjeevani-plus-pack.png.asset.json";
import prom from "@/assets/prom.png.asset.json";
import ecoCharge from "@/assets/eco-charge.png.asset.json";
import tsCatch from "@/assets/ts-catch.png.asset.json";
import hero from "@/assets/hero.jpg.asset.json";
import promo from "@/assets/promo.jpg.asset.json";
import soil from "@/assets/soil.jpg.asset.json";
import farmers from "@/assets/farmers.jpg.asset.json";
import crops from "@/assets/crops.jpg.asset.json";
import compost from "@/assets/compost.jpg.asset.json";
import harvest from "@/assets/harvest.jpg.asset.json";
import irrigation from "@/assets/irrigation.jpg.asset.json";
import orchard from "@/assets/orchard.jpg.asset.json";

export const photos = {
  hero: hero.url,
  promo: promo.url,
  soil: soil.url,
  farmers: farmers.url,
  crops: crops.url,
  compost: compost.url,
  harvest: harvest.url,
  irrigation: irrigation.url,
  orchard: orchard.url,
};

export type Product = {
  id: string;
  name: string;
  price: number;
  categoryId: string;
  short: string;
  description: string;
  image: string;
  images: string[];
  featured: boolean;
  available: boolean;
};
export type Category = { id: string; name: string; description: string; image: string };
export type OrderStatus = "Pending" | "Confirmed" | "Shipped" | "Delivered" | "Cancelled";
export const ORDER_STATUSES: OrderStatus[] = ["Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"];
export type Order = {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string; email: string; address: string; city: string; state: string; pin: string };
  items: { productId: string; name: string; price: number; qty: number; image: string }[];
  total: number;
  status: OrderStatus;
};
export type EnquiryStatus = "New" | "Read" | "Replied";
export const ENQUIRY_STATUSES: EnquiryStatus[] = ["New", "Read", "Replied"];
export type Enquiry = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  subject: string;
  message: string;
  status: EnquiryStatus;
};
export type GalleryItem = { id: string; title: string; category: string; image: string };
export const HOME_SECTIONS = [
  ["highlights", "Brand highlights"],
  ["featured", "Featured products"],
  ["why", "Why choose us"],
  ["solutions", "Agricultural solutions"],
  ["promo", "Promotional banner"],
  ["gallery", "Gallery preview"],
  ["cta", "Contact call-to-action"],
] as const;
export type HomeSectionKey = (typeof HOME_SECTIONS)[number][0];
export type HomeContent = {
  announcement1: string;
  announcement2: string;
  heroHeading: string;
  heroDescription: string;
  heroImage: string;
  promoHeading: string;
  promoImage: string;
  ctaHeading: string;
  ctaText: string;
  sections: Record<HomeSectionKey, boolean>;
};
export type AboutContent = {
  intro: string;
  activities: string;
  manufacturing: string;
  portfolio: string;
  vision: string;
  mission: string;
  owner: string;
  image: string;
};
export type Settings = {
  businessName: string;
  contactPerson: string;
  phone: string;
  email: string;
  address: string;
  instagram: string;
  facebook: string;
  youtube: string;
  footerText: string;
};
export type Db = {
  products: Product[];
  categories: Category[];
  orders: Order[];
  enquiries: Enquiry[];
  gallery: GalleryItem[];
  home: HomeContent;
  about: AboutContent;
  settings: Settings;
};

export const defaultDb: Db = {
  categories: [
    { id: "organic-manure", name: "Organic Manure", description: "Bio-rich organic manure for use as part of regular soil management.", image: compost.url },
    { id: "granular-fertilizers", name: "Granular Fertilizers", description: "Granular products that are simple to handle and apply in the field.", image: soil.url },
    { id: "crop-nutrition", name: "Crop Nutrition", description: "Liquid bio fertilizers intended to be part of a crop nutrition programme.", image: crops.url },
    { id: "agri-care", name: "Agricultural Care Products", description: "Everyday field-care products for farms, orchards and kitchen gardens.", image: orchard.url },
    { id: "plant-growth", name: "Plant Growth Support", description: "Bio-enriched products intended to support plants through the season.", image: irrigation.url },
  ],
  products: [
    {
      id: "bio-combi",
      name: "Bio Combi",
      price: 989,
      categoryId: "crop-nutrition",
      short: "Liquid Consortia NPK Bio Fertilizer.",
      description:
        "Bio Combi is a liquid consortia NPK bio fertilizer from TS Agri. It is supplied in a ready-to-use liquid pack for field crops, vegetables and fruit crops. Please refer to the product label for directions of use, or contact our team for guidance.",
      image: bioCombi.url,
      images: [bioCombi.url],
      featured: true,
      available: true,
    },
    {
      id: "ts-sanjeevani-plus",
      name: "TS Sanjeevani Plus",
      price: 1049,
      categoryId: "organic-manure",
      short: "Bio Rich Organic Manure, enriched with organic plant nutrition.",
      description:
        "TS Sanjeevani Plus is a bio rich organic manure enriched with organic plant nutrition, packed for agricultural use. Please refer to the product label for composition and directions of use, or contact our team for guidance.",
      image: sanjeevani.url,
      images: [sanjeevani.url, sanjeevaniPack.url],
      featured: true,
      available: true,
    },
    {
      id: "prom",
      name: "Phosphate Rich Granular Organic Manure (PROM)",
      price: 1250,
      categoryId: "granular-fertilizers",
      short: "Granular organic manure with rock phosphate.",
      description:
        "Phosphate Rich Organic Manure (PROM) is an organic fertilizer manufactured by composition of cow dung (animal manure) and bio fertilizer with high grade rock phosphate in fine size. Manufactured and marketed by TS Agri World Organic Pvt. Ltd. Please refer to the product label for composition and directions of use.",
      image: prom.url,
      images: [prom.url],
      featured: true,
      available: true,
    },
    {
      id: "ts-eco-charge",
      name: "TS Eco Charge",
      price: 1700,
      categoryId: "plant-growth",
      short: "Bio enriched liquid fertilizer.",
      description:
        "TS Eco Charge is a researched product made by a scientific method using well-fermented animal extract. It is supplied as a bio enriched liquid fertilizer in a can pack. Please refer to the product label for composition and directions of use.",
      image: ecoCharge.url,
      images: [ecoCharge.url],
      featured: true,
      available: true,
    },
    {
      id: "ts-catch",
      name: "TS Catch",
      price: 300,
      categoryId: "agri-care",
      short: "Sticky traps for the field.",
      description:
        "TS Catch is a pack of sticky traps. Sticky traps are a non-chemical tool that uses colour to attract flying insects onto an adhesive surface. Please refer to the pack for directions of use.",
      image: tsCatch.url,
      images: [tsCatch.url],
      featured: true,
      available: true,
    },
  ],
  orders: [],
  enquiries: [],
  gallery: [
    { id: "g1", title: "Morning in the fields", category: "Agricultural Fields", image: hero.url },
    { id: "g2", title: "TS Sanjeevani Plus", category: "Products", image: sanjeevani.url },
    { id: "g3", title: "Working the vegetable rows", category: "Farming Activities", image: farmers.url },
    { id: "g4", title: "Healthy soil, young plant", category: "Organic Farming", image: soil.url },
    { id: "g5", title: "PROM organic manure", category: "Products", image: prom.url },
    { id: "g6", title: "Leafy crop rows", category: "Crops & Plants", image: crops.url },
    { id: "g7", title: "Organic manure in the field", category: "Organic Farming", image: compost.url },
    { id: "g8", title: "Bio Combi", category: "Products", image: bioCombi.url },
    { id: "g9", title: "Fresh from the farm", category: "Crops & Plants", image: harvest.url },
    { id: "g10", title: "TS Eco Charge", category: "Products", image: ecoCharge.url },
    { id: "g11", title: "Drip lines at sunset", category: "Farming Activities", image: irrigation.url },
    { id: "g12", title: "Checking the orchard", category: "Farming Activities", image: orchard.url },
    { id: "g13", title: "TS Catch", category: "Products", image: tsCatch.url },
    { id: "g14", title: "Farmland from above", category: "Agricultural Fields", image: promo.url },
    { id: "g15", title: "TS Sanjeevani Plus pack", category: "Products", image: sanjeevaniPack.url },
  ],
  home: {
    announcement1: "Organic Agriculture Solutions",
    announcement2: "Quality Products for Better Farming",
    heroHeading: "Growing a Greener Future with Organic Agriculture",
    heroDescription:
      "Discover innovative agricultural products and farming solutions designed to support healthier crops and sustainable agriculture.",
    heroImage: hero.url,
    promoHeading: "Better Farming Begins with Better Agricultural Choices",
    promoImage: promo.url,
    ctaHeading: "Let's Grow Together",
    ctaText: "Talk to our team about products for your farm, dealership or bulk requirements.",
    sections: { highlights: true, featured: true, why: true, solutions: true, promo: true, gallery: true, cta: true },
  },
  about: {
    intro:
      "TS Agri World Organic Pvt Ltd is an agricultural products company engaged in the manufacturing and selling of agricultural products. Our range covers organic manure, bio fertilizers and other farm inputs sold under the TS Agri brand.",
    activities:
      "Our business activity is the manufacturing and selling of all agricultural products. We supply our products to farmers and growers who are looking for organic and bio-based inputs for their fields.",
    manufacturing:
      "Manufacturing is at the centre of what we do. We focus on producing agricultural inputs with care, packing them clearly and making them available to the farming community.",
    portfolio:
      "Our portfolio currently includes Bio Combi, TS Sanjeevani Plus, Phosphate Rich Granular Organic Manure (PROM), TS Eco Charge and TS Catch, across organic manure, granular fertilizers, crop nutrition, plant growth support and agricultural care.",
    vision: "To support a greener future for farming by making organic agricultural products easy to choose and easy to use.",
    mission:
      "To manufacture and supply quality-focused agricultural products, and to stay close to farmers so that our range keeps serving real needs in the field.",
    owner: "Shaukat Ibrahim Tamboli",
    image: farmers.url,
  },
  settings: {
    businessName: "TS Agri World Organic Pvt Ltd",
    contactPerson: "Shaukat Ibrahim Tamboli",
    phone: "+91 91305 00825",
    email: "",
    address: "",
    instagram: "https://www.instagram.com/",
    facebook: "",
    youtube: "",
    footerText:
      "Manufacturing and selling of agricultural products — organic manure, bio fertilizers and farming solutions for better agriculture.",
  },
};

export const DEMO_ADMIN = { email: "admin@tsagriworld.com", password: "Admin@123" };

export function digits(phone: string): string {
  return phone.replace(/\D/g, "");
}
