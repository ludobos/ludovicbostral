// JSON-LD de la page Fiction : recueil, podcast et nouvelle primée.
// Le prix (award) est porté par la nouvelle « Lume-saudade » seule, jamais par le recueil.
const person = { "@id": "https://www.bostral.com/#person" };

export function getFictionLd(lang: 'fr' | 'en') {
  const pageUrl = lang === 'fr' ? 'https://www.bostral.com/fiction/' : 'https://www.bostral.com/en/fiction/';
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#page`,
        url: pageUrl,
        inLanguage: lang,
        isPartOf: { "@id": "https://www.bostral.com/#website" },
        about: person,
        hasPart: [
          { "@id": "https://www.bostral.com/fiction/#bienvenue-a-kinza" },
          { "@id": "https://www.bostral.com/fiction/#podcast" },
          { "@id": "https://www.bostral.com/fiction/#lume-saudade" }
        ]
      },
      {
        "@type": "Book",
        "@id": "https://www.bostral.com/fiction/#bienvenue-a-kinza",
        name: "Bienvenue à Kinza !",
        genre: "Recueil de nouvelles",
        inLanguage: "fr",
        author: person,
        url: "https://kinzaverse.com/bienvenue-a-kinza",
        sameAs: ["https://www.wikidata.org/wiki/Q142283784"],
        workExample: [
          {
            "@type": "Book",
            bookFormat: "https://schema.org/Paperback",
            numberOfPages: 128,
            isbn: "9798145645491",
            datePublished: "2026-11-24",
            url: "https://www.amazon.fr/dp/B0HSSW8X7B",
            offers: { "@type": "Offer", price: "7.99", priceCurrency: "EUR", url: "https://www.amazon.fr/dp/B0HSSW8X7B" }
          },
          {
            "@type": "Book",
            bookFormat: "https://schema.org/EBook",
            datePublished: "2026-11-23",
            url: "https://www.amazon.fr/dp/B0HSQHRV5D",
            offers: { "@type": "Offer", price: "2.99", priceCurrency: "EUR", url: "https://www.amazon.fr/dp/B0HSQHRV5D" }
          }
        ]
      },
      {
        "@type": "PodcastSeries",
        "@id": "https://www.bostral.com/fiction/#podcast",
        name: "Bienvenue à Kinza",
        description: "Les nouvelles du recueil Bienvenue à Kinza !, lues par la voix de Ludovic Bostral recréée par IA.",
        inLanguage: "fr",
        author: person,
        url: "https://kinzaverse.com/podcast",
        sameAs: [
          "https://podcasts.apple.com/fr/podcast/bienvenue-%C3%A0-kinza/id6839502753",
          "https://open.spotify.com/show/1LOQGbYTxa7xmntjiQCiHB",
          "https://www.youtube.com/@Kinza-verse/podcasts"
        ]
      },
      {
        "@type": "ShortStory",
        "@id": "https://www.bostral.com/fiction/#lume-saudade",
        name: "Lume-saudade",
        inLanguage: "fr",
        author: person,
        award: "Prix Alain le Bussy 2026 (ex æquo)",
        isPartOf: {
          "@type": "PublicationIssue",
          issueNumber: "96",
          datePublished: "2026-10",
          url: "https://galaxiessf.com/produit/gsf-96/",
          isPartOf: { "@type": "Periodical", name: "Galaxies" }
        }
      }
    ]
  };
}
