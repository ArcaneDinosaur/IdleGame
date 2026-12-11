export class ResourceState {
    resourceDefinitionId: string;
    amount: number = 0;
    totalEarned: number = 0;

    constructor (
        resourceDefinitionId: string
    ) {
        this.resourceDefinitionId = resourceDefinitionId;
    }
}