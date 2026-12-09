// Who this copy of the app is for. Everything personal in the UI comes from here (colours live in app/globals.css).
// This app shares its Supabase project (questions, accounts) with Rahmah's Prep Room; only the look and name differ.

/** Used in greetings, results messages and as the profile name for new accounts. */
export const STUDENT_NAME = 'Abdurraheem'
/** Shown in the header, sign-in page, browser tab and phone home screen. */
export const APP_NAME = `${STUDENT_NAME}’s Prep Room`
export const APP_SHORT_NAME = 'Prep Room'
export const APP_DESCRIPTION = `${STUDENT_NAME}’s personal JAMB, WAEC and NECO practice room.`
/** The little sign-off emoji on greetings and good-news messages. */
export const EMOJI = '⭐'
/** Browser bar colour, light and dark (match --color-primary / --color-bg in globals.css). */
export const THEME_COLOR = { light: '#1E3A8A', dark: '#0D1220' }
