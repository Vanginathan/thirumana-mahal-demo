import { Helmet } from "react-helmet-async";

interface SEOSchemaProps {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
}

const SEOSchema = ({
    title = "Thirumana Mahal - Premium Wedding Hall in Kallakurichi",
    description = "Kallakurichi's most elegant wedding venue with world-class facilities, spacious halls, and personalized service for 500-1000 guests.",
    image = "/og-image.jpg",
    url = "https://thirumanamaha.com"
}: SEOSchemaProps) => {
    const schema = {
        "@context": "https://schema.org",
        "@type": "WeddingVenue",
        "name": "Thirumana Mahal",
        "description": description,
        "url": url,
        "image": image,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Main Road",
            "addressLocality": "Kallakurichi",
            "addressRegion": "Tamil Nadu",
            "postalCode": "606202",
            "addressCountry": "IN"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": "11.7401",
            "longitude": "78.9597"
        },
        "telephone": "+91-7708201511",
        "priceRange": "₹25,000 - ₹60,000",
        "openingHours": "Mo,Tu,We,Th,Fr,Sa,Su 09:00-20:00",
        "amenityFeature": [
            {
                "@type": "LocationFeatureSpecification",
                "name": "Parking",
                "value": true
            },
            {
                "@type": "LocationFeatureSpecification",
                "name": "Air Conditioning",
                "value": true
            }
        ],
        "maximumAttendeeCapacity": 1000
    };

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />
            <link rel="canonical" href={url} />

            {/* Open Graph */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={url} />
            <meta property="twitter:title" content={title} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content={image} />

            {/* Schema.org */}
            <script type="application/ld+json">
                {JSON.stringify(schema)}
            </script>
        </Helmet>
    );
};

export default SEOSchema;