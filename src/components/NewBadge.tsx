import { isNew } from '../utils/isNew'
import './NewBadge.css'

/** The blue "New" chip. Renders nothing once the item is older than NEW_BADGE_DAYS. */
export function NewBadge({ addedOn }: { addedOn?: string }) {
  if (!isNew(addedOn)) return null
  return <span className="new-badge">New</span>
}
