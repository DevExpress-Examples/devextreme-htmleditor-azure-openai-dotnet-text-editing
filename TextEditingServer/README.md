# DevExtreme HTML Editor - Text Editing - Azure OpenAI Integration (TextEditingServer)

TextEditingServer is an API-only backend that connects DevExtreme [AIIntegration](https://js.devexpress.com/Documentation/Guide/AI_Features/aiIntegration_Setup/) and [Azure OpenAI](https://azure.microsoft.com/en-us/pricing/details/azure-openai/).

## Features

- **API-only architecture** - No Views or static files
- **Azure OpenAI integration** - Uses `Azure.AI.OpenAI` alongside `Microsoft.Extensions.AI`
- **OpenAI-compatible request/response format** - Compatible with DevExtreme [AIIntegration](https://js.devexpress.com/Documentation/Guide/AI_Features/aiIntegration_Setup/)
- **Stateless** - No session storage, each request is independent
- **CORS enabled** - Allows cross-origin requests from client applications
- **HTTP/HTTPS Support**: Runs on HTTP port `5005` and HTTPS port `5006`

## Project Structure

```
TextEditingServer/
├── Configuration/
│   └── AzureOpenAIOptions.cs    # Azure OpenAI configuration options
├── Controllers/
│   └── TextEditingController.cs  # API endpoint for AI completions
├── Program.cs                    # App startup and chat client setup
├── appsettings.json              # Application settings
└── TextEditingServer.csproj      # Project file
```

## Prerequisites

- [.NET 10 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/10.0)

## API Endpoints

### POST /api/TextEditing/GetAIResponse

Accepts an OpenAI-compatible chat completion request and returns an OpenAI-compatible response.

**Request Body (application/json):**

```json
{
  "messages": [
    { "role": "system", "content": "You are a helpful assistant..." },
    { "role": "user", "content": "Text: ... Fields: ..." }
  ],
}
```

## Configuration

Update `appsettings.json` with your Azure OpenAI credentials:

```json
{
  "AzureOpenAI": {
    "Endpoint": "https://your-resource.openai.azure.com/",
    "ApiKey": "your-api-key",
    "ModelName": "your-deployment-name"
  }
}
```

## Run the Server

```bash
dotnet run
```

The server will start on:
- HTTP: http://localhost:5005
- HTTPS: https://localhost:5006

## CORS Policy

The server allows all HTTP methods and headers for requests from `http://localhost:5050`, as configured in [Program.cs](Program.cs#L49). This configuration is for development purposes only - client applications must communicate with `http://localhost:5050` or you must update the CORS policy in `Program.cs` to change allowed origin(s). For production, restrict allowed origins in `Program.cs` to specific domains