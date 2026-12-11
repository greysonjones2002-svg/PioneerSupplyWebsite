import * as React from "react"
import { motion, AnimatePresence, useReducedMotion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

// Social wheel: one draggable strip per network with a tab switcher.
// Instagram updates itself when a Behold JSON feed URL is set (Pioneer authorizes once).
// TikTok and any fallback use the Posts list in the controls, seeded with real posts.
// Facebook is a personal profile, so it is linked, never fed.

type Post = { image?: string; caption: string; link: string; meta?: string; network: "Instagram" | "TikTok" }
const EASE = [0.22, 1, 0.36, 1] as const

interface Props {
    beholdFeedUrl: string
    posts: { image?: string; caption: string; link: string; meta: string; network: "Instagram" | "TikTok" }[]
    instagramUrl: string
    tiktokUrl: string
    facebookUrl: string
    style?: React.CSSProperties
}

function useBehold(url: string): Post[] | null {
    const [data, setData] = React.useState<Post[] | null>(null)
    React.useEffect(() => {
        if (!url) return
        let alive = true
        fetch(url)
            .then((r) => (r.ok ? r.json() : null))
            .then((j) => {
                if (!alive || !j) return
                const list = Array.isArray(j) ? j : j.posts || []
                setData(
                    list.slice(0, 12).map((p: any) => ({
                        image: p.sizes?.medium?.mediaUrl || p.thumbnailUrl || p.mediaUrl,
                        caption: (p.prunedCaption || p.caption || "").slice(0, 120),
                        link: p.permalink,
                        meta: p.timestamp ? new Date(p.timestamp).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "",
                        network: "Instagram" as const,
                    }))
                )
            })
            .catch(() => {})
        return () => { alive = false }
    }, [url])
    return data
}

// TikTok's own creator profile embed: always shows the account's latest videos, no keys.
function TikTokProfile({ handle, children }: { handle: string; children?: React.ReactNode }) {
    React.useEffect(() => {
        const s = document.createElement("script")
        s.src = "https://www.tiktok.com/embed.js"
        s.async = true
        document.body.appendChild(s)
        return () => { s.remove() }
    }, [handle])
    return (
        <div style={{ width: "100%", display: "flex", justifyContent: "center" }}>
            <blockquote className="tiktok-embed" cite={"https://www.tiktok.com/@" + handle} data-unique-id={handle} data-embed-type="creator" style={{ maxWidth: 780, minWidth: 288, width: "100%", margin: 0 }}>
                <section>{children}</section>
            </blockquote>
        </div>
    )
}

/**
 * @framerSupportedLayoutWidth fixed
 * @framerSupportedLayoutHeight auto
 */
export default function SocialWheel(props: Props) {
    const { beholdFeedUrl, posts, instagramUrl, tiktokUrl, facebookUrl, style } = props
    const reduce = useReducedMotion()
    const [tab, setTab] = React.useState<"Instagram" | "TikTok">("TikTok")
    const live = useBehold(beholdFeedUrl)
    const tiktokHandle = ((tiktokUrl || "").match(/@([A-Za-z0-9._]+)/) || [])[1] || ""
    const tiktokLive = tab === "TikTok" && !!tiktokHandle
    const items: Post[] = (tab === "Instagram" && live && live.length ? live : (posts || []).filter((p) => p.network === tab)) as Post[]
    const track = React.useRef<HTMLDivElement>(null)
    const wrap = React.useRef<HTMLDivElement>(null)
    const [limit, setLimit] = React.useState(0)
    React.useLayoutEffect(() => {
        const m = () => setLimit(Math.max(0, (track.current?.scrollWidth || 0) - (wrap.current?.clientWidth || 0)))
        m()
        const ro = new ResizeObserver(m)
        if (wrap.current) ro.observe(wrap.current)
        return () => ro.disconnect()
    }, [tab, items.length])

    const pill = (t: "Instagram" | "TikTok") => (
        <button key={t} type="button" onClick={() => setTab(t)} aria-pressed={tab === t}
            style={{ position: "relative", height: 44, padding: "0 20px", borderRadius: 999, border: 0, background: "transparent", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600, color: tab === t ? "#141110" : "#C2A27A" }}>
            {tab === t && <motion.span layoutId="socialtab" transition={{ type: "spring", stiffness: 420, damping: 36 }} style={{ position: "absolute", inset: 0, borderRadius: 999, background: "#C2A27A" }} />}
            <span style={{ position: "relative" }}>{t}</span>
        </button>
    )
    const link = (href: string, t: string) => (
        <a href={href} target="_blank" rel="noopener" style={{ display: "inline-flex", alignItems: "center", height: 44, padding: "0 18px", borderRadius: 999, border: "1px solid rgba(194,162,122,0.18)", color: "#C2A27A", textDecoration: "none", fontSize: 14, fontWeight: 600 }}>{t}</a>
    )

    return (
        <div style={{ ...style, display: "flex", flexDirection: "column", gap: 28, fontFamily: "'Schibsted Grotesk', sans-serif", color: "#F3F3F1" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "space-between", alignItems: "center" }}>
                <div role="tablist" style={{ display: "inline-flex", gap: 4, padding: 4, borderRadius: 999, border: "1px solid rgba(194,162,122,0.14)" }}>{pill("TikTok")}{pill("Instagram")}</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {link(instagramUrl, "Follow on Instagram")}{link(tiktokUrl, "Follow on TikTok")}{link(facebookUrl, "Facebook")}
                </div>
            </div>
            {(() => { const strip = (
            <div ref={wrap} style={{ overflow: "hidden", cursor: "grab" }}>
                <AnimatePresence mode="wait" initial={false}>
                    <motion.div key={tab} ref={track} drag={reduce ? false : "x"} dragConstraints={{ left: -limit, right: 0 }} dragElastic={0.08}
                        initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.35, ease: EASE }}
                        style={{ display: "flex", gap: 16, width: "max-content", overflowX: reduce ? "auto" : "visible" }}>
                        {items.map((p, i) => (
                            <motion.a key={p.link + i} href={p.link} target="_blank" rel="noopener" draggable={false}
                                whileHover={reduce ? undefined : { y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 26 }}
                                style={{ position: "relative", width: 240, aspectRatio: "9 / 16", borderRadius: 22, overflow: "hidden", background: "#1E1A18", border: "1px solid rgba(194,162,122,0.12)", flexShrink: 0, textDecoration: "none", color: "#F3F3F1" }}>
                                {p.image && <img src={p.image} alt={p.caption} loading="lazy" draggable={false} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />}
                                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(20,17,16,0) 45%, rgba(20,17,16,0.88) 100%)" }} />
                                <div style={{ position: "absolute", left: 16, right: 16, bottom: 16, display: "flex", flexDirection: "column", gap: 6 }}>
                                    {p.meta && <span style={{ fontSize: 12, letterSpacing: "0.08em", textTransform: "uppercase", color: "#C2A27A", fontWeight: 600 }}>{p.meta}</span>}
                                    <span style={{ fontSize: 15, lineHeight: 1.35, fontWeight: 500 }}>{p.caption}</span>
                                </div>
                            </motion.a>
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>
            ); return tiktokLive ? <TikTokProfile handle={tiktokHandle}>{strip}</TikTokProfile> : strip })()}
        </div>
    )
}

addPropertyControls(SocialWheel, {
    beholdFeedUrl: { type: ControlType.String, title: "Behold feed URL", defaultValue: "", description: "Paste the JSON feed URL from behold.so to auto update Instagram." },
    instagramUrl: { type: ControlType.Link, title: "Instagram", defaultValue: "https://www.instagram.com/pioneersupply/" },
    tiktokUrl: { type: ControlType.Link, title: "TikTok", defaultValue: "https://www.tiktok.com/@pioneersupply" },
    facebookUrl: { type: ControlType.Link, title: "Facebook", defaultValue: "https://www.facebook.com/profile.php?id=100055086835916" },
    posts: {
        type: ControlType.Array, title: "Posts",
        control: {
            type: ControlType.Object,
            controls: {
                network: { type: ControlType.Enum, options: ["TikTok", "Instagram"], defaultValue: "TikTok" },
                image: { type: ControlType.Image },
                caption: { type: ControlType.String, defaultValue: "" },
                meta: { type: ControlType.String, defaultValue: "" },
                link: { type: ControlType.Link },
            },
        },
    },
})
