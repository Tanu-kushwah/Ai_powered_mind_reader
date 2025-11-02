import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Brain, Sparkles, RotateCcw, CheckCircle, XCircle } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  asked: boolean;
}

const ObjectGuesser: React.FC = () => {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'guessing' | 'won' | 'lost'>('intro');
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [questionsAsked, setQuestionsAsked] = useState<Array<{question: string, answer: string}>>([]);
  const [possibleObjects, setPossibleObjects] = useState<string[]>([]);
  const [finalGuess, setFinalGuess] = useState<string>('');

  const allQuestions: Question[] = [
    { id: 1, text: "Is it a living thing?", asked: false },
    { id: 2, text: "Is it bigger than a car?", asked: false },
    { id: 3, text: "Can you hold it in your hand?", asked: false },
    { id: 4, text: "Is it found in nature?", asked: false },
    { id: 5, text: "Is it made by humans?", asked: false },
    { id: 6, text: "Do you use it daily?", asked: false },
    { id: 7, text: "Is it electronic?", asked: false },
    { id: 8, text: "Can it move by itself?", asked: false },
    { id: 9, text: "Is it edible?", asked: false },
    { id: 10, text: "Is it found indoors?", asked: false },
    { id: 11, text: "Is it colorful?", asked: false },
    { id: 12, text: "Does it make sound?", asked: false },
    { id: 13, text: "Is it soft to touch?", asked: false },
    { id: 14, text: "Is it used for entertainment?", asked: false },
    { id: 15, text: "Can it fly?", asked: false }
  ];

  const objectDatabase = {
    // Living things
    'dog': { living: true, size: 'medium', handheld: false, nature: true, manMade: false, daily: true, electronic: false, moves: true, edible: false, indoor: true, colorful: true, sound: true, soft: true, entertainment: true, flies: false },
    'cat': { living: true, size: 'small', handheld: false, nature: true, manMade: false, daily: true, electronic: false, moves: true, edible: false, indoor: true, colorful: true, sound: true, soft: true, entertainment: true, flies: false },
    'bird': { living: true, size: 'small', handheld: true, nature: true, manMade: false, daily: false, electronic: false, moves: true, edible: false, indoor: false, colorful: true, sound: true, soft: true, entertainment: false, flies: true },
    'tree': { living: true, size: 'large', handheld: false, nature: true, manMade: false, daily: false, electronic: false, moves: false, edible: false, indoor: false, colorful: true, sound: false, soft: false, entertainment: false, flies: false },
    
    // Electronics
    'smartphone': { living: false, size: 'small', handheld: true, nature: false, manMade: true, daily: true, electronic: true, moves: false, edible: false, indoor: true, colorful: true, sound: true, soft: false, entertainment: true, flies: false },
    'laptop': { living: false, size: 'medium', handheld: false, nature: false, manMade: true, daily: true, electronic: true, moves: false, edible: false, indoor: true, colorful: false, sound: true, soft: false, entertainment: true, flies: false },
    'television': { living: false, size: 'large', handheld: false, nature: false, manMade: true, daily: true, electronic: true, moves: false, edible: false, indoor: true, colorful: true, sound: true, soft: false, entertainment: true, flies: false },
    
    // Food
    'apple': { living: false, size: 'small', handheld: true, nature: true, manMade: false, daily: true, electronic: false, moves: false, edible: true, indoor: true, colorful: true, sound: false, soft: false, entertainment: false, flies: false },
    'pizza': { living: false, size: 'medium', handheld: false, nature: false, manMade: true, daily: false, electronic: false, moves: false, edible: true, indoor: true, colorful: true, sound: false, soft: true, entertainment: false, flies: false },
    
    // Objects
    'book': { living: false, size: 'small', handheld: true, nature: false, manMade: true, daily: true, electronic: false, moves: false, edible: false, indoor: true, colorful: true, sound: false, soft: true, entertainment: true, flies: false },
    'car': { living: false, size: 'large', handheld: false, nature: false, manMade: true, daily: true, electronic: true, moves: true, edible: false, indoor: false, colorful: true, sound: true, soft: false, entertainment: false, flies: false },
    'pillow': { living: false, size: 'medium', handheld: false, nature: false, manMade: true, daily: true, electronic: false, moves: false, edible: false, indoor: true, colorful: true, sound: false, soft: true, entertainment: false, flies: false },
    'guitar': { living: false, size: 'large', handheld: false, nature: false, manMade: true, daily: false, electronic: false, moves: false, edible: false, indoor: true, colorful: true, sound: true, soft: false, entertainment: true, flies: false }
  };

  const startGame = () => {
    setGameState('playing');
    setPossibleObjects(Object.keys(objectDatabase));
    askNextQuestion();
  };

  const askNextQuestion = () => {
    const availableQuestions = allQuestions.filter(q => !questionsAsked.some(qa => qa.question === q.text));
    if (availableQuestions.length === 0 || questionsAsked.length >= 8) {
      makeGuess();
      return;
    }

    // Smart question selection based on remaining objects
    const nextQuestion = availableQuestions[0]; // Simplified for demo
    setCurrentQuestion(nextQuestion);
  };

  const handleAnswer = (answer: 'yes' | 'no') => {
    if (!currentQuestion) return;

    const newQuestionsAsked = [...questionsAsked, { question: currentQuestion.text, answer }];
    setQuestionsAsked(newQuestionsAsked);

    // Filter objects based on answer
    const filtered = possibleObjects.filter(obj => {
      const objData = objectDatabase[obj as keyof typeof objectDatabase];
      return matchesAnswer(objData, currentQuestion.text, answer);
    });

    setPossibleObjects(filtered);

    if (filtered.length <= 3 || newQuestionsAsked.length >= 8) {
      makeGuess();
    } else {
      askNextQuestion();
    }
  };

  const matchesAnswer = (objData: any, question: string, answer: string): boolean => {
    const isYes = answer === 'yes';
    
    switch (question) {
      case "Is it a living thing?": return objData.living === isYes;
      case "Is it bigger than a car?": return (objData.size === 'large') === isYes;
      case "Can you hold it in your hand?": return objData.handheld === isYes;
      case "Is it found in nature?": return objData.nature === isYes;
      case "Is it made by humans?": return objData.manMade === isYes;
      case "Do you use it daily?": return objData.daily === isYes;
      case "Is it electronic?": return objData.electronic === isYes;
      case "Can it move by itself?": return objData.moves === isYes;
      case "Is it edible?": return objData.edible === isYes;
      case "Is it found indoors?": return objData.indoor === isYes;
      case "Is it colorful?": return objData.colorful === isYes;
      case "Does it make sound?": return objData.sound === isYes;
      case "Is it soft to touch?": return objData.soft === isYes;
      case "Is it used for entertainment?": return objData.entertainment === isYes;
      case "Can it fly?": return objData.flies === isYes;
      default: return true;
    }
  };

  const makeGuess = () => {
    setGameState('guessing');
    const guess = possibleObjects.length > 0 ? possibleObjects[0] : 'something mysterious';
    setFinalGuess(guess);
  };

  const handleFinalAnswer = (correct: boolean) => {
    setGameState(correct ? 'won' : 'lost');
  };

  const resetGame = () => {
    setGameState('intro');
    setCurrentQuestion(null);
    setQuestionsAsked([]);
    setPossibleObjects([]);
    setFinalGuess('');
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Eye className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Object Guesser</h2>
        <p className="text-white/80">Think of any object, I'll guess it by asking smart questions!</p>
      </div>

      <AnimatePresence mode="wait">
        {gameState === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <div className="bg-white/5 rounded-2xl p-6 mb-8">
              <h3 className="text-xl font-semibold text-white mb-4">How to play:</h3>
              <div className="space-y-3 text-white/80">
                <p>1. Think of any object (animal, food, device, etc.)</p>
                <p>2. Keep it secret - don't tell me!</p>
                <p>3. Answer my questions with Yes or No</p>
                <p>4. I'll try to guess your object in 8 questions or less</p>
              </div>
            </div>
            
            <motion.button
              onClick={startGame}
              className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Brain className="w-5 h-5 mr-2" />
              Start Guessing Game
            </motion.button>
          </motion.div>
        )}

        {gameState === 'playing' && currentQuestion && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <div className="mb-8">
              <div className="text-sm text-white/60 mb-2">
                Question {questionsAsked.length + 1} of 8 • {possibleObjects.length} possibilities remaining
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 mb-4">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((questionsAsked.length + 1) / 8) * 100}%` }}
                ></div>
              </div>
            </div>

            <motion.div
              key={currentQuestion.id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 rounded-3xl p-8 mb-8 border border-purple-500/30"
            >
              <div className="flex items-center justify-center mb-6">
                <Sparkles className="w-6 h-6 text-purple-400 mr-2" />
                <span className="text-white/80">My question is...</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-6">{currentQuestion.text}</h3>
            </motion.div>

            <div className="flex gap-6 justify-center">
              <motion.button
                onClick={() => handleAnswer('yes')}
                className="bg-green-500/20 border border-green-500/50 text-green-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-500/30 transition-colors flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <CheckCircle className="w-5 h-5 mr-2" />
                Yes
              </motion.button>
              <motion.button
                onClick={() => handleAnswer('no')}
                className="bg-red-500/20 border border-red-500/50 text-red-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-500/30 transition-colors flex items-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <XCircle className="w-5 h-5 mr-2" />
                No
              </motion.button>
            </div>

            {questionsAsked.length > 0 && (
              <div className="mt-8 bg-white/5 rounded-2xl p-4">
                <h4 className="text-white font-semibold mb-3">Previous Questions:</h4>
                <div className="space-y-2">
                  {questionsAsked.map((qa, index) => (
                    <div key={index} className="text-sm text-white/70 flex justify-between">
                      <span>{qa.question}</span>
                      <span className={qa.answer === 'yes' ? 'text-green-400' : 'text-red-400'}>
                        {qa.answer.toUpperCase()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}

        {gameState === 'guessing' && (
          <motion.div
            key="guessing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-3xl p-8 mb-8 border border-yellow-500/30"
            >
              <div className="text-6xl mb-4">🔮</div>
              <h3 className="text-2xl font-bold text-white mb-4">My Final Guess!</h3>
              <p className="text-white/80 mb-6">Based on your answers, I believe you're thinking of...</p>
              <div className="text-4xl font-bold text-yellow-400 mb-6 capitalize">
                {finalGuess}
              </div>
              <p className="text-white/70">Am I correct?</p>
            </motion.div>

            <div className="flex gap-6 justify-center">
              <motion.button
                onClick={() => handleFinalAnswer(true)}
                className="bg-green-500/20 border border-green-500/50 text-green-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-green-500/30 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🎉 Yes, Correct!
              </motion.button>
              <motion.button
                onClick={() => handleFinalAnswer(false)}
                className="bg-red-500/20 border border-red-500/50 text-red-300 px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-500/30 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                ❌ No, Wrong
              </motion.button>
            </div>
          </motion.div>
        )}

        {(gameState === 'won' || gameState === 'lost') && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="text-center"
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${
              gameState === 'won' 
                ? 'bg-gradient-to-r from-green-500 to-emerald-500' 
                : 'bg-gradient-to-r from-orange-500 to-red-500'
            }`}>
              <span className="text-3xl">{gameState === 'won' ? '🎉' : '🤔'}</span>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4">
              {gameState === 'won' ? 'Mind Reading Success!' : 'You Stumped Me!'}
            </h3>
            
            <p className="text-white/80 mb-8 text-lg">
              {gameState === 'won' 
                ? `I successfully read your mind and guessed "${finalGuess}" correctly! My AI algorithms analyzed your responses perfectly.`
                : `You thought of something I couldn't guess! My AI needs more training. What were you thinking of?`
              }
            </p>
            
            <motion.button
              onClick={resetGame}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Play Again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ObjectGuesser;