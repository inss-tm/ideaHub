import { Global, Module } from '@nestjs/common';
import { CloudinaryService } from './cloudinary.service';
import { R2StorageService } from './r2-storage.service';
import { StorageController } from './storage.controller';

@Global()
@Module({
  controllers: [StorageController],
  providers: [R2StorageService, CloudinaryService],
  exports: [R2StorageService, CloudinaryService],
})
export class StorageModule {}
