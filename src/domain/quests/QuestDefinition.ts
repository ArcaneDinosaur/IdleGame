export class QuestDefinition {
    id: string;
    durationMs: number;

    constructor(
        id: string,
        durationMs: number
    ) {
        this.id = id;
        this.durationMs = durationMs;
    }
}