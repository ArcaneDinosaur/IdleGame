export class CapabilitySnapshot {
    adventurerId: string;
    capabilities: Record<string, number>;

    constructor(
        adventurerId: string,
        capabilities: Record<string, number>
    ) {
        this.adventurerId = adventurerId;
        this.capabilities = capabilities;
    }
}