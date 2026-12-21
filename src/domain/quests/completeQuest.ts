import type { AdventurerProgressionDefinition } from "../adventurers/AdventurerProgressionDefinition";
import type { PlayerState } from "../PlayerState";
import type { QuestInstance } from "./QuestInstance";
import { QuestOutcome } from "./QuestOutcome";

export function completeQuest(
    playerState: PlayerState,
    activeQuest: QuestInstance,
    currentTime: number,
    progression: AdventurerProgressionDefinition
): void {
    if (!playerState.activeQuests.some(
        quest =>
            quest === activeQuest)) {
        throw new Error(
            "Quest is not in the list of active quests."
        )
    }
    
    if (currentTime < activeQuest.completesAt) {
        throw new Error(
            "Quest cannot be completed before its completion time."
        );
    }

    let allRequirementsMet = true;
    for (const requirement of activeQuest.capabilityRequirements) {
        let partyCapabilityTotal = 0;

        for (const snapshot of activeQuest.capabilitySnapshots) {
            partyCapabilityTotal +=
                snapshot.capabilities[requirement.capabilityId];
        }

        if (partyCapabilityTotal < requirement.requiredValue) {
            allRequirementsMet = false;
        }
    }

    activeQuest.questOutcome = allRequirementsMet
        ? QuestOutcome.Success
        : QuestOutcome.Failure ;

    playerState.activeQuests =
        playerState.activeQuests.filter(
            (quest) => quest !== activeQuest);
    playerState.completedQuests.push(activeQuest);
}