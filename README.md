# Sunrise Academy — School & College Website

A responsive education institution website built with plain **HTML, CSS and JavaScript**.
It presents a school and college in Savar, Dhaka, with courses, notices, faculty and
an online admission application form.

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
- Fully responsive layout for phone, tablet and desktop

## Project Structure

```
sunrise-academy/
├── index.html      # Page structure and content sections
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

## Tech Used

- HTML5 semantic markup
- CSS3 — Grid, Flexbox, custom properties, media queries
- Vanilla JavaScript — DOM rendering, IntersectionObserver counters, form validation

## Author

**Rayhan Islam** — BSc in Computer Science & Engineering (Final Year), Uttara University.
Portfolio project for frontend web development practice.
