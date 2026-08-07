"use client"

import { Square2StackIcon } from '@heroicons/react/24/outline'
import { Spinner } from '../ui/Spinner'
import { useWindowInfiniteScroll } from '@/hooks/ui/useWindowInfiniteScroll'
import { PublicationInList } from '@/schemas/publication/publication.schema'
import { PublicationImages } from './details/PublicationImages'
import { Link } from '@/lib/I18n/navigation'

type PublicationsGridProps = {
    publications: PublicationInList[]
    fetchNextPage: () => Promise<any>
    hasNextPage: boolean
    isFetchingNextPage: boolean
}

export const PublicationsGrid = ({ publications, fetchNextPage, hasNextPage, isFetchingNextPage }: PublicationsGridProps) => {
    useWindowInfiniteScroll({ fetchNextPage, hasNextPage, isFetchingNextPage, itemsLength: publications.length })

    return (
        <div className={`flex flex-col min-h-[30vh] ${publications.length === 0 && 'justify-center'}`}>
            {publications.length === 0 ? (
                <div className="text-center py-20 text-[#262626]/75 text-sm lg:text-base">
                    No hay publicaciones todavía
                </div>
            ) : (
                <>
                    <div className='grid grid-cols-3 lg:grid-cols-4 gap-px w-full'>
                        {publications.map((publication) => (
                            <Link href={`/publication/${publication.publicId}`}
                                scroll={false}
                                key={publication.id}
                                className='relative w-full h-full overflow-hidden cursor-pointer group aspect-4/5'
                            >
                                {publication.imagesPublication[0] && (
                                    <>
                                        <PublicationImages imagesPublication={publication.imagesPublication.map(img => img.image)} isGrid={true} useBackendUrl={true} />

                                        {publication.imagesPublication.length > 1 && (
                                            <div className="absolute top-3 right-3 z-10 text-white">
                                                <Square2StackIcon className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-2" />
                                            </div>
                                        )}
                                    </>
                                )}
                            </Link>
                        ))}
                    </div>

                    {isFetchingNextPage && (
                        <div className='flex items-center justify-center h-[10vh]'>
                            <Spinner dotSize="w-2 h-2 lg:w-2.5 lg:h-2.5" />
                        </div>
                    )}
                </>
            )}

        </div>
    )
}