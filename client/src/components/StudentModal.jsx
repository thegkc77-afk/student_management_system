import { useState, useEffect } from 'react';

const EMPTY_FORM = {
  name: '',
  email: '',
  age: '',
  marks: '',
  city: '',
  department: ''
};

export default function StudentModal({ isOpen, student, onClose, onSave }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (student) {
      setForm({
        name: student.name || '',
        email: student.email || '',
        age: student.age ?? '',
        marks: student.marks ?? '',
        city: student.city || '',
        department: student.department || ''
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setError('');
  }, [student, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onSave({
        name: form.name.trim(),
        email: form.email.trim(),
        age: Number(form.age),
        marks: Number(form.marks),
        city: form.city.trim(),
        department: form.department.trim()
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{student ? 'Edit Student' : 'Add New Student'}</h3>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="student-name">Name</label>
            <input
              id="student-name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Priya Sharma"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="student-email">Email</label>
            <input
              id="student-email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="priya@college.edu"
              required
            />
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="student-age">Age</label>
              <input
                id="student-age"
                name="age"
                type="number"
                min={5}
                max={100}
                value={form.age}
                onChange={handleChange}
                placeholder="20"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="student-marks">Marks (0 - 100)</label>
              <input
                id="student-marks"
                name="marks"
                type="number"
                min={0}
                max={100}
                value={form.marks}
                onChange={handleChange}
                placeholder="88"
                required
              />
            </div>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="student-city">City</label>
              <input
                id="student-city"
                name="city"
                type="text"
                value={form.city}
                onChange={handleChange}
                placeholder="Patna"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="student-department">Department</label>
              <input
                id="student-department"
                name="department"
                type="text"
                value={form.department}
                onChange={handleChange}
                placeholder="CSE"
                required
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : student ? 'Save Changes' : 'Create Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
