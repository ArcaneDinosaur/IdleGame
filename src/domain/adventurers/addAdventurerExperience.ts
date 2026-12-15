import type { Adventurer } from "./Adventurer";
import type { AdventurerProgressionDefinition } from "./AdventurerProgressionDefinition";

export function addAdventurerExperience (
    adventurer: Adventurer,
    experience: number,
    progression: AdventurerProgressionDefinition
): void {
    adventurer.totalExperience += experience;
    
    for (const milestone of progression.levelMilestones) {
        if (adventurer.totalExperience >= milestone.totalExperienceRequired) {
            if (milestone.targetLevel > adventurer.level) {
                adventurer.level = milestone.targetLevel;
            }
        } else {
            break;
        }
    }
}