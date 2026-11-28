import type { CapabilitySnapshot } from "./CapabilitySnapshot";

export class ActiveQuest {
    questDefinitionId: string;
    adventurerIds: string[];
    capabilitySnapshots: CapabilitySnapshot[];

    constructor(
        questDefinitionId: string,
        adventurerIds: string[],
        capabilitySnapshots: CapabilitySnapshot[]
    ) {
        this.questDefinitionId = questDefinitionId;
        this.adventurerIds = adventurerIds;
        this.capabilitySnapshots = capabilitySnapshots;
    }
}