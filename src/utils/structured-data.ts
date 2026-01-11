export const getPersonStructuredData = () => ({
    "@context": "https://schema.org",
    "@type": "Organization", // Changed type from Person to Organization
    "name": "DigiWorks AI",
    "url": "https://www.digiworks.ai",
    "logo": "https://www.digiworks.ai/logo.png", // Added logo for Organization
    "sameAs": [
      "https://www.linkedin.com/company/digiworks-ai", // Placeholder LinkedIn
      "https://github.com/digiworks-ai" // Placeholder GitHub
    ],
    "description": "Deploy specialized AI Coworkers that integrate seamlessly to launch and scale intelligent automation enterprise-wide.",
    "founder": { // Retained a structure to acknowledge the founder, if needed
        "@type": "Person",
        "name": "Stavros Symeonidis"
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "Machine Learning",
      "Full-Stack Development",
      "React",
      "TypeScript",
      "Python",
      "Enterprise Architecture"
    ]
  });
  
  export const getWebSiteStructuredData = () => ({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "DigiWorks AI | The Future of Business",
    "url": "https://www.digiworks.ai",
    "description": "Deploy specialized AI Coworkers that integrate seamlessly to launch and scale intelligent automation enterprise-wide.",
    "publisher": { // Changed publisher to the Organization
      "@type": "Organization",
      "name": "DigiWorks AI"
    },
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": "https://www.digiworks.ai/?search={search_term_string}" // Updated URL
      },
      "query-input": "required name=search_term_string"
    }
  });
  
  export const getServiceStructuredData = () => ({
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "AI Automation & Enterprise Software Development", // Updated service type
    "provider": { // Changed provider to the Organization
      "@type": "Organization",
      "name": "DigiWorks AI"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Global"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "AI Automation Services", // Updated catalog name
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "AI Process Automation",
            "description": "Build custom LLM solutions and workflows to eliminate repetitive tasks"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "API Integration Solutions",
            "description": "Connect your systems seamlessly—from Xero to Shopify"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Intelligence Dashboards",
            "description": "Transform scattered data into actionable insights"
          }
        },
        {
            "@type": "Offer", 
            "itemOffered": {
                "@type": "Service",
                "name": "Predictive Analytics Models", 
                "description": "Forecast cash flow and business trends using machine learning on your Xero and CRM data"
            }
        }
      ]
    }
  });
  
  export const getCaseStudyStructuredData = (caseStudy: {
    title: string;
    description: string;
    image: string;
    url: string;
    datePublished: string;
  }) => ({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": caseStudy.title,
    "description": caseStudy.description,
    "image": caseStudy.image,
    "url": caseStudy.url,
    "datePublished": caseStudy.datePublished,
    "author": { // Changed author to the Organization
      "@type": "Organization",
      "name": "DigiWorks AI"
    },
    "publisher": { // Changed publisher to the Organization
      "@type": "Organization",
      "name": "DigiWorks AI"
    }
  });