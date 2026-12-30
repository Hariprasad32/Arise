import { Types } from "mongoose"



export type AuthTokenType = |"email_verify"|"password_reset"|"refresh"


export interface IAuthToken {
    _id:Types.ObjectId;
    userId:Types.ObjectId;
    type:AuthTokenType;
    tokenHash:string;
    expiresAt:Date;
    usedAt:Date | null
}