import type { PlayerState } from "../../PlayerState";
import type { TreeDefinition } from "./TreeDefinition";
import { WoodcuttingAction } from "./WoodcuttingAction";

export function startWoodcutting(
    playerState: PlayerState,
    treeDefinition: TreeDefinition
): void {
    if (playerState.woodcuttingLevel <
        treeDefinition.requiredWoodcuttingLevel)
    {
        return;
    }

    const woodcuttingAction = new WoodcuttingAction(
        treeDefinition.id
    );

    playerState.activeWoodcuttingAction = woodcuttingAction;
}