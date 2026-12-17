import { CategorizationService } from './categorization.service';
declare class CategorizeDto {
    title: string;
    description: string;
}
export declare class CategorizationController {
    private readonly service;
    constructor(service: CategorizationService);
    categorize(body: CategorizeDto): Promise<import("./categorization.service").CategorizationSuggestion>;
}
export {};
