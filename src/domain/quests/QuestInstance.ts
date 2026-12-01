import type { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";
import type { CapabilitySnapshot } from "./CapabilitySnapshot";
import type { QuestOutcome } from "./QuestOutcome";

export class QuestInstance {
    questDefinitionId: string;
    adventurerIds: string[];
    capabilityRequirements: CapabilityRequirementDefinition[];
    capabilitySnapshots: CapabilitySnapshot[];
    startedAt: number;
    completesAt: number;
    questOutcome: QuestOutcome | undefined;

    constructor(
        questDefinitionId: string,
        adventurerIds: string[],
        capabilityRequirements: CapabilityRequirementDefinition[],
        capabilitySnapshots: CapabilitySnapshot[],
        startedAt: number,
        completesAt: number
    ) {
        this.questDefinitionId = questDefinitionId;
        this.adventurerIds = adventurerIds;
        this.capabilityRequirements = capabilityRequirements;
        this.capabilitySnapshots = capabilitySnapshots;
        this.startedAt = startedAt;
        this.completesAt = completesAt;
    }
}