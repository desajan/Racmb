# Rotaract Club of Matribhumi Baluwatar website

Run `node preview.js` from this folder for a local preview at `http://127.0.0.1:4173/`. The production site is [racmb.vercel.app](https://racmb.vercel.app/), deployed from the private `desajan/Racmb` GitHub repository with Vercel Framework Preset **Other**. The saved event archive works without an Instagram token.

## Pages and content

- `index.html`: club introduction, RY 2026–27 theme, work, a sponsoring Rotary club introduction, family, joining and contact.
- `events.html`: 18 curated club activities posted from **1 July 2026** onward, with local images, search, category filters and links to the original Instagram posts. The date shown is the post date, which may differ from the event date. Birthday and greeting posts are excluded. The archive remains visible if Meta access expires.
- `members.html`: Board of Directors, followed by regular members.
- `projects.html`: redirects older bookmarks to Events.

The clean paths are configured in `vercel.json`: `/about`, `/theme`, `/family`, `/join`, and the other homepage sections serve `index.html` and scroll to their section without showing a hash in the URL. `/events` and `/members` serve their respective pages. Old `.html` links redirect to the clean paths. `preview.js` mirrors those routes locally.

The landing page has a prominent welcome headline, a short club introduction, and Join us / Learn more links. The welcome text enters in a short sequence and the central logo animates gently within the white hero on each homepage load or refresh; there is no full-screen intro. Page headings and section content appear as they enter the viewport, with subtle feedback on navigation, photos, and cards. The page uses `images/logo/clublogo.png` in the header and fixed circular hero logo. Seven smaller colored circles overlap the rotating outer ring, each with a number and short focus-area name. The labels counter-rotate so they stay upright. Clicking any circle opens the [Rotary areas of focus page](https://rotary.ie/foundation/areas-of-focus/) in a new tab. Edit the labels and full names in `index.html` and their colors in `style.css`. Visitors who request reduced motion see a static ring. The theme section uses a larger `images/logo/thematiclogo.png` with a gentle floating animation.

The archive records are in `data/events-2026.js`. Event images are in `images/events/2026/`. To add or correct an event, edit its title, category, summary, post date, permalink and image path in that data file. Categories currently used are Service, Learning, Fellowship, Culture and Leadership. The event count badge in `events.html` and the homepage event link should be updated if the archive count changes.

## Update people and contacts

- Board and member details are at the top of `script.js`. Each profile shows phone, email and Instagram, with clickable icons for real details. Empty fields display the requested `970******` and `contactgmail@gmail.com` placeholders and cannot be clicked. Board photos are in `images/bod/`; newly synced member portraits are in `images/members/` and referenced by `imagePath`.
- The parent Rotary club introduction is in the `id="sponsor"` section of `index.html`; its summary is based on the linked District 3292 club page. The five family clubs and leaders are in `familyClubs` near the top of `script.js`. The sponsoring Rotary club sits above a compact row of four youth clubs, which scrolls sideways on narrow screens. Family portraits are in `images/Family/`; the About photo is `images/gallery/family.jpg`. Add Bivan's phone and email to `familyClubs` when available; empty contacts show the requested placeholders. Family cards omit Instagram until those handles are provided.
- The President, Charter President and Charter Secretary messages are in the `id="messages"` section of `index.html`. Three message cards appear in one row; clicking one opens the full message. The President message is a draft prepared for RY 2026–27; edit it there before publishing a revised version if needed.
- The club social URLs are in the contact section and all page footers. `Email us to join` and the member email icons open Gmail with only the recipient filled in; the visitor writes the subject and message.

## Optional automatic Instagram updates

The site contains a Vercel Function in `api/events.js`. Once configured, it can show newer posts above the saved 2026 archive. The function reads recent Instagram media, excludes birthday posts, and returns likely events. Add `#RACMBEvent` to future event captions to improve detection. The site does not need this function for the 2026 archive.

The Meta app **RACMB Website** (app ID `3872088279612524`) is linked to the club's business portfolio. Its Facebook Login route was tested with only `instagram_basic`, `pages_show_list` and `pages_read_engagement` permissions for the club Page (`865517389972680`) and Instagram account (`17841477412924541`). A tested Page token was short lived. Meta prompted for the account password when extending it. The account owner must complete that password step; no token is stored in this website.

When a durable read token is available:

1. In the existing Vercel project **racmb → Settings → Environment Variables**, add `INSTAGRAM_ACCESS_TOKEN` as a secret for Production. The Instagram account ID is already the default in `api/events.js`; `INSTAGRAM_USER_ID` is optional if that account changes. Redeploy.
2. Open `/api/events` on the deployed site and check for an `events` array. Open `events.html` to see newer posts alongside the saved archive. If the token expires, renew it in Vercel.

Never paste the token into HTML, JavaScript served to visitors, a commit or a chat message. The function sends it only to Meta from the server. The optional feed is cached for one hour.

The site does not collect visitor data or send messages. Animations follow the visitor's reduced motion setting.
