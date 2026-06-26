import { AIIntegration } from 'devextreme-react/common/ai-integration';
import type { AIResponse, RequestParams, Response } from 'devextreme-react/common/ai-integration';
import { OpenAI } from 'openai';

type AIMessage = (OpenAI.ChatCompletionUserMessageParam | OpenAI.ChatCompletionSystemMessageParam) & {
  content: string;
};

const TEXT_EDITING_SERVER_URL = 'http://localhost:5005/api/TextEditing/GetAIResponse';

async function getAIResponse(messages: AIMessage[], signal: AbortSignal) {
  const response = await fetch(TEXT_EDITING_SERVER_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages }),
    signal,
  });
  const data = await response.json();
  return data.text;
}

export const aiIntegration = new AIIntegration({
  sendRequest({ prompt }: RequestParams): Response {
    const controller = new AbortController();
    const signal = controller.signal;

    const aiPrompt: AIMessage[] = [
      { role: 'system', content: prompt.system ?? '' },
      { role: 'user', content: prompt.user ?? '' },
    ];

    const promise = getAIResponse(aiPrompt, signal) as Promise<AIResponse>;

    return {
      promise,
      abort: () => {
        controller.abort();
      },
    };
  },
});
