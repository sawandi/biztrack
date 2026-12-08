
import { useState } from 'react'
import type { Transaction } from '../types/transactions'
import Modal from './Modal'

type TransactionListProps = {
  transactions: Transaction[]
  onDelete: (id: string) => void
  onEdit: (transaction: Transaction) => void
}

function TransactionList({
  transactions,
  onDelete,
  onEdit,
}: TransactionListProps) {
  const [transactionToDelete, setTransactionToDelete] = useState<string | null>(null)

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(amount)

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200/80 bg-white px-6 py-14 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF0F7] text-[#465580]">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-7 w-7"
          >
            <rect x="3" y="4" width="18" height="17" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18M8 14h3M8 17h6" />
          </svg>
        </div>

        <h3 className="mt-4 text-base font-semibold text-slate-800">
          No transactions yet
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          Your transactions will appear here once you add them.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="border-b border-slate-200 bg-slate-50/80">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Date
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Business
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Type
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Category
                </th>

                <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Description
                </th>

                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Amount
                </th>

                <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {transactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="transition-colors duration-200 hover:bg-slate-50/80"
                >
                  <td className="whitespace-nowrap px-5 py-4 text-sm font-medium text-slate-600">
                    {transaction.date}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm font-semibold text-slate-800">
                    {transaction.business_id}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                        transaction.type === 'income'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-rose-50 text-rose-700'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          transaction.type === 'income'
                            ? 'bg-emerald-500'
                            : 'bg-rose-500'
                        }`}
                      />
                      {transaction.type === 'income' ? 'Income' : 'Expense'}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {transaction.category}
                  </td>

                  <td className="max-w-[250px] px-5 py-4 text-sm text-slate-500">
                    <span className="block truncate">
                      {transaction.description || '—'}
                    </span>
                  </td>

                  <td
                    className={`whitespace-nowrap px-5 py-4 text-right text-sm font-bold ${
                      transaction.type === 'income'
                        ? 'text-emerald-700'
                        : 'text-rose-600'
                    }`}
                  >
                    {transaction.type === 'income' ? '+' : '-'}
                    {formatAmount(transaction.amount)}
                  </td>

                  <td className="whitespace-nowrap px-5 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(transaction)}
                        aria-label="Edit transaction"
                        title="Edit transaction"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-[#AAB5D0] hover:bg-[#EEF0F7] hover:text-[#39466F]"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z" />
                        </svg>
                      </button>

                      <button
                        type="button"
                        onClick={() => setTransactionToDelete(transaction.id)}
                        aria-label="Delete transaction"
                        title="Delete transaction"
                        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-all hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="h-4 w-4"
                        >
                          <path d="M3 6h18" />
                          <path d="M8 6V4h8v2" />
                          <path d="m19 6-1 14H6L5 6" />
                          <path d="M10 11v5M14 11v5" />
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-3">
          <p className="text-xs font-medium text-slate-500">
            Showing {transactions.length} transaction
            {transactions.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      <Modal
        isOpen={transactionToDelete !== null}
        title="Delete Transaction?"
        description="Are you sure you want to delete this transaction? This action cannot be undone."
        onClose={() => setTransactionToDelete(null)}
      >
        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setTransactionToDelete(null)}
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={() => {
              if (transactionToDelete) {
                onDelete(transactionToDelete)
                setTransactionToDelete(null)
              }
            }}
            className="cursor-pointer rounded-lg bg-rose-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-700"
          >
            Delete Transaction
          </button>
        </div>
      </Modal>
    </>
  )
}

export default TransactionList
