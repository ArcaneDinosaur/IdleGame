import type { CapabilityRequirementDefinition } from "./CapabilityRequirementDefinition";

export class QuestDefinition {
    id: string;
    durationMs: number;
    capabilityRequirements: CapabilityRequirementDefinition[];

    constructor(
        id: string,
        durationMs: number,
        capabilityRequirements: CapabilityRequirementDefinition[]
    ) {
        this.id = id;
        this.durationMs = durationMs;
        this.capabilityRequirements = capabilityRequirements;
    }
}