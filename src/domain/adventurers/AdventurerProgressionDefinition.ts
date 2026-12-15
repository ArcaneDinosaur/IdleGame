import type { LevelMilestoneDefinition } from "./LevelMilestoneDefinition";

export class AdventurerProgressionDefinition {
    levelMilestones: LevelMilestoneDefinition[];

    constructor (
        levelMilestones: LevelMilestoneDefinition[]
    ) {
        for (let i = 1; i < levelMilestones.length; i++) {
            const current = levelMilestones[i];
            const previous = levelMilestones[i - 1];

            if (current.targetLevel <= previous.targetLevel) {
                throw new Error(
                    "Milestones must be ordered ascending by level."
                );
            }
            if (current.totalExperienceRequired <= previous.totalExperienceRequired) {
                throw new Error(
                    "Milestone experience requirements must be strictly increasing."
                );
            }
        }
        
        this.levelMilestones = levelMilestones;
    }
}