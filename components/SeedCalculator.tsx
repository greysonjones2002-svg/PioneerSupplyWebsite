import * as React from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

// Grass seed, lime and starter fertilizer calculator.
// Rates are NC State Extension lawn guidance (cited in the UI), never invented:
//  Tall fescue blend, new lawn: 6 lb per 1,000 sq ft (NC State Extension, Carolina Lawns; NCDA&CS Note 4)
//  Overseeding a thin fescue lawn: 4 lb per 1,000 sq ft (TurfFiles, Fall Renovation Part 2: drop 1 to 2 lb)
//  Fescue and bluegrass blend: 6 lb per 1,000 sq ft (NCDA&CS Soil Fertility Note 4)
//  Kentucky bluegrass: 2 lb per 1,000 sq ft (NCDA&CS Soil Fertility Note 4, 1.5 to 2.0)
//  No soil test: 45 lb ground limestone and 20 lb 10-20-20 per 1,000 sq ft (NC Cooperative Extension, Caldwell County)
// Pasture, hay, slope and food plot rates vary by mix and are handled at the counter.

const EASE = [0.22, 1, 0.36, 1] as const
const MIXES = [
    { id: "fescue-new", name: "Tall fescue blend, new lawn", rate: 6 },
    { id: "fescue-over", name: "Overseed a thin fescue lawn", rate: 4 },
    { id: "fescue-blue", name: "Fescue and bluegrass blend", rate: 6 },
    { id: "bluegrass", name: "Kentucky bluegrass", rate: 2 },
]
const SQFT_PER_ACRE = 43560

interface Props {
    phone: string
    style?: React.CSSProperties
}

function useCount(value: number) {
    const reduce = useReducedMotion()
    const [shown, setShown] = React.useState(value)
    React.useEffect(() => {
        if (reduce) { setShown(value); return }
        let raf = 0
        const from = shown
        const start = performance.now()
        const tick = (t: number) => {
            const k = Math.min(1, (t - start) / 450)
            const e = 1 - Math.pow(1 - k, 4)
            setShown(from + (value - from) * e)
            if (k < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(raf)
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [value, reduce])
    return shown
}

function Stat({ label, value, unit, note }: { label: string; value: number; unit: string; note: string }) {
    const v = useCount(value)
    return (
        <div style={{ display: "flex", flexDirection: "column", gap: 6, padding: "22px 0", borderTop: "1px solid rgba(194,162,122,0.14)" }}>
            <span style={{ fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C2A27A", fontWeight: 600 }}>{label}</span>
            <span style={{ fontFamily: "'Big Shoulders', sans-serif", fontWeight: 800, fontSize: 64, lineHeight: 0.95, color: "#F3F3F1", fontVariantNumeric: "tabular-nums" }}>
                {Math.round(v).toLocaleString("en-US")}
                <span style={{ fontSize: 24, marginLeft: 8, color: "#ABA49B" }}>{unit}</span>
            </span>
            <span style={{ fontSize: 14, color: "#ABA49B", lineHeight: 1.5 }}>{note}</span>
        </div>
    )
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function SeedCalculator({ phone, style }: Props) {
    const [mode, setMode] = React.useState<"sqft" | "lw" | "acres">("lw")
    const [len, setLen] = React.useState("60")
    const [wid, setWid] = React.useState("40")
    const [sq, setSq] = React.useState("2400")
    const [ac, setAc] = React.useState("0.5")
    const [mix, setMix] = React.useState(MIXES[0].id)
    const [soilTest, setSoilTest] = React.useState(false)

    const num = (s: string) => Math.max(0, Number(String(s).replace(/[^0-9.]/g, "")) || 0)
    const area = mode === "lw" ? num(len) * num(wid) : mode === "sqft" ? num(sq) : num(ac) * SQFT_PER_ACRE
    const m = MIXES.find((x) => x.id === mix)!
    const k = area / 1000
    const seed = k * m.rate
    const lime = soilTest ? 0 : k * 45
    const fert = soilTest ? 0 : k * 20

    const ink = "#F3F3F1"
    const field: React.CSSProperties = {
        width: "100%", height: 52, borderRadius: 14, border: "1px solid rgba(194,162,122,0.18)", background: "rgba(194,162,122,0.05)",
        color: ink, padding: "0 16px", fontSize: 17, fontFamily: "inherit", fontVariantNumeric: "tabular-nums", outline: "none",
    }
    const lab: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 8, fontSize: 14, color: "#ABA49B", flex: 1, minWidth: 140 }
    const tab = (id: typeof mode, t: string) => (
        <button key={id} type="button" onClick={() => setMode(id)} aria-pressed={mode === id}
            style={{ position: "relative", height: 44, padding: "0 18px", borderRadius: 999, border: 0, cursor: "pointer", background: "transparent", color: mode === id ? "#141110" : "#C2A27A", fontSize: 14, fontWeight: 600, fontFamily: "inherit" }}>
            {mode === id && <motion.span layoutId="seedtab" transition={{ type: "spring", stiffness: 420, damping: 36 }} style={{ position: "absolute", inset: 0, borderRadius: 999, background: "#C2A27A" }} />}
            <span style={{ position: "relative" }}>{t}</span>
        </button>
    )

    return (
        <div style={{ ...style, display: "flex", flexWrap: "wrap", gap: 40, fontFamily: "'Schibsted Grotesk', sans-serif", color: ink }}>
            <div style={{ flex: "1 1 360px", display: "flex", flexDirection: "column", gap: 22 }}>
                <div role="group" aria-label="How to measure" style={{ display: "inline-flex", alignSelf: "flex-start", gap: 4, padding: 4, borderRadius: 999, border: "1px solid rgba(194,162,122,0.14)", flexWrap: "wrap" }}>
                    {tab("lw", "Length × width")}{tab("sqft", "Square feet")}{tab("acres", "Acres")}
                </div>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={mode} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25, ease: EASE }} style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                        {mode === "lw" && (<>
                            <label style={lab}>Length (feet)<input inputMode="decimal" style={field} value={len} onChange={(e) => setLen(e.target.value)} /></label>
                            <label style={lab}>Width (feet)<input inputMode="decimal" style={field} value={wid} onChange={(e) => setWid(e.target.value)} /></label>
                        </>)}
                        {mode === "sqft" && <label style={lab}>Area (square feet)<input inputMode="decimal" style={field} value={sq} onChange={(e) => setSq(e.target.value)} /></label>}
                        {mode === "acres" && <label style={lab}>Area (acres)<input inputMode="decimal" style={field} value={ac} onChange={(e) => setAc(e.target.value)} /></label>}
                    </motion.div>
                </AnimatePresence>
                <label style={lab}>What are you planting?
                    <select value={mix} onChange={(e) => setMix(e.target.value)} style={{ ...field, appearance: "none", cursor: "pointer" }}>
                        {MIXES.map((x) => <option key={x.id} value={x.id} style={{ color: "#141110" }}>{x.name} ({x.rate} lb per 1,000 sq ft)</option>)}
                    </select>
                </label>
                <label style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 15, color: "#C2A27A", cursor: "pointer", minHeight: 44 }}>
                    <input type="checkbox" checked={soilTest} onChange={(e) => setSoilTest(e.target.checked)} style={{ width: 20, height: 20, accentColor: "#C2A27A" }} />
                    I have a soil test (use its lime and fertilizer numbers instead)
                </label>
                <p style={{ margin: 0, fontSize: 13, lineHeight: 1.6, color: "#ABA49B" }}>
                    Starting rates from NC State Extension lawn guidance. Pasture, hay, slope and food plot mixes vary by blend, so call those in and Jr will work it out with you.
                </p>
            </div>
            <div aria-live="polite" style={{ flex: "1 1 320px", display: "flex", flexDirection: "column" }}>
                <span style={{ fontSize: 15, color: "#ABA49B", paddingBottom: 8, fontVariantNumeric: "tabular-nums" }}>{Math.round(area).toLocaleString("en-US")} square feet</span>
                <Stat label="Grass seed" value={seed} unit="lb" note={`${m.name} at ${m.rate} lb per 1,000 sq ft`} />
                {!soilTest && <Stat label="Ground limestone" value={lime} unit="lb" note="45 lb per 1,000 sq ft when you have no soil test" />}
                {!soilTest && <Stat label="Starter fertilizer" value={fert} unit="lb" note="20 lb of 10-20-20 per 1,000 sq ft when you have no soil test" />}
                <a href={`tel:${phone.replace(/[^0-9+]/g, "")}`} style={{ marginTop: 20, display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 10, height: 52, borderRadius: 999, background: "#C2A27A", color: "#141110", fontWeight: 600, fontSize: 15, textDecoration: "none" }}>
                    Call it in to have it ready: {phone}
                </a>
            </div>
        </div>
    )
}

addPropertyControls(SeedCalculator, {
    phone: { type: ControlType.String, title: "Phone", defaultValue: "(828) 452-1197" },
})
