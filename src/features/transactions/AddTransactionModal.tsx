import { useState } from "react";
import Modal from "../../components/Modal";
import type {
  Transaction,
  TransactionCategory,
  TransactionType,
} from "../../types/transactions";
import type { Business } from "../../types/business";

type AddTransactionModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (transaction: Transaction) => Promise<void>;
  businesses: Business[];
  editingTransaction?: Transaction | null;
};

const categories: TransactionCategory[] = [
  "Sales",
  "Supplies",
  "Packaging",
  "Delivery",
  "Other",
];

const fieldClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#64739B] focus:ring-4 focus:ring-[#465580]/10";

const labelClassName = "mb-2 block text-sm font-semibold text-slate-700";

function AddTransactionModal({
  isOpen,
  onClose,
  onSave,
  businesses,
  editingTransaction,
}: AddTransactionModalProps) {
  const [businessId, setBusinessId] = useState(
    editingTransaction?.business_id ?? businesses[0]?.id ?? "",
  );

  const [type, setType] = useState<TransactionType>(
    editingTransaction?.type ?? "income",
  );

  const [amount, setAmount] = useState(
    editingTransaction ? String(editingTransaction.amount) : "",
  );

  const [category, setCategory] = useState<TransactionCategory>(
    editingTransaction?.category ?? "Sales",
  );

  const [date, setDate] = useState(
    editingTransaction?.date ?? new Date().toISOString().slice(0, 10),
  );

  const [description, setDescription] = useState(
    editingTransaction?.description ?? "",
  );

  const selectedBusiness = businesses.find(
    (business) => business.id === (businessId || businesses[0]?.id),
  );

  function handleClose() {
    setBusinessId(businesses[0]?.id ?? "");
    setType("income");
    setAmount("");
    setCategory("Sales");
    setDate(new Date().toISOString().slice(0, 10));
    setDescription("");

    onClose();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const selectedBusinessId = businessId || businesses[0]?.id;

    if (!selectedBusinessId) {
      return;
    }

    const transaction = {
      ...(editingTransaction ? { id: editingTransaction.id } : {}),
      business_id: selectedBusinessId,
      type,
      amount: Number(amount),
      category,
      date,
      description: description.trim(),
    };

    try {
      await onSave(transaction as Transaction);
      handleClose();
    } catch {
      // Keep the modal open if saving fails.
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      title={editingTransaction ? "Edit Transaction" : "Add Transaction"}
      description={
        editingTransaction
          ? "Update your transaction details."
          : "Record income or an expense."
      }
      onClose={handleClose}
    >
      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        {/* Business */}
        <div>
          <label htmlFor="transaction-business" className={labelClassName}>
            Business
          </label>

          <select
            id="transaction-business"
            name="business"
            value={businessId || businesses[0]?.id || ""}
            onChange={(event) => setBusinessId(event.target.value)}
            required
            className={`${fieldClassName} cursor-pointer`}
          >
            {businesses.map((business) => (
              <option key={business.id} value={business.id}>
                {business.name}
              </option>
            ))}
          </select>
        </div>

        {/* Transaction Type */}
        <div>
          <label className={labelClassName}>Transaction Type</label>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setType("income")}
              aria-pressed={type === "income"}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 transition-all duration-200 ${
                type === "income"
                  ? "border-emerald-300 bg-emerald-50 text-emerald-700 shadow-sm"
                  : "border-slate-200 bg-white text-slate-500 hover:border-emerald-200 hover:bg-emerald-50/40"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>

              <span className="text-sm font-semibold">Income</span>
            </button>

            <button
              type="button"
              onClick={() => setType("expense")}
              aria-pressed={type === "expense"}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 py-3 transition-all duration-200 ${
                type === "expense"
                  ? "border-rose-300 bg-rose-50 text-rose-700 shadow-sm"
                  : "border-slate-200 bg-white text-slate-500 hover:border-rose-200 hover:bg-rose-50/40"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M12 5v14m7-7-7 7-7-7" />
              </svg>

              <span className="text-sm font-semibold">Expense</span>
            </button>
          </div>
        </div>

        {/* Amount */}
        <div>
          <label htmlFor="transaction-amount" className={labelClassName}>
            Amount ({selectedBusiness?.currency ?? "LKR"})
          </label>

          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-slate-400">
              {selectedBusiness?.currency === "LKR"
                ? "Rs."
                : (selectedBusiness?.currency ?? "LKR")}
            </span>

            <input
              id="transaction-amount"
              name="amount"
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
              className={`${fieldClassName} pl-12 text-base font-semibold`}
            />
          </div>
        </div>

        {/* Category and Date */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="transaction-category" className={labelClassName}>
              Category
            </label>

            <select
              id="transaction-category"
              name="category"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as TransactionCategory)
              }
              required
              className={`${fieldClassName} cursor-pointer`}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="transaction-date" className={labelClassName}>
              Date
            </label>

            <input
              id="transaction-date"
              name="date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
              className={`${fieldClassName} cursor-pointer`}
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label htmlFor="transaction-description" className={labelClassName}>
            Description{" "}
            <span className="font-normal text-slate-400">(Optional)</span>
          </label>

          <textarea
            id="transaction-description"
            name="description"
            placeholder="Add a note about this transaction..."
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            className={`${fieldClassName} resize-y`}
          />
        </div>

        {/* Actions */}
        <div className="mt-1 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleClose}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-gradient-to-r from-[#303D63] to-[#53618A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-[#263252] hover:to-[#465580] hover:shadow-md"
          >
            {editingTransaction ? "Update Transaction" : "Save Transaction"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default AddTransactionModal;
