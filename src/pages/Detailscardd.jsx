import { Link, useParams } from 'react-router-dom'

export default function Detailscardd({ articles }) {
  const { id } = useParams();
  const article = articles.find((a) => a.id === Number(id));

  if (!article) {
    return (
      <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200">
        <p className="text-slate-600 mb-4">Article introuvable.</p>
        <Link to="/catalogue" className="text-sm font-semibold text-slate-900">
          ← Retour au catalogue
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-md mx-auto">
      <span className="inline-block text-xs font-semibold uppercase text-emerald-600 bg-emerald-50 px-2 py-1 rounded mb-3">
        {article.categorie}
      </span>
      <h1 className="text-2xl font-bold text-slate-900">{article.nom}</h1>
      <p className="text-xl font-bold text-emerald-600 mb-4">
        {article.prix.toLocaleString('fr-FR')} FCFA
      </p>
      <hr className="border-slate-200 mb-4" />
      <p className="text-slate-600 text-sm mb-6">{article.description}</p>
      <Link to="/catalogue" className="text-sm font-semibold text-slate-900">
        ← Retour au catalogue
      </Link>
    </div>
  );
}