import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { PublicationForm, PublicationFormSchema } from "@/schemas/publication/publication.form.schema";

export const usePublicationForm = ({ defaultValues }: { defaultValues?: PublicationForm }) => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(PublicationFormSchema),
        shouldUnregister: true,
        defaultValues
    })

    return {
        form: {
            register,
            handleSubmit,
            errors,
            reset
        }
    }
}
