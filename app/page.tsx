'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
      {/* Header/Navigation */}
      <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md shadow-sm z-50">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2 text-2xl font-bold text-gray-900">
              <span>🍎</span>
              <span>Food Bank Assistant</span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#problem" className="text-gray-700 hover:text-green-600 transition font-medium">
                The Problem
              </a>
              <a href="#solution" className="text-gray-700 hover:text-green-600 transition font-medium">
                Our Solution
              </a>
              <a href="#mission" className="text-gray-700 hover:text-green-600 transition font-medium">
                Our Mission
              </a>
              
              <a href="https://doxuantoan.com" className="text-gray-700 hover:text-green-600 transition font-medium" target='_blank'>
                Website
              </a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition font-medium">
                Contact
              </a>
              <a
                href="https://github.com/toanwebcoder/food-bank-assistan-app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-green-600 transition font-medium flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                <span>GitHub</span>
              </a>
              <Link
                href="/app"
                className="px-6 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition"
              >
                Launch App
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <div className="w-6 h-5 flex flex-col justify-between">
                <span className={`h-0.5 w-full bg-gray-900 transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                <span className={`h-0.5 w-full bg-gray-900 transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`}></span>
                <span className={`h-0.5 w-full bg-gray-900 transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              <a href="#problem" className="block text-gray-700 hover:text-green-600 transition font-medium">
                The Problem
              </a>
              <a href="#solution" className="block text-gray-700 hover:text-green-600 transition font-medium">
                Our Solution
              </a>
              <a href="#mission" className="block text-gray-700 hover:text-green-600 transition font-medium">
                Our Mission
              </a>
              <a href="#contact" className="block text-gray-700 hover:text-green-600 transition font-medium">
                Contact
              </a>
               <a
                href="https://github.com/toanwebcoder/food-bank-assistan-app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-700 hover:text-green-600 transition font-medium flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                </svg>
                <span>GitHub</span>
              </a>
              <Link
                href="/app"
                className="block px-6 py-2 bg-green-600 text-white font-semibold rounded-full hover:bg-green-700 transition text-center"
              >
                Launch App
              </Link>
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-24">
        <div className="container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8 animate-fade-in">
              <span className="inline-block text-6xl mb-4">🍎</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 animate-fade-in-up">
              Food Bank Assistant
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 leading-relaxed animate-fade-in-up animation-delay-200">
              A powerful, <span className="font-semibold text-green-600">private</span>, and <span className="font-semibold text-green-600">free</span> AI co-pilot for food banks
            </p>
            <p className="text-lg md:text-xl text-gray-600 mb-12 animate-fade-in-up animation-delay-400">
              Built with Chrome's Built-in AI. Everything runs on your device. No data sent to servers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
              <Link
                href="/app"
                className="px-8 py-4 bg-green-600 text-white text-lg font-semibold rounded-full hover:bg-green-700 transform hover:scale-105 transition-all shadow-lg hover:shadow-xl"
              >
                Try It Now →
              </Link>
              <Link
                href="/test"
                className="px-8 py-4 bg-white text-gray-800 text-lg font-semibold rounded-full hover:bg-gray-50 transform hover:scale-105 transition-all shadow-md hover:shadow-lg border-2 border-gray-200"
              >
                Test AI Status
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-20 left-10 text-6xl opacity-10 animate-float">🥫</div>
        <div className="absolute top-40 right-20 text-5xl opacity-10 animate-float animation-delay-1000">🍞</div>
        <div className="absolute bottom-20 left-1/4 text-4xl opacity-10 animate-float animation-delay-2000">🥕</div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              AI-Powered Tools
            </h2>
            <p className="text-xl text-gray-600">
              Everything you need to streamline your food bank operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Donation Profiler */}
            <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Donation Profiler
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Transform quick notes into detailed, professional donation profiles with nutritional info and storage requirements.
              </p>
              <div className="mt-4 text-sm text-blue-700 font-semibold">
                Powered by Prompt API
              </div>
            </div>

            {/* Recipe Generator */}
            <div className="group bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🍳</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Recipe Generator
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Create simple, nutritious recipes from available ingredients. Perfect for food bank recipients.
              </p>
              <div className="mt-4 text-sm text-green-700 font-semibold">
                Powered by Writer API
              </div>
            </div>

            {/* Inventory Checker */}
            <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">✓</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Inventory Checker
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Fix typos, standardize formats, and ensure professional inventory entries automatically.
              </p>
              <div className="mt-4 text-sm text-purple-700 font-semibold">
                Powered by Rewriter API
              </div>
            </div>

            {/* Translator */}
            <div className="group bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🌐</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Multi-Language Translator
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Break language barriers. Translate food info and recipes into 12+ languages instantly.
              </p>
              <div className="mt-4 text-sm text-indigo-700 font-semibold">
                Powered by Translator API
              </div>
            </div>

            {/* Summarizer */}
            <div className="group bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">📝</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                Smart Summarizer
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Quickly summarize long documents, reports, and nutritional information.
              </p>
              <div className="mt-4 text-sm text-orange-700 font-semibold">
                Powered by Summarizer API
              </div>
            </div>

            {/* Privacy Feature */}
            <div className="group bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-2xl transition-all transform hover:-translate-y-2">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                100% Private
              </h3>
              <p className="text-gray-700 leading-relaxed">
                All AI runs on your device. No data sent to servers. Completely free and secure.
              </p>
              <div className="mt-4 text-sm text-gray-700 font-semibold">
                Chrome Built-in AI
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600">
              Get started in 3 simple steps
            </p>
          </div>

          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Use Chrome Canary
              </h3>
              <p className="text-gray-600">
                Download Chrome Canary and enable Built-in AI flags
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Download AI Model
              </h3>
              <p className="text-gray-600">
                Visit chrome://components and download the AI model
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Start Using
              </h3>
              <p className="text-gray-600">
                Open the app and start generating content instantly!
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/app"
              className="inline-block px-10 py-5 bg-green-600 text-white text-xl font-semibold rounded-full hover:bg-green-700 transform hover:scale-105 transition-all shadow-xl hover:shadow-2xl"
            >
              Get Started Now →
            </Link>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section id="problem" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                The Problem
              </h2>
              <p className="text-xl text-gray-600">
                Food banks face unique challenges that slow down their operations
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Manual Documentation Takes Too Long
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Food bank staff spend hours manually documenting donations, creating detailed profiles, and organizing inventory. This time could be better spent helping people in need.
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Language Barriers
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Many food bank recipients speak different languages. Creating multilingual materials and recipe instructions is time-consuming and expensive.
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Privacy Concerns with Cloud AI
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Food banks handle sensitive information about donations and recipients. Using cloud-based AI services raises privacy concerns and often requires expensive subscriptions.
                </p>
              </div>

              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  Limited Resources
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Most food banks operate on tight budgets and can't afford expensive software or AI tools to streamline their operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Solution */}
      <section id="solution" className="py-20 bg-gradient-to-br from-green-50 via-blue-50 to-green-100">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Our Solution
              </h2>
              <p className="text-xl text-gray-600">
                AI-powered tools that run entirely on your device
              </p>
            </div>

            <div className="space-y-8">
              <div className="bg-white border-l-4 border-green-500 p-6 rounded-r-lg shadow-lg">
                <h3 className="text-2xl font-bold text-green-700 mb-3">
                  100% Free & Private
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Using Chrome's Built-in AI, all processing happens on your device. No data is sent to external servers, no subscriptions required, completely free forever.
                </p>
              </div>

              <div className="bg-white border-l-4 border-green-500 p-6 rounded-r-lg shadow-lg">
                <h3 className="text-2xl font-bold text-green-700 mb-3">
                  Instant Documentation
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Turn quick notes into professional donation profiles with nutritional information, storage requirements, and suggested uses in seconds.
                </p>
              </div>

              <div className="bg-white border-l-4 border-green-500 p-6 rounded-r-lg shadow-lg">
                <h3 className="text-2xl font-bold text-green-700 mb-3">
                  Multi-Language Support
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Translate recipes, food information, and instructions into 12+ languages instantly, making your food bank accessible to everyone in your community.
                </p>
              </div>

              <div className="bg-white border-l-4 border-green-500 p-6 rounded-r-lg shadow-lg">
                <h3 className="text-2xl font-bold text-green-700 mb-3">
                  Smart Recipe Generation
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Create simple, nutritious recipes from available ingredients, helping recipients make the most of their food assistance.
                </p>
              </div>

              <div className="bg-white border-l-4 border-green-500 p-6 rounded-r-lg shadow-lg">
                <h3 className="text-2xl font-bold text-green-700 mb-3">
                  Works Offline
                </h3>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Once the AI model is downloaded, all tools work offline. No internet connection required for daily operations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section id="mission" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
              Our Mission
            </h2>

            <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-2xl p-12 shadow-2xl mb-12">
              <p className="text-2xl md:text-3xl font-bold mb-6 leading-relaxed">
                "To empower food banks with cutting-edge AI technology that is free, private, and accessible to all."
              </p>
              <p className="text-xl leading-relaxed opacity-90">
                We believe that technology should serve those who serve others. By leveraging Chrome's Built-in AI, we're making powerful AI tools available to food banks without any cost, subscription, or privacy concerns.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="p-6">
                <div className="text-5xl mb-4">🎯</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Our Goal
                </h3>
                <p className="text-gray-700">
                  Help food banks save time on documentation so they can focus on what matters most: helping people in need.
                </p>
              </div>

              <div className="p-6">
                <div className="text-5xl mb-4">💚</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Our Values
                </h3>
                <p className="text-gray-700">
                  Privacy, accessibility, and community. We build tools that respect user data and serve the greater good.
                </p>
              </div>

              <div className="p-6">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Our Vision
                </h3>
                <p className="text-gray-700">
                  A world where every food bank has access to powerful AI tools without barriers of cost or complexity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get In Touch
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Have questions, feedback, or want to contribute? We'd love to hear from you!
            </p>

            <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
              <div className="space-y-6">
                <div className="flex items-center justify-center space-x-4 text-lg">
                  <span className="text-3xl">📧</span>
                  <a
                    href="mailto:toanwordpresstheme@gmail.com
"
                    className="text-green-600 hover:text-green-700 font-semibold hover:underline"
                  >
                    toanwordpresstheme@gmail.com
                  </a>
                </div>

                <div className="flex items-center justify-center space-x-4 text-lg">
                  <span className="text-3xl">💬</span>
                  <a
                    href="https://github.com/toanwebcoder/food-bank-assistan-app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 font-semibold hover:underline"
                  >
                    GitHub Discussions
                  </a>
                </div>

                <div className="flex items-center justify-center space-x-4 text-lg">
                  <span className="text-3xl">🐛</span>
                  <a
                    href="https://doxuantoan.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-600 hover:text-green-700 font-semibold hover:underline"
                  >
                    Report Issues
                  </a>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Open Source & Community Driven
                </h3>
                <p className="text-gray-700 mb-6">
                  This project is open source and welcomes contributions from developers who want to help food banks operate more efficiently.
                </p>
                <a
                  href="https://github.com/toanwebcoder/food-bank-assistan-app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block px-8 py-4 bg-gray-900 text-white font-semibold rounded-full hover:bg-gray-800 transform hover:scale-105 transition-all shadow-lg"
                >
                  View on GitHub →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="text-4xl mb-4">🍎</div>
            <h3 className="text-2xl font-bold mb-2">Food Bank Assistant</h3>
            <p className="text-gray-400 mb-6">
              Built with Chrome Built-in AI • Private & Free • Running on Your Device
            </p>
            <div className="flex justify-center gap-8 text-sm">
              <Link href="/test" className="text-gray-400 hover:text-white transition">
                Test AI Status
              </Link>
              <Link href="/app" className="text-gray-400 hover:text-white transition">
                Open App
              </Link>
              <a
                href="https://developer.chrome.com/docs/ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition"
              >
                Chrome AI Docs
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
