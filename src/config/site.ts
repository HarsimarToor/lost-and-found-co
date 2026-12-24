/**
 * Everything a client would change lives in this one file.
 * To re-skin this demo for a real brand: edit the values below,
 * swap the photos in /public/images, and adjust the colors in globals.css.
 */

export const categories = ["Men", "Women", "Kids", "Unisex", "Accessories"] as const;
export type Category = (typeof categories)[number];

export type Product = {
  slug: string;
  name: string;
  category: Category;
  subcategory: string; // Tops, Bottoms, Outerwear, Caps, Bags, Socks...
  price: number; // pesos
  compareAt?: number; // original price if on sale
  colors: { name: string; hex: string }[];
  sizes: string[];
  stock: number; // 0 = sold out
  badge?: "New" | "Bestseller" | "Low stock";
  image: string; // path in /public. Empty = placeholder
  description: string;
  details: string[];
};

export type Review = {
  name: string;
  rating: number;
  date: string;
  text: string;
  product: string; // product slug
  source: "Facebook" | "Google" | "Instagram";
};

export const site = {
  name: "Lost and Found Co.",
  short: "L&F",
  tagline: "Streetwear for the ones who never fit the mold. Designed and printed in Davao City.",
  isDemo: true,
  // Agency credit in the demo ribbon and footer. Set url once the Simmerly Web site is live.
  agency: { name: "Simmerly Web", url: "https://simmerlyweb.vercel.app" },

  contact: {
    phone: "0918 765 4321",
    phoneHref: "tel:+639187654321",
    email: "orders@lostandfound.ph",
    messenger: "https://m.me/lostandfoundcodemo",
    facebook: "https://facebook.com/lostandfoundcodemo",
    instagram: "https://instagram.com/lostandfoundcodemo",
    tiktok: "https://tiktok.com/@lostandfoundcodemo",
    pickup: "Studio pickup: Example Street, Poblacion District, Davao City (Mon–Sat, 1–7 PM)",
  },

  // The next limited drop, shown with a live countdown on the home page.
  drop: {
    name: "DROP 07: FERAL",
    date: "2027-01-16T19:00:00+08:00",
    blurb: "12 pieces. Hand-distressed. Once they're gone, they're lost for good.",
  },

  images: {
    hero: "https://images.unsplash.com/photo-1726140872004-850c80900ae3?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8YmxhY2slMjBvdmVyc2l6ZWQlMjB0LXNoaXJ0fGVufDB8MXx8fDE3OTcwNDE4NDJ8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
    drop: "https://images.unsplash.com/photo-1792273403453-8ce60d4569c5?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8c3RyZWV0d2VhciUyMGVkaXRvcmlhbCUyMGRhcmt8ZW58MHwyfHx8MTc5NzA0MTg0Mnwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
    about: "https://images.unsplash.com/photo-1773525912476-213bff96b8a4?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8c2NyZWVuJTIwcHJpbnRpbmclMjB0LXNoaXJ0fGVufDB8MXx8fDE3OTcwNDE4NDJ8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
  },

  shipping: [
    { area: "Davao City", fee: 80, eta: "Same or next day" },
    { area: "Rest of Mindanao", fee: 150, eta: "2–4 days" },
    { area: "Visayas", fee: 180, eta: "3–5 days" },
    { area: "Luzon / Metro Manila", fee: 200, eta: "3–6 days" },
  ],
  freeShippingOver: 2500,

  payments: [
    { id: "gcash", name: "GCash", note: "Scan our QR, then upload your receipt." },
    { id: "maya", name: "Maya", note: "Scan our QR, then upload your receipt." },
    { id: "cod", name: "Cash on delivery", note: "Davao City only." },
  ],

  products: [
    {
      slug: "lost-tee-distressed-black",
      name: "Lost Tee, Distressed",
      category: "Unisex",
      subcategory: "Tops",
      price: 750,
      colors: [{ name: "Washed Black", hex: "#1c1c1c" }, { name: "Bone", hex: "#e9e3d6" }],
      sizes: ["S", "M", "L", "XL", "XXL"],
      stock: 24,
      badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1618453292459-53424b66bb6a?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8YmxhY2slMjBvdmVyc2l6ZWQlMjB0LXNoaXJ0fGVufDB8MXx8fDE3OTcwNDE4NDJ8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Our signature heavyweight tee, hand-distressed at the collar and hem so no two are the same.",
      details: ["240 gsm cotton", "Boxy oversized fit", "Hand-distressed, each one unique", "Screen-printed in Davao"],
    },
    {
      slug: "found-hoodie-bone",
      name: "Found Hoodie",
      category: "Unisex",
      subcategory: "Outerwear",
      price: 1650,
      colors: [{ name: "Bone", hex: "#e9e3d6" }, { name: "Coal", hex: "#2a2a2a" }],
      sizes: ["S", "M", "L", "XL"],
      stock: 6,
      badge: "Low stock",
      image: "https://images.unsplash.com/photo-1615397587950-3cbb55f95b77?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8Y3JlYW0lMjBob29kaWUlMjBzdHJlZXR3ZWFyfGVufDB8MXx8fDE3OTcwNDE4NTh8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Heavy fleece hoodie with a cracked puff-print back graphic.",
      details: ["400 gsm brushed fleece", "Drop shoulder, relaxed fit", "Puff print with cracked finish", "Double-lined hood"],
    },
    {
      slug: "rigged-cargo-pants",
      name: "Rigged Cargo Pants",
      category: "Men",
      subcategory: "Bottoms",
      price: 1450,
      colors: [{ name: "Olive", hex: "#4b5320" }, { name: "Black", hex: "#111111" }],
      sizes: ["28", "30", "32", "34", "36"],
      stock: 15,
      badge: "New",
      image: "https://images.unsplash.com/photo-1652845008007-2a785735199c?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8Y2FyZ28lMjBwYW50cyUyMHN0cmVldHdlYXJ8ZW58MHwxfHx8MTc5NzA0MTg1OHwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Six-pocket ripstop cargos with adjustable ankle straps and a strap-and-buckle belt loop.",
      details: ["Ripstop cotton blend", "6 pockets", "Adjustable ankle straps", "Relaxed straight leg"],
    },
    {
      slug: "static-oversized-tee",
      name: "Static Oversized Tee",
      category: "Men",
      subcategory: "Tops",
      price: 690,
      compareAt: 850,
      colors: [{ name: "Static Grey", hex: "#8a8a8a" }],
      sizes: ["M", "L", "XL"],
      stock: 18,
      image: "https://images.unsplash.com/photo-1598868664910-e8cfce513ca7?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8Z3JhcGhpYyUyMHQtc2hpcnR8ZW58MHwxfHxibGFja19hbmRfd2hpdGV8MTc5NzA0MTg3MXwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "TV-static print across the chest on an acid-washed grey blank.",
      details: ["220 gsm cotton", "Acid wash", "Oversized fit", "Plastisol print"],
    },
    {
      slug: "ripped-denim-jacket",
      name: "Ripped Denim Jacket",
      category: "Men",
      subcategory: "Outerwear",
      price: 2250,
      colors: [{ name: "Faded Blue", hex: "#5b7aa0" }],
      sizes: ["M", "L", "XL"],
      stock: 4,
      badge: "Low stock",
      image: "https://images.unsplash.com/photo-1784816836385-5b20d326f336?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8ZGlzdHJlc3NlZCUyMGRlbmltJTIwamFja2V0fGVufDB8MXx8fDE3OTcwNDE4NTh8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Vintage-wash trucker jacket, shredded at the cuffs with a patched L&F back panel.",
      details: ["14 oz denim", "Hand-ripped details", "Patched back panel", "Boxy fit"],
    },
    {
      slug: "feral-baby-tee",
      name: "Feral Baby Tee",
      category: "Women",
      subcategory: "Tops",
      price: 590,
      colors: [{ name: "Black", hex: "#111111" }, { name: "Acid Lime", hex: "#d6ff3a" }],
      sizes: ["XS", "S", "M", "L"],
      stock: 20,
      badge: "New",
      image: "https://images.unsplash.com/photo-1773782441508-09e301a87f8a?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8ZGlzdHJlc3NlZCUyMGRlbmltJTIwamFja2V0fGVufDB8MXx8fDE3OTcwNDE4NTh8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Fitted cropped baby tee with the Feral wordmark in cracked ink.",
      details: ["Stretch cotton rib", "Cropped fit", "Cracked-ink print"],
    },
    {
      slug: "utility-cargo-skirt",
      name: "Utility Cargo Skirt",
      category: "Women",
      subcategory: "Bottoms",
      price: 990,
      colors: [{ name: "Khaki", hex: "#a89f80" }, { name: "Black", hex: "#111111" }],
      sizes: ["XS", "S", "M", "L"],
      stock: 12,
      image: "https://images.unsplash.com/photo-1785354823122-11d497bc0853?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y2FyZ28lMjBza2lydHxlbnwwfDF8fHwxNzk3MDQxODcxfDI&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Mid-length cargo skirt with oversized flap pockets and a raw hem.",
      details: ["Cotton twill", "Raw-cut hem", "Two flap pockets", "Hidden side zip"],
    },
    {
      slug: "shredded-crop-hoodie",
      name: "Shredded Crop Hoodie",
      category: "Women",
      subcategory: "Outerwear",
      price: 1350,
      colors: [{ name: "Ash", hex: "#bcbcbc" }],
      sizes: ["S", "M", "L"],
      stock: 0,
      image: "https://images.unsplash.com/photo-1600348077475-d4db860d06f7?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8d29tYW4lMjBjcm9wcGVkJTIwaG9vZGllfGVufDB8MXx8fDE3OTcwNDE4NzF8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Cropped boxy hoodie with a shredded raw hem and distressed sleeves.",
      details: ["350 gsm fleece", "Cropped boxy fit", "Shredded raw hem"],
    },
    {
      slug: "mini-lost-tee",
      name: "Mini Lost Tee",
      category: "Kids",
      subcategory: "Tops",
      price: 450,
      colors: [{ name: "Black", hex: "#111111" }, { name: "Bone", hex: "#e9e3d6" }],
      sizes: ["4", "6", "8", "10", "12"],
      stock: 16,
      image: "https://images.unsplash.com/photo-1599192757486-188810b27337?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8a2lkJTIwYmxhY2slMjB0LXNoaXJ0fGVufDB8MXx8fDE3OTcwNDE4ODV8Mg&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "The Lost Tee, sized down for the next generation of misfits. No distressing, built to survive the playground.",
      details: ["Soft 180 gsm cotton", "Regular fit", "Kid-safe water-based ink"],
    },
    {
      slug: "kids-jogger-ash",
      name: "Kids Jogger",
      category: "Kids",
      subcategory: "Bottoms",
      price: 650,
      colors: [{ name: "Ash", hex: "#bcbcbc" }],
      sizes: ["4", "6", "8", "10", "12"],
      stock: 10,
      image: "https://images.unsplash.com/photo-1607454317233-28962e07083a?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8Mnx8a2lkcyUyMGpvZ2dlcnN8ZW58MHwxfHx8MTc5NzA0MTg4NXwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Comfy fleece joggers with a small L&F tag at the hip.",
      details: ["French terry", "Elastic waist and cuffs", "Side pockets"],
    },
    {
      slug: "distressed-dad-cap",
      name: "Distressed Dad Cap",
      category: "Accessories",
      subcategory: "Caps",
      price: 550,
      colors: [{ name: "Black", hex: "#111111" }, { name: "Washed Olive", hex: "#5e6b3a" }],
      sizes: ["One size"],
      stock: 30,
      badge: "Bestseller",
      image: "https://images.unsplash.com/photo-1609868656710-4f299e957ec5?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8YmxhY2slMjBjYXB8ZW58MHwxfHx8MTc5NzA0MTg4NXwy&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Unstructured cap with frayed brim and embroidered L&F logo.",
      details: ["Washed cotton twill", "Adjustable strap", "Frayed brim"],
    },
    {
      slug: "lost-and-found-tote",
      name: "Lost & Found Tote",
      category: "Accessories",
      subcategory: "Bags",
      price: 490,
      colors: [{ name: "Natural", hex: "#e8dfcc" }],
      sizes: ["One size"],
      stock: 25,
      image: "https://images.unsplash.com/photo-1544816155-12df9643f363?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8MXx8Y2FudmFzJTIwdG90ZSUyMGJhZ3xlbnwwfDF8fHwxNzk3MDQxODg1fDI&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Heavy canvas tote with a lost-property tag print. Fits a laptop.",
      details: ["12 oz canvas", "Inner pocket", "Fits 15-inch laptop"],
    },
    {
      slug: "crew-socks-3-pack",
      name: "Crew Socks, 3-Pack",
      category: "Accessories",
      subcategory: "Socks",
      price: 350,
      colors: [{ name: "Black/White/Lime", hex: "#d6ff3a" }],
      sizes: ["One size"],
      stock: 40,
      image: "https://images.unsplash.com/photo-1631024724206-6ccc65ab31bd?ixid=M3wxMDE3MjIwfDB8MXxzZWFyY2h8M3x8Zm9sZGVkJTIwc29ja3N8ZW58MHx8fHwxNzk3MDQxODk4fDI&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=80",
      description: "Ribbed crew socks with jacquard L&F logo. One of each color.",
      details: ["Cotton blend", "Cushioned sole", "Fits US 6–11"],
    },
  ] satisfies Product[],

  // On a real client's site, use ONLY genuine reviews from their pages.
  reviews: [
    { name: "Jomar D.", rating: 5, date: "November 2026", text: "Lost Tee is thick and the fit is perfect oversized. Distressing looks legit, not cheap.", product: "lost-tee-distressed-black", source: "Facebook" },
    { name: "Kyla M.", rating: 5, date: "November 2026", text: "Baby tee fits so good. Ordered Thursday night, got it Friday afternoon in Davao.", product: "feral-baby-tee", source: "Instagram" },
    { name: "Renz P.", rating: 4, date: "October 2026", text: "Cargo pants are solid quality. Runs a bit long, so I adjusted the straps.", product: "rigged-cargo-pants", source: "Facebook" },
    { name: "Anne S.", rating: 5, date: "October 2026", text: "Got the hoodie for my boyfriend and ended up stealing it. Super heavy fleece.", product: "found-hoodie-bone", source: "Google" },
    { name: "Paolo V.", rating: 5, date: "September 2026", text: "Cap is my daily now. Frayed brim looks better the more you wear it.", product: "distressed-dad-cap", source: "Instagram" },
    { name: "Liza G.", rating: 5, date: "September 2026", text: "Bought matching Lost Tees for me and my son. GCash payment was easy and they updated me through Messenger.", product: "mini-lost-tee", source: "Facebook" },
  ] satisfies Review[],

  sizeGuide: {
    tops: {
      note: "Our tees and hoodies run oversized. Size down for a regular fit.",
      headers: ["Size", "Chest (in)", "Length (in)", "Sleeve (in)"],
      rows: [["S", "42", "27", "8.5"], ["M", "44", "28", "9"], ["L", "46", "29", "9.5"], ["XL", "48", "30", "10"], ["XXL", "50", "31", "10.5"]],
    },
    bottoms: {
      note: "Measure around your natural waist.",
      headers: ["Size", "Waist (in)", "Hip (in)", "Inseam (in)"],
      rows: [["28", "28–29", "38", "30"], ["30", "30–31", "40", "30"], ["32", "32–33", "42", "31"], ["34", "34–35", "44", "31"], ["36", "36–37", "46", "32"]],
    },
    women: {
      note: "Baby tees are fitted. Skirts sit at the waist.",
      headers: ["Size", "Bust (in)", "Waist (in)", "Hip (in)"],
      rows: [["XS", "31–32", "24–25", "34–35"], ["S", "33–34", "26–27", "36–37"], ["M", "35–36", "28–29", "38–39"], ["L", "37–39", "30–32", "40–42"]],
    },
    kids: {
      note: "Sizes are by age. When in between, size up.",
      headers: ["Size", "Age", "Height (cm)", "Chest (in)"],
      rows: [["4", "3–4", "98–104", "22"], ["6", "5–6", "110–116", "24"], ["8", "7–8", "122–128", "26"], ["10", "9–10", "134–140", "28"], ["12", "11–12", "146–152", "30"]],
    },
  },
};

export const nav = [
  { href: "/shop", label: "Shop all" },
  { href: "/shop?category=Men", label: "Men" },
  { href: "/shop?category=Women", label: "Women" },
  { href: "/shop?category=Kids", label: "Kids" },
  { href: "/shop?category=Accessories", label: "Accessories" },
];

export const secondaryNav = [
  { href: "/size-guide", label: "Size guide" },
  { href: "/reviews", label: "Reviews" },
  { href: "/about", label: "About" },
];

export const peso = (n: number) => "₱" + n.toLocaleString("en-PH");

export const getProduct = (slug: string) => site.products.find((p) => p.slug === slug);

export const productRating = (slug: string) => {
  const r = site.reviews.filter((x) => x.product === slug);
  return r.length ? { avg: r.reduce((s, x) => s + x.rating, 0) / r.length, count: r.length } : null;
};
