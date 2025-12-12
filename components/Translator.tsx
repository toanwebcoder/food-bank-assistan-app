'use client';

import { useState, useMemo } from 'react';
import { createTranslator } from '@/lib/chrome-ai';
import { marked } from 'marked';

const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
  { code: 'vi', name: 'Vietnamese' },
];

export default function Translator() {
  const [text, setText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLanguage, setSourceLanguage] = useState('en');
  const [targetLanguage, setTargetLanguage] = useState('es');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const htmlContent = useMemo(() => {
    if (!translatedText) return '';
    return marked(translatedText, { breaks: true });
  }, [translatedText]);

  const translateText = async () => {
    if (!text.trim()) {
      setError('Please enter text to translate');
      return;
    }

    if (sourceLanguage === targetLanguage) {
      setError('Source and target languages must be different');
      return;
    }

    setLoading(true);
    setError('');
    setTranslatedText('');

    try {
      const translator = await createTranslator(sourceLanguage, targetLanguage);
      const result = await translator.translate(text);
      setTranslatedText(result);
      translator.destroy();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to translate');
    } finally {
      setLoading(false);
    }
  };

  const swapLanguages = () => {
    setSourceLanguage(targetLanguage);
    setTargetLanguage(sourceLanguage);
    setText(translatedText);
    setTranslatedText(text);
  };

  return (
    <div className="card">
      <h2 className="card-title">Multi-Language Translator</h2>
      <p className="card-description">
        Translate food information and recipes to serve diverse communities
      </p>

      <div className="flex gap-4 items-end mb-4">
        <div className="form-group flex-1">
          <label htmlFor="sourceLanguage">From</label>
          <select
            id="sourceLanguage"
            className="select"
            value={sourceLanguage}
            onChange={(e) => setSourceLanguage(e.target.value)}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>

        <button
          className="btn btn-secondary mb-2"
          onClick={swapLanguages}
          title="Swap languages"
        >
          ⇄
        </button>

        <div className="form-group flex-1">
          <label htmlFor="targetLanguage">To</label>
          <select
            id="targetLanguage"
            className="select"
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
          >
            {LANGUAGES.map((lang) => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="text">Text to Translate</label>
        <textarea
          id="text"
          className="textarea"
          rows={5}
          placeholder="Enter text to translate..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={translateText}
        disabled={loading}
      >
        {loading ? 'Translating...' : 'Translate'}
      </button>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {translatedText && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-indigo-500 px-6 py-4">
            <h3 className="text-2xl font-bold text-white">🌐 Translation Result</h3>
          </div>
          <div className="p-6">
            <div className="mb-4">
              <div className="text-sm text-gray-500 mb-2 flex items-center">
                <span className="font-semibold">{LANGUAGES.find(l => l.code === sourceLanguage)?.name}</span>
                <span className="mx-2">→</span>
                <span className="font-semibold">{LANGUAGES.find(l => l.code === targetLanguage)?.name}</span>
              </div>
              <div
                className="recipe-content bg-indigo-50 rounded-lg p-4 border-2 border-indigo-200"
                dangerouslySetInnerHTML={{ __html: htmlContent }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
