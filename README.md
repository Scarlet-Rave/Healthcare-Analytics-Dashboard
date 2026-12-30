# Healthcare Analytics Dashboard

**An interactive dashboard that presents 55,500 hospital admission records in clear charts.**

### [Open the live website](https://scarlet-rave.github.io/Healthcare-Analytics-Dashboard/)

No installation or account is required.

The dashboard turns a large dataset into charts that are easy to explore. When you select a medical condition, most of the charts update to show the related records.

## Screenshot

![The dashboard in Adult view](docs/screenshots/dashboard.png)

## Main features

- Total admissions, average length of stay, average bill and percentage of emergency cases
- Conditions and insurance providers with the most admissions
- Comparison of patient age and bill amount
- Admission types and test results
- Average bill for each condition

The dashboard has three views: **Adult** (full details), **Child** (simpler wording) and **Elderly** (larger text and stronger contrast). These views change how the information is presented, not which patients are included.

## Run the project locally

**Requirements:** Python, to run a local server, and an internet connection.

```bash
git clone https://github.com/Scarlet-Rave/Healthcare-Analytics-Dashboard.git
cd Healthcare-Analytics-Dashboard
python -m http.server 8000
```

Then open http://localhost:8000 in your browser. Please use the local server, because browsers block the data file when `index.html` is opened directly.

## Project structure

| Section | File Location |
| --- | --- |
| Page layout and headings | `index.html` |
| Colours, sizes and the three views | `css/style.css` |
| Charts, figures and filters | `js/script.js` |
| Dataset | `data/healthcare_dataset.csv` |

To use your own dataset, keep the same column names.

## Important notes

- The age and bill chart shows only the first 250 matching records, so that it remains easy to read.
- The project timeline and the "insights" text were written manually. They are not calculated from the data.
- This project is for learning purposes only. Please do not use it for medical decisions.

**Built with:** HTML, CSS, JavaScript and D3.js.
