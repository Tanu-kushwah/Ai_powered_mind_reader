import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, RotateCcw, Send } from 'lucide-react';

interface MoodResult {
  mood: string;
  confidence: number;
  emoji: string;
  description: string;
  color: string;
  suggestions: string[];
}

const MoodReader: React.FC = () => {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<MoodResult | null>(null);

  const analyzeMood = async () => {
    if (!text.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simple mood analysis based on keywords and patterns
    const moodAnalysis = performMoodAnalysis(text);
    setResult(moodAnalysis);
    setIsAnalyzing(false);
  };

  const performMoodAnalysis = (inputText: string): MoodResult => {
    const text = inputText.toLowerCase();
    
    // Define mood patterns
    const moodPatterns = {
      happy: {
        keywords: ['happy', 'joy', 'excited', 'great', 'awesome', 'love', 'amazing', 'wonderful', 'fantastic', 'good', 'smile', 'laugh', 'fun', 'celebrate'],
        emoji: '😊',
        color: 'from-yellow-400 to-orange-500',
        description: 'You\'re radiating positive energy! Your words show happiness and contentment.',
        suggestions: ['Share your joy with others', 'Capture this moment', 'Spread positivity']
      },
      sad: {
        keywords: ['sad', 'depressed', 'down', 'upset', 'cry', 'hurt', 'pain', 'lonely', 'empty', 'lost', 'broken', 'disappointed'],
        emoji: '😢',
        color: 'from-blue-500 to-indigo-600',
        description: 'I sense some sadness in your words. It\'s okay to feel this way sometimes.',
        suggestions: ['Talk to someone you trust', 'Practice self-care', 'Remember this feeling will pass']
      },
      angry: {
        keywords: ['angry', 'mad', 'furious', 'hate', 'annoyed', 'frustrated', 'irritated', 'rage', 'pissed', 'stupid', 'damn'],
        emoji: '😠',
        color: 'from-red-500 to-red-600',
        description: 'Your words carry strong emotions and frustration. Take a deep breath.',
        suggestions: ['Take a break', 'Try deep breathing', 'Channel energy into exercise']
      },
      anxious: {
        keywords: ['worried', 'anxious', 'nervous', 'scared', 'afraid', 'stress', 'panic', 'overwhelmed', 'uncertain', 'doubt'],
        emoji: '😰',
        color: 'from-purple-500 to-purple-600',
        description: 'I detect anxiety and worry in your thoughts. You\'re not alone in feeling this way.',
        suggestions: ['Practice mindfulness', 'Break tasks into smaller steps', 'Seek support if needed']
      },
      excited: {
        keywords: ['excited', 'thrilled', 'pumped', 'energetic', 'motivated', 'ready', 'can\'t wait', 'amazing opportunity'],
        emoji: '🤩',
        color: 'from-pink-500 to-rose-500',
        description: 'Your excitement is contagious! You\'re full of energy and anticipation.',
        suggestions: ['Channel this energy productively', 'Share your excitement', 'Plan your next steps']
      },
      calm: {
        keywords: ['calm', 'peaceful', 'relaxed', 'serene', 'quiet', 'content', 'balanced', 'centered', 'tranquil'],
        emoji: '😌',
        color: 'from-green-400 to-teal-500',
        description: 'You seem to be in a peaceful, balanced state of mind. That\'s wonderful.',
        suggestions: ['Enjoy this moment of peace', 'Practice gratitude', 'Maintain this balance']
      }
    };

    // Calculate mood scores
    const scores: { [key: string]: number } = {};
    
    Object.entries(moodPatterns).forEach(([mood, pattern]) => {
      scores[mood] = pattern.keywords.reduce((score, keyword) => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        const matches = text.match(regex);
        return score + (matches ? matches.length : 0);
      }, 0);
    });

    // Add text analysis patterns
    const exclamationCount = (text.match(/!/g) || []).length;
    const questionCount = (text.match(/\?/g) || []).length;
    const capsCount = (text.match(/[A-Z]/g) || []).length;
    const textLength = text.length;

    // Adjust scores based on patterns
    if (exclamationCount > 2) scores.excited += 2;
    if (capsCount > textLength * 0.3) scores.angry += 1;
    if (questionCount > 2) scores.anxious += 1;

    // Find dominant mood
    const dominantMood = Object.entries(scores).reduce((a, b) => 
      scores[a[0]] > scores[b[0]] ? a : b
    )[0];

    // If no clear mood, default to neutral
    if (scores[dominantMood] === 0) {
      return {
        mood: 'Neutral',
        confidence: 75,
        emoji: '😐',
        description: 'Your text seems neutral and balanced. You\'re in a steady emotional state.',
        color: 'from-gray-400 to-gray-500',
        suggestions: ['Reflect on your current state', 'Consider what might bring you joy', 'Stay mindful of your emotions']
      };
    }

    const moodData = moodPatterns[dominantMood as keyof typeof moodPatterns];
    const confidence = Math.min(95, 60 + (scores[dominantMood] * 10));

    return {
      mood: dominantMood.charAt(0).toUpperCase() + dominantMood.slice(1),
      confidence,
      emoji: moodData.emoji,
      description: moodData.description,
      color: moodData.color,
      suggestions: moodData.suggestions
    };
  };

  const reset = () => {
    setText('');
    setResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Heart className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Mood Detector</h2>
        <p className="text-white/80">Write anything and I'll detect your current emotional state</p>
      </div>

      <AnimatePresence mode="wait">
        {!result && !isAnalyzing && (
          <motion.div
            key="input"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="mb-6">
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write about your day, feelings, thoughts, or anything on your mind..."
                className="w-full h-40 bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/50 resize-none focus:outline-none focus:border-pink-500/50 focus:ring-2 focus:ring-pink-500/20"
                maxLength={500}
              />
              <div className="text-right text-white/50 text-sm mt-2">
                {text.length}/500 characters
              </div>
            </div>

            <motion.button
              onClick={analyzeMood}
              disabled={!text.trim()}
              className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: text.trim() ? 1.02 : 1 }}
              whileTap={{ scale: text.trim() ? 0.98 : 1 }}
            >
              <Send className="w-5 h-5 mr-2" />
              Analyze My Mood
            </motion.button>
          </motion.div>
        )}

        {isAnalyzing && (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="text-center py-12"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-4">Reading Your Emotions...</h3>
            <div className="space-y-2 text-white/70">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Analyzing emotional patterns...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Processing sentiment indicators...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                Calculating mood confidence...
              </motion.p>
            </div>
          </motion.div>
        )}

        {result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
          >
            <div className={`bg-gradient-to-r ${result.color} bg-opacity-20 rounded-3xl p-8 mb-6 border border-white/20`}>
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">{result.emoji}</div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  Mood: {result.mood}
                </h3>
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white/20 rounded-full px-4 py-2">
                    <span className="text-white font-semibold">
                      {result.confidence}% Confidence
                    </span>
                  </div>
                </div>
                <p className="text-white/90 text-lg leading-relaxed">
                  {result.description}
                </p>
              </div>

              <div className="bg-white/10 rounded-2xl p-6">
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Suggestions for you:
                </h4>
                <ul className="space-y-2">
                  {result.suggestions.map((suggestion, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="text-white/80 flex items-center"
                    >
                      <span className="w-2 h-2 bg-white/50 rounded-full mr-3"></span>
                      {suggestion}
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <motion.button
              onClick={reset}
              className="w-full bg-white/10 border border-white/20 text-white py-4 rounded-2xl font-semibold flex items-center justify-center hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Analyze Another Text
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MoodReader;