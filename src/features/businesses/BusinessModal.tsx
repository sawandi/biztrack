import { useState } from "react";
import Modal from "../../components/Modal";
import type { NewBusiness } from "../../types/business";
import { currencies } from "../../constants/currencies";

type AddBusinessModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (business: NewBusiness) => void;
};

const fieldClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#64739B] focus:ring-4 focus:ring-[#465580]/10";

const labelClassName = "mb-2 block text-sm font-semibold text-slate-700";

function AddBusinessModal({ isOpen, onClose, onSave }: AddBusinessModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [currency, setCurrency] = useState("LKR");

  function handleClose() {
    setName("");
    setDescription("");
    setCurrency("LKR");
    onClose();
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) return;

    onSave({
      name: trimmedName,
      description: description.trim(),
      currency,
    });

    handleClose();
  }

  return (
    <Modal
      isOpen={isOpen}
      title="Add Business"
      description="Add a business to start tracking its finances."
      onClose={handleClose}
    >
      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        {/* Business Name */}
        <div>
          <label htmlFor="business-name" className={labelClassName}>
            Business Name
          </label>

          <input
            id="business-name"
            name="name"
            type="text"
            placeholder="Enter your business name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={100}
            required
            className={fieldClassName}
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="business-description" className={labelClassName}>
            Description{" "}
            <span className="font-normal text-slate-400">(Optional)</span>
          </label>

          <textarea
            id="business-description"
            name="description"
            placeholder="Briefly describe your business..."
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            maxLength={300}
            className={`${fieldClassName} resize-y`}
          />
        </div>

        {/* Currency */}
        <div>
          <label htmlFor="business-currency" className={labelClassName}>
            Currency
          </label>

          <select
            id="business-currency"
            name="currency"
            value={currency}
            onChange={(event) => setCurrency(event.target.value)}
            required
            className={`${fieldClassName} cursor-pointer`}
          >
            {currencies.map((item) => (
              <option key={item.code} value={item.code}>
                {item.code} - {item.name}
              </option>
            ))}
          </select>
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
            className="cursor-pointer rounded-xl bg-gradient-to-r from-[#303D63] to-[#53618A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-[#263252] hover:to-[#465580] hover:shadow-md cursor-pointer"
          >
            Save Business
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default AddBusinessModal;
