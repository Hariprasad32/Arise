import { model, Model, Schema, Types } from "mongoose";
import { IAuthToken } from "../types/auth-token.types.js";




const AuthTokenSchema = new Schema<IAuthToken>(
    {
        userId:{type:Schema.Types.ObjectId,ref:"user",required:true},
        type:{type:String,enum:["email_verify","password_reset","refresh"],required:true},
        tokenHash:{type:String,required:true},
        expiresAt:{type:Date,required:true},
        usedAt:{type:Date,default:null},
    },
    {
        collection:"auth_tokens",
        versionKey:false
    }
);



AuthTokenSchema.index({userId:1,type:1});
AuthTokenSchema.index({expiresAt:1},{expireAfterSeconds:0})


export const AuthTokenModel = model<IAuthToken>("Auth_Token",AuthTokenSchema)