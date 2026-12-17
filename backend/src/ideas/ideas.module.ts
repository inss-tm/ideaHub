import { Module } from '@nestjs/common';
import { EmbeddingsModule } from '../int/embeddings/embeddings.module';
import { IdeasController } from './ideas.controller';
import { IdeasService } from './ideas.service';

@Module({
  imports: [EmbeddingsModule],
  controllers: [IdeasController],
  providers: [IdeasService],
})
export class IdeasModule {}
