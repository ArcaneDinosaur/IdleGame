import type { WoodcuttingAction } from "./activities/woodcutting/WoodcuttingAction";
import { QuestInstance } from "./quests/QuestInstance";
import type { ResourceState } from "./resources/ResourceState";

export class PlayerState {
    activeQuests: QuestInstance[] = [];
    completedQuests: QuestInstance[] = [];
    activeWoodcuttingAction: WoodcuttingAction | undefined;
    woodcuttingLevel: number = 1;
    resources: ResourceState[] = [];
}