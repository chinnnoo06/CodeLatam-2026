import { SimpleStatus } from "../enums/commom.enum"

export type TokenDto = {
    token: string
}

export type EmailDto = {
    email: string
}

export type CursorPaginationQuery = {
  cursor?: string
}

export type CompositeCursorQuery = {
  cursorId?: string
  cursorScore?: string
}

export type CursorPaginationQWithSearchQuery = {
  cursor?: string
  search?: string
}

export type UpdateSimpleStatusDto = {
  status: SimpleStatus
}