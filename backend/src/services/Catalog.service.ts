import CompanySize from "../models/CompanySize"
import Sector from "../models/Sector"
import Sex from "../models/Sex"
import State from "../models/State"
import Technology from "../models/Technology"
import University from "../models/University"
import WorkdayType from "../models/WorkdayType"
import WorkingMethod from "../models/WorkingMethod"

export class CatalogService {

    static getCatalogCandidateFormService = async () => {
        const sexes = await Sex.findAll()

        const states = await State.findAll()

        const workingMethods = await WorkingMethod.findAll()

        const workdayTypes = await WorkdayType.findAll()

        const universities = await University.findAll()

        return {
            sexes,
            states,
            workingMethods,
            workdayTypes,
            universities
        }
    }

    static getCatalogCompanyFormService = async () => {
        const sectors = await Sector.findAll()

        const companySizes = await CompanySize.findAll()

        return {
            sectors,
            companySizes
        }
    }

    static getTechnologiesService = async () => {
        return await Technology.findAll()
    }

    static getCatalogVacancyFormService = async () => {
        const states = await State.findAll()

        const workingMethods = await WorkingMethod.findAll()

        const workdayTypes = await WorkdayType.findAll()

        return {
            states,
            workingMethods,
            workdayTypes
        }
    }


}