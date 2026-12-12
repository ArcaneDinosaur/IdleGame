import { expect, test } from "vitest";
import { ClaimableReward } from "./ClaimableReward";
// Import whatever represents the reward type.
import { ClaimableType } from "./ClaimableType";

test("ClaimableReward_whenCreated_retainsResourceRewardData", () => {
    // Arrange & Act
    const reward = new ClaimableReward(
        // resource ID
        // amount
        // reward type
        "guild-supplies",
        10,
        ClaimableType.Resource
    );

    // Assert
    // Prove the resource ID was retained.
    expect(
        reward.id
    ).toBe("guild-supplies");

    // Prove the amount was retained.
    expect(
        reward.amount
    ).toBe(10);

    // Prove this is a Resource reward.
    expect(
        reward.type
    ).toBe(ClaimableType.Resource);
});