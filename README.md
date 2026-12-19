# GradeLens — Student Performance Prediction System (v1.2)

Standalone browser ML internship demonstration. Uses exactly 20 fictional named students (10 girls, 10 boys) with 5 numeric features and fictional sample final marks. The fixed dataset is divided into 16 training and 4 held-out test students (8 girls/8 boys training; 2 girls/2 boys testing). No additional records are generated.

## Run
Extract the source ZIP and open index.html. No API keys, external libraries or server required. Run `node test-model.cjs` for model correctness tests.

## ML algorithm
Multiple linear regression, fitted by gradient descent (1,600 epochs, learning rate 0.05), using training-set-only means and standard deviations. Prediction is a learned weighted sum bounded to 0–100. Name and gender are display labels only. MAE, RMSE, R² and within-5-points are measured only on the 4 held-out rows. Retrain repeats the same fixed split.

## Files
- samples.js: entire fixed 20-student dataset, sample actual target values and split labels.
- model.js: model fitting, prediction and evaluation.
- app.js, index.html, styles.css: responsive UI, report and viva, interactive predictions and CSVs.
- synthetic_dataset.csv: all 20 named records, split included.
- named_demo_predictions.csv: the same 20 rows, ranked low-to-high model score.
- test-model.cjs: tests (expects dist/ in the repository; handles flat extracted ZIP too).

## Demo
Overview → Demo students → select a row and Predict → explore the what-if controls → Dataset → Model evaluation → Project report and Viva preparation.

## Limitations
Only 4 fictional test records; high performance in this example is not evidence of real-world accuracy. Training records are not independent evaluation. Do not use for decisions about actual students, and do not claim the fictional sample marks are collected real data. Predictions are browser-session-only; no personal data is collected.
