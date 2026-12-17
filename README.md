# Sunrise Academy — School & College Website

A responsive education institution website built with plain **HTML, CSS and JavaScript**.
It presents a school and college in Savar, Dhaka, with courses, notices, faculty and
an online admission application form.

🌐 **Live site:** https://rayhanislam09ri.github.io/sunrise-academy/
🛠️ **Admin panel:** https://rayhanislam09ri.github.io/sunrise-academy/admin.html

## Features

- Sticky navigation with mobile hamburger menu
- Hero section with animated counters (students, teachers, pass rate)
- Latest notice preview card in the hero
- "Why us" feature grid — teachers, labs, library, sports, transport, digital classroom
- Course catalogue (12 programmes: Primary, Secondary, College, Extra Curricular)
  with **live search** and **category filter chips**
- Notice board with dated announcements and events
- Faculty section with teacher cards
- Online admission form with validation (name, Bangladeshi mobile number, class),
  application ID generation and saving to `localStorage`
- Course **sorting** by fee (low/high) and name, on top of search + filter
- Notice board with **keyword search and category filter** (admission / results / academic / events)
- Teacher **search** by name, role or subject
- **Achievements & board results** section with result cards and a year-by-year table
- **Campus gallery** cards (building, labs, library, playground — pure CSS, no external images)
- **Admission FAQ** accordion (English + Bangla)
- Admission form with **draft autosave** to `localStorage`, inline field errors,
  Bangladeshi mobile validation (`01…` and `+880…` formats), date-of-birth age check,
  a **success summary with reference ID**, and a **print application** button with print CSS
- **AI Assistant chatbot** (bottom-left) with quick-question buttons; answers are generated
  from the live course, notice and teacher data in English and Bangla
- Back-to-top button, active navigation highlighting, skip-link and visible keyboard focus
- SEO meta tags, Open Graph / Twitter cards, SVG favicon and theme colour
- Fully responsive layout for phone, tablet and desktop

## Project Structure

```
sunrise-academy/
├── index.html      # Page structure and content sections
├── admin.html      # Admin panel: applications dashboard, CSV export, notices
├── css/
│   └── style.css   # All styling, responsive breakpoints
├── js/
│   └── app.js      # Course/notice/teacher data, search & filter, form handling
└── README.md
```

## How to Run

No build step needed. Open `index.html` in any modern browser, or serve the folder
with a static server:

```bash
npx serve .
```

## Admin Panel

Open `admin.html` (linked from the site footer) to see a small dashboard:
total/today application counts, a searchable table of admission applications
saved in the browser, applications-by-class summary, CSV export, delete/clear
actions, and the published notice list. It is a front-end demo — data lives in
`localStorage` (`sunriseApplications`) in the same browser that submitted the form.

## Tech Used

- HTML5 semantic markup
- CSS3 — Grid, Flexbox, custom properties, media queries
- Vanilla JavaScript — DOM rendering, IntersectionObserver counters, form validation

## Author

**Rayhan Islam** — BSc in Computer Science & Engineering (Final Year), Uttara University.
Portfolio project for frontend web development practice.
