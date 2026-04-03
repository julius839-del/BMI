/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calculator, RotateCcw, Info, AlertCircle, Moon, Sun, Scale, Ruler } from 'lucide-react';

type BMICategory = 'Underweight' | 'Normal' | 'Overweight' | 'Obese' | null;

interface BMIResult {
  bmi: number;
  category: BMICategory;
  color: string;
}

export default function App() {
  const [weight, setWeight] = useState<string>('');
  const [height, setHeight] = useState<string>('');
  const [result, setResult] = useState<BMIResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  // Initialize theme from system preference
  useEffect(() => {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setIsDarkMode(true);
    }
  }, []);

  const calculateBMI = () => {
    setError(null);
    const w = parseFloat(weight);
    const h = parseFloat(height);

    if (!weight || !height || isNaN(w) || isNaN(h)) {
      setError('Please enter valid numbers for both weight and height.');
      return;
    }

    if (w <= 0 || h <= 0) {
      setError('Weight and height must be positive values.');
      return;
    }

    // BMI = weight (kg) / (height (m) * height (m))
    const heightInMeters = h / 100;
    const bmiValue = w / (heightInMeters * heightInMeters);
    const roundedBMI = Math.round(bmiValue * 10) / 10;

    let category: BMICategory = null;
    let color = '';

    if (roundedBMI < 18.5) {
      category = 'Underweight';
      color = 'text-blue-500 bg-blue-50 dark:bg-blue-900/20';
    } else if (roundedBMI >= 18.5 && roundedBMI <= 24.9) {
      category = 'Normal';
      color = 'text-green-500 bg-green-50 dark:bg-green-900/20';
    } else if (roundedBMI >= 25 && roundedBMI <= 29.9) {
      category = 'Overweight';
      color = 'text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
    } else {
      category = 'Obese';
      color = 'text-red-500 bg-red-50 dark:bg-red-900/20';
    }

    setResult({ bmi: roundedBMI, category, color });
  };

  const handleReset = () => {
    setWeight('');
    setHeight('');
    setResult(null);
    setError(null);
  };

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <div className="max-w-md mx-auto px-6 py-12 md:py-20">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/30">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">BMI Calculator</h1>
          </div>
          <button
            onClick={toggleDarkMode}
            className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-100 shadow-sm'}`}
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-slate-600" />}
          </button>
        </div>

        {/* Description Card */}
        <div className={`p-4 rounded-2xl mb-8 border transition-colors ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-sm'}`}>
          <div className="flex gap-3">
            <Info className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
            <p className="text-sm opacity-80 leading-relaxed">
              Body Mass Index (BMI) is a measure of body fat based on height and weight that applies to adult men and women.
            </p>
          </div>
        </div>

        {/* Calculator Card */}
        <div className={`p-8 rounded-3xl border transition-all ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50'}`}>
          <div className="space-y-6">
            {/* Weight Input */}
            <div className="space-y-2">
              <label htmlFor="weight" className="text-sm font-medium opacity-70 flex items-center gap-2">
                <Scale className="w-4 h-4" /> Weight (kg)
              </label>
              <input
                id="weight"
                type="number"
                placeholder="e.g. 70"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border outline-none transition-all focus:ring-2 focus:ring-indigo-500/20 ${
                  isDarkMode 
                    ? 'bg-slate-800 border-slate-700 focus:border-indigo-500' 
                    : 'bg-slate-50 border-slate-200 focus:border-indigo-500'
                }`}
              />
            </div>

            {/* Height Input */}
            <div className="space-y-2">
              <label htmlFor="height" className="text-sm font-medium opacity-70 flex items-center gap-2">
                <Ruler className="w-4 h-4" /> Height (cm)
              </label>
              <input
                id="height"
                type="number"
                placeholder="e.g. 175"
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border outline-none transition-all focus:ring-2 focus:ring-indigo-500/20 ${
                  isDarkMode 
                    ? 'bg-slate-800 border-slate-700 focus:border-indigo-500' 
                    : 'bg-slate-50 border-slate-200 focus:border-indigo-500'
                }`}
              />
            </div>

            {/* Error Message */}
            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-500 text-sm"
                >
                  <AlertCircle className="w-4 h-4" />
                  {error}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Actions */}
            <div className="flex gap-3 pt-2">
              <button
                onClick={calculateBMI}
                className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl transition-all active:scale-95 shadow-lg shadow-indigo-500/25"
              >
                Calculate BMI
              </button>
              <button
                onClick={handleReset}
                className={`p-3 rounded-xl border transition-all active:scale-95 ${
                  isDarkMode 
                    ? 'bg-slate-800 border-slate-700 hover:bg-slate-700' 
                    : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                }`}
                aria-label="Reset"
              >
                <RotateCcw className="w-6 h-6 opacity-60" />
              </button>
            </div>
          </div>

          {/* Result Section */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-8 border-t border-slate-100 dark:border-slate-800 text-center">
                  <p className="text-sm font-medium opacity-60 mb-1">Your BMI is</p>
                  <motion.h2 
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    className="text-5xl font-extrabold mb-4"
                  >
                    {result.bmi}
                  </motion.h2>
                  <div className={`inline-flex items-center px-4 py-2 rounded-full font-bold text-sm ${result.color}`}>
                    {result.category}
                  </div>

                  {/* BMI Scale Visualization */}
                  <div className="mt-8 space-y-2">
                    <div className="flex justify-between text-[10px] font-bold opacity-40 px-1 uppercase tracking-wider">
                      <span>Under</span>
                      <span>Normal</span>
                      <span>Over</span>
                      <span>Obese</span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex">
                      <div className="h-full w-[18.5%] bg-blue-400 opacity-50" />
                      <div className="h-full w-[6.4%] bg-green-400 opacity-50" />
                      <div className="h-full w-[5%] bg-yellow-400 opacity-50" />
                      <div className="h-full flex-1 bg-red-400 opacity-50" />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer Info */}
        <div className="mt-12 grid grid-cols-2 gap-4">
          <div className={`p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white/50 border-slate-100'}`}>
            <h3 className="text-xs font-bold opacity-40 uppercase mb-2">Underweight</h3>
            <p className="text-sm font-medium">&lt; 18.5</p>
          </div>
          <div className={`p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white/50 border-slate-100'}`}>
            <h3 className="text-xs font-bold opacity-40 uppercase mb-2">Normal</h3>
            <p className="text-sm font-medium">18.5 – 24.9</p>
          </div>
          <div className={`p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white/50 border-slate-100'}`}>
            <h3 className="text-xs font-bold opacity-40 uppercase mb-2">Overweight</h3>
            <p className="text-sm font-medium">25.0 – 29.9</p>
          </div>
          <div className={`p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white/50 border-slate-100'}`}>
            <h3 className="text-xs font-bold opacity-40 uppercase mb-2">Obese</h3>
            <p className="text-sm font-medium">30.0 +</p>
          </div>
        </div>
      </div>
    </div>
  );
}
