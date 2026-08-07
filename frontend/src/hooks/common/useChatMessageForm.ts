import { ActionState, ChatMessageForm, ChatMessageFormSchema } from '@/schemas/common/common.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'

export const useChatMessageForm = ({ onSubmit }: { onSubmit: (data: ChatMessageForm) => Promise<ActionState | undefined> }) => {
    const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<ChatMessageForm>({
        resolver: zodResolver(ChatMessageFormSchema)
    })

    const content = watch("content")

    const submit = async (data: ChatMessageForm) => {
        await onSubmit(data)
        reset()
    }

    return {
        register,
        handleSubmit: handleSubmit(submit),
        content,
        errors,
    }
}