export class ActiveQuest {
    questDefinitionId: string;
    adventurerIds: string[];

    constructor(questDefinitionId: string, adventurerIds: string[]) {
        this.questDefinitionId = questDefinitionId;
        this.adventurerIds = adventurerIds;
    }
}