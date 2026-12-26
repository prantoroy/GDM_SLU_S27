# GIS 4030 / 5030 | Geospatial Data Management
Saint Louis University · Spring 2027

## Update course materials

**Edit resources.js** to publish lecture slides, guided exercises, assignments and data.

The file lists each lecture by date, class number and module. Paste a link between the quotation marks in the corresponding field. For example, for January 14:

```js
m01: {
  slides: "materials/01/GDM_Day01_Lecture.pdf",
  guide: "",
  data: ""
},
```

Use a full HTTPS URL or a relative path within your website. Save and commit the updated file. The same slide link becomes active on the Schedule and Lectures pages automatically; guide and data links update the Schedule and Guided Exercises pages. Leave any field empty to keep its button disabled.

For notebook-based exercises, use the notebook URL in the `guide` field. General syllabus, Canvas, project, and review links are at the top of the same file. Modules 1–12 each have slides, guide and data fields. GE1 and GE12 are ungraded practice; GE2–GE11 include the graded assignments A1–A10.

## Replace files in the existing website

1. Back up the current GitHub repository.
2. Copy these files into the repository root, replacing the existing files of the same name.
3. Keep your original `assets/` and `materials/` directories, any other course materials, and `.nojekyll`.
4. Commit the changes. GitHub Pages will publish the new version through your existing configuration.

The filenames have no `(1)` suffixes. The supplied files referenced the following existing assets, which were not included in the attachments: `assets/favicon.png`, `assets/rsl_slu.png`, `assets/eegs.png`, `assets/geocenter.png`, and `assets/sentinel.png`. Keep them in place.

Local preview: from the repository directory, run `python -m http.server 8000`, then open `http://localhost:8000`.

## Files

| File | Purpose |
|---|---|
| index.html | Course overview, instructor and key dates |
| schedule.html | Semester schedule and materials |
| lectures.html | Lecture slides |
| labs.html | Guided exercises, assignments and data |
| assessments.html | Grading and course policies |
| project.html | Project requirements, milestones and rubric |
| setup.html | Software and course resources |
| resources.js | All editable resource links |
| styles.css | Shared styles |
| site.js | Resource buttons, navigation and search |
| search-index.js | Search index |

Only publish materials that you have permission to share publicly. Use Canvas for private or graded materials.
