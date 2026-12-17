import { Module } from '@nestjs/common';
import { EmbeddingsModule } from '../embeddings/embeddings.module';
import { DuplicatesService } from './duplicates.service';
import { DuplicatesController } from './duplicates.controller';

@Module({
  imports: [EmbeddingsModule],
  controllers: [DuplicatesController],
  providers: [DuplicatesService],
  exports: [DuplicatesService],
})
export class DuplicatesModule {}