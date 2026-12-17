import { Module } from '@nestjs/common';
import { CategorizationModule } from './categorization/categorization.module';
import { DuplicatesModule } from './duplicates/duplicates.module';
import { EmbeddingsModule } from './embeddings/embeddings.module';
import { RecommendationsModule } from './recommendations/recommendations.module';
import { SearchModule } from './search/search.module';

@Module({
  imports: [
    EmbeddingsModule,
    DuplicatesModule,
    SearchModule,
    RecommendationsModule,
    CategorizationModule,
  ],
  exports: [
    EmbeddingsModule,
    DuplicatesModule,
    SearchModule,
    RecommendationsModule,
    CategorizationModule,
  ],
})
export class IntelligenceModule {}
