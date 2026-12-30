import { Types } from "mongoose";
import { OrganizationModel } from "../../models/organization.models.js";
import type { IOrganization } from "../../types/organization.types.js";
import type { CreateOrganizationInput, IOrganizationRepository } from "../interface/organization.repository.interface.js";







export class OrganizationRepository implements IOrganizationRepository {
    async create(organizationData: CreateOrganizationInput): Promise<IOrganization> {
        const organization = await OrganizationModel.create(organizationData)

        return organization
    }

    async findBySlug(slug: string): Promise<IOrganization | null> {
        const organization = await OrganizationModel.findOne({slug:slug.toLowerCase().trim()});

        return organization
    }

    async markAsDeprovisioned(organizationId: Types.ObjectId): Promise<void> {
        await OrganizationModel.updateOne({_id:organizationId,},{$set:{status:"deprovisioned"}})
    }
}