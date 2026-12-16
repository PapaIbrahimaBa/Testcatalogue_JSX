import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Newitems({ ajouterArticle }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nom: '',
    categorie: 'Informatique',
    prix: '',
    description: '',
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    ajouterArticle({
      id: Date.now(),
      nom: form.nom,
      categorie: form.categorie,
      prix: Number(form.prix),
      description: form.description,
    });
    navigate('/catalogue');
  }

  const champ =
    "w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500";
  const label = "block text-xs font-semibold text-slate-700 mb-1";

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 max-w-md mx-auto"
    >
      <h1 className="text-xl font-bold text-slate-900 mb-5">
        Ajouter un nouvel article
      </h1>

      <div className="mb-4">
        <label className={label}>Nom de l'article</label>
        <input
          type="text"
          name="nom"
          value={form.nom}
          onChange={handleChange}
          placeholder="Ex: Souris"
          required
          className={champ}
        />
      </div>

      <div className="mb-4">
        <label className={label}>Catégorie</label>
        <select
          name="categorie"
          value={form.categorie}
          onChange={handleChange}
          className={champ}
        >
          <option>Informatique</option>
          <option>Périphériques</option>
          <option>Accessoires</option>
        </select>
      </div>

      <div className="mb-4">
        <label className={label}>Prix (en FCFA)</label>
        <input
          type="number"
          name="prix"
          value={form.prix}
          onChange={handleChange}
          placeholder="Ex: 15000"
          required
          min="0"
          className={champ}
        />
      </div>

      <div className="mb-6">
        <label className={label}>Description</label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Caractéristiques principales..."
          rows="3"
          className={champ}
        />
      </div>

      <div className="flex items-center justify-end gap-3">
        <Link to="/catalogue" className="text-sm text-slate-600">
          Annuler
        </Link>
        <button
          type="submit"
          className="bg-emerald-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-emerald-600"
        >
          Enregistrer l'article
        </button>
      </div>
    </form>
  );
}