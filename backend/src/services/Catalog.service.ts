import { catalogRepository } from "../repositories/Catalog.repository"

export class CatalogService {

    static getCatalogCandidateForm = async () => {
        const [sexes, states, workingMethods, workdayTypes, universities] = await Promise.all([
            catalogRepository.findAllSexes(),
            catalogRepository.findAllStates(),
            catalogRepository.findAllWorkingMethods(),
            catalogRepository.findAllWorkdayTypes(),
            catalogRepository.findAllUniversities()
        ])

        return { sexes, states, workingMethods, workdayTypes, universities }
    }

    static getCatalogCompanyForm = async () => {
        const [sectors, companySizes] = await Promise.all([
            catalogRepository.findAllSectors(),
            catalogRepository.findAllCompanySizes()
        ])

        return { sectors, companySizes }
    }

    static getTechnologies = async () => {
        return catalogRepository.findAllTechnologies()
    }

    static getCatalogVacancyForm = async () => {
        const [states, workingMethods, workdayTypes] = await Promise.all([
            catalogRepository.findAllStates(),
            catalogRepository.findAllWorkingMethods(),
            catalogRepository.findAllWorkdayTypes()
        ])

        return { states, workingMethods, workdayTypes }
    }


}