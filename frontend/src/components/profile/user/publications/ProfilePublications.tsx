"use client"

import { PublicationsGrid } from '@/components/publication/PublicationsGrid'
import { Spinner } from '@/components/ui/Spinner'
import { useGetProfilePublications } from '@/hooks/publication/useGetProfilePublications'

export const ProfilePublications = ({ publicId }: { publicId: string }) => {
  const { publications, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useGetProfilePublications({ publicId })

  return (
    <div className='w-full h-full'>
      {isLoading ? (
        <div className='flex items-center justify-center min-h-[30vh]'>
          <Spinner />
        </div>
      ) : (
        <>
          <PublicationsGrid
            publications={publications}
            fetchNextPage={fetchNextPage}
            hasNextPage={hasNextPage ?? false}
            isFetchingNextPage={isFetchingNextPage}
          />
        </>
      )}
    </div>
  )
}
