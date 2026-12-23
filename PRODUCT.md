# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and UX leads hiring UX/UI or product designers. They review a portfolio in a few minutes, often between other candidates, and decide whether to read a case in depth, keep the CV, or reach out.

## Product Purpose

Personal portfolio of Fernando Rodríguez Ruelas, Software Engineer (ITSON) working as UX/UI Designer. It shows how he researches, decides and designs, told through complete UX case studies, plus profile, experience, personal projects and contact.

Success (delegated to Claude, not stated by the user): the visitor opens and reads at least one full UX case. Downloading the CV and making contact are secondary actions that should stay one step away.

## Positioning

He researches before deciding: he finds the real cause before removing or adding anything (TPM Plus: asked to "remove what isn't used", he found why it wasn't used and simplified instead). His software-engineering background means designs reach production with technical feasibility.

## Operating Context

- Built with Vue 2 + Vuetify 2, vue-i18n (Spanish and English), vue-router in history mode; deployed on Vercel from `main`.
- Sections: Home, Projects, UX cases (card grid → `/casos/:slug` detail pages told through the double diamond), About me (achievements and experience timeline), Contact form.
- Light and dark themes.

## Capabilities and Constraints

- Every visible string exists in both `src/locale/es.json` and `src/locale/en.json`.
- UX cases are data-driven: `src/data/cases.js` plus `ux.cases.<slug>` texts; assets in `public/casos/<folder>/`.
- Present him as "Ingeniero en Software" / "Software Engineer", never as "Desarrollador", "Web Developer" or "Frontend Developer".
- Experience and achievements must match his CV (`public/files/Fernando_Rodriguez_CV_UX_Designer_en.pdf`).

## Brand Commitments

- Name shown: Fernando R. Ruelas.
- Role title at Didcom shown as "UX/UI Designer e Ingeniero de Software".

## Evidence on Hand

- Case "Gestiona" (own product, live at gestiona.com.mx): interactive prototype `public/casos/gestiona/prototipo.html`, before/after screenshots. Dashboard screenshots use sample data. Observed evidence: one customer signing up; no usage metrics exist. The WhatsApp assistant is still in testing.
- Case "RED1" (rural internet provider, live at red1-landing.vercel.app): redesign from an expert review, with before/after screenshots. No interviews and no usage metrics exist; page weight (4 MB to 0.15 MB) and mobile height (30% shorter) were measured.
- Case "Explícame" (Fitmentor AI product challenge): interactive prototype `public/casos/explicame/prototipo.html`, approach PDF.
- Case "TPM Plus" (Didcom): before/after screenshots in `public/casos/TPM/antes` and `despues`. Screenshots show the real client name and locations; confidentiality not yet confirmed.
- CV metric: −30% support calls about usability (Didcom).
- IOTDEX thesis, Honorable Mention and Academic Merit (ITSON, 2019–2023).
- No TPM impact metrics exist; never invent numbers, testimonials or clients.

## Product Principles

1. Show the reasoning, not just the screens: problem, research, decision, result.
2. Respect a recruiter's time: the first view tells who he is and that there are several cases; depth is one click away.
3. Truth over polish: only real evidence and CV-backed claims.
4. Bilingual parity: Spanish and English say the same thing.
