import { CreationAttributes } from "sequelize"
import WorkExperience from "../../../models/user/candidate/WorkExperience"
import Candidate from "../../../models/user/candidate/Candidate"
import ExperienceProject from "../../../models/user/candidate/ExperienceProject"

export const workExperienceRepository = {

    async createWorkExperience(data: CreationAttributes<WorkExperience>) {
        return WorkExperience.create(data)
    },

    async findById(id: WorkExperience['id']) {
        return WorkExperience.findByPk(id)
    },

    async getWorkExperiencesQuery(candidateId: Candidate['id']) { //type
        return WorkExperience.findAll({
            where: { candidateId },
            order: [['id', 'ASC']],
            attributes: {
                exclude: ["createdAt", "updatedAt"]
            },
            include: [
                {
                    model: ExperienceProject,
                    order: [['id', 'ASC']],
                    attributes: {
                        exclude: ["createdAt", "updatedAt"]
                    }
                }
            ]
        })
    },

    async createExperienceProject(data: CreationAttributes<ExperienceProject>) {
        return ExperienceProject.create(data)
    },

    async findExperienceProjectById(id: ExperienceProject['id']) {
        return ExperienceProject.findByPk(id)
    },
}
