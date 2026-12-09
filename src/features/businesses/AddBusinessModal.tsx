import { useState } from "react";
import Modal from "../../components/Modal";
import type { Business, NewBusiness } from "../../types/business";
import { currencies } from "../../constants/currencies";

type AddBusinessModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSave: (business: NewBusiness) => void | Promise<void>;
  editingBusiness?: Business | null;
};

const fieldClassName =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#64739B] focus:ring-4 focus:ring-[#465580]/10";

const labelClassName = "mb-2 block text-sm font-semibold text-slate-700";

function AddBusinessModal({
  isOpen,
  onClose,
  onSave,
  editingBusiness,
}: AddBusinessModalProps) {
  const [businessFormData, setBusinessFormData] = useState<NewBusiness>({
    name: editingBusiness?.name ?? "",
    description: editingBusiness?.description ?? "",
    currency: editingBusiness?.currency ?? "LKR",
  });
  const [isSaving, setIsSaving] = useState(false);

  const isEditing = Boolean(editingBusiness);

  function handleClose() {
    if (isSaving) return;

    setBusinessFormData({
      name: "",
      description: "",
      currency: "LKR",
    });

    onClose();
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedName = businessFormData.name.trim();

    if (!trimmedName || isSaving) return;

    setIsSaving(true);

    try {
      await onSave({
        ...businessFormData,
        name: businessFormData.name.trim(),
        description: businessFormData.description.trim(),
      });

      handleClose();
    } catch {
      // The parent component handles the error notification.
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      title={isEditing ? "Edit Business" : "Add Business"}
      description={
        isEditing
          ? "Update your business information."
          : "Add a business to start tracking its finances."
      }
      onClose={handleClose}
    >
      <form className="mt-6 flex flex-col gap-5" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="business-name" className={labelClassName}>
            Business Name
          </label>

          <input
            id="business-name"
            name="name"
            type="text"
            placeholder="Enter your business name"
            value={businessFormData.name}
            onChange={(event) =>
              setBusinessFormData((prev) => ({
                ...prev,
                name: event.target.value,
              }))
            }
            maxLength={100}
            required
            className={fieldClassName}
          />
        </div>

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
            value={businessFormData.description}
            onChange={(event) =>
              setBusinessFormData((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
            maxLength={300}
            className={`${fieldClassName} resize-y`}
          />
        </div>

        <div>
          <label htmlFor="business-currency" className={labelClassName}>
            Currency
          </label>

          <select
            id="business-currency"
            name="currency"
            value={businessFormData.currency}
            onChange={(event) =>
              setBusinessFormData((prev) => ({
                ...prev,
                currency: event.target.value,
              }))
            }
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

        <div className="mt-1 flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={handleClose}
            disabled={isSaving}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={isSaving}
            className="cursor-pointer rounded-xl bg-gradient-to-r from-[#303D63] to-[#53618A] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-[#263252] hover:to-[#465580] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving
              ? "Saving..."
              : isEditing
                ? "Update Business"
                : "Save Business"}
          </button>
        </div>
      </form>
    </Modal>
  );
}

export default AddBusinessModal;
