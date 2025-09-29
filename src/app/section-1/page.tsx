import BackToPlanButton from '@/components/content/BackToPlanButton';
import NavigationButtons from '@/components/navigation/NavigationButtons';

export default function Section1Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-4xl">
        <BackToPlanButton />
        
        <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-6 lg:p-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
            Section I - La naissance à la maison : une affaire de femmes
          </h1>
          
          <div className="prose prose-sm sm:prose-base lg:prose-lg max-w-none">
            <div className="bg-green-50 border-l-4 border-green-500 p-4 sm:p-6 mb-6 sm:mb-8 rounded-r-lg">
              <h2 className="text-lg sm:text-xl font-semibold text-green-900 mb-3">
                🏠 Points clés de cette section
              </h2>
              <ul className="text-green-800 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li>• L&apos;accouchement comme événement collectif et féminin</li>
                <li>• Le rôle central des matrones dans les communautés</li>
                <li>• L&apos;évolution vers les accoucheurs masculins</li>
                <li>• Les innovations techniques et leurs limites</li>
              </ul>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
              Une histoire immobile pendant des siècles
            </h2>
            
            <p className="text-gray-700 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
              L&apos;histoire de la naissance est pendant longtemps une histoire immobile. 
              Durant des siècles, les femmes accouchent dans un espace familier entourée 
              de compagnes plus ou moins expertes.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
              <h3 className="text-base sm:text-lg font-semibold text-blue-800 mb-3">
                🏡 Le lieu d&apos;accouchement
              </h3>
              <ul className="text-blue-700 space-y-1 sm:space-y-2 text-sm sm:text-base">
                <li><strong>Salle commune :</strong> seule pièce avec cheminée</li>
                <li><strong>Chaleur du feu :</strong> protection contre le froid</li>
                <li><strong>Pièce calfeutrée :</strong> contre les mauvais esprits</li>
                <li><strong>Chez les pauvres :</strong> étable (chaleur des bêtes, paille facile à nettoyer)</li>
              </ul>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
              L&apos;entourage féminin
            </h2>

            <div className="grid gap-4 sm:gap-6 lg:grid-cols-2 mb-6 sm:mb-8">
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-3">
                  👩‍⚕️ La matrone
                </h3>
                <ul className="text-purple-700 space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  <li>• Appelée aussi &quot;femme qui aide&quot; ou &quot;bonne mère&quot;</li>
                  <li>• Connue dans tout le village</li>
                  <li>• Apprentissage &quot;sur le tas&quot;</li>
                  <li>• Dirige l&apos;accouchement</li>
                  <li>• Surnoms : &quot;ventrières&quot;, &quot;sages-femmes&quot;</li>
                  <li>• Outils : ses cinq sens (surtout le toucher)</li>
                </ul>
              </div>

              <div className="bg-pink-50 border border-pink-200 rounded-lg p-4 sm:p-6">
                <h3 className="text-base sm:text-lg font-semibold text-pink-800 mb-3">
                  👥 L&apos;assistance
                </h3>
                <ul className="text-pink-700 space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  <li>• Parentes, amies et voisines</li>
                  <li>• Suivent les consignes de la matrone</li>
                  <li>• Jeunes filles écartées (protection)</li>
                  <li>• Affaire collective, non intime</li>
                  <li>• Femme toujours couverte de draps</li>
                </ul>
              </div>
            </div>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
              <h3 className="text-base sm:text-lg font-semibold text-yellow-800 mb-3">
                ⚡ Déroulement de l&apos;accouchement
              </h3>
              <div className="text-yellow-700 space-y-2 sm:space-y-3 text-sm sm:text-base">
                <p><strong>Pendant le travail :</strong></p>
                <ul className="ml-3 sm:ml-4 space-y-1 text-xs sm:text-sm">
                  <li>- Préparation du lit, des linges, du feu, de l&apos;eau chaude</li>
                  <li>- Disposition d&apos;amulettes (ceinture de la Vierge, sachet d&apos;accouchement)</li>
                  <li>- Réconfort et assistance à la parturiente</li>
                </ul>
                <p><strong>Rôle du père :</strong></p>
                <ul className="ml-3 sm:ml-4 space-y-1 text-xs sm:text-sm">
                  <li>- Parfois présent pour aider</li>
                  <li>- Retourne le fœtus si mauvaise présentation</li>
                  <li>- Tient sa femme lors de la délivrance</li>
                </ul>
              </div>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-red-800 mb-3">
                💀 Mortalité élevée
              </h3>
              <p className="text-red-700">
                Ces accouchements, majoritairement douloureux, sont souvent marqués par la mort : 
                <strong> en général, 10% des femmes meurent lors ou après l&apos;accouchement 
                mais ce chiffre peut atteindre 50% !</strong>
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Après la naissance
            </h2>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">
                🤱 Soins post-accouchement
              </h3>
              <ul className="text-indigo-700 space-y-2">
                <li>• Présentation de l&apos;enfant au père et à la famille</li>
                <li>• Emmaillotement du bébé par les femmes assistantes</li>
                <li>• Soupe reconstituante pour la mère</li>
                <li>• Nettoyage de la pièce</li>
                <li>• Aide aux travaux domestiques (solidarité féminine)</li>
              </ul>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                📊 Persistance des pratiques
              </h3>
              <p className="text-gray-700">
                Ce type d&apos;accouchement est majoritaire en France au XIXe siècle et les 
                sages-femmes feront accoucher la moitié des enfants à domicile jusque 
                dans les années 1950. Cependant, certaines pratiques ont évolué bien 
                avant mais elles ne concernent qu&apos;un petit nombre de femmes 
                (généralement celles des milieux très aisés).
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-800 mb-3">
                💡 Moyen mnémotechnique
              </h3>
              <p className="text-green-700">
                <strong>MATRONE</strong> - pour retenir les caractéristiques de l&apos;accouchement traditionnel :
              </p>
              <ul className="text-green-700 mt-2 space-y-1">
                <li><strong>M</strong>aison (lieu familier)</li>
                <li><strong>A</strong>ffaire collective</li>
                <li><strong>T</strong>radition féminine</li>
                <li><strong>R</strong>isques élevés</li>
                <li><strong>O</strong>utils rudimentaires</li>
                <li><strong>N</strong>aissance dans la salle commune</li>
                <li><strong>E</strong>ntraide communautaire</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <NavigationButtons 
        nextSection={{
          href: "/section-2",
          title: "L'évolution des pratiques d'accouchement"
        }}
        currentSection={1}
        totalSections={3}
      />
    </main>
  );
}