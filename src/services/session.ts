import { reactive } from 'vue'
export const session = reactive({ loggedIn: false, uname: '', fname: '' })
export function login(uname: string, fname: string) {
  session.loggedIn = true; session.uname = uname; session.fname = fname
}
export function logout() {
  session.loggedIn = false; session.uname = ''; session.fname = ''
}