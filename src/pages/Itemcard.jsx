import { Link } from 'react-router-dom'

export default function Itemcard({ article }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-200">
      <span className="inline-block text-xs font-semibold uppercase text-emerald-600 bg-emerald-50 px-2 py-1 rounded mb-3">
        {article.categorie}
      </span>
      <h2 className="text-lg font-bold text-slate-900">{article.nom}</h2>
      <p className="text-slate-600 text-sm mb-4">
        {article.prix.toLocaleString('fr-FR')} FCFA
      </p>
      <Link
        to={`/catalogue/${article.id}`}
        className="block text-center bg-slate-900 text-white text-sm font-semibold py-2 rounded-lg hover:bg-slate-700"
      >
        Voir les détails
      </Link>
    </div>
  );
}