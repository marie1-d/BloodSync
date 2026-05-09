/**
 * Format a date string to a readable format
 * e.g. "2024-01-15" → "January 15, 2024"
 */
export const formatDate = (dateStr) => {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

/**
 * Capitalize the first letter of a string
 */
export const capitalize = (str) => {
  if (!str) return ''
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * Return a CSS class / label based on urgency level
 */
export const getUrgencyLabel = (urgency) => {
  const map = {
    low: { label: 'Low', color: 'green' },
    medium: { label: 'Medium', color: 'orange' },
    high: { label: 'High', color: 'red' },
    critical: { label: 'Critical', color: 'darkred' },
  }
  return map[urgency?.toLowerCase()] || { label: urgency, color: 'gray' }
}
