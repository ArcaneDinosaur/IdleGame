import type { AdventurerStats } from "./AdventurerStats";

export class Adventurer {
    id: string;
    stats: AdventurerStats;

    constructor(
        id: string,
        stats: AdventurerStats
    ) {
        
        this.id = id;
        this.stats = stats;
    }
}