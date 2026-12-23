# Newnal visual system: "everything is better with dots"

The dot is the brand: one dot is one person's Personal Data Node. Fields of dots carry the story; a few signal-blue dots (newnal.com's accent) mark permitted access.

## Type (three families)
- Geist Sans for all Latin text. Geist Pixel Circle (dot matrix) for the `aios` wordmark, big numbers and the dot wordmark moments. Pretendard for Korean: a 62 KB subset of the Hangul the site uses, next in the stack after Geist. Chinese uses the system Simplified Chinese face (PingFang SC / Microsoft YaHei / Noto Sans SC) and skips Pretendard, whose hanja would mix with it. Font loading details: docs/architecture.md.
- Scale (desktop 1440): display 116 px / 820 weight / -0.052em / 0.94 line height; h2 80 px / 780 / -0.045em; h3 32 px / 700 / -0.03em; lead 26 px / 500 / -0.018em; body 17 px / 400 / 1.6; small 14 px. Korean and Chinese relax tracking and open line height (display 1.08, body 1.75). Korean uses `word-break: keep-all` and is never justified; Chinese breaks by character but never before closing punctuation.
- Big type is structural: each section opens with one heavy headline that sets the left edge of the grid.

## Grid and rhythm
- One shell: max 1440 px, side margin clamp(20 px, 4vw, 64 px). 12 columns, 24 px gutters.
- Vertical rhythm in steps of 8; section padding 160 px top / 160 px bottom on desktop; headline-to-body gap 40 px.
- Asymmetry by default: headlines take 7-8 columns, supporting text sits in columns 9-12 or under the headline offset by 1 column. No symmetric three-card grids.

## Tone progression (top to bottom)
Sections declare a tone; the page background eases between them (900 ms) as each section crosses the viewport middle. Light and dark alternate at two moments for contrast.
1. Hero: paper #F5F4F0 (light)
2. Three ways to build, one warm family that deepens a step per way: new devices sand #F1EBE2, existing devices deeper sand #EFE3D3, existing services rose clay #F2E1D8 (light). A three-dot marker (current way in red) sits above each way's heading and stays pinned while any of the three is on screen (`components/dots/way-marker.tsx`).
3. aios: mist #E9EDF2 (light)
4. Data security & Personal Data Nodes: ink #0E0E11 (dark)
5. Proof & patents: bone #F4F3EF (light)
6. Stanford conference: a band in Stanford Cardinal Red (#8C1515, Stanford's official value) with white text, cut on a diagonal top and bottom; it reports a light tone (#EEF0EC) so its neighbours don't tint. Stanford's Block S (3-color version for Cardinal backgrounds, from their institutional art sheet, unaltered) sits above the label at public/n/images/stanford-block-s.svg.
7. Roles of partners and Newnal: sage #E8EDE9 (light)
8. Contact and footer: ink #0D0D10 (dark)

## Surfaces
- Glass only on chrome and floating panels (header, captions over photos, docked panels): white 56-78% tint, 22-28 px blur, 1 px white edge, inner top highlight, layered soft shadow. On dark sections: ink 55% tint with a 1 px white-12% edge. Never on primary reading areas.
- Relief (soft neumorphism) for touchable cards on light tones: raised from the page tone with a white top-left and warm-grey bottom-right shadow; pressed state insets.
- Corners: 14 px for cards, full round for buttons and the header pill. Hairlines at ink 9%.
- Color: ink #0D0D10 on light tones, paper on dark. One accent, signal blue #0A84FF (newnal.com's), for dots, active states and focus moments only; signal-ink #0067D6 for small blue text and for surfaces that carry white text (5.4:1; white on #0A84FF is 3.65:1). Red belongs to Stanford: Cardinal #8C1515 in the conference band only.

## Shaders and canvas
- Hero: one person's data on a dot matrix (`components/dots/vault-field.tsx`), scrambled and locked. A request comes in from the right; an authorised one opens a single lock and only that row decrypts, in signal blue, then locks again. An unauthorised one changes nothing. The age request gets "19+", never the birth date. It draws no words, so it needs no translation; hover or tap sends a row a request. Four rows on desktop, one to three on phones, as space allows. The headline's words for "sensitive data" turn into the same value while its lock is open (`components/dots/hero-title.tsx`).
- aios: Paper DotOrbit inside a circular ring behind the pixel wordmark.
- Data: canvas scrub from "company server" (all dots in one block, one breach lights all of them) to "Personal Data Nodes" (dots in their own cells, a breach lights one).
- Footer: the Newnal wordmark resampled into dots that react to the pointer.
- All pause off-screen; reduced motion renders one still frame.

## Motion
- Headlines rise word by word out of a mask with a short unblur (900 ms, cubic-bezier(0.22, 1, 0.36, 1), 45 ms stagger). The hero runs the same rise as pure CSS (700 ms, 28 ms stagger), so it starts before JavaScript loads. Numbers count up once, from zero, when they scroll into view; the HTML always holds the final value. Scroll-linked motion (horizontal device track, tilt, data scrub) is scrubbed, never timed.
- Hover: 240 ms; lift 2-4 px with shadow growth; videos play on hover only.
- `prefers-reduced-motion`: everything static, content immediately visible.

## Components (shadcn/ui, restyled)
NavigationMenu (header, three-ways and documents panels), Button (pill, ink / glass / ghost), Tabs (roles), Accordion (patents), Carousel (services), Sheet (mobile menu), Tooltip (component terms).
