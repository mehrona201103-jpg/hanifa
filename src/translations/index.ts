import { en, type Dictionary } from './en'
import { ru } from './ru'
import { tj } from './tj'
export const languages = ['ru', 'tj', 'en'] as const
export type Lang = (typeof languages)[number]
export const dictionaries = { en, ru, tj }
export type T = Dictionary
