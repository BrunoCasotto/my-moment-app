import { photoRepository } from '../repositories/photoRepository.js';
import fs from 'fs';
import path from 'path';

const OLLAMA_URL = "http://localhost:11434/api/generate";
const MODEL_NAME = "qwen2.5-coder:7b";

export class AiScanUsecase {
  constructor() {
    this.isRunning = false;
    this.shouldPause = false;
  }

  async startScan() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.shouldPause = false;

    try {
      const photos = await photoRepository.findAll();

      for (const photo of photos) {
        if (this.shouldPause) break;

        const tags = await this.generateTagsForPhoto(photo);
        if (tags) {
          await photoRepository.updateTags(photo.hash, tags);
        }
      }
    } catch (error) {
      console.error('Erro no AI scan:', error);
    } finally {
      this.isRunning = false;
    }
  }

  pauseScan() {
    this.shouldPause = true;
  }

  getStatus() {
    return {
      isRunning: this.isRunning,
      shouldPause: this.shouldPause
    };
  }

  async generateTagsForPhoto(photo) {
    try {
      // Ler o arquivo da foto
      const imageBuffer = fs.readFileSync(photo.filepath);
      const base64Image = imageBuffer.toString('base64');

      // Preparar payload para Ollama
      const payload = {
        model: MODEL_NAME,
        prompt: "Analise esta imagem e gere exatamente 5 palavras-chave (tags) em português que descrevam o conteúdo principal da foto. Responda apenas com as 5 palavras separadas por vírgula, sem pontuação adicional.",
        images: [base64Image],
        stream: false
      };
      console.log(`Gerando tags para ${photo.filename}...`);

      // Enviar para Ollama
      const response = await fetch(OLLAMA_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Erro na resposta do Ollama: ${response.status}`);
      }

      const result = await response.json();
      const tags = result.response.trim();
      console.log(`Tags geradas para ${photo.filename}: ${tags}`);
      // Validar se são exatamente 5 tags
      const tagArray = tags.split(',').map(t => t.trim());
      if (tagArray.length === 5) {
        return tags;
      } else {
        console.warn(`Número incorreto de tags para ${photo.filename}: ${tags}`);
        return null;
      }
    } catch (error) {
      console.error(`Erro ao gerar tags para ${photo.filename}:`, error);
      return null;
    }
  }
}