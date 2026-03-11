import "./ConfirmDialog.css";

function ConfirmDialog({ onConfirm, onCancel }) {
  return (
    <div className="dialog-overlay">
      <div className="dialog-content">
        <p className="dialog-message">
          Are you sure you want to delete this student? This action cannot be
          undone.
        </p>

        <div className="dialog-actions">
          <button onClick={onConfirm}>Yes, Delete</button>
          <button onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
