import { SearchVacanciesForm } from "@/components/jobs/search/SearchVacanciesForm";
import { getCatalogVacancyFormService } from "@/services/server/catalog.service";

export default async function SearchJobsPage() {
    const catalogForm = await getCatalogVacancyFormService()

    return <SearchVacanciesForm catalogForm={catalogForm} />
}