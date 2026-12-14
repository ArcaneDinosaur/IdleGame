import type { PlayerState } from "../PlayerState";
import { addResource } from "../resources/addResource";
import { ClaimableType } from "./ClaimableType";
import { QuestOutcome } from "./QuestOutcome";

export function claimQuestRewards (
    playerState: PlayerState,
    completedQuestId: string
): void {
    const completedQuest = playerState.completedQuests.find(
        cq => cq.id === completedQuestId
    );
    if (!completedQuest) {
        throw new Error(
            `Completed quest ${completedQuestId} was not found.`
        );
    }
    if (completedQuest.questOutcome === undefined) {
        throw new Error(
            "Cannot claim rewards before quest outcome is determined."
        );
    }
    if (completedQuest.questOutcome === QuestOutcome.Failure) {
        throw new Error(
            "Cannot claim rewards for a failed quest."
        );
    }
    if (completedQuest.rewardsClaimed) {
        throw new Error(
            `Rewards for quest ${completedQuest.id} can't be claimed more than once.`
        );
    }

    for (const reward of completedQuest.claimableRewards) {
        if (reward.type === ClaimableType.Resource) {
            addResource(
                playerState,
                reward.id,
                reward.amount
            );
        }
    }

    completedQuest.rewardsClaimed = true;
}
