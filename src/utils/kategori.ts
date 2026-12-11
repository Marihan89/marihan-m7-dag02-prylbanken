// Bonus · Record<Kategori, string>: ett objekt med EN nyckel för varje kategori.
// UPPGIFT: Fyll i en kort beskrivning för varje kategori. TypeScript klagar om du glömmer en.
import type { Kategori } from '../types.ts'

export const kategoriBeskrivning: Record<Kategori, string> = {
    Verktyg: 'Category of Verktyg',
    Sport: 'Category of Sport',
    Fest: 'Category of Fest',
    Trädgård: 'Category of Trädgård',
    Teknik: 'Category of Teknik'
}

// UPPGIFT: returnera beskrivningen för kategorin
export function beskrivKategori(kategori: Kategori): string {
    void kategori
    return kategori
        ? kategoriBeskrivning[kategori]
        : 'Please Enter a valid category'
}
