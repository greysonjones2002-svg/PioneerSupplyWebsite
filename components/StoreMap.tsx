import { addPropertyControls, ControlType } from "framer"

/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight fixed
 */
export default function StoreMap(props) {
    const { query, title, radius } = props
    const src = "https://www.google.com/maps?q=" + encodeURIComponent(query) + "&z=15&output=embed"
    return (
        <div style={{ width: "100%", height: "100%", borderRadius: radius, overflow: "hidden", background: "#1E1A18" }}>
            <iframe title={title} src={src} width="100%" height="100%" style={{ border: 0, display: "block", filter: "grayscale(0.25) contrast(1.05)" }} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
    )
}

StoreMap.defaultProps = { query: "Pioneer Supply, 970 Brown Ave, Waynesville, NC 28786", title: "Map to Pioneer Supply, 970 Brown Ave, Waynesville NC", radius: 24 }

addPropertyControls(StoreMap, {
    query: { type: ControlType.String, title: "Place" },
    title: { type: ControlType.String, title: "Title" },
    radius: { type: ControlType.Number, title: "Radius", min: 0, max: 48 },
})
