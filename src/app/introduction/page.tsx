import BackToPlanButton from '@/components/content/BackToPlanButton';
import NavigationButtons from '@/components/navigation/NavigationButtons';

export default function IntroductionPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <BackToPlanButton />
        
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">
            Introduction : Contexte historique
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-8 rounded-r-lg">
              <h2 className="text-xl font-semibold text-blue-900 mb-3">
                🎯 Objectifs d&apos;apprentissage
              </h2>
              <ul className="text-blue-800 space-y-2">
                <li>• Comprendre le contexte social et médical du XIXe siècle</li>
                <li>• Identifier les facteurs de résistance au changement</li>
                <li>• Analyser les disparités entre milieux sociaux</li>
              </ul>
            </div>

            <blockquote className="border-l-4 border-gray-300 pl-6 italic text-gray-700 text-lg mb-8">
              La façon dont l&apos;on s&apos;occupe des nouveaux-nés et des enfants en très
              bas âge au XIXe siècle n&apos;est pas très différente à certains égards de
              celle pratiquée au XVIIIe siècle, voire avant. Cette lenteur au
              changement est liée à plusieurs facteurs : d&apos;une part, la lente
              évolution des mentalités et des sensibilités (la façon dont on conçoit
              la famille, l&apos;enfant, la naissance), d&apos;autre part, aux transformations
              de la médecine qui ne touchent pas toute la population en même temps,
              ni partout.
            </blockquote>

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-yellow-800 mb-3">
                🔍 Questions centrales du cours
              </h3>
              <ul className="text-yellow-700 space-y-3">
                <li><strong>Comment se passaient les naissances ?</strong></li>
                <li>
                  <strong>Comment s&apos;occupait-on des tout-petits jusqu&apos;aux années 1880 en France :</strong>
                  <ul className="ml-4 mt-2 space-y-1">
                    <li>- Comment traitait-on leur corps ?</li>
                    <li>- Comment les habillait-on ?</li>
                    <li>- Comment les nourrissait-on ?</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-8">
              <h3 className="text-lg font-semibold text-red-800 mb-3">
                ⚠️ Attention importante
              </h3>
              <p className="text-red-700">
                Les pratiques décrites concernent celles de la plus grande partie de la 
                population française alors essentiellement rurale qui ont cours pour 
                certaines jusque vers la Seconde Guerre mondiale. Nous allons voir que 
                les milieux privilégiés du XIXe siècle adoptent progressivement d&apos;autres 
                comportements.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-green-800 mb-3">
                💡 Moyen mnémotechnique
              </h3>
              <p className="text-green-700">
                <strong>LENT</strong> - pour retenir les facteurs de résistance au changement :
              </p>
              <ul className="text-green-700 mt-2 space-y-1">
                <li><strong>L</strong>ente évolution des mentalités</li>
                <li><strong>E</strong>volution inégale de la médecine</li>
                <li><strong>N</strong>iveau social déterminant</li>
                <li><strong>T</strong>raditions rurales persistantes</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <NavigationButtons 
        nextSection={{
          href: "/section-1",
          title: "La naissance à la maison"
        }}
        currentSection={0}
        totalSections={5}
      />
    </main>
  );
}