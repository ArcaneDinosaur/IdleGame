import type { PlayerState } from "../PlayerState";
import { ResourceState } from "./ResourceState";

export function addResource(
    playerState: PlayerState,
    resourceDefinitionId: string,
    amount: number
): void {
    let resource = 
        playerState.resources.find(
            r => r.resourceDefinitionId === resourceDefinitionId);

    if (!resource) {
        resource = new ResourceState (
            resourceDefinitionId
        );
        
        playerState.resources.push(resource);
    }
    
    resource.amount += amount;
    resource.totalEarned += amount;
}
