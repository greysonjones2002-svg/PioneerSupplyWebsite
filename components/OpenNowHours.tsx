import * as React from "react"
import { motion, useReducedMotion } from "framer-motion"
import { addPropertyControls, ControlType } from "framer"

// Live open or closed state for Pioneer Supply, computed in Waynesville time
// (America/New_York) so it is right for every visitor. Server render shows the
// weekly hours without a state, then the badge resolves on the client.

type Day = { open: string; close: string } | null
const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]

function nyNow() {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/New_York", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
    }).formatToParts(new Date())
    const get = (t: string) => parts.find((p) => p.type === t)?.value || ""
    const wd = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"))
    const h = Number(get("hour")) % 24
    return { day: wd, minutes: h * 60 + Number(get("minute")) }
}
const toMin = (t: string) => { const [h, m] = t.split(":").map(Number); return h * 60 + (m || 0) }
const fmt = (t: string) => {
    const [h, m] = t.split(":").map(Number)
    const hh = h % 12 === 0 ? 12 : h % 12
    return m ? `${hh}:${String(m).padStart(2, "0")}` : `${hh}`
}

interface Props {
    weekdayOpen: string
    weekdayClose: string
    saturdayOpen: string
    saturdayClose: string
    saturdayOpenDay: boolean
    note: string
    dark: boolean
    compact: boolean
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function OpenNowHours(props: Props) {
    const { weekdayOpen, weekdayClose, saturdayOpen, saturdayClose, saturdayOpenDay, note, dark, compact, style } = props
    const reduce = useReducedMotion()
    const schedule: Day[] = [
        null,
        ...Array(5).fill({ open: weekdayOpen, close: weekdayClose }),
        saturdayOpenDay ? { open: saturdayOpen, close: saturdayClose } : null,
    ]
    const [now, setNow] = React.useState<{ day: number; minutes: number } | null>(null)
    React.useEffect(() => {
        setNow(nyNow())
        const t = setInterval(() => setNow(nyNow()), 60000)
        return () => clearInterval(t)
    }, [])

    let status = ""
    let open = false
    if (now) {
        const today = schedule[now.day]
        if (today && now.minutes >= toMin(today.open) && now.minutes < toMin(today.close)) {
            open = true
            const left = toMin(today.close) - now.minutes
            status = left <= 60 ? `Open, closing at ${fmt(today.close)}` : `Open now until ${fmt(today.close)}`
        } else {
            for (let i = 0; i < 8; i++) {
                const d = (now.day + i) % 7
                const s = schedule[d]
                if (!s) continue
                if (i === 0 && now.minutes >= toMin(s.open)) continue
                status = `Closed. Opens ${i === 0 ? "today" : i === 1 ? "tomorrow" : DAYS[d]} at ${fmt(s.open)}`
                break
            }
        }
    }
    const ink = dark ? "#F3F3F1" : "#141110"
    const muted = dark ? "rgba(234,223,200,0.7)" : "#57514B"
    const line = dark ? "rgba(234,223,200,0.14)" : "rgba(20,17,16,0.12)"
    const rows = [
        ["Monday to Friday", `${fmt(weekdayOpen)} to ${fmt(weekdayClose)}`],
        ["Saturday", saturdayOpenDay ? `${fmt(saturdayOpen)} to ${fmt(saturdayClose)}` : "Closed"],
        ["Sunday", "Closed"],
    ]
    const todayIdx = now ? (now.day === 0 ? 2 : now.day === 6 ? 1 : 0) : -1
    return (
        <div style={{ ...style, display: "flex", flexDirection: "column", gap: compact ? 10 : 16, fontFamily: "'Schibsted Grotesk', sans-serif", color: ink }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 24 }} aria-live="polite">
                <span style={{ position: "relative", width: 10, height: 10, display: "inline-block" }}>
                    <span style={{ position: "absolute", inset: 0, borderRadius: 99, background: now ? (open ? "#3FA34D" : "#C0342B") : muted }} />
                    {open && !reduce && (
                        <motion.span
                            style={{ position: "absolute", inset: 0, borderRadius: 99, background: "#3FA34D" }}
                            animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
                            transition={{ duration: 1.8, repeat: Infinity, ease: [0.22, 1, 0.36, 1] }}
                        />
                    )}
                </span>
                <span style={{ fontSize: compact ? 14 : 15, fontWeight: 600 }}>{now ? status : "Store hours"}</span>
            </div>
            {!compact && (
                <div style={{ display: "flex", flexDirection: "column" }}>
                    {rows.map(([d, h], i) => (
                        <div key={d} style={{ display: "flex", justifyContent: "space-between", padding: "12px 0", borderTop: `1px solid ${line}`, fontSize: 15, fontVariantNumeric: "tabular-nums", color: i === todayIdx ? ink : muted, fontWeight: i === todayIdx ? 600 : 400 }}>
                            <span>{d}</span>
                            <span>{h}</span>
                        </div>
                    ))}
                    {note && <div style={{ paddingTop: 12, borderTop: `1px solid ${line}`, fontSize: 13, color: muted, lineHeight: 1.5 }}>{note}</div>}
                </div>
            )}
        </div>
    )
}

addPropertyControls(OpenNowHours, {
    weekdayOpen: { type: ControlType.String, title: "Weekday open", defaultValue: "08:00" },
    weekdayClose: { type: ControlType.String, title: "Weekday close", defaultValue: "17:00" },
    saturdayOpenDay: { type: ControlType.Boolean, title: "Open Saturday", defaultValue: true },
    saturdayOpen: { type: ControlType.String, title: "Sat open", defaultValue: "10:00", hidden: (p) => !p.saturdayOpenDay },
    saturdayClose: { type: ControlType.String, title: "Sat close", defaultValue: "14:00", hidden: (p) => !p.saturdayOpenDay },
    note: { type: ControlType.String, title: "Note", defaultValue: "Closed on major holidays. Holiday hours post in the banner up top." },
    dark: { type: ControlType.Boolean, title: "On dark", defaultValue: true },
    compact: { type: ControlType.Boolean, title: "Compact", defaultValue: false },
})
