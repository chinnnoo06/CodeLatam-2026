import { CursorPaginationQueryParams } from "../common/common.dto"

export type UserNameDto = {
    userName: string
}

export type UpdatePasswordDto = {
    actualPassword: string
    newPassword: string
}

export type SearchUsersQueryParams = CursorPaginationQueryParams & {
    search: string
}