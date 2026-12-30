import { Types } from "mongoose";
import { UserModel } from "../../models/user.model.js";
import { IUser } from "../../types/user.types.js";
import { IUserRepository } from "../interface/user.repository.interface.js";





export class UserRepository implements IUserRepository {
    async create(userData: Omit<IUser, "_id" | "createdAt">): Promise<IUser> {
        const user = await UserModel.create(userData);

        return user;
    }

    async findById(orgId: Types.ObjectId, userId: Types.ObjectId): Promise<IUser | null> {
        const user = await UserModel.findOne({ _id: userId, orgId }) ;

        return user;
    }

    async findByEmail(orgId: Types.ObjectId, email: string): Promise<IUser | null> {
        const user = await UserModel.findOne({ orgId, email: email.toLowerCase().trim() })
            .select("+passwordHash") ;

        return user;
    }
}
