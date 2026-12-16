import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import Accueil from './pages/Acceuil'
import Catalogue from './pages/Catalogue'
import Contact from './pages/Contact'
import Newitems from './pages/Newitems'
import Detailscardd from './pages/Detailscardd'
import './App.css'

export default function App() {
  const [articles, setArticles] = useState([
    {
      id: 1,
      nom: "Ordinateur Portable Pro 14",
      categorie: "Informatique",
      prix: 450000,
      description: "Processeur rapide, 16 Go de RAM et SSD 512 Go, idéal pour le développement.",
    },
    {
      id: 2,
      nom: "Écran IPS 27 pouces",
      categorie: "Périphériques",
      prix: 135000,
      description: "Écran IPS 27 pouces, définition Full HD, couleurs fidèles et larges angles de vue.",
    },
    {
      id: 3,
      nom: "Clavier Mécanique Sans Fil",
      categorie: "Accessoires",
      prix: 45000,
      description: "Clavier mécanique sans fil, rétroéclairé, batterie longue durée.",
    },
  ]);

  function ajouterArticle(nouvelArticle) {
    setArticles([...articles, nouvelArticle]);
  }

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800">
        <nav className="bg-slate-900 text-white shadow-md">
          <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
            <span className="font-bold text-emerald-400">GL-APP</span>
            <div className="flex gap-6">
              <Link to="/">Accueil</Link>
              <Link to="/catalogue">Catalogue</Link>
              <Link to="/contact">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="max-w-4xl mx-auto px-5 py-10">
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/catalogue" element={<Catalogue articles={articles} />} />
            <Route path="/catalogue/nouveau" element={<Newitems ajouterArticle={ajouterArticle} />} />
            <Route path="/catalogue/:id" element={<Detailscardd articles={articles} />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}