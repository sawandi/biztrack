import type {
  Transaction,
  TransactionSortOption,
  TransactionType,
  TransactionCategory,
} from "../types/transactions";

/**
 * Returns transactions belonging to the selected calendar month.
 *
 * @param transactions - List of transactions to filter.
 * @param month - Selected month in YYYY-MM format.
 * @returns Transactions matching the selected month.
 */
export function getMonthlyTransactions(
  transactions: Transaction[],
  month: string,
): Transaction[] {
  return transactions.filter((transaction) =>
    transaction.date.startsWith(month),
  );
}

/**
 * Filters transactions by description, transaction type, and category.
 *
 * @param transactions - List of transactions to filter.
 * @param searchTerm - Search text for transaction descriptions.
 * @param selectedType - Selected transaction type or "all".
 * @param selectedCategory - Selected category or "all".
 * @returns Transactions matching all selected filters.
 */
export function filterTransactions(
  transactions: Transaction[],
  searchTerm: string,
  selectedType: TransactionType | "all",
  selectedCategory: TransactionCategory | "all",
): Transaction[] {
  return transactions.filter((transaction) => {
    const matchesSearch = transaction.description
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesType =
      selectedType === "all" || transaction.type === selectedType;

    const matchesCategory =
      selectedCategory === "all" || transaction.category === selectedCategory;

    return matchesSearch && matchesType && matchesCategory;
  });
}

/**
 * Sorts transactions by date or transaction amount.
 *
 * @param transactions - List of transactions to sort.
 * @param selectedSort - Selected sorting option.
 * @returns A new sorted transaction array.
 */
export function sortTransactions(
  transactions: Transaction[],
  selectedSort: TransactionSortOption,
): Transaction[] {
  return [...transactions].sort((a, b) => {
    switch (selectedSort) {
      case "newest":
        return new Date(b.date).getTime() - new Date(a.date).getTime();

      case "oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime();

      case "highest":
        return b.amount - a.amount;

      case "lowest":
        return a.amount - b.amount;

      default:
        return 0;
    }
  });
}

/**
 * Calculates the total income from the provided transactions.
 *
 * @param transactions - List of transactions to calculate income from.
 * @returns Total income amount.
 */
export function calculateIncome(transactions: Transaction[]): number {
  return transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((total, transaction) => total + transaction.amount, 0);
}

/**
 * Calculates the total expenses from the provided transactions.
 *
 * @param transactions - List of transactions to calculate expenses from.
 * @returns Total expenses amount.
 */
export function calculateExpenses(transactions: Transaction[]): number {
  return transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((total, transaction) => total + transaction.amount, 0);
}

/**
 * Calculates net profit or loss by subtracting expenses from income.
 *
 * @param income - Total income amount.
 * @param expenses - Total expenses amount.
 * @returns Net profit or loss.
 */
export function calculateProfit(income: number, expenses: number): number {
  return income - expenses;
}

/**
 * Calculates the percentage change in profit compared with the previous month.
 *
 * Uses the absolute previous profit as the baseline, including when it was
 * negative.
 *
 * Returns null when the previous profit is zero because percentage change
 * is mathematically undefined.
 *
 * @param currentProfit - Net profit or loss for the selected month.
 * @param previousProfit - Net profit or loss for the previous month.
 * @returns Percentage change, or null when the previous profit is zero.
 */
export function calculateProfitChange(
  currentProfit: number,
  previousProfit: number,
): number | null {
  if (previousProfit === 0) {
    return null;
  }

  return ((currentProfit - previousProfit) / Math.abs(previousProfit)) * 100;
}
