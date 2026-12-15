import type { Adventurer } from "./Adventurer";
import type { AdventurerProgressionDefinition } from "./AdventurerProgressionDefinition";

export function addAdventurerExperience (
    adventurer: Adventurer,
    experience: number,
    progression: AdventurerProgressionDefinition
): void {
    adventurer.totalExperience += experience;
    
    if ()
}