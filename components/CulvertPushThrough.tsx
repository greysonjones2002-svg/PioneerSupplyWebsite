import * as React from "react"
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
    useReducedMotion,
    useMotionTemplate,
} from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

// Home hero for Pioneer Supply.
// Scroll story: the lit store sign and headline sit on truck black, a porthole opens on
// Jr standing inside a culvert, the camera pushes through the pipe, and the yard
// appears on the other side with the two doors.

const EASE = [0.22, 1, 0.36, 1] as const

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function CulvertPushThrough(props) {
    const {
        logo,
        culvertImage,
        yardImage,
        kicker,
        headline,
        subline,
        endHeadline,
        endSubline,
        yardLink,
        storeLink,
        hours,
        story,
    } = props
    const ref = React.useRef<HTMLDivElement>(null)
    const reduce = useReducedMotion()
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    })
    const p = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.35 })

    // Act 1: sign and headline
    const signScale = useTransform(p, [0, 0.28], [1, 0.82])
    const signY = useTransform(p, [0, 0.28], ["0vh", "-14vh"])
    const signOpacity = useTransform(p, [0.18, 0.32], [1, 0])
    const textOpacity = useTransform(p, [0.08, 0.2], [1, 0])
    const textY = useTransform(p, [0, 0.2], [0, -40])

    // Act 2: porthole opens on the culvert photo
    const radius = useTransform(p, [0.12, 0.5], [9, 80])
    const clip = useMotionTemplate`circle(${radius}% at 50% 52%)`
    const culvertScale = useTransform(p, [0.12, 0.5, 0.86], [1.15, 1, 6])
    const culvertOpacity = useTransform(p, [0.78, 0.9], [1, 0])
    const culvertBlur = useTransform(p, [0.66, 0.88], [0, 14])
    const culvertFilter = useMotionTemplate`blur(${culvertBlur}px)`
    const captionOpacity = useTransform(p, [0.38, 0.46, 0.6, 0.66], [0, 1, 1, 0])

    // Act 3: through the pipe into the yard
    const yardScale = useTransform(p, [0.72, 1], [1.3, 1])
    const yardOpacity = useTransform(p, [0.74, 0.9], [0, 1])
    const endOpacity = useTransform(p, [0.86, 0.96], [0, 1])
    const endY = useTransform(p, [0.86, 0.98], [40, 0])

    const pillBase: React.CSSProperties = {
        display: "inline-flex",
        alignItems: "center",
        gap: 14,
        padding: "8px 8px 8px 24px",
        borderRadius: 999,
        font: "600 15px/1 'Schibsted Grotesk', sans-serif",
        color: "#F3F3F1",
        textDecoration: "none",
    }
    const dot: React.CSSProperties = {
        width: 36,
        height: 36,
        borderRadius: 999,
        display: "grid",
        placeItems: "center",
        fontSize: 16,
    }

    const fonts = (
        <style>{`@import url('https://fonts.googleapis.com/css2?family=Big+Shoulders:wght@700;800;900&family=Schibsted+Grotesk:wght@400;500;600&display=swap');`}</style>
    )

    if (!story) {
        return (
            <section style={{ position: "relative", minHeight: "100vh", width: "100%", background: "#141110", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", gap: 28, padding: "20vh 6vw 9vh", textAlign: "center", boxSizing: "border-box" }}>
                {fonts}
                <motion.img src={yardImage?.src} alt={yardImage?.alt || ""} initial={{ scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,17,16,0.55) 0%, rgba(20,17,16,0.7) 55%, rgba(20,17,16,0.95) 100%)" }} />
                <motion.img src={logo?.src} alt="Pioneer Supply" initial={{ opacity: 0, y: 24, filter: "blur(10px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} transition={{ duration: 1.2, ease: EASE }} style={{ position: "relative", width: "min(520px, 78vw)", height: "auto", filter: "drop-shadow(0 0 40px rgba(194,162,122,0.18))" }} />
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} style={{ position: "relative", color: "#C2A27A", font: "600 13px/1 'Schibsted Grotesk', sans-serif", letterSpacing: "0.08em" }}>{kicker}</motion.span>
                <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1, ease: EASE }} style={{ position: "relative", margin: 0, color: "#F3F3F1", font: "800 clamp(44px, 6.4vw, 88px)/0.95 'Big Shoulders', sans-serif", maxWidth: 900 }}>{headline}</motion.h1>
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} style={{ position: "relative", margin: 0, color: "rgba(243,243,241,0.8)", font: "400 18px/1.5 'Schibsted Grotesk', sans-serif", maxWidth: 560 }}>{subline}</motion.p>
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8, ease: EASE }} style={{ position: "relative", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center", marginTop: 8 }}>
                    <motion.a href={yardLink} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ ...pillBase, background: "#1F3D2C" }}>Shop the yard <span style={{ ...dot, background: "rgba(0,0,0,0.2)" }}>→</span></motion.a>
                    <motion.a href={storeLink} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ ...pillBase, background: "rgba(194,162,122,0.12)", border: "1px solid rgba(194,162,122,0.25)", backdropFilter: "blur(10px)" }}>Shop the store <span style={{ ...dot, background: "rgba(194,162,122,0.14)" }}>→</span></motion.a>
                </motion.div>
                <p style={{ position: "relative", margin: 0, whiteSpace: "pre-line", color: "rgba(243,243,241,0.7)", font: "500 14px/1.6 'Schibsted Grotesk', sans-serif" }}>{hours}</p>
            </section>
        )
    }

    if (reduce) {
        return (
            <section style={{ position: "relative", minHeight: "100vh", background: "#141110", overflow: "hidden", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 32, padding: "18vh 6vw 10vh", textAlign: "center" }}>
                {fonts}
                <img src={yardImage?.src} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.22 }} />
                <img src={logo?.src} alt="Pioneer Supply" style={{ position: "relative", width: "min(520px, 78vw)", height: "auto" }} />
                <h1 style={{ position: "relative", margin: 0, color: "#F3F3F1", font: "800 clamp(44px, 6.4vw, 88px)/0.95 'Big Shoulders', sans-serif", maxWidth: 900 }}>{headline}</h1>
                <p style={{ position: "relative", margin: 0, color: "#ABA49B", font: "400 18px/1.5 'Schibsted Grotesk', sans-serif", maxWidth: 560 }}>{subline}</p>
            </section>
        )
    }

    return (
        <section ref={ref} style={{ position: "relative", height: "420vh", width: "100%", background: "#141110" }}>
            {fonts}
            <div style={{ position: "sticky", top: 0, height: "100vh", overflow: "hidden" }}>
                {/* Yard, revealed at the end */}
                <motion.img
                    src={yardImage?.src}
                    alt={yardImage?.alt || ""}
                    style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", scale: yardScale, opacity: yardOpacity }}
                />
                <motion.div style={{ position: "absolute", inset: 0, opacity: yardOpacity, background: "linear-gradient(180deg, rgba(20,17,16,0.15) 30%, rgba(20,17,16,0.92) 100%)" }} />

                {/* Culvert porthole */}
                <motion.div style={{ position: "absolute", inset: 0, clipPath: clip, opacity: culvertOpacity }}>
                    <motion.img
                        src={culvertImage?.src}
                        alt={culvertImage?.alt || ""}
                        style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 42%", scale: culvertScale, transformOrigin: "50% 46%", filter: culvertFilter }}
                    />
                    <div style={{ position: "absolute", inset: 0, boxShadow: "inset 0 0 160px 60px rgba(20,17,16,0.85)" }} />
                </motion.div>
                <motion.p style={{ position: "absolute", left: "6vw", bottom: "6vh", maxWidth: 380, margin: 0, opacity: captionOpacity, color: "rgba(243,243,241,0.82)", font: "400 15px/1.5 'Schibsted Grotesk', sans-serif" }}>
                    Jr Frisbee, standing in a Lane culvert out in the yard. He can tell you what seed and fertilizer to put on any dirt in Haywood County.
                </motion.p>

                {/* Act 1: sign and headline */}
                <motion.div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 36, padding: "0 6vw", scale: signScale, y: signY, opacity: signOpacity }}>
                    <motion.img
                        src={logo?.src}
                        alt="Pioneer Supply"
                        initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 1.2, ease: EASE }}
                        style={{ width: "min(560px, 78vw)", height: "auto", filter: "drop-shadow(0 0 40px rgba(194,162,122,0.18))" }}
                    />
                    <motion.div style={{ opacity: textOpacity, y: textY, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} style={{ color: "#C2A27A", font: "600 13px/1 'Schibsted Grotesk', sans-serif", letterSpacing: "0.08em" }}>
                            {kicker}
                        </motion.span>
                        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1, ease: EASE }} style={{ margin: 0, color: "#F3F3F1", font: "800 clamp(44px, 6.4vw, 88px)/0.95 'Big Shoulders', sans-serif", maxWidth: 900 }}>
                            {headline}
                        </motion.h1>
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.8 }} style={{ margin: 0, color: "#ABA49B", font: "400 18px/1.5 'Schibsted Grotesk', sans-serif", maxWidth: 560 }}>
                            {subline}
                        </motion.p>
                        <motion.span initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.35, 1] }} transition={{ delay: 1.4, duration: 2.4, repeat: Infinity, repeatDelay: 1 }} style={{ marginTop: 18, color: "rgba(194,162,122,0.6)", font: "500 12px/1 'Schibsted Grotesk', sans-serif", letterSpacing: "0.12em" }}>
                            SCROLL INTO THE YARD
                        </motion.span>
                    </motion.div>
                </motion.div>

                {/* Act 3: the other side */}
                <motion.div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "0 6vw 9vh", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 32, opacity: endOpacity, y: endY }}>
                    <div style={{ maxWidth: 720, display: "flex", flexDirection: "column", gap: 18 }}>
                        <h2 style={{ margin: 0, color: "#F3F3F1", font: "800 clamp(40px, 5.2vw, 72px)/0.95 'Big Shoulders', sans-serif" }}>{endHeadline}</h2>
                        <p style={{ margin: 0, color: "rgba(243,243,241,0.84)", font: "400 18px/1.5 'Schibsted Grotesk', sans-serif", maxWidth: 560 }}>{endSubline}</p>
                        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 8 }}>
                            <motion.a href={yardLink} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ ...pillBase, background: "#1F3D2C" }}>
                                Shop the yard <span style={{ ...dot, background: "rgba(0,0,0,0.2)" }}>→</span>
                            </motion.a>
                            <motion.a href={storeLink} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ ...pillBase, background: "rgba(194,162,122,0.1)", border: "1px solid rgba(194,162,122,0.2)", backdropFilter: "blur(10px)" }}>
                                Shop the store <span style={{ ...dot, background: "rgba(194,162,122,0.12)" }}>→</span>
                            </motion.a>
                        </div>
                    </div>
                    <p style={{ margin: 0, color: "rgba(243,243,241,0.75)", font: "500 14px/1.6 'Schibsted Grotesk', sans-serif", textAlign: "right" }}>{hours}</p>
                </motion.div>
            </div>
        </section>
    )
}

CulvertPushThrough.defaultProps = {
    kicker: "WAYNESVILLE, NORTH CAROLINA · SINCE 1979",
    headline: "Everything for the work and the weekend.",
    subline: "Seed, erosion control, pipe and septic out in the yard. Carhartt, Ariat and a Best of Haywood boutique up front.",
    endHeadline: "Two stores under one roof.",
    endSubline: "Contractors load up out back. Everybody else shops up front. Same family behind the counter for 47 years.",
    yardLink: "/#yard",
    storeLink: "/#store",
    story: false,
    hours: "Mon to Fri 8 to 5 · Sat 10 to 2\n970 Brown Ave, Waynesville",
}

addPropertyControls(CulvertPushThrough, {
    logo: { type: ControlType.ResponsiveImage, title: "Logo" },
    culvertImage: { type: ControlType.ResponsiveImage, title: "Culvert" },
    yardImage: { type: ControlType.ResponsiveImage, title: "Yard" },
    kicker: { type: ControlType.String },
    headline: { type: ControlType.String },
    subline: { type: ControlType.String, displayTextArea: true },
    endHeadline: { type: ControlType.String },
    endSubline: { type: ControlType.String, displayTextArea: true },
    yardLink: { type: ControlType.Link },
    storeLink: { type: ControlType.Link },
    hours: { type: ControlType.String },
    story: { type: ControlType.Boolean, title: "Culvert story", defaultValue: false },
})
