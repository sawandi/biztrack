export type TransactionType = 'income' | 'expense'

export type TransactionCategory =
  | 'Sales'
  | 'Supplies'
  | 'Packaging'
  | 'Delivery'
  | 'Other'

export type Transaction = {
  id: string
  business_id: string
  type: TransactionType
  amount: number
  category: TransactionCategory
  date: string
  description: string
}

export type TransactionSortOption =
  | 'newest'
  | 'oldest'
  | 'highest'
  | 'lowest'