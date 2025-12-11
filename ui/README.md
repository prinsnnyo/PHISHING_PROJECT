# Phishing Detection UI/UX System

Modern React-based web application for phishing email detection using the trained Random Forest ML model.

## Features

- 🎨 **Modern UI** - Beautiful gradient design with Tailwind CSS
- 🤖 **AI-Powered** - Uses Random Forest model with 74% accuracy
- 📊 **Detailed Analysis** - Shows urgency, authority, action scores, and link counts
- ⚡ **Real-time Results** - Instant prediction with confidence scores
- 🛡️ **Risk Indicators** - Highlights specific threats in analyzed emails
- 💡 **Smart Recommendations** - Provides safety guidance based on analysis
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

## Architecture

```
PHISHING_PROJECT/
├── src/
│   └── api.py              # Flask REST API backend
├── ui/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.js
│   │   │   ├── Footer.js
│   │   │   ├── PhishingDetector.js
│   │   │   └── ResultCard.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
└── models/train/
    ├── best_model_Random_Forest.joblib
    └── tfidf_vectorizer.joblib
```

## Prerequisites

- Python 3.8+
- Node.js 16+
- npm or yarn

## Installation

### 1. Install Python Dependencies

```powershell
# From the project root
pip install flask flask-cors joblib scikit-learn scipy numpy
```

### 2. Install React Dependencies

```powershell
# Navigate to UI folder
cd ui

# Install dependencies
npm install
```

## Running the Application

### Step 1: Start the Flask API (Backend)

```powershell
# From the project root
cd src
python api.py
```

The API will start on `http://localhost:5000`

**API Endpoints:**
- `GET /api/health` - Check API status
- `POST /api/predict` - Quick prediction
- `POST /api/analyze` - Detailed analysis with risk indicators

### Step 2: Start the React App (Frontend)

Open a new terminal:

```powershell
# Navigate to UI folder
cd ui

# Start development server
npm start
```

The UI will open automatically at `http://localhost:3000`

## Usage

1. **Enter Email Text**: Paste any email content (subject, body, links) into the text area
2. **Try Examples**: Click example buttons to test with pre-loaded phishing/legitimate emails
3. **Analyze**: Click "Analyze Email" to get instant results
4. **Review Results**: 
   - See prediction (Phishing/Legitimate)
   - View confidence score
   - Check detection features (urgency, authority, actions, links)
   - Review risk indicators
   - Read safety recommendations

## Example Requests

### Quick Prediction (API)

```powershell
curl -X POST http://localhost:5000/api/predict `
  -H "Content-Type: application/json" `
  -d '{"email_text": "URGENT: Your account will be closed. Verify now!"}'
```

### Detailed Analysis (API)

```powershell
curl -X POST http://localhost:5000/api/analyze `
  -H "Content-Type: application/json" `
  -d '{"email_text": "Your bank account needs verification. Click here: http://suspicious.link"}'
```

## Model Information

- **Algorithm**: Random Forest Classifier
- **Training Data**: 500,000+ emails from 6 datasets
- **Accuracy**: ~74%
- **Features**: 1000 TF-IDF features + 5 manual features (urgency, authority, action, URL count, length)

## Detection Signals

The system analyzes:
- **Urgency keywords**: urgent, immediate, now, today, asap
- **Authority terms**: bank, IRS, official, government
- **Action requests**: verify, confirm, update, click, submit
- **URL patterns**: Counts and analyzes links
- **Email length**: Character count analysis
- **1000+ text patterns**: TF-IDF vectorization

## Building for Production

```powershell
# From ui folder
npm run build
```

This creates an optimized production build in `ui/build/`

## Deployment Options

1. **Local**: Run Flask + React dev servers (as above)
2. **Production**: 
   - Serve Flask API with Gunicorn/uWSGI
   - Serve React build with Nginx/Apache
   - Use environment variables for API URL

## Troubleshooting

**API won't start:**
- Ensure models exist at `models/train/best_model_Random_Forest.joblib`
- Check Python dependencies are installed
- Verify port 5000 is available

**React won't start:**
- Run `npm install` in the `ui` folder
- Check Node.js version (16+)
- Clear cache: `npm cache clean --force`

**CORS errors:**
- Ensure Flask-CORS is installed
- Check API is running on port 5000
- Verify API_BASE_URL in PhishingDetector.js

## Customization

### Change API Port

Edit `src/api.py`:
```python
app.run(debug=True, port=5001)  # Change port
```

Edit `ui/src/components/PhishingDetector.js`:
```javascript
const API_BASE_URL = 'http://localhost:5001/api';
```

### Modify Colors/Theme

Edit `ui/tailwind.config.js` to customize colors.

### Add New Features

1. Extract feature in `src/api.py` (extract_features function)
2. Return in API response
3. Display in `ui/src/components/ResultCard.js`

## Performance

- **API Response Time**: < 100ms average
- **Model Inference**: < 50ms
- **UI Load Time**: < 2s
- **Real-time Analysis**: Instant feedback

## Security Notes

- This is a demonstration/educational project
- Always verify suspicious emails through official channels
- Do not rely solely on automated detection
- Keep model and dependencies updated

## Future Enhancements

- [ ] Add user authentication
- [ ] Store analysis history
- [ ] Export reports as PDF
- [ ] Batch email analysis
- [ ] Real-time email monitoring integration
- [ ] Model retraining interface
- [ ] Dark mode toggle

## License

This project is for educational purposes.

## Support

For issues or questions, check:
- Model training notebook: `notebooks/Phishing_Detection_ML.ipynb`
- Documentation: `documentation/notebook_summary.md`
