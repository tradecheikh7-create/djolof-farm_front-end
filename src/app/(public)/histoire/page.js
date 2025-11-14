// src/app/(public)/histoire/page.js
'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HistoirePage() {
  const teamMembers = [
    {
      id: 1,
      name: 'Cheikh Sadibou Ka',
      role: 'Coordinateur et Marketeur Digital',
      description: 'Expert en développement web, infographie et marketing digital. Cheikh est le visionnaire qui transforme nos idées en une présence en ligne dynamique, du branding au site web, pour connecter Djolof Farm à la communauté et au monde.',
      skills: ['Développement Web', 'Infographie', 'Marketing Digital', 'Branding'],
      avatar: '👨‍💻',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      id: 2,
      name: 'Abass Sow',
      role: 'Technicien Agricole et Compostage',
      description: 'Formé en horticulture (Dakar, 2022-2024), avec expérience en cultures irriguées (SAED Matam/Kanel). Abass gère nos cultures bio (laitue, oignon, bissap), le compostage et l\'irrigation goutte-à-goutte, assurant une production durable et fertile pour notre ferme intégrée.',
      skills: ['Horticulture', 'Compostage', 'Irrigation', 'Cultures Bio'],
      avatar: '🌱',
      color: 'from-green-500 to-emerald-500'
    },
    {
      id: 3,
      name: 'Sadibou Ka',
      role: 'Technicien Agricole et Élevage',
      description: 'Technicien Supérieur en Exploitation Agricole (ISEP Thiès, 2024), avec compétences en pépinières, greffage et élevage de volailles (Bejo Sodisem, ISEP). Sadibou s\'occupe de nos poules, chèvres et vaches laitières, en innovant avec des techniques comme le tuteurage et les traitements phytosanitaires.',
      skills: ['Élevage', 'Pépinières', 'Greffage', 'Soins Animaliers'],
      avatar: '🐓',
      color: 'from-amber-500 to-orange-500'
    },
    {
      id: 4,
      name: 'Moussa Sow',
      role: 'Comptable et Gestionnaire',
      description: 'Master 1 Finance Comptabilité (UNCHK Dakar, 2023), avec expérience en gestion de portefeuille (Baobab SN Kaolack). Moussa pilote nos finances, prospections (restaurants, écoles) et contrats, en veillant à une transparence totale pour un projet solide et rentable.',
      skills: ['Comptabilité', 'Finance', 'Gestion', 'Prospection'],
      avatar: '💰',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const values = [
    {
      icon: '🌍',
      title: 'Impact Local',
      description: 'Nous créons de la valeur pour notre communauté en développant une agriculture durable et en créant des emplois locaux.'
    },
    {
      icon: '🚀',
      title: 'Innovation Technologique',
      description: 'Nous combinons les savoirs traditionnels avec les technologies modernes pour une agriculture plus efficace et respectueuse.'
    },
    {
      icon: '🤝',
      title: 'Transparence Totale',
      description: 'De la graine à l\'assiette, nous garantissons une traçabilité complète et une information honnête à nos clients.'
    },
    {
      icon: '💚',
      title: 'Durabilité',
      description: 'Nous nous engageons à préserver nos terres pour les générations futures grâce à des pratiques agricoles responsables.'
    }
  ];

  const milestones = [
  { 
    id: 'milestone-1',
    year: '2023', 
    event: 'Idée et conception du projet Djolof Farm', 
    icon: '💡' 
  },
  { 
    id: 'milestone-2',
    year: '2024', 
    event: 'Formalisation de l\'équipe fondatrice', 
    icon: '👥' 
  },
  { 
    id: 'milestone-3',
    year: '2024', 
    event: 'Acquisition des premiers terrains à Keur Massar', 
    icon: '🏞️' 
  },
  { 
    id: 'milestone-4',
    year: '2024', 
    event: 'Début des premières cultures et élevages', 
    icon: '🌱' 
  },
  { 
    id: 'milestone-5',
    year: '2024', 
    event: 'Lancement de la plateforme digitale', 
    icon: '🚀' 
  },
  { 
    id: 'milestone-6',
    year: '2025', 
    event: 'Expansion et partenariats stratégiques', 
    icon: '📈' 
  }
];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-10 left-10 text-8xl opacity-20">🌾</div>
        <div className="absolute bottom-10 right-10 text-8xl opacity-20">🚜</div>
        
        <div className="relative max-w-6xl mx-auto px-4 text-center">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Notre Histoire
          </motion.h1>
          <motion.p 
            className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-green-100"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Découvrez l'aventure Djolof Farm et l'équipe passionnée qui révolutionne l'agriculture sénégalaise
          </motion.p>
        </div>
      </section>

      {/* Notre Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Notre Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Djolof Farm est née d'une vision simple mais ambitieuse : créer la ferme du futur au Sénégal. 
                Nous combinons innovation technologique et savoir-faire agricole pour produire des aliments 
                sains, accessibles et 100% traçables.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Notre objectif est de montrer qu'une agriculture moderne, durable et rentable est possible 
                en Afrique, tout en créant des emplois locaux et en préservant notre environnement.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold">
                  🌱 Agriculture Durable
                </div>
                <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold">
                  🚀 Innovation Technologique
                </div>
                <div className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-full font-semibold">
                  🤝 Circuit Court
                </div>
              </div>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 gap-6"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              {[
                { number: '4', label: 'Experts Passionnés', icon: '👥' },
                { number: '100%', label: 'Produits Bio', icon: '🌿' },
                { number: '24h', label: 'Fraîcheur Garantie', icon: '⚡' },
                { number: '0', label: 'Intermediaries', icon: '🔄' }
              ].map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center border border-green-200"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5 }}
                >
                  <div className="text-3xl mb-2">{stat.icon}</div>
                  <div className="text-2xl font-bold text-green-600 mb-1">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Notre Équipe */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Notre Équipe Fondatrice
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Quatre passionnés réunis par une vision commune : révolutionner l'agriculture sénégalaise
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.id}
                className="bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
              >
                {/* En-tête avec avatar */}
                <div className={`bg-gradient-to-r ${member.color} p-6 text-white`}>
                  <div className="flex items-center gap-4">
                    <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center text-3xl backdrop-blur-sm">
                      {member.avatar}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{member.name}</h3>
                      <p className="text-white/90">{member.role}</p>
                    </div>
                  </div>
                </div>

                {/* Contenu */}
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {member.description}
                  </p>

                  {/* Compétences */}
                  <div className="space-y-3">
                    <h4 className="font-semibold text-gray-900">Domaines d'expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Nos Valeurs Fondamentales
            </h2>
            <p className="text-xl text-gray-600">
              Les principes qui guident chacune de nos actions et décisions
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 text-center border border-green-200 hover:border-green-300 transition-all duration-300"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
<section className="py-20 bg-gray-50">
  <div className="max-w-4xl mx-auto px-4">
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <h2 className="text-4xl font-bold text-gray-900 mb-4">
        Notre Parcours
      </h2>
      <p className="text-xl text-gray-600">
        Les étapes clés de notre aventure Djolof Farm
      </p>
    </motion.div>

    <div className="relative">
      {/* Ligne de temps */}
      <div className="absolute left-8 top-0 bottom-0 w-1 bg-green-200"></div>
      
      <div className="space-y-12">
        {milestones.map((milestone, index) => (
          <motion.div
            key={milestone.id}
            className="flex items-start gap-6"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg relative z-10 flex-shrink-0">
              {milestone.icon}
            </div>
            <div className="flex-1 bg-white rounded-2xl p-6 shadow-lg border border-green-200">
              <div className="flex items-center gap-4 mb-3">
                <span className="text-2xl font-bold text-green-600">{milestone.year}</span>
              </div>
              <p className="text-gray-700 text-lg">{milestone.event}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </div>
</section>

      {/* CTA Final */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Prêt à Rejoindre l'Aventure ?
          </motion.h2>
          <motion.p
            className="text-xl mb-8 text-green-100"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            viewport={{ once: true }}
          >
            Découvrez nos produits bio et soutenez une agriculture sénégalaise innovante et durable
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              href="/produits"
              className="bg-white text-green-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-green-50 transition-colors shadow-lg"
            >
              Découvrir nos produits
            </Link>
            <Link 
              href="/contact"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white hover:text-green-700 transition-colors"
            >
              Nous contacter
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}