
# Accessibility Report

## Overview

Accessibility was considered throughout the development of this portfolio, with particular attention to semantic structure, readability, keyboard navigation, responsive layouts, motion preferences, and interactive artwork.

Accessibility improvements were evaluated through automated audits, source inspection, and manual testing.

## Initial Findings and Corrections

Early accessibility testing identified insufficient color contrast in navigation links and contact information.

The following corrections were implemented:

- Replaced the original Mauve Bark (#6D5148) with Espresso Brown (#241613) to improve text contrast.
- Lightened the original Dusty Rose (#CB8380) to #D99A96 to improve contrast with dark text.
- Updated navigation hover and keyboard-focus text colors to use var(--primary-text).
- Corrected a missing closing bracket in the CSS media queries.

## Semantic HTML

All seven pages use semantic HTML to communicate their structure and purpose.

- Header, navigation, main, and footer landmarks
- Logical heading hierarchy
- One primary H1 heading per page
- Descriptive page titles and metadata
- Figures and captions for project artwork
- Description lists for project metadata
- Native buttons for interactive controls
- Descriptive navigation labels
- Current-page navigation indicators

## Image Accessibility

- Descriptive alternative text for meaningful artwork.
- Empty alternative text for decorative images and icons with accessible parent controls.
- Captions providing additional context for project screenshots and artwork.
- Fullscreen lightboxes for inspecting detailed images.
- Static alternatives for animated artwork.
- Explicit image dimensions and reserved gallery space to reduce unexpected layout shifts.

## Keyboard Navigation

- Skip-to-main-content links on every page.
- Visible keyboard-focus indicators.
- Keyboard-accessible navigation and interactive controls.
- Enter and Space activation for native buttons.
- Arrow-key navigation within artwork galleries.
- Home and End navigation within standard project carousels.
- Escape-key dismissal of image lightboxes.
- Focus restoration after closing lightboxes.
- Keyboard-accessible Project Garden controls.

## Color and Readability

- Separate light and dark color palettes.
- CSS custom properties for consistent theme colors.
- Improved contrast between text and background colors.
- Persistent theme preferences between pages.
- Responsive typography and content spacing.
- Readable text without relying exclusively on color to communicate information.

## Motion Accessibility

The portfolio includes a universal animation control across all seven pages.

- Respects the prefers-reduced-motion system preference.
- Allows visitors to manually pause or resume animations.
- Preserves animation preferences between pages.
- Provides static alternatives for animated GIFs.
- Disables ScrollReveal effects when animations are paused.
- Avoids smooth back-to-top scrolling when animations are paused.
- Pauses the navigation logo between periodic animation cycles.

## Interactive Components

### Project Garden

- Native keyboard-accessible plant buttons.
- Descriptive accessible labels.
- Discovery progress indicators.
- Live status updates.
- Accessible reset functionality.
- Direct links to discovered projects.

### Standard Project Carousels

- Accessible previous and next buttons.
- Slide indicators and position announcements.
- Keyboard and touch navigation.
- Descriptive image captions.

### Fanned Artwork Galleries

- Native buttons for selecting and enlarging artwork.
- Accessible labels describing each interaction.
- Managed keyboard focus.
- Keyboard and swipe navigation.
- Reserved layout space during initialization.

### Image Lightboxes

- Native HTML dialog elements.
- Accessible close controls.
- Escape-key support.
- Background-click dismissal.
- Image descriptions and captions.
- Focus restoration to the originating control.

## Responsive Accessibility

The website was tested at the following viewport dimensions:

- 360 x 800
- 390 x 844
- 768 x 1024
- 1024 x 768
- 1440 x 900
- 1920 x 1080

Responsive testing included navigation, artwork galleries, text readability, decorative borders, touch interactions, and floating controls.

Additional testing was performed using Chrome, Firefox, Edge, and Safari on an iPhone.

## Progressive Enhancement

Core portfolio content remains available without JavaScript.

Interactive features enhance the experience when JavaScript is available, while project descriptions, artwork, navigation links, and resume information remain accessible through HTML.

## Automated Accessibility Testing

Final PageSpeed Insights results recorded in December 2026:

| Page | Desktop | Mobile |
| --- | ---: | ---: |
| Homepage | 100 | 100 |
| Projects | 100 | 100 |
| Tinted Isle | 100 | 100 |
| HiveBlinds | 100 | 100 |
| Shroom to Breathe | 100 | 100 |
| Resume | 100 | 100 |
| Clustre Studio | 100 | 100 |

All 14 final PageSpeed Insights accessibility assessments achieved a score of 100.

Additional Lighthouse testing was performed in dark mode, with accessibility scores of 100 across all seven pages on desktop and mobile.

## W3C Validation

Final validation was completed following performance optimization.

| File | Result |
| --- | --- |
| index.html | Passed |
| projects.html | Passed |
| tinted-isle.html | Passed |
| hive-blinds.html | Passed |
| shroom-to-breathe.html | Passed |
| resume.html | Passed |
| clustre-studio.html | Passed |
| style.css | Passed |

All eight final validation checks passed.

## Testing Resources

- W3C Nu HTML Checker: https://validator.w3.org/nu/
- W3C CSS Validator: https://jigsaw.w3.org/css-validator/
- PageSpeed Insights: https://pagespeed.web.dev/
- Chrome DevTools and Lighthouse

## Limitations and Continued Maintenance

Automated accessibility scores do not guarantee complete accessibility or full WCAG conformance.

Comprehensive assistive technology testing, including dedicated screen reader testing, remains an opportunity for future improvement.

Accessibility should be reassessed whenever new artwork, content, interactive features, or design changes are introduced.