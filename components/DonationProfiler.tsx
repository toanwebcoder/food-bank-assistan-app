'use client';

import { useState, useMemo } from 'react';
import { createLanguageModel } from '@/lib/chrome-ai';
import { marked } from 'marked';

export default function DonationProfiler() {
  const [notes, setNotes] = useState('');
  const [profile, setProfile] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const htmlContent = useMemo(() => {
    if (!profile) return '';
    return marked(profile, { breaks: true });
  }, [profile]);

  const generateProfile = async () => {
    if (!notes.trim()) {
      setError('Please enter some notes about the donation');
      return;
    }

    setLoading(true);
    setError('');
    setProfile('');

    try {
      const model = await createLanguageModel(
        'You are a food bank assistant. Create detailed, professional profiles for donated food items. Include information about nutritional value, storage requirements, suggested uses, and expiration dates when relevant. Be concise but informative.'
      );

      const prompt = `Create a detailed donation item profile from these notes:\n\n${notes}\n\nGenerate a professional profile that includes:\n- Item name and description\n- Quantity and unit\n- Nutritional highlights\n- Storage requirements\n- Best before / expiration date\n- Suggested uses or recipes`;

      const result = await model.prompt(prompt);
      setProfile(result);
      model.destroy();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Donation Item Profiler</h2>
      <p className="card-description">
        Enter quick notes about a donated item, and AI will create a detailed profile
      </p>

      <div className="form-group">
        <label htmlFor="notes">Donation Notes</label>
        <textarea
          id="notes"
          className="textarea"
          rows={4}
          placeholder="e.g., 50 cans of tomato soup, donated by local store, expires March 2026"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={generateProfile}
        disabled={loading}
      >
        {loading ? 'Generating...' : 'Generate Profile'}
      </button>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {profile && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-4">
            <h3 className="text-2xl font-bold text-white">📦 Donation Profile</h3>
          </div>
          <div
            className="recipe-content p-6"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        </div>
      )}
    </div>
  );
}
