# Brew Lab — Phase 5 QA report

## Static checks completed

| Check | Result |
|---|---|
| HTML parser | Passed |
| Duplicate element IDs | None found |
| Internal anchor targets | No broken targets found |
| Placeholder `href="#"` links | None found |
| Inline JavaScript syntax | All checked scripts passed |
| `config.js` syntax | Passed |
| Responsive breakpoints present | 380px, 760px, 980px, 1024px, 1180px and portrait tablet rules |
| Reduced-motion CSS rule | Present |

## Important limitations

Automated visual browser testing could not be completed in this environment. Therefore, no claim is made that the page has passed visual rendering, viewport overflow, animation performance, or cross-browser testing. External font and Three.js CDN loading also needs to be checked in a normal browser with internet access.

## Manual browser test matrix

Open `index.html` from a local web server (for example, VS Code Live Server) and check:

| Device class | Viewport | What to verify |
|---|---:|---|
| Desktop | 1440 × 900 | Hero composition, navigation, section rhythm |
| Laptop | 1366 × 768 | Header fit, hero height, scroll behaviour |
| Small laptop | 1280 × 800 | No clipped navigation or content |
| Tablet landscape | 1024 × 768 | Navigation and grid transitions |
| Tablet portrait | 768 × 1024 | Mobile/tablet navigation and card stacking |
| Large mobile | 430 × 932 | Hero, menu, visit section and footer |
| Mobile | 390 × 844 | No horizontal scrolling, usable touch targets |
| Small mobile | 375 × 812 | Heading wraps and menu rows |
| Narrow mobile | 320 × 720 | No clipped text or controls |

## Functional checks

- Open and close the mobile navigation; verify `aria-expanded` changes and Escape closes it.
- Navigate to Story, Menu, Method and Visit using the header links.
- Submit an invalid email; verify an error message appears.
- Submit a valid email with no endpoint configured; verify the form clearly says it is a demo and does not claim the address was stored.
- Configure real booking, directions and social URLs in `config.js`; verify each opens the correct destination.
- Test with reduced motion enabled.
- Test with WebGL unavailable or disabled and confirm the static background remains acceptable.
- Check console errors with internet access and verify fonts and Three.js load.
- Test Chrome, Edge, Firefox and Safari on actual supported devices.

## Release recommendation

The package is a **QA candidate**, not yet a fully browser-certified commercial release. Complete the manual matrix above before selling or deploying it for a customer.
