import "server-only"

import { mkdir, readFile, rename, writeFile } from "node:fs/promises"
import path from "node:path"
import { connection } from "next/server"
import { z } from "zod"

// Stands in for a database while the app has none: one JSON file per kind of
// thing, in `data/`. Only a feature's `repository.ts` may import this file.

const DATA_FOLDER = path.join(process.cwd(), "data")

// A real database takes a moment to answer. Waiting here too means loading
// states get built and seen from the first day.
const SIMULATED_DELAY_MS = process.env.NODE_ENV === "development" ? 300 : 0

type Row = { id: string }

export function createJsonStore<T extends Row>(name: string, schema: z.ZodType<T>) {
  const file = path.join(DATA_FOLDER, `${name}.json`)
  let lastWrite: Promise<unknown> = Promise.resolve()

  async function read(): Promise<T[]> {
    let text: string
    try {
      text = await readFile(file, "utf8")
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === "ENOENT") return []
      throw error
    }
    return z.array(schema).parse(JSON.parse(text))
  }

  // Writes go one at a time, so two quick saves can't overwrite each other, and
  // through a temporary file, so a crash can't leave half a file behind.
  function write<R>(change: (rows: T[]) => { rows: T[]; result: R }): Promise<R> {
    const next = lastWrite.then(async () => {
      await wait()
      const { rows, result } = change(await read())
      await mkdir(DATA_FOLDER, { recursive: true })
      await writeFile(`${file}.tmp`, JSON.stringify(z.array(schema).parse(rows), null, 2))
      await rename(`${file}.tmp`, file)
      return result
    })
    lastWrite = next.catch(() => undefined)
    return next
  }

  return {
    async list(): Promise<T[]> {
      await connection() // always read fresh data, never a copy saved at build time
      await wait()
      return read()
    },

    insert(row: T): Promise<T> {
      return write((rows) => ({ rows: [...rows, row], result: row }))
    },

    /** Returns the changed row, or null when no row has that id. */
    update(id: string, changes: Partial<Omit<T, "id">>): Promise<T | null> {
      return write((rows) => {
        const current = rows.find((row) => row.id === id)
        if (!current) return { rows, result: null }
        const updated = { ...current, ...changes }
        return { rows: rows.map((row) => (row.id === id ? updated : row)), result: updated }
      })
    },

    /** Returns false when no row had that id. */
    remove(id: string): Promise<boolean> {
      return write((rows) => {
        const kept = rows.filter((row) => row.id !== id)
        return { rows: kept, result: kept.length < rows.length }
      })
    },
  }
}

function wait() {
  return new Promise((resolve) => setTimeout(resolve, SIMULATED_DELAY_MS))
}
