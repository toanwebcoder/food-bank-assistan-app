'use client';

import { useState, useMemo } from 'react';
import { createRewriter } from '@/lib/chrome-ai';
import { marked } from 'marked';

export default function InventoryChecker() {
  const [rawInput, setRawInput] = useState('');
  const [correctedText, setCorrectedText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const htmlContent = useMemo(() => {
    if (!correctedText) return '';
    return marked(correctedText, { breaks: true });
  }, [correctedText]);

  const checkAndCorrect = async () => {
    if (!rawInput.trim()) {
      setError('Please enter inventory data to check');
      return;
    }

    setLoading(true);
    setError('');
    setCorrectedText('');

    try {
      const rewriter = await createRewriter({
        tone: 'more-formal',
        format: 'plain-text',
        length: 'as-is',
        sharedContext: 'You are proofreading and standardizing food bank inventory data. Fix typos, standardize formatting, correct units of measurement, and ensure professional clarity.',
      });

      const result = await rewriter.rewrite(rawInput, {
        context: 'Proofread and standardize this food bank inventory entry. Fix any typos, standardize units (lbs, oz, etc.), and ensure professional formatting.',
      });

      setCorrectedText(result);
      rewriter.destroy();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to check inventory');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Inventory Checker</h2>
      <p className="card-description">
        AI will proofread and standardize your inventory entries
      </p>

      <div className="form-group">
        <label htmlFor="rawInput">Raw Inventory Entry</label>
        <textarea
          id="rawInput"
          className="textarea"
          rows={6}
          placeholder="e.g., 25 cans tomato sop, wieght 10.5 oz each, expries 03/2026, donatd by jonhs market"
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={checkAndCorrect}
        disabled={loading}
      >
        {loading ? 'Checking...' : 'Check & Correct'}
      </button>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {correctedText && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-purple-600 to-purple-500 px-6 py-4">
            <h3 className="text-2xl font-bold text-white">✓ Corrected Entry</h3>
          </div>
          <div className="p-6">
            <div
              className="recipe-content bg-gray-50 rounded-lg p-4 mb-4"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />

            <div className="bg-green-50 rounded-lg border-2 border-green-200 p-4">
              <h4 className="font-semibold text-green-800 mb-3 flex items-center">
                <span className="text-xl mr-2">✨</span>
                Changes Made:
              </h4>
              <ul className="text-sm text-green-700 space-y-2">
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Fixed spelling and grammar</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Standardized formatting</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Corrected units of measurement</span>
                </li>
                <li className="flex items-start">
                  <span className="text-green-600 mr-2">•</span>
                  <span>Improved professional clarity</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
