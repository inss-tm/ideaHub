import { Module } from '@nestjs/common';
import { EmbeddingsModule } from '../embeddings/embeddings.module';
import { RecController } from './rec.controller';
import { RecommendationsService } from './rec.service';

@Module({
  imports: [EmbeddingsModule],
  controllers: [RecController],
  providers: [RecommendationsService],
  exports: [RecommendationsService],
})
export class RecommendationsModule {}
