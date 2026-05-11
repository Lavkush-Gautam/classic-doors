import {
//   Instagram,
  Phone,
  MapPin,
  Clock3,
  Building2,
  MessageCircle,
  Hammer,
  PanelsTopLeft,
  CookingPot,
  Sofa,
} from "lucide-react";

/* =========================
   FOOTER LINKS
========================= */

export const footerLinks = {
  company: [
    {
      name: "Home",
      href: "#home",
    },

    {
      name: "Our Services",
      href: "#services",
    },

    {
      name: "Project Gallery",
      href: "#gallery",
    },

    {
      name: "Client Reviews",
      href: "#testimonials",
    },

    {
      name: "Contact Us",
      href: "#contact",
    },
  ],

  services: [
    {
      name: "Aluminum Doors",
      href: "#services",
      icon: Hammer,
    },

    {
      name: "UPVC Windows",
      href: "#services",
      icon: PanelsTopLeft,
    },

    {
      name: "Sliding Windows",
      href: "#services",
      icon: PanelsTopLeft,
    },

    {
      name: "Modular Kitchen",
      href: "#services",
      icon: CookingPot,
    },

    {
      name: "Furniture Work",
      href: "#services",
      icon: Sofa,
    },

    {
      name: "Interior Solutions",
      href: "#services",
      icon: Building2,
    },
  ],

  support: [
    {
      name: "Free Consultation",
      href: "#contact",
    },

    {
      name: "Get Free Quote",
      href: "#contact",
    },

    {
      name: "Project Inquiry",
      href: "#contact",
    },

    {
      name: "Customer Support",
      href: "#contact",
    },
  ],
};

/* =========================
   SOCIAL LINKS
========================= */

export const socialLinks = [
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/919870719505",
    username: "+91 9870719505",
  },

//   {
//     name: "Instagram",
//     icon: Instagram,
//     href: "https://instagram.com",
//     username: "@classicdoorsgoa",
//   },
];

/* =========================
   CONTACT INFO
========================= */

export const contactInfo = [
  {
    icon: Phone,
    label: "Phone Number",
    value: "+91 9870719505",
  },

  {
    icon: Building2,
    label: "Main Showroom",
    value:
      "Alexinha Apts, Central Horta, Navelim, Salcete, Goa 403707",
  },

  {
    icon: MapPin,
    label: "Factory Address",
    value:
      "Dicannale, Navelim, Salcete, Goa",
  },

  {
    icon: Clock3,
    label: "Working Hours",
    value:
      "Monday - Saturday : 9:00 AM - 8:00 PM",
  },
];

/* =========================
   FOOTER DATA
========================= */

export const footerData = {
  companyName:
    "Classic Doors & Aluminium",

  tagline:
    "Premium Aluminum & Interior Solutions",

  description:
    "We specialize in premium aluminum doors, UPVC windows, plywood work, modular kitchens, furniture solutions, and modern interiors crafted with quality and elegance.",

  copyright:
    `© ${new Date().getFullYear()} Classic Doors & Aluminium. All Rights Reserved.`,

  location:
    "Goa, India",
};