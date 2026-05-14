import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

type ListLike<T> =
  | T[]
  | {
      data?: T[]
      items?: T[]
      results?: T[]
    }
  | null
  | undefined

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function toArray<T>(value: ListLike<T>): T[] {
  if (Array.isArray(value)) return value
  if (Array.isArray(value?.data)) return value.data
  if (Array.isArray(value?.items)) return value.items
  if (Array.isArray(value?.results)) return value.results
  return []
}
