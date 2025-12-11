import React, { useState } from 'react';
import axios from 'axios';
import { 
  ExclamationTriangleIcon, 
  CheckCircleIcon,
  SparklesIcon,
  ChartBarIcon,
  ShieldCheckIcon,
  LightBulbIcon,
  BoltIcon,
  BeakerIcon
} from '@heroicons/react/24/solid';
import ResultCard from './ResultCard';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const PhishingDetector = () => {
  const [emailText, setEmailText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [apiStatus, setApiStatus] = useState('checking'); // checking, online, offline

  // Check API health on component mount
  React.useEffect(() => {
    const checkApiHealth = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/health`, { timeout: 5000 });
        setApiStatus('online');
      } catch (err) {
        setApiStatus('offline');
        console.error('API health check failed:', err);
      }
    };

    checkApiHealth();
    // Check every 30 seconds
    const interval = setInterval(checkApiHealth, 30000);
    return () => clearInterval(interval);
  }, []);

  const exampleEmails = [
    {
      label: 'Suspicious Email',
      text: 'URGENT: Your account has been suspended. Click here to verify now: http://malicious.site. Confirm your bank details immediately or your account will be closed today!'
    },
    {
      label: 'Legitimate Email',
      text: 'Hi team, here\'s the meeting agenda for tomorrow\'s quarterly review. Please review the attached documents and let me know your thoughts. Thanks!'
    },
    {
      label: 'Nigerian Fraud',
      text: 'Dear Friend, I am writing to you with a business proposal worth $25 million USD. I need your assistance to transfer funds. You will receive 20% commission. Please treat this matter with utmost confidentiality.'
    }
  ];

  const handleAnalyze = async () => {
    if (!emailText.trim()) {
      setError('Please enter email text to analyze');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await axios.post(`${API_BASE_URL}/analyze`, {
        email_text: emailText
      });
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to analyze email. Make sure the API is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setEmailText('');
    setResult(null);
    setError(null);
  };

  const loadExample = (text) => {
    setEmailText(text);
    setResult(null);
    setError(null);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* API Status Banner */}
      {apiStatus === 'offline' && (
        <div className="mb-6 bg-red-500/10 backdrop-blur-xl border border-red-500/30 rounded-2xl p-4 flex items-center gap-3 animate-fade-in">
          <ExclamationTriangleIcon className="h-6 w-6 text-red-500 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-red-700 font-semibold">API Server Offline</p>
            <p className="text-red-600 text-sm">The backend API is currently unavailable. Please make sure the Flask server is running.</p>
          </div>
        </div>
      )}

      {apiStatus === 'online' && (
        <div className="mb-6 bg-green-500/10 backdrop-blur-xl border border-green-500/30 rounded-2xl p-4 flex items-center gap-3 animate-fade-in">
          <CheckCircleIcon className="h-6 w-6 text-green-500 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-green-700 font-semibold">API Connected ✓</p>
            <p className="text-green-600 text-sm">Backend server is online and ready to analyze emails.</p>
          </div>
        </div>
      )}

      {/* Main Card */}
      <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden card-shadow fade-in border border-white/20">
        {/* Header Section */}
        <div className="relative bg-gradient-to-br from-slate-800 via-blue-900 to-indigo-900 p-10 text-white overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-400/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-400/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          <div className="relative">
            <div className="flex items-center space-x-4 mb-4">
              <div className="bg-blue-500/20 backdrop-blur-sm p-4 rounded-xl border border-blue-400/20">
                <ShieldCheckIcon className="h-10 w-10" />
              </div>
              <div>
                <h2 className="text-4xl font-bold tracking-tight">Email Security Analyzer</h2>
                <p className="text-blue-200 text-base mt-1 font-medium">AI-Powered Threat Detection</p>
              </div>
            </div>
            <p className="text-slate-200 text-sm ml-1 font-normal">
              Advanced machine learning analysis to identify phishing attempts and security threats
            </p>
          </div>
        </div>

        {/* Input Section */}
        <div className="p-10">
          <div className="mb-8">
            <label className="text-base font-bold text-gray-800 mb-4 flex items-center">
              <BeakerIcon className="h-5 w-5 mr-2 text-indigo-600" />
              Email Content to Analyze
            </label>
            <div className="relative">
              <textarea
                value={emailText}
                onChange={(e) => setEmailText(e.target.value)}
                placeholder="Paste the complete email here...\n\nInclude subject line, sender info, message body, and any links for best results."
                className="w-full h-72 px-6 py-4 border-2 border-gray-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-500 transition-all duration-300 resize-none font-mono text-sm bg-gray-50 hover:bg-white hover:border-gray-300 shadow-inner"
                disabled={loading}
              />
              {!emailText && (
                <div className="absolute top-4 right-4 text-gray-400">
                  <SparklesIcon className="h-6 w-6 animate-pulse" />
                </div>
              )}
            </div>
            <div className="flex justify-between items-center mt-3 px-1">
              <div className="flex items-center space-x-4 text-sm text-gray-600">
                <span className="flex items-center">
                  <span className="font-semibold">{emailText.length}</span>
                  <span className="ml-1">characters</span>
                </span>
                {emailText.length > 0 && (
                  <span className="flex items-center text-green-600 font-medium">
                    ✓ Ready to analyze
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Example Buttons */}
          <div className="mb-8">
            <p className="text-base font-bold text-gray-800 mb-4 flex items-center">
              <LightBulbIcon className="h-5 w-5 mr-2 text-yellow-500" />
              Quick Test Examples
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {exampleEmails.map((example, idx) => (
                <button
                  key={idx}
                  onClick={() => loadExample(example.text)}
                  className="group relative px-5 py-4 bg-gradient-to-br from-gray-50 to-gray-100 hover:from-indigo-50 hover:to-purple-50 text-gray-700 hover:text-indigo-700 rounded-xl text-sm font-semibold transition-all duration-300 border-2 border-gray-200 hover:border-indigo-300 hover:shadow-lg transform hover:-translate-y-1"
                  disabled={loading}
                >
                  <div className="flex items-center justify-between">
                    <span>{example.label}</span>
                    <BoltIcon className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={handleAnalyze}
              disabled={loading || !emailText.trim()}
              className="flex-1 relative bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl hover:shadow-2xl transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-3 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
              {loading ? (
                <>
                  <div className="relative z-10 flex items-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-3 border-white border-t-transparent"></div>
                    <span className="text-lg">Analyzing with AI...</span>
                  </div>
                </>
              ) : (
                <>
                  <ChartBarIcon className="h-6 w-6 relative z-10" />
                  <span className="text-lg relative z-10">🔍 Analyze Email</span>
                </>
              )}
            </button>
            <button
              onClick={handleClear}
              disabled={loading}
              className="px-8 py-5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-2xl transition-all duration-300 disabled:opacity-50 shadow-md hover:shadow-lg transform hover:scale-105 active:scale-95"
            >
              Clear
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-8 bg-gradient-to-r from-red-50 to-red-100 border-l-4 border-red-500 p-5 rounded-2xl fade-in shadow-lg">
              <div className="flex items-center">
                <div className="bg-red-500 p-2 rounded-lg mr-3">
                  <ExclamationTriangleIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <p className="text-red-900 font-bold text-sm">Error</p>
                  <p className="text-red-700 font-medium">{error}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Result Section */}
      {result && (
        <div className="mt-8 fade-in">
          <ResultCard result={result} />
        </div>
      )}

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="group bg-white/90 backdrop-blur-sm rounded-xl p-7 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-blue-300">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-blue-500 p-3 rounded-lg shadow-md">
              <CheckCircleIcon className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-bold text-base text-gray-900">AI-Powered</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Random Forest ML model trained on 500,000+ emails with 74% accuracy
          </p>
        </div>

        <div className="group bg-white/90 backdrop-blur-sm rounded-xl p-7 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-purple-300">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-purple-500 p-3 rounded-lg shadow-md">
              <SparklesIcon className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-bold text-base text-gray-900">Multi-Signal Analysis</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Analyzes urgency, authority, links, and 1000+ text patterns
          </p>
        </div>

        <div className="group bg-white/90 backdrop-blur-sm rounded-xl p-7 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-green-300">
          <div className="flex items-center space-x-4 mb-4">
            <div className="bg-green-500 p-3 rounded-lg shadow-md">
              <BoltIcon className="h-6 w-6 text-white" />
            </div>
            <h3 className="font-bold text-base text-gray-900">Instant Results</h3>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed">
            Detailed risk analysis and recommendations in seconds
          </p>
        </div>
      </div>
    </div>
  );
};

export default PhishingDetector;
