// catalog.repository.ts
import CompanySize from "../models/catalog/CompanySize"
import Sector from "../models/catalog/Sector"
import Sex from "../models/catalog/Sex"
import State from "../models/catalog/State"
import Technology from "../models/catalog/Technology"
import University from "../models/catalog/University"
import WorkdayType from "../models/catalog/WorkdayType"
import WorkingMethod from "../models/catalog/WorkingMethod"

export const catalogRepository = {

    async findAllSexes() {
        return Sex.findAll()
    },

    async findAllStates() {
        return State.findAll()
    },

    async findAllWorkingMethods() {
        return WorkingMethod.findAll()
    },

    async findAllWorkdayTypes() {
        return WorkdayType.findAll()
    },

    async findAllUniversities() {
        return University.findAll()
    },

    async findAllSectors() {
        return Sector.findAll()
    },

    async findAllCompanySizes() {
        return CompanySize.findAll()
    },

    async findAllTechnologies() {
        return Technology.findAll()
    },

    async findUniversityById(id: University['id']) {
        return University.findByPk(id)
    },

    async findStateById(id: State['id']) {
        return State.findByPk(id)
    },

    async findSexById(id: Sex['id']) {
        return Sex.findByPk(id)
    },

    async findWorkingMethodById(id: WorkingMethod['id']) {
        return WorkingMethod.findByPk(id)
    },

    async findWorkdayTypeById(id: WorkdayType['id']) {
        return WorkdayType.findByPk(id)
    },

    async findSectorById(id: Sector['id']) {
        return Sector.findByPk(id)
    },

    async findCompanySizeById(id: CompanySize['id']) {
        return CompanySize.findByPk(id)
    },

    async findTechnologiesByIds(ids: number[]) {
        return Technology.findAll({ where: { id: ids } })
    }
}