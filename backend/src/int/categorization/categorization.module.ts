import { Module } from '@nestjs/common';
import { EmbeddingsModule } from '../embeddings/embeddings.module';
import { CategorizationController } from './categorization.controller';
import { CategorizationService } from './categorization.service';

@Module({
  imports: [EmbeddingsModule],
  controllers: [CategorizationController],
  providers: [CategorizationService],
  exports: [CategorizationService],
})
export class CategorizationModule {}
