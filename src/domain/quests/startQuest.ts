import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { QuestInstance } from "./QuestInstance";
import type { CapabilityDefinition } from "../adventurers/CapabilityDefinition";
import { calculateCapability } from "../adventurers/calculateCapability";
import { CapabilitySnapshot } from "./CapabilitySnapshot";

export function startQuest(
    adventurers: Adventurer[],
    questDefinition: QuestDefinition,
    playerState: PlayerState,
    capabilityDefinitions: CapabilityDefinition[],
    currentTime: number): void {

    // Check for duplicate adventurers
    const adventurerIds = adventurers.map(a => a.id);
    const uniqueAdventurerIds = new Set(adventurerIds);
    if (uniqueAdventurerIds.size !== adventurerIds.length) {
        throw new Error(
            "Duplicate adventurer detected in the participants list.");
    }

    const snapshots = new Array<CapabilitySnapshot>();

    for (const adventurer of adventurers){
        const capabilities: Record<string, number> = {};
        for (const capabilityDefinition of capabilityDefinitions) {
            const capabilityValue = calculateCapability(
                adventurer.stats,
                capabilityDefinition
            );

            capabilities[capabilityDefinition.id] =
                capabilityValue;
        }

        const capabilitySnapshot = new CapabilitySnapshot(
            adventurer.id,
            capabilities
        );

        snapshots.push(capabilitySnapshot);
    }

    const completesAt = currentTime + questDefinition.durationMs;

    const activeQuest = new QuestInstance(
        questDefinition.id,
        adventurerIds,
        snapshots,
        currentTime,
        completesAt
    );

    playerState.activeQuests.push(activeQuest);
}