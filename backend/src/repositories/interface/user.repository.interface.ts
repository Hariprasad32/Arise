import { Types } from "mongoose";
import { IUser } from "../../types/user.types.js";



export interface IUserRepository {
    create(userData:Omit<IUser,"_id"|"createdAt">): Promise<IUser> ;


    findById( orgId:Types.ObjectId, userId:Types.ObjectId): Promise<IUser|null> ;
    findByEmail( orgId:Types.ObjectId ,email:string): Promise<IUser|null> ;
}