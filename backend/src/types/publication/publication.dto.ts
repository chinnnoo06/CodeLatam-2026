export type PublicationDto = {
    content: string,
    hideLikes?: boolean,
    hideComments?: boolean
}
export type FeedCursorQueryParams = {
    followingCursorId?: number
    followingCursorBucket?: number
    notFollowingCursorId?: number
    notFollowingCursorBucket?: number
}