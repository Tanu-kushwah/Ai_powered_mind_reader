import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Brain, 
  Eye, 
  Sparkles, 
  Target, 
  Heart, 
  Palette,
  Music,
  User,
  ArrowRight,
  RotateCcw,
  Star,
  Zap,
  Menu,
  X
} from 'lucide-react';
import NumberGuesser from './components/NumberGuesser';
import MoodReader from './components/MoodReader';
import ObjectGuesser from './components/ObjectGuesser';
import PersonalityReader from './components/PersonalityReader';
import ColorMoodMatcher from './components/ColorMoodMatcher';

function App() {
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const games = [
    {
      id: 'number',
      title: 'Number Mind Reader',
      description: 'Think of a number between 1-100, I\'ll guess it in 7 tries!',
      icon: <Target className="w-8 h-8" />,
      color: 'from-blue-500 to-cyan-500',
      component: NumberGuesser
    },
    {
      id: 'mood',
      title: 'Mood Detector',
      description: 'Write anything and I\'ll detect your current mood and emotions',
      icon: <Heart className="w-8 h-8" />,
      color: 'from-pink-500 to-rose-500',
      component: MoodReader
    },
    {
      id: 'object',
      title: 'Object Guesser',
      description: 'Think of any object, I\'ll guess it by asking smart questions',
      icon: <Eye className="w-8 h-8" />,
      color: 'from-purple-500 to-indigo-500',
      component: ObjectGuesser
    },
    {
      id: 'personality',
      title: 'Personality Reader',
      description: 'Type a few sentences and I\'ll analyze your personality type',
      icon: <User className="w-8 h-8" />,
      color: 'from-green-500 to-emerald-500',
      component: PersonalityReader
    },
    {
      id: 'color',
      title: 'Color & Music Matcher',
      description: 'Tell me your mood and I\'ll suggest perfect colors and music',
      icon: <Palette className="w-8 h-8" />,
      color: 'from-orange-500 to-red-500',
      component: ColorMoodMatcher
    }
  ];

  const ActiveComponent = games.find(game => game.id === activeGame)?.component;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-40 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-50 bg-black/20 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <motion.div 
              className="flex items-center space-x-3 cursor-pointer"
              onClick={() => setActiveGame(null)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">Mind Reader AI</span>
            </motion.div>
            
            <div className="hidden md:flex items-center space-x-6">
              <button 
                onClick={() => setActiveGame(null)}
                className="text-white/80 hover:text-white transition-colors"
              >
                Home
              </button>
              <motion.button 
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Try Magic
              </motion.button>
            </div>

            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              className="md:hidden bg-black/40 backdrop-blur-md border-t border-white/10"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="px-4 py-6 space-y-4">
                <button 
                  onClick={() => {
                    setActiveGame(null);
                    setIsMenuOpen(false);
                  }}
                  className="block text-white/80 hover:text-white"
                >
                  Home
                </button>
                <button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-2 rounded-full font-semibold">
                  Try Magic
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence mode="wait">
        {!activeGame ? (
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10"
          >
            {/* Hero Section */}
            <section className="pt-20 pb-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-sm font-medium mb-8 border border-white/20">
                    <Sparkles className="w-4 h-4 mr-2" />
                    Powered by Advanced AI Magic
                  </div>
                  
                  <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 leading-tight">
                    I Can Read Your
                    <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      {' '}Mind
                    </span>
                    <motion.span
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                      className="inline-block ml-4"
                    >
                      🔮
                    </motion.span>
                  </h1>
                  
                  <p className="text-xl text-white/80 mb-12 max-w-3xl mx-auto leading-relaxed">
                    Experience the magic of AI mind reading! Play interactive games where I try to guess 
                    your thoughts, emotions, and hidden preferences with surprising accuracy.
                  </p>
                </motion.div>

                {/* Floating Stats */}
                <motion.div 
                  className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  {[
                    { number: '95%', label: 'Accuracy Rate' },
                    { number: '50K+', label: 'Minds Read' },
                    { number: '5', label: 'Magic Games' },
                    { number: '∞', label: 'Fun Guaranteed' }
                  ].map((stat, index) => (
                    <motion.div 
                      key={index}
                      className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20"
                      whileHover={{ scale: 1.05, y: -5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <div className="text-3xl font-bold text-white mb-2">{stat.number}</div>
                      <div className="text-white/70">{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </section>

            {/* Games Grid */}
            <section className="py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                  className="text-center mb-16"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                >
                  <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                    Choose Your Mind Reading Experience
                  </h2>
                  <p className="text-xl text-white/80 max-w-2xl mx-auto">
                    Each game uses different AI techniques to peek into your thoughts
                  </p>
                </motion.div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {games.map((game, index) => (
                    <motion.div
                      key={game.id}
                      className="group cursor-pointer"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      whileHover={{ y: -10 }}
                      onClick={() => setActiveGame(game.id)}
                    >
                      <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:border-white/40 transition-all duration-300 h-full">
                        <div className={`w-16 h-16 bg-gradient-to-r ${game.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                          {game.icon}
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-4">{game.title}</h3>
                        <p className="text-white/70 leading-relaxed mb-6">{game.description}</p>
                        <div className="flex items-center text-white/80 group-hover:text-white transition-colors">
                          <span className="font-semibold">Try Now</span>
                          <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            {/* How It Works */}
            <section className="py-20 bg-black/20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
                  className="text-center mb-16"
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8 }}
                >
                  <h2 className="text-4xl font-bold text-white mb-4">How the Magic Works</h2>
                  <p className="text-xl text-white/80">Advanced AI algorithms analyze patterns to read your mind</p>
                </motion.div>
                
                <div className="grid md:grid-cols-3 gap-8">
                  {[
                    {
                      step: '01',
                      title: 'Pattern Analysis',
                      description: 'AI analyzes your responses, typing patterns, and behavioral cues',
                      icon: <Brain className="w-8 h-8" />
                    },
                    {
                      step: '02', 
                      title: 'Smart Deduction',
                      description: 'Machine learning models process data to make intelligent predictions',
                      icon: <Zap className="w-8 h-8" />
                    },
                    {
                      step: '03',
                      title: 'Mind Reading',
                      description: 'AI reveals its predictions with surprising accuracy and explanations',
                      icon: <Star className="w-8 h-8" />
                    }
                  ].map((item, index) => (
                    <motion.div
                      key={index}
                      className="text-center"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.6, delay: index * 0.2 }}
                    >
                      <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white mx-auto mb-6">
                        {item.icon}
                      </div>
                      <div className="text-sm font-bold text-purple-400 mb-2">STEP {item.step}</div>
                      <h3 className="text-2xl font-bold text-white mb-4">{item.title}</h3>
                      <p className="text-white/70 leading-relaxed">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          <motion.div
            key="game"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative z-10 min-h-screen pt-8"
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.button
                onClick={() => setActiveGame(null)}
                className="flex items-center text-white/80 hover:text-white mb-8 transition-colors"
                whileHover={{ x: -5 }}
              >
                <ArrowRight className="w-5 h-5 mr-2 rotate-180" />
                Back to Games
              </motion.button>
              
              {ActiveComponent && <ActiveComponent />}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;