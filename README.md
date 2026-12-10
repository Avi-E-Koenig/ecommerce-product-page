# Frontend Mentor - E-commerce product page solution

This is a solution to the [E-commerce product page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ecommerce-product-page-UPsZ9MJp6). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [Running it locally](#running-it-locally)
  - [Decisions the design left open](#decisions-the-design-left-open)
  - [Accessibility trade-offs](#accessibility-trade-offs)
  - [What I learned](#what-i-learned)
  - [What tripped me up](#what-tripped-me-up)
  - [Accessibility checks](#accessibility-checks)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

A sneaker product page with an image gallery, a lightbox, a quantity picker and a cart. Built as part of Frontend Mentor's Introduction to web accessibility path and reviewed against WCAG 2.2 AA, with known exceptions where the design's own colours fall short (see [Accessibility trade-offs](#accessibility-trade-offs)).

### The challenge

Users should be able to:

- View the optimal layout for the site depending on their device's screen size
- See hover states for all interactive elements on the page
- Open a lightbox gallery by clicking on the large product image
- Switch the large product image by clicking on the small thumbnail images
- Add items to the cart
- View the cart and remove items from it

### Screenshot

![The page at 1440px: the cart panel is open under the header with three pairs for $375.00 and a Checkout button, the second thumbnail is hovered, and the badge on the cart icon shows 3](./screenshots/desktop-cart.jpg)

![The lightbox at 1440px: a large second product image over a dimmed page, with a close button, previous and next arrows, and four thumbnails below with the second one selected](./screenshots/desktop-lightbox.jpg)

<img src="./screenshots/mobile-cart-empty.jpg" alt="The page on a 375px phone with the cart panel open over the product photo, saying Your cart is empty." width="375">

### Links

- Solution URL: [E-commerce product page on Frontend Mentor](https://www.frontendmentor.io/solutions/e-commerce-product-page-dialog-lightbox-disclosure-cart-sass-ts-9DILg-Umxx)
- Repository URL: [github.com/Avi-E-Koenig/ecommerce-product-page](https://github.com/Avi-E-Koenig/ecommerce-product-page)
- Live Site URL: [avi-e-koenig.github.io/ecommerce-product-page](https://avi-e-koenig.github.io/ecommerce-product-page/)

## My process

Colours, type, spacing and the hover states come from the Figma file. Positions were compared with the Figma frames at 375px, 768px and 1440px, including the lightbox, both cart states and both menus.

### Built with

- Semantic HTML5: a `<header>` with the main `<nav>`, the gallery and the product details as labelled `<section>`s, real `<button>`s for every action, `<output>` for the quantity
- CSS Grid and Flexbox, mobile first, with `em` breakpoints so the layout follows the user's text size
- Sass (modules and tokens)
- Strict TypeScript, one small module per feature: gallery, lightbox, menu, quantity, cart. Compiler options live in [`tsconfig.json`](./tsconfig.json) (strict, ES2022 modules, `src/` → `build/js/`), which `npm run build` uses through `tsc -p tsconfig.json`
- Two native `<dialog>`s opened with `showModal()` (lightbox and menu) and one disclosure (cart)
- Kumbh Sans, self-hosted (variable weight, latin subset, SIL Open Font License)
- GitHub Actions to build and deploy to GitHub Pages

### Running it locally

The compiled CSS and JS go to `build/`. Browsers block ES modules on `file://`, so it needs a local server:

```bash
npm ci
npm run build
npm run serve
```

### Decisions the design left open

- **Three layouts:** a full-width photo with arrows on phones (375px design), one 608px column on tablets (768px, from the Figma tablet frame), and gallery beside details from 1024px (64em). Between 1024px and the 1440px design, the 128px gap between them shrinks first.
- **The lightbox opens on every screen size.** The design only draws it on desktop, but the brief asks for it from the large image, and my first version (desktop only) left phone users without it. On smaller screens the image shrinks to fit (`min(550px, 100vw − 48px, 100svh − 13rem)`) and the arrows move inside it. The button that opens it is laid over the main image; the mobile arrows come later in the HTML, so they sit on top and still work.
- **The lightbox and the page share the image.** The lightbox opens on the image the page shows, and when it closes the page shows the last image you looked at.
- **The cart is a disclosure, not a dialog.** The panel is a small popover with one item and one button, so it doesn't trap focus: the cart button toggles `aria-expanded`, the panel comes next in the tab order, and Esc or a click outside closes it.
- **Add to cart adds to what is already there and keeps the picker's value,** as in the design's filled-cart frame (picker 3, cart 3). At 0 it shows "Choose a quantity first" under the purchase row (a status region, also the button's description), cleared on the next quantity change; Checkout likewise says on screen that it isn't part of the demo. Only these error hints are visible; successes stay screen-reader only, since the badge already shows them. I kept the button enabled, because a disabled button can't be focused and gives no reason. Making the hint visible came from community feedback.
- **Removing the item** would leave focus on a button that just disappeared, so focus moves to the cart's heading and the screen reader hears that the cart is empty.
- **Checkout** isn't part of the brief. It says so to screen readers instead of silently doing nothing.
- **Added: a focus ring** on every link and button: dark, with a white band inside it, so it shows on white, on the photos and on the dimmed backdrops. The design only shows hover states.
- **Added: hover where the design has none:** the logo, menu button and −/+ buttons fade, and the menu links get the nav's orange bar as an underline.
- **The avatar is a placeholder link** ("Your account"), like the nav links: the design gives it a hover ring, so it reads as something you can click.
- **Hidden text for prices:** "Price: $125.00", "50% off", "Original price: $250.00", and "times" in the cart line, so they make sense read aloud.

### Accessibility trade-offs

These are the design's own colours, kept as designed. In each case the information or state is also given another way.

- **Cart count badge: white on orange is 2.54:1,** under the 4.5:1 that WCAG 1.4.3 Contrast (Minimum) asks for 10px text. The count is also in the cart button's accessible name ("Cart, 3 items").
- **The −/+ icons are 2.39:1** (orange on the light grey stepper), under the 3:1 that 1.4.11 Non-text Contrast asks for. The buttons are named "Decrease quantity" and "Increase quantity".
- **The selected thumbnail's orange ring is 2.54:1** on white (1.4.11). The selected thumbnail also gets a white veil, and `aria-current="true"` tells assistive technology which one it is.
- **The remove (bin) icon is 1.64:1** on white (1.4.11). It darkens on hover and focus, and its name says what it does.

### What I learned

**One gallery function, two galleries.** `createGallery(root)` finds its image, arrows and thumbnails inside the element it's given, so the page and the lightbox are two calls with no shared state. It returns the current index and a `show()` method, which is all the lightbox needs to open on the right image and hand it back:

```ts
opener.addEventListener("click", () => {
  lightbox.show(page.index, false);
  dialog.showModal();
});

dialog.addEventListener("close", () => page.show(lightbox.index, false));
```

**Changing an image's `src` is silent.** A screen reader doesn't announce it, so the gallery updates the image's `alt` and writes "Image 2 of 4" into a polite live region.

**A status region ignores repeated text.** Clicking Add to cart twice at 0 writes "Choose a quantity first" twice, and the second time nothing changes, so nothing is announced. The cart clears the region first and writes the message a moment later.

**Some layout is not text.** At a 32px default font, rem-based icon spacing and the photo height doubled and pushed the header past a 320px screen. The icons, the gaps between them and the photo are in px now; everything that holds text stays in rem.

### What tripped me up

- **The disappearing remove button.** After the item is removed, the button is hidden, and browsers send focus back to the top of the page. Moving focus to the panel heading (`tabindex="-1"`) keeps keyboard users in the cart.
- **The dialog's `close` event fires a moment after Esc,** not right away. My first test checked the page image before the event had run.

### Accessibility checks

- Keyboard and mouse, scripted, 76 checks in each of Chromium, Firefox and WebKit: the gallery arrows and thumbnails, the lightbox on desktop and on a phone (focus in, Esc, close button, backdrop click, focus back to the opener), the quantity and add-to-cart messages, the cart panel at three widths (open, Esc, outside click, remove → focus on the heading), and the menu at two widths, including `aria-expanded` on its button.
- axe-core (WCAG 2.2 A/AA and best practices) at 1440px and 375px, and with the lightbox, the cart and the menu open: no violations.
- html-validate: no errors.
- A sweep from 320px to 1920px, landscape phones, 200% and 400% zoom, and 200% text: no overflow.

### Continued development

- Test with a real screen reader (NVDA and VoiceOver), not only in scripted checks.
- Swipe between images on touch screens.

### AI Collaboration

I used [Claude Code](https://claude.com/claude-code) as a pair programmer:

- I chose the stack and the patterns: a modal `<dialog>` for the lightbox and the menu, a disclosure for the cart, −/+ buttons around an `<output>`, and how Add to cart behaves. Claude imported the Figma file, read the values from it, and drafted the markup, Sass, TypeScript and this README.
- Scripted checks compared the build with the Figma frames, ran every interaction by keyboard and mouse in three browser engines, ran axe-core in each state, and swept screen sizes, zoom and text size.

## Author

- Frontend Mentor - [@Avi-E-Koenig](https://www.frontendmentor.io/profile/Avi-E-Koenig)
- GitHub - [@Avi-E-Koenig](https://github.com/Avi-E-Koenig)
