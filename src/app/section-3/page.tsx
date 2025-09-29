import BackToPlanButton from '@/components/content/BackToPlanButton';
import NavigationButtons from '@/components/navigation/NavigationButtons';

export default function Section3Page() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <BackToPlanButton />
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Section III - Des pratiques mal adaptées aux enfants
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <div className="bg-purple-50 border-l-4 border-purple-500 p-6 mb-8 rounded-r-lg">
              <h2 className="text-xl font-semibold text-purple-900 mb-3">
                ⚠️ Points clés de cette section
              </h2>
              <ul className="text-purple-800 space-y-2">
                <li>• Les croyances et superstitions autour du nouveau-né</li>
                <li>• L&apos;emmaillotement et ses conséquences</li>
                <li>• Les pratiques alimentaires inadaptées</li>
                <li>• L&apos;évolution vers des soins plus appropriés</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Les soins immédiats après la naissance
            </h2>
            
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">
                🧼 Premiers soins du nouveau-né
              </h3>
              <div className="text-blue-700 space-y-3">
                <p><strong>Procédure immédiate :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Nettoyage :</strong> essuyage pour enlever le sang sur la peau et les cheveux</li>
                  <li>• <strong>Habillage rapide :</strong> car il ne fait pas toujours chaud dans les maisons</li>
                  <li>• <strong>Emmitouflage :</strong> dans des langes et du linge de laine</li>
                  <li>• <strong>Immobilisation :</strong> blocage d&apos;une grande partie des mouvements</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              L&apos;emmaillotement : une pratique universelle
            </h2>
            
            <p className="text-gray-700 mb-6">
              L&apos;emmaillotement du nouveau-né est une pratique quasi universelle au XIXe siècle, 
              basée sur des croyances profondes mais souvent inadaptées aux besoins de l&apos;enfant.
            </p>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-red-800 mb-3">
                🎀 Technique d&apos;emmaillotement détaillée
              </h3>
              <div className="text-red-700 space-y-3">
                <p><strong>Méthode traditionnelle :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Durée :</strong> 6-8 mois en général, jusqu&apos;à 1 an en Bretagne</li>
                  <li>• <strong>Technique :</strong> longue bande d&apos;étoffe (le &quot;maillot&quot;)</li>
                  <li>• <strong>Position :</strong> bras le long du corps, jambes tendues dans le prolongement du tronc</li>
                  <li>• <strong>Immobilité totale :</strong> comme dans un cocon</li>
                  <li>• <strong>Objectif :</strong> protection du froid et surveillance facilitée</li>
                </ul>
                <p className="mt-3 font-semibold text-red-800">
                   Malgré les recommandations médicales depuis le XVIIIe siècle, les matrones persistent à remodeler le corps &quot;imparfait&quot; de l&apos;enfant
                 </p>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-orange-800 mb-3">
                🔧 Pratiques de &quot;remodelage&quot; corporel
              </h3>
              <div className="text-orange-700 space-y-3">
                <p><strong>Interventions sur le corps du nouveau-né :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Remodelage du crâne :</strong> tentatives de correction de la forme</li>
                  <li>• <strong>Remodelage du nez :</strong> pour &quot;améliorer&quot; l&apos;apparence</li>
                  <li>• <strong>Emprisonnement entre planches :</strong> maintien par une planche</li>
                  <li>• <strong>Croyance :</strong> corriger les &quot;imperfections&quot; naturelles</li>
                </ul>
              </div>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">
                👶 La layette traditionnelle
              </h3>
              <div className="text-purple-700 space-y-3">
                <p><strong>Composition complète :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Bonnets :</strong> 2 ou 3 superposés pour protéger la tête</li>
                  <li>• <strong>Chemise :</strong> première couche de vêtement</li>
                  <li>• <strong>Brassière :</strong> vêtement de dessus</li>
                  <li>• <strong>Couche :</strong> pour l&apos;hygiène</li>
                  <li>• <strong>Lange :</strong> enveloppement extérieur</li>
                  <li>• <strong>Étoffes d&apos;emmaillotement :</strong> maintien de l&apos;ensemble</li>
                  <li>• <strong>Amulettes :</strong> collier d&apos;ambre, coquillages, dents de loup</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Les pratiques d&apos;hygiène et de soins
            </h2>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">
                🛁 Hygiène corporelle défaillante
              </h3>
              <div className="text-yellow-700 space-y-3">
                <p><strong>Pratiques courantes :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Maillot peu changé :</strong> croyance que la crasse protège</li>
                  <li>• <strong>Croûtes de lait :</strong> ne doivent pas être touchées selon les croyances</li>
                  <li>• <strong>Enfants peu lavés :</strong> manque d&apos;eau courante et de sanitaires</li>
                  <li>• <strong>Préjugé :</strong> plus les enfants sont sales, mieux ils grandissent</li>
                  <li>• <strong>Inquiétude paradoxale :</strong> certains parents s&apos;inquiètent quand l&apos;enfant n&apos;a pas de poux !</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              L&apos;apprentissage de la marche et du mouvement
            </h2>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-green-800 mb-3">
                👣 Développement moteur entravé
              </h3>
              <div className="text-green-700 space-y-3">
                <p><strong>Contraintes imposées :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Apprentissage vers 1 an :</strong> après la sortie du berceau</li>
                  <li>• <strong>Vêtement unisexe :</strong> robe pour garçons et filles jusqu&apos;à la propreté</li>
                  <li>• <strong>Interdiction du quatre pattes :</strong> à cause du froid, de la saleté et de l&apos;encombrement</li>
                  <li>• <strong>Bonnet à bourrelets :</strong> protection contre les chutes (crâne considéré comme mou)</li>
                  <li>• <strong>Liberté de mouvement limitée :</strong> tradition s&apos;oppose à trop de liberté</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              L&apos;alimentation des nouveau-nés : pratiques dangereuses
            </h2>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-red-800 mb-3">
                🍼 Allaitement et sevrage précoce
              </h3>
              <div className="text-red-700 space-y-3">
                <p><strong>Pratiques alimentaires :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Allaitement :</strong> jusqu&apos;à environ 18 mois</li>
                  <li>• <strong>Introduction précoce :</strong> autres aliments dès 5-6 mois</li>
                  <li>• <strong>Bouillies épaisses :</strong> à base de choux, navets, pommes de terre</li>
                  <li>• <strong>Lait animal :</strong> vache ou chèvre (dans le meilleur des cas)</li>
                  <li>• <strong>Problème :</strong> aliments peu digestes et lait trop riche</li>
                </ul>
              </div>
            </div>

            <div className="bg-orange-50 border border-orange-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-orange-800 mb-3">
                🍷 Boissons alcoolisées données aux bébés
              </h3>
              <div className="text-orange-700 space-y-3">
                <p><strong>Pratiques régionales dangereuses :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Eau rougie :</strong> voire du vin pur donné aux bébés</li>
                  <li>• <strong>Objectif :</strong> mères désireuses d&apos;avoir la paix</li>
                  <li>• <strong>Sucette particulière :</strong> sucre dans mousseline trempé dans eau-de-vie</li>
                  <li>• <strong>Persistance :</strong> ces habitudes durent jusqu&apos;à la Seconde Guerre mondiale</li>
                  <li>• <strong>Plaintes médicales :</strong> contre l&apos;ingestion prématurée d&apos;alcool</li>
                </ul>
              </div>
            </div>

            <div className="bg-pink-50 border border-pink-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-pink-800 mb-3">
                ⚠️ Conséquences sanitaires
              </h3>
              <div className="text-pink-700 space-y-3">
                <p><strong>Effets des pratiques alimentaires inadaptées :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Vomissements :</strong> dus aux aliments inadaptés</li>
                  <li>• <strong>Coliques :</strong> problèmes digestifs fréquents</li>
                  <li>• <strong>Diarrhées :</strong> infections et troubles intestinaux</li>
                  <li>• <strong>Éruptions cutanées :</strong> réactions allergiques</li>
                  <li>• <strong>Risque de tuberculose :</strong> contamination par le bétail infecté</li>
                </ul>
                <p className="mt-3 font-semibold">
                  Décalage entre les livres d&apos;hygiène du XIXe siècle (qui déconseillent choux, lard, haricots) et la fierté des parents de voir leur enfant &quot;manger comme un grand&quot;
                </p>
              </div>
            </div>

            <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-indigo-800 mb-3">
                🔮 Croyances populaires
              </h3>
              <div className="text-indigo-700 space-y-3">
                <ul className="space-y-2">
                  <li><strong>Amulettes protectrices :</strong> sachets, médailles, herbes</li>
                  <li><strong>Rituels de protection :</strong> contre le mauvais œil</li>
                  <li><strong>Interdits alimentaires :</strong> selon les phases lunaires</li>
                  <li><strong>Positions de sommeil :</strong> croyances sur la croissance</li>
                  <li><strong>Remèdes populaires :</strong> souvent dangereux</li>
                </ul>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Vers une évolution des pratiques
            </h2>

            <div className="bg-teal-50 border border-teal-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-teal-800 mb-3">
                📈 Prémices du changement
              </h3>
              <div className="text-teal-700 space-y-3">
                <p><strong>Facteurs d&apos;évolution :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• Développement des connaissances médicales</li>
                  <li>• Influence des médecins et sages-femmes formées</li>
                  <li>• Observation des effets néfastes des pratiques</li>
                  <li>• Échanges avec d&apos;autres cultures</li>
                  <li>• Émergence de la pédiatrie comme spécialité</li>
                </ul>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                🏥 Résistances au changement
              </h3>
              <p className="text-gray-700">
                Malgré les premières remises en question, les pratiques traditionnelles 
                persistent longtemps, soutenues par la force de la tradition, la méfiance 
                envers les innovations médicales et l&apos;ancrage profond des croyances 
                populaires dans les communautés rurales.
              </p>
            </div>

            <div className="bg-purple-50 border border-purple-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-purple-800 mb-3">
                💡 Moyen mnémotechnique
              </h3>
              <p className="text-purple-700">
                <strong>INADAPTÉ</strong> - pour retenir les pratiques problématiques :
              </p>
              <ul className="text-purple-700 mt-2 space-y-1">
                <li><strong>I</strong>mmobilisation par emmaillotement</li>
                <li><strong>N</strong>ourriture inadéquate (alcool, légumes)</li>
                <li><strong>A</strong>bsence d&apos;hygiène appropriée</li>
                <li><strong>D</strong>angers des remèdes populaires</li>
                <li><strong>A</strong>mulettes et superstitions</li>
                <li><strong>P</strong>ratiques basées sur les croyances</li>
                <li><strong>T</strong>raditions non questionnées</li>
                <li><strong>É</strong>volution lente des mentalités</li>
              </ul>
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-4 mt-8">
              Références et ressources complémentaires
            </h2>

            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">
                📚 Sources historiques et bibliographiques
              </h3>
              <div className="text-gray-700 space-y-3">
                <p><strong>Ouvrages de référence :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Archives départementales :</strong> registres paroissiaux et état civil</li>
                  <li>• <strong>Manuels d&apos;obstétrique :</strong> XVIIIe-XIXe siècles</li>
                  <li>• <strong>Traités d&apos;hygiène infantile :</strong> évolution des recommandations</li>
                  <li>• <strong>Témoignages ethnographiques :</strong> pratiques régionales</li>
                  <li>• <strong>Correspondances médicales :</strong> plaintes contre les pratiques populaires</li>
                </ul>
                
                <p className="mt-4"><strong>Ressources complémentaires :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Musées d&apos;histoire de la médecine :</strong> instruments et objets d&apos;époque</li>
                  <li>• <strong>Collections ethnographiques :</strong> layettes et objets de puériculture</li>
                  <li>• <strong>Archives hospitalières :</strong> registres de maternités</li>
                  <li>• <strong>Iconographie médicale :</strong> planches anatomiques et illustrations</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-blue-800 mb-3">
                🔍 Pour approfondir vos connaissances
              </h3>
              <div className="text-blue-700 space-y-3">
                <p><strong>Thématiques d&apos;approfondissement :</strong></p>
                <ul className="ml-4 space-y-2">
                  <li>• <strong>Anthropologie historique :</strong> évolution des représentations du corps infantile</li>
                  <li>• <strong>Histoire sociale :</strong> différences de classes dans les pratiques de soin</li>
                  <li>• <strong>Ethnologie comparative :</strong> pratiques similaires dans d&apos;autres cultures</li>
                  <li>• <strong>Histoire de la médecine :</strong> émergence de la pédiatrie moderne</li>
                  <li>• <strong>Démographie historique :</strong> impact des pratiques sur la mortalité infantile</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <NavigationButtons 
          previousSection={{
            href: "/section-2",
            title: "L'évolution des pratiques d'accouchement"
          }}
          currentSection={3}
          totalSections={3}
        />
    </main>
  );
}