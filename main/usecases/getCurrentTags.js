import { tagsRepository } from '../repositories/tagsRepository.js';

export class GetCurrentTagsUsecase {
  async execute() {
    return tagsRepository.findAll();
  }
}
