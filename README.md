# GIS 4030 / GIS 5030 · Geospatial Data Management
Saint Louis University — Spring 2027

A ready-to-publish static course website. It uses standard HTML, CSS and JavaScript.
No package installation, Jekyll theme, build commands, API keys or backend are required.

## Publish on GitHub Pages

1. Extract the ZIP on your computer.
2. Create a GitHub repository (for example, `GIS4030-5030`).
3. Upload the **contents** of the extracted folder, including the `assets/` directory. The repository root should contain `index.html`. Do not upload the ZIP itself.
4. Commit the files to the `main` branch.
5. In the repository's **Settings → Pages**, choose **Deploy from a branch**.
6. Choose branch `main`, folder **/(root)**, and save. Wait for the Pages deployment to complete.
7. Use the URL GitHub displays (usually `https://USERNAME.github.io/GIS4030-5030/` for an example project repository).

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

You can preview the site by opening `index.html` locally. To preview it over HTTP instead, run `python -m http.server 8000` in the extracted directory, then visit http://localhost:8000.

## Release course materials

Edit **resources.js** only for download links. All file links begin as non-clickable pending labels. Enter a verified URL or relative path to activate the corresponding links across all pages. The schedule and dedicated materials pages share this configuration.

For example, if your repository contains the following files:

```
materials/01/GDM_Day01_Lecture.pdf
materials/01/GDM_Day01_GE01_and_Assignment.pdf
materials/01/GDM_Day01_Data.zip
```

Update module 1 in `resources.js`:

```js
m01: {
  slides: "materials/01/GDM_Day01_Lecture.pdf",
  guide: "materials/01/GDM_Day01_GE01_and_Assignment.pdf",
  data: "materials/01/GDM_Day01_Data.zip"
},
```

- For the Python modules, set `guide` to the (.ipynb) notebook link containing the guided exercise and assignment.
- The `syllabus`, `canvas`, `projectGuidelines`, `midtermReview`, `integratedGuide` and `integratedData` keys can be completed as appropriate.
- For large datasets, use an authorized external file-hosting link rather than including large archives in the repository.
- Use relative paths without an initial slash and preserve case. Relative links work under a GitHub Pages project subdirectory.
- Leave unreleased items blank. Pending labels remain visible but cannot be clicked.
- The website and files in a public repository may be accessible to anyone. Do not upload student work, grades, private data, credentials, restricted datasets, answer keys or instructor-only materials. Confirm redistribution permission and release readiness first. Use Canvas for private or graded resources.

## Change course content

| File | Purpose |
|---|---|
| index.html | Course home, instructor, learning outcomes, overview and key dates |
| schedule.html | All 15 meetings, topic search, filters, resource links |
| lectures.html | Ten modules' lectures |
| labs.html | Ten guided exercises and independent assignments |
| assessments.html | Grading, midterm and course expectations |
| project.html | Project requirements, milestones, report and presentation rubric |
| setup.html | Software setup and documentation |
| resources.js | Central configuration for resource URLs |
| styles.css | Site layout, colors, branding and responsive styles |
| site.js | Resource activation, mobile navigation, schedule filtering and search |
| search-index.js | Search titles and descriptions; update if topics or page names change |
| assets/ | Supplied SLU, Remote Sensing Lab, EEGS and Geospatial Center logos and real Sentinel-2 imagery |
| .nojekyll | Allows the static GitHub Pages files to be served without a Jekyll build |

The source is based on the Spring 2027 GDM syllabus and the final project guidelines. The course website is a material index, not a substitute for Canvas or the official syllabus. Meeting time, classroom, office hours, precise assignment deadlines, and exam format remain to be confirmed by the instructor.

The site uses the supplied SLU branding. The home image is a true-color spatial excerpt of Copernicus Sentinel-2B L2A data over St. Louis, acquired August 15, 2025 (Earth Search item S2B_15SYC_20250815_0_L2A). Attribution: Contains modified Copernicus Sentinel data 2025. See the image credit on the home page.
