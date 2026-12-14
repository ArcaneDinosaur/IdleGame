import type { AdventurerStats } from "./AdventurerStats";

export class Adventurer {
    id: string;
    stats: AdventurerStats;
    level: number = 1;

    constructor(
        id: string,
        stats: AdventurerStats,
    ) {
        
        this.id = id;
        this.stats = stats;
    }
}