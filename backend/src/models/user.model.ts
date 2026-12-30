import { model, Schema } from "mongoose";
import type { IUser } from "../../../types/user.types.js";
import { ORGANIZATION_ROLE } from "../../../common/constants/roles.js";
import { USER_STATUS } from "../../../common/constants/user-status.js";



const userSchema = new Schema<IUser>(
    {
        orgId: {
            type: Schema.Types.ObjectId,
            ref: "Organization",
            required: true,
        },
        role: {
            type: String,
            enum: Object.values(ORGANIZATION_ROLE),
            required: true,
        },
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
        },
        phone: {
            type: String,
            trim: true,
        },
        passwordHash: {
            type: String,
            required: true,
            select: false,
        },
        avatarUrl: {
            type: String,
            trim: true,
        },
        status: {
            type: String,
            enum: Object.values(USER_STATUS),
            required: true,
        },
        notificationPrefs: {
            type: Schema.Types.Mixed,
            default: () => ({}),
        },
        emailVerifiedAt: { type: Date, default: null },
        termsAcceptedAt: { type: Date, default: null },
        lastActiveAt: { type: Date, default: null },
    },
    {
        collection: "users",
        timestamps: { createdAt: true, updatedAt: false },
        versionKey: false,
    },
);

userSchema.index({ orgId: 1, email: 1 }, { unique: true });

export const UserModel = model<IUser>("User", userSchema);
