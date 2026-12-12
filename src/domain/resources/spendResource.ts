import type { PlayerState } from "../PlayerState";

export function spendResource(
    playerState: PlayerState,
    resourceDefinitionId: string,
    amount: number
): void {
    const resource = 
        playerState.resources.find(
            r => r.resourceDefinitionId === resourceDefinitionId
        );

    if (!resource) {
        throw new Error(
            `Resource ${resourceDefinitionId} is not owned.`
        );
    }

    if (amount > resource.amount) {
        throw new Error(
            `Insufficient amount of resource ${resourceDefinitionId}.`
        );
    }
    
    resource.amount -= amount;
}
