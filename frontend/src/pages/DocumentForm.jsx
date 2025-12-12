import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Loader2, ArrowLeft, Download, CheckCircle, AlertCircle } from 'lucide-react';

export default function DocumentForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [docData, setDocData] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [step, setStep] = useState(1); // 1: Form, 2: Success

  useEffect(() => {
    const fetchDocument = async () => {
      try {
        const data = await api.getDocument(id);
        setDocData(data);
        // Initialize form data with defaults if needed
        const initialData = {};
        data.fields.forEach(field => {
            if (field.type === 'date' && field.id === 'date') {
                initialData[field.id] = new Date().toISOString().split('T')[0];
            }
        });
        setFormData(initialData);
      } catch (err) {
        setError("Impossible de charger le document.");
      } finally {
        setLoading(false);
      }
    };

    fetchDocument();
  }, [id]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGenerating(true);
    setError(null);

    try {
      const blob = await api.generateDocument(id, formData);
      
      // Create download link
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${id}_${new Date().toISOString().slice(0,10)}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      
      setStep(2); // Move to success step
    } catch (err) {
      console.error("Generation error:", err);
      setError(`Erreur: ${err.message}`);
    } finally {
      setGenerating(false);
    }
  };

  const isFieldVisible = (field) => {
    if (!field.condition) return true;
    // Simple condition parser: "field == value"
    // This is a basic implementation for the MVP
    try {
        // eslint-disable-next-line no-unused-vars
        const [key, operator, value] = field.condition.split(' ');
        if (operator === '==') {
            // Handle boolean strings
            const compareValue = value === 'true' ? true : value === 'false' ? false : value.replace(/"/g, '');
            return formData[key] == compareValue; // Loose equality for flexibility
        }
        return true;
    } catch (e) {
        console.warn("Condition parsing failed", field.condition);
        return true;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (!docData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-red-600">Document introuvable.</p>
        <button onClick={() => navigate('/documents')} className="mt-4 btn-secondary">
          Retour au catalogue
        </button>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center">
        <div className="bg-green-50 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Document généré avec succès !</h2>
        <p className="text-slate-600 mb-8">
          Votre fichier PDF a été téléchargé automatiquement.
        </p>
        <div className="flex justify-center gap-4">
          <button onClick={() => setStep(1)} className="btn-secondary">
            Modifier les informations
          </button>
          <button onClick={() => navigate('/documents')} className="btn-primary">
            Créer un autre document
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate('/documents')}
          className="flex items-center text-slate-500 hover:text-slate-700 mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Retour au catalogue
        </button>

        <div className="bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 overflow-hidden">
          <div className="px-6 py-8 border-b border-slate-200 bg-slate-50/50">
            <h1 className="text-2xl font-bold text-slate-900">{docData.title}</h1>
            <p className="mt-2 text-slate-600">{docData.description}</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3 text-red-700">
                <AlertCircle className="h-5 w-5 flex-shrink-0" />
                <p>{error}</p>
              </div>
            )}

            <div className="grid grid-cols-1 gap-6">
              {docData.fields.map((field) => (
                isFieldVisible(field) && (
                  <div key={field.id} className="col-span-1">
                    <label htmlFor={field.id} className="label-text">
                      {field.label} {field.required && <span className="text-red-500">*</span>}
                    </label>
                    
                    {field.type === 'select' ? (
                      <select
                        id={field.id}
                        name={field.id}
                        required={field.required}
                        value={formData[field.id] || ''}
                        onChange={handleInputChange}
                        className="input-field"
                      >
                        <option value="">Sélectionnez une option</option>
                        {field.options.map(opt => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        id={field.id}
                        name={field.id}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={formData[field.id] || ''}
                        onChange={handleInputChange}
                        rows={4}
                        className="input-field"
                      />
                    ) : (
                      <input
                        type={field.type === 'address' ? 'text' : field.type}
                        id={field.id}
                        name={field.id}
                        required={field.required}
                        placeholder={field.placeholder}
                        value={formData[field.id] || ''}
                        onChange={handleInputChange}
                        className="input-field"
                      />
                    )}
                  </div>
                )
              ))}
            </div>

            <div className="pt-6 border-t border-slate-200">
              <button
                type="submit"
                disabled={generating}
                className="w-full btn-primary flex items-center justify-center gap-2 text-lg"
              >
                {generating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Génération en cours...
                  </>
                ) : (
                  <>
                    <Download className="h-5 w-5" />
                    Générer mon document PDF
                  </>
                )}
              </button>
              <p className="mt-4 text-center text-xs text-slate-500">
                En cliquant sur générer, vous acceptez nos conditions d'utilisation. 
                Aucune donnée n'est conservée sur nos serveurs.
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
