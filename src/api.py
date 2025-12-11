"""
Flask API for Phishing Email Detection
Loads the trained model and provides a REST endpoint for predictions
"""

from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import numpy as np
import re
from scipy.sparse import hstack

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Load model and vectorizer at startup
MODEL_PATH = '../models/train/best_model_Random_Forest.joblib'
VECTORIZER_PATH = '../models/train/tfidf_vectorizer.joblib'

try:
    model = joblib.load(MODEL_PATH)
    tfidf = joblib.load(VECTORIZER_PATH)
    print("✓ Model and vectorizer loaded successfully")
except Exception as e:
    print(f"Error loading model: {e}")
    model = None
    tfidf = None

# Feature extraction lists
urgency_terms = ['urgent', 'immediate', 'now', 'today', 'asap', 'quickly']
authority_terms = ['bank', 'irs', 'admin', 'official', 'security', 'government']
action_terms = ['verify', 'confirm', 'update', 'click', 'submit', 'locked']


def clean_text(txt):
    """Clean and normalize email text"""
    txt = str(txt).lower()
    txt = re.sub(r"http\S+", "URL", txt)
    txt = re.sub(r"\S+@\S+", "EMAIL", txt)
    txt = re.sub(r"[^a-z\s]", " ", txt)
    txt = re.sub(r"\s+", " ", txt).strip()
    return txt


def extract_features(email_text):
    """Extract TF-IDF and manual features from email text"""
    # Clean text for TF-IDF
    cleaned = clean_text(email_text)
    x_text = tfidf.transform([cleaned])
    
    # Extract manual features
    urgency_score = sum(w in email_text.lower() for w in urgency_terms)
    authority_score = sum(w in email_text.lower() for w in authority_terms)
    action_score = sum(w in email_text.lower() for w in action_terms)
    url_count = len(re.findall(r"http[s]?://", email_text))
    email_length = len(email_text)
    
    x_manual = np.array([[urgency_score, authority_score, action_score, url_count, email_length]])
    
    # Combine features
    x = hstack([x_text, x_manual])
    
    return x, {
        'urgency_score': int(urgency_score),
        'authority_score': int(authority_score),
        'action_score': int(action_score),
        'url_count': int(url_count),
        'email_length': int(email_length)
    }


@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'model_loaded': model is not None,
        'vectorizer_loaded': tfidf is not None
    })


@app.route('/api/predict', methods=['POST'])
def predict():
    """Predict if an email is phishing or legitimate"""
    if model is None or tfidf is None:
        return jsonify({'error': 'Model not loaded'}), 500
    
    data = request.get_json()
    
    if not data or 'email_text' not in data:
        return jsonify({'error': 'Missing email_text in request'}), 400
    
    email_text = data['email_text']
    
    if not email_text.strip():
        return jsonify({'error': 'Email text cannot be empty'}), 400
    
    try:
        # Extract features and get prediction
        x, features = extract_features(email_text)
        prediction = model.predict(x)[0]
        
        # Get probability if available
        confidence = None
        if hasattr(model, 'predict_proba'):
            proba = model.predict_proba(x)[0]
            confidence = float(max(proba)) * 100
        
        result = {
            'prediction': 'phishing' if prediction == 1 else 'legitimate',
            'confidence': confidence,
            'features': features,
            'risk_level': 'high' if prediction == 1 else 'low'
        }
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': f'Prediction failed: {str(e)}'}), 500


@app.route('/api/analyze', methods=['POST'])
def analyze():
    """Detailed analysis of email with risk indicators"""
    if model is None or tfidf is None:
        return jsonify({'error': 'Model not loaded'}), 500
    
    data = request.get_json()
    email_text = data.get('email_text', '')
    
    if not email_text.strip():
        return jsonify({'error': 'Email text cannot be empty'}), 400
    
    try:
        # Get prediction
        x, features = extract_features(email_text)
        prediction = model.predict(x)[0]
        
        confidence = None
        if hasattr(model, 'predict_proba'):
            proba = model.predict_proba(x)[0]
            confidence = float(max(proba)) * 100
        
        # Identify risk indicators
        risk_indicators = []
        
        if features['urgency_score'] > 0:
            risk_indicators.append({
                'type': 'urgency',
                'severity': 'high' if features['urgency_score'] > 2 else 'medium',
                'message': f"Contains {features['urgency_score']} urgency keyword(s)"
            })
        
        if features['authority_score'] > 0:
            risk_indicators.append({
                'type': 'authority',
                'severity': 'high' if features['authority_score'] > 2 else 'medium',
                'message': f"References {features['authority_score']} authority term(s)"
            })
        
        if features['action_score'] > 0:
            risk_indicators.append({
                'type': 'action',
                'severity': 'medium',
                'message': f"Contains {features['action_score']} action request(s)"
            })
        
        if features['url_count'] > 0:
            risk_indicators.append({
                'type': 'links',
                'severity': 'high' if features['url_count'] > 2 else 'medium',
                'message': f"Contains {features['url_count']} link(s)"
            })
        
        result = {
            'prediction': 'phishing' if prediction == 1 else 'legitimate',
            'confidence': confidence,
            'risk_level': 'high' if prediction == 1 else 'low',
            'features': features,
            'risk_indicators': risk_indicators,
            'recommendations': get_recommendations(prediction, risk_indicators)
        }
        
        return jsonify(result)
    
    except Exception as e:
        return jsonify({'error': f'Analysis failed: {str(e)}'}), 500


def get_recommendations(prediction, risk_indicators):
    """Generate safety recommendations based on analysis"""
    if prediction == 1:  # Phishing
        return [
            "⚠️ Do not click any links in this email",
            "⚠️ Do not provide any personal information",
            "⚠️ Delete this email immediately",
            "⚠️ Report this email to your IT security team",
            "⚠️ Verify sender identity through official channels"
        ]
    elif len(risk_indicators) > 0:
        return [
            "⚡ Verify sender identity before responding",
            "⚡ Hover over links to check actual destinations",
            "⚡ Be cautious of urgent requests",
            "⚡ Contact sender through known channels if unsure"
        ]
    else:
        return [
            "✓ Email appears legitimate",
            "✓ Still verify sender if requesting sensitive information",
            "✓ Exercise normal email safety practices"
        ]


if __name__ == '__main__':
    print("Starting Phishing Detection API...")
    print(f"Model path: {MODEL_PATH}")
    print(f"Vectorizer path: {VECTORIZER_PATH}")
    from waitress import serve
    print("Server starting on http://127.0.0.1:5000")
    serve(app, host='0.0.0.0', port=5000)
