import type { PlayerState } from "../PlayerState";
import { ResourceState } from "./ResourceState";

export function addResource(
    playerState: PlayerState,
    resourceDefinitionId: string,
    amount: number
): void {
    const resourceState = new ResourceState (
        resourceDefinitionId
    );
    
    resourceState.amount += amount;

    playerState.resources.push(resourceState);
}
