import type { AdventurerStats } from "./AdventurerStats";
import type { CapabilityDefinition } from "./CapabilityDefinition";

export function calculateCapability(
    stats: AdventurerStats,
    capabilityDefinition: CapabilityDefinition
): number {
    const capabilityValue = Math.floor(
        (stats.dexterity * capabilityDefinition.dexterityWeight) +
        (stats.intelligence * capabilityDefinition.intelligenceWeight) +
        (stats.strength * capabilityDefinition.strengthWeight) +
        (stats.vitality * capabilityDefinition.vitalityWeight)
    );

    return capabilityValue;
}