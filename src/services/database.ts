import { Capacitor } from '@capacitor/core'
import { CapacitorSQLite, SQLiteConnection } from '@capacitor-community/sqlite'

export interface User { uname: string; fname: string; pass: string }
const sqlite = new SQLiteConnection(CapacitorSQLite)
let db: any = null

export async function initDatabase(): Promise<User> {
  if (Capacitor.isNativePlatform()) {
    try {
      db = await sqlite.createConnection('ip', false, 'no-encryption', 1, false)
      await db.open()
      await db.execute('CREATE TABLE IF NOT EXISTS Users (uname TEXT, fname TEXT, pass TEXT)')
      const rows = await db.query('SELECT * FROM Users')
      if (!rows.values?.length) {
        await db.run('INSERT INTO Users (uname, fname, pass) VALUES (?, ?, ?)', ['user1', 'User 1', 'pass1'])
        return { uname: 'user1', fname: 'User 1', pass: 'pass1' }
      }
      return rows.values[0] as User
    } catch (e) {
      console.error('SQLite native gagal:', e)
    }
  }
  const saved = localStorage.getItem('interplace-user')
  if (saved) return JSON.parse(saved) as User
  const user = { uname: 'user1', fname: 'User 1', pass: 'pass1' }
  localStorage.setItem('interplace-user', JSON.stringify(user))
  return user
}
export async function saveUser(user: User) {
  if (db) {
    await db.run('UPDATE Users SET uname=?, fname=?, pass=?', [user.uname, user.fname, user.pass])
  } else {
    localStorage.setItem('interplace-user', JSON.stringify(user))
  }
}
