import { Types } from "mongoose";
import { IOrganization } from "../../types/organization.types.js";





export type CreateOrganizationInput = Pick<IOrganization,"name"|"slug"> & Partial<Omit<IOrganization,"_id"|"createdAt"|"name"|"slug">>



export interface IOrganizationRepository {
    create(organizationData:CreateOrganizationInput):Promise<IOrganization>

    findBySlug(slug: string): Promise<IOrganization|null>
    markAsDeprovisioned(organizationId:Types.ObjectId):Promise<void>

}