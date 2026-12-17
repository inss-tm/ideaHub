import { DuplicatesService } from './duplicates.service';
declare class CheckDuplicateDto {
    title: string;
    description: string;
}
export declare class DuplicatesController {
    private service;
    constructor(service: DuplicatesService);
    check(body: CheckDuplicateDto): Promise<{
        hasDuplicates: boolean;
        matches: {
            similarity: number;
            id: string;
            title: string;
            description: string;
            category: import(".prisma/client").$Enums.IdeaCategory;
        }[];
    }>;
}
export {};
