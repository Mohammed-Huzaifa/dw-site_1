import type { FC, ReactNode } from 'react';

// Define proper type for JSON-LD structured data
type JsonLdType = {
  '@context': string;
  '@type': string;
  [key: string]: unknown;
} | {
  '@context': string;
  '@graph': Array<Record<string, unknown>>;
};

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  author?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'profile';
  twitterHandle?: string;
  jsonLd?: JsonLdType;
  children?: ReactNode;
}

export const SEO: FC<SEOProps> = ({
  // Updated default values to DigiWorks AI branding
  title = "DigiWorks AI | The Future of Business",
  description = "Deploy specialized AI Coworkers that integrate seamlessly to launch and scale intelligent automation enterprise-wide. Building streamlined operations with React, TypeScript, Python, and cutting-edge AI technologies.",
  keywords = "DigiWorks AI, AI Automation, Enterprise Solutions, Full-Stack Development, React, TypeScript, Python, Machine Learning, Automation, CTO, AI Coworkers",
  author = "DigiWorks AI", // Changed author name
  image = "https://www.digiworks.ai/og-image.jpg", // Changed image URL
  url = "https://www.digiworks.ai", // Changed URL
  type = "website",
  twitterHandle,
  jsonLd,
  children
}) => {
  // Construct the full title with branding
  // The original check has been modified to use the new default title string
  const fullTitle = title === "DigiWorks AI | The Future of Business"
    ? title 
    // This is the line that was appending the personal name, now it appends the brand name
    : `${title} | DigiWorks AI`; 

  return (
    <>
      {/* React 19 Native Metadata - These will be hoisted to <head> */}
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:site_name" content="DigiWorks AI" /> {/* Changed site name */}
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {twitterHandle && <meta name="twitter:creator" content={twitterHandle} />}
      
      {/* Additional SEO Tags */}
      <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      <link rel="canonical" href={url} />
      
      {/* Structured Data / JSON-LD */}
      {jsonLd && (
        <script 
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}
      
      {children}
    </>
  );
};