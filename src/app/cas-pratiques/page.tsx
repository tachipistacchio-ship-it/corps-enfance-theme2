'use client';

import { useState } from 'react';
import BackToPlanButton from '@/components/content/BackToPlanButton';
import NavigationButtons from '@/components/navigation/NavigationButtons';
import { FileText, CheckCircle, AlertCircle, Lightbulb } from 'lucide-react';

interface CasePractique {
  id: number;
  title: string;
  scenario: string;
  questions: string[];
  corrections: string[];
  tips: string[];
}

const casPratiques: CasePractique[] = [
  {
    id: 1,
    title: "Cas n°1 : Accouchement traditionnel en milieu rural (1850)",
    scenario: "Marie, 25 ans, épouse d'un fermier dans un village de Normandie, est sur le point d'accoucher de son troisième enfant. Sa belle-mère a fait appeler la matrone du village, Marguerite, âgée de 60 ans. L'accouchement a lieu dans la salle commune, près de la cheminée. Plusieurs femmes du village sont présentes pour aider.",
    questions: [
      "Identifiez les caractéristiques typiques de cet accouchement traditionnel",
      "Quels sont les risques potentiels dans cette situation ?",
      "Quel sera probablement le rôle de chaque personne présente ?",
      "Comment se déroulera la période post-accouchement ?"
    ],
    corrections: [
      "Caractéristiques : lieu familier (salle commune), présence féminine collective, matrone expérimentée, absence de médicalisation, utilisation de la chaleur du feu, événement communautaire.",
      "Risques : mortalité maternelle élevée (10-50%), infections, hémorragies, complications non gérées, absence d'instruments médicaux, hygiène précaire.",
      "Rôles : matrone (dirige l'accouchement), belle-mère (expérience familiale), femmes du village (assistance pratique), mari (éventuellement présent pour aider physiquement).",
      "Post-accouchement : présentation de l'enfant au père, emmaillotement par les femmes, soupe reconstituante, nettoyage collectif, aide aux tâches domestiques, solidarité féminine."
    ],
    tips: [
      "Retenez l'aspect collectif et féminin de l'accouchement traditionnel",
      "La matrone est la figure centrale, respectée pour son expérience",
      "L'entraide communautaire est essentielle dans ces sociétés rurales"
    ]
  },
  {
    id: 2,
    title: "Cas n°2 : Évolution des pratiques chez les bourgeois parisiens (1880)",
    scenario: "Madame Dubois, épouse d'un notaire parisien, attend son premier enfant. Son mari a fait appel au docteur Lemaire, un accoucheur réputé qui utilise les nouvelles techniques. L'accouchement aura lieu dans leur hôtel particulier, dans une chambre spécialement préparée. Une sage-femme diplômée assiste le médecin.",
    questions: [
      "En quoi cette situation diffère-t-elle de l'accouchement traditionnel ?",
      "Quelles innovations techniques peuvent être utilisées ?",
      "Quel est l'impact du statut social sur les pratiques d'accouchement ?",
      "Comment évolue le rôle des hommes dans l'obstétrique ?"
    ],
    corrections: [
      "Différences : médicalisation, présence masculine (médecin), lieu privé et préparé, formation professionnelle des intervenants, moyens financiers, individualisation de l'événement.",
      "Innovations : forceps, instruments chirurgicaux, connaissances anatomiques, techniques d'asepsie naissantes, position allongée, formation médicale théorique.",
      "Impact social : accès aux soins de qualité, innovations réservées aux classes aisées, reproduction des inégalités sociales, prestige du médecin accoucheur.",
      "Évolution masculine : émergence des accoucheurs (XVIe siècle), formation universitaire, développement de l'obstétrique comme spécialité médicale, concurrence avec les sages-femmes traditionnelles."
    ],
    tips: [
      "L'évolution des pratiques suit les clivages sociaux",
      "Les innovations médicales touchent d'abord les élites urbaines",
      "La médicalisation transforme l'accouchement en acte médical"
    ]
  },
  {
    id: 3,
    title: "Cas n°3 : Soins au nouveau-né dans une famille paysanne (1860)",
    scenario: "Le petit Pierre vient de naître dans une ferme du Périgord. Sa grand-mère maternelle prend en charge les premiers soins : elle l'emmaillote serré dans des bandelettes, lui donne quelques gouttes de vin 'pour le fortifier', et place des amulettes dans son berceau. L'enfant sera nourri au sein mais recevra aussi de la bouillie de légumes dès ses premiers mois.",
    questions: [
      "Analysez les pratiques de soins décrites dans ce cas",
      "Quelles sont les croyances qui sous-tendent ces pratiques ?",
      "Identifiez les risques pour la santé de l'enfant",
      "Comment ces pratiques évoluent-elles selon les régions ?"
    ],
    corrections: [
      "Pratiques : emmaillotement strict, alimentation alcoolisée précoce, protection magique (amulettes), diversification alimentaire très précoce, rôle central de la grand-mère.",
      "Croyances : emmaillotement pour 'redresser' le corps, alcool comme fortifiant, amulettes contre les mauvais esprits, légumes pour 'nourrir' rapidement, tradition ancestrale non questionnée.",
      "Risques : entrave au développement moteur, intoxication alcoolique, troubles digestifs, infections, retards de croissance, stress physique et psychologique.",
      "Variations régionales : positions d'accouchement différentes (assise, debout, agenouillée), durée d'emmaillotement variable, types d'amulettes selon les croyances locales, aliments de diversification selon les productions locales."
    ],
    tips: [
      "Les pratiques de soins reflètent les croyances populaires",
      "L'inadaptation aux besoins de l'enfant est généralisée",
      "Les traditions régionales créent une diversité de pratiques"
    ]
  },
  {
    id: 4,
    title: "Cas n°4 : Accouchement difficile et intervention chirurgicale (1890)",
    scenario: "Madame Rousseau, 30 ans, épouse d'un industriel lyonnais, connaît des complications lors de son accouchement. Après 18 heures de travail, le docteur Moreau décide d'utiliser les forceps. L'intervention se déroule dans une clinique privée nouvellement équipée. Une infirmière formée assiste le médecin, et des mesures d'hygiène strictes sont appliquées.",
    questions: [
      "Quelles sont les innovations médicales présentes dans ce cas ?",
      "Analysez l'évolution du lieu d'accouchement",
      "Quels sont les avantages et risques de l'utilisation des forceps ?",
      "Comment cette situation illustre-t-elle les inégalités sociales ?"
    ],
    corrections: [
      "Innovations : utilisation des forceps, clinique spécialisée, personnel médical formé, mesures d'hygiène, suivi médical prolongé, anesthésie possible (chloroforme).",
      "Évolution du lieu : passage du domicile à la clinique, environnement médicalisé, équipements spécialisés, isolement de la famille, professionnalisation de l'accouchement.",
      "Forceps - Avantages : extraction possible lors de complications, réduction de la mortalité maternelle et infantile, intervention rapide. Risques : traumatismes crâniens, lésions maternelles, infections, utilisation parfois prématurée.",
      "Inégalités sociales : accès aux innovations réservé aux classes aisées, coût élevé des soins privés, formation médicale inégalement répartie, reproduction des privilèges sociaux dans la santé."
    ],
    tips: [
      "Les forceps marquent une révolution dans l'obstétrique",
      "La médicalisation crée de nouveaux risques tout en réduisant d'autres",
      "L'accès aux soins modernes dépend fortement du statut social"
    ]
  },
  {
    id: 5,
    title: "Cas n°5 : Mortalité infantile dans un faubourg ouvrier (1870)",
    scenario: "Dans le faubourg Saint-Antoine à Paris, la famille Durand vit dans un logement insalubre. Leur nouveau-né, Paul, présente des signes de faiblesse dès la naissance. La mère, épuisée par le travail en usine, ne peut l'allaiter suffisamment. L'enfant reçoit du lait de vache non pasteurisé et de la bouillie préparée avec de l'eau douteuse. À 3 mois, il développe une diarrhée sévère.",
    questions: [
      "Identifiez les facteurs de risque présents dans cette situation",
      "Analysez l'impact des conditions socio-économiques sur la santé infantile",
      "Quelles sont les causes probables de la maladie de l'enfant ?",
      "Comment cette situation évolue-t-elle selon les classes sociales ?"
    ],
    corrections: [
      "Facteurs de risque : logement insalubre, malnutrition maternelle, travail maternel épuisant, alimentation artificielle non sécurisée, eau contaminée, absence de suivi médical, promiscuité.",
      "Impact socio-économique : pauvreté = malnutrition, conditions de vie précaires, absence d'accès aux soins, travail maternel obligatoire, ignorance des règles d'hygiène, mortalité infantile élevée (30-40% en milieu ouvrier).",
      "Causes probables : gastro-entérite infectieuse due au lait contaminé, déshydratation, malnutrition, infections opportunistes, absence de soins appropriés, évolution vers la mort probable.",
      "Variations sociales : bourgeoisie (nourrices sélectionnées, suivi médical, hygiène), classes moyennes (compromis entre tradition et modernité), ouvriers (survie difficile, mortalité élevée), paysans (traditions locales, entraide communautaire)."
    ],
    tips: [
      "La mortalité infantile est un révélateur des inégalités sociales",
      "L'alimentation artificielle est particulièrement dangereuse à cette époque",
      "Les conditions de vie déterminent largement les chances de survie"
    ]
  }
];

export default function CasPratiquesPage() {
  const [selectedCase, setSelectedCase] = useState<number | null>(null);
  const [showCorrections, setShowCorrections] = useState<boolean[]>([]);

  const handleCaseSelect = (caseId: number) => {
    setSelectedCase(caseId);
    setShowCorrections(new Array(casPratiques[caseId - 1].questions.length).fill(false));
  };

  const toggleCorrection = (questionIndex: number) => {
    const newShowCorrections = [...showCorrections];
    newShowCorrections[questionIndex] = !newShowCorrections[questionIndex];
    setShowCorrections(newShowCorrections);
  };

  if (selectedCase === null) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-4xl">
          <BackToPlanButton />
          
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
              Cas Pratiques - Naissance et Accouchement
            </h1>
            
            <div className="bg-violet-50 border-l-4 border-violet-500 p-4 sm:p-6 mb-6 sm:mb-8 rounded-r-lg">
              <h2 className="text-lg sm:text-xl font-semibold text-violet-900 mb-2 sm:mb-3">
                📚 Instructions
              </h2>
              <p className="text-violet-800 text-sm sm:text-base leading-relaxed">
                Choisissez un cas pratique ci-dessous pour analyser des situations concrètes 
                d&apos;accouchement et de soins aux nouveau-nés au XIXe siècle. Chaque cas vous 
                permettra d&apos;appliquer vos connaissances et de développer votre analyse critique.
              </p>
            </div>

            <div className="grid gap-4 sm:gap-6">
              {casPratiques.map((cas) => (
                <div
                  key={cas.id}
                  className="border border-gray-200 rounded-lg p-4 sm:p-6 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => handleCaseSelect(cas.id)}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4">
                    <div className="bg-violet-100 p-2 sm:p-3 rounded-lg self-start">
                      <FileText className="h-5 w-5 sm:h-6 sm:w-6 text-violet-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 leading-tight">
                        {cas.title}
                      </h3>
                      <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base leading-relaxed">
                        {cas.scenario.substring(0, 150)}...
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 text-xs sm:text-sm text-violet-600">
                        <span>{cas.questions.length} questions à analyser</span>
                        <span className="hidden sm:inline">•</span>
                        <span>Corrections détaillées incluses</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  const currentCase = casPratiques[selectedCase - 1];

  return (
    <main className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-4xl">
        <BackToPlanButton />
        
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8">
          <div className="mb-4 sm:mb-6">
            <button
              onClick={() => setSelectedCase(null)}
              className="text-violet-600 hover:text-violet-800 mb-3 sm:mb-4 transition-colors text-sm sm:text-base"
            >
              ← Retour à la liste des cas
            </button>
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 leading-tight">
              {currentCase.title}
            </h1>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl font-semibold text-blue-900 mb-2 sm:mb-3">
              📖 Scénario
            </h2>
            <p className="text-blue-800 leading-relaxed text-sm sm:text-base">
              {currentCase.scenario}
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {currentCase.questions.map((question, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 sm:p-6">
                <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <div className="bg-violet-100 p-2 rounded-full flex-shrink-0">
                    <span className="text-violet-600 font-semibold text-xs sm:text-sm">
                      {index + 1}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4 leading-relaxed">
                      {question}
                    </h3>
                    
                    <button
                      onClick={() => toggleCorrection(index)}
                      className={`inline-flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg transition-colors text-sm sm:text-base ${
                        showCorrections[index]
                          ? 'bg-green-100 text-green-700 hover:bg-green-200'
                          : 'bg-violet-100 text-violet-700 hover:bg-violet-200'
                      }`}
                    >
                      {showCorrections[index] ? (
                        <>
                          <CheckCircle className="h-4 w-4" />
                          Masquer la correction
                        </>
                      ) : (
                        <>
                          <AlertCircle className="h-4 w-4" />
                          Voir la correction
                        </>
                      )}
                    </button>

                    {showCorrections[index] && (
                      <div className="mt-3 sm:mt-4 p-3 sm:p-4 bg-green-50 border border-green-200 rounded-lg">
                        <h4 className="font-semibold text-green-900 mb-2 text-sm sm:text-base">
                          ✅ Correction détaillée
                        </h4>
                        <p className="text-green-800 leading-relaxed text-sm sm:text-base">
                          {currentCase.corrections[index]}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 sm:mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4 sm:p-6">
            <h3 className="text-base sm:text-lg font-semibold text-yellow-900 mb-2 sm:mb-3 flex items-center gap-2">
              <Lightbulb className="h-4 w-4 sm:h-5 sm:w-5" />
              Conseils méthodologiques
            </h3>
            <ul className="text-yellow-800 space-y-1 sm:space-y-2 text-sm sm:text-base">
              {currentCase.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-yellow-600 mt-1 flex-shrink-0">•</span>
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <NavigationButtons 
        previousSection={{
          href: "/quiz",
          title: "Quiz"
        }}
        currentSection={5}
        totalSections={5}
      />
    </main>
  );
}