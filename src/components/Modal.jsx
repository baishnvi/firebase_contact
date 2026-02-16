import { createPortal } from "react-dom";
import { AiOutlineClose } from "react-icons/ai";

const Modal = ({ onClose, isOpen, children }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={onClose}  // Overlay click closes modal
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white p-5 rounded shadow-lg min-w-[80%] max-w-lg z-50">
        {/* Cross Button */}
        <button
          className="absolute top-2 right-2 text-2xl text-gray-700 hover:text-black"
          onClick={onClose}
        >
          <AiOutlineClose />
        </button>

        {/* Children */}
        {children}
      </div>
    </div>,
    document.getElementById("modal-root")
  );
};

export default Modal;
