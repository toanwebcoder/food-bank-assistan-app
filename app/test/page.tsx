'use client';

import { useEffect, useState } from 'react';

export default function TestPage() {
  const [results, setResults] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAPIs = async () => {
      const testResults: any = {
        chromeVersion: navigator.userAgent,
        timestamp: new Date().toISOString(),
      };

      // Check LanguageModel (Prompt API)
      testResults.languageModel = {
        exists: typeof LanguageModel !== 'undefined',
      };
      if (typeof LanguageModel !== 'undefined') {
        try {
          const availability = await LanguageModel.availability();
          testResults.languageModel.availability = availability;

          if (availability.available !== 'no') {
            const params = await LanguageModel.params();
            testResults.languageModel.params = params;

            // Test prompt
            try {
              const session = await LanguageModel.create({
                systemPrompt: 'You are a helpful assistant.',
              });
              const response = await session.prompt('Say "Hello!"');
              testResults.languageModel.test = { success: true, response };
              session.destroy();
            } catch (err) {
              testResults.languageModel.test = {
                success: false,
                error: err instanceof Error ? err.message : String(err),
              };
            }
          }
        } catch (err) {
          testResults.languageModel.error = err instanceof Error ? err.message : String(err);
        }
      }

      // Check Writer API
      testResults.writer = {
        exists: typeof Writer !== 'undefined',
      };
      if (typeof Writer !== 'undefined') {
        try {
          const availability = await Writer.availability();
          testResults.writer.availability = availability;
        } catch (err) {
          testResults.writer.error = err instanceof Error ? err.message : String(err);
        }
      }

      // Check Rewriter API
      testResults.rewriter = {
        exists: typeof Rewriter !== 'undefined',
      };
      if (typeof Rewriter !== 'undefined') {
        try {
          const availability = await Rewriter.availability();
          testResults.rewriter.availability = availability;
        } catch (err) {
          testResults.rewriter.error = err instanceof Error ? err.message : String(err);
        }
      }

      // Check Translator API
      testResults.translator = {
        exists: typeof Translator !== 'undefined',
      };
      if (typeof Translator !== 'undefined') {
        try {
          const availability = await Translator.availability({
            sourceLanguage: 'en',
            targetLanguage: 'es',
          });
          testResults.translator.availability = availability;
        } catch (err) {
          testResults.translator.error = err instanceof Error ? err.message : String(err);
        }
      }

      // Check Summarizer API
      testResults.summarizer = {
        exists: typeof Summarizer !== 'undefined',
      };
      if (typeof Summarizer !== 'undefined') {
        try {
          const availability = await Summarizer.availability();
          testResults.summarizer.availability = availability;
        } catch (err) {
          testResults.summarizer.error = err instanceof Error ? err.message : String(err);
        }
      }

      setResults(testResults);
      setLoading(false);
    };

    checkAPIs();
  }, []);

  const getStatusColor = (exists: boolean, availability?: string) => {
    if (!exists) return 'bg-gray-100 border-gray-300';
    if (availability === 'readily') return 'bg-green-100 border-green-300';
    if (availability === 'after-download') return 'bg-yellow-100 border-yellow-300';
    if (availability === 'no') return 'bg-red-100 border-red-300';
    return 'bg-blue-100 border-blue-300';
  };

  const getStatusText = (exists: boolean, availability?: string) => {
    if (!exists) return '✗ API Not Found';
    if (availability === 'readily') return '✓ Ready';
    if (availability === 'after-download') return '⚠ Needs Download';
    if (availability === 'no') return '✗ Not Available';
    return '? Checking...';
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h1 className="text-3xl font-bold mb-2">Chrome Built-in AI Test Dashboard</h1>
          <p className="text-gray-600 mb-6">Complete test of all Chrome AI APIs</p>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
              <p className="mt-4 text-gray-600">Testing all APIs...</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Quick Status Overview */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                <div className={`p-4 rounded-lg border-2 ${getStatusColor(results.languageModel?.exists, results.languageModel?.availability?.available)}`}>
                  <div className="font-bold">LanguageModel</div>
                  <div className="text-sm">{getStatusText(results.languageModel?.exists, results.languageModel?.availability?.available)}</div>
                </div>
                <div className={`p-4 rounded-lg border-2 ${getStatusColor(results.writer?.exists, results.writer?.availability)}`}>
                  <div className="font-bold">Writer</div>
                  <div className="text-sm">{getStatusText(results.writer?.exists, results.writer?.availability)}</div>
                </div>
                <div className={`p-4 rounded-lg border-2 ${getStatusColor(results.rewriter?.exists, results.rewriter?.availability)}`}>
                  <div className="font-bold">Rewriter</div>
                  <div className="text-sm">{getStatusText(results.rewriter?.exists, results.rewriter?.availability)}</div>
                </div>
                <div className={`p-4 rounded-lg border-2 ${getStatusColor(results.translator?.exists, results.translator?.availability)}`}>
                  <div className="font-bold">Translator</div>
                  <div className="text-sm">{getStatusText(results.translator?.exists, results.translator?.availability)}</div>
                </div>
                <div className={`p-4 rounded-lg border-2 ${getStatusColor(results.summarizer?.exists, results.summarizer?.availability)}`}>
                  <div className="font-bold">Summarizer</div>
                  <div className="text-sm">{getStatusText(results.summarizer?.exists, results.summarizer?.availability)}</div>
                </div>
              </div>

              {/* Language Model Details */}
              {results.languageModel?.exists && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h3 className="font-bold text-lg mb-2">✓ LanguageModel (Prompt API)</h3>
                  {results.languageModel.params && (
                    <div className="text-sm space-y-1 mb-3">
                      <div>Max Top K: {results.languageModel.params.maxTopK}</div>
                      <div>Max Temperature: {results.languageModel.params.maxTemperature}</div>
                    </div>
                  )}
                  {results.languageModel.test && (
                    <div className={`p-3 rounded ${results.languageModel.test.success ? 'bg-green-100' : 'bg-red-100'}`}>
                      {results.languageModel.test.success ? (
                        <>
                          <div className="font-semibold text-green-700">✓ Prompt Test Passed</div>
                          <div className="text-sm">{results.languageModel.test.response}</div>
                        </>
                      ) : (
                        <>
                          <div className="font-semibold text-red-700">✗ Prompt Test Failed</div>
                          <div className="text-sm">{results.languageModel.test.error}</div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* Setup Instructions */}
              {(!results.languageModel?.exists || !results.writer?.exists || !results.rewriter?.exists) && (
                <div className="bg-yellow-50 border-2 border-yellow-300 rounded-lg p-6">
                  <h3 className="font-bold text-xl mb-4">⚠️ Setup Required</h3>
                  <p className="mb-4">Some APIs are not available. Follow these steps:</p>
                  <ol className="list-decimal list-inside space-y-3 text-sm">
                    <li>
                      <strong>Use Chrome Canary</strong>
                      <div className="ml-6 mt-1">
                        Download from: <a href="https://www.google.com/chrome/canary/" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">google.com/chrome/canary/</a>
                      </div>
                    </li>
                    <li>
                      <strong>Enable Flags</strong>
                      <div className="ml-6 mt-1 space-y-1">
                        <div>Go to <code className="bg-white px-2 py-1 rounded">chrome://flags</code></div>
                        <div>Enable: <code className="bg-white px-2 py-1 rounded">#optimization-guide-on-device-model</code> → <strong>Enabled BypassPerfRequirement</strong></div>
                        <div>Enable: <code className="bg-white px-2 py-1 rounded">#prompt-api-for-gemini-nano</code></div>
                      </div>
                    </li>
                    <li>
                      <strong>Download AI Model</strong>
                      <div className="ml-6 mt-1">
                        Go to <code className="bg-white px-2 py-1 rounded">chrome://components/</code>, find "Optimization Guide On Device Model", click "Check for update"
                      </div>
                    </li>
                    <li>
                      <strong>Restart Chrome</strong>
                      <div className="ml-6 mt-1">Close all Chrome windows completely and reopen</div>
                    </li>
                  </ol>
                </div>
              )}

              {/* Console Test Commands */}
              <details className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <summary className="font-bold cursor-pointer">Console Test Commands</summary>
                <pre className="text-xs bg-white p-3 rounded border mt-2 overflow-auto">
{`// Test in DevTools Console (F12)

// 1. Check LanguageModel
console.log('LanguageModel:', typeof LanguageModel);
if (typeof LanguageModel !== 'undefined') {
  LanguageModel.availability().then(console.log);
}

// 2. Check Writer
console.log('Writer:', typeof Writer);
if (typeof Writer !== 'undefined') {
  Writer.availability().then(console.log);
}

// 3. Check Rewriter
console.log('Rewriter:', typeof Rewriter);
if (typeof Rewriter !== 'undefined') {
  Rewriter.availability().then(console.log);
}

// 4. Check Translator
console.log('Translator:', typeof Translator);
if (typeof Translator !== 'undefined') {
  Translator.availability({
    sourceLanguage: 'en',
    targetLanguage: 'es'
  }).then(console.log);
}

// 5. Check Summarizer
console.log('Summarizer:', typeof Summarizer);
if (typeof Summarizer !== 'undefined') {
  Summarizer.availability().then(console.log);
}`}
                </pre>
              </details>

              {/* Full Results */}
              <details className="bg-gray-50 rounded-lg p-4">
                <summary className="font-semibold cursor-pointer">View Full Test Results (JSON)</summary>
                <pre className="text-xs overflow-auto bg-white p-4 rounded border mt-2 max-h-96">
                  {JSON.stringify(results, null, 2)}
                </pre>
              </details>

              {/* Navigation */}
              <div className="text-center space-x-4">
                <a
                  href="/"
                  className="inline-block px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  ← Back to Main App
                </a>
                <button
                  onClick={() => window.location.reload()}
                  className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  🔄 Refresh Test
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
