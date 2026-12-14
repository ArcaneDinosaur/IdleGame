import type { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";
import type { ClaimableReward } from "./ClaimableReward";

export class QuestDefinition {
    id: string;
    durationMs: number;
    capabilityRequirements: CapabilityRequirementDefinition[];
    claimableRewards: ClaimableReward[];

    constructor(
        id: string,
        durationMs: number,
        capabilityRequirements: CapabilityRequirementDefinition[],
        claimableRewards: ClaimableReward[]
    ) {
        this.id = id;
        this.durationMs = durationMs;
        this.capabilityRequirements = capabilityRequirements;
        this.claimableRewards = claimableRewards;
    }
}