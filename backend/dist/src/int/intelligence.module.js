"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntelligenceModule = void 0;
const common_1 = require("@nestjs/common");
const categorization_module_1 = require("./categorization/categorization.module");
const duplicates_module_1 = require("./duplicates/duplicates.module");
const embeddings_module_1 = require("./embeddings/embeddings.module");
const recommendations_module_1 = require("./recommendations/recommendations.module");
const search_module_1 = require("./search/search.module");
let IntelligenceModule = class IntelligenceModule {
};
exports.IntelligenceModule = IntelligenceModule;
exports.IntelligenceModule = IntelligenceModule = __decorate([
    (0, common_1.Module)({
        imports: [
            embeddings_module_1.EmbeddingsModule,
            duplicates_module_1.DuplicatesModule,
            search_module_1.SearchModule,
            recommendations_module_1.RecommendationsModule,
            categorization_module_1.CategorizationModule,
        ],
        exports: [
            embeddings_module_1.EmbeddingsModule,
            duplicates_module_1.DuplicatesModule,
            search_module_1.SearchModule,
            recommendations_module_1.RecommendationsModule,
            categorization_module_1.CategorizationModule,
        ],
    })
], IntelligenceModule);
//# sourceMappingURL=intelligence.module.js.map