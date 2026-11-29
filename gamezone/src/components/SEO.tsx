import { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface SEOData {
  title: string;
  description: string;
  robots: string;
}

const seoPages: Record<string, SEOData> = {
  "/": {
    title: "GAMEZONE | Gaming Store & Video Games",
    description:
      "Discover premium gaming accessories, keyboards, mice, headphones, monitors and popular video games at GAMEZONE.",
    robots: "index, follow",
  },

  "/products": {
    title: "Gaming Accessories & PC Gear | GAMEZONE",
    description:
      "Explore gaming keyboards, mice, headphones and monitors. Find gaming accessories and upgrade your setup at GAMEZONE.",
    robots: "index, follow",
  },

  "/games": {
    title: "Buy Popular Video Games | GAMEZONE",
    description:
      "Discover popular PC, PlayStation and Xbox video games. Explore action, RPG and adventure games at GAMEZONE.",
    robots: "index, follow",
  },

  "/checkout": {
    title: "Checkout | GAMEZONE",
    description:
      "Complete your GAMEZONE order securely and review your shopping details.",
    robots: "noindex, nofollow",
  },
};

function updateMetaTag(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }

  meta.content = content;
}

function SEO() {
  const location = useLocation();

  useEffect(() => {
    const page = seoPages[location.pathname];

    const seoData: SEOData = page ?? {
      title: "Page Not Found | GAMEZONE",
      description:
        "The requested page could not be found. Visit GAMEZONE to explore gaming products and video games.",
      robots: "noindex, nofollow",
    };

    // PAGE TITLE
    document.title = seoData.title;

    // BASIC SEO
    updateMetaTag("name", "description", seoData.description);
    updateMetaTag("name", "robots", seoData.robots);

    // OPEN GRAPH
    updateMetaTag("property", "og:type", "website");
    updateMetaTag("property", "og:site_name", "GAMEZONE");
    updateMetaTag("property", "og:title", seoData.title);
    updateMetaTag("property", "og:description", seoData.description);

    // TWITTER / X
    updateMetaTag("name", "twitter:card", "summary");
    updateMetaTag("name", "twitter:title", seoData.title);
    updateMetaTag("name", "twitter:description", seoData.description);
  }, [location.pathname]);

  return null;
}

export default SEO;
