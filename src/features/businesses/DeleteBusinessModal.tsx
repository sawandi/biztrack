
import Modal from "../../components/Modal";

type DeleteBusinessModalProps = {
  isOpen: boolean;
  businessName: string;
  onClose: () => void;
  onConfirm: () => void | Promise<void>;
  isDeleting: boolean;
};

function DeleteBusinessModal({
  isOpen,
  businessName,
  onClose,
  onConfirm,
  isDeleting,
}: DeleteBusinessModalProps) {
  return (
    <Modal
      isOpen={isOpen}
      title="Delete Business"
      description="Are you sure you want to delete this business?"
      onClose={isDeleting ? () => {} : onClose}
    >
      <div className="mt-6">
        <div className="rounded-xl border border-red-100 bg-red-50 p-4">
          <p className="text-sm font-semibold text-red-700">
            {businessName}
          </p>

          <p className="mt-1 text-sm leading-6 text-red-600">
            This action cannot be undone. Make sure you have considered any
            financial records associated with this business.
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="cursor-pointer rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="cursor-pointer rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? "Deleting..." : "Delete Business"}
          </button>
        </div>
      </div>
    </Modal>
  );
}

export default DeleteBusinessModal;
