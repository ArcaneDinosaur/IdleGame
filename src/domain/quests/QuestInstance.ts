import type { CapabilitySnapshot } from "./CapabilitySnapshot";

export class QuestInstance {
    questDefinitionId: string;
    adventurerIds: string[];
    capabilitySnapshots: CapabilitySnapshot[];
    startedAt: number;
    completesAt: number;

    constructor(
        questDefinitionId: string,
        adventurerIds: string[],
        capabilitySnapshots: CapabilitySnapshot[],
        startedAt: number,
        completesAt: number
    ) {
        this.questDefinitionId = questDefinitionId;
        this.adventurerIds = adventurerIds;
        this.capabilitySnapshots = capabilitySnapshots;
        this.startedAt = startedAt;
        this.completesAt = completesAt;
    }
}