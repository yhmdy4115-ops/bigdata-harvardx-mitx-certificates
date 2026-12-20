# Data

The clean dataset is **`courses_clean.csv`**: 641,138 rows × 22 columns, about 85.7 MB
(89,872,837 bytes). It is the HarvardX / MITx person-course dataset (academic year 2013,
de-identified), one row per student per course run, cleaned and missing values handled in the
notebook.

## In this folder

**`courses_clean.csv.gz`** — the same file, gzip-compressed: 12,291,282 bytes (11.7 MB), so it
fits in the repo. Decompress it before running the notebook:

```bash
gunzip -k courses_clean.csv.gz      # gives back courses_clean.csv, 89,872,837 bytes
```

```python
# or straight into pandas, no temp file
import pandas as pd
df = pd.read_csv("data/courses_clean.csv.gz")
```

The uncompressed file has a header row plus 641,138 data rows and 22 columns, so
`pd.read_csv(...).shape` is `(641138, 22)`. The notebook's `CSV_PATH` cell (cell 4) expects
`courses_clean.csv`; point it at the `.csv.gz` path if you read the compressed copy.

## Easier route: the Drive folder

https://drive.google.com/drive/folders/1sX59hxQQzso76xeHYD3YMU3pTNvLCk0q

The folder also holds the uncompressed `courses_clean.csv`, the raw `Courses.csv` (74.1 MB) and
`students.json` (the 300-student test-split pool the site's game draws from).

To rebuild the clean file from the raw one, run `make_courses_clean.ipynb` in the same folder, or
the cleaning cells of `HarvardX_MITx_BigData_Spark.ipynb` (cells 8–14).

Source: HarvardX / MITx person-course academic year 2013 de-identified dataset.
