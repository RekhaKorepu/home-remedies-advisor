import React from 'react';
import { ShieldCheck, HeartPulse, Leaf, Sparkles, ArrowRight, Activity, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full -z-10 overflow-hidden">
          <div className="absolute -top-24 -left-20 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-50 animate-pulse"></div>
          <div className="absolute top-1/2 -right-20 w-80 h-80 bg-orange-100 rounded-full blur-3xl opacity-40 animate-pulse delay-700"></div>
        </div>
        
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-sm font-medium mb-8 animate-bounce">
            <Sparkles className="w-4 h-4" />
            <span>AI-Powered Natural Healing</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 mb-6 leading-tight">
            Personalized Home Remedies <br />
            <span className="text-emerald-600">Empowered by AI</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Discover natural, science-backed solutions for everyday ailments. Our AI analyzes your symptoms to provide safe, personalized home remedies tailored just for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/signup" className="btn-primary flex items-center gap-2 text-lg">
              Get Started Free <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/signin" className="btn-secondary text-lg">
              View My History
            </Link>
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto py-8 border-y border-slate-100">
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-800">100+</span>
              <span className="text-slate-500 text-sm">Common Ailments</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-800">1k+</span>
              <span className="text-slate-500 text-sm">Active Users</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-800">98%</span>
              <span className="text-slate-500 text-sm">Satisfaction</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-3xl font-bold text-slate-800">24/7</span>
              <span className="text-slate-500 text-sm">AI Availability</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Why Choose Home Remedies Advisor?</h2>
            <p className="text-slate-600 max-w-xl mx-auto">Combining ancient wisdom with modern artificial intelligence to guide your wellness journey.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="p-8 rounded-3xl bg-slate-50 transition-all hover:shadow-xl hover:bg-white group border border-transparent hover:border-emerald-100">
              <div className="w-14 h-14 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                <Leaf className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Natural & Safe</h3>
              <p className="text-slate-600">Focusing on herbal, kitchen-based, and non-invasive remedies that are generally safe and effective.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-slate-50 transition-all hover:shadow-xl hover:bg-white group border border-transparent hover:border-emerald-100">
              <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">AI Personalization</h3>
              <p className="text-slate-600">Our AI considers your age, gender, symptoms, and allergies to generate remedies that suit you perfectly.</p>
            </div>
            
            <div className="p-8 rounded-3xl bg-slate-50 transition-all hover:shadow-xl hover:bg-white group border border-transparent hover:border-emerald-100">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Evidence Based</h3>
              <p className="text-slate-600">While traditional, our suggested ingredients are cross-referenced with general wellness knowledge.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-24 bg-emerald-600 text-white relative overflow-hidden">
        <div className="absolute bottom-0 right-0 opacity-10 blur-2xl">
          <Activity className="w-96 h-96" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-emerald-100">Three simple steps to feeling better naturally.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-2xl font-bold mb-6 border-4 border-emerald-400">1</div>
              <h3 className="text-xl font-bold mb-2">Create Account</h3>
              <p className="text-emerald-50 text-sm">Register to keep track of your health journey and remedy history.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-2xl font-bold mb-6 border-4 border-emerald-400">2</div>
              <h3 className="text-xl font-bold mb-2">Fill Intake Form</h3>
              <p className="text-emerald-50 text-sm">Tell us about your symptoms, age, and any allergies you might have.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center text-2xl font-bold mb-6 border-4 border-emerald-400">3</div>
              <h3 className="text-xl font-bold mb-2">Get AI Remedies</h3>
              <p className="text-emerald-50 text-sm">Receive personalized natural remedies instantly with preparation steps.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto rounded-[3rem] p-12 md:p-20 bg-slate-900 text-white text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl -mr-32 -mt-32"></div>
             <div className="relative z-10">
               <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to feel better?</h2>
               <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
                 Join thousands of others who are discovering the power of natural remedies combined with modern AI.
               </p>
               <Link to="/signup" className="px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full font-bold text-xl transition-all hover:scale-105 inline-block">
                 Start Your Health Journey
               </Link>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Leaf className="text-emerald-600 w-8 h-8" />
              <span className="text-2xl font-bold text-slate-800">RemedyAI</span>
            </div>
            <div className="flex gap-8 text-slate-500">
              <a href="#" className="hover:text-emerald-600 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-emerald-600 transition-colors">Contact</a>
            </div>
            <p className="text-slate-400 text-sm">
              © 2026 RemedyAI. Not a substitute for professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
