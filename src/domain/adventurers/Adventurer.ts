import type { AdventurerStats } from "./AdventurerStats";

export class Adventurer {
    id: string;
    stats: AdventurerStats;
    level: number;

    constructor(
        id: string,
        stats: AdventurerStats,
        level: number = 1
    ) {
        
        this.id = id;
        this.stats = stats;
        this.level = level;
    }
}