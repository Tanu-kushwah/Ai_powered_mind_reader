import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Music, Sparkles, RotateCcw, Send } from 'lucide-react';

interface MoodMatch {
  mood: string;
  colors: Array<{
    name: string;
    hex: string;
    description: string;
  }>;
  songs: Array<{
    title: string;
    artist: string;
    genre: string;
  }>;
  activities: string[];
  emoji: string;
}

const ColorMoodMatcher: React.FC = () => {
  const [input, setInput] = useState('');
  const [inputType, setInputType] = useState<'text' | 'emoji'>('text');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<MoodMatch | null>(null);

  const emojiMoods = [
    { emoji: '😊', mood: 'happy' },
    { emoji: '😢', mood: 'sad' },
    { emoji: '😠', mood: 'angry' },
    { emoji: '😰', mood: 'anxious' },
    { emoji: '😴', mood: 'calm' },
    { emoji: '🤩', mood: 'excited' },
    { emoji: '💝', mood: 'romantic' },
    { emoji: '🤔', mood: 'thoughtful' },
    { emoji: '😎', mood: 'confident' },
    { emoji: '🥳', mood: 'celebratory' }
  ];

  const analyzeMood = async () => {
    if (!input.trim()) return;
    
    setIsAnalyzing(true);
    
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const moodMatch = performMoodMatching(input, inputType);
    setResult(moodMatch);
    setIsAnalyzing(false);
  };

  const performMoodMatching = (inputText: string, type: 'text' | 'emoji'): MoodMatch => {
    let detectedMood = 'neutral';
    
    if (type === 'emoji') {
      const emojiMatch = emojiMoods.find(em => inputText.includes(em.emoji));
      if (emojiMatch) {
        detectedMood = emojiMatch.mood;
      }
    } else {
      // Text analysis for mood detection
      const text = inputText.toLowerCase();
      const moodKeywords = {
        happy: ['happy', 'joy', 'excited', 'great', 'awesome', 'love', 'amazing', 'wonderful', 'fantastic', 'good', 'smile', 'laugh', 'fun'],
        sad: ['sad', 'depressed', 'down', 'upset', 'cry', 'hurt', 'pain', 'lonely', 'empty', 'lost', 'broken'],
        angry: ['angry', 'mad', 'furious', 'hate', 'annoyed', 'frustrated', 'irritated', 'rage'],
        anxious: ['worried', 'anxious', 'nervous', 'scared', 'afraid', 'stress', 'panic', 'overwhelmed'],
        calm: ['calm', 'peaceful', 'relaxed', 'serene', 'quiet', 'content', 'balanced', 'centered'],
        excited: ['excited', 'thrilled', 'pumped', 'energetic', 'motivated', 'ready'],
        romantic: ['love', 'romantic', 'heart', 'valentine', 'date', 'kiss', 'romance'],
        thoughtful: ['think', 'reflect', 'ponder', 'consider', 'contemplate', 'meditate'],
        confident: ['confident', 'strong', 'powerful', 'bold', 'brave', 'fearless'],
        celebratory: ['celebrate', 'party', 'achievement', 'success', 'victory', 'win']
      };

      let maxScore = 0;
      Object.entries(moodKeywords).forEach(([mood, keywords]) => {
        const score = keywords.reduce((acc, keyword) => {
          return acc + (text.includes(keyword) ? 1 : 0);
        }, 0);
        if (score > maxScore) {
          maxScore = score;
          detectedMood = mood;
        }
      });
    }

    const moodData = {
      happy: {
        colors: [
          { name: 'Sunshine Yellow', hex: '#FFD700', description: 'Bright and cheerful, radiating warmth and positivity' },
          { name: 'Coral Pink', hex: '#FF7F7F', description: 'Soft and uplifting, perfect for joyful moments' },
          { name: 'Sky Blue', hex: '#87CEEB', description: 'Light and airy, bringing peace and happiness' }
        ],
        songs: [
          { title: 'Happy', artist: 'Pharrell Williams', genre: 'Pop' },
          { title: 'Good Vibes', artist: 'Chris Janson', genre: 'Country' },
          { title: 'Walking on Sunshine', artist: 'Katrina and the Waves', genre: 'Pop Rock' }
        ],
        activities: ['Dance to upbeat music', 'Call a friend', 'Go for a sunny walk', 'Create something colorful'],
        emoji: '😊'
      },
      sad: {
        colors: [
          { name: 'Ocean Blue', hex: '#4682B4', description: 'Deep and contemplative, like calm waters' },
          { name: 'Lavender Gray', hex: '#C4C3D0', description: 'Soothing and gentle, offering comfort' },
          { name: 'Soft Teal', hex: '#5F9EA0', description: 'Peaceful and healing, like a gentle embrace' }
        ],
        songs: [
          { title: 'Mad World', artist: 'Gary Jules', genre: 'Alternative' },
          { title: 'Hurt', artist: 'Johnny Cash', genre: 'Country' },
          { title: 'Black', artist: 'Pearl Jam', genre: 'Grunge' }
        ],
        activities: ['Journal your feelings', 'Listen to calming music', 'Take a warm bath', 'Practice self-care'],
        emoji: '😢'
      },
      angry: {
        colors: [
          { name: 'Fiery Red', hex: '#DC143C', description: 'Bold and intense, channeling powerful energy' },
          { name: 'Burnt Orange', hex: '#CC5500', description: 'Strong and determined, like a blazing sunset' },
          { name: 'Deep Maroon', hex: '#800000', description: 'Rich and grounding, helping to center emotions' }
        ],
        songs: [
          { title: 'Break Stuff', artist: 'Limp Bizkit', genre: 'Nu Metal' },
          { title: 'Killing in the Name', artist: 'Rage Against the Machine', genre: 'Alternative Metal' },
          { title: 'Bodies', artist: 'Drowning Pool', genre: 'Nu Metal' }
        ],
        activities: ['Go for a run', 'Hit a punching bag', 'Scream into a pillow', 'Do intense exercise'],
        emoji: '😠'
      },
      anxious: {
        colors: [
          { name: 'Sage Green', hex: '#9CAF88', description: 'Calming and natural, bringing peace to worried minds' },
          { name: 'Soft Beige', hex: '#F5F5DC', description: 'Neutral and grounding, reducing overwhelming feelings' },
          { name: 'Dusty Rose', hex: '#DCAE96', description: 'Gentle and nurturing, offering emotional support' }
        ],
        songs: [
          { title: 'Weightless', artist: 'Marconi Union', genre: 'Ambient' },
          { title: 'Clair de Lune', artist: 'Claude Debussy', genre: 'Classical' },
          { title: 'Mad World', artist: 'Gary Jules', genre: 'Alternative' }
        ],
        activities: ['Practice deep breathing', 'Try meditation', 'Go for a nature walk', 'Do gentle yoga'],
        emoji: '😰'
      },
      calm: {
        colors: [
          { name: 'Mint Green', hex: '#98FB98', description: 'Fresh and serene, like a peaceful garden' },
          { name: 'Powder Blue', hex: '#B0E0E6', description: 'Tranquil and soothing, like a clear sky' },
          { name: 'Cream White', hex: '#FFFDD0', description: 'Pure and peaceful, bringing inner harmony' }
        ],
        songs: [
          { title: 'River', artist: 'Leon Bridges', genre: 'Soul' },
          { title: 'Holocene', artist: 'Bon Iver', genre: 'Indie Folk' },
          { title: 'Mad About You', artist: 'Sting', genre: 'Pop' }
        ],
        activities: ['Read a good book', 'Practice mindfulness', 'Enjoy herbal tea', 'Watch the sunset'],
        emoji: '😌'
      },
      excited: {
        colors: [
          { name: 'Electric Purple', hex: '#BF00FF', description: 'Vibrant and energetic, full of possibilities' },
          { name: 'Neon Green', hex: '#39FF14', description: 'Bold and dynamic, radiating excitement' },
          { name: 'Hot Pink', hex: '#FF1493', description: 'Passionate and lively, impossible to ignore' }
        ],
        songs: [
          { title: 'Uptown Funk', artist: 'Mark Ronson ft. Bruno Mars', genre: 'Funk Pop' },
          { title: 'Can\'t Stop the Feeling', artist: 'Justin Timberlake', genre: 'Pop' },
          { title: 'Good as Hell', artist: 'Lizzo', genre: 'Pop' }
        ],
        activities: ['Plan something fun', 'Share your excitement', 'Dance freely', 'Start a new project'],
        emoji: '🤩'
      },
      romantic: {
        colors: [
          { name: 'Rose Gold', hex: '#E8B4B8', description: 'Elegant and warm, perfect for intimate moments' },
          { name: 'Deep Red', hex: '#8B0000', description: 'Passionate and intense, like true love' },
          { name: 'Blush Pink', hex: '#FFC0CB', description: 'Soft and tender, full of affection' }
        ],
        songs: [
          { title: 'All of Me', artist: 'John Legend', genre: 'R&B' },
          { title: 'Perfect', artist: 'Ed Sheeran', genre: 'Pop' },
          { title: 'At Last', artist: 'Etta James', genre: 'Blues' }
        ],
        activities: ['Write a love letter', 'Plan a romantic dinner', 'Watch the stars', 'Give someone a hug'],
        emoji: '💝'
      },
      thoughtful: {
        colors: [
          { name: 'Deep Purple', hex: '#483D8B', description: 'Mysterious and contemplative, inspiring deep thoughts' },
          { name: 'Charcoal Gray', hex: '#36454F', description: 'Sophisticated and introspective' },
          { name: 'Forest Green', hex: '#228B22', description: 'Grounding and wise, like ancient trees' }
        ],
        songs: [
          { title: 'The Sound of Silence', artist: 'Simon & Garfunkel', genre: 'Folk Rock' },
          { title: 'Mad World', artist: 'Tears for Fears', genre: 'New Wave' },
          { title: 'Hurt', artist: 'Nine Inch Nails', genre: 'Industrial' }
        ],
        activities: ['Write in a journal', 'Take a contemplative walk', 'Read philosophy', 'Meditate quietly'],
        emoji: '🤔'
      },
      confident: {
        colors: [
          { name: 'Royal Blue', hex: '#4169E1', description: 'Strong and authoritative, commanding respect' },
          { name: 'Gold', hex: '#FFD700', description: 'Luxurious and powerful, radiating success' },
          { name: 'Emerald Green', hex: '#50C878', description: 'Bold and prosperous, full of potential' }
        ],
        songs: [
          { title: 'Stronger', artist: 'Kelly Clarkson', genre: 'Pop' },
          { title: 'Confident', artist: 'Demi Lovato', genre: 'Pop' },
          { title: 'Roar', artist: 'Katy Perry', genre: 'Pop' }
        ],
        activities: ['Set ambitious goals', 'Practice power poses', 'Dress your best', 'Take on challenges'],
        emoji: '😎'
      },
      celebratory: {
        colors: [
          { name: 'Champagne Gold', hex: '#F7E7CE', description: 'Festive and luxurious, perfect for celebrations' },
          { name: 'Party Purple', hex: '#9370DB', description: 'Fun and vibrant, full of joy' },
          { name: 'Confetti Pink', hex: '#FF69B4', description: 'Playful and exciting, like a party' }
        ],
        songs: [
          { title: 'Celebration', artist: 'Kool & The Gang', genre: 'Funk' },
          { title: 'Good Times', artist: 'Chic', genre: 'Disco' },
          { title: 'Party Rock Anthem', artist: 'LMFAO', genre: 'Electronic' }
        ],
        activities: ['Throw a party', 'Share your success', 'Dance with friends', 'Pop some champagne'],
        emoji: '🥳'
      }
    };

    const mood = moodData[detectedMood as keyof typeof moodData] || moodData.happy;
    
    return {
      mood: detectedMood.charAt(0).toUpperCase() + detectedMood.slice(1),
      colors: mood.colors,
      songs: mood.songs,
      activities: mood.activities,
      emoji: mood.emoji
    };
  };

  const reset = () => {
    setInput('');
    setResult(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Palette className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Color & Music Matcher</h2>
        <p className="text-white/80">Tell me your mood and I'll suggest perfect colors and music</p>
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
              <div className="flex gap-4 mb-4">
                <button
                  onClick={() => setInputType('text')}
                  className={`px-4 py-2 rounded-full transition-colors ${
                    inputType === 'text' 
                      ? 'bg-orange-500/30 text-orange-300 border border-orange-500/50' 
                      : 'bg-white/10 text-white/70 border border-white/20'
                  }`}
                >
                  Describe Mood
                </button>
                <button
                  onClick={() => setInputType('emoji')}
                  className={`px-4 py-2 rounded-full transition-colors ${
                    inputType === 'emoji' 
                      ? 'bg-orange-500/30 text-orange-300 border border-orange-500/50' 
                      : 'bg-white/10 text-white/70 border border-white/20'
                  }`}
                >
                  Pick Emoji
                </button>
              </div>

              {inputType === 'text' ? (
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Describe how you're feeling right now... (e.g., 'I'm feeling excited about my new project' or 'I need something calming after a stressful day')"
                  className="w-full h-32 bg-white/10 border border-white/20 rounded-2xl p-4 text-white placeholder-white/50 resize-none focus:outline-none focus:border-orange-500/50 focus:ring-2 focus:ring-orange-500/20"
                  maxLength={300}
                />
              ) : (
                <div>
                  <p className="text-white/80 mb-4">Click an emoji that matches your mood:</p>
                  <div className="grid grid-cols-5 gap-4 mb-4">
                    {emojiMoods.map((item, index) => (
                      <motion.button
                        key={index}
                        onClick={() => setInput(item.emoji)}
                        className={`text-4xl p-4 rounded-2xl transition-all ${
                          input === item.emoji 
                            ? 'bg-orange-500/30 border-2 border-orange-500/50 scale-110' 
                            : 'bg-white/10 border border-white/20 hover:bg-white/20'
                        }`}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {item.emoji}
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
              
              {inputType === 'text' && (
                <div className="text-right text-white/50 text-sm mt-2">
                  {input.length}/300 characters
                </div>
              )}
            </div>

            <motion.button
              onClick={analyzeMood}
              disabled={!input.trim()}
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-4 rounded-2xl font-semibold flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={{ scale: input.trim() ? 1.02 : 1 }}
              whileTap={{ scale: input.trim() ? 0.98 : 1 }}
            >
              <Send className="w-5 h-5 mr-2" />
              Find My Colors & Music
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
              className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <Sparkles className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="text-2xl font-bold text-white mb-4">Matching Your Vibe...</h3>
            <div className="space-y-2 text-white/70">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                Analyzing your mood...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                Selecting perfect colors...
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
              >
                Curating music recommendations...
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
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{result.emoji}</div>
              <h3 className="text-3xl font-bold text-white mb-2">
                {result.mood} Vibes
              </h3>
              <p className="text-white/80">Here's what matches your energy</p>
            </div>

            <div className="space-y-6">
              {/* Colors Section */}
              <div className="bg-white/10 rounded-2xl p-6">
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <Palette className="w-5 h-5 mr-2" />
                  Your Perfect Colors:
                </h4>
                <div className="grid md:grid-cols-3 gap-4">
                  {result.colors.map((color, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/5 rounded-xl p-4 text-center"
                    >
                      <div 
                        className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-white/20"
                        style={{ backgroundColor: color.hex }}
                      ></div>
                      <h5 className="text-white font-semibold mb-2">{color.name}</h5>
                      <p className="text-white/70 text-sm">{color.description}</p>
                      <p className="text-white/50 text-xs mt-2">{color.hex}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Music Section */}
              <div className="bg-white/10 rounded-2xl p-6">
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <Music className="w-5 h-5 mr-2" />
                  Recommended Music:
                </h4>
                <div className="space-y-3">
                  {result.songs.map((song, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/5 rounded-lg p-4 flex justify-between items-center"
                    >
                      <div>
                        <h5 className="text-white font-semibold">{song.title}</h5>
                        <p className="text-white/70">{song.artist}</p>
                      </div>
                      <span className="text-white/50 text-sm bg-white/10 px-3 py-1 rounded-full">
                        {song.genre}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Activities Section */}
              <div className="bg-white/10 rounded-2xl p-6">
                <h4 className="text-white font-semibold mb-4 flex items-center">
                  <Sparkles className="w-5 h-5 mr-2" />
                  Suggested Activities:
                </h4>
                <div className="grid md:grid-cols-2 gap-3">
                  {result.activities.map((activity, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/5 rounded-lg p-3 text-white/80 flex items-center"
                    >
                      <span className="w-2 h-2 bg-orange-400 rounded-full mr-3"></span>
                      {activity}
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <motion.button
              onClick={reset}
              className="w-full mt-6 bg-white/10 border border-white/20 text-white py-4 rounded-2xl font-semibold flex items-center justify-center hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <RotateCcw className="w-5 h-5 mr-2" />
              Try Another Mood
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ColorMoodMatcher;