# Dashboard Architect

**Think. Design. Prompt. Build.**

An English-language, undergraduate learning lab for AI-assisted dashboard design. It guides students from a dataset to an independently implemented and evaluated dashboard. It does not generate or host the dashboard, call an AI API, or automatically send data to a chatbot.

## Two ways to learn

- [Guided journey](https://hadifadl.github.io/dashboard-architect/wizard/): beginner-friendly, one question or activity at a time, with ten sequential missions, a mission map, visual chart challenge, and learning portfolio. The original workspace is unchanged apart from a navigation link.
- [Advanced workspace](https://hadifadl.github.io/dashboard-architect/): all stage tools visible together, for independent work.

Both versions use the same lessons and prompt engine. Each saves its own progress locally; export/import JSON to transfer project data between them. Wizard-specific challenge data is retained in wizard exports, but the advanced workspace does not track the extra visual challenge. In the wizard, correct quizzes, reflections and validation checks are required to complete missions. The student can revisit completed missions; changing decisions requires downstream review. Open `/wizard/` on the local server for the guided experience.

## Run locally

No build or package installation is required. From the repository root:

```sh
python -m http.server 8000
```

Open http://localhost:8000. Use a modern browser. Opening index.html directly with file:// is not supported because the site uses JavaScript modules.

## Publish with GitHub Pages

In repository Settings → Pages, select **Deploy from a branch**, then **main** and **/(root)**, and save. Once deployment succeeds, the expected URL is https://hadifadl.github.io/dashboard-architect/. The repository includes .nojekyll; no build pipeline is required.

## Learning flow

1. Dataset understanding
2. Data quality and preparation
3. Business understanding
4. Exploratory analysis
5. Metrics and KPIs
6. Visualization selection
7. Dashboard design
8. Interactivity
9. Implementation
10. Evaluation and refinement

Each stage contains a lesson, example, common mistake, student inputs, a feedback quiz, a live prompt, AI response notes, a validated decision and checkpoints. Guided mode is the default; collaborative and direct modes are available. Prompts incorporate earlier inputs and explicitly label unverified work. A student can revisit any stage; changing previously completed work invalidates its completion and downstream completed stages. Completion is self-reported, not an instructor grade.

Students can describe their own dataset, upload CSV/JSON/XLSX, or download a synthetic teaching sample. The profile includes inferred types, missing values, nonmissing distinct string representations and exact duplicate rows. Profiling is descriptive, not semantic validation. CSV expects comma-separated text with a header; JSON accepts arrays of objects or arrays of rows with a header; XLSX reads only the first worksheet. Limits: 10 MB, 100,000 data rows and 200 columns. The Excel parser (SheetJS 0.20.3) loads from its CDN on demand; network access is required for XLSX. CSV/JSON and built-in samples have no runtime third-party dependency. For sensitive data use sanitized descriptions or offline CSV with no confidential identifiers.

The implementation target can be Power BI, Tableau, Excel, Python, web or technology-independent. Students use a separate chatbot or their chosen dashboard tool. Copying/downloading a prompt records up to five distinct recent versions per stage. Raw input dataset rows are not persisted; profile metadata, entered text, AI responses and prompt versions are saved to browser localStorage. Do not include confidential information in prompts or exports. Chatbot privacy policies apply once you paste information into them. No accounts, cross-device sync or paid service is needed.

Export or import a JSON project for portability. Open the project report to export Markdown or use browser Print / Save as PDF. Export before clearing browser data or starting another project.

## Source structure

- index.html: application shell
- styles.css: responsive Data Journey / Data Studio theme; light, dark, system and reduced-motion support
- lessons.js: educational content, quizzes and synthetic datasets
- core.js: dataset parsing, profiling, project validation and prompt generation
- app.js: interface, local persistence, report/export and interaction logic
- tests/core.test.js: core regression tests (Node 18+)

Run core tests with `node --test` or `npm test` (no dependencies).

The project intentionally uses plain HTML, CSS and JavaScript modules rather than a frontend build system to simplify GitHub Pages deployment and classroom maintenance.
