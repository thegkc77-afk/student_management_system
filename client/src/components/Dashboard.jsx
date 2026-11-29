import { useState, useEffect, useCallback } from 'react';
import { studentApi } from '../api';
import StudentModal from './StudentModal.jsx';
import StudentDetailModal from './StudentDetailModal.jsx';

const INITIAL_FILTERS = {
  city: '',
  department: '',
  minMarks: '',
  minAge: '',
  maxAge: '',
  sort: ''
};

export default function Dashboard({ user, onLogout }) {
  const isAdmin = user.role === 'admin';

  const [students, setStudents] = useState([]);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [appliedFilters, setAppliedFilters] = useState(INITIAL_FILTERS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);

  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const res = await studentApi.getAll(appliedFilters);
      setStudents(res.data || []);
    } catch (err) {
      if (err.status === 401) {
        onLogout();
        return;
      }
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [appliedFilters, onLogout]);

  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  const handleFilterChange = (e) => {
    setFilters((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleApplyFilters = (e) => {
    e.preventDefault();
    setAppliedFilters({ ...filters });
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    setAppliedFilters(INITIAL_FILTERS);
  };

  const openCreateModal = () => {
    setEditingStudent(null);
    setModalOpen(true);
  };

  const openEditModal = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
  };

  const handleSaveStudent = async (payload) => {
    if (editingStudent) {
      await studentApi.update(editingStudent._id, payload);
      setFeedback('Student updated successfully.');
    } else {
      await studentApi.create(payload);
      setFeedback('Student added successfully.');
    }
    setModalOpen(false);
    setEditingStudent(null);
    fetchStudents();
  };

  const handleViewStudent = async (id) => {
    setError('');
    try {
      const res = await studentApi.getById(id);
      setViewingStudent(res.data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteStudent = async (student) => {
    if (!window.confirm(`Delete student "${student.name}"?`)) return;
    setError('');
    setFeedback('');
    try {
      await studentApi.remove(student._id);
      setFeedback(`Deleted "${student.name}" successfully.`);
      fetchStudents();
    } catch (err) {
      setError(err.message);
    }
  };

  const getScoreBadgeClass = (marks) => {
    if (marks >= 80) return 'badge badge-score-high';
    if (marks >= 50) return 'badge badge-score-mid';
    return 'badge badge-score-low';
  };

  const avgMarks =
    students.length > 0
      ? (students.reduce((sum, s) => sum + Number(s.marks || 0), 0) / students.length).toFixed(1)
      : '0.0';
  const topMarks =
    students.length > 0 ? Math.max(...students.map((s) => Number(s.marks || 0))) : 0;
  const deptCount = new Set(students.map((s) => s.department?.toUpperCase()).filter(Boolean)).size;

  return (
    <div>
      <header className="navbar">
        <div className="navbar-brand">
          <h1>Student Management System</h1>
          <span className={`badge ${isAdmin ? 'badge-admin' : 'badge-student'}`}>
            {user.role}
          </span>
        </div>

        <div className="navbar-user">
          <div className="user-info">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onLogout}>
            Logout
          </button>
        </div>
      </header>

      <main className="container">
        {/* Stats */}
        <section className="stats-grid">
          <div className="stat-card">
            <span>Total Students</span>
            <strong>{students.length}</strong>
          </div>
          <div className="stat-card">
            <span>Average Marks</span>
            <strong>{avgMarks}</strong>
          </div>
          <div className="stat-card">
            <span>Highest Marks</span>
            <strong>{topMarks}</strong>
          </div>
          <div className="stat-card">
            <span>Departments</span>
            <strong>{deptCount}</strong>
          </div>
        </section>

        {error && <div className="alert alert-error">{error}</div>}
        {feedback && <div className="alert alert-success">{feedback}</div>}

        {/* Filter & Sort Toolbar */}
        <section className="card">
          <div className="toolbar-header">
            <h2>Search & Filter Students</h2>
            {isAdmin && (
              <button type="button" className="btn btn-primary" onClick={openCreateModal}>
                + Add Student
              </button>
            )}
          </div>

          <form className="filter-grid" onSubmit={handleApplyFilters}>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="filter-city">City</label>
              <input
                id="filter-city"
                name="city"
                type="text"
                placeholder="e.g. Patna"
                value={filters.city}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="filter-department">Department</label>
              <input
                id="filter-department"
                name="department"
                type="text"
                placeholder="e.g. CSE"
                value={filters.department}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="filter-minMarks">Marks &gt;</label>
              <input
                id="filter-minMarks"
                name="minMarks"
                type="number"
                placeholder="e.g. 80"
                value={filters.minMarks}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="filter-minAge">Min Age</label>
              <input
                id="filter-minAge"
                name="minAge"
                type="number"
                placeholder="18"
                value={filters.minAge}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="filter-maxAge">Max Age</label>
              <input
                id="filter-maxAge"
                name="maxAge"
                type="number"
                placeholder="25"
                value={filters.maxAge}
                onChange={handleFilterChange}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label htmlFor="filter-sort">Sort by Marks</label>
              <select
                id="filter-sort"
                name="sort"
                value={filters.sort}
                onChange={handleFilterChange}
              >
                <option value="">Latest</option>
                <option value="desc">Marks: High to Low</option>
                <option value="asc">Marks: Low to High</option>
              </select>
            </div>

            <div className="filter-actions">
              <button type="submit" className="btn btn-primary">
                Apply
              </button>
              <button type="button" className="btn btn-secondary" onClick={handleResetFilters}>
                Reset
              </button>
            </div>
          </form>
        </section>

        {/* Students Table */}
        <section className="card">
          <div className="table-wrap">
            {loading ? (
              <div className="empty-state">Loading students...</div>
            ) : students.length === 0 ? (
              <div className="empty-state">
                No students found. {isAdmin ? 'Click "+ Add Student" to create one.' : ''}
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Age</th>
                    <th>Marks</th>
                    <th>City</th>
                    <th>Department</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student._id}>
                      <td>
                        <strong>{student.name}</strong>
                      </td>
                      <td>{student.email}</td>
                      <td>{student.age}</td>
                      <td>
                        <span className={getScoreBadgeClass(student.marks)}>
                          {student.marks}
                        </span>
                      </td>
                      <td>{student.city}</td>
                      <td>{student.department}</td>
                      <td>
                        <div className="actions-cell">
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => handleViewStudent(student._id)}
                          >
                            View
                          </button>
                          {isAdmin && (
                            <>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm"
                                onClick={() => openEditModal(student)}
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => handleDeleteStudent(student)}
                              >
                                Delete
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </section>
      </main>

      <StudentModal
        isOpen={modalOpen}
        student={editingStudent}
        onClose={() => {
          setModalOpen(false);
          setEditingStudent(null);
        }}
        onSave={handleSaveStudent}
      />

      <StudentDetailModal
        student={viewingStudent}
        onClose={() => setViewingStudent(null)}
      />
    </div>
  );
}
