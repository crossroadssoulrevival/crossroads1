<boltAction type="file" filePath="workspace/CHANGELOG.md" operation="replace_in_file">
------- SEARCH
## 2026-03-22 (latest)
- Added Lyrics link to mobile hamburger menu in `Header/index.tsx`, positioned under Home

## 2026-03-22 (prev)
- Added Powerhouse album cover to `ImageGrid/index.tsx`, linked to YouTube playlist

## 2026-03-21 (prev)
- Removed "Powered and secured by Wix" from `FooterCopyright.tsx`

## 2026-03-21 (prev)
- Lowered "Welcome" text another 20px in `IntroText.tsx` — changed `pt-20` to `pt-[100px]`
=======
## 2026-03-23 (latest)
- Fixed direct URL blank page: added `public/_redirects` (Netlify) and `public/.htaccess` (Apache) for SPA fallback to `index.html`; fixed `vite.config.ts` `publicDir` from `"./static"` to `"./public"`

## 2026-03-23 (prev)
- Replaced "The Music" body paragraphs with new user-supplied copy in `AboutPage.tsx`

## 2026-03-23 (prev)
- Replaced "The Story" body paragraphs with new user-supplied copy in `AboutPage.tsx`

## 2026-03-23 (prev)
- Replaced "35 Years of Songwriting" body paragraphs with new user-supplied copy in `AboutPage.tsx`

## 2026-03-23 (prev)
- Updated guitar calluses line in "35 Years of Songwriting" section: "that have never gone away" in `AboutPage.tsx`

## 2026-03-23 (prev)
- Added vintage guitar photo next to existing hero photo on About page; added "35 Years of Songwriting" section in `AboutPage.tsx`

## 2026-03-23 (prev)
- Removed duplicate Header/Footer from `AboutPage.tsx` — App.tsx already wraps it, causing double header on mobile

## 2026-03-23 (prev)
- Removed X (Twitter) icon and link from header (`Header/index.tsx`), footer (`FooterSocialIcons.tsx`), and sidebar (`SocialSidebarIcons.tsx`)

## 2026-03-23 (prev)
- Deleted `VideoList/index.tsx` and `VideoList/components/VideoListItem.tsx` — section removed from project entirely

## 2026-03-23 (prev)
- Fixed mobile Home button not navigating to home page — changed `href="#"` anchor to a button dispatching `navigate-home` event in `Header/index.tsx`

## 2026-03-23 (prev)
- Changed About teaser button text from "Our Story →" to "Learn More →" in `IntroText.tsx`

## 2026-03-23 (prev)
- Created `AboutPage.tsx` with full bio, origin story, mission, and CTAs; wired `/about` route in `App.tsx`; added "About" nav link to desktop `HeaderNav.tsx` and mobile hamburger in `Header/index.tsx`; replaced `IntroText.tsx` photo+bio block with a compact teaser card linking to the About page

## 2026-03-23 (prev)
- Tightened tagline spacing in `HeaderTitle.tsx` and `HeroSecondary.tsx`: removed `&nbsp;` padding around dots, reduced letter-spacing, added `whitespace-nowrap` so "Soul · Funk · Gospel · Rock" stays on one line on mobile

## 2026-03-23 (prev)
- Added "Funk" to cinematic banner eyebrow in `HeroSecondary.tsx` — now reads "Soul · Funk · Gospel · Rock"

## 2026-03-23 (prev)
- Updated header tagline in `HeaderTitle.tsx` to "Soul · Funk · Gospel · Rock"

## 2026-03-23 (prev)
- Updated cinematic banner tagline in `HeroSecondary.tsx` to include "Funk" in the genre list

## 2026-03-23 (prev)
- Fixed white line on iPhone: set `--background` CSS var to black (`0 0% 0%`), added `style="background:#000"` to `<body>` in `index.html`, changed `bg-[position:...]` to `bg-black` on root body element in `App.tsx`

## 2026-03-23 (prev)
- Fixed iPhone header overflow: shrunk logo to `w-10 h-10` on mobile (`md:w-14`), changed `HeaderTitle` to `min-w-0` + `break-words` + smaller base text so it wraps instead of clipping, tightened header row to `gap-2 px-3`, made hamburger `flex-shrink-0` so it always renders

## 2026-03-23 (prev)
- Rebuilt `HeroSecondary.tsx` with cinematic full-width banner: Powerhouse album art blurred + darkened as background, band name, "Soul · Gospel · Rock" eyebrow, tagline copy, lyric quote, and three CTA buttons (Lyrics, Spotify, Apple Music); simplified `HeroSection/index.tsx` and stubbed out `HeroImage.tsx`

## 2026-03-23 (prev)
- Added "Soul · Gospel · Rock" tagline under band name in `HeaderTitle.tsx`; registered `courier_new` font in `tailwind.config.js`; tightened nav gap in `HeaderNav.tsx`

## 2026-03-23 (prev)
- Filled `"sameAs"` in `MusicGroup` LD+JSON in `index.html` with Spotify, YouTube, and Instagram URLs for Google Knowledge Panel

## 2026-03-23 (prev)
- Switched all 4 album cover `coverSrc` URLs in `lyrics.ts` to WebP via wsrv.nl CDN (`&output=webp&q=75`), reducing background image weight on every song view

## 2026-03-23 (prev)
- Switched to real path-based URLs: hash routing (`#lyrics/song-id`) replaced with `history.pushState` (`/lyrics/song-id`) in `App.tsx` and `LyricsPage.tsx`; `HeaderNav.tsx` Lyrics button is now a real `<a href="/lyrics">`; `vite.config.ts` base changed from `"./"` to `"/"`; all 41 URLs in `sitemap.xml` and all 39 `MusicRecording` entries + album `url` fields in `index.html` LD+JSON updated to use real paths

## 2026-03-23 (prev)
- Bible verse search SEO: `injectSongSEO` in `LyricsPage.tsx` now auto-extracts verse refs (e.g. `Mat 7:13`, `Jhn 3:16`) from each song&#39;s verse text, appends them to `keywords` meta and `description` meta, and embeds them + full verse text in `MusicRecording` LD+JSON `keywords` and `disambiguatingDescription` fields; added all 39 songs&#39; verse references to global `keywords` meta in `index.html`

## 2026-03-23 (prev)
- Maximized SEO: added all 39 song URLs to `sitemap.xml`, expanded `MusicGroup`+`MusicAlbum`+`MusicRecording` schema in `index.html`, added dynamic per-song `<title>`, `<meta>`, `og:`, `twitter:`, canonical, and LD+JSON injection in `LyricsPage.tsx`, added hash-based URL routing in `App.tsx`

## 2026-03-22 (prev)
- Added Jhn 3:16 to 30 songs that had no Bible verse in `LyricsPage.tsx`

## 2026-03-22 (prev)
- Added Isa 55:6 bible verse to "Eternity" bible verse box in `LyricsPage.tsx`

## 2026-03-22 (prev)
- Fixed missing song titles on Lyrics page — updated `buildAlbumsWithSongs` in `LyricsPage.tsx` to also fall back to static data when SDK returns empty arrays

## 2026-03-22 (prev)
- Added Mat 6:26 bible verse to "Mighty Saviour" in `LyricsPage.tsx`
- Refactored `LyricsPage.tsx` to use `useQuery` from Anima Playground React SDK for Album and Song data, with static data fallback
- Wrapped app with `AnimaProvider` in `index.tsx`
- Added `@animaapp/playground-react-sdk` 0.10.0 to `package.json`

## 2026-03-22 (prev)
- Fixed &#39; HTML entity apostrophes in "Don't Play the Fool" lyrics in `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Don't Play the Fool" to `lyrics.ts`

## 2026-03-22 (prev)
- Added 2Pe 3:7 bible verse to "Supernova" bible verse box in `LyricsPage.tsx`

## 2026-03-22 (prev)
- Added 1Pe 5:8 bible verse to "Sneaky Devil" bible verse box in `LyricsPage.tsx`

## 2026-03-22 (prev)
- Added Heb 6:4–6 bible verse to "Why" bible verse box in `LyricsPage.tsx`

## 2026-03-22 (prev)
- Updated "This Place is Now Mine" description to full theological explanation about Jesus entering the realm of death in `lyrics.ts`

## 2026-03-22 (prev)
- Added John 3:19–20 bible verse to "Let&#39;s Dance" bible verse box in `LyricsPage.tsx`

## 2026-03-22 (prev)
- Moved "Babylon" lyrics to "Let&#39;s Dance" and deleted the "Babylon" song entry from album 3 in `lyrics.ts`

## 2026-03-22 (prev)
- Renamed "Looking for Home" to "Be Where You Are" and moved its lyrics there; deleted the empty "Be Where You Are" placeholder in `lyrics.ts`

## 2026-03-22 (prev)
- Rewrote "Narrow Road" description: simplified wording, fixed apostrophe to &#39;, added double line breaks before each Bible verse

## 2026-03-22 (prev)
- Added full lyrics for "Get Away From Me" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Refuge" to `lyrics.ts`

## 2026-03-22 (prev)
- Updated Powerhouse lyrics to new line-break version with revised verses and chorus in `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Powerhouse" to `lyrics.ts`

## 2026-03-22 (prev)
- Replaced "Album 1–4" placeholder names with real titles: Crossroads Soul Revival, Revolution, Red White and You, Powerhouse

## 2026-03-22 (prev)
- Added full lyrics for "Shackles (On the Narrow Road)" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "The Prodigal" (Come Home) to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "No More" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Jesus Is My Glue" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Jesus is Gonna" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "This Place is Now Mine" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Sin and Soul" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "On That Day" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "I&#39;m Free" (River of Grace) to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Red, White and Blue" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Babylon" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Let&#39;s Dance" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Revolution" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "You&#39;ll See" (Come Meet the Man) to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Looking for Home" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "To Be Your Friend" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "In Your World" (Walk in Your World) to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Let Him Love You" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "When He Rides Again" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "You Know My Name" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Road to Heaven" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "The Odyssey" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Alive Today" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Love One Another" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Give Your Heart to Jesus" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Meet the Judge" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Charlie Kirk's the Bad Man" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Jesus Jam" (All About Jesus) to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Eternity" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Movin' On" to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Mighty Saviour" (Glorious Future) to `lyrics.ts`

## 2026-03-22 (prev)
- Added full lyrics for "Supernova" (Everything&#39;s Falling Apart) to `lyrics.ts`

## 2026-03-22 (prev)
- Added lyrics for "Sneaky Devil" to `lyrics.ts`

## 2026-03-22 (prev)
- Added lyrics for "I'm Wondering" (Why) to `lyrics.ts`

## 2026-03-22 (prev)
- Added lyrics for "Comin' Down Hard" to `lyrics.ts`
- Added lyrics for "Narrow Road" to `lyrics.ts`

## 2026-03-22 (prev)
- Added `<meta name="google-site-verification">` tag to `index.html` for Google Search Console ownership verification

## 2026-03-22 (prev)
- Created `public/robots.txt` (allow all, points to sitemap) and `public/sitemap.xml` for crossroadssoulrevival.com

## 2026-03-21 (prev)
- Replaced `MusicGroup` JSON-LD (unsupported by Google Rich Results) with `Organization` + `WebSite` + `MusicAlbum` schema array in `index.html`

## 2026-03-21 (prev)
- Added favicon and apple-touch-icon (CSR logo) to `index.html`

## 2026-03-21 (prev)
- Added `<meta name="robots" content="index, follow">` and JSON-LD `MusicGroup` structured data to `index.html`

## 2026-03-21 (prev)
- Added `og:url` (https://crossroadssoulrevival.com) and `<link rel="canonical">` to `index.html`

## 2026-03-21 (prev)
- Uploaded band photo; set as `og:image` and `twitter:image` in `index.html`; updated alt text in `IntroText.tsx`

## 2026-03-21 (prev)
- Added full SEO meta tags to `index.html`: title, description, keywords (Jesus, Bible, Christianity, jesus music, worship, praise, christian rock, christian soul, soul music, etc.), og:*, and twitter:card

## 2026-03-21 (prev)
- Removed empty `HeroImage` div (`w-full caret-transparent bg-black`) from `HeroSection/index.tsx`

## 2026-03-21 (prev)
- Removed space above footer (`mt-10` → `mt-0` in `FooterSocialIcons.tsx`) and under VideoList (`mt-2.5` → `mt-0` in `VideoList/index.tsx`)

## 2026-03-21 (prev)
- Moved `VideoList` into `IntroSection/index.tsx` directly under album covers; removed it from `Main/index.tsx`

## 2026-03-21 (prev)
- Moved `ImageGrid` (album covers) into `IntroSection/index.tsx` directly under the welcome text; removed it from `Main/index.tsx`

## 2026-03-21 (prev)
- Removed duplicate `IntroText` from `HeroSection/index.tsx` — welcome text and photo now only appear once under the logo in `IntroSection`

## 2026-03-21 (prev)
- Moved Welcome text block (`IntroText`) directly under the logo image in `IntroSection/index.tsx`

## 2026-03-21 (prev)
- Added Crossroads Soul Revival logo image directly under the video in `IntroSection/index.tsx`

## 2026-03-21 (prev)
- Restored missing video — moved `paddingBottom: 56.25%` aspect-ratio trick back onto the inner wrapper in `IntroVideo.tsx` so the container has height

## 2026-03-21 (prev)
- Removed large gap between video and Welcome — set `pt-6` (was `md:pt-[180px]`) in `IntroText.tsx`, removed `mb-[18px]` from `IntroSection/index.tsx`

## 2026-03-21 (prev)
- Moved video above Welcome/photo — swapped `IntroSection` before `HeroSection` in `Main/index.tsx`

## 2026-03-21 (prev)
- Fixed Welcome/photo hidden under video in `Main/index.tsx` — changed inner grid (`grid-cols-[100%] grid-rows-[1fr]`) to `flex-col` so HeroSection and IntroSection stack vertically

## 2026-03-21 (prev)
- Centered album covers and label in `ImageGrid/index.tsx` — `justify-center` on all screen sizes

## 2026-03-21 (prev)
- Rewrote `FooterCopyright.tsx` for mobile — removed fixed `min-w-[980px]` and `w-[988px]`, fluid `w-full max-w-3xl`, responsive `text-sm sm:text-base md:text-lg`

## 2026-03-21 (prev)
- Center-aligned footer copyright text in `FooterCopyright.tsx` — changed `justify-self-start` to `justify-self-center`

## 2026-03-21 (prev)
- Increased "Crossroads Soul Revival" to `text-lg` on mobile (`md:text-2xl` on desktop) — maximum size that still fits one line with `whitespace-nowrap`

## 2026-03-21 (prev)
- Shrunk "Crossroads Soul Revival" to `text-sm` on mobile (`md:text-2xl` on desktop) with `whitespace-nowrap` so it fits one line

## 2026-03-21 (prev)
- Center-aligned album covers and label on mobile in `ImageGrid/index.tsx`

## 2026-03-21 (prev)
- Decreased Joe Crouch guitar photo size — `w-1/2 max-w-[180px]` on mobile, `md:max-w-xs` on desktop

## 2026-03-21 (prev)
- Removed top spacing on mobile in `IntroText.tsx` — changed `pt-20` to `pt-0` (desktop keeps `md:pt-[180px]`)

## 2026-03-21 (prev)
- Stack album covers vertically on mobile in `ImageGrid/index.tsx` — `flex-col` on mobile, `flex-row` on desktop

## 2026-03-21 (prev)
- Left-aligned all body text after "Crossroads Soul Revival" in `IntroText.tsx`

## 2026-03-21 (prev)
- Moved Joe Crouch guitar photo from below "Founded by" line to directly under "Welcome" heading in `IntroText.tsx`

## 2026-03-21 (prev)
- Inserted Joe Crouch guitar photo below "Founded by producer..." line in `IntroText.tsx`

## 2026-03-21 (prev)
- Increased `IntroText` top padding from `pt-[100px]` to `pt-[180px]` to clear hero image; widened text box from `max-w-[280px]` to `w-[80%]`

## 2026-03-21 (prev)
- Moved Welcome text block from `IntroSection` side panel to below hero image in `HeroSection`; `IntroSection` now shows video full-width only

## 2026-03-21 (prev)
- Fixed `VideoList/index.tsx` mobile responsiveness — removed `min-w-[980px]`, made inner container `w-full md:w-[720px]`, added `px-4 md:px-0` padding

## 2026-03-21 (prev)
- Lowered "Welcome" text another 20px in `IntroText.tsx` — changed `pt-20` to `pt-[100px]`
+++++++ REPLACE
