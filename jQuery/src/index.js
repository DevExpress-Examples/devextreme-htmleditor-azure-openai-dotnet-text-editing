$(() => {
  async function getAIResponse(messages, signal) {
    const response = await fetch(TEXT_EDITING_SERVER_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages }),
      signal,
    });
    const data = await response.json();
    return data.text;
  }

  const aiIntegration = new DevExpress.aiIntegration.AIIntegration({
    sendRequest({ prompt }) {
      const controller = new AbortController();
      const signal = controller.signal;

      const aiPrompt = [
        { role: 'system', content: prompt.system },
        { role: 'user', content: prompt.user },
      ];

      const promise = getAIResponse(aiPrompt, signal);

      const result = {
        promise,
        abort: () => {
          controller.abort();
        },
      };

      return result;
    },
  });

  $('.html-editor').dxHtmlEditor({
    height: 530,
    value: markup,
    aiIntegration,
    toolbar: {
      items: [
        {
          name: 'ai',
          commands: [
            'summarize',
            'proofread',
            'expand',
            'shorten',
            'changeStyle',
            'changeTone',
            'translate',
            'askAI',
            {
              name: 'custom',
              text: 'Extract Keywords',
              prompt: () => 'Extract a list of keywords from the text and return it as a comma-separated string',
            },
          ],
        },
        'separator',
        'undo',
        'redo',
      ],
    },
  });
});
