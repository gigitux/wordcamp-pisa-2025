Modern, reactive UIs with the Interactivity API
===============================================

This repository contains the example code used (and slightly extended) for the talk **“UI moderne e reattive: il futuro di WordPress con blocchi e Interactivity API”** presented at **WordCamp Pisa 2025** – Track 2, *Code / Plugins / APIs*.

👉 Talk: [`UI moderne e reattive: il futuro di WordPress con blocchi e Interactivity API`](https://pisa.wordcamp.org/2025/session/ui-moderne-e-reattive-il-futuro-di-wordpress-con-blocchi-e-interactivity-api/)

### Project goal

- **Show a comparison** between a classic TODO app built with “plain” JavaScript and a version powered by the **WordPress Interactivity API**.
- **Demonstrate** how to turn blocks into interactive components that respond to user actions in real time.
- **Provide reference code** for people who attended the talk (or watch it later) and want to experiment locally.

### Code structure

- `src/todo-plain-js` – Implementation of the TODO app using traditional JavaScript, imperative DOM manipulation, and manual state management.
- `src/todo-interactivity-api` – Equivalent implementation that uses the **Interactivity API** for reactive state, automatic DOM updates, and a smoother UX.
- `interactivity-api-demo.php` – Main plugin file, registering the blocks / examples used in the demo.

### How to use this repository

1. **Clone the repository** into your WordPress `plugins` directory.
2. (Optional but recommended) Use the local development environment defined in `.wp-env.json`.
3. **Activate the plugin** “Interactivity API Demo” from the WordPress admin.
4. Add the example blocks to a page or template and play with the TODO app in both variants.

### Slides

The slides for the WordCamp Pisa 2025 talk are included in this repository:

- [`slides/wordcamp-pisa-2025-interactivity-api.pdf`](slides/wordcamp-pisa-2025-interactivity-api.pdf)

### Notes

- The code is intentionally **educational**: readability is preferred over micro-optimizations.
- Feel free to tweak it, break it, and refactor it: the goal is to help you better understand how to build modern, reactive UIs with the **WordPress Interactivity API**.
