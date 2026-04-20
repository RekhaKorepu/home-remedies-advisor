import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  History as HistoryIcon, 
  Calendar, 
  ChevronRight, 
  Trash2, 
  Eye, 
  AlertCircle, 
  PlusCircle,
  Clock,
  Activity,
  User,
  Heart
} from 'lucide-react';

const History = () => {
  const { token, user } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, [token]);

  const fetchHistory = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/remedies/history', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setHistory(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // For now, removing confirm to avoid browser blocking in automation
    // if (!window.confirm('Are you sure?')) return;

    setDeletingId(id);
    try {
      const response = await fetch(`http://localhost:5001/api/remedies/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message);
      }
      
      setHistory(history.filter(item => item.id !== id));
    } catch (err) {
      alert('Failed to delete: ' + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getSeverityColor = (severity) => {
    switch (severity?.toLowerCase()) {
      case 'severe': return 'bg-red-50 text-red-600 border-red-100';
      case 'moderate': return 'bg-orange-50 text-orange-600 border-orange-100';
      default: return 'bg-emerald-50 text-emerald-600 border-emerald-100';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-slate-50">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
              <HistoryIcon className="w-10 h-10 text-emerald-600" />
              Your Consultation History
            </h1>
            <p className="text-slate-500 text-lg mt-2">Manage and revisit your past natural health consults.</p>
          </div>
          <Link to="/health/form" className="btn-primary flex items-center gap-2 w-fit">
            <PlusCircle className="w-5 h-5" /> New Consultation
          </Link>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
            <AlertCircle className="w-5 h-5" />
            <span>{error}</span>
          </div>
        )}

        {history.length === 0 ? (
          <div className="bg-white rounded-[3rem] p-16 text-center shadow-sm border border-slate-100">
            <div className="w-24 h-24 bg-slate-50 text-slate-300 rounded-[2rem] flex items-center justify-center mx-auto mb-8">
              <HistoryIcon className="w-12 h-12" />
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-4">No History Yet</h2>
            <p className="text-slate-500 max-w-md mx-auto mb-10 text-lg">
              You haven't checked any symptoms yet. Your past consultations will appear here for quick reference.
            </p>
            <Link to="/health/form" className="btn-primary px-10 py-4 rounded-full inline-flex items-center gap-2 shadow-xl hover:scale-105 transition-transform">
              Start Your First Consult <chevronRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {history.map((record) => (
              <div 
                key={record.id} 
                className="group bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-xl hover:border-emerald-100 transition-all flex flex-col md:flex-row items-start md:items-center gap-6 relative"
              >
                {/* Date & Icon */}
                <div className="flex-shrink-0 flex md:flex-col items-center gap-4 text-center">
                  <div className="w-16 h-16 bg-slate-50 text-slate-400 rounded-2xl flex items-center justify-center group-hover:bg-emerald-50 group-hover:text-emerald-500 transition-colors">
                    <Heart className="w-8 h-8" />
                  </div>
                  <div className="text-left md:text-center">
                    <span className="block text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Date</span>
                    <span className="text-sm font-bold text-slate-700">{new Date(record.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                  </div>
                </div>

                {/* Patient & Illness Info */}
                <div className="flex-grow min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                     <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getSeverityColor(record.severity)}`}>
                        {record.severity}
                    </span>
                    <span className="text-slate-400 transition-colors group-hover:text-emerald-500 font-bold text-sm flex items-center gap-1.5">
                      <Clock className="w-4 h-4" /> {formatDate(record.createdAt)}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-emerald-700 transition-colors truncate">
                    {record.illness} for {record.patientName}
                  </h3>
                  <p className="text-slate-500 truncate max-w-2xl">
                    <span className="font-semibold text-slate-600">Symptoms:</span> {record.symptoms}
                  </p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0 pt-6 md:pt-0 border-t md:border-t-0 border-slate-50">
                  <Link 
                    to={`/remedies/result?id=${record.id}`} 
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 text-white rounded-2xl font-bold hover:bg-emerald-600 transition-all shadow-lg shadow-slate-200"
                  >
                    <Eye className="w-5 h-5" /> View
                  </Link>
                  <button 
                    onClick={(e) => handleDelete(record.id, e)}
                    disabled={deletingId === record.id}
                    className="flex-1 md:flex-none p-4 rounded-2xl border border-slate-100 text-slate-400 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-all disabled:opacity-50"
                  >
                    {deletingId === record.id ? (
                        <div className="w-5 h-5 border-2 border-red-500 border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <Trash2 className="w-5 h-5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default History;
