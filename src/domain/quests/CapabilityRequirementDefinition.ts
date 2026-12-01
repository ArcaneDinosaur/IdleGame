export class CapabilityRequirementDefinition {
    capabilityId: string;
    requiredValue: number;

    constructor(
        capabilityId: string,
        requiredValue: number
    ) {
        this.capabilityId = capabilityId;
        this.requiredValue = requiredValue;
    }
}