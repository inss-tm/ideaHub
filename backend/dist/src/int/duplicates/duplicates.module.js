"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DuplicatesModule = void 0;
const common_1 = require("@nestjs/common");
const embeddings_module_1 = require("../embeddings/embeddings.module");
const duplicates_service_1 = require("./duplicates.service");
const duplicates_controller_1 = require("./duplicates.controller");
let DuplicatesModule = class DuplicatesModule {
};
exports.DuplicatesModule = DuplicatesModule;
exports.DuplicatesModule = DuplicatesModule = __decorate([
    (0, common_1.Module)({
        imports: [embeddings_module_1.EmbeddingsModule],
        controllers: [duplicates_controller_1.DuplicatesController],
        providers: [duplicates_service_1.DuplicatesService],
        exports: [duplicates_service_1.DuplicatesService],
    })
], DuplicatesModule);
//# sourceMappingURL=duplicates.module.js.map