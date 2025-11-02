import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Brain, Sparkles, RotateCcw } from 'lucide-react';

const NumberGuesser: React.FC = () => {
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'won' | 'lost'>('intro');
  const [currentGuess, setCurrentGuess] = useState<number>(50);
  const [min, setMin] = useState<number>(1);
  const [max, setMax] = useState<number>(100);
  const [attempts, setAttempts] = useState<number>(0);
  const [maxAttempts] = useState<number>(7);
  const [feedback, setFeedback] = useState<string>('');
  const [guessHistory, setGuessHistory] = useState<Array<{guess: number, feedback: string}>>([]);

  const startGame = () => {
    setGameState('playing');
    setCurrentGuess(50);
    setMin(1);
    setMax(100);
    setAttempts(0);
    setGuessHistory([]);
    setFeedback('');
  };

  const resetGame = () => {
    setGameState('intro');
    setCurrentGuess(50);
    setMin(1);
    setMax(100);
    setAttempts(0);
    setGuessHistory([]);
    setFeedback('');
  };

  const handleFeedback = (response: 'higher' | 'lower' | 'correct') => {
    const newHistory = [...guessHistory, { guess: currentGuess, feedback: response }];
    setGuessHistory(newHistory);
    
    if (response === 'correct') {
      setGameState('won');
      setFeedback(`🎉 I read your mind! Your number was ${currentGuess}!`);
      return;
    }

    const newAttempts = attempts + 1;
    setAttempts(newAttempts);

    if (newAttempts >= maxAttempts) {
      setGameState('lost');
      setFeedback("I couldn't read your mind this time! Want to try again?");
      return;
    }

    let newMin = min;
    let newMax = max;

    if (response === 'higher') {
      newMin = currentGuess + 1;
      setMin(newMin);
    } else {
      newMax = currentGuess - 1;
      setMax(newMax);
    }

    const nextGuess = Math.floor((newMin + newMax) / 2);
    setCurrentGuess(nextGuess);
    
    const encouragement = [
      "Let me focus my psychic energy...",
      "The numbers are speaking to me...",
      "I'm getting closer to your thoughts...",
      "My AI brain is calculating...",
      "The mind reading algorithms are working..."
    ];
    
    setFeedback(encouragement[Math.floor(Math.random() * encouragement.length)]);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Target className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Number Mind Reader</h2>
        <p className="text-white/80">Think of a number between 1-100, I'll read your mind!</p>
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
              <h3 className="text-xl font-semibold text-white mb-4">How it works:</h3>
              <div className="space-y-3 text-white/80">
                <p>1. Think of any number between 1 and 100</p>
                <p>2. Keep it in your mind - don't tell me!</p>
                <p>3. I'll guess your number in maximum 7 tries</p>
                <p>4. Just tell me if my guess is higher, lower, or correct</p>
              </div>
            </div>
            
            <motion.button
              onClick={startGame}
              className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Brain className="w-5 h-5 mr-2" />
              Start Mind Reading
            </motion.button>
          </motion.div>
        )}

        {gameState === 'playing' && (
          <motion.div
            key="playing"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="text-center"
          >
            <div className="mb-8">
              <div className="text-sm text-white/60 mb-2">
                Attempt {attempts + 1} of {maxAttempts} • Range: {min}-{max}
              </div>
              <div className="w-full bg-white/10 rounded-full h-2 mb-4">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${((attempts + 1) / maxAttempts) * 100}%` }}
                ></div>
              </div>
            </div>

            <motion.div
              key={currentGuess}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-3xl p-8 mb-8 border border-blue-500/30"
            >
              <div className="flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-blue-400 mr-2" />
                <span className="text-white/80">My psychic prediction is...</span>
              </div>
              <div className="text-6xl font-bold text-white mb-4">{currentGuess}</div>
              {feedback && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-blue-300 italic"
                >
                  {feedback}
                </motion.p>
              )}
            </motion.div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => handleFeedback('higher')}
                className="bg-red-500/20 border border-red-500/50 text-red-300 px-6 py-3 rounded-full font-semibold hover:bg-red-500/30 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                📈 Higher
              </motion.button>
              <motion.button
                onClick={() => handleFeedback('correct')}
                className="bg-green-500/20 border border-green-500/50 text-green-300 px-6 py-3 rounded-full font-semibold hover:bg-green-500/30 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                🎯 Correct!
              </motion.button>
              <motion.button
                onClick={() => handleFeedback('lower')}
                className="bg-blue-500/20 border border-blue-500/50 text-blue-300 px-6 py-3 rounded-full font-semibold hover:bg-blue-500/30 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                📉 Lower
              </motion.button>
            </div>

            {guessHistory.length > 0 && (
              <div className="mt-8 bg-white/5 rounded-2xl p-4">
                <h4 className="text-white font-semibold mb-3">My Previous Guesses:</h4>
                <div className="flex flex-wrap gap-2 justify-center">
                  {guessHistory.map((item, index) => (
                    <div key={index} className="bg-white/10 rounded-lg px-3 py-1 text-sm text-white/80">
                      {item.guess} ({item.feedback})
                    </div>
                  ))}
                </div>
              </div>
            )}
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
                : 'bg-gradient-to-r from-red-500 to-pink-500'
            }`}>
              <span className="text-3xl">{gameState === 'won' ? '🎉' : '😅'}</span>
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-4">
              {gameState === 'won' ? 'Mind Reading Successful!' : 'Almost Got It!'}
            </h3>
            
            <p className="text-white/80 mb-8 text-lg">{feedback}</p>
            
            {gameState === 'won' && (
              <div className="bg-green-500/20 border border-green-500/50 rounded-2xl p-4 mb-8">
                <p className="text-green-300">
                  I read your mind in {attempts + 1} attempt{attempts !== 0 ? 's' : ''}! 
                  My AI algorithms successfully predicted your number: <strong>{currentGuess}</strong>
                </p>
              </div>
            )}
            
            <motion.button
              onClick={resetGame}
              className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full text-lg font-semibold flex items-center mx-auto"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Try Again
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default NumberGuesser;