# TextEditingServer

TextEditingServer is an API-only Web API that acts as a proxy between a DevExtreme `AIIntegration` component and [Azure OpenAI](https://azure.microsoft.com/en-us/pricing/details/azure-openai/). It accepts OpenAI-compatible requests and returns OpenAI-compatible responses.

## Features

- **API-only architecture** - No Views or static files
- **Azure OpenAI integration** - Uses `Azure.AI.OpenAI` alongside `Microsoft.Extensions.AI`
- **OpenAI-compatible request/response format** - Compatible with DevExtreme `AIIntegration.sendRequest`
- **Stateless** - No session storage, each request is independent
- **CORS enabled** - Allows cross-origin requests from client applications
- **Port 5005** - Runs on HTTP port 5005 and HTTPS port 5006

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

- [.NET 9 SDK](https://dotnet.microsoft.com/en-us/download/dotnet/9.0)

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

The server allows all HTTP methods and headers for requests from `http://localhost:5050`. This configuration is for development purposes only. For production, restrict allowed origins in `Program.cs` to specific domains.
