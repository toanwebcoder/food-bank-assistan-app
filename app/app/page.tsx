'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import DonationProfiler from '@/components/DonationProfiler';
import RecipeGenerator from '@/components/RecipeGenerator';
import InventoryChecker from '@/components/InventoryChecker';
import Translator from '@/components/Translator';
import FoodSummarizer from '@/components/FoodSummarizer';
import { checkAIAvailability } from '@/lib/chrome-ai';

export default function Home() {
  const [activeTab, setActiveTab] = useState('profiler');
  const [aiStatus, setAiStatus] = useState({
    languageModel: false,
    writer: false,
    rewriter: false,
    translator: false,
    summarizer: false,
  });
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const checkStatus = async () => {
      try {
        const status = await checkAIAvailability();
        setAiStatus(status);
      } catch (err) {
        console.error('Failed to check AI availability:', err);
      } finally {
        setChecking(false);
      }
    };

    checkStatus();
  }, []);

  const tabs = [
    { id: 'profiler', label: 'Donation Profiler', icon: '📦' },
    { id: 'recipe', label: 'Recipe Generator', icon: '🍳' },
    { id: 'inventory', label: 'Inventory Checker', icon: '✓' },
    { id: 'translator', label: 'Translator', icon: '🌐' },
    { id: 'summarizer', label: 'Summarizer', icon: '📝' },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-900 hover:text-green-600 transition">
              <span>🍎</span>
              <span>Food Bank Assistant</span>
            </Link>

            {/* GitHub Link */}
            <a
              href="https://github.com/toanwebcoder/food-bank-assistan-app"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-gray-700 hover:text-green-600 transition font-medium"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              <span className="hidden sm:inline">GitHub</span>
            </a>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">

        {checking ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Checking AI availability...</p>
          </div>
        ) : (
          <>
            {!aiStatus.languageModel && !aiStatus.writer && !aiStatus.rewriter && !aiStatus.translator ? (
              <div className="max-w-2xl mx-auto bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-yellow-800 mb-2">
                  Chrome Built-in AI Not Available
                </h2>
                <p className="text-yellow-700 mb-4">
                  This application requires Chrome Built-in AI features. Please ensure you are using:
                </p>
                <ul className="list-disc list-inside text-yellow-700 space-y-2">
                  <li>Google Chrome Canary or Dev version</li>
                  <li>Chrome version 127 or higher</li>
                  <li>Enable chrome://flags/#optimization-guide-on-device-model</li>
                  <li>Enable chrome://flags/#prompt-api-for-gemini-nano</li>
                </ul>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <div className="flex gap-2 justify-center flex-wrap">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`px-6 py-3 rounded-lg font-medium transition-all ${
                          activeTab === tab.id
                            ? 'bg-green-600 text-white shadow-lg'
                            : 'bg-white text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <span className="mr-2">{tab.icon}</span>
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="max-w-4xl mx-auto">
                  {activeTab === 'profiler' && <DonationProfiler />}
                  {activeTab === 'recipe' && <RecipeGenerator />}
                  {activeTab === 'inventory' && <InventoryChecker />}
                  {activeTab === 'translator' && <Translator />}
                  {activeTab === 'summarizer' && <FoodSummarizer />}
                </div>

                <div className="mt-8 max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold mb-3">AI Features Status</h3>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className={`p-3 rounded ${aiStatus.languageModel ? 'bg-green-100' : 'bg-red-100'}`}>
                      <div className="text-sm font-medium">Prompt API</div>
                      <div className="text-xs">{aiStatus.languageModel ? '✓ Available' : '✗ Not Available'}</div>
                    </div>
                    <div className={`p-3 rounded ${aiStatus.writer ? 'bg-green-100' : 'bg-red-100'}`}>
                      <div className="text-sm font-medium">Writer API</div>
                      <div className="text-xs">{aiStatus.writer ? '✓ Available' : '✗ Not Available'}</div>
                    </div>
                    <div className={`p-3 rounded ${aiStatus.rewriter ? 'bg-green-100' : 'bg-red-100'}`}>
                      <div className="text-sm font-medium">Rewriter API</div>
                      <div className="text-xs">{aiStatus.rewriter ? '✓ Available' : '✗ Not Available'}</div>
                    </div>
                    <div className={`p-3 rounded ${aiStatus.translator ? 'bg-green-100' : 'bg-red-100'}`}>
                      <div className="text-sm font-medium">Translator API</div>
                      <div className="text-xs">{aiStatus.translator ? '✓ Available' : '✗ Not Available'}</div>
                    </div>
                    <div className={`p-3 rounded ${aiStatus.summarizer ? 'bg-green-100' : 'bg-red-100'}`}>
                      <div className="text-sm font-medium">Summarizer API</div>
                      <div className="text-xs">{aiStatus.summarizer ? '✓ Available' : '✗ Not Available'}</div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </>
        )}

        <footer className="mt-12 text-center text-gray-600 text-sm">
          <p>Built with Chrome Built-in AI • Private & Free • Running on Your Device</p>
        </footer>
      </div>
    </main>
  );
}
