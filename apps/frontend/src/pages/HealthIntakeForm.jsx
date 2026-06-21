import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  ClipboardList, User, Calendar, Activity, 
  Clock, AlertCircle, Sparkles, ArrowRight,
  ChevronDown, Heart, Stethoscope, Scissors, Pill
} from 'lucide-react';

const HealthIntakeForm = () => {
  const { user, token } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    patientName: user?.name || '',
    age: '',
    gender: '',
    illness: '',
    symptoms: [],
    duration: '1',
    severity: 'Mild',
    allergies: '',
    notes: ''
  });

  const illnesses = [
    'Cold', 'Fever', 'Headache', 'Cough', 'Indigestion', 
    'Sore Throat', 'Acidity', 'Back Pain', 'Muscle Ache', 'Allergy',
    'Constipation', 'Nausea', 'Diarrhea', 'Insomnia', 'Toothache'
  ];

  const symptomOptions = [
    'Runny Nose', 'Congestion', 'High Temp', 'Body Ache', 
    'Nausea', 'Bloating', 'Itchy Throat', 'Dry Cough', 
    'Sneezing', 'Fatigue', 'Dizziness', 'Chills'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSymptomToggle = (symptom) => {
    const updatedSymptoms = formData.symptoms.includes(symptom)
      ? formData.symptoms.filter(s => s !== symptom)
      : [...formData.symptoms, symptom];
    setFormData({ ...formData, symptoms: updatedSymptoms });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.symptoms.length === 0) {
      setError('Please select at least one symptom');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const response = await fetch('http://localhost:5001/api/remedies/generate', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          ...formData,
          symptoms: formData.symptoms.join(', ')
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to generate remedies');
      }

      // Navigate to results page with the ID and optional mock reason
      let queryParams = `?id=${data.id}`;
      if (data.data && data.data.isMock) {
        queryParams += `&simulated=true&reason=${encodeURIComponent(data.data.reason)}`;
      }
      navigate(`/remedies/result${queryParams}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white p-6">
        <div className="relative w-24 h-24 mb-8">
          <div className="absolute inset-0 border-4 border-emerald-100 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-emerald-500 animate-pulse" />
          </div>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-2">AI is Analyzing...</h2>
        <p className="text-slate-500 text-center max-w-sm">
          We're cross-referencing your symptoms with traditional natural remedies to find the best match for you.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2 flex items-center gap-3">
            <ClipboardList className="w-10 h-10 text-emerald-600" />
            Symptom Checker
          </h1>
          <p className="text-slate-500 text-lg">Tell us how you're feeling for personalized natural advice.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Basic Info Section */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 grid md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
              <div className="relative group">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                <input 
                  type="text" 
                  name="patientName"
                  readOnly
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none text-slate-500"
                  value={formData.patientName}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Age</label>
                <input 
                  type="number" 
                  name="age"
                  required
                  placeholder="25"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all"
                  value={formData.age}
                  onChange={handleChange}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Gender</label>
                <div className="relative">
                  <select 
                    name="gender"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all appearance-none"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Condition Section */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex flex-col gap-8">
            <div className="grid md:grid-cols-2 gap-6">
               <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-emerald-500" /> Primary Illness
                </label>
                <div className="relative">
                  <select 
                    name="illness"
                    required
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all appearance-none text-slate-900"
                    value={formData.illness}
                    onChange={handleChange}
                  >
                    <option value="">Choose an illness</option>
                    {illnesses.map(ill => (
                      <option key={ill} value={ill}>{ill}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
              </div>

               <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-500" /> Duration (Days)
                </label>
                <input 
                  type="number" 
                  name="duration"
                  min="1"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all"
                  value={formData.duration}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                <Stethoscope className="w-4 h-4 text-emerald-500" /> Symptoms
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                {symptomOptions.map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSymptomToggle(opt)}
                    className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                      formData.symptoms.includes(opt) 
                        ? 'bg-emerald-600 border-emerald-600 text-white shadow-md' 
                        : 'bg-white border-slate-200 text-slate-600 hover:border-emerald-200'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                <Activity className="w-4 h-4 text-emerald-500" /> Severity Level
              </label>
              <div className="flex gap-4">
                {['Mild', 'Moderate', 'Severe'].map(lv => (
                  <label key={lv} className="flex-1 cursor-pointer">
                    <input 
                      type="radio" 
                      name="severity" 
                      value={lv} 
                      className="hidden sr-only"
                      checked={formData.severity === lv}
                      onChange={handleChange}
                    />
                    <div className={`text-center py-4 rounded-2xl border font-bold transition-all ${
                      formData.severity === lv 
                        ? (lv === 'Mild' ? 'bg-emerald-50 border-emerald-500 text-emerald-700' : lv === 'Moderate' ? 'bg-orange-50 border-orange-500 text-orange-700' : 'bg-red-50 border-red-500 text-red-700')
                        : 'border-slate-100 text-slate-400 hover:border-slate-200'
                    }`}>
                      {lv}
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Safety Section */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                <Scissors className="w-4 h-4 text-orange-500" /> Known Allergies
              </label>
              <textarea 
                name="allergies"
                placeholder="e.g. Honey, Peanuts, Pollen..."
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all h-24"
                value={formData.allergies}
                onChange={handleChange}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                <Pill className="w-4 h-4 text-blue-500" /> Other Notes
              </label>
              <textarea 
                name="notes"
                placeholder="Any other details about how you are feeling?"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-emerald-500 focus:bg-white transition-all h-24"
                value={formData.notes}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              className="w-full btn-primary py-5 text-xl font-bold flex items-center justify-center gap-3 transition-transform hover:scale-[1.02]"
            >
              Generate AI Remedies <ArrowRight className="w-6 h-6" />
            </button>
            <p className="text-center text-slate-400 text-sm mt-4">
              By submitting, you agree that these remedies are for educational purposes.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HealthIntakeForm;
