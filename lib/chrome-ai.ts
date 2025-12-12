// Chrome Built-in AI Utility Functions (Updated 2025)

export async function checkAIAvailability() {
  const result = {
    languageModel: false,
    writer: false,
    rewriter: false,
    translator: false,
    summarizer: false,
  };

  try {
    // Check Language Model (Prompt API)
    if (typeof LanguageModel !== 'undefined') {
      const availability = await LanguageModel.availability();
      result.languageModel = availability.available !== 'no';
    }
  } catch (error) {
    console.error('Error checking LanguageModel:', error);
  }

  try {
    // Check Writer API
    if (typeof Writer !== 'undefined') {
      const availability = await Writer.availability();
      result.writer = availability !== 'no';
    }
  } catch (error) {
    console.error('Error checking Writer:', error);
  }

  try {
    // Check Rewriter API
    if (typeof Rewriter !== 'undefined') {
      const availability = await Rewriter.availability();
      result.rewriter = availability !== 'no';
    }
  } catch (error) {
    console.error('Error checking Rewriter:', error);
  }

  try {
    // Check Translator API (note: requires language pair)
    if (typeof Translator !== 'undefined') {
      // Check a common language pair as a test
      const availability = await Translator.availability({
        sourceLanguage: 'en',
        targetLanguage: 'es',
      });
      result.translator = availability !== 'no';
    }
  } catch (error) {
    console.error('Error checking Translator:', error);
  }

  try {
    // Check Summarizer API
    if (typeof Summarizer !== 'undefined') {
      const availability = await Summarizer.availability();
      result.summarizer = availability !== 'no';
    }
  } catch (error) {
    console.error('Error checking Summarizer:', error);
  }

  return result;
}

export async function createLanguageModel(systemPrompt?: string) {
  if (typeof LanguageModel === 'undefined') {
    throw new Error('Language Model API not available');
  }

  const availability = await LanguageModel.availability();

  if (availability.available === 'no') {
    throw new Error('Language Model not available');
  }

  if (availability.available === 'after-download') {
    throw new Error('Language Model needs to be downloaded. Please go to chrome://components/ and update "Optimization Guide On Device Model"');
  }

  return await LanguageModel.create({
    systemPrompt,
  });
}

export async function createWriter(options?: {
  tone?: 'formal' | 'neutral' | 'casual';
  format?: 'markdown' | 'plain-text';
  length?: 'short' | 'medium' | 'long';
  sharedContext?: string;
}) {
  if (typeof Writer === 'undefined') {
    throw new Error('Writer API not available');
  }

  const availability = await Writer.availability();

  if (availability === 'no') {
    throw new Error('Writer not available');
  }

  if (availability === 'after-download') {
    throw new Error('Writer model needs to be downloaded');
  }

  return await Writer.create(options);
}

export async function createRewriter(options?: {
  tone?: 'as-is' | 'more-formal' | 'more-casual';
  format?: 'as-is' | 'markdown' | 'plain-text';
  length?: 'as-is' | 'shorter' | 'longer';
  sharedContext?: string;
}) {
  if (typeof Rewriter === 'undefined') {
    throw new Error('Rewriter API not available');
  }

  const availability = await Rewriter.availability();

  if (availability === 'no') {
    throw new Error('Rewriter not available');
  }

  if (availability === 'after-download') {
    throw new Error('Rewriter model needs to be downloaded');
  }

  return await Rewriter.create(options);
}

export async function createTranslator(sourceLanguage: string, targetLanguage: string) {
  if (typeof Translator === 'undefined') {
    throw new Error('Translator API not available');
  }

  const availability = await Translator.availability({
    sourceLanguage,
    targetLanguage,
  });

  if (availability === 'no') {
    throw new Error(`Translation from ${sourceLanguage} to ${targetLanguage} not available`);
  }

  if (availability === 'after-download') {
    throw new Error(`Translation model for ${sourceLanguage} to ${targetLanguage} needs to be downloaded`);
  }

  return await Translator.create({
    sourceLanguage,
    targetLanguage,
  });
}

export async function createSummarizer(options?: {
  type?: 'key-points' | 'tl;dr' | 'teaser' | 'headline';
  format?: 'markdown' | 'plain-text';
  length?: 'short' | 'medium' | 'long';
  sharedContext?: string;
}) {
  if (typeof Summarizer === 'undefined') {
    throw new Error('Summarizer API not available');
  }

  const availability = await Summarizer.availability();

  if (availability === 'no') {
    throw new Error('Summarizer not available');
  }

  if (availability === 'after-download') {
    throw new Error('Summarizer model needs to be downloaded');
  }

  return await Summarizer.create(options);
}
