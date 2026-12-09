export class TreeDefinition {
    id: string;
    name: string;
    locationId: string;
    requiredWoodcuttingLevel: number

    constructor(
        id: string,
        name: string,
        locationId: string,
        requiredWoodcuttingLevel: number
    ) {
        this.id = id;
        this.name = name;
        this.locationId = locationId;
        this.requiredWoodcuttingLevel = requiredWoodcuttingLevel;
    }
}