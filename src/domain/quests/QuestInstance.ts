import type { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";
import type { CapabilitySnapshot } from "./CapabilitySnapshot";
import type { ClaimableReward } from "./ClaimableReward";
import type { QuestOutcome } from "./QuestOutcome";

export class QuestInstance {
    id: string;
    questDefinitionId: string;
    adventurerIds: string[];
    capabilityRequirements: CapabilityRequirementDefinition[];
    capabilitySnapshots: CapabilitySnapshot[];
    startedAt: number;
    completesAt: number;
    questOutcome: QuestOutcome | undefined;
    claimableRewards: ClaimableReward[];
    rewardsClaimed: boolean = false;
    adventurerExperienceReward: number;

    constructor(
        id: string,
        questDefinitionId: string,
        adventurerIds: string[],
        capabilityRequirements: CapabilityRequirementDefinition[],
        capabilitySnapshots: CapabilitySnapshot[],
        startedAt: number,
        completesAt: number,
        claimableRewards: ClaimableReward[],
        adventurerExperienceReward: number
    ) {
        this.id = id;
        this.questDefinitionId = questDefinitionId;
        this.adventurerIds = adventurerIds;
        this.capabilityRequirements = capabilityRequirements;
        this.capabilitySnapshots = capabilitySnapshots;
        this.startedAt = startedAt;
        this.completesAt = completesAt;
        this.claimableRewards = claimableRewards;
        this.adventurerExperienceReward = adventurerExperienceReward;
    }
}