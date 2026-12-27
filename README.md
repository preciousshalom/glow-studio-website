# Glow Studio

A responsive, single-page website for a luxury beauty salon in Nairobi, Kenya. This is a simulated freelance client project, built to practise professional web development: design, JavaScript, version control, deployment, SEO and performance testing.

**Live site:** https://preciousshalom.github.io/glow-studio-website/

![Glow Studio desktop home page](screenshots/desktop-hero.png)

## The brief

A small beauty salon needs an online presence that looks premium, works well on phones, and makes it easy for customers to book. The site had to be static, free to host, discoverable in search, and honest: no invented business details and no fake reviews.

## Features

- Responsive layout for phones, tablets and desktops, with a mobile menu
- Hero, About, Services, Glow AI, Discover, Rewards, The Glow Edit, Gallery, Testimonials, Booking, Contact and FAQ sections
- Gallery with a keyboard-accessible lightbox
- Glow Match quiz: two questions suggest one of three services (rules-based, not artificial intelligence)
- WhatsApp booking button and an enquiry form that builds a pre-filled WhatsApp message
- Menu highlights the section you are reading, and the header gains a shadow on scroll
- Expandable FAQ built with native HTML `details` elements
- Different image treatments: arch crops, soft faded photos and sharp photos

## Screenshots

| Services and gallery                                                      | Mobile home                                 | Mobile menu                                 |
| ------------------------------------------------------------------------- | ------------------------------------------- | ------------------------------------------- |
| ![Desktop services and gallery](screenshots/desktop-services-gallery.png) | ![Mobile home](screenshots/mobile-home.png) | ![Mobile menu](screenshots/mobile-menu.png) |

## Tech stack

- HTML5, with semantic structure
- CSS3: custom properties, Grid, Flexbox, `clamp()` for fluid type and spacing, media queries
- Vanilla JavaScript, with no frameworks or libraries
- Fonts: Cormorant Garamond and Jost (Google Fonts)
- Git and GitHub for version control, GitHub Pages for hosting
- Google Search Console, Lighthouse and PageSpeed Insights for testing

## Performance and accessibility results

Mobile audit, slow 4G emulation:

| Measure                  | First audit | Latest audit |
| ------------------------ | ----------- | ------------ |
| Performance              | 54          | 99           |
| Accessibility            | 97          | 100          |
| Best practices           | 100         | 100          |
| SEO                      | 100         | 100          |
| Largest Contentful Paint | 4.9 s       | 1.7 s        |
| Cumulative Layout Shift  | 0.266       | 0.001        |
| Total Blocking Time      | 460 ms      | 0 ms         |

The first audit ran in Chrome DevTools and the latest in PageSpeed Insights, so the comparison is approximate.

What improved the scores:

- Images converted from PNG to WebP and resized (about 18 MB originally, under 1 MB now)
- Hero image given high fetch priority
- Display fonts preloaded to stop the layout shifting when they arrive
- Brand colour variables fixed so buttons keep enough contrast

## SEO and local search

- Descriptive title and meta description with the Nairobi location
- Open Graph tags for link previews and a canonical URL
- BeautySalon structured data (JSON-LD), checked with the Schema Markup Validator
- `robots.txt` and `sitemap.xml`, with the sitemap submitted in Google Search Console
- Descriptive image alt text, a logical heading order and a short FAQ

No ranking or AI visibility is promised. This is groundwork that makes the site clear to search engines.

## Project structure

```
glow-studio-website/
├── images/
├── screenshots/
├── .gitignore
├── google1aad4143099bc003.html
├── index.html
├── README.md
├── robots.txt
├── script.js
├── sitemap.xml
└── style.css
```

## Placeholders to replace for a real client

This is a demonstration, so these details are intentionally not filled in:

- WhatsApp number: set `WHATSAPP_NUMBER` at the top of `script.js` (country code, no `+`)
- Street address, phone number, opening hours and map link in the Contact section and structured data
- Testimonials: the cards are marked placeholders, to be replaced only with genuine reviews
- Prices, which are not listed
- The Glow AI section links to the rules-based quiz. A real assistant has not been built.
- Rewards: the programme details are described but not built

## Run it locally

No build step is needed. Download or clone the repository and open `index.html` in a browser.

## Lessons learned

- Filenames: spaces and capital letters in image names can break paths on hosting. Lowercase names with hyphens are safer.
- Web fonts can cause layout shift, and preloading the font files fixed it.
- A single broken CSS variable made buttons almost invisible, and the audit's contrast report exposed it.
- Committing in small steps and testing on the live site caught problems early.

## Image credits

## Image credits

All photographs on this site are AI-generated images created with ChatGPT for this demonstration project. They do not show a real salon, real treatments or real clients. A real client would replace them with their own photography.

## Author

precious shalom, web developer. Part of a developer portfolio.
