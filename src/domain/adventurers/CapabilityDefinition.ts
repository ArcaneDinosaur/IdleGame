export class CapabilityDefinition {
    id: string;
    dexterityWeight: number;
    intelligenceWeight: number;
    strengthWeight: number;
    vitalityWeight: number;

    constructor(
        id: string,
        dexterityWeight: number,
        intelligenceWeight: number,
        strengthWeight: number,
        vitalityWeight: number
    ) {
        this.id = id;
        this.dexterityWeight = dexterityWeight;
        this.intelligenceWeight = intelligenceWeight;
        this.strengthWeight = strengthWeight;
        this.vitalityWeight = vitalityWeight;
    }
}