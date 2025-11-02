import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Sparkles, RotateCcw, Send } from 'lucide-react';

interface PersonalityResult {
  type: string;
  description: string;
  traits: string[];
  strengths: string[];
  color: string;
  emoji: string;
  confidence: number;
}

const PersonalityReader: React.FC = () => {
  const [text, setText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<PersonalityResult | null>(null);

  const analyzePersonality = async () => {
    if (!text.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2500));
    
    const personalityAnalysis = performPersonalityAnalysis(text);
    setResult(personalityAnalysis);
    setIsAnalyzing(false);
  };

  const performPersonalityAnalysis = (inputText: string): PersonalityResult => {
    const text = inputText.toLowerCase();
    
    const personalityTypes = {
      creative: {
        keywords: ['create', 'art', 'design', 'imagine', 'idea', 'creative', 'music', 'write', 'paint', 'draw', 'innovative', 'original'],
        type: 'Creative Visionary',
        description: 'You have a vivid imagination and love to create. You see the world through an artistic lens and value originality.',
        traits: ['Imaginative', 'Original', 'Expressive', 'Intuitive'],
        strengths: ['Innovation', 'Problem-solving', 'Artistic expression', 'Thinking outside the box'],
        color: 'from-purple-500 to-pink-500',
        emoji: '🎨'
      },
      analytical: {
        keywords: ['analyze', 'data', 'logic', 'think', 'reason', 'solve', 'problem', 'research', 'study', 'understand', 'calculate', 'systematic'],
        type: 'Analytical Thinker',
        description: 'You approach life with logic and reason. You love solving problems and understanding how things work.',
        traits: ['Logical', 'Methodical', 'Detail-oriented', 'Rational'],
        strengths: ['Critical thinking', 'Problem analysis', 'Research skills', 'Decision making'],
        color: 'from-blue-500 to-cyan-500',
        emoji: '🧠'
      },
      social: {
        keywords: ['people', 'friends', 'team', 'help', 'together', 'community', 'social', 'talk', 'meet', 'share', 'connect', 'relationship'],
        type: 'Social Connector',
        description: 'You thrive in social situations and love connecting with people. Relationships are very important to you.',
        traits: ['Outgoing', 'Empathetic', 'Communicative', 'Collaborative'],
        strengths: ['Building relationships', 'Team leadership', 'Communication', 'Networking'],
        color: 'from-green-500 to-teal-500',
        emoji: '🤝'
      },
      adventurous: {
        keywords: ['adventure', 'travel', 'explore', 'new', 'experience', 'risk', 'challenge', 'exciting', 'discover', 'journey', 'bold', 'freedom'],
        type: 'Adventurous Explorer',
        description: 'You love new experiences and aren\'t afraid to take risks. Life is an adventure waiting to be explored.',
        traits: ['Bold', 'Spontaneous', 'Curious', 'Independent'],
        strengths: ['Adaptability', 'Risk-taking', 'Leadership', 'Innovation'],
        color: 'from-orange-500 to-red-500',
        emoji: '🌟'
      },
      practical: {
        keywords: ['practical', 'work', 'organize', 'plan', 'efficient', 'goal', 'achieve', 'focus', 'productive', 'structure', 'discipline', 'responsible'],
        type: 'Practical Achiever',
        description: 'You are goal-oriented and value efficiency. You like to have a plan and work systematically towards your objectives.',
        traits: ['Organized', 'Disciplined', 'Goal-oriented', 'Reliable'],
        strengths: ['Project management', 'Organization', 'Consistency', 'Achievement'],
        color: 'from-indigo-500 to-purple-500',
        emoji: '🎯'
      },
      caring: {
        keywords: ['care', 'help', 'support', 'kind', 'love', 'family', 'compassion', 'gentle', 'nurture', 'empathy', 'understand', 'listen'],
        type: 'Caring Nurturer',
        description: 'You have a big heart and naturally care for others. You find fulfillment in helping and supporting people.',
        traits: ['Compassionate', 'Supportive', 'Understanding', 'Patient'],
        strengths: ['Emotional intelligence', 'Counseling', 'Team support', 'Conflict resolution'],
        color: 'from-pink-500 to-rose-500',
        emoji: '💝'
      }
    };

    // Calculate scores for each personality type
    const scores: { [key: string]: number } = {};
    
    Object.entries(personalityTypes).forEach(([type, data]) => {
      scores[type] = data.keywords.reduce((score, keyword) => {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        const matches = text.match(regex);
        return score + (matches ? matches.length : 0);
      }, 0);
    });

    // Add writing style analysis
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const avgSentenceLength = text.length / sentences.length;
    const questionCount = (text.match(/\?/g) || []).length;
    const exclamationCount = (text.match(/!/g) || []).length;
    const firstPersonCount = (text.match(/\b(i|me|my|myself)\b/gi) || []).length;

    // Adjust scores based on writing patterns
    if (avgSentenceLength > 50) scores.analytical += 1;
    if (questionCount > 2) scores.social += 1;
    if (exclamationCount > 2) scores.adventurous += 1;
    if (firstPersonCount > 5) scores.creative += 1;

    // Find dominant personality type
    const dominantType = Object.entries(scores).reduce((a, b) => 
      scores[a[0]] > scores[b[0]] ? a : b
    )[0];

    // If no clear type, default to balanced
    if (scores[dominantType] === 0) {
      return {
        type: 'Balanced Individual',
        description: 'You have a well-rounded personality with traits from multiple types. You adapt well to different situations.',
        traits: ['Adaptable', 'Versatile', 'Balanced', 'Open-minded'],
        strengths: ['Flexibility', 'Multi-tasking', 'Diplomacy', 'Learning'],
        color: 'from-gray-400 to-gray-600',
        emoji: '⚖️',
        confidence: 75
      };
    }

    const personalityData = personalityTypes[dominantType as keyof typeof personalityTypes];
    const confidence = Math.min(95, 65 + (scores[dominantType] * 8));

    return {
      type: personalityData.type,
      description: personalityData.description,
      traits: personalityData.traits,
      strengths: personalityData.strengths,
      color: personalityData.color,
      emoji: personalityData.emoji,
      confidence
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
        <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <User className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Personality Reader</h2>
        <p className="text-white/80">Write about yourself and I'll analyze your personality type</p>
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
              <div className="mb-4">
                <h3 className="text-white font-semibold mb-2">Writing prompts (choose one or write freely):</h3>
                <div className="grid md:grid-cols-2 gap-2 text-sm text-white/70 mb-4">
                  <div>• Describe your ideal weekend</div>
                  <div>• What motivates you most?</div>
                  <div>• How do you handle challenges?</div>
                  <div>• What are your hobbies and interests?</div>
                </div>
              </div>
              
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write about your interests, goals, how you spend your time, what you enjoy, your work style, or anything that describes who you are..."
                className="w-full h-48 bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/50 resize-none focus:outline-none focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20"
                maxLength={800}
              />
              <div className="text-right text-white/50 text-sm mt-2">
                {text.length}/800 characters
              </div>
            </div>

            <motion.button
              onClick={analyzePersonality}
              disabled={!text.trim() || text.length < 50}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: text.trim() && text.length >= 50 ? 1.02 : 1 }}
              whileTap={{ scale: text.trim() && text.length >= 50 ? 0.98 : 1 }}
            >
              <Send className="w-5 h-5 mr-2" />
              Analyze My Personality
            </motion.button>
            {text.length > 0 && text.length < 50 && (
              <p className="text-white/60 text-sm mt-2 text-center">
                Please write at least 50 characters for accurate analysis
              </p>
            )}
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
              className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-4">Analyzing Your Personality...</h3>
            <div className="space-y-2 text-white/70">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Processing writing patterns...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Analyzing personality indicators...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                Identifying core traits...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
              >
                Generating personality profile...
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
              <div className="text-center mb-8">
                <div className="text-6xl mb-4">{result.emoji}</div>
                <h3 className="text-3xl font-bold text-white mb-2">
                  {result.type}
                </h3>
                <div className="flex items-center justify-center mb-4">
                  <div className="bg-white/20 rounded-full px-4 py-2">
                    <span className="text-white font-semibold">
                      {result.confidence}% Match
                    </span>
                  </div>
                </div>
                <p className="text-white/90 text-lg leading-relaxed">
                  {result.description}
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-white/10 rounded-2xl p-6">
                  <h4 className="text-white font-semibold mb-4 flex items-center">
                    <Sparkles className="w-5 h-5 mr-2" />
                    Core Traits:
                  </h4>
                  <ul className="space-y-2">
                    {result.traits.map((trait, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="text-white/80 flex items-center"
                      >
                        <span className="w-2 h-2 bg-white/50 rounded-full mr-3"></span>
                        {trait}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white/10 rounded-2xl p-6">
                  <h4 className="text-white font-semibold mb-4 flex items-center">
                    <User className="w-5 h-5 mr-2" />
                    Key Strengths:
                  </h4>
                  <ul className="space-y-2">
                    {result.strengths.map((strength, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + 0.4 }}
                        className="text-white/80 flex items-center"
                      >
                        <span className="w-2 h-2 bg-white/50 rounded-full mr-3"></span>
                        {strength}
                      </motion.li>
                    ))}
                  </ul>
                </div>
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

export default PersonalityReader;