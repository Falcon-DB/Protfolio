# Frostfalcon / Go. — logo intro revision

This is a focused revision of the supplied component, preserving the SVG artwork, palette and choreography.

## Run the standalone version
Keep `index.html`, `styles.css` and `intro.js` in the same folder. Open index.html in a modern browser, or serve the directory with your usual development server.

The default HTML puts the one SVG inside the navbar, so disabling or failing to load JavaScript leaves a static logo and no blocking overlay. Reduced motion, missing Web Animations API support, interruption, resize, hidden-tab transitions and a watchdog all settle to the same visible navbar state.

## React integration
Use `PortfolioLogo.jsx` in React 18 or later with react-dom. The final logo is mounted using a React portal into the target (not moved outside React's ownership).

```jsx
import { useRef } from 'react';
import { PortfolioLogoIntro } from './PortfolioLogo';
import './styles.css';

export default function App() {
  const navLogoRef = useRef(null);
  return (
    <>
      <header className="navbar">
        <div className="navbar-inner">
          <a ref={navLogoRef} className="navbar-logo-slot"
             href="#top" aria-label="Gourab Karmakar — Home" />
        </div>
      </header>
      <PortfolioLogoIntro targetRef={navLogoRef} />
    </>
  );
}
```

Keep the target an empty, sized slot managed by the component. The callbacks `onRevealStart` and `onSettled` remain optional, and the latter runs after React commits the navbar portal. Keep the intro component mounted after it has settled; unmounting it will also remove its portal.

The standalone no-JavaScript fallback is in index.html. A React application still needs React and JavaScript to run.

## Navbar position
The maximum navbar width is now 1184px instead of 1160px, and horizontal padding is 16px instead of 24px, so the logo is up to 20px closer to the left edge on wide displays and 8px closer on narrow screens. The logo remains 74 × 54px. Adjust `--nav-max-width` or `--nav-inline-padding` in styles.css for fine-tuning.

## Scope
Only the animated intro/brand element is included. The full portfolio can be developed separately, element by element.
