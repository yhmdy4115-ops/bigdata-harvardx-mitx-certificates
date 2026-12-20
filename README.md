# HarvardX / MITx Course Completion: Registration Data vs In-Course Behaviour

## Project Idea

Every row in the HarvardX / MITx person-course dataset is one student in one course run. The
project asks a single question: **what actually tells you whether a student will earn a
certificate?** We answer it twice with the same models, once using only what is known at
registration (country, education level, birth year, gender, course) and once adding what the
student did during the course (active days, chapters opened, video plays, events).

The answer is the point: registration data alone says almost nothing (AUC 0.7387), behaviour
during the course says almost everything (AUC 0.9943). The second number is honest but not a
prediction you can act on before the course starts, and the site says so plainly.

The project ships as one self-contained HTML page that tells the story in four stations and
ends with a playable game, so a room can feel the finding instead of reading it.

**Live site:** https://yhmdy4115-ops.github.io/bigdata-harvardx-mitx-certificates/

## Team Members

- يوسف حمدي
- محمود بدران
- يوأنس جرجس
- علياء
- شهد محمد
- مريم عبد الحي

## Work Plan

1. Pick the dataset and define the unit of analysis (person-course run, not person).
2. Clean the data and handle missing values; fix the education-level, birth-year and country columns.
3. Build the RDD section: read, filter, and aggregate with Spark RDDs.
4. Build the DataFrame section: schema, joins, group-bys, and the certification funnel.
5. Answer the analysis questions with Spark SQL.
6. Train the two models (registration-only and registration + behaviour) and evaluate them.
7. Produce the final numbers, then the site and the game that present them.

## Roles & Responsibilities

| Member | Role |
| --- | --- |
| علياء | اختيار الداتا |
| شهد محمد | التنظيف والقيم الناقصة، وقسم DataFrame |
| يوأنس جرجس | قسم RDD |
| مريم عبد الحي | Spark SQL |
| يوسف حمدي | الموديلات، والموقع واللعبة مع محمود بدران |
| محمود بدران | النتائج النهائية، والموقع واللعبة مع يوسف حمدي |

## KPIs

Data (after cleaning):

- 641,138 rows · 476,532 unique students · 22 columns
- 13 courses across 16 runs, academic years 2012–2013
- 17,687 certified = 2.76% of registered

Funnel: registered 641,138 → viewed 400,262 → explored 39,686 → certified 17,687.

Medians, certified vs not certified:

| Measure | Certified | Not certified |
| --- | --- | --- |
| Active days | 43 | 1 |
| Chapters opened | 16 | 1 |
| Events | 4,510 | 3 |
| Video plays | 240 | 0 |

Models:

| Model | Features | AUC | R² | F1 |
| --- | --- | --- | --- | --- |
| A — registration only | country, education, birth year, gender, course | 0.7387 | 0.0286 | — |
| B — registration + behaviour | + active days, chapters, video plays, events, grade | 0.9943 | 0.7604 | 0.602 |

Model B reads behaviour that happens *during* the course, so it describes the outcome more than
it predicts it. That caveat is stated on the site, not hidden.

## Instructor

Big Data Analytics

## Project Files

- `index.html` — the whole site and game in one self-contained file (no CDN, no external fonts, opens offline).
- `body.html` — page markup.
- `site.css`, `light.css` — dark theme and the light theme.
- `i18n.js` — Arabic/English dictionary, language and theme handling.
- `app.js` — rendering, the four stations, and the game.
- `data.js` — every number shown on the site.
- `students.js` — the 300-student pool the game draws from (test split only).
- `build.py` — assembles the parts into `index.html`.

The analysis notebook (`HarvardX_MITx_BigData_Spark.ipynb`) is the source of every number above;
the site is built from its final run.
