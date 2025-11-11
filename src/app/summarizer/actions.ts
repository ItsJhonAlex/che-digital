'use server';

import { summarizeResearchPaper, SummarizeResearchPaperOutput } from '@/ai/flows/summarize-research-papers';

type SummarizerResult = {
  summary?: string;
  error?: string;
};

export async function summarize(textToSummarize: string): Promise<SummarizerResult> {
  if (!textToSummarize || textToSummarize.trim().length < 100) {
    return { error: 'El texto debe tener al menos 100 caracteres para ser resumido.' };
  }

  try {
    const result: SummarizeResearchPaperOutput = await summarizeResearchPaper({ paperText: textToSummarize });
    if (result && result.summary) {
        return { summary: result.summary };
    } else {
        return { error: 'No se pudo generar el resumen. Por favor, intente de nuevo.' };
    }
  } catch (e) {
    console.error('Summarization failed:', e);
    return { error: 'Ocurrió un error en el servidor al intentar generar el resumen.' };
  }
}
