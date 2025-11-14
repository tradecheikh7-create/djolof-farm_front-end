'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function BlogArticlePage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-green-600 transition-colors">Accueil</Link>
            <span>›</span>
            <Link href="/blog" className="hover:text-green-600 transition-colors">Blog</Link>
            <span>›</span>
            <span className="text-gray-900 font-medium">Article</span>
          </div>
        </div>
      </nav>

      {/* Article */}
      <article className="max-w-4xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* En-tête */}
          <header className="text-center mb-12">
            <span className="bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold mb-4 inline-block">
              Innovation
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              L'Agriculture 4.0 : Révolution Digitale au Sénégal
            </h1>
            <div className="flex flex-wrap justify-center items-center gap-6 text-gray-600">
              <div className="flex items-center gap-2">
                <span>📅</span>
                <span>15 Mars 2024</span>
              </div>
              <div className="flex items-center gap-2">
                <span>⏱️</span>
                <span>5 min de lecture</span>
              </div>
              <div className="flex items-center gap-2">
                <span>👨‍💻</span>
                <span>Djolof Farm Team</span>
              </div>
            </div>
          </header>

          {/* Image principale */}
          <div className="mb-12">
            <img
              src="https://images.unsplash.com/photo-1586771107445-d3ca888129ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
              alt="Agriculture 4.0"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>

          {/* Contenu */}
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                L'agriculture sénégalaise vit une transformation digitale sans précédent. 
                Grâce aux technologies de l'Agriculture 4.0, les fermes traditionnelles 
                deviennent des écosystèmes intelligents et connectés.
              </p>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">Les Piliers de l'Agriculture 4.0</h2>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-green-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-green-800 mb-3">🌱 IoT & Capteurs</h3>
                  <p className="text-green-700">
                    Surveillance en temps réel de l'humidité, température et qualité des sols 
                    pour une irrigation optimisée.
                  </p>
                </div>
                <div className="bg-blue-50 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold text-blue-800 mb-3">🤖 Intelligence Artificielle</h3>
                  <p className="text-blue-700">
                    Analyse prédictive des récoltes et détection précoce des maladies des cultures.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">Notre Approche chez Djolof Farm</h2>

              <p className="mb-6">
                Chez Djolof Farm, nous avons intégré ces technologies pour optimiser chaque 
                étape de notre production. Nos serres connectées permettent un contrôle 
                précis des conditions de croissance, réduisant ainsi notre consommation 
                d'eau de 40%.
              </p>

              <blockquote className="border-l-4 border-green-600 pl-6 py-2 my-8 bg-green-50 rounded-r-2xl">
                <p className="text-lg italic text-gray-700">
                  "L'agriculture du futur n'est pas une option, mais une nécessité pour 
                  nourrir le Sénégal de manière durable et responsable."
                </p>
              </blockquote>

              <h2 className="text-2xl font-bold text-gray-900 mb-6">Impact et Résultats</h2>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span><strong>+30%</strong> de rendement grâce à l'optimisation des ressources</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span><strong>-40%</strong> de consommation d'eau avec l'irrigation intelligente</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-green-600 mt-1">✓</span>
                  <span><strong>100%</strong> de traçabilité grâce aux technologies blockchain</span>
                </li>
              </ul>

              <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 my-8">
                <h3 className="font-semibold text-yellow-800 mb-2">💡 Le Saviez-vous ?</h3>
                <p className="text-yellow-700">
                  Le Sénégal pourrait devenir un leader régional dans l'agriculture digitale 
                  grâce à son potentiel agricole et son écosystème tech en pleine croissance.
                </p>
              </div>
            </div>

            {/* Partage */}
            <div className="border-t border-gray-200 pt-8 mt-12">
              <h3 className="font-semibold text-gray-900 mb-4">Partager cet article</h3>
              <div className="flex gap-4">
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Facebook
                </button>
                <button className="bg-blue-400 text-white px-4 py-2 rounded-lg hover:bg-blue-500 transition-colors">
                  Twitter
                </button>
                <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                  WhatsApp
                </button>
              </div>
            </div>
          </div>

          {/* Navigation entre articles */}
          <div className="flex justify-between mt-12 pt-8 border-t border-gray-200">
            <Link 
              href="/blog" 
              className="text-green-600 hover:text-green-700 font-semibold"
            >
              ← Retour au blog
            </Link>
            <Link 
              href="/blog/bienfaits-oeufs-bio-sante" 
              className="text-green-600 hover:text-green-700 font-semibold"
            >
              Article suivant →
            </Link>
          </div>
        </motion.div>
      </article>
    </div>
  );
}