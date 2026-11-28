const assetRoot = "assets/projects/";

function desktopPreview(slug, alt, height = 818) {
  return {
    src: assetRoot + slug + "-1440.webp",
    srcset: assetRoot + slug + "-720.webp 720w, " + assetRoot + slug + "-1440.webp 1440w",
    width: 1440, height, alt,
  };
}

window.PORTFOLIO_DATA = {
  showClientFeedback: false,
  personal: { name: "Muhammad", email: "9poblox@gmail.com", whatsapp: "923326541473" },
  socials: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-bin-qasim-dev/" },
    { label: "GitHub", url: "https://github.com/PobGare" },
    { label: "Upwork", url: "https://www.upwork.com/freelancers/~01d4fed98b3719bd6e" },
    { label: "Fiverr", url: "https://www.fiverr.com/pobgarre" },
  ],
  testimonials: [
    { sample: true, name: "Ayesha Khalid", quote: "Really happy with how the website turned out. It looks clean, works well on mobile and was pretty much exactly what I had in mind." },
    { sample: true, name: "Amélie Laurent", quote: "Easy to communicate with and actually listens to feedback. We went through a few changes and the final result was much better than I expected." },
    { sample: true, name: "علی رضا", quote: "I particularly liked the attention to detail. Even the smaller things like spacing and transitions were done really well." },
    { sample: true, name: "Daniel Chen", quote: "The whole process was straightforward. I explained what I wanted and he understood the direction without needing a ton of back and forth." },
    { sample: true, name: "Sana Ahmed", quote: "Loved the final design. It feels modern without being overcomplicated, and everything is easy to navigate." },
  ],
  projects: [
    {
      name: "ZIPSTERS", category: "Fashion e-commerce", type: "Storefront demo", year: "2026",
      featured: true, tone: "sand",
      description: "An editorial menswear storefront built around campaigns, collections, and the lookbook.",
      summary: "A responsive demo of the ZIPSTERS storefront. Shoppers can move from a campaign or a styled look into a collection, find individual pieces, and build a shopping bag.",
      screenshots: {
        desktop: [desktopPreview("zipsters", "ZIPSTERS desktop homepage showing its Henleys campaign and collection navigation", 846)],
        mobile: [{ src: assetRoot + "zipsters-mobile-2.jpg", width: 715, height: 1354, alt: "ZIPSTERS mobile Henleys collection showing product filters, shirts and prices" }],
      },
      highlights: ["Campaign carousel and dedicated menswear collections", "Searchable catalogue and interactive shopping bag", "Editorial lookbook with responsive navigation"],
      technologies: { frontend: ["Shopify Liquid", "HTML", "CSS", "JavaScript", "React"] },
      liveUrl: "https://zipsters-demo.vercel.app/",
      githubUrl: "https://github.com/PobGare/zipsters",
    },
    {
      name: "IRONFORGE", category: "Fitness & performance", type: "Independent concept", year: "2026", tone: "charcoal",
      description: "A multi-page training site spanning coaching, nutrition, supplements and recovery.",
      screenshots: { desktop: [desktopPreview("ironforge", "IRONFORGE landing page with its Forge Progress headline and gym photography")] },
      highlights: ["Dedicated program, coaching, and nutrition pages", "Interactive assessments and expandable FAQs", "Canvas and WebGL effects"],
      technologies: { frontend: ["HTML", "CSS", "JavaScript", "Canvas API", "WebGL"] },
      liveUrl: "https://pobgare.github.io/ironforge/",
      githubUrl: "https://github.com/PobGare/ironforge",
    },
    {
      name: "LUMÉA", category: "Beauty & service business", type: "Independent concept", year: "2026", tone: "rose",
      description: "An appointment-led beauty studio site with an editorial treatment of bridal and studio services.",
      screenshots: { desktop: [desktopPreview("lumea", "LUMÉA beauty studio homepage with an eye portrait and appointment navigation")] },
      highlights: ["Makeup, hair, skin preparation, and bridal service guide", "Studio portfolio with responsive navigation", "Appointment-booking interaction with date validation"],
      technologies: { frontend: ["HTML", "CSS", "JavaScript"] },
      liveUrl: "https://pobgare.github.io/lumea/",
      githubUrl: "https://github.com/PobGare/lumea",
    },
    {
      name: "NEXORA", category: "Interactive e-commerce", type: "Independent concept", year: "2026", tone: "olive",
      description: "A curated product catalogue with live search, filters, and a persistent shopping cart.",
      screenshots: { desktop: [desktopPreview("nexora", "NEXORA product store featuring headphones and the Useful things, better chosen headline")] },
      highlights: ["Live catalogue search, category filters, and sorting", "Cart quantities and totals saved across visits", "Product details and a demonstration checkout"],
      technologies: { frontend: ["HTML", "CSS", "JavaScript", "Web Storage API"] },
      liveUrl: "https://pobgare.github.io/nexora/",
      githubUrl: "https://github.com/PobGare/nexora",
    },
    {
      name: "ShawtySlayz", category: "Fashion e-commerce", type: "Independent concept", year: "2026", tone: "clay",
      description: "An Instagram-first fashion concept that connects product discovery to a demo checkout.",
      screenshots: { desktop: [desktopPreview("shawtyslayz", "ShawtySlayz storefront featuring printed trousers and pink editorial typography")] },
      highlights: ["Responsive product browsing for desktop and mobile", "Conceptual cart, checkout, and order confirmation", "Brand stories and Instagram integration"],
      technologies: { frontend: ["Next.js", "React", "TypeScript", "CSS", "Framer Motion", "Lenis"] },
      liveUrl: "https://shawtyslayz.vercel.app/",
      githubUrl: "https://github.com/PobGare/shawtyslayz",
    },
    {
      name: "TechNova", category: "Education & technology", type: "Independent concept", year: "2026", tone: "slate",
      description: "A technology institute concept with an interactive curriculum and weekly class schedules.",
      screenshots: { desktop: [desktopPreview("technova", "TechNova institute homepage with a diagram connecting its five study tracks")] },
      highlights: ["Interactive curriculum map across five study tracks", "Day-by-day class schedules", "Program details and a responsive application flow"],
      technologies: { frontend: ["HTML", "CSS", "JavaScript", "Canvas API"] },
      liveUrl: "https://pobgare.github.io/technova/",
      githubUrl: "https://github.com/PobGare/technova",
    },
  ],
};
