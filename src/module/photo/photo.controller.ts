import { Controller, Get, Param, Post, Body, Delete } from '@nestjs/common';
import { PhotoService } from './photo.service';
import { Photo } from 'src/entrities/Photo';

@Controller('photo')
export class PhotoController {
  constructor(private readonly appService: PhotoService) {}

  @Get()
  async getPhoto(): Promise<Photo[]> {
    const photos = await this.appService.findAll();
    return photos;
  }

  @Get(':id')
  async getPhotoById(@Param('id') id: number): Promise<Photo|null> {
    const photo = await this.appService.findOne(id);
    return photo;
  }

  @Post()
  async createPhoto(@Body() photo: Photo): Promise<Photo> {
    const newPhoto = await this.appService.create(photo);
    return newPhoto;
  }

  @Delete(':id')
  async deletePhoto(@Param('id') id: number): Promise<void> {
    await this.appService.remove(id);
  }
}
