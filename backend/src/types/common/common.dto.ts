import { SimpleStatus } from "../enums/commom.enum"

export type TokenDto = {
    token: string
}

export type EmailDto = {
    email: string
}

export type CursorPaginationQueryParams = {
  cursor?: string
}

export type CompositeCursorQueryParams = {
  cursorId?: string
  cursorScore?: string
}

export type CursorPaginationQWithSearchQueryParams = {
  cursor?: string
  search?: string
}

export type OffsetPaginationQueryParams = {
  page?: string
}

export type SearchQueryParams = {
  search?: string
}

export type UpdateSimpleStatusDto = {
  status: SimpleStatus
}

export type MessageDto = {
  content: string
}