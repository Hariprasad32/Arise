import { Types } from "mongoose";
import { IAuthToken } from "../../types/auth-token.types.js";
import { AuthTokenModel } from "../../models/auth-token.models.js";




export type CreateAuthTokenInput = Omit<IAuthToken,"_id"> ;

export class AuthTokenRepository {
    async create(data:CreateAuthTokenInput):Promise <IAuthToken> {
        return AuthTokenModel.create(data)
    }

    async findValidRefreshToken(userId:Types.ObjectId,tokenHash:string):Promise<IAuthToken|null> {
        return AuthTokenModel.findOne({userId,type:"refresh",tokenHash,usedAt:null,expiresAt:{$gt:new Date()}})
    }

    async consumeValidRefreshToken(userId:Types.ObjectId,tokenHash:string): Promise<IAuthToken | null> {
        return AuthTokenModel.findOneAndUpdate({
            userId,
            type:"refresh",
            tokenHash,
            usedAt:null,
            expiresAt:{$gt:new Date()}
        },
        {$set:{usedAt:new Date()}},
        {new:true}
      )
    }
}