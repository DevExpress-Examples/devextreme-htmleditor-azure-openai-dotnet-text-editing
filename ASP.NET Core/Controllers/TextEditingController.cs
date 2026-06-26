using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.AI;

namespace ASP_NET_Core.Controllers;

public class TextEditingController : ControllerBase
	{
		private readonly IChatClient _chatClient;

		public TextEditingController(IChatClient chatClient)
		{
			_chatClient = chatClient;
		}

		[HttpPost]
		public async Task<IActionResult> GetAIResponse(
			[FromBody] OpenAIRequest request,
			CancellationToken cancellationToken
		)
		{
			var messages = request.Messages.Select(m => new ChatMessage(
				m.Role == "system" ? ChatRole.System : ChatRole.User,
				m.Content
			)).ToList();

			var options = new ChatOptions {};

			var response = await _chatClient.GetResponseAsync(messages, options, cancellationToken);
			var content = response.Text ?? string.Empty;
			var result = new { text = content };

			return Ok(result);
		}
	}

public record OpenAIRequest(List<OpenAIMessage> Messages);

public record OpenAIMessage(string Role, string Content);
