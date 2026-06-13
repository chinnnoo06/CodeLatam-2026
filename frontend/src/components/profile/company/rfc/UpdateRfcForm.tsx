"use client"

import { updateRfc } from "@/actions/company/update-rfc.action"
import { useFormStatus } from "@/hooks/form/useFormStatus"
import { UpdateRfcForm as TUpdateRfcForm, UpdateRfcFormSchema } from "@/schemas/company/company.form.schema"
import { primaryButton } from "@/utils/styles/button"
import { input, label } from "@/utils/styles/form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-toastify"

export const UpdateRfcForm = () => {
  const router = useRouter()

  const [fileName, setFileName] = useState("")

  const { register, handleSubmit, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(UpdateRfcFormSchema)
  })

  const { loading, startLoading, stopLoading } = useFormStatus()

  const onSubmit = async (data: TUpdateRfcForm) => {
    startLoading()
    const res = await updateRfc(data)
    stopLoading()

    if (res.error) toast.error(res.error)

    if (res.success) {
      toast.success(res.success, { className: "toast-success" })
      setFileName('')
      router.refresh()
    }
  }

  return (
    <div className="flex flex-col">
      <form className='space-y-5' noValidate onSubmit={handleSubmit(onSubmit)}>
        <div className="space-y-5">

          <div className="form-group">
            <label htmlFor="rfc" className={label}>RFC <span className="font-light text-red-500 text-sm">*</span></label>
            <input type="text" id="rfc" placeholder="Escriba el RFC" {...register("rfc")} className={input} />
            {errors.rfc && <p className="text-red-500 text-sm mt-1">{errors.rfc.message}</p>}
          </div>

          <div className="form-group">
            <label htmlFor="proofOfTaxStatus" className={label}>Constancia de situación fiscal <span className="font-light text-red-500 text-sm">*</span></label>
            <input
              type="file"
              accept=".pdf"
              className={input}
              onChange={(e) => {

                const file = e.target.files?.[0]

                if (!file) return

                setFileName(file.name)

                setValue("proofOfTaxStatus", file, {
                  shouldValidate: true
                })

              }}
            />
            {fileName && (
              <p className="text-sm text-gray-700 mt-1">Archivo seleccionado: {fileName}</p>
            )}

            {errors.proofOfTaxStatus && <p className="text-red-500 text-sm mt-1">{errors.proofOfTaxStatus.message}</p>}
          </div>
        </div>

        <div className='flex justify-center'>
          <button
            className={primaryButton}
            type="submit"
          >
            {loading ? 'Cargando...' : 'Actualizar Datos'}
          </button>
        </div>
      </form>

    </div>
  )
}
