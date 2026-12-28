import { Body, Controller, Post } from '@nestjs/common';
import { ChatbotService } from './chatbot.service.js';
import { ChatbotDto } from './dto/chatbot.dto.js';

@Controller('chatbot')
export class ChatbotController {
  constructor(private readonly chatbotService: ChatbotService) {}

  @Post()
  chat(@Body() dto: ChatbotDto) {
    return this.chatbotService.chat(dto.message);
  }
}
