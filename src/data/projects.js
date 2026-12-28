// Keep project descriptions factual. Add screenshots only when approved for public use.
export const projects = [
  {
    id: "project-jglow",
    name: "J.GLOW Makeup",
    context: "Client project · Dubai, UAE",
    summary: "An online makeup masterclass website with course purchases, student accounts and access-controlled video lessons.",
    contributions: [
      "Developed a custom WordPress theme and plugin functionality for the learning and shopping experience.",
      "Integrated WooCommerce, Masteriyo, course bundles and Ziina card payments.",
      "Built access-controlled HLS video delivery using Cloudflare R2 and Workers, and tested checkout, course access and playback.",
    ],
    technologies: ["WordPress", "PHP", "WooCommerce", "Masteriyo", "Cloudflare R2 & Workers", "HLS"],
    website: "https://jglowmakeup.com",
  },
  {
    id: "project-smartone",
    name: "SmartONE",
    context: "Independent project · Sri Lanka · Ongoing",
    summary: "A retail point-of-sale and back-office system for billing, stock management, reporting and everyday store operations.",
    contributions: [
      "Worked with local shop owners to understand their requirements and develop features for their workflows.",
      "Developed and tested billing, inventory, reporting and customer return workflows.",
      "Worked on SQL Server database troubleshooting, online sales dashboards, demonstrations and user support.",
    ],
    technologies: ["SQL Server", "Retail systems", "Functional testing"],
  },
  {
    id: "project-elinapix",
    name: "ElinaPix",
    context: "Client project · French Riviera, France",
    summary: "A photography portfolio and booking website that presents the photographer's work, services and enquiry process.",
    contributions: [
      "Developed a custom WordPress website with photography galleries and service pages.",
      "Integrated enquiry and booking features and Stripe payments.",
      "Worked on image optimization and technical and local SEO.",
    ],
    technologies: ["WordPress", "PHP", "Stripe", "SEO"],
    website: "https://elinapix.com",
    cover: {
      src: "/assets/Project/elinapix-photography-portfolio-website.webp",
      alt: "ElinaPix photography portfolio website preview",
      width: 2048,
      height: 1534,
    },
    screenshots: [
      {
        src: "/assets/elinapix-case-study/elinapix-full-website-desktop-preview.webp",
        alt: "ElinaPix website desktop layout",
        width: 1920,
        height: 1080,
      },
      {
        src: "/assets/elinapix-case-study/elinapix-custom-contact-form-and-booking-page.webp",
        alt: "ElinaPix contact and booking page",
        width: 1920,
        height: 1647,
      },
    ],
    testimonial: {
      quote: "I’m happy with the work done by Sanjeewa. The website looks aesthetically beautiful and elegant, exactly as I envisioned. The entire project was handled with a high level of professionalism, and I truly appreciate the attention to detail. Highly recommended!",
      author: "Elina Kabakova",
    },
  },
  {
    id: "project-dj-christerna",
    name: "DJ Christerna",
    context: "Client project · Dubai, UAE",
    summary: "A website for a professional DJ, with service information and a direct booking enquiry process.",
    contributions: [
      "Rebuilt the WordPress website with independent hosting and full administrative access for the client.",
      "Created booking enquiry forms and configured email routing.",
      "Worked on local search visibility and website configuration.",
    ],
    technologies: ["WordPress", "Hosting", "Email routing", "SEO"],
    website: "https://djchristerna.com/",
    cover: {
      src: "/assets/Project/dj-christerna-dj-booking-website.webp",
      alt: "DJ Christerna booking website preview",
      width: 2048,
      height: 1534,
    },
    screenshots: [
      {
        src: "/assets/djchristerna-case-study/dj-christerna-full-website-desktop-preview.webp",
        alt: "DJ Christerna website desktop layout",
        width: 1920,
        height: 1080,
      },
      {
        src: "/assets/djchristerna-case-study/dj-christerna-custom-booking-form-and-contact-page.webp",
        alt: "DJ Christerna contact and booking form",
        width: 1920,
        height: 1536,
      },
    ],
    testimonial: {
      quote: "Wow this is amazing knowing how this guy building website for me He amazing he knows the work🙌🏿👍🏼",
      author: "Chris (DJ Christerna)",
    },
  },
  {
    id: "project-fixmate",
    name: "FixMate",
    context: "Academic group project · ICBT Campus · 2025",
    summary: "A group computing project that involved application development, testing and presenting the finished work at the EXITO Exhibition.",
    contributions: [
      "Collaborated with teammates on application development and testing.",
      "Contributed to resolving bugs and improving application functionality.",
      "Presented the project to non-technical visitors at the ICBT EXITO Exhibition.",
    ],
  },
];
