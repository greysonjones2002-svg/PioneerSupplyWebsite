import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

// Renders JSON-LD for CMS pages. Props bind to CMS fields in Framer, so the
// structured data always matches what the page shows and never drifts.
// Invisible: 1px, aria-hidden.

const ORG_ID = "https://pioneersupplync.com/#store"

interface Props {
    kind: "Service" | "Brand" | "Article" | "Guide"
    name: string
    description: string
    path: string
    section: string
    sectionPath: string
    image?: { src?: string } | string
    date?: string
    style?: React.CSSProperties
}

function src(img: Props["image"]) {
    if (!img) return undefined
    return typeof img === "string" ? img : img.src
}

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight any
 */
export default function SchemaJsonLd(props: Props) {
    const { kind, name, description, path, section, sectionPath, image, date, style } = props
    const site = "https://pioneersupplync.com"
    const url = site + (path || "")
    const crumbs = {
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
            { "@type": "ListItem", position: 2, name: section, item: site + sectionPath },
            { "@type": "ListItem", position: 3, name, item: url },
        ],
    }
    let main: Record<string, unknown>
    if (kind === "Article" || kind === "Guide") {
        main = {
            "@type": "Article",
            headline: name,
            description,
            image: src(image),
            datePublished: date,
            dateModified: date,
            mainEntityOfPage: url,
            author: { "@id": ORG_ID },
            publisher: { "@id": ORG_ID },
        }
    } else if (kind === "Brand") {
        main = {
            "@type": "Brand",
            name,
            description,
            logo: src(image),
            url,
        }
    } else {
        main = {
            "@type": "Service",
            name,
            serviceType: name,
            description,
            image: src(image),
            url,
            provider: { "@id": ORG_ID },
            areaServed: [
                { "@type": "AdministrativeArea", name: "Haywood County, NC" },
                { "@type": "AdministrativeArea", name: "Western North Carolina" },
            ],
            hasOfferCatalog: {
                "@type": "OfferCatalog",
                name,
                itemListElement: [{ "@type": "Offer", itemOffered: { "@type": "Product", name }, seller: { "@id": ORG_ID } }],
            },
        }
    }
    const data = { "@context": "https://schema.org", "@graph": [main, crumbs] }
    return (
        <div aria-hidden="true" style={{ ...style, width: 1, height: 1, overflow: "hidden", opacity: 0, pointerEvents: "none" }}>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
        </div>
    )
}

addPropertyControls(SchemaJsonLd, {
    kind: { type: ControlType.Enum, title: "Kind", options: ["Service", "Brand", "Article", "Guide"], defaultValue: "Service" },
    name: { type: ControlType.String, title: "Name", defaultValue: "Grass seed" },
    description: { type: ControlType.String, title: "Description", displayTextArea: true, defaultValue: "" },
    path: { type: ControlType.String, title: "Path", defaultValue: "/yard/grass-seed" },
    section: { type: ControlType.String, title: "Section", defaultValue: "The Yard" },
    sectionPath: { type: ControlType.String, title: "Section path", defaultValue: "/yard" },
    image: { type: ControlType.ResponsiveImage, title: "Image" },
    date: { type: ControlType.String, title: "Date", defaultValue: "" },
})
