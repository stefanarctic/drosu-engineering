import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'product';
  author?: string;
  publishedTime?: string;
  modifiedTime?: string;
  section?: string;
  tags?: string[];
  isLocalBusiness?: boolean;
  // Product schema props
  productSchema?: {
    name: string;
    description: string;
    image?: string[];
    price?: string;
    priceCurrency?: string;
    availability?: string;
    brand?: string;
    sku?: string;
    aggregateRating?: {
      ratingValue: number;
      reviewCount: number;
    };
  };
  // Service schema props
  serviceSchema?: {
    name: string;
    description: string;
    serviceType?: string;
    areaServed?: string;
    provider?: {
      name: string;
      telephone?: string;
    };
  };
  // FAQ schema props
  faqSchema?: Array<{
    question: string;
    answer: string;
  }>;
  // Breadcrumb props
  breadcrumbs?: Array<{
    name: string;
    url: string;
  }>;
}

const SEO: React.FC<SEOProps> = ({
  title = "DROSU Engineering - Performance Workshop | Modifications & Tuning",
  description = "Performance modifications and vehicle tuning. Motorsport experience, dyno-verified builds, and custom race projects.",
  keywords = "performance modifications, car tuning, engine optimization, sport suspension, drosu engineering",
  image = "https://www.drosuengineering.com/og-image.jpg",
  url = "https://www.drosuengineering.com",
  type = "website",
  author = "DROSU Engineering",
  publishedTime,
  modifiedTime,
  section,
  tags = [],
  isLocalBusiness = true,
  productSchema,
  serviceSchema,
  faqSchema,
  breadcrumbs
}) => {
  const siteName = "DROSU Engineering";
  const fullTitle = title.includes(siteName) ? title : `${title} | ${siteName}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={author} />
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Canonical URL */}
      <link rel="canonical" href={url} />
      
      {/* Open Graph / Facebook */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content={siteName} />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={url} />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Additional Meta Tags */}
      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {section && <meta property="article:section" content={section} />}
      {author && <meta property="article:author" content={author} />}
      {tags.map((tag, index) => (
        <meta key={index} property="article:tag" content={tag} />
      ))}
      
      {/* Local Business Schema */}
      {isLocalBusiness && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "AutoRepair",
            "name": "DROSU Engineering",
            "description": "Performance modifications and vehicle tuning",
            "url": "https://www.drosuengineering.com",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                "opens": "09:00",
                "closes": "18:00"
              },
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": "Saturday",
                "opens": "09:00",
                "closes": "14:00"
              }
            ],
            "priceRange": "$$",
            "currenciesAccepted": "RON, EUR",
            "paymentAccepted": "Cash, Credit Card, Bank Transfer",
            "areaServed": {
              "@type": "Country",
              "name": "Romania"
            },
            "serviceArea": {
              "@type": "Country",
              "name": "Romania"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Automotive services",
              "itemListElement": [
                
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Performance modifications",
                    "description": "Upgrades for stronger, more reliable performance"
                  }
                },
                
              ]
            },
            "sameAs": [
              "https://www.facebook.com/drosuengineering",
              "https://www.instagram.com/drosuengineering"
            ],
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.drosuengineering.com/src/assets/drosu-logo.png"
            },
            "image": "https://www.drosuengineering.com/src/assets/workshop-interior.jpg",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.8",
              "reviewCount": "127"
            }
          })}
        </script>
      )}
      
      {/* Organization Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "DROSU Engineering",
          "url": "https://www.drosuengineering.com",
          "logo": "https://www.drosuengineering.com/src/assets/drosu-logo.png",
          "description": "Performance modifications and vehicle tuning",
          "foundingDate": "2014",
          "numberOfEmployees": "5-10",
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "availableLanguage": ["English", "Romanian"]
          }
        })}
      </script>
      
      {/* WebPage Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "headline": fullTitle,
          "description": description,
          "image": image,
          "url": url,
          "author": {
            "@type": "Organization",
            "name": author
          },
          "publisher": {
            "@type": "Organization",
            "name": siteName,
            "logo": {
              "@type": "ImageObject",
              "url": "https://www.drosuengineering.com/src/assets/drosu-logo.png"
            }
          },
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": url
          },
          "datePublished": publishedTime,
          "dateModified": modifiedTime || publishedTime,
          "keywords": keywords,
          "inLanguage": "en-US"
        })}
      </script>

      {/* Product Schema */}
      {productSchema && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": productSchema.name,
            "description": productSchema.description,
            "image": productSchema.image || [image],
            "brand": {
              "@type": "Brand",
              "name": productSchema.brand || "DROSU Engineering"
            },
            "offers": {
              "@type": "Offer",
              "url": url,
              "priceCurrency": productSchema.priceCurrency || "RON",
              "price": productSchema.price,
              "availability": productSchema.availability || "https://schema.org/InStock",
              "seller": {
                "@type": "Organization",
                "name": "DROSU Engineering"
              }
            },
            ...(productSchema.aggregateRating && {
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": productSchema.aggregateRating.ratingValue,
                "reviewCount": productSchema.aggregateRating.reviewCount
              }
            }),
            ...(productSchema.sku && { "sku": productSchema.sku })
          })}
        </script>
      )}

      {/* Service Schema */}
      {serviceSchema && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "name": serviceSchema.name,
            "description": serviceSchema.description,
            "serviceType": serviceSchema.serviceType,
            "provider": {
              "@type": "LocalBusiness",
              "name": serviceSchema.provider?.name || "DROSU Engineering"
            },
            "areaServed": {
              "@type": serviceSchema.areaServed === "Country" ? "Country" : "City",
              "name": serviceSchema.areaServed || "Râmnicu Vâlcea"
            }
          })}
        </script>
      )}

      {/* FAQ Schema */}
      {faqSchema && faqSchema.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": faqSchema.map(faq => ({
              "@type": "Question",
              "name": faq.question,
              "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
              }
            }))
          })}
        </script>
      )}

      {/* Breadcrumb Schema */}
      {breadcrumbs && breadcrumbs.length > 0 && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": breadcrumbs.map((crumb, index) => ({
              "@type": "ListItem",
              "position": index + 1,
              "name": crumb.name,
              "item": crumb.url
            }))
          })}
        </script>
      )}
    </Helmet>
  );
};

export default SEO;
