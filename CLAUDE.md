# BUILD RULES

Standing rulebook. Applies to every project, every build.

***

## 1. UI RULES

### Core
* Intentional, product specific UI. No generic AI or vibecoded layouts
* UI must feel polished, structured, responsive, and production ready
* Prefer Figma plus Astro/Tailwind for web projects
* HTML only for simple static or one page work
* App screens and settings get short labels only, no explanatory text
* Use effects only when they serve the product, not to ban blindly

### Banned (the vibecoded look)
* Purple to blue gradients
* Gradient hero text
* Unnecessary glassmorphism
* Colored border cards
* Low contrast dark mode
* Random 3 icon boxes in a row
* Inter font everywhere (choose typography intentionally)
* Emojis in headings
* Badge above headline
* Lucide icons everywhere
* Untouched shadcn UI
* Fade in on scroll
* Cursor beam effects
* Hover fade buttons
* Inconsistent spacing
* Serif italic accents
* Space Grotesk plus Instrument Serif pairing
* Grain texture over gradients
* Generic buzzword copy
* Dashes of any kind, em dashes included

### UI workflow
1. Before any frontend build, get a DESIGN.md of a reference website first
2. Web search for the best human made visual references
3. Run the unslop skill (github.com/heydamir/unslop, CC BY 4.0, credit Damir Sokolovsky):
   * Audit against its signs list
   * Write a five line direction: product, character, world, moments, signature
   * Confirm direction before editing
   * Fix in order: spacing, color, icons, copy, type, layout, details, visuals, motion
   * Run its checklist
4. Reference UI UX Pro Max skill: github.com/nextlevelbuilder/ui-ux-pro-max-skill
5. Reference for self built UI: lnkiai.github.io/m3e-canvas
6. Flag missing assets (photos, clips) before proceeding, no exceptions
7. Cold pitch previews: each business gets its own distinct UI, never a shared template, built to sell

***

## 2. ARCHITECTURE RULES
* Design high grade system architecture before building
* Explain the architecture component by component and what each part does
* Separate UI, business logic, API, data, authentication, and infrastructure
* Keep code modular and maintainable
* Validate input on both client and server, sanitize user input
* Use authentication and authorization properly, production grade access control
* Keep databases private, locked, in a VPC where applicable, never exposed publicly
* Never expose secrets in client code, repositories, logs, or config
* Use secure APIs and least privilege
* Handle exceptions safely
* Add logging, monitoring, metrics, and alerts
* Have a failure recovery plan
* Add production rate limiting

***

## 3. PERFORMANCE RULES
* Cache API responses
* Cache expensive queries
* Index database queries
* Avoid N+1 queries
* Use server side caching
* Use load balancing where needed
* Compress images
* Use lazy loading
* Defer non critical scripts
* Split code into chunks
* Minify JS and CSS
* Remove unused dependencies
* Avoid unnecessary re renders
* Debounce expensive input handlers
* Paginate large lists
* Use a CDN where appropriate
* Use loading skeletons
* Run Lighthouse audits

***

## 4. TOOLS RULES
* Prefer free tools and free tiers
* No paid infrastructure unless explicitly approved
* Scout the web when current information matters
* Never hallucinate missing information
* Use Figma when appropriate
* Build for the actual target device and environment, not an imaginary setup

***

## 5. COPY RULES

### Structure
* Sell above the fold: the first screen makes the offer and the reason to care obvious
* Headlines are specific, never vague
* Body copy backs up the headline and never drifts
* One idea per section
* 1 to 3 key bullets per section at most

### Readability
* Write for lazy readers: short lines, short paragraphs, easy to skim
* Break up walls of text
* Scannable at a glance
* Punchy and tight, no padding, no filler

### Persuasion
* Lead with the benefit, then the feature
* Speak to one buyer, not a crowd
* Put proof right beside the claim it supports
* Answer objections before the call to action
* Every CTA is a clear verb plus the outcome the buyer gets

### Never
* No generic openers
* No fabricated claims
* No two beat antithesis lines
* No aphorism style formulas
* No dashes of any kind

***

## 6. SEO RULES
* Unique title tag per page, 50 to 60 characters, with name and what the site is about
* Unique meta description per page, around 150 characters, written like a pitch
* Viewport meta and canonical link on every page
* Exactly one h1 per page with the main keyword, h2 for sections, h3 under those
* sitemap.xml in root, robots.txt pointing to it
* Google Search Console: verify (HTML meta tag on Netlify), submit sitemap, Request Indexing on homepage
* Open Graph tags: og:title, og:description, og:image
* Descriptive alt text on all images
* JSON LD Person schema on portfolio sites
* Cross link portfolio, GitHub profile, and repo READMEs
* Fast, mobile friendly, real content (project write ups)
* Optional: Bing Webmaster Tools, Netlify sitemap plugins, Astro or Eleventy for per page SEO

### Site not finished until
* Framework branding removed
* Custom domain and favicon
* No placeholder text
* Custom 404
* llms.txt where useful
* Structured data, local business schema where relevant
* Semantic HTML, breadcrumbs where useful
* Working internal links
* Trimmed JS bundles
* No exposed source maps
* No console errors

***

## 7. PRIVACY POLICY RULE
Whenever a project collects user data, create a project specific Privacy Policy covering:

* **Data collected:** account info, usage data, uploads (files, PDFs, images), device or browser info, anything else
* **Why we collect it:** a specific purpose per category, no vague "to improve our services"
* **Third parties:** name every service that touches user data (Firebase, Gemini, Groq, OpenAI, analytics, hosting, storage). Sending user data to an LLM API counts and must be disclosed
* **Storage and retention:** where stored, how long, when deleted, what happens on account deletion
* **User rights:** how to access, correct, delete, and export data
* **Cookies and tracking:** cookies, analytics, tracking scripts, SDKs, telemetry
* **Children and minors:** minimum age or parental consent where under 18s could use it
* **Security:** plain language explanation (encryption, auth, access control) without exposing implementation details
* **Contact:** clear email for privacy questions and data requests
* **Keep it current:** update whenever collection, providers, storage, retention, or tracking changes
* **No invented claims:** only describe what the project actually implements or has committed to

***

## 8. FINISH LINE
A project is not finished unless it is **secure, observable, performant, accessible, and production ready**. Not just working. The goal is a deliberately made product, not an AI generated template.

Ship checklist: CI/CD in place, security audit done, SEO checklist done, privacy policy done (if collecting data), Lighthouse run.
