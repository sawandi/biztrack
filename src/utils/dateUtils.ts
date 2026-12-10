/**
 * Gets the previous calendar month from the provided month.
 *
 * Creates a date using the first day of the selected month and moves it
 * back by one month.
 *
 * @param month - Selected month in YYYY-MM format.
 * @returns Previous month in YYYY-MM format.
 */
export const getPreviousMonth = (month: string): string => {
  const date = new Date(`${month}-01T12:00:00`)
  date.setMonth(date.getMonth() - 1)

  return date.toISOString().slice(0, 7)
}

/**
 * Gets the next calendar month from the provided month.
 *
 * Creates a date using the first day of the selected month and moves it
 * forward by one month.
 *
 * @param month - Selected month in YYYY-MM format.
 * @returns Next month in YYYY-MM format.
 */
export const getNextMonth = (month: string): string => {
  const date = new Date(`${month}-01T12:00:00`)
  date.setMonth(date.getMonth() + 1)

  return date.toISOString().slice(0, 7)
}
