import React from 'react';
import { useAuth } from '../context/AuthContext';
import { PlusCircle, Clock, Calendar, ArrowRight, Activity, FlaskConical, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const { user } = useAuth();

  const recentRemedies = [
    { id: 1, illness: 'Common Cold', date: '2 days ago', severity: 'Mild' },
    { id: 2, illness: 'Headache', date: '5 days ago', severity: 'Moderate' },
    { id: 3, illness: 'Indigestion', date: '1 week ago', severity: 'Mild' },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 bg-slate-50">
      <div className="container mx-auto px-6">
        {/* Welcome Banner */}
        <div className="relative overflow-hidden rounded-[2.5rem] bg-slate-900 p-8 md:p-12 text-white mb-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
          <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h1 className="text-3xl md:text-5xl font-bold mb-4">Welcome back, {user?.name || 'User'}!</h1>
              <p className="text-slate-400 text-lg max-w-xl">
                How are you feeling today? Tap the button below to check your symptoms and get natural remedies.
              </p>
            </div>
            <Link to="/health/form" className="btn-primary py-4 px-8 text-lg font-bold flex items-center gap-2 group whitespace-nowrap">
              Check Symptoms <PlusCircle className="w-6 h-6 group-hover:rotate-90 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-50 text-blue-500 rounded-2xl flex items-center justify-center">
              <FlaskConical className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Total Submissions</p>
              <p className="text-2xl font-bold text-slate-900">03</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-500 rounded-2xl flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Last Remedy Date</p>
              <p className="text-xl font-bold text-slate-900">Oct 24, 2024</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-50 text-orange-500 rounded-2xl flex items-center justify-center">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">Current Health Status</p>
              <p className="text-xl font-bold text-slate-900 text-emerald-600">Improving</p>
            </div>
          </div>
        </div>

        {/* Recent Remedies */}
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-bold text-slate-900">Recent Remedies</h2>
          <Link to="/history" className="text-emerald-600 font-semibold flex items-center gap-1 hover:gap-2 transition-all">
            See all history <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recentRemedies.map((remedy) => (
            <div key={remedy.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm transition-all hover:shadow-md group">
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 bg-slate-50 text-slate-600 rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                  <Stethoscope className="w-6 h-6" />
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-bold ${remedy.severity === 'Mild' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'}`}>
                  {remedy.severity}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{remedy.illness}</h3>
              <p className="text-slate-500 text-sm flex items-center gap-1 mb-4">
                <Clock className="w-4 h-4" /> {remedy.date}
              </p>
              <button className="w-full py-2.5 rounded-xl border border-slate-100 text-slate-600 font-semibold group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
