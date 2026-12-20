# Data

The clean dataset is **`courses_clean.csv`**: 641,138 rows × 22 columns, about 85.7 MB.
It is the HarvardX / MITx person-course dataset (academic year 2013, de-identified), one row per
student per course run, cleaned and missing values handled in the notebook.

**It is not committed here** because of its size. Download it from the project Drive folder:

https://drive.google.com/drive/folders/1sX59hxQQzso76xeHYD3YMU3pTNvLCk0q

The folder also holds the raw `Courses.csv` (74.1 MB) and `students.json` (the 300-student
test-split pool the site's game draws from).

To rebuild the clean file from the raw one, run `make_courses_clean.ipynb` in the same folder, or
the cleaning cells of `HarvardX_MITx_BigData_Spark.ipynb` (cells 8–14).

Source: HarvardX / MITx person-course academic year 2013 de-identified dataset.
