import type { LevelMilestoneDefinition } from "./LevelMilestoneDefinition";

export class AdventurerProgressionDefinition {
    levelMilestones: LevelMilestoneDefinition[];

    constructor (
        levelMilestones: LevelMilestoneDefinition[]
    ) {
        this.levelMilestones = levelMilestones;
    }
}