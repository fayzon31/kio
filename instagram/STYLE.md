# riyad__31mh — house style (APPROVED, permanent)

> The owner approved this design ("amazing, keep it, always make the same design").
> **Master reference: `email-footprint-post/`.** Start every new post by copying that folder.
> The base look is version 1, "Keynote white".

Applies to every new Instagram post unless the owner asks otherwise.

## Rules
1. **Always open with a hook.** Slide 1 is a hook only: a short, surprising line that makes people swipe.
   Prepare several hook options (about 5) for the owner to choose from.
2. **Carousel format:** 1080×1350, usually 6 slides: hook, then explanation, then practical steps, then a summary with a call to action (save / share / follow).
3. **No AI-generated images.** Use real Apple emoji (iamcal/emoji-data `img-apple-160`), real photos
   from open sources, and UI elements drawn in code.
4. **Facts:** check numbers against sources before using them; avoid made-up statistics.

## Look
- Background `#ffffff`; panels `#f5f5f7`; text `#1d1d1f`; secondary `#6e6e73`; tertiary `#86868b`; one blue accent `#0071e3` used only for the text cursor.
- Black and white only. No other colours apart from the emoji.
- Everything is centred: a gray eyebrow label, then one large emoji (170–200px), then a bold headline, then a gray subtitle, then one simple UI element.
- Fonts: IBM Plex Sans Arabic (headline 700, 84–100px; body 400, 32px). Inter for Latin text and numbers.
- Footer: `riyad__31mh · اسحب ←` plus progress dots; the last slide shows only the handle.
- Reference implementation: `passwords-post/post.html`.

## Hook preference (owner feedback)
- Favourite so far: «أغلب الناس يرتكبون هذا الخطأ مع كلمة السر.» 🤦 and subtitle «وربما أنت منهم الآن، دون أن تعرف.»
  This is a "most people make this mistake" hook that points at the reader. Lead with this kind of hook, and make slide 2 name the mistake straight away.

## Updates (owner feedback, post 3)
- **Vary the headline font on every slide** (body text stays Inter). Fonts used so far: Inter Tight, Instrument Serif, Space Grotesk, JetBrains Mono, Fraunces, Manrope, Sora, DM Serif Display.
- **Alternate blur:** one slide gets a soft blurred halo of its emoji behind it plus frosted-glass cards, and the next slide is plain white with no blur.
- Language can switch per post (post 3 is in English: LTR layout, "Swipe →").
- Reference: `email-footprint-post/post.html`.

## House style v2 — "Object Hero" (owner's pick, 2026-12-13; replaces the Keynote-white look for new posts)
Master reference: `instagram/cookie-heist-post/`. The owner chose option 2 from `instagram/style-options/`.
- **White page**, one **real photo object** as the hero (a cut-out on transparent background, or a rounded photo card), with a **warm blur glow of the same image** behind it (`.hero .glow`: blur 70px, saturate 1.9, opacity .6) and a soft warm wash.
- **Big headline**, a different font on every slide (DM Serif Display, Fraunces, Instrument Serif, Sora, Space Grotesk, Inter Tight, JetBrains Mono, Manrope). Body text in Inter.
- **Apple emoji as stickers**: floating, slightly rotated, soft drop shadow.
- **Interactive pieces** on several slides: quiz buttons (Yes / No + "Answer on the next slide"), a "Be honest" checklist with empty boxes, an equation (A + B = result), an Instagram-style comment bubble ("Comment 🍪 if…"), Save / Share / Follow.
- Glass chips and badges (`.glass`) on top of the photo glow.
- Footer: `riyad__31mh · Swipe →`, progress dots, and a small photo credit bottom-right.
- Real photos only (Wikimedia Commons: CC0, CC BY, CC BY-SA, public domain), credited. Never AI images.
- **Motion version** (reference: `instagram/nyx-update-post/`): CSS entrance + loop animations on a 5 s loop, rendered frame-exact with `render-anim.js`, exported as MP4 (what Instagram plays; GIFs post as still images) and GIF previews. Hooks start fully visible on frame 0 so the cover is never empty.

## Account direction (owner feedback, latest — overrides earlier notes)
- **Niche (since 2026-12-13): cybersecurity and reverse engineering.** How attacks really worked, how experts read malware and apps without source code, tools (Ghidra, debuggers), CTFs, how to start learning. Educational and defensive: explain how things work, never step-by-step instructions for attacking real targets. The owner no longer wants people/founder stories.
- (Earlier niche, paused: technology and money / founder stories.)
- **Language: English** by default.
- **Format:** story carousels of up to 9–10 slides told in chapters (Chapter 1, 2…), facts with years, and a money slide with real numbers and sources.
- **Real photos:** use freely licensed photos (Wikimedia Commons: CC BY, CC BY-SA, CC0, public domain) found through the en.wikipedia API (`prop=imageinfo&iiprop=url|extmetadata`). Put a credit line under each photo (author and licence). Never use copyrighted press or family photos; if childhood photos are not freely licensed, tell the owner and use places from the story instead.
- **New master reference:** `jensen-huang-post/`.
