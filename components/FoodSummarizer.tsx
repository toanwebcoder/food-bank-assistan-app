'use client';

import { useState, useMemo } from 'react';
import { createSummarizer } from '@/lib/chrome-ai';
import { marked } from 'marked';

export default function FoodSummarizer() {
  const [text, setText] = useState('');
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [summaryType, setSummaryType] = useState<'key-points' | 'tl;dr' | 'teaser' | 'headline'>('key-points');

  const htmlContent = useMemo(() => {
    if (!summary) return '';
    return marked(summary, { breaks: true });
  }, [summary]);

  const generateSummary = async () => {
    if (!text.trim()) {
      setError('Please enter text to summarize');
      return;
    }

    setLoading(true);
    setError('');
    setSummary('');

    try {
      const summarizer = await createSummarizer({
        type: summaryType,
        format: 'markdown',
        length: 'medium',
      });

      const result = await summarizer.summarize(text);
      setSummary(result);
      summarizer.destroy();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate summary');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Food Information Summarizer</h2>
      <p className="card-description">
        Summarize long food descriptions, donation reports, or nutritional information
      </p>

      <div className="form-group">
        <label htmlFor="summaryType">Summary Type</label>
        <select
          id="summaryType"
          className="select"
          value={summaryType}
          onChange={(e) => setSummaryType(e.target.value as any)}
        >
          <option value="key-points">Key Points</option>
          <option value="tl;dr">TL;DR (Short Summary)</option>
          <option value="teaser">Teaser</option>
          <option value="headline">Headline</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="text">Text to Summarize</label>
        <textarea
          id="text"
          className="textarea"
          rows={8}
          placeholder="Paste long food descriptions, donation reports, nutritional information, or any text you want to summarize..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={generateSummary}
        disabled={loading}
      >
        {loading ? 'Summarizing...' : 'Generate Summary'}
      </button>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {summary && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-orange-600 to-orange-500 px-6 py-4">
            <h3 className="text-2xl font-bold text-white">📝 Summary</h3>
            <p className="text-orange-100 text-sm mt-1">
              Type: {summaryType === 'key-points' ? 'Key Points' : summaryType === 'tl;dr' ? 'TL;DR' : summaryType === 'teaser' ? 'Teaser' : 'Headline'}
            </p>
          </div>
          <div className="p-6">
            <div
              className="recipe-content bg-orange-50 rounded-lg p-4 border-2 border-orange-200"
              dangerouslySetInnerHTML={{ __html: htmlContent }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
