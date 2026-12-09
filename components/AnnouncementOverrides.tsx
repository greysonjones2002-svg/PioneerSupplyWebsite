import * as React from "react"
import { forwardRef, type ComponentType } from "react"

// Announcement banner overrides. withAnnouncement goes on the banner frame,
// withDismiss on its close button. Dismissal is remembered per visitor and per
// announcement text, so a new announcement shows again.

// Tiny shared store (banner and close button live in different layers).
let state = { hidden: false }
const subs = new Set<() => void>()
function useStore(): [typeof state, (s: Partial<typeof state>) => void] {
    const snap = React.useSyncExternalStore(
        (cb) => { subs.add(cb); return () => subs.delete(cb) },
        () => state,
        () => state
    )
    return [snap, (s) => { state = { ...state, ...s }; subs.forEach((f) => f()) }]
}
const KEY = "pioneer-announcement-dismissed"

function textKey(el: HTMLElement | null) {
    return (el?.innerText || "").trim().slice(0, 80)
}

export function withAnnouncement(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef<any, any>(function Announcement(props, ref) {
        const [store, setStore] = useStore()
        const local = React.useRef<HTMLDivElement>(null)
        React.useEffect(() => {
            try {
                const k = textKey(local.current)
                if (k && localStorage.getItem(KEY) === k) setStore({ hidden: true })
            } catch {}
        }, [])
        if (store.hidden) return null
        return (
            <div ref={local} style={{ display: "contents" }}>
                <Component {...props} ref={ref} />
            </div>
        )
    })
}

export function withDismiss(Component: ComponentType<any>): ComponentType<any> {
    return forwardRef<any, any>(function Dismiss(props, ref) {
        const [, setStore] = useStore()
        const onClick = (e: React.MouseEvent<HTMLElement>) => {
            try {
                const banner = (e.currentTarget as HTMLElement).closest("[data-framer-name='Announcement']") as HTMLElement | null
                const k = textKey(banner)
                if (k) localStorage.setItem(KEY, k)
            } catch {}
            setStore({ hidden: true })
        }
        return <Component {...props} ref={ref} onClick={onClick} role="button" aria-label="Dismiss announcement" style={{ ...props.style, cursor: "pointer" }} />
    })
}
