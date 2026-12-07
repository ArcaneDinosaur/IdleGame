export class TreeDefinition {
    id: string;
    name: string;
    locationId: string;

    constructor(
        id: string,
        name: string,
        locationId: string
    ) {
        this.id = id;
        this.name = name;
        this.locationId = locationId;
    }
}