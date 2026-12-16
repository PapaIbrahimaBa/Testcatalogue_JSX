import { Link } from 'react-router-dom'
import Itemcard from './Itemcard'

export default function Catalogue({ articles }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold text-slate-900">Notre Catalogue</h1>
        <Link
          to="/catalogue/nouveau"
          className="bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-emerald-600"
        >
          + Nouvel article
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {articles.map((article) => (
          <Itemcard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}