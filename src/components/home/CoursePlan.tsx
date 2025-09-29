'use client';

import SectionBlock from './SectionBlock';

export default function CoursePlan() {
  const sections = [
    {
      id: 1,
      title: "La naissance à la maison : une affaire de femmes",
      description: "Découvrez l'univers traditionnel de l'accouchement domestique, le rôle des matrones et l'évolution vers les accoucheurs masculins.",
      duration: "1h 30min",
      topics: [
        "L'accouchement comme événement collectif",
        "Le rôle des matrones dans les communautés",
        "L'émergence des accoucheurs masculins",
        "Les innovations techniques et leurs limites"
      ],
      color: "green",
      href: "/section-1"
    },
    {
      id: 2,
      title: "L'évolution des pratiques d'accouchement",
      description: "Explorez les transformations des méthodes d'accouchement, l'introduction de nouvelles techniques et l'évolution du rôle médical.",
      duration: "1h 45min",
      topics: [
        "Les positions d'accouchement traditionnelles",
        "L'introduction des instruments obstétricaux",
        "La formation des sages-femmes",
        "L'évolution vers la médicalisation"
      ],
      color: "blue",
      href: "/section-2"
    },
    {
      id: 3,
      title: "Les pratiques avec les nouveau-nés",
      description: "Analysez les soins apportés aux nouveau-nés, les croyances populaires et l'évolution des pratiques d'hygiène et d'alimentation.",
      duration: "1h 00min",
      topics: [
        "Les premiers soins au nouveau-né",
        "Les pratiques d'emmaillotage",
        "L'alimentation des nourrissons",
        "Les croyances et superstitions"
      ],
      color: "purple",
      href: "/section-3"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8 sm:mb-12">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
          Plan du cours
        </h2>
        <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Un parcours structuré pour comprendre l&apos;évolution des pratiques de naissance 
          et de soins aux nouveau-nés au XIXe siècle.
        </p>
      </div>

      <div className="grid gap-4 sm:gap-6 lg:gap-8">
        {sections.map((section, index) => (
          <SectionBlock 
            key={section.id} 
            section={section} 
            index={index}
          />
        ))}
      </div>

      <div className="mt-8 sm:mt-12 text-center">
        <div className="bg-gradient-to-r from-gray-50 to-blue-50 rounded-xl p-4 sm:p-6 lg:p-8">
          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
            🎯 Objectifs pédagogiques
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 text-sm sm:text-base text-gray-700">
            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
              <strong>Comprendre</strong> l&apos;évolution historique des pratiques
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
              <strong>Analyser</strong> les facteurs de changement social
            </div>
            <div className="bg-white p-3 sm:p-4 rounded-lg shadow-sm">
              <strong>Évaluer</strong> l&apos;impact sur la santé publique
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}