import { VacancyAddPageWrapper } from '@/components/vacancy/add/VacancyAddPageWrapper'
import { getCatalogVacancyFormService } from '@/services/server/catalog.service'

export default async function NewVacancyPageModal() {
    const catalogForm = await getCatalogVacancyFormService()

    return <VacancyAddPageWrapper variant="modal" catalogForm={catalogForm} />
}
