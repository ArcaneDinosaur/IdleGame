import { QuestInstance } from "./quests/QuestInstance";

export class PlayerState {
    activeQuests: QuestInstance[] = [];
    completedQuests: QuestInstance[] = [];
}