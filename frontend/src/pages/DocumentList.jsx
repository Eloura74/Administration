import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Search, ArrowRight, Loader2 } from 'lucide-react';
import { api } from '../services/api';

export default function DocumentList() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchDocuments = async () => {
      try {
        const data = await api.getDocuments();
        setDocuments(data);
      } catch (err) {
        setError('Impossible de charger les documents. Vérifiez que le serveur est lancé.');
      } finally {
        setLoading(false);
      }
    };

    fetchDocuments();
  }, []);

  const filteredDocuments = documents.filter(doc =>
    doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Group by category
  const groupedDocuments = filteredDocuments.reduce((acc, doc) => {
    if (!acc[doc.category]) {
      acc[doc.category] = [];
    }
    acc[doc.category].push(doc);
    return acc;
  }, {});

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[50vh]">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
          {error}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Catalogue de modèles
          </h1>
          <p className="mt-4 text-lg text-slate-600">
            Choisissez un modèle parmi notre bibliothèque de documents administratifs.
          </p>
          
          <div className="mt-8 max-w-xl mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              className="input-field pl-10 py-3"
              placeholder="Rechercher un document (ex: résiliation, caf...)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-12">
          {Object.entries(groupedDocuments).map(([category, docs]) => (
            <div key={category}>
              <h2 className="text-2xl font-bold text-slate-900 mb-6 border-b border-slate-200 pb-2">
                {category}
              </h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {docs.map((doc) => (
                  <Link
                    key={doc.id}
                    to={`/documents/${doc.id}`}
                    className="group relative bg-white rounded-2xl shadow-sm ring-1 ring-slate-200 hover:shadow-md hover:ring-blue-500 transition-all p-6 flex flex-col"
                  >
                    <div className="flex items-center gap-x-4 mb-4">
                      <div className="bg-blue-50 p-2 rounded-lg group-hover:bg-blue-100 transition-colors">
                        <FileText className="h-6 w-6 text-blue-600" />
                      </div>
                      <h3 className="text-lg font-semibold leading-6 text-slate-900 group-hover:text-blue-600 transition-colors">
                        {doc.title}
                      </h3>
                    </div>
                    <p className="text-sm leading-6 text-slate-600 flex-grow">
                      {doc.description}
                    </p>
                    <div className="mt-6 flex items-center text-sm font-medium text-blue-600">
                      Remplir ce modèle <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}

          {filteredDocuments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-slate-500">Aucun document ne correspond à votre recherche.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
