
import type { ReactNode } from 'react'

type ModalProps = {
  isOpen: boolean
  title: string
  description?: string
  onClose: () => void
  children: ReactNode
}

function Modal({
  isOpen,
  title,
  description,
  onClose,
  children,
}: ModalProps) {
  if (!isOpen) {
    return null
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="max-h-[90vh] w-full max-w-[480px] overflow-y-auto rounded-2xl border border-slate-200/70 bg-white p-5 shadow-[0_25px_70px_-15px_rgba(15,23,42,0.35)] sm:rounded-3xl sm:p-7"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="min-w-0">
            <h2
              id="modal-title"
              className="text-xl font-bold tracking-tight text-[#303D63] sm:text-2xl"
            >
              {title}
            </h2>

            {description && (
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {description}
              </p>
            )}
          </div>

          <button
            type="button"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-slate-100 text-xl text-slate-500 transition-all duration-200 hover:bg-[#E9ECF5] hover:text-[#303D63] active:scale-95"
            onClick={onClose}
            aria-label="Close modal"
          >
            &times;
          </button>
        </div>

        {/* Modal Content */}
        {children}
      </div>
    </div>
  )
}

export default Modal
