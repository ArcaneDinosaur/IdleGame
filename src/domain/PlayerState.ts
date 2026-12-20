import type { WoodcuttingAction } from "./activities/woodcutting/WoodcuttingAction";
import type { Adventurer } from "./adventurers/Adventurer";
import { QuestInstance } from "./quests/QuestInstance";
import type { ResourceState } from "./resources/ResourceState";

export class PlayerState {
    adventurers: Adventurer[] = [];
    activeQuests: QuestInstance[] = [];
    completedQuests: QuestInstance[] = [];
    activeWoodcuttingAction: WoodcuttingAction | undefined;
    woodcuttingLevel: number = 1;
    resources: ResourceState[] = [];
}