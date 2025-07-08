import React from "react";
import {createPortal} from 'react-dom';
import "./overlay.scss";

const Overlay = ({ onClose }) => {
  return createPortal(
    /* ReactDOM.createPortal(...) говорит React’у:  «Отрисуй этот кусок JSX (модалку) не в обычном месте, а в div с id="modal-root"». */
    <div className="modal-overlay" onClick={onClose}></div>,
    document.getElementById("modal-root")
  );
};

export default Overlay;
