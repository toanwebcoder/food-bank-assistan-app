'use client';

import { useState, useMemo } from 'react';
import { createWriter } from '@/lib/chrome-ai';
import { marked } from 'marked';

export default function RecipeGenerator() {
  const [ingredients, setIngredients] = useState('');
  const [recipe, setRecipe] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [servings, setServings] = useState('4');

  const htmlContent = useMemo(() => {
    if (!recipe) return '';
    return marked(recipe, { breaks: true });
  }, [recipe]);

  const generateRecipe = async () => {
    if (!ingredients.trim()) {
      setError('Please enter available ingredients');
      return;
    }

    setLoading(true);
    setError('');
    setRecipe('');

    try {
      const writer = await createWriter({
        tone: 'casual',
        format: 'markdown',
        length: 'medium',
        sharedContext: 'You are creating recipes for food bank recipients using available donated ingredients. Focus on simple, nutritious, budget-friendly meals.',
      });

      const task = `Create a simple, delicious recipe for ${servings} people using these ingredients:\n\n${ingredients}\n\nInclude:\n- Recipe name\n- Prep and cook time\n- Step-by-step instructions\n- Nutritional tips\n- Possible substitutions`;

      const result = await writer.write(task);
      setRecipe(result);
      writer.destroy();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate recipe');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 className="card-title">Recipe Generator</h2>
      <p className="card-description">
        Enter available ingredients and AI will create a simple, nutritious recipe
      </p>

      <div className="form-group">
        <label htmlFor="ingredients">Available Ingredients</label>
        <textarea
          id="ingredients"
          className="textarea"
          rows={4}
          placeholder="e.g., canned tomatoes, pasta, onions, garlic, olive oil, dried herbs"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="servings">Number of Servings</label>
        <input
          id="servings"
          type="number"
          className="input"
          min="1"
          max="20"
          value={servings}
          onChange={(e) => setServings(e.target.value)}
        />
      </div>

      <button
        className="btn btn-primary"
        onClick={generateRecipe}
        disabled={loading}
      >
        {loading ? 'Generating Recipe...' : 'Generate Recipe'}
      </button>

      {error && (
        <div className="alert alert-error">
          {error}
        </div>
      )}

      {recipe && (
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="bg-gradient-to-r from-green-600 to-green-500 px-6 py-4">
            <h3 className="text-2xl font-bold text-white">📖 Your Recipe</h3>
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
