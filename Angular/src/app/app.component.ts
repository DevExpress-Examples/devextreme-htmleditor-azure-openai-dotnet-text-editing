import { Component } from '@angular/core';
import { DxHtmlEditorModule } from 'devextreme-angular';
import type { DxHtmlEditorTypes } from 'devextreme-angular/ui/html-editor';
import type { AIIntegration } from 'devextreme-angular/common/ai-integration';
import { Service } from './app.service';
import { AiService } from '../ai/ai.service';

@Component({
    selector: 'app-root',
    imports: [DxHtmlEditorModule],
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.scss'],
    providers: [Service, AiService],
})
export class AppComponent {
  aiIntegration: AIIntegration;

  extractKeywordsPrompt: DxHtmlEditorTypes.AICustomCommand['prompt'];

  valueContent: string;

  constructor(service: Service, aiService: AiService) {
    this.extractKeywordsPrompt = service.getPrompt();
    this.valueContent = service.getMarkup();
    this.aiIntegration = aiService.getAiIntegration();
  }
}
