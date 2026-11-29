export default function StudentDetailModal({ student, onClose }) {
  if (!student) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Student Details</h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        <div className="detail-list">
          <div className="detail-row">
            <span>Name</span>
            <strong>{student.name}</strong>
          </div>
          <div className="detail-row">
            <span>Email</span>
            <strong>{student.email}</strong>
          </div>
          <div className="detail-row">
            <span>Age</span>
            <strong>{student.age}</strong>
          </div>
          <div className="detail-row">
            <span>Marks</span>
            <strong>{student.marks} / 100</strong>
          </div>
          <div className="detail-row">
            <span>City</span>
            <strong>{student.city}</strong>
          </div>
          <div className="detail-row">
            <span>Department</span>
            <strong>{student.department}</strong>
          </div>
          <div className="detail-row">
            <span>Student ID</span>
            <strong style={{ fontSize: '0.82rem' }}>{student._id}</strong>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-primary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
