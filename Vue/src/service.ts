import { AzureOpenAI, OpenAI } from "openai";
import {
  AIIntegration,
  type RequestParams,
  type Response,
} from "devextreme-vue/common/ai-integration";

type AIMessage = (
  | OpenAI.ChatCompletionUserMessageParam
  | OpenAI.ChatCompletionSystemMessageParam
) & {
  content: string;
};

const TEXT_EDITING_SERVER_URL = "http://localhost:5005/api/TextEditing/GetAIResponse";

async function getAIResponse(
  messages: AIMessage[],
  signal: AbortSignal,
): Promise<string> {
  const response = await fetch(TEXT_EDITING_SERVER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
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
      { role: "system", content: prompt.system || "" },
      { role: "user", content: prompt.user || "" },
    ];

    const promise = getAIResponse(aiPrompt, signal);

    const result: Response = {
      promise,
      abort: () => {
        controller.abort();
      },
    };

    return result;
  },
});
