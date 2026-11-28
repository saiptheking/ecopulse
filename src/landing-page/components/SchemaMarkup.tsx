const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "SoftwareApplication",
      "@id": "https://ecopulse.dev", // 🔥 → ecopulse real URL
      name: "EcoPulse", // 🔥 → "Eco Pulse"
      description: "A gamified student-centered eco-rewards platform", // 🔥 → real pitch
      url: "https://ecopulse.dev", // 🔥
      applicationCategory: "BusinessApplication", // 🔥 → "LifestyleApplication"?
      operatingSystem: "Cross-platform",
      image: "https://ecopulse.dev/public-banner.webp", // 🔥
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://ecopulse.dev/#website", // 🔥
      url: "https://ecopulse.dev", // 🔥
      name: "Eco Pulse", // 🔥 → "Eco Pulse"
      description: "A gamified student-centered eco-rewards platform", // 🔥
    },
  ],
};

export function SchemaMarkup() {
  // JSON.stringify = turn the object into a JSON string for the script tag:
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>;
}