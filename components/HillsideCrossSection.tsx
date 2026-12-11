import * as React from "react"
import { motion, useScroll, useTransform, useSpring, useReducedMotion, MotionValue } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

// The Yard explained in one scroll: a cross section of a Haywood County hillside.
// Seed falls, hydroseed slurry sprays, an erosion blanket rolls out, grass comes up through it,
// then the cut deepens to show a Lane culvert under the driveway and an Infiltrator chamber
// in the septic field. Each layer is a labeled link to its product line.
// Pure SVG and framer-motion: no WebGL, about 10 KB, works on every phone.

const EASE = [0.22, 1, 0.36, 1] as const
const W = 1200
const H = 720

interface Props {
    style?: React.CSSProperties
}

function useStage(p: MotionValue<number>, a: number, b: number) {
    return useTransform(p, [a, b], [0, 1], { clamp: true })
}

const STEPS = [
    { at: 0.08, title: "Seed", body: "Fescue and slope mixes by the pound or the pallet.", href: "/yard/grass-seed" },
    { at: 0.24, title: "Hydroseed", body: "Bowie units, mulch and tackifier that hold seed on a grade.", href: "/yard/hydroseeding" },
    { at: 0.4, title: "Erosion control", body: "Silt fence and blankets until the roots take over.", href: "/yard/erosion-control" },
    { at: 0.58, title: "Culvert", body: "Lane metal or plastic under the driveway, sized for the ditch.", href: "/yard/culvert-and-drainage-pipe" },
    { at: 0.76, title: "Septic", body: "Infiltrator chambers in the drain field.", href: "/yard/septic-supplies" },
]

function Seed({ p, x, d, size, gy }: { p: MotionValue<number>; x: number; d: number; size: number; gy: number }) {
    const y = useTransform(p, [d, Math.min(1, d + 0.6)], [80, gy - 6])
    const o = useTransform(p, [d, d + 0.05, 0.98, 1], [0, 1, 1, 0])
    return <motion.ellipse cx={x} rx={size * 0.6} ry={size} fill="#C8A86A" style={{ y, opacity: o }} />
}

export default function HillsideCrossSection({ style }: Props) {
    const ref = React.useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] })
    const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 })

    const seed = useStage(p, 0.04, 0.2)
    const spray = useStage(p, 0.2, 0.36)
    const blanket = useStage(p, 0.36, 0.5)
    const grass = useStage(p, 0.46, 0.6)
    const dig = useStage(p, 0.56, 0.72)
    const septic = useStage(p, 0.74, 0.9)

    const blanketW = useTransform(blanket, [0, 1], [0, 760])
    const grassH = useTransform(grass, [0, 1], [0, 1])
    const sprayOpacity = useTransform(spray, [0, 0.15, 0.85, 1], [0, 1, 1, 0.25])
    const cutY = useTransform(dig, [0, 1], [0, -60])
    const pipeX = useTransform(dig, [0, 1], [-260, 0])
    const chamberY = useTransform(septic, [0, 1], [40, 0])
    const activeIdx = useTransform(p, (v) => STEPS.reduce((acc, s, i) => (v >= s.at ? i : acc), 0))
    const [active, setActive] = React.useState(0)
    React.useEffect(() => activeIdx.on("change", (v) => setActive(v)), [activeIdx])

    const seeds = React.useMemo(() => Array.from({ length: 46 }, (_, i) => ({ x: 260 + ((i * 97) % 640), d: (i % 7) * 0.05, s: 3 + (i % 3) })), [])
    const blades = React.useMemo(() => Array.from({ length: 120 }, (_, i) => ({ x: 220 + i * 6.3, h: 10 + ((i * 37) % 16), r: ((i * 13) % 9) - 4 })), [])

    // ground line: a slope falling left to right, flattening at the driveway
    const groundY = (x: number) => (x < 980 ? 250 + (x - 200) * 0.18 : 250 + 780 * 0.18)

    if (reduce) {
        return (
            <div style={{ ...style, display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", fontFamily: "'Schibsted Grotesk', sans-serif" }}>
                {STEPS.map((s) => (
                    <a key={s.title} href={s.href} style={{ padding: 20, borderRadius: 20, border: "1px solid rgba(194,162,122,0.14)", color: "#F3F3F1", textDecoration: "none" }}>
                        <div style={{ fontFamily: "'Big Shoulders', sans-serif", fontSize: 28, fontWeight: 800 }}>{s.title}</div>
                        <div style={{ color: "#ABA49B", fontSize: 15, lineHeight: 1.5 }}>{s.body}</div>
                    </a>
                ))}
            </div>
        )
    }

    return (
        <div ref={ref} style={{ ...style, position: "relative", height: "420vh" }}>
            <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                <div style={{ position: "relative", width: "100%", maxWidth: 1240, padding: "0 24px", display: "flex", flexDirection: "column", gap: 24 }}>
                    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Cross section of a mountain lot: seed, hydroseed, erosion blanket, grass, a culvert under the driveway and a septic chamber" style={{ width: "100%", height: "auto", display: "block" }}>
                        <defs>
                            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1E1A18" /><stop offset="1" stopColor="#141110" /></linearGradient>
                            <linearGradient id="clay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A4A2B" /><stop offset="1" stopColor="#5A2E1C" /></linearGradient>
                            <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3A3330" /><stop offset="1" stopColor="#231E1C" /></linearGradient>
                            <pattern id="straw" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="10" height="10" fill="#C8A86A" /><line x1="0" y1="0" x2="0" y2="10" stroke="#9F8248" strokeWidth="3" /></pattern>
                        </defs>
                        <rect width={W} height={H} fill="url(#sky)" />
                        {/* ridgelines */}
                        <path d="M0 210 L140 150 L260 190 L380 120 L520 180 L660 110 L800 170 L940 130 L1080 175 L1200 140 L1200 300 L0 300Z" fill="#221D1B" />
                        <path d="M0 240 L180 200 L330 230 L470 190 L640 235 L820 200 L1000 236 L1200 210 L1200 320 L0 320Z" fill="#2A2421" />
                        {/* soil body */}
                        <motion.g style={{ y: cutY }}>
                            <path d={`M0 ${groundY(200)} L200 ${groundY(200)} L980 ${groundY(980)} L1200 ${groundY(980)} L1200 ${H + 80} L0 ${H + 80}Z`} fill="url(#clay)" />
                            <path d={`M0 ${groundY(200) + 150} L1200 ${groundY(980) + 150} L1200 ${H + 80} L0 ${H + 80}Z`} fill="url(#rock)" opacity="0.9" />
                            {/* driveway */}
                            <rect x="980" y={groundY(980) - 6} width="220" height="12" fill="#57514B" />
                            {/* culvert */}
                            <motion.g style={{ x: pipeX, opacity: dig }}>
                                <rect x="700" y={groundY(980) + 18} width="500" height="56" rx="28" fill="#0E0C0B" />
                                {Array.from({ length: 16 }).map((_, i) => <rect key={i} x={712 + i * 30} y={groundY(980) + 18} width="10" height="56" fill="#26211F" />)}
                                <ellipse cx="700" cy={groundY(980) + 46} rx="18" ry="28" fill="#000" stroke="#3A3330" strokeWidth="3" />
                            </motion.g>
                            {/* septic chambers */}
                            <motion.g style={{ y: chamberY, opacity: septic }}>
                                {[0, 1, 2].map((i) => (
                                    <g key={i} transform={`translate(${300 + i * 150} ${groundY(300 + i * 150) + 70})`}>
                                        <path d="M0 40 Q 0 0 60 0 Q 120 0 120 40 Z" fill="#141110" stroke="#ABA49B" strokeWidth="2" />
                                        {[18, 38, 58, 78, 98].map((x) => <line key={x} x1={x} y1="8" x2={x} y2="40" stroke="#57514B" strokeWidth="2" />)}
                                    </g>
                                ))}
                                <rect x="290" y={groundY(300) + 108} width="440" height="10" fill="#A6A29A" opacity="0.5" />
                            </motion.g>
                        </motion.g>
                        {/* hydroseed slurry */}
                        <motion.path d={`M200 ${groundY(200) - 4} L980 ${groundY(980) - 4}`} stroke="#3F7A3A" strokeWidth="14" strokeLinecap="round" fill="none" style={{ pathLength: spray, opacity: sprayOpacity }} />
                        {/* erosion blanket rolling out */}
                        <motion.rect x="220" y={0} height="10" fill="url(#straw)" style={{ width: blanketW, y: groundY(220) - 10, rotate: 10.2, originX: 0, originY: 0.5 }} />
                        {/* grass */}
                        <motion.g style={{ scaleY: grassH, originY: 1 }}>
                            {blades.map((b, i) => (
                                <line key={i} x1={b.x} y1={groundY(b.x) - 8} x2={b.x + b.r} y2={groundY(b.x) - 8 - b.h} stroke={i % 3 ? "#4E8C3F" : "#6BA34F"} strokeWidth="2.2" strokeLinecap="round" />
                            ))}
                        </motion.g>
                        {/* falling seed */}
                        {seeds.map((s, i) => <Seed key={i} p={seed} x={s.x} d={s.d} size={s.s} gy={groundY(s.x)} />)}
                    </svg>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))", gap: 10, fontFamily: "'Schibsted Grotesk', sans-serif" }}>
                        {STEPS.map((s, i) => (
                            <motion.a key={s.title} href={s.href} animate={{ opacity: i === active ? 1 : 0.42, y: i === active ? 0 : 4 }} transition={{ duration: 0.4, ease: EASE }}
                                style={{ display: "flex", flexDirection: "column", gap: 4, padding: "14px 16px", borderRadius: 18, border: `1px solid ${i === active ? "rgba(194,162,122,0.32)" : "rgba(194,162,122,0.1)"}`, textDecoration: "none", color: "#F3F3F1", minHeight: 44 }}>
                                <span style={{ fontFamily: "'Big Shoulders', sans-serif", fontWeight: 800, fontSize: 24 }}>{s.title}</span>
                                <span style={{ fontSize: 14, lineHeight: 1.45, color: "#ABA49B" }}>{s.body}</span>
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

addPropertyControls(HillsideCrossSection, {})
