import { photoRepository } from '../repositories/photoRepository.js';
import { tagsRepository } from '../repositories/tagsRepository.js';
import fs from 'fs';
import path from 'path';

const OLLAMA_URL = "http://localhost:11434/api/generate";
const MODEL_NAME = "gemma4:e2b";
const NUMBER_OF_TAGS = 5;
const PROMPT = `Analise esta imagem como um indexador de fotos profissional. Forneça ${NUMBER_OF_TAGS} substantivos concretos separados por vírgula. Foque em: objetos principais, ambiente, pessoas presentes e cores predominantes. Evite adjetivos como 'bonito' ou 'feliz'.`;

export class AiScanUsecase {
  constructor() {
    this.isRunning = false;
    this.shouldPause = false;
    this.selectedModel = MODEL_NAME; // default
  }

  async startScan(model = null) {
    if (this.isRunning) return;
    this.isRunning = true;
    this.shouldPause = false;
    this.selectedModel = model || MODEL_NAME;

    try {
      const photos = await photoRepository.findNotTagged();

      for (const photo of photos) {
        if (this.shouldPause) break;

        const tags = await this.generateTagsForPhoto(photo);
        if (tags) {
          await photoRepository.updateTags(photo.hash, tags);

          const tagArray = tags
            .split(',')
            .map((tag) => tag.trim().toLowerCase())
            .filter((tag) => tag.length > 0);

          if (tagArray.length > 0) {
            await tagsRepository.saveTags(tagArray);
          }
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
      const imageBuffer = fs.readFileSync(photo.filepath);
      const base64Image = imageBuffer.toString('base64');

      const payload = {
        model: this.selectedModel,
        prompt: PROMPT,
        images: [base64Image],
        stream: false,
      };

      const response = await fetch(OLLAMA_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error(`Error in response: ${response.status} ${response.message}`);
      }

      const result = await response.json();
      const tags = result.response.trim();
      console.log(`${photo.filepath}: ${tags}`);

      const tagArray = tags.split(',').map(t => t.trim());
      if (tagArray.length === NUMBER_OF_TAGS) {
        return tags;
      } else {
        console.warn(`Wrong number of tags for ${photo.filename}: ${tags}`);
        return null;
      }
    } catch (error) {
      console.error(`Error while generate tags for ${photo.filename}:`, error);
      return null;
    }
  }
}