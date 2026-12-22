import { SITE_URL, canonicalUrl } from "./site";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const organization = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "Your Service VA",
  alternateName: "YourServiceVA",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/img/logo.webp`,
  description:
    "Your Service VA connects growing companies with trained, vetted virtual assistants for administrative, sales, customer support, lead generation, and operational roles.",
  sameAs: [
    "https://www.facebook.com/profile.php?id=61556250137883",
    "https://www.instagram.com/your_serviceva",
    "https://www.linkedin.com/company/your-service-va/",
  ],
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    ...organization,
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "Your Service VA",
    url: `${SITE_URL}/`,
    inLanguage: "en-US",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

interface ServiceSchemaInput {
  name: string;
  serviceType: string;
  description: string;
  path: string;
}

export function serviceSchema({ name, serviceType, description, path }: ServiceSchemaInput) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: canonicalUrl(path),
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: organization.name,
      url: organization.url,
      logo: organization.logo,
    },
  };
}

interface FAQInput {
  questions: { question: string; answer: string }[];
}

export function faqSchema({ questions }: FAQInput) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
