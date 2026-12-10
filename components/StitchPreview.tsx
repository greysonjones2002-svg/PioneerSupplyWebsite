import * as React from "react"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

// Embroidery preview: a jacket chest panel in duck canvas where a running stitch
// sews the logo on as it scrolls into view. Customers can drop their own logo in
// to see it on the chest before they send the quote. Nothing uploads anywhere:
// the file stays in the browser.

const EASE = [0.22, 1, 0.36, 1] as const

interface Props {
    text: string
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function StitchPreview({ text, style }: Props) {
    const ref = React.useRef<HTMLDivElement>(null)
    const inView = useInView(ref, { once: true, amount: 0.4 })
    const reduce = useReducedMotion()
    const [logo, setLogo] = React.useState<string | null>(null)
    React.useEffect(() => () => { if (logo) URL.revokeObjectURL(logo) }, [logo])
    const draw = reduce ? 1 : inView ? 1 : 0

    return (
        <div ref={ref} style={{ ...style, display: "flex", flexDirection: "column", gap: 18, fontFamily: "'Schibsted Grotesk', sans-serif" }}>
            <div style={{ position: "relative", aspectRatio: "4 / 3", borderRadius: 24, overflow: "hidden", background: "#8A5A2B",
                backgroundImage: "repeating-linear-gradient(45deg, rgba(0,0,0,0.06) 0 2px, transparent 2px 6px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 6px)" }}>
                {/* placket and collar seams */}
                <svg viewBox="0 0 400 300" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
                    <path d="M200 0 V300" stroke="#5E3B1B" strokeWidth="6" />
                    <path d="M196 0 V300 M204 0 V300" stroke="#C8955B" strokeWidth="1" strokeDasharray="4 4" opacity="0.7" />
                    <path d="M120 0 Q200 60 280 0" fill="none" stroke="#5E3B1B" strokeWidth="5" />
                    {[60, 130, 200, 270].map((y) => <circle key={y} cx="212" cy={y} r="5" fill="#2A1A0C" />)}
                </svg>
                {/* chest patch */}
                <div style={{ position: "absolute", left: "8%", top: "30%", width: "34%", aspectRatio: "1.6 / 1", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <svg viewBox="0 0 160 100" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} aria-hidden="true">
                        <motion.rect x="4" y="4" width="152" height="92" rx="14" fill="none" stroke="#C2A27A" strokeWidth="2" strokeDasharray="5 4"
                            initial={{ pathLength: 0 }} animate={{ pathLength: draw }} transition={{ duration: 1.4, ease: EASE }} />
                    </svg>
                    {logo ? (
                        <motion.img src={logo} alt="Your logo preview" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }}
                            style={{ maxWidth: "76%", maxHeight: "70%", objectFit: "contain", filter: "drop-shadow(0 1px 0 rgba(0,0,0,0.35))" }} />
                    ) : (
                        <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: draw, y: 0 }} transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
                            style={{ fontFamily: "'Big Shoulders', sans-serif", fontWeight: 800, fontSize: "clamp(18px, 3.4vw, 34px)", color: "#C2A27A", letterSpacing: "0.02em", textShadow: "0 1px 0 rgba(0,0,0,0.4)" }}>
                            {text}
                        </motion.span>
                    )}
                </div>
            </div>
            <label style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: 10, minHeight: 44, padding: "0 18px", borderRadius: 999, border: "1px solid rgba(194,162,122,0.2)", color: "#C2A27A", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                <input type="file" accept="image/png,image/jpeg,image/svg+xml" style={{ position: "absolute", width: 1, height: 1, opacity: 0 }}
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) setLogo(URL.createObjectURL(f)) }} />
                Try your logo on the chest
            </label>
        </div>
    )
}

addPropertyControls(StitchPreview, {
    text: { type: ControlType.String, title: "Sample text", defaultValue: "YOUR CREW" },
})
