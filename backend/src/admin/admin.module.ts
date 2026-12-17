import { Module } from '@nestjs/common';
import { EmbeddingsModule } from '../int/embeddings/embeddings.module';
import { AdminController } from './admin.controller';
import { AdminService } from './admin.service';

@Module({
  imports: [EmbeddingsModule],
  controllers: [AdminController],
  providers: [AdminService],
})
export class AdminModule {}
