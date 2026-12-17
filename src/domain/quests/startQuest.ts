import { Adventurer } from "../adventurers/Adventurer";
import { QuestDefinition } from "./QuestDefinition";
import { PlayerState } from "../PlayerState";
import { QuestInstance } from "./QuestInstance";
import type { CapabilityDefinition } from "../adventurers/CapabilityDefinition";
import { calculateCapability } from "../adventurers/calculateCapability";
import { CapabilitySnapshot } from "./CapabilitySnapshot";
import { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";
import { ClaimableReward } from "./ClaimableReward";

export function startQuest(
    adventurers: Adventurer[],
    questDefinition: QuestDefinition,
    playerState: PlayerState,
    capabilityDefinitions: CapabilityDefinition[],
    currentTime: number
): void {

    // Check for duplicate adventurers
    const adventurerIds = adventurers.map(a => a.id);
    const uniqueAdventurerIds = new Set(adventurerIds);
    if (uniqueAdventurerIds.size !== adventurerIds.length) {
        throw new Error(
            "Duplicate adventurer detected in the participants list.");
    }

    // Create a snapshot of the requirements at quest start
    const requirements = new Array<CapabilityRequirementDefinition>();
    for (const requirement of questDefinition.capabilityRequirements){
        requirements.push(new CapabilityRequirementDefinition (
            requirement.capabilityId,
            requirement.requiredValue
        ));
    }
    
    // Create a snapshot of each adventurer's capabilities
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

    const rewardSnapshots = new Array<ClaimableReward>();
        for (const reward of questDefinition.claimableRewards) {
            const claimableReward = new ClaimableReward(
                reward.id,
                reward.amount,
                reward.type
            )

            rewardSnapshots.push(claimableReward);
        }
    const adventurerExperienceReward = questDefinition.adventurerExperienceReward;
    
    const activeQuest = new QuestInstance(
        crypto.randomUUID(),
        questDefinition.id,
        adventurerIds,
        requirements,
        snapshots,
        currentTime,
        completesAt,
        rewardSnapshots,
        adventurerExperienceReward
    );

    playerState.activeQuests.push(activeQuest);
}