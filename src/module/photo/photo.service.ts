import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Photo } from 'src/entrities/Photo';

@Injectable()
export class PhotoService {
  constructor(
    @InjectRepository(Photo)
    private photoRepository: Repository<Photo>,
  ) {}

  async findAll(): Promise<Photo[]> {
    
    const photos = await this.photoRepository.find({relations: ['user']});
    return photos;
  }

  async findOne(id: number): Promise<Photo|null> {
    const photo  = await this.photoRepository.findOne({ where: { id } });
    return photo;
  }

  async create(photo: Photo): Promise<Photo> {
    const newPhoto = await this.photoRepository.save(photo);
    return newPhoto;
  }

  async remove(id: number): Promise<void> {
    await this.photoRepository.delete(id);
  }
}
