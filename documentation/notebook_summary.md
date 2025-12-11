**Notebook Summary**

This document summarizes the contents and key results (artifacts) of the notebook `notebooks/Phishing_Detection_ML.ipynb` for inclusion in project documentation.

**Purpose**:  Summarize the data preprocessing, feature engineering, model training, evaluation, and saved artifacts so documentation can reference concrete steps and outputs.

**Data Sources**:
- `data/CEAS_08.csv`
- `data/Enron.csv`
- `data/Ling.csv`
- `data/Nigerian_Fraud.csv`
- `data/phishing_email.csv`
- `data/SpamAssasin.csv`

**Notebook Flow (High-level)**:
- **Load & inspect data**: loads the six CSVs, concatenates into one DataFrame (`df`), checks label distribution and missing values.
- **EDA visual**: bar chart of label distribution (Phishing vs Legitimate).
- **Text cleaning**: `clean_text()` replaces URLs and emails with `URL`/`EMAIL`, lowercases and strips non-alpha characters.
- **Manual feature extraction**: creates `urgency_score`, `authority_score`, `action_score`, `url_count`, `email_length`.
- **TF-IDF features**: `TfidfVectorizer(max_features=1000, stop_words='english')` applied to `cleaned_text`.
- **Combine features**: sparse TF-IDF matrix stacked with manual features via `hstack`.
- **Train/test split**: `train_test_split(..., test_size=0.3, stratify=y, random_state=42)`.
- **Model training & evaluation**: Logistic Regression, Decision Tree, Random Forest, Linear SVM (LinearSVC), Multinomial Naive Bayes. Each model prints accuracy/precision/recall/f1 and shows a confusion matrix heatmap.
- **Compare models**: builds `results_df` with metrics and visualizes them in a grouped bar chart.
- **Save artifacts**: saves best model plus all individual models and the TF-IDF vectorizer under `models/train/`.
- **Example usage**: provides `predict_email()` showing how to load the saved model and vectorizer for inference.

**Manual features**:
- `urgency_terms = ['urgent','immediate','now','today','asap','quickly']`
- `authority_terms = ['bank','irs','admin','official','security','government']`
- `action_terms = ['verify','confirm','update','click','submit','locked']`

**Key Parameters & Choices**:
- TF-IDF: `max_features=1000`, `stop_words='english'`.
- Random Forest: `n_estimators=500`, `random_state=42` (noted in comments: higher n improved accuracy but increased train time).
- Logistic Regression: `max_iter=3000` (comment notes increasing iterations raised accuracy slightly).
- SVM: uses `LinearSVC` due to kernel SVM being too slow on this dataset.

**Saved Artifacts (found in `models/train/`)**:
- `best_model_Random_Forest.joblib`
- `Decision_Tree.joblib`
- `Logistic_Regression.joblib`
- `Naive_Bayes.joblib`
- `Random_Forest.joblib`
- `SVM.joblib`
- `tfidf_vectorizer.joblib`

**Observed / Noted Metrics (from notebook comments)**
- Logistic Regression: ~0.74 accuracy (comment: ~0.73 → 0.74 after more iterations)
- Decision Tree: ~0.73 accuracy (comment: increasing `max_depth` improved from 0.72 to 0.73)
- Random Forest: ~0.74 accuracy (comment: 100→500 estimators improved accuracy)
- Naive Bayes: ~0.72 accuracy
- SVM: fast LinearSVC training (comment: LinearSVC ~1.8s; kernel SVM was prohibitively slow)

Note: The notebook file currently does not include executed output cells (numeric tables and plotted images are not stored in the saved `.ipynb` content retrieved during the scan). The metric values above are from inline comments and not from cell outputs embedded in the notebook. For authoritative metrics and plots, re-execute the notebook and capture outputs.

**Recommendations / Next steps for documentation**:
- Re-run the notebook (or execute it headless) to capture up-to-date metrics, confusion-matrix images, and the `results_df` table. Attach these assets to the documentation.
- Export the key plots (label distribution, confusion matrices for the best models, and the model comparison bar chart) as PNGs and place them in `documentation/images/` so they can be embedded.
- Add a short `How to reproduce` section that lists required packages (see `documentation/requirements.txt`), and a single command to re-run the notebook:

```
# In PowerShell (re-runs the notebook and writes an executed version)
jupyter nbconvert --to notebook --execute "notebooks/Phishing_Detection_ML.ipynb" --output "notebooks/Phishing_Detection_ML_executed.ipynb"
```

- Consider adding a small script `scripts/generate_report.py` that:
  - Executes the notebook headless
  - Exports PNGs and a CSV of `results_df`
  - Writes a one-page Markdown/HTML report combining images and the metrics table

**Contact / Ownership**:
- Notebook: `notebooks/Phishing_Detection_ML.ipynb`
- Models & vectorizer: `models/train/` (files listed above)
- Suggested documentation file: `documentation/notebook_summary.md` (this file)

If you'd like, I can now:
- run the notebook to capture full outputs and save executed notebook and images, or
- generate the `scripts/generate_report.py` helper to automate report creation.
