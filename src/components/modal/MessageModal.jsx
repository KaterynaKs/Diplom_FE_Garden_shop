import React from "react";

import "../../components/modal/messageModal.scss";

const MessageModal = ({ onClose, children }) => {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ⨉
        </button>
        {children}
      </div>
    </div>
  );
};

export default MessageModal;
