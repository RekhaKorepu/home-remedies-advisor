import React, { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ArrowLeft, Clock, ShoppingBasket, Info, 
  AlertTriangle, CheckCircle, ChevronRight,
  Utensils, Zap, ShieldAlert, Sparkles, Printer
} from 'lucide-react';

const RemedyResult = () => {
  const { token } = useAuth();
  const location = useLocation();
  const query = new URLSearchParams(location.search);
  const remedyId = query.get('id');
  const isSimulated = query.get('simulated') === 'true';
  const simulatedReason = query.get('reason');

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchRemedy = async () => {
      try {
        const response = await fetch(`http://localhost:5001/api/remedies/${remedyId}`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message);
        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (remedyId) {
      fetchRemedy();
    }
  }, [remedyId, token]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen pt-24 pb-12 bg-slate-50 flex flex-col items-center justify-center px-6">
        <div className="bg-white p-12 rounded-[3rem] text-center shadow-sm border border-slate-100 max-w-lg">
          <div className="w-20 h-20 bg-red-100 text-red-600 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <AlertTriangle className="w-10 h-10" />
          </div>
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Oops! Something went wrong</h2>
          <p className="text-slate-500 mb-8">{error || "We couldn't find that remedy record."}</p>
          <Link to="/home" className="btn-primary inline-flex items-center gap-2">
            Return to Dashboard <ArrowLeft className="w-5 h-5" />
          </Link>
        </div>
      </div>
    );
  }

  const { remedies, dietaryAdvice, lifestyleTips, doctorWarning, summary, generationSource } = data.remedies;

  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <Link to="/home" className="text-slate-500 hover:text-emerald-600 font-medium flex items-center gap-1 mb-4 transition-colors">
              <ArrowLeft className="w-4 h-4" /> Back to Dashboard
            </Link>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <Sparkles className="text-emerald-600" /> Your Remedies are Ready!
            </h1>
            <div className="mt-3 flex gap-2">
              {generationSource === 'AI' ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                  <Sparkles className="w-3.5 h-3.5" /> AI Generated (Gemini 3.1)
                </span>
              ) : generationSource === 'Fallback' ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
                  <Info className="w-3.5 h-3.5" /> Local Fallback Database
                </span>
              ) : null}
            </div>
          </div>
          <button onClick={() => window.print()} className="btn-secondary flex items-center gap-2 w-fit">
            <Printer className="w-5 h-5" /> Save as PDF
          </button>
        </div>

        {isSimulated && (
          <div className="mb-8 p-6 bg-blue-50 border border-blue-100 rounded-[2rem] flex items-center gap-4 text-blue-800">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-2xl flex items-center justify-center flex-shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg">Simulation Mode Active</p>
              <p className="opacity-80">{simulatedReason || "Using standard high-quality advice due to service limitations."}</p>
            </div>
          </div>
        )}

        {/* Summary Card */}
        <div className="bg-emerald-600 rounded-[2.5rem] p-8 md:p-12 text-white mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10">
            <h2 className="text-xl font-bold mb-3 flex items-center gap-2 text-emerald-100 uppercase tracking-widest text-sm">
              <Info className="w-5 h-5" /> Patient Summary
            </h2>
            <p className="text-2xl md:text-3xl font-medium leading-relaxed italic opacity-95">
              "{summary}"
            </p>
          </div>
        </div>

        {/* Main Remedies Grid */}
        <div className="mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-8 flex items-center gap-2">
            Recommended Natural Remedies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {remedies.map((remedy, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100 flex flex-col hover:shadow-xl transition-all group">
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center font-bold text-xl group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-500">
                    0{idx + 1}
                  </div>
                  <div className="flex items-center gap-1 text-slate-400 text-sm font-bold bg-slate-50 px-3 py-1 rounded-full">
                    <Clock className="w-4 h-4" /> {remedy.reliefTime}
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{remedy.name}</h3>
                
                <div className="space-y-6 flex-grow">
                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <ShoppingBasket className="w-4 h-4" /> Ingredients
                    </h4>
                    <ul className="space-y-1.5">
                      {remedy.ingredients.map((ing, i) => (
                        <li key={i} className="flex items-center gap-2 text-slate-700">
                          <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                          {ing}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                      <Zap className="w-4 h-4" /> Preparation
                    </h4>
                    <ol className="space-y-3">
                      {remedy.steps.map((step, i) => (
                        <li key={i} className="flex gap-3 text-slate-600 text-sm leading-relaxed">
                          <span className="font-bold text-emerald-500">{i + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-50 text-center">
                  <div className="inline-block bg-orange-50 text-orange-700 px-4 py-2 rounded-xl text-sm font-bold">
                    Dosage: {remedy.dosage}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Advice Sections */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Dietary Advice */}
          <div className="bg-amber-50 rounded-[2.5rem] p-10 border border-amber-100">
            <h2 className="text-2xl font-bold text-amber-900 mb-6 flex items-center gap-3">
              <Utensils className="w-8 h-8 text-amber-600" /> Dietary Advice
            </h2>
            <ul className="space-y-4">
              {dietaryAdvice.map((item, i) => (
                <li key={i} className="flex gap-3 items-start bg-white/50 p-4 rounded-2xl text-amber-800 font-medium">
                  <CheckCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Lifestyle Tips */}
          <div className="bg-blue-50 rounded-[2.5rem] p-10 border border-blue-100">
            <h2 className="text-2xl font-bold text-blue-900 mb-6 flex items-center gap-3">
              <Zap className="w-8 h-8 text-blue-600" /> Lifestyle Tips
            </h2>
            <ul className="space-y-4">
              {lifestyleTips.map((item, i) => (
                <li key={i} className="flex gap-3 items-start bg-white/50 p-4 rounded-2xl text-blue-800 font-medium">
                  <CheckCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Warning Section */}
        <div className="bg-red-50 rounded-[2.5rem] p-8 md:p-12 border border-red-100 flex flex-col md:flex-row items-center gap-8 shadow-sm">
          <div className="w-20 h-20 bg-red-600 text-white rounded-[2rem] flex items-center justify-center flex-shrink-0 shadow-lg shadow-red-200">
            <ShieldAlert className="w-10 h-10" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-red-900 mb-4 flex items-center gap-2">
               When to Seek Medical Attention
            </h2>
            <p className="text-red-800 text-lg leading-relaxed font-medium">
              {doctorWarning}
            </p>
          </div>
        </div>

        {/* Bottom Navigation */}
        <div className="mt-16 text-center">
            <Link to="/home" className="btn-primary px-10 py-5 rounded-full inline-flex items-center gap-3 shadow-xl hover:scale-105 transition-transform">
              Explore More Health Updates <ChevronRight className="w-6 h-6" />
            </Link>
        </div>
      </div>
    </div>
  );
};

export default RemedyResult;
