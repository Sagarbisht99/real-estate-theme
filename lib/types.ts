export type NavItem = {
  label: string;
  href: string;
  hasDropdown?: boolean;
};

export type SocialLink = {
  name: string;
  href: string;
  icon: string;
};

export type SiteData = {
  site: {
    name: string;
    tagline: string;
    logoIcon: string;
    description: string;
    copyright: string;
  };
  contact: {
    email: string;
    emailLabel: string;
    phone: string;
    phoneLabel: string;
    phoneAlt: string;
    address: string;
    hours: string;
  };
  socials: SocialLink[];
  topLinks: NavItem[];
  navigation: NavItem[];
  headerActions: { label: string; href: string; icon: string }[];
  ctaQuote: { label: string; href: string };
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    altTitle: string;
    description: string;
    backgroundImage: string;
    tabs: string[];
    search: {
      locationPlaceholder: string;
      typeLabel: string;
      categoryLabel: string;
      buttonLabel: string;
      types: string[];
      categories: string[];
    };
  };
  featured: {
    eyebrow: string;
    title: string;
    items: {
      id: number;
      title: string;
      price: string;
      bedrooms: number;
      bathrooms: number;
      sqft: number;
      image: string;
    }[];
  };
  whyChooseUs: {
    eyebrow: string;
    title: string;
    description: string;
    backgroundImage: string;
    items: { icon: string; title: string; description: string }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    stats: { value: string; label: string };
    items: { id: number; title: string; location: string; image: string }[];
  };
  ctaBanner: {
    title: string;
    backgroundImage: string;
    buttons: { label: string; href: string; variant: string; icon: string }[];
  };
  services: {
    eyebrow: string;
    title: string;
    description: string;
    items: { icon: string; title: string; description: string }[];
  };
  neighborhoods: {
    eyebrow: string;
    title: string;
    stats: { value: string; label: string };
    items: {
      id: number;
      city: string;
      location: string;
      propertyCount: number;
      image: string;
    }[];
  };
  properties: {
    eyebrow: string;
    title: string;
    items: {
      id: number;
      title: string;
      price: string;
      priceAlt: string;
      address: string;
      location: string;
      status: string;
      bedrooms: number;
      bathrooms: number;
      sqft: number;
      garage: number;
      rooms: number;
      image: string;
    }[];
  };
  team: {
    eyebrow: string;
    title: string;
    stats: { value: string; label: string };
    items: {
      id: number;
      name: string;
      role: string;
      location: string;
      level: string;
      email: string;
      phone: string;
      image: string;
      social: {
        facebook: string;
        twitter: string;
        instagram: string;
        youtube: string;
      };
    }[];
  };
  partners: { name: string; label: string }[];
  newsletter: {
    eyebrow: string;
    title: string;
    placeholder: string;
    buttonLabel: string;
    backgroundImage: string;
    personImage: string;
  };
  footer: {
    about: string;
    gallery: string[];
    quickLinks: { label: string; href: string }[];
    popularSearch: { label: string; href: string }[];
    blogPosts: { title: string; date: string; image: string; href: string }[];
  };
  pages: {
    about: {
      eyebrow: string;
      title: string;
      description: string;
      image: string;
      missionTitle: string;
      mission: string;
      visionTitle: string;
      vision: string;
      stats: { value: string; label: string }[];
      values: { title: string; description: string }[];
    };
    servicesPage: {
      eyebrow: string;
      title: string;
      description: string;
    };
    propertiesPage: {
      eyebrow: string;
      title: string;
      description: string;
    };
    contactPage: {
      eyebrow: string;
      title: string;
      description: string;
      form: {
        name: string;
        email: string;
        phone: string;
        subject: string;
        message: string;
        submit: string;
      };
    };
    blogPage: {
      eyebrow: string;
      title: string;
      description: string;
      posts: {
        id: number;
        title: string;
        excerpt: string;
        date: string;
        category: string;
        image: string;
        href: string;
      }[];
    };
    errors: {
      notFound: { code: string; title: string; description: string; cta: string };
      conflict: { code: string; title: string; description: string; cta: string };
      server: { code: string; title: string; description: string; cta: string };
    };
  };
  inicio: {
    brand: { name: string; displayName: string; tagline: string };
    topBar: {
      queryLabel: string;
      phone: string;
      locationLabel: string;
      location: string;
      hoursLabel: string;
      hours: string;
    };
    navigation: { label: string; href: string; hasDropdown: boolean }[];
    cta: { label: string; href: string };
    brandHero: { maskImage: string };
    smartCity: {
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      image: string;
      backgroundText: string;
    };
    reviews: {
      count: string;
      label: string;
      description: string;
      avatars: string[];
    };
    partners: { name: string }[];
    whoWeAre: {
      eyebrow: string;
      title: string;
      images: string[];
      stats: { value: string; label: string }[];
    };
    whatWeDo: {
      eyebrow: string;
      title: string;
      description: string;
      checklist: string[];
      image: string;
      services: { icon: string; title: string; description: string }[];
    };
    marquee: { items: string[]; images: string[] };
    different: {
      eyebrow: string;
      title: string;
      items: { icon: string; title: string; description: string }[];
    };
    videoBanner: { image: string; videoUrl: string };
    awards: {
      eyebrow: string;
      title: string;
      items: { number: string; title: string; description: string }[];
    };
    recentProjects: {
      eyebrow: string;
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      checklist: string[];
      items: { id: number; location: string; title: string; image: string }[];
    };
    testimonials: {
      title: string;
      awardTitle: string;
      items: {
        name: string;
        role: string;
        rating: number;
        quote: string;
        image: string;
      }[];
    };
    articles: {
      eyebrow: string;
      title: string;
      items: {
        id: number;
        title: string;
        category: string;
        author: string;
        comments: string;
        image: string;
        href: string;
      }[];
    };
    contact: {
      eyebrow: string;
      title: string;
      description: string;
      address: string;
      email: string;
      phone: string;
      hours: string;
      formTitle: string;
      formSubtitle: string;
      submitLabel: string;
    };
    footer: {
      newsletterText: string;
      emailPlaceholder: string;
      termsLabel: string;
      servicesTitle: string;
      services: { label: string; href: string }[];
      quickLinksTitle: string;
      quickLinks: { label: string; href: string }[];
      contactTitle: string;
    };
  };
  renvia: {
    brand: { name: string; tagline: string };
    navigation: { label: string; href: string; hasDropdown: boolean }[];
    cta: { label: string; href: string };
    hero: {
      eyebrow: string;
      title: string;
      description: string;
      backgroundImage: string;
      slides: {
        eyebrow: string;
        title: string;
        description: string;
        image: string;
      }[];
    };
    about: {
      eyebrow: string;
      title: string;
      description: string;
      images: string[];
      experienceYears: string;
      experienceLabel: string;
      rating: string;
      ratingText: string;
      avatars: string[];
      features: { icon: string; title: string }[];
      highlights: string[];
      summary: string;
      buttonLabel: string;
      buttonHref: string;
    };
    offer: {
      eyebrow: string;
      title: string;
      items: { title: string; description: string; image: string; href: string }[];
    };
    selectedProjects: {
      eyebrow: string;
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      items: {
        location: string;
        category: string;
        title: string;
        description: string;
        image: string;
      }[];
    };
    video: { image: string; videoUrl: string };
    coreFeatures: {
      eyebrow: string;
      title: string;
      description: string;
      image: string;
      stats: { value: string; label: string }[];
      buttonLabel: string;
      buttonHref: string;
      points: string[];
      ticker: string;
      strengths: { icon: string; title: string; description: string }[];
    };
    testimonial: {
      eyebrow: string;
      title: string;
      image: string;
      items: {
        quote: string;
        name: string;
        role: string;
        avatar: string;
      }[];
      stat: string;
      statLabel: string;
    };
    team: {
      title: string;
      items: { name: string; role: string; image: string }[];
    };
    awards: {
      title: string;
      description: string;
      items: { title: string; description: string; year: string }[];
    };
    news: {
      eyebrow: string;
      title: string;
      items: { category: string; title: string; image: string; href: string }[];
    };
    footer: {
      ctaTitle: string;
      ctaText: string;
      ctaButton: string;
      about: string;
      quickLinks: { label: string; href: string }[];
      services: { label: string; href: string }[];
      newsletterText: string;
      emailPlaceholder: string;
      copyright: string;
      bottomLinks: { label: string; href: string }[];
    };
  };
  homeify: {
    brand: { name: string; phone: string };
    navigation: { label: string; href: string; hasDropdown: boolean }[];
    cta: { label: string; href: string };
    hero: {
      title: string;
      highlight: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      backgroundImage: string;
      videoUrl: string;
    };
    amenities: { icon: string; title: string; featured: boolean }[];
    living: { title: string; buttonLabel: string; buttonHref: string };
    featuredProperties: {
      title: string;
      meta: string;
      price: string;
      image: string;
    }[];
    apartmentPlan: {
      title: string;
      rooms: { name: string; description: string; image: string }[];
    };
    gallery: string[];
    media: {
      mainImage: string;
      thumbnails: string[];
      videoPoster: string;
      videoUrl: string;
    };
    testimonials: {
      title: string;
      items: { name: string; role: string; quote: string; image: string }[];
    };
    contact: {
      title: string;
      description: string;
      phoneLabel: string;
      phone: string;
      emailLabel: string;
      email: string;
      formTitle: string;
      buttonLabel: string;
      backgroundImage: string;
    };
    highlights: {
      title: string;
      items: { title: string; distance: string; image: string }[];
    };
    videoCta: { title: string; backgroundImage: string; videoUrl: string };
    faq: {
      title: string;
      image: string;
      ctaLabel: string;
      ctaPhone: string;
      items: { question: string; answer: string }[];
    };
    stats: {
      backgroundImage: string;
      items: { value: string; label: string }[];
    };
    news: {
      eyebrow: string;
      title: string;
      items: {
        day: string;
        month: string;
        author: string;
        comments: string;
        title: string;
        image: string;
      }[];
    };
    footer: {
      about: string;
      quickLinks: { label: string; href: string }[];
      supportLinks: { label: string; href: string }[];
      address: string;
      phone: string;
      watermark: string;
    };
  };
  haus: {
    brand: { name: string };
    navigation: { label: string; href: string; hasDropdown: boolean }[];
    cta: { label: string; href: string };
    hero: {
      title: string;
      description: string;
      primaryCta: { label: string; href: string };
      secondaryCta: { label: string; href: string };
      backgroundImage: string;
    };
    intro: { text: string };
    categories: { label: string; href: string; image: string }[];
    whyChooseUs: {
      eyebrow: string;
      items: { title: string; description: string }[];
    };
    solutions: {
      title: string;
      backgroundImage: string;
      items: {
        eyebrow: string;
        title: string;
        description: string;
        buttonLabel: string;
        buttonHref: string;
      }[];
    };
    about: {
      eyebrow: string;
      text: string;
      buttonLabel: string;
      buttonHref: string;
      image: string;
    };
    featuredListings: {
      eyebrow: string;
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
    };
    servicesSection: {
      eyebrow: string;
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      items: { icon: string; title: string; description: string }[];
    };
    stats: { value: string; label: string }[];
    teamSection: {
      eyebrow: string;
      title: string;
      description: string;
    };
    ctaBand: {
      title: string;
      description: string;
      primaryCta: { label: string; href: string };
      secondaryCta: { label: string; href: string };
      backgroundImage: string;
    };
    partners: { name: string }[];
    testimonial: {
      title: string;
      quote: string;
      author: string;
    };
    journal: {
      title: string;
      items: {
        title: string;
        excerpt: string;
        href: string;
        image: string;
      }[];
    };
    footer: {
      officeTitle: string;
      addressLines: string[];
      phone: string;
      emailTitle: string;
      email: string;
      newsletterTitle: string;
      emailPlaceholder: string;
      privacyLabel: string;
      subscribeLabel: string;
      copyright: string;
    };
  };
  drimhome: {
    brand: { name: string };
    navigation: { label: string; href: string }[];
    cta: { label: string; href: string };
    hero: {
      title: string;
      description: string;
      buttonLabel: string;
      buttonHref: string;
      backgroundImage: string;
      search: {
        locationLabel: string;
        locations: string[];
        typeLabel: string;
        types: string[];
        priceLabel: string;
        buttonLabel: string;
      };
    };
    advisor: {
      title: string;
      description: string;
      items: { title: string; description: string; href: string }[];
    };
    showcase: {
      title: string;
      description: string;
      items: { number: string; caption: string; image: string }[];
    };
    footer: {
      about: string;
      links: { label: string; href: string }[];
      email: string;
      phone: string;
      copyright: string;
    };
  };
};

export type ThemeId =
  | "template-1"
  | "template-2"
  | "template-3"
  | "template-4"
  | "template-5"
  | "template-6"
  | "template-7";

export const THEMES: { id: ThemeId; name: string; description: string }[] = [
  {
    id: "template-1",
    name: "Snifty Classic",
    description: "Merriweather · navy & red classic",
  },
  {
    id: "template-2",
    name: "Inicio",
    description: "Outfit · cream & orange modern",
  },
  {
    id: "template-3",
    name: "Modern Minimal",
    description: "Bodoni Moda · black & gold luxury",
  },
  {
    id: "template-4",
    name: "Renvia",
    description: "Manrope · coral corporate",
  },
  {
    id: "template-5",
    name: "Homeify",
    description: "Space Grotesk · navy & lime",
  },
  {
    id: "template-6",
    name: "HAUS Group",
    description: "Montserrat · warm geometric",
  },
  {
    id: "template-7",
    name: "DrimHome",
    description: "DM Sans · grayscale modern",
  },
];

/** Change this to switch the default homepage theme */
export const ACTIVE_THEME: ThemeId = "template-1";
