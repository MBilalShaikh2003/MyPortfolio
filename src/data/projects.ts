export type Project = {
  title: string;
  description: string;
  tech: string[];
  liveUrl: string;
  githubUrl?: string;
  gradient: string;
};

export const projects: Project[] = [
  {
    title: "Vehicles Booking Management System",
    description:
      "A production vehicle booking platform with end-to-end booking flows, a full admin management panel, and real-time availability tracking so staff and customers never double-book a vehicle. Deployed with Docker on a live production server.",
    tech: ["Next.js", "Express.js", "PostgreSQL", "Docker"],
    liveUrl: "https://booking.titanztech.com/",
    gradient: "from-teal-500 via-cyan-500 to-indigo-600",
  },
  {
    title: "Perfume Store — Full-Stack E-Commerce",
    description:
      "A full-stack e-commerce storefront for a Karachi-based fragrance brand, built with a clean, minimalist product experience. Includes product listings, cart and checkout flows, and RESTful API routes for products and orders with cash-on-delivery support.",
    tech: ["Next.js (App Router)", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://perfume-store-lime-xi.vercel.app/",
    gradient: "from-rose-400 via-orange-300 to-amber-400",
  },
  {
    title: "Snday Market — E-Commerce Platform",
    description:
      "Frontend of a production e-commerce platform featuring a fully responsive UI, product listings, and a cart-and-checkout experience wired up to live REST APIs.",
    tech: ["React / Next.js", "REST APIs", "TypeScript"],
    liveUrl: "https://sndymarket.com/",
    gradient: "from-emerald-500 via-teal-500 to-sky-600",
  },
  {
    title: "BookStay — Hotel Booking Platform",
    description:
      "A hotel booking platform with an admin dashboard for real-time reservation management, role-based access control, and a responsive, booking-friendly UI for consumers.",
    tech: ["Next.js"],
    liveUrl: "https://booking-hotel-next.vercel.app/",
    gradient: "from-violet-500 via-purple-500 to-indigo-600",
  },
];
