# Healthcare Analytics Dashboard

An interactive browser-based healthcare analytics dashboard designed to explore and visualize hospital admission records, billing patterns, length of stay, admission types, and medical test results.

The dashboard uses JavaScript and D3.js to transform raw healthcare data into interactive visualizations, providing users with a more accessible way to explore and interpret large datasets.

---

## Overview

Healthcare datasets often contain large amounts of information that can be difficult to interpret using traditional spreadsheets.

This project transforms a dataset containing 55,500 admission records and 15 attributes into an interactive analytical dashboard.

The application performs client-side data processing, statistical calculations, filtering, aggregation, and visualization without requiring a dedicated backend or database server.

The dashboard also provides multiple viewing modes designed to accommodate different audiences and accessibility preferences.

---

## Problem Statement

Analyzing large healthcare datasets manually can be time-consuming and inefficient.

Traditional spreadsheet-based analysis may make it difficult to:

- Identify patterns in hospital admissions.
- Compare billing amounts across medical conditions.
- Analyze hospital length of stay.
- Understand emergency admission proportions.
- Explore insurance provider distributions.
- Identify patterns in medical test results.
- Communicate analytical findings visually.

This project aims to address these challenges by transforming structured healthcare data into interactive charts and summary metrics.

---

## Main Features

### Data Analytics

- Healthcare admission data processing.
- CSV data parsing and transformation.
- Medical condition filtering.
- Data grouping and aggregation.
- Average billing calculations.
- Average length-of-stay calculations.
- Emergency admission percentage calculations.
- Admission type analysis.
- Medical test result analysis.
- Insurance provider comparisons.

### Interactive Data Visualization

- Admission heat map.
- Age and billing scatter plot.
- Admission type bar chart.
- Medical test results donut chart.
- Average billing bar chart.
- Project milestone timeline.
- Interactive chart tooltips.
- Scatter plot zooming and panning.
- Dynamic visualization updates.

### User Interface

- Browser-based dashboard.
- Medical condition selection.
- Multiple viewing modes.
- Responsive chart layouts.
- Summary statistic cards.
- High-contrast viewing mode.
- Simplified presentation mode.
- Interactive chart exploration.

---

## System Architecture

```text
Healthcare CSV Dataset
          |
          v
    D3.js CSV Loading
          |
          v
    Data Preprocessing
          |
          v
    Data Transformation
          |
          v
    Medical Condition Filtering
          |
          v
    Statistical Calculations
          |
          v
    Data Grouping and Aggregation
          |
          +-------------------------+
          |                         |
          v                         v
    Summary Metrics          Data Visualizations
          |                         |
          +------------+------------+
                       |
                       v
            Interactive Dashboard
                       |
                       v
               User Interaction
```

---

## How It Works

### 1. Dataset Loading

The application loads the bundled healthcare CSV dataset using D3.js.

All data processing is performed directly within the user's web browser.

No dedicated backend server or database connection is required for the analytical operations.

### 2. Data Preprocessing

JavaScript processes the loaded records and converts relevant fields into appropriate data types.

The preprocessing operations include:

- Converting age values into numeric values.
- Converting billing amounts into numeric values.
- Processing admission dates.
- Processing discharge dates.
- Calculating hospital length of stay.

These transformations prepare the dataset for statistical calculations and visualizations.

### 3. Data Filtering

Users can select a specific medical condition through a dropdown menu.

Available conditions include:

- Cancer
- Obesity
- Diabetes
- Asthma
- Hypertension
- Arthritis
- All conditions

The application filters the records according to the selected condition and updates the relevant dashboard components.

### 4. Statistical Calculations

The application calculates descriptive statistics using JavaScript and D3.js.

These calculations include:

- Total admission records.
- Average length of stay.
- Average billing amount.
- Percentage of emergency admissions.
- Admission type frequencies.
- Medical test result distributions.
- Average billing by medical condition.

### 5. Data Visualization

The processed data is grouped and aggregated according to the requirements of each visualization.

D3.js generates SVG-based charts that display relationships, comparisons, distributions, and summary information.

### 6. User Interaction

Users can interact with the dashboard through:

- Medical condition filters.
- Viewing mode selection.
- Interactive tooltips.
- Scatter plot zooming.
- Scatter plot panning.

The dashboard dynamically redraws relevant components when user selections change.

---

## Dataset

The original bundled dataset contains:

| Dataset Property | Description |
| --- | --- |
| File format | CSV |
| Original filename | healthcare_dataset.csv |
| Number of records | 55,500 |
| Number of attributes | 15 |
| Data category | Healthcare admission records |
| Processing environment | Client-side JavaScript |

### Dataset Attributes

| Attribute | Description |
| --- | --- |
| Name | Name associated with the admission record |
| Age | Recorded patient age |
| Gender | Recorded patient gender |
| Blood Type | Recorded blood type |
| Medical Condition | Medical condition associated with the record |
| Date of Admission | Hospital admission date |
| Doctor | Doctor associated with the record |
| Hospital | Hospital associated with the admission |
| Insurance Provider | Insurance provider |
| Billing Amount | Recorded billing amount |
| Room Number | Assigned hospital room |
| Admission Type | Elective, emergency, or urgent admission |
| Discharge Date | Hospital discharge date |
| Medication | Recorded medication |
| Test Results | Recorded medical test result |

### Derived Attribute

The application calculates an additional variable representing hospital length of stay.

Length of stay is derived from the difference between the admission date and discharge date.

Dataset provenance, licensing, and redistribution permissions must be verified before publishing or redistributing the original records.

---

## Statistical Calculations

### Total Admissions

The total number of admission records is calculated by counting the records that satisfy the selected filter.

```text
Total Admissions = Number of Matching Records
```

This represents the number of admission records rather than necessarily the number of unique patients.

### Average Length of Stay

The average length of stay is calculated using the derived duration of each admission.

```text
Average Length of Stay =
Sum of Lengths of Stay / Number of Records
```

This metric summarizes the average recorded hospital stay duration.

### Average Billing Amount

The average billing amount is calculated using the billing values of the selected records.

```text
Average Billing =
Total Billing Amount / Number of Records
```

### Emergency Admission Percentage

The emergency admission percentage represents the proportion of matching records classified as emergency admissions.

```text
Emergency Admission Percentage =
(Emergency Admissions / Total Admissions) × 100
```

### Data Aggregation

The application groups records according to categorical attributes such as:

- Medical condition.
- Insurance provider.
- Admission type.
- Medical test result.

The resulting groups are used to calculate frequencies, averages, percentages, and visual comparisons.

---

## Dashboard Visualizations

### 1. Admission Heat Map

The heat map displays admission frequencies across combinations of medical conditions and insurance providers.

This visualization supports comparisons between categories using color intensity.

### 2. Age and Billing Scatter Plot

The scatter plot visualizes the relationship between recorded age and billing amount.

Interactive capabilities include:

- Hover-based record information.
- Zooming.
- Panning.

The current implementation displays up to the first 250 matching records rather than the entire filtered dataset.

### 3. Admission Type Bar Chart

The bar chart displays the distribution of admission records across:

- Elective admissions.
- Emergency admissions.
- Urgent admissions.

This visualization allows users to compare admission frequencies across the three categories.

### 4. Medical Test Results Donut Chart

The donut chart displays the distribution of recorded medical test results.

Categories include:

- Normal.
- Abnormal.
- Inconclusive.

The visualization presents category frequencies and proportions.

### 5. Average Billing Bar Chart

The bar chart compares average billing amounts across medical conditions.

This allows users to visually explore differences in recorded billing patterns.

The visualization presents descriptive comparisons and does not establish causal relationships between medical conditions and billing amounts.

### 6. Project Timeline

The dashboard includes a visualization of predefined project milestones.

The timeline contains six milestones covering stages from project initiation to deployment.

Unlike the healthcare charts, the timeline uses predefined information rather than calculations from the healthcare dataset.

---

## Viewing Modes

The application provides three viewing modes.

### Adult View

The standard dashboard presentation containing the main summary cards and analytical visualizations.

### Child View

A simplified presentation mode designed to provide more accessible wording and visual information.

Features include:

- Simplified terminology.
- Modified dashboard presentation.
- Removal of the scatter plot.
- Simplified informational elements.

Some labels and indicators in this mode are predefined rather than calculated from the dataset.

### Elderly View

An accessibility-oriented presentation mode.

Features include:

- Larger text sizes.
- Higher contrast.
- Simplified visual layout.
- Single-column chart arrangement.

The three viewing modes modify the presentation of the dashboard.

They do not filter the dataset according to patient age.

---

## Software & Technologies

### HTML

Used to define the dashboard structure, including:

- Page layout.
- Dropdown controls.
- Summary cards.
- Chart containers.
- Dashboard sections.

### CSS

Used to implement the visual design and layout.

Responsibilities include:

- Responsive design.
- Grid layouts.
- Flexbox layouts.
- Typography.
- Color schemes.
- Chart positioning.
- Accessibility-oriented viewing modes.

### JavaScript

Used to implement the analytical and interactive functionality of the dashboard.

Responsibilities include:

- Data preprocessing.
- Numeric conversions.
- Date processing.
- Length-of-stay calculations.
- Data filtering.
- Data grouping.
- Statistical calculations.
- Chart updates.
- Event handling.
- User interactions.

### D3.js

D3.js version 7 is used as the primary data visualization library.

Responsibilities include:

- Loading CSV data.
- Processing structured records.
- Data aggregation.
- Creating SVG visualizations.
- Generating charts.
- Managing visual scales.
- Creating interactive tooltips.
- Implementing chart zooming and panning.

### CSV

Comma-separated values are used as the source data format.

The CSV dataset provides the structured records used for the dashboard calculations and visualizations.

---

## Technology Summary

| Technology | Purpose |
| --- | --- |
| HTML | Dashboard structure |
| CSS | Interface styling and responsive design |
| JavaScript | Data processing and analytical logic |
| D3.js v7 | Interactive data visualization |
| SVG | Browser-based chart rendering |
| CSV | Structured dataset storage |
| CSS Grid | Dashboard layout |
| Flexbox | Interface component arrangement |

---

## System Input

The application receives data from the bundled healthcare CSV file.

Users can also provide interactive inputs through:

- Medical condition selection.
- Viewing mode selection.

The current implementation does not provide a dataset upload interface.

---

## System Output

The application presents analytical results directly within the browser.

Outputs include:

- Total admission records.
- Average hospital length of stay.
- Average billing amount.
- Emergency admission percentage.
- Healthcare data visualizations.
- Interactive charts.
- Record-level hover information.
- Predefined project milestone visualization.

The current application does not generate downloadable analytical reports or prediction results.

---

## Repository Structure

```text
Healthcare-Analytics-Dashboard/
|
|-- index.html
|-- style.css
|-- script.js
|-- healthcare_dataset.csv
|-- README.md
```

### index.html

Contains the main dashboard structure, including:

- Navigation elements.
- Dashboard controls.
- Viewing mode selection.
- Summary cards.
- Chart containers.
- D3.js library reference.

### style.css

Contains the styling and layout configuration, including:

- Dashboard appearance.
- Grid and Flexbox layouts.
- Responsive components.
- Typography.
- Color schemes.
- Viewing mode styles.
- Accessibility-oriented interface adjustments.

### script.js

Contains the analytical and interactive implementation, including:

- CSV loading.
- Data preprocessing.
- Date processing.
- Statistical calculations.
- Medical condition filtering.
- Data aggregation.
- Chart generation.
- Tooltips.
- Zooming and panning.
- Dynamic dashboard updates.

### healthcare_dataset.csv

The original structured healthcare dataset used for analysis.

Only authorized and appropriately anonymized or synthetic data should be distributed publicly.

---

## Installation

### Prerequisites

- A modern web browser.
- Git.
- A local HTTP server.
- Internet access to load D3.js.
- An authorized healthcare dataset.

### Clone the Repository

```bash
git clone https://github.com/Scarlet-Rave/Healthcare-Analytics-Dashboard.git
```

### Navigate to the Project Directory

```bash
cd Healthcare-Analytics-Dashboard
```

---

## Running the Application

Because the application loads CSV data through the browser, running it through a local HTTP server is recommended.

One possible approach is to use Python's built-in HTTP server.

```bash
python -m http.server 8000
```

Open the following address in a web browser:

```text
http://localhost:8000
```

The dashboard should load when the required dataset and external D3.js library are accessible.

---

## Usage

1. Launch the dashboard using a local HTTP server.
2. Open the dashboard in a web browser.
3. Select a medical condition.
4. Review the summary statistics.
5. Explore the available visualizations.
6. Hover over chart elements to inspect additional information.
7. Zoom or pan the scatter plot where available.
8. Switch between viewing modes according to preference.

---

## Technical Skills Demonstrated

This project demonstrates practical experience in:

- Data analytics.
- Exploratory data analysis.
- Descriptive statistics.
- Data preprocessing.
- Data transformation.
- CSV parsing.
- Date and numeric data processing.
- Data filtering.
- Data grouping and aggregation.
- Interactive data visualization.
- Dashboard development.
- JavaScript programming.
- D3.js visualization.
- SVG chart development.
- HTML and CSS.
- Responsive interface design.
- User interaction design.
- Accessibility-oriented interface design.
- Client-side application development.
- Analytical problem-solving.

---

## Current Limitations

### Static Dataset

The application uses a predefined CSV dataset.

It does not currently support:

- Live healthcare data feeds.
- Database integration.
- Automatic dataset updates.
- Custom dataset uploads.

### Limited Statistical Analysis

The dashboard primarily performs descriptive analytics.

The current implementation does not include:

- Predictive analytics.
- Statistical hypothesis testing.
- Machine learning models.
- Forecasting.
- Clinical decision support.

### Scatter Plot Sampling

The scatter plot displays up to the first 250 matching records.

Because these records are selected according to file order, they may not represent the overall distribution of the filtered dataset.

### Viewing Mode Indicators

Some indicators and descriptions in Child View are predefined rather than calculated dynamically from the healthcare records.

The Child View heat map also uses the same condition and insurance aggregation as the standard visualization, despite its simplified label.

### Predefined Timeline and Recommendations

The project timeline and operational recommendations are predefined within the application.

They should not be interpreted as automatically generated analytical findings.

### External Library Dependency

The dashboard depends on an externally hosted D3.js library.

Library availability or network restrictions may affect visualization functionality.

### Data Loading Error Handling

The current implementation does not provide comprehensive user-facing error messages when the CSV dataset cannot be loaded.

### Data Privacy

The original dataset includes potentially identifiable fields.

Public deployment requires confirmation of dataset provenance, licensing, and appropriate privacy protections.

### Input Sanitization

Some record values are inserted into chart tooltips as HTML.

Stronger sanitization and safer text rendering should be implemented before accepting untrusted datasets.

---

## Future Improvements

### Data Analytics

- Introduce additional statistical measures.
- Add more advanced filtering capabilities.
- Implement representative data sampling.
- Add time-series analysis.
- Introduce correlation analysis.
- Improve analytical comparisons.
- Support configurable dashboard metrics.

### Data Visualization

- Introduce additional chart types.
- Add interactive chart legends.
- Improve visualization accessibility.
- Improve responsive layouts.
- Add configurable chart settings.
- Support downloadable visualizations.

### Data Management

- Support custom CSV uploads.
- Introduce database connectivity.
- Support additional dataset formats.
- Improve dataset validation.
- Implement data anonymization.
- Document dataset provenance and licensing.

### Application Development

- Add user-facing data loading errors.
- Improve tooltip sanitization.
- Improve external dependency security.
- Introduce automated testing.
- Add report export functionality.
- Replace predefined indicators with calculated metrics.

---

## Project Scope

This project focuses on exploratory data analysis, descriptive statistics, interactive data visualization, and browser-based dashboard development.

The primary technical contribution is transforming structured healthcare admission data into an interactive analytical interface using JavaScript and D3.js.

The application demonstrates the ability to process, summarize, visualize, and communicate information from a large dataset without requiring a dedicated backend infrastructure.

---

## Disclaimer

This dashboard is presented as an educational and technical portfolio project.

The displayed information is intended for exploratory data analysis and demonstration purposes only.

It is not intended to provide medical advice, clinical recommendations, or professional healthcare decision support.

Any publicly distributed dataset must have an established source, appropriate redistribution permissions, and sufficient privacy protections.
