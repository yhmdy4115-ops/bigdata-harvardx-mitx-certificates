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

| Name | ID |
| --- | --- |
| علياء خالد رمضان جابر | 240100365 |
| شهد محمد بدوي أبوسيف | 240100260 |
| يوأنس جرجس ولسن جرجس | 240100244 |
| مريم عبد الحي سيد عبد الحي | 240100655 |
| يوسف حمدي ميخائيل فريد | 240100765 |
| محمود علي محمود بدران | 240100064 |

## Work Plan

1. Pick the dataset and define the unit of analysis (person-course run, not person).
2. Clean the data and handle missing values; fix the education-level, birth-year and country columns.
3. Build the RDD section: read, filter, and aggregate with Spark RDDs.
4. Build the DataFrame section: schema, joins, group-bys, and the certification funnel.
5. Answer the analysis questions with Spark SQL.
6. Train the two models (registration-only and registration + behaviour) and evaluate them.
7. Produce the final numbers, then the site and the game that present them.

## Roles & Responsibilities

Seven points, each with its owner and the notebook code cells that carry it (code cells only,
1–46; markdown cells are not counted).

| # | Point | Owner | Code cells |
| --- | --- | --- | --- |
| 1 | اختيار الداتا وفهم التوزيع | علياء خالد | 4، 5، 6، 7، 25، 27، 28، 29 |
| 2 | التنظيف والقيم الناقصة والتكرار | شهد محمد | 8، 9، 10، 11، 12، 13، 14 |
| 3 | RDD | يوأنس جرجس | 15–22، 38 |
| 4 | DataFrame | شهد محمد | 23، 24، 26 |
| 5 | Spark SQL | مريم عبد الحي | 14، 30، 31، 32، 33، 34، 35 |
| 6 | الموديلات ومقارنتها | يوسف حمدي | 36، 37، 39–42 |
| 7 | النتائج النهائية وأفضل موديل | محمود بدران | 34، 43، 44، 45، 46 |

Setup cells 1–3 are shared and belong to no one. Cells 14 and 34 are shared between two points.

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

- `index.html` — the whole site and game in one self-contained file (no CDN, no external fonts,
  opens offline). This is the file GitHub Pages serves.
- `body.html` — page markup.
- `site.css`, `light.css` — dark theme and the light theme.
- `i18n.js` — Arabic/English dictionary, language and theme handling.
- `app.js` — rendering, the four stations, and the game.
- `data.js` — every number shown on the site.
- `students.js` — the 300-student pool the game draws from (test split only).
- `build.py` — assembles the parts into `index.html`.

## Notebook and data

- **`clean_data/HarvardX_MITx_BigData_Spark.ipynb`** — the whole analysis, 46 code cells in seven
  sections, the source of every number above. Open it on GitHub to read it, or in Colab to run it.
  Its section 1 downloads the raw `Courses.csv` from Drive if the file is not already next to the
  notebook, so it runs the same wherever it sits.

### `raw_data/` — before cleaning

- **`raw_data/Courses.csv.gz`** — the raw HarvardX / MITx person-course file, gzip of the original
  77,698,945-byte `Courses.csv` (74.1 MB, 22 columns, one row per student per course run, academic
  year 2013, de-identified). This is the file the project started from.

```bash
gunzip -k raw_data/Courses.csv.gz      # gives back Courses.csv, 77,698,945 bytes
```

### `clean_data/` — after cleaning

- **`clean_data/courses_clean.csv.gz`** — the cleaned dataset the notebook reads: 641,138 rows ×
  22 columns, 89,872,837 bytes uncompressed, 12,291,282 bytes compressed. Dead and leaky columns
  dropped, `grade` parsed to `grade_num`, impossible years of birth and dates fixed, missing values
  filled, derived columns added. The same cleaning is in the main notebook, cells 8–14.
- **`clean_data/make_courses_clean.ipynb`** — the notebook that produced that clean file from the raw
  one. It runs on Colab: it authenticates to Google Drive, downloads the raw CSV and writes the clean
  file back to the project folder.

```bash
gunzip -k clean_data/courses_clean.csv.gz    # gives back courses_clean.csv, 89,872,837 bytes
```

```python
import pandas as pd
df = pd.read_csv("clean_data/courses_clean.csv.gz")
df.shape          # (641138, 22)
```

The uncompressed copies, plus the 300-student `students.json` the game draws from, are in the
project Drive folder:
https://drive.google.com/drive/folders/1sX59hxQQzso76xeHYD3YMU3pTNvLCk0q
