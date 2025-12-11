import React from 'react';
import { 
  ExclamationTriangleIcon, 
  CheckCircleIcon,
  ShieldExclamationIcon,
  InformationCircleIcon,
  FireIcon,
  CheckBadgeIcon
} from '@heroicons/react/24/solid';

const ResultCard = ({ result }) => {
  const isPhishing = result.prediction === 'phishing';

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Main Result Card */}
      <div className={`bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl overflow-hidden border-4 transition-all duration-500 ${
        isPhishing ? 'border-red-500 hover:border-red-600' : 'border-green-500 hover:border-green-600'
      }`}>
        <div className={`relative p-10 overflow-hidden ${
          isPhishing 
            ? 'bg-gradient-to-br from-red-600 to-red-700' 
            : 'bg-gradient-to-br from-green-600 to-emerald-700'
        } text-white`}>
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
          
          <div className="relative flex items-center justify-between">
            <div className="flex items-center space-x-5">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20">
                {isPhishing ? (
                  <ShieldExclamationIcon className="h-12 w-12" />
                ) : (
                  <CheckBadgeIcon className="h-12 w-12" />
                )}
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2 tracking-tight">
                  {isPhishing ? 'PHISHING DETECTED' : 'LEGITIMATE EMAIL'}
                </h3>
                <p className="text-base opacity-90 font-normal">
                  {isPhishing 
                    ? 'This email contains multiple indicators of a phishing attempt' 
                    : 'This email appears to be safe and legitimate'}
                </p>
              </div>
            </div>
            {result.confidence && (
              <div className="text-right bg-white/10 backdrop-blur-sm rounded-xl p-5 border border-white/20">
                <div className="text-4xl font-bold">{result.confidence.toFixed(1)}%</div>
                <div className="text-sm opacity-80 font-medium mt-1">Confidence</div>
              </div>
            )}
          </div>
        </div>

        {/* Features Analysis */}
        <div className="p-10 bg-gray-50">
          <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <InformationCircleIcon className="h-6 w-6 mr-2 text-blue-600" />
            Detection Analysis
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-indigo-600">{result.features.urgency_score}</div>
              <div className="text-xs text-gray-600 font-medium mt-2">Urgency Terms</div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-purple-600">{result.features.authority_score}</div>
              <div className="text-xs text-gray-600 font-medium mt-2">Authority Terms</div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-blue-600">{result.features.action_score}</div>
              <div className="text-xs text-gray-600 font-medium mt-2">Action Requests</div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-orange-600">{result.features.url_count}</div>
              <div className="text-xs text-gray-600 font-medium mt-2">Links Found</div>
            </div>
            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
              <div className="text-3xl font-bold text-green-600">{result.features.email_length}</div>
              <div className="text-xs text-gray-600 font-medium mt-2">Characters</div>
            </div>
          </div>
        </div>

        {/* Risk Indicators */}
        {result.risk_indicators && result.risk_indicators.length > 0 && (
          <div className="p-10 border-t-2 border-gray-200">
            <h4 className="text-2xl font-black text-gray-800 mb-6 flex items-center">
              <FireIcon className="h-7 w-7 mr-3 text-orange-500" />
              Risk Indicators ({result.risk_indicators.length})
            </h4>
            <div className="space-y-4">
              {result.risk_indicators.map((indicator, idx) => (
                <div 
                  key={idx}
                  className={`group flex items-start space-x-4 p-6 rounded-2xl border-2 transition-all duration-300 hover:shadow-lg transform hover:-translate-x-2 ${
                    indicator.severity === 'high' ? 'bg-red-50 border-red-300 hover:border-red-400' :
                    indicator.severity === 'medium' ? 'bg-yellow-50 border-yellow-300 hover:border-yellow-400' :
                    'bg-green-50 border-green-300 hover:border-green-400'
                  }`}
                >
                  <div className={`flex-shrink-0 p-3 rounded-xl ${
                    indicator.severity === 'high' ? 'bg-red-500' :
                    indicator.severity === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}>
                    {indicator.severity === 'high' && <ExclamationTriangleIcon className="h-6 w-6 text-white" />}
                    {indicator.severity === 'medium' && <InformationCircleIcon className="h-6 w-6 text-white" />}
                    {indicator.severity === 'low' && <CheckCircleIcon className="h-6 w-6 text-white" />}
                  </div>
                  <div className="flex-1">
                    <div className="font-black text-lg capitalize text-gray-800">{indicator.type}</div>
                    <div className="text-sm text-gray-700 mt-1 font-medium">{indicator.message}</div>
                  </div>
                  <span className={`text-xs font-black uppercase px-4 py-2 rounded-full ${
                    indicator.severity === 'high' ? 'bg-red-200 text-red-800' :
                    indicator.severity === 'medium' ? 'bg-yellow-200 text-yellow-800' :
                    'bg-green-200 text-green-800'
                  }`}>
                    {indicator.severity}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recommendations */}
        {result.recommendations && result.recommendations.length > 0 && (
          <div className={`p-10 ${
            isPhishing ? 'bg-red-50' : 'bg-green-50'
          }`}>
            <h4 className="text-xl font-bold text-gray-900 mb-6">
              Security Recommendations
            </h4>
            <ul className="space-y-3">
              {result.recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start space-x-3 bg-white p-4 rounded-lg border border-gray-200">
                  <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                    isPhishing ? 'bg-red-500' : 'bg-green-500'
                  }`}>
                    {idx + 1}
                  </div>
                  <span className="text-gray-700 font-normal text-sm pt-0.5">{rec.replace(/^[⚠️⚡✓]+\s*/, '')}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ResultCard;
