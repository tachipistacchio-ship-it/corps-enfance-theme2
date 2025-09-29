'use client';

import { useState } from 'react';
import BackToPlanButton from '@/components/content/BackToPlanButton';
import NavigationButtons from '@/components/navigation/NavigationButtons';
import { CheckCircle, XCircle, RotateCcw, Trophy } from 'lucide-react';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "Quel était le taux de mortalité maternelle lors des accouchements au XIXe siècle ?",
    options: [
      "1 à 5%",
      "10 à 50%", 
      "60 à 80%",
      "Plus de 90%"
    ],
    correctAnswer: 1,
    explanation: "Le taux de mortalité maternelle était généralement de 10%, mais pouvait atteindre 50% dans certaines conditions."
  },
  {
    id: 2,
    question: "Comment appelait-on les femmes qui aidaient lors des accouchements ?",
    options: [
      "Doctoresses",
      "Matrones ou 'femmes qui aident'",
      "Infirmières",
      "Chirurgiennes"
    ],
    correctAnswer: 1,
    explanation: "Les matrones, aussi appelées 'femmes qui aident' ou 'bonnes mères', dirigeaient les accouchements dans les communautés."
  },
  {
    id: 3,
    question: "Quand a été publié le premier traité d'obstétrique ?",
    options: [
      "1456",
      "1513",
      "1598",
      "1623"
    ],
    correctAnswer: 1,
    explanation: "Le premier traité d'obstétrique a été publié en 1513, marquant le début de la formalisation des connaissances obstétricales."
  },
  {
    id: 4,
    question: "Quelle était la durée typique de l'emmaillotement des nouveau-nés ?",
    options: [
      "Quelques jours",
      "2-3 semaines",
      "Plusieurs mois, parfois jusqu'à 1 an",
      "Seulement la nuit"
    ],
    correctAnswer: 2,
    explanation: "L'emmaillotement durait plusieurs mois, parfois jusqu'à 1 an, entravant le développement moteur de l'enfant."
  },
  {
    id: 5,
    question: "Quelles boissons donnait-on couramment aux jeunes enfants au XIXe siècle ?",
    options: [
      "Uniquement de l'eau",
      "Du lait maternel exclusivement",
      "Du vin et de la bière",
      "Des tisanes uniquement"
    ],
    correctAnswer: 2,
    explanation: "On donnait couramment du vin et de la bière aux enfants, considérés comme fortifiants et protecteurs contre les maladies."
  },
  {
    id: 6,
    question: "Quelle position d'accouchement était la plus courante avant la médicalisation ?",
    options: [
      "Allongée sur le dos",
      "Assise ou accroupie",
      "Sur le côté",
      "Debout contre un mur"
    ],
    correctAnswer: 1,
    explanation: "Les femmes accouchaient traditionnellement assises ou accroupies, positions plus naturelles et facilitant l'expulsion."
  },
  {
    id: 7,
    question: "Qui étaient les premiers 'accoucheurs' masculins ?",
    options: [
      "Des médecins spécialisés",
      "Des chirurgiens-barbiers",
      "Des prêtres",
      "Des apothicaires"
    ],
    correctAnswer: 1,
    explanation: "Les chirurgiens-barbiers furent les premiers hommes à pratiquer l'obstétrique, avant la spécialisation médicale."
  },
  {
    id: 8,
    question: "À quel âge commençait-on généralement le sevrage au XIXe siècle ?",
    options: [
      "3-6 mois",
      "6-12 mois",
      "12-18 mois",
      "18-24 mois"
    ],
    correctAnswer: 2,
    explanation: "Le sevrage commençait généralement entre 12 et 18 mois, mais variait selon les classes sociales et les régions."
  },
  {
    id: 9,
    question: "Quel instrument obstétrical a révolutionné les accouchements difficiles ?",
    options: [
      "Le stéthoscope",
      "Les forceps",
      "Le spéculum",
      "La ventouse"
    ],
    correctAnswer: 1,
    explanation: "Les forceps, inventés au XVIIe siècle, ont permis d'extraire les enfants lors d'accouchements difficiles, sauvant de nombreuses vies."
  },
  {
    id: 10,
    question: "Quelle était la principale cause de mortalité infantile ?",
    options: [
      "Les malformations congénitales",
      "Les infections et maladies digestives",
      "Les accidents domestiques",
      "La malnutrition uniquement"
    ],
    correctAnswer: 1,
    explanation: "Les infections et maladies digestives étaient la principale cause de mortalité infantile, dues aux conditions d'hygiène précaires."
  },
  {
    id: 11,
    question: "Comment évoluait le rôle du père lors de l'accouchement ?",
    options: [
      "Il était toujours présent",
      "Il était systématiquement exclu",
      "Il attendait dans une pièce voisine",
      "Il participait activement aux soins"
    ],
    correctAnswer: 2,
    explanation: "Le père attendait généralement dans une pièce voisine, exclu de l'événement considéré comme exclusivement féminin."
  },
  {
    id: 12,
    question: "Quelle était la fonction principale de l'emmaillotement selon les croyances de l'époque ?",
    options: [
      "Tenir l'enfant au chaud",
      "Redresser et former le corps",
      "Faciliter le transport",
      "Éviter les blessures"
    ],
    correctAnswer: 1,
    explanation: "L'emmaillotement était censé 'redresser' et former le corps de l'enfant, selon les croyances sur le développement corporel."
  },
  {
    id: 13,
    question: "À partir de quand les sages-femmes ont-elles commencé à recevoir une formation officielle ?",
    options: [
      "XVIe siècle",
      "XVIIe siècle",
      "XVIIIe siècle",
      "XIXe siècle"
    ],
    correctAnswer: 2,
    explanation: "La formation officielle des sages-femmes s'est développée au XVIIIe siècle avec la création d'écoles spécialisées."
  },
  {
    id: 14,
    question: "Quelle différence majeure existait entre accouchements ruraux et urbains ?",
    options: [
      "Aucune différence notable",
      "Les urbains étaient plus médicalisés",
      "Les ruraux étaient plus sûrs",
      "Les urbains duraient plus longtemps"
    ],
    correctAnswer: 1,
    explanation: "Les accouchements urbains, surtout chez les bourgeois, étaient plus médicalisés avec l'intervention de médecins formés."
  },
  {
    id: 15,
    question: "Quel était le rôle de l'entourage féminin pendant l'accouchement ?",
    options: [
      "Simple observation",
      "Assistance technique et soutien moral",
      "Préparation des repas uniquement",
      "Garde des autres enfants"
    ],
    correctAnswer: 1,
    explanation: "L'entourage féminin fournissait une assistance technique (aide physique, préparation du matériel) et un soutien moral essentiel."
  }
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showResults, setShowResults] = useState(false);


  const handleAnswerSelect = (answerIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswers([]);
    setShowResults(false);
  };

  const calculateScore = () => {
    return selectedAnswers.reduce((score, answer, index) => {
      return score + (answer === questions[index].correctAnswer ? 1 : 0);
    }, 0);
  };

  const getScoreColor = (score: number) => {
    const percentage = (score / questions.length) * 100;
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  if (showResults) {
    const score = calculateScore();
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50">
        <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-4xl">
          <BackToPlanButton />
          
          <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8">
            <div className="text-center mb-6 sm:mb-8">
              <Trophy className="h-12 w-12 sm:h-16 sm:w-16 mx-auto mb-3 sm:mb-4 text-yellow-500" />
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
                Résultats du Quiz
              </h1>
              <div className={`text-4xl sm:text-5xl md:text-6xl font-bold mb-3 sm:mb-4 ${getScoreColor(score)}`}>
                {score}/{questions.length}
              </div>
              <div className={`text-lg sm:text-xl md:text-2xl font-semibold ${getScoreColor(score)}`}>
                {percentage}% de réussite
              </div>
            </div>

            <div className="space-y-4 sm:space-y-6 mb-6 sm:mb-8">
              {questions.map((question, index) => {
                const userAnswer = selectedAnswers[index];
                const isCorrect = userAnswer === question.correctAnswer;

                return (
                  <div key={question.id} className="border border-gray-200 rounded-lg p-3 sm:p-6">
                    <div className="flex items-start gap-2 sm:gap-3 mb-3 sm:mb-4">
                      {isCorrect ? (
                        <CheckCircle className="h-5 w-5 sm:h-6 sm:w-6 text-green-500 mt-1 flex-shrink-0" />
                      ) : (
                        <XCircle className="h-5 w-5 sm:h-6 sm:w-6 text-red-500 mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 mb-2 text-sm sm:text-base">
                          Question {index + 1}: {question.question}
                        </h3>
                        <div className="space-y-2">
                          <div className={`p-2 rounded text-xs sm:text-sm ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            <strong>Votre réponse :</strong> {question.options[userAnswer]}
                          </div>
                          {!isCorrect && (
                            <div className="p-2 rounded bg-green-100 text-green-800 text-xs sm:text-sm">
                              <strong>Bonne réponse :</strong> {question.options[question.correctAnswer]}
                            </div>
                          )}
                          <div className="p-2 rounded bg-blue-50 text-blue-800 text-xs sm:text-sm">
                            <strong>Explication :</strong> {question.explanation}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-center">
              <button
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base"
              >
                <RotateCcw className="h-4 w-4 sm:h-5 sm:w-5" />
                Recommencer le quiz
              </button>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <main className="min-h-screen bg-gradient-to-br from-yellow-50 via-white to-orange-50">
      <div className="container mx-auto px-3 sm:px-4 py-4 sm:py-8 max-w-4xl">
        <BackToPlanButton />
        
        <div className="bg-white rounded-xl sm:rounded-2xl shadow-lg p-4 sm:p-8">
          <div className="mb-6 sm:mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                Quiz - Naissance et Accouchement
              </h1>
              <div className="text-xs sm:text-sm text-gray-600">
                Question {currentQuestion + 1} sur {questions.length}
              </div>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          <div className="mb-6 sm:mb-8">
            <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4 sm:mb-6 leading-relaxed">
              {question.question}
            </h2>

            <div className="space-y-2 sm:space-y-3">
              {question.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  className={`w-full text-left p-3 sm:p-4 rounded-lg border-2 transition-all ${
                    selectedAnswers[currentQuestion] === index
                      ? 'border-blue-500 bg-blue-50 text-blue-900'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2 sm:gap-3">
                    <div className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      selectedAnswers[currentQuestion] === index
                        ? 'border-blue-500 bg-blue-500'
                        : 'border-gray-300'
                    }`}>
                      {selectedAnswers[currentQuestion] === index && (
                        <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white"></div>
                      )}
                    </div>
                    <span className="font-medium text-sm sm:text-base leading-relaxed">{option}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between gap-3 sm:gap-0">
            <button
              onClick={handlePrevious}
              disabled={currentQuestion === 0}
              className="px-4 sm:px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
            >
              Précédent
            </button>

            <button
              onClick={handleNext}
              disabled={selectedAnswers[currentQuestion] === undefined}
              className="px-4 sm:px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm sm:text-base"
            >
              {currentQuestion === questions.length - 1 ? 'Terminer' : 'Suivant'}
            </button>
          </div>
        </div>
      </div>

      <NavigationButtons 
          previousSection={{
            href: "/section-3",
            title: "Les pratiques avec les nouveau-nés"
          }}
          nextSection={{
            href: "/cas-pratiques",
            title: "Cas pratiques"
          }}
          currentSection={4}
          totalSections={5}
        />
    </main>
  );
}