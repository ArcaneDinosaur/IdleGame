export class LevelMilestoneDefinition {
    targetLevel: number;
    totalExperienceRequired: number;

    constructor (
        targetLevel: number,
        totalExperienceRequired: number
    ) {
        this.targetLevel = targetLevel;
        this.totalExperienceRequired = totalExperienceRequired;
    }
}