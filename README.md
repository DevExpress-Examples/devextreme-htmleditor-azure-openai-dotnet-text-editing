<!-- default badges list -->
![](https://img.shields.io/endpoint?url=https://codecentral.devexpress.com/api/v1/VersionRange/340354634/26.1.3%2B)
[![](https://img.shields.io/badge/Open_in_DevExpress_Support_Center-FF7200?style=flat-square&logo=DevExpress&logoColor=white)](https://supportcenter.devexpress.com/ticket/details/T1129779)
[![](https://img.shields.io/badge/📖_How_to_use_DevExpress_Examples-e9f6fc?style=flat-square)](https://docs.devexpress.com/GeneralInformation/403183)
[![](https://img.shields.io/badge/💬_Leave_Feedback-feecdd?style=flat-square)](#does-this-example-address-your-development-requirementsobjectives)
<!-- default badges end -->
# DevExtreme HTML Editor - Text Editing - Azure OpenAI Integration (.NET)

This example integrates the [DevExtreme HTML Editor](https://js.devexpress.com/Documentation/Guide/UI_Components/HtmlEditor/Overview/) with [Azure OpenAI](https://azure.microsoft.com/en-us/pricing/details/azure-openai/) for text editing using a minimal ASP.NET Web API backend.

![HTML Editor with AI toolbar item opened](images/htmleditor-ai-text-editing.png)

The default "ai" HTML Editor [toolbar](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxHtmlEditor/Configuration/toolbar/) item includes the following predefined commands:

- Summarize
- Proofread
- Expand
- Shorten
- Change style
- Change tone
- Translate
- Ask AI (allows users to run their own prompts to alter HTML Editor content)

You can add a custom command to the "ai" item. In this example, the custom command is "Extract Keywords".

## Implementation Details

The HTML Editor is configured with an [aiIntegration](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxHtmlEditor/Configuration/#aiIntegration) instance and an AI [toolbar](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxHtmlEditor/Configuration/toolbar/) group.

When a user selects text and clicks an AI command, the editor sends a prompt to the `AIIntegration.sendRequest` handler. The handler forwards the request to the ASP.NET Web API backend ([TextEditingServer](TextEditingServer/README.md)) that calls Azure OpenAI and returns the result.

## Run the Server

To run the backend, follow the instructions in [TextEditingServer README](TextEditingServer/README.md).

## Files to Review

- **Angular**
  - [app.component.ts](Angular/src/app/app.component.ts)
  - [app.component.html](Angular/src/app/app.component.html)
- **React**
  - [App.tsx](React/src/App.tsx)
- **Vue**
  - [App.vue](Vue/src/App.vue)
  - [HtmlEditorComponent.vue](Vue/src/components/HtmlEditorComponent.vue)
- **jQuery**
  - [index.html](jQuery/src/index.html)
  - [index.js](jQuery/src/index.js)
- **ASP.NET Core**
    - [Index.cshtml](ASP.NET%20Core/Views/Home/Index.cshtml)

## Documentation

- [DevExtreme HTML Editor Overview](https://js.devexpress.com/Documentation/Guide/UI_Components/HtmlEditor/Overview/)
- [DevExtreme HTML Editor AI Integration](https://js.devexpress.com/Documentation/ApiReference/UI_Components/dxHtmlEditor/Configuration/#aiIntegration)

## More Examples
- [DevExtreme Form - Azure OpenAI (.NET) Integration](https://github.com/DevExpress-Examples/devextreme-form-smart-ai-paste-azure-openai-dotnet)
- [DevExtreme Chat - Azure OpenAI (.NET) Integration](https://github.com/DevExpress-Examples/devextreme-chat-ai-integration-azure-openai-dotnet)

<!-- feedback -->
## Does This Example Address Your Development Requirements/Objectives?

[<img src="https://www.devexpress.com/support/examples/i/yes-button.svg"/>](https://www.devexpress.com/support/examples/survey.xml?utm_source=github&utm_campaign=devextreme-examples-template&~~~was_helpful=yes) [<img src="https://www.devexpress.com/support/examples/i/no-button.svg"/>](https://www.devexpress.com/support/examples/survey.xml?utm_source=github&utm_campaign=devextreme-examples-template&~~~was_helpful=no)

(you will be redirected to DevExpress.com to submit your response)
<!-- feedback end -->
