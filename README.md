# Gourab Karmakar — Portfolio

**Data Infrastructure & Systems Engineering**

*Engineering the Future. Preserving the Roots.*

A personal professional portfolio exploring the foundations of reliable data infrastructure, distributed and emerging computational systems, and responsible technological development. The website brings together my engineering work, research interests, professional journey, cultural heritage, sustainability initiatives and community leadership.

> This repository is under active development. The website is being built incrementally, with each component designed, implemented and refined before integration into the complete portfolio.

## Roots & Radiance

Roots & Radiance is my long-term interdisciplinary vision: to connect technological progress with cultural continuity, sustainability and responsible development.

**Roots** represent identity, heritage, knowledge and values. **Radiance** represents engineering, intellectual curiosity and the possibilities of emerging technologies. Together, they inform an approach to designing resilient, scalable, resource-efficient and maintainable systems that create lasting value.

## Website architecture

The planned portfolio is organized around eight distinct routes.

| Navigation | Route | Purpose |
| --- | --- | --- |
| Home | `/genesis` | Introduction, professional identity, featured work, CV and the Roots & Radiance vision |
| About | `/whoami` | Personal narrative, cultural roots, values and engineering philosophy |
| Focused Area | `/domains` | Data infrastructure, systems engineering and supporting intellectual domains |
| Research | `/research` | Quantum and hybrid computing, sustainability, resource optimization and cultural preservation |
| Journey | `/timeline` | Interactive chronology of professional, intellectual and community development |
| Projects | `/builds` | Engineering case studies, experiments, prototypes and long-term technical initiatives |
| Blogs | `/logs` | Technical writing, research notes, field observations and professional reflections |
| Contact | `/interface` | Professional networking, collaboration, contact information and CV |

## Engineering focus

The portfolio will document work and research across four main areas:

- **Trusted data infrastructure for responsible AI** — distributed processing, automated data engineering, synthetic data, privacy-preserving federated learning, quality, governance and observability.
- **Systems engineering** — operating-system fundamentals, database storage engines and distributed storage.
- **Quantum research** — quantum data models, quantum-aware indexing, hybrid quantum–classical database architectures and quantum-aware operating systems.
- **Sustainability, culture and heritage** — resource-efficient computing, cultural heritage infrastructure and digital archival systems.

Engineering case studies will distinguish proposed architectures from implemented systems, measured benchmarks and validated research findings.

## Visual identity

The personal **Frostfalcon / Go.** logo is the opening visual signature. It assembles through a choreographed SVG animation and then settles into the navbar.

The planned website palette reflects the Roots & Radiance philosophy:

| Colour | Hex | Role |
| --- | --- | --- |
| Canvas Ivory | `#F4F0E6` | Main canvas |
| Charcoal Ink | `#242522` | Typography and dark sections |
| Picasso Blue | `#34566F` | Engineering and research |
| Burnt Terracotta | `#B85C38` | Creative accent |
| Muted Ochre | `#C4A46B` | Culture and heritage |

The current logo retains its original colour scheme.

## Technology stack

- HTML5 and CSS3 — semantic structure, responsive layout and transitions.
- JavaScript — component behavior and animation orchestration.
- SVG and Web Animations API — layered logo artwork and choreography.
- React 18+ and React DOM — reusable logo component and portal-based navbar docking.
- Git and GitHub — version control and incremental development.

The standalone prototype does not require a JavaScript framework or package installation.

## Repository structure

```text
.
├── index.html          # Standalone logo-intro prototype
├── styles.css          # Layout, brand styling and responsive behavior
├── intro.js            # Logo choreography, docking and animation fallbacks
├── PortfolioLogo.jsx   # Reusable React logo component
└── README.md          # Project overview and development guide
```

## Running the current prototype

Keep the HTML, CSS and JavaScript files together in the same directory, then open `index.html` in a modern browser.

Alternatively, if Python 3 is installed, start a local development server from the repository root:

```bash
python -m http.server 8000
```

Visit `http://localhost:8000`.

### React integration

The React component can be incorporated into an existing React 18+ application with `react-dom` installed.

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
          <a
            ref={navLogoRef}
            className="navbar-logo-slot"
            href="#top"
            aria-label="Gourab Karmakar — Home"
          />
        </div>
      </header>

      <PortfolioLogoIntro targetRef={navLogoRef} />
    </>
  );
}
```

The component uses a React portal to render the final logo into the empty navbar slot. Keep the intro component mounted after docking. The optional `onRevealStart` and `onSettled` callbacks can coordinate page transitions.

The standalone HTML provides a static logo when JavaScript is disabled or fails to load. The animated implementations support reduced-motion preferences, unavailable animation APIs and interrupted transitions.

## About the author

**Gourab Karmakar**

Data Infrastructure & Systems Engineering

My interests extend across foundational computational systems, responsible technology, sustainable innovation and the preservation of cultural knowledge.

*Engineering the Future. Preserving the Roots.*
