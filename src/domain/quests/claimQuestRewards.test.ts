import { expect, test } from "vitest";
import { PlayerState } from "../PlayerState";
import { QuestInstance } from "./QuestInstance";
import { ClaimableReward } from "./ClaimableReward";
import { ClaimableType } from "./ClaimableType";
import { QuestOutcome } from "./QuestOutcome";
import { claimQuestRewards } from "./claimQuestRewards";

test("claimQuestRewards_whenSuccessfulQuestHasResourceReward_addsResource",
    () => {
    // Arrange
    const playerState = new PlayerState();

    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    const completedQuest = new QuestInstance(
        // Supply the unique ID for this quest instance.
        "clear-the-cellar-run-1",
        "clear-the-cellar",
        [],
        [],
        [],
        0,
        0,
        [reward],
        0
    );

    completedQuest.questOutcome = QuestOutcome.Success;

    playerState.completedQuests.push(
        completedQuest
    );

    // Act
    claimQuestRewards(
        // What state does claiming need?
        playerState,
        // Identify which completed quest should have
        // its rewards claimed.
        completedQuest.id
    );

    // Assert
    // Prove exactly one ResourceState was created.
    expect(
        playerState.resources
    ).toHaveLength(1);

    // Retrieve that ResourceState.
    const resourceState = playerState.resources[0];
    
    // Prove it represents "guild-supplies".
    expect(
        resourceState.resourceDefinitionId
    ).toBe(
        "guild-supplies"
    );

    // Prove its amount is 10.
    expect(
        resourceState.amount
    ).toBe(10);
});

test("claimQuestRewards_whenCompletedQuestDoesNotExist_throws", () => {
    // Arrange
    const playerState = new PlayerState();

    const missingQuestId = "missing-quest-instance";

    // Act & Assert
    expect(
        () => claimQuestRewards(
            playerState,
            missingQuestId
        )
    ).toThrow(
        // Expect a meaningful domain error for the missing quest.
        "Completed quest missing-quest-instance was not found."
    );
});

test("claimQuestRewards_whenQuestFailed_throwsWithoutGrantingRewards",
    () => {
    // Arrange
    const playerState = new PlayerState();

    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    const completedQuest = new QuestInstance(
        "failed-quest-run-1",
        "clear-the-cellar",
        [],
        [],
        [],
        0,
        0,
        [reward],
        0
    );

    completedQuest.questOutcome = QuestOutcome.Failure;

    playerState.completedQuests.push(
        completedQuest
    );

    // Act & Assert
    // Attempt to claim completedQuest.id
    // and prove that it throws.
    expect(
        () => claimQuestRewards(
        playerState,
        completedQuest.id
    )).toThrow(
        "Cannot claim rewards for a failed quest."
    );

    // Prove no resource reward was granted.
    expect(
        playerState.resources
    ).toHaveLength(0);
});

test("claimQuestRewards_whenClaimSucceeds_marksRewardsClaimed", () => {
    // Arrange
    const playerState = new PlayerState();

    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    const completedQuest = new QuestInstance(
        "successful-quest-run-1",
        "clear-the-cellar",
        [],
        [],
        [],
        0,
        0,
        [reward],
        0
    );

    completedQuest.questOutcome = QuestOutcome.Success;

    playerState.completedQuests.push(
        completedQuest
    );

    // Establish the precondition explicitly.
    expect(
        completedQuest.rewardsClaimed
    ).toBe(false);

    // Act
    claimQuestRewards(
        playerState,
        completedQuest.id
    );

    // Assert
    // Prove this completed quest's rewards
    // are now marked as claimed.
    expect(
        completedQuest.rewardsClaimed
    ).toBe(true);
});

test("claimQuestRewards_whenRewardsAlreadyClaimed_throwsWithoutGrantingAgain", () => {
    // Arrange
    const playerState = new PlayerState();

    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    const completedQuest = new QuestInstance(
        "successful-quest-run-1",
        "clear-the-cellar",
        [],
        [],
        [],
        0,
        0,
        [reward],
        0
    );

    completedQuest.questOutcome = QuestOutcome.Success;

    playerState.completedQuests.push(
        completedQuest
    );

    // Act
    claimQuestRewards(
        playerState,
        completedQuest.id
    );

    // Assert
    // Ensure claimQuestRewards throws if completedQuest's
    // rewardsClaimed is true
    expect(
        () => claimQuestRewards(
            playerState,
            completedQuest.id
        )
    ).toThrow(
        "Rewards for quest successful-quest-run-1 can't be claimed more than once."
    )

    // Prove resource amount did not chage after
    // the first time rewards were claimed
    expect(
        playerState.resources[0].amount
    ).toBe(10);
});

test("claimQuestRewards_whenQuestOutcomeIsUnset_throwsWithoutGrantingRewards",
    () => {
    // Arrange
    const playerState = new PlayerState();

    const reward = new ClaimableReward(
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    const completedQuest = new QuestInstance(
        "unset-outcome-quest-run-1",
        "clear-the-cellar",
        [],
        [],
        [],
        0,
        0,
        [reward],
        0
    );

    // Deliberately do NOT set questOutcome.

    playerState.completedQuests.push(
        completedQuest
    );

    // Act & Assert
    expect(
        () => claimQuestRewards(
            playerState,
            completedQuest.id
        )
    ).toThrow(
        // Expected domain error.
        "Cannot claim rewards before quest outcome is determined."
    );

    // Invariant:
    // An invalid claim must not mutate reward state.
    expect(
        playerState.resources
    ).toHaveLength(0);
});
