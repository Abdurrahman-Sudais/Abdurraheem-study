// Who this copy of the app is for. Everything personal in the UI comes from here (colours live in app/globals.css).
// This app shares its Supabase project (questions, accounts) with Rahmah's Prep Room; only the look and name differ.

/** A friendly stand-in where no one's name is known yet (e.g. an error page). Each student's own name comes from their profile. */
export const STUDENT_NAME = 'there'
/** Shown in the header, sign-in page, browser tab and phone home screen. Several students use this app, so it has no one's name. */
export const APP_NAME = 'Prep Room'
export const APP_SHORT_NAME = 'Prep Room'
export const APP_DESCRIPTION = 'JAMB, WAEC and NECO practice room.'

/** A first name for a new account, from its email: "ada.obi@mail.com" → "Ada". Changeable in Settings. */
export function nameFromEmail(email: string): string {
  const word = email.split('@')[0].split(/[^A-Za-z]+/).find((w) => w.length > 1) ?? ''
  return word ? word[0].toUpperCase() + word.slice(1, 40).toLowerCase() : 'Student'
}
/** The little sign-off emoji on greetings and good-news messages. */
export const EMOJI = '⭐'
/** Browser bar colour, light and dark (match --color-primary / --color-bg in globals.css). */
export const THEME_COLOR = { light: '#1E3A8A', dark: '#0D1220' }
