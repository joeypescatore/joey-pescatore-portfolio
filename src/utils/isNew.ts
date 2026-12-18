/** How long the blue "New" chip stays on something after it's added. */
export const NEW_BADGE_DAYS = 60

/** `addedOn` is a YYYY-MM-DD date. Anything without one never gets the chip. */
export function isNew(addedOn?: string, now: Date = new Date()): boolean {
  if (!addedOn) return false
  const added = new Date(`${addedOn}T00:00:00`)
  const days = (now.getTime() - added.getTime()) / 86_400_000
  return days >= 0 && days < NEW_BADGE_DAYS
}
