import { verifySession } from '@/services/server/auth/dal';
import React from 'react'

export default async function myJobslayout({
    children
}: Readonly<{
    children: React.ReactNode;
}>) {
    await verifySession("candidate")

    return children
}
