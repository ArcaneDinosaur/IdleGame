import type { ClaimableType } from "./ClaimableType";

export class ClaimableReward {
    id: string;
    amount: number;
    type: ClaimableType;

    constructor (
        id: string,
        amount: number,
        type: ClaimableType,
    ) {
        this.id = id;
        this.amount = amount;
        this.type = type;
    }
}