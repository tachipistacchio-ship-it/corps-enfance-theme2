import BackToPlanButton from '@/components/content/BackToPlanButton';
import NavigationButtons from '@/components/navigation/NavigationButtons';

export default function Section2Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-red-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <BackToPlanButton />
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Section II - L&apos;évolution des pratiques d&apos;accouchement
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <div className="bg-orange-50 border-l-4 border-orange-500 p-6 mb-8 rounded-r-lg">
              <h2 className="text-xl font-semibold text-orange-900 mb-3">
                🔄 Points clés de cette section
              </h2>
              <ul className="text-orange-800 space-y-2">
                <li>• L&apos;arrivée des accoucheurs masculins</li>
                <li>• Les innovations techniques et instruments</li>
                <li>• L&apos;évolution des positions d&apos;accouchement</li>
                <li>• La médicalisation progressive</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              L&apos;émergence des accoucheurs masculins
            </h2>
            
            <p className="text-gray-700 mb-6">
              À partir du XVIe siècle, une évolution majeure se dessine avec l&apos;apparition 
              des accoucheurs masculins, marquant le début de la médicalisation de la naissance.
            </p>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">
                👨‍⚕️ Les premiers accoucheurs
              </h3>
              <ul className="text-blue-700 space-y-2">
                <li><strong>Origine :</strong> chirurgiens qui investissent l&apos;obstétrique jusque-là exclusivement féminine</li>
                <li><strong>Rôle initial :</strong> aider à délivrer les femmes des fœtus morts depuis l&apos;Antiquité</li>
                <li><strong>Outils traditionnels :</strong> bistouri, crochets, pinces pour dépecer le fœtus mort</li>
                <li><strong>Évolution :</strong> dirigent progressivement les accouchements à la place des matrones</li>
              </ul>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-red-800 mb-3">
                ⚔️ Les césariennes : une pratique risquée
              </h3>
              <div className="text-red-700 space-y-3">
                <p><strong>Pratique médiévale :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• Pratiquée depuis le Moyen Âge avec l&apos;espoir que l&apos;enfant survive quelques heures à la mère décédée</li>
                  <li>• Objectif : baptiser l&apos;enfant avant sa mort</li>
                  <li>• À partir du XVIe siècle : tentatives sur femmes vivantes</li>
                  <li>• <strong>Résultats catastrophiques</strong> jusqu&apos;au XIXe siècle</li>
                </ul>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">
                🏛️ L&apos;adoption par les classes privilégiées
              </h3>
              <div className="text-purple-700 space-y-3">
                <p><strong>Diffusion sociale (XVIIe siècle) :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• Mode de l&apos;accoucheur dans la bourgeoisie et la noblesse</li>
                  <li>• <strong>Résistance des maris :</strong> peur que l&apos;accoucheur séduise la femme</li>
                  <li>• Paradoxe : l&apos;accoucheur ne doit pas regarder la femme qu&apos;il aide !</li>
                  <li>• Pratique avant tout urbaine aux XVIIIe et XIXe siècles</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Les innovations techniques
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-green-800 mb-3">
                  🔧 Évolution des instruments
                </h3>
                <ul className="text-green-700 space-y-2 text-sm">
                  <li>• <strong>Avant XVIIe-XVIIIe :</strong> outils de mort (crochets, bistouri)</li>
                  <li>• <strong>Instruments de cuisine :</strong> utilisés faute de mieux</li>
                  <li>• <strong>Forceps :</strong> mis au point en Angleterre et France</li>
                  <li>• <strong>Pinces obstétricales :</strong> permettent aux enfants bloqués de naître</li>
                  <li>• <strong>Résultat :</strong> survie de la mère ET de l&apos;enfant</li>
                </ul>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-yellow-800 mb-3">
                  📚 Développement théorique
                </h3>
                <ul className="text-yellow-700 space-y-2 text-sm">
                  <li>• <strong>1513 :</strong> Premier traité d&apos;obstétrique par le Dr Rösslin</li>
                  <li>• <strong>Chaise d&apos;accouchement :</strong> premier modèle diffusé</li>
                  <li>• Anatomie féminine mieux comprise</li>
                  <li>• Mécanismes de l&apos;accouchement étudiés</li>
                  <li>• Formation des praticiens</li>
                </ul>
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">
                🔄 Nouvelles méthodes d&apos;accouchement
              </h3>
              <div className="text-indigo-700 space-y-3">
                <p><strong>Changements imposés par l&apos;accoucheur :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Silence :</strong> pour entendre ses ordres</li>
                  <li>• <strong>Aération :</strong> de la pièce d&apos;accouchement</li>
                  <li>• <strong>Équipe réduite :</strong> seules les personnes nécessaires</li>
                  <li>• <strong>Exclusion des voisines :</strong> fin de l&apos;aspect collectif</li>
                  <li>• <strong>Position imposée :</strong> sur le dos (obstétrique savante XVIIIe)</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              La formation des sages-femmes
            </h2>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-teal-800 mb-3">
                🎓 Professionnalisation (1750-1800)
              </h3>
              <div className="text-teal-700 space-y-3">
                <p><strong>Initiative royale pour limiter les morts en couche :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>12 000 sages-femmes formées</strong> entre 1750 et 1800</li>
                  <li>• <strong>1 million de naissances annuelles</strong> à cette époque</li>
                  <li>• Formation assurée par une maîtresse sage-femme</li>
                  <li>• Apprentissage des instruments chirurgicaux (forceps, pinces)</li>
                  <li>• Pratiques identiques sur tout le territoire</li>
                  <li>• Formations plus longues au XIXe siècle</li>
                </ul>
                <p className="mt-3 font-semibold">
                  Ces femmes utilisent les forceps malgré l&apos;interdiction théorique
                </p>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              L&apos;évolution des positions d&apos;accouchement
            </h2>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-orange-800 mb-3">
                🪑 De la chaise au lit
              </h3>
              <div className="text-orange-700 space-y-3">
                <p><strong>Évolution technique :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• L&apos;accoucheur substitue le lit à la chaise d&apos;accouchement</li>
                  <li>• Encouragement de la position couchée</li>
                  <li>• Imposition de la position gynécologique</li>
                  <li>• Renforcé avec l&apos;accouchement à l&apos;hôpital (XXe siècle)</li>
                </ul>
              </div>
            </div>

            <div className="bg-pink-50 border border-pink-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-pink-800 mb-3">
                🗺️ Traditions régionales persistantes
              </h3>
              <div className="text-pink-700 space-y-3">
                <p><strong>Dans les campagnes, les traditions demeurent longtemps :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Alsace :</strong> assise avec un sac de son sous les fesses</li>
                  <li>• <strong>Bretagne :</strong> debout, jambes écartées, tronc fléchi, mains sur un rebord</li>
                  <li>• <strong>Midi :</strong> à genoux</li>
                  <li>• <strong>Morvan :</strong> accroupie entre 2 chaises</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                🏥 Médicalisation moderne
              </h3>
              <p className="text-gray-700">
                Après le baby-boom des années 1940-50, la médicalisation s&apos;accélère : 
                les femmes accouchent désormais immobiles, sur le dos sur une table haute, 
                les pieds dans des étriers, les jambes en l&apos;air et écartées pour 
                faciliter le travail du corps médical.
              </p>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Les soins post-nataux
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="bg-pink-50 border border-pink-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-pink-800 mb-3">
                  👶 Soins au nouveau-né
                </h3>
                <ul className="text-pink-700 space-y-2 text-sm">
                  <li>• <strong>Emmaillotement :</strong> pratique systématique</li>
                  <li>• <strong>Premier bain :</strong> souvent retardé</li>
                  <li>• <strong>Cordon ombilical :</strong> soins particuliers</li>
                  <li>• <strong>Allaitement :</strong> mise au sein immédiate</li>
                  <li>• <strong>Surveillance :</strong> des premiers jours critiques</li>
                </ul>
              </div>

              <div className="bg-teal-50 border border-teal-200 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-teal-800 mb-3">
                  🍼 Pratiques alimentaires
                </h3>
                <ul className="text-teal-700 space-y-2 text-sm">
                  <li>• Introduction précoce d&apos;aliments solides</li>
                  <li>• <strong>Légumes :</strong> choux, navets, pommes de terre</li>
                  <li>• <strong>Boissons :</strong> vin, bière (même aux enfants)</li>
                  <li>• Croyances sur la nutrition infantile</li>
                  <li>• Pratiques variant selon les régions</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                🔄 Transition progressive
              </h3>
              <p className="text-gray-700">
                Cette évolution des pratiques ne se fait pas uniformément. Les innovations 
                touchent d&apos;abord les milieux urbains et aisés, tandis que les campagnes 
                conservent longtemps les pratiques traditionnelles. La coexistence de 
                différentes approches caractérise cette période de transition.
              </p>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-orange-800 mb-3">
                💡 Moyen mnémotechnique
              </h3>
              <p className="text-orange-700">
                <strong>ÉVOLUTION</strong> - pour retenir les changements dans les pratiques :
              </p>
              <ul className="text-orange-700 mt-2 space-y-1">
                <li><strong>É</strong>mergence des accoucheurs masculins</li>
                <li><strong>V</strong>ariété des positions d&apos;accouchement</li>
                <li><strong>O</strong>utils et instruments nouveaux</li>
                <li><strong>L</strong>ieux de naissance qui évoluent</li>
                <li><strong>U</strong>niformisation progressive</li>
                <li><strong>T</strong>echniques médicales développées</li>
                <li><strong>I</strong>nnovations du XVIe siècle</li>
                <li><strong>O</strong>bstétrique comme discipline</li>
                <li><strong>N</strong>ouvelles formations médicales</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <NavigationButtons 
          previousSection={{
            href: "/section-1",
            title: "La naissance à la maison"
          }}
          nextSection={{
            href: "/section-3",
            title: "Les pratiques avec les nouveau-nés"
          }}
          currentSection={2}
          totalSections={3}
        />
    </main>
  );
}