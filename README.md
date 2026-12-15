# Dessert Finder

A responsive, zero-dependency web application that recommends desserts based on available ingredients, maximum preparation time, and oven availability.

## Features

- Live Multi-Criteria Filtering: Filter recipes by selected ingredients, maximum preparation time, and no-oven mode, with instant result count updates (aria-live).
- Flexible Sorting: Sort results by best match and optionally by shortest preparation time.
- Per-Recipe Countdown Timer: Built-in Start / Pause / Reset timer with a synthesized completion sound alert.
- Responsive and Accessible UI: Designed for desktop and mobile screens with clear focus states and keyboard accessibility.

## Tech Stack

- HTML5
- CSS3 (CSS Grid, Flexbox, responsive layout)
- Vanilla JavaScript (ES6+)

## Getting Started

No build step or package installation is required. open index.html directly in any modern web browser.

## Project Structure

- index.html - Page structure, filter controls, and results container
- style.css - Layout, responsive grid, states, and visual styling
- script.js - Recipe filtering, sorting, card rendering, timer logic, and audio alert
