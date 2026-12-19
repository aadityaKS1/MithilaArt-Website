// DamiArts content catalogue.
// Replace each image URL with your own approved product or artisan photograph.
// Keep images in /public/images and use paths such as "/images/product-name.jpg".
export const brand = {
  name: "DamiArts",
  tagline: "The art of Mithila",
  whatsappNumber: "9779800000000", // Country code + number, digits only.
  instagramUrl: "#",
};

export const categories = [
  { name: "Mithila paintings", image: "/images/category-paintings.jpg", alt: "Mithila folk painting" },
  { name: "Sarees", image: "/images/category-sarees.jpg", alt: "Handcrafted saree" },
  { name: "Shawls & stoles", image: "/images/category-shawls.jpg", alt: "Handcrafted shawl" },
  { name: "Bags & wallets", image: "/images/category-bags.jpg", alt: "Handmade bag and wallet" },
  { name: "Jewellery", image: "/images/category-jewellery.jpg", alt: "Handmade jewellery" },
  { name: "Home & gifts", image: "/images/category-home.jpg", alt: "Artisan home decor" },
];

export const products = [
  { id:"DA-001", name:"Mithila Story Painting", category:"Mithila paintings", type:"Original artwork", description:"A hand-painted composition rooted in Mithila's visual language.", image:"/images/product-mithila-painting.jpg", alt:"Original Mithila painting", price:"Price on enquiry", featured:true },
  { id:"DA-002", name:"Sita-Ram Folk Art", category:"Mithila paintings", type:"Traditional storytelling art", description:"A Ram-Sita inspired artwork interpreted through Mithila folk motifs.", image:"/images/product-sita-ram-art.jpg", alt:"Sita and Ram inspired Mithila painting", price:"Price on enquiry" },
  { id:"DA-003", name:"Mithila Heritage Saree", category:"Sarees", type:"Wearable art", description:"A beautiful textile for celebrations and everyday expression.", image:"/images/product-saree.jpg", alt:"Mithila-inspired saree", price:"Price on enquiry" },
  { id:"DA-004", name:"Painted Shawl", category:"Shawls & stoles", type:"Textile craft", description:"A thoughtful layer with a touch of handmade character.", image:"/images/product-shawl.jpg", alt:"Handcrafted shawl", price:"Price on enquiry" },
  { id:"DA-005", name:"Everyday Art Tote", category:"Bags & wallets", type:"Handmade accessory", description:"A useful everyday companion with a distinctive artistic detail.", image:"/images/product-tote.jpg", alt:"Handmade tote bag", price:"Price on enquiry" },
  { id:"DA-006", name:"Artisan Wallet", category:"Bags & wallets", type:"Everyday essential", description:"A compact accessory made with care.", image:"/images/product-wallet.jpg", alt:"Handmade wallet", price:"Price on enquiry" },
  { id:"DA-007", name:"Statement Ring", category:"Jewellery", type:"Handmade adornment", description:"A distinctive accent for your personal collection.", image:"/images/product-ring.jpg", alt:"Handmade ring", price:"Price on enquiry" },
  { id:"DA-008", name:"Mithila Earrings", category:"Jewellery", type:"Handmade adornment", description:"A thoughtful finishing touch inspired by local craft.", image:"/images/product-earrings.jpg", alt:"Handmade earrings", price:"Price on enquiry" },
  { id:"DA-009", name:"Painted Home Accent", category:"Home & gifts", type:"Home decor", description:"Bring a little colour and story into your space.", image:"/images/product-home-accent.jpg", alt:"Hand-painted home accent", price:"Price on enquiry" },
  { id:"DA-010", name:"Handmade Keepsake", category:"Home & gifts", type:"Thoughtful gifting", description:"A small, meaningful gift for someone special.", image:"/images/product-keepsake.jpg", alt:"Handmade keepsake", price:"Price on enquiry" },
];

export const makers = [
  { name:"Kajal Jha", role:"Founder · Artist", image:"/images/kajal-jha.jpg", alt:"Portrait of founder Kajal Jha", bio:"Kajal learned Mithila painting and began DamiArts as a small initiative to share the art through handmade creations and open opportunities for more makers." },
  { name:"Smriti Bashyal", role:"Co-founder · Mentor", image:"/images/smriti-bashyal.jpg", alt:"Portrait of co-founder Smriti Bashyal", bio:"Smriti helped the initiative grow by teaching the art to others and supporting a community of makers as they develop their skills." },
  { name:"Our maker community", role:"Artists · Students · Artisans", image:"/images/maker-community.jpg", alt:"DamiArts maker community", bio:"A growing team of women, students and differently-abled individuals who bring their own creativity, experience and care to the work." },
];

// Optional gallery items. Add a real image file and a short caption for each entry.
export const gallery = [
  { image:"/images/gallery-making-process-01.jpg", alt:"Artist creating a Mithila painting", caption:"The making process" },
  { image:"/images/gallery-art-detail-01.jpg", alt:"Detail of a traditional Mithila artwork", caption:"Lines, patterns and stories" },
  { image:"/images/gallery-makers-01.jpg", alt:"DamiArts makers at work", caption:"Made together" },
];
