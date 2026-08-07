"use client"

import { useState } from 'react'
import { UpdateEmailForm } from './UpdateEmailForm'
import { UpdateEmailConfiirmationForm } from './UpdateEmailConfiirmationForm'

export const UpdateEmailHandle = ({ email }: { email: string }) => {
    const [showTokenForm, setShowTokenForm] = useState(false)

    return (
        <>
            {!showTokenForm ? (
                <UpdateEmailForm email={email} setShowTokenForm={setShowTokenForm}/>
            ) : (
                <UpdateEmailConfiirmationForm setShowTokenForm={setShowTokenForm}/>
            )}
        </>
    )
}
