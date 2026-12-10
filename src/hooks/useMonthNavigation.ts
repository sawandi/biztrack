
import { useState } from "react";
import { getPreviousMonth, getNextMonth } from "../utils/dateUtils";

/**
 * Manages the selected month and provides reusable month navigation.
 *
 * Each component using this hook maintains its own selected month state.
 */
export function useMonthNavigation() {
  const [selectedMonth, setSelectedMonth] = useState(() =>
    new Date().toISOString().slice(0, 7),
  );

  /**
   * Navigates to the previous calendar month.
   */
  const handlePreviousMonth = () => {
    setSelectedMonth((month) => getPreviousMonth(month));
  };

  /**
   * Navigates to the next calendar month.
   */
  const handleNextMonth = () => {
    setSelectedMonth((month) => getNextMonth(month));
  };

  return {
    selectedMonth,
    setSelectedMonth,
    handlePreviousMonth,
    handleNextMonth,
  };
}
