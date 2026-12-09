// Build helpers for the Pioneer Supply Framer project.
// Loaded inside Framer MCP exec programs: const H = new Function("api", await (await fetch(URL)).text())(api)
// Keeps every page on one system: tokens, text presets, spacing, motion.
const { tree } = api
const T = {
  black: "var(--token-CHNtLdsnW)", raised: "var(--token-DaHt06Ucc)", white: "var(--token-EHtGprsET)",
  red: "var(--token-BdxJZi8Cc)", cream: "var(--token-oxRXuixBI)", mutedB: "var(--token-An2M3FiMp)",
  mutedW: "var(--token-QHcCpMnI4)", hairB: "rgba(234,223,200,0.14)", hairW: "rgba(20,17,16,0.12)",
}
const P = { d1: "bSWN53uTE", d2: "Mc1niN9um", h3: "XJbEEABby", lead: "ZyByCurRW", body: "N9HdkQpiK", small: "bi6j_ia9q", label: "eC5vGCv46" }
const EASE = [0.22, 1, 0.36, 1]
const rise = (delay = 0, y = 28) => ({
  trigger: "onInView", threshold: 0.15, replay: false,
  enter: { opacity: 0, y, scale: 1, x: 0, rotate: 0, transition: { type: "tween", ease: EASE, duration: "0.8s", delay: `${delay}s` } },
  exit: { opacity: 0, y, scale: 1, x: 0, rotate: 0, transition: { type: "tween", ease: EASE, duration: "0.8s", delay: "0s" } },
})
const wordsIn = { trigger: "onInView", tokenization: "word", threshold: 0.2, replay: false, delay: "0s",
  style: { opacity: 0, y: "18px", blur: "6px", transition: { type: "tween", ease: EASE, duration: "0.7s", delay: "0.04s" } } }
let n = 0
const uid = (p) => `${p}-${Date.now().toString(36)}-${(n++).toString(36)}`

function section(parent, o = {}) {
  const dark = !!o.dark
  const s = tree.insert("FrameNode", uid("sec"), {
    parent, name: o.name || "Section", htmlTag: "section", layout: "stack", stackDirection: "vertical",
    stackAlignment: "center", width: "1fr", height: "auto", overflow: "clip",
    fill: o.fill || (dark ? T.black : T.white), padding: o.padding || "120px 48px 120px 48px",
    ...(o.elementId ? { elementId: o.elementId, scrollTargetEnabled: true } : {}),
  })
  const inner = tree.insert("FrameNode", uid("wrap"), {
    parent: s, name: "Content", layout: "stack", stackDirection: o.dir || "vertical", stackAlignment: o.align || "start",
    gap: o.gap || "48px", width: "100%", maxWidth: o.max || "1240px", height: "auto", stackWrapEnabled: !!o.wrap,
  })
  return { s, inner, dark }
}
function stack(parent, o = {}) {
  return tree.insert("FrameNode", uid("stk"), {
    parent, name: o.name || "Group", layout: "stack", stackDirection: o.dir || "vertical", stackAlignment: o.align || "start",
    stackDistribution: o.dist || "start", gap: o.gap || "16px", width: o.width || "1fr", height: o.height || "auto",
    stackWrapEnabled: !!o.wrap, ...(o.minWidth ? { minWidth: o.minWidth } : {}), ...(o.maxWidth ? { maxWidth: o.maxWidth } : {}),
    ...(o.padding ? { padding: o.padding } : {}), ...(o.fill ? { fill: o.fill } : {}), ...(o.radius ? { radius: o.radius } : {}),
    ...(o.border ? { border: o.border } : {}), ...(o.sticky ? { position: "sticky", positionStickyTop: o.sticky } : {}),
    ...(o.appear ? { appearEffect: rise(o.appear === true ? 0 : o.appear) } : {}),
    ...(o.extra || {}),
  })
}
function text(parent, value, preset, o = {}) {
  const tags = { d1: "h1", d2: "h2", h3: "h3" }
  const a = {
    parent, name: o.name, textStylePreset: P[preset], tag: o.tag || tags[preset] || "p",
    width: o.width || "1fr", height: "auto", ...(o.color ? { textColor: o.color } : {}),
    ...(o.balance || ["d1", "d2", "h3"].includes(preset) ? { textWrap: "balance" } : { textWrap: "pretty" }),
    ...(o.maxWidth ? { maxWidth: o.maxWidth } : {}), ...(o.align ? { textAlignment: o.align } : {}),
    ...(o.reveal ? { textEffect: wordsIn } : {}), ...(o.extra || {}),
  }
  if (typeof value === "string") a.text = value; else a.text = value
  return tree.insert("RichTextNode", uid("txt"), a)
}
function label(parent, value, dark) { return text(parent, value, "label", { color: dark ? T.cream : T.red, width: "auto", extra: { textTransform: "uppercase" } }) }
function button(parent, value, href, o = {}) {
  const kind = o.kind || "red"
  const fills = { red: T.red, cream: T.cream, ghostDark: "rgba(234,223,200,0.06)", ghostLight: "rgba(20,17,16,0.04)", black: T.black }
  const colors = { red: "#F3F3F1", cream: "#141110", ghostDark: "#EADFC8", ghostLight: "#141110", black: "#F3F3F1" }
  const borders = { ghostDark: "1px solid rgba(234,223,200,0.18)", ghostLight: "1px solid rgba(20,17,16,0.14)" }
  const b = tree.insert("FrameNode", uid("btn"), {
    parent, name: `Button ${value}`, layout: "stack", stackDirection: "horizontal", stackAlignment: "center", gap: "12px",
    padding: "6px 6px 6px 22px", height: "auto", width: "auto", radius: "999px", fill: fills[kind], cursor: "pointer",
    ...(borders[kind] ? { border: borders[kind] } : {}),
    link: { href, ...(o.newTab ? { openInNewTab: true } : {}) },
    hoverEffect: { scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 30, mass: 1, delay: "0s" } },
    tapEffect: { scale: 0.97, transition: { type: "spring", stiffness: 500, damping: 30, mass: 1, delay: "0s" } },
  })
  text(b, value, "small", { color: colors[kind], width: "auto", extra: { fontWeight: 600 } })
  const dot = tree.insert("FrameNode", uid("btnicon"), {
    parent: b, name: "Arrow", layout: "stack", stackAlignment: "center", stackDistribution: "center", width: "36px", height: "36px",
    radius: "999px", fill: kind === "red" || kind === "black" ? "rgba(243,243,241,0.16)" : "rgba(20,17,16,0.08)",
  })
  tree.insert("SVGNode", uid("arrow"), { parent: dot, width: "14px", height: "14px",
    svg: `<svg viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg"><path d="M2 7h9M7.5 3.5L11 7l-3.5 3.5" fill="none" stroke="${kind === "red" || kind === "black" || kind === "ghostDark" ? "#F3F3F1" : "#141110"}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>` })
  return b
}
function photo(parent, src, o = {}) {
  const shell = tree.insert("FrameNode", uid("imgshell"), {
    parent, name: o.name || "Photo", layout: "stack", padding: o.bezel === false ? "0px" : "8px", radius: o.radius || "28px",
    fill: o.dark ? "rgba(234,223,200,0.06)" : "rgba(20,17,16,0.04)", border: o.dark ? "1px solid rgba(234,223,200,0.12)" : "1px solid rgba(20,17,16,0.08)",
    width: o.width || "1fr", height: "auto", overflow: "clip", ...(o.minWidth ? { minWidth: o.minWidth } : {}),
    ...(o.appear !== false ? { appearEffect: rise(o.delay || 0.1, 40) } : {}),
  })
  const img = tree.insert("FrameNode", uid("img"), {
    parent: shell, name: "Image", width: "1fr", height: o.height || "520px", radius: o.bezel === false ? (o.radius || "28px") : "20px",
    fill: src, overflow: "clip", ...(o.alt ? { altText: o.alt } : {}), ...(o.parallax ? { parallaxEffect: { speed: 0.9 } } : {}),
  })
  return { shell, img }
}
function divider(parent, dark) { return tree.insert("FrameNode", uid("hr"), { parent, name: "Rule", width: "1fr", height: "1px", fill: dark ? T.hairB : T.hairW }) }
function jsonld(id, pageIds, obj) {
  return tree.insert("CustomCodeNode", id, { parent: tree.root, name: `Schema ${id}`, placement: "headEnd", loadMode: "once", pageIds,
    code: `<script type="application/ld+json">${JSON.stringify(obj)}</script>` })
}
function page(path, name, meta, o = {}) {
  const pg = tree.insert("WebPageNode", uid("page"), { parent: tree.root, name, path, layoutTemplate: "drmFm0__H",
    metadata: { title: meta.title, description: meta.description } })
  const bp = tree.insert("FrameNode", uid("bp"), { parent: pg, name: "Desktop", width: "1200px", height: "1000px", layout: "stack", stackDirection: "vertical" })
  return { pg, bp }
}
function hero(parent, o) {
  const { s, inner } = section(parent, { dark: true, name: "Hero", padding: o.padding || "200px 48px 96px 48px", dir: "horizontal", wrap: true, align: "end", gap: "56px" })
  const left = stack(inner, { gap: "24px", minWidth: "340px" })
  label(left, o.kicker, true)
  text(left, o.title, o.big ? "d1" : "d1", { color: "#F3F3F1", reveal: true, tag: "h1" })
  if (o.lead) text(left, o.lead, "lead", { color: "#ABA49B", maxWidth: "620px", extra: { appearEffect: rise(0.2) } })
  if (o.buttons) { const row = stack(left, { dir: "horizontal", gap: "12px", wrap: true, width: "1fr", appear: 0.3 }); o.buttons.forEach(([t, h, k]) => button(row, t, h, { kind: k })) }
  let ph = null
  if (o.image) ph = photo(inner, o.image, { dark: true, width: "1fr", minWidth: "340px", height: o.imageHeight || "460px", alt: o.alt })
  return { s, inner, left, ph }
}
function ctaBand(parent, o = {}) {
  const { s, inner } = section(parent, { fill: T.red, name: "Call band", padding: "96px 48px 96px 48px", dir: "horizontal", wrap: true, align: "end", gap: "40px" })
  const l = stack(inner, { gap: "16px", minWidth: "320px" })
  text(l, o.title || "Call ahead. It’ll be ready when you pull in.", "d2", { color: "#F3F3F1", reveal: true })
  text(l, o.body || "970 Brown Ave, Waynesville. Monday to Friday 8 to 5, Saturday 10 to 2.", "lead", { color: "rgba(243,243,241,0.82)" })
  const r = stack(inner, { dir: "horizontal", gap: "12px", wrap: true, width: "auto" })
  button(r, "Call (828) 452-1197", "tel:+18284521197", { kind: "cream" })
  button(r, o.secondLabel || "Get directions", o.secondHref || "https://maps.google.com/?q=Pioneer+Supply+970+Brown+Ave+Waynesville+NC", { kind: "black", newTab: !o.secondHref })
  return s
}
return { T, P, EASE, rise, wordsIn, uid, section, stack, text, label, button, photo, divider, jsonld, page, hero, ctaBand }
