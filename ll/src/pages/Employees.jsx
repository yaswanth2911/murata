import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import formatDate from "../utils/formatDate";
import formatDistance from "../utils/formatDistance";
import formatSalary from "../utils/formatSalary";
import "./Employees.css";

const loadEmployees = () => {
  const saved = localStorage.getItem("employees");
  return saved ? JSON.parse(saved) : [];
};

const validateEmployeeData = data => {
  const errors = {};
  const name = data.name?.trim() ?? "";
  const salary = data.salary?.toString().trim() ?? "";
  const gender = data.gender?.trim() ?? "";
  const distance = data.distanceCovered?.toString().trim() ?? "";

  if (!name) {
    errors.name = "Employee name is required";
  } else if (name.length < 3) {
    errors.name = "Name should have minimum 3 characters";
  } else if (!/^[A-Za-z ]+$/.test(name)) {
    errors.name = "Only alphabets and spaces allowed";
  }

  if (!salary) {
    errors.salary = "Salary is required";
  } else if (Number(salary) <= 0) {
    errors.salary = "Salary should be a positive number";
  }

  if (!gender) {
    errors.gender = "Gender is required";
  }

  if (distance === "") {
    errors.distanceCovered = "Distance is required";
  } else if (Number.isNaN(Number(distance))) {
    errors.distanceCovered = "Distance must be a number";
  } else if (Number(distance) < 0) {
    errors.distanceCovered = "Distance cannot be negative";
  }

  return errors;
};

const Employees = () => {
  const [employees, setEmployees] = useState(loadEmployees);

  const [formData, setFormData] = useState({
    name: "",
    salary: "",
    gender: "",
    distanceCovered: "",
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [editId, setEditId] = useState(null);
  const [editData, setEditData] = useState({});
  const [showAddForm, setShowAddForm] = useState(true);
  const [hasMedia] = useState(Boolean(localStorage.getItem("media")));

  useEffect(() => {
    localStorage.setItem("employees", JSON.stringify(employees));
  }, [employees]);

  useEffect(() => {
    const timer = setInterval(() => {
      setEmployees(prev =>
        prev.map(emp => {
          const nextDistance =
            Number(emp.distanceCovered) + 80;
          return {
            ...emp,
            distanceCovered: nextDistance,
            updatedTime: new Date().toISOString(),
          };
        })
      );
    }, 120000);

    return () => clearInterval(timer);
  }, []);

  const handleFormChange = e => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditChange = e => {
    const { name, value } = e.target;
    setEditData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddEmployee = () => {
    const errors = validateEmployeeData(formData);
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    const newEmployee = {
      id: Date.now(),
      name: formData.name.trim(),
      salary: Number(formData.salary),
      gender: formData.gender,
      distanceCovered: Number(formData.distanceCovered),
      updatedTime: new Date().toISOString(),
    };

    setEmployees(prev => [newEmployee, ...prev]);
    setFormData({
      name: "",
      salary: "",
      gender: "",
      distanceCovered: "",
    });
    setValidationErrors({});
  };

  const handleEdit = employee => {
    setEditId(employee.id);
    setEditData({
      name: employee.name,
      salary: employee.salary,
      gender: employee.gender,
      distanceCovered: employee.distanceCovered,
    });
    setValidationErrors({});
  };

  const handleSaveEdit = id => {
    const errors = validateEmployeeData(editData);
    if (Object.keys(errors).length > 0) {
      setValidationErrors(errors);
      return;
    }

    setEmployees(prev =>
      prev.map(emp =>
        emp.id === id
          ? {
              ...emp,
              name: editData.name.trim(),
              salary: Number(editData.salary),
              gender: editData.gender,
              distanceCovered: Number(editData.distanceCovered),
              updatedTime: new Date().toISOString(),
            }
          : emp
      )
    );
    setEditId(null);
    setEditData({});
    setValidationErrors({});
  };

  const handleCancelEdit = () => {
    setEditId(null);
    setEditData({});
    setValidationErrors({});
  };

  const handleDelete = id => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this employee record?"
    );
    if (!confirmed) return;

    setEmployees(prev =>
      prev.filter(emp => emp.id !== id)
    );
  };

  const handleCopy = employee => {
    const confirmed = window.confirm(
      "Are you sure you want to copy this employee record?"
    );
    if (!confirmed) return;

    const copied = {
      ...employee,
      id: Date.now(),
      updatedTime: new Date().toISOString(),
    };

    setEmployees(prev => [copied, ...prev]);
  };

  return (
    <Layout>
      <div className="employees-page">
        <div className="employees-header">
          <div>
            <h2>Employee Management</h2>
            <p>
              Add, edit, copy, delete, and watch distance auto-update
              every two minutes.
            </p>
          </div>

          <button
            type="button"
            className="toggle-add-button"
            onClick={() =>
              setShowAddForm(prev => !prev)
            }
          >
            {showAddForm ? "Hide" : "Add"} Employee
          </button>
        </div>

        {showAddForm && (
          <div className="employee-form card">
            <div className="form-grid">
              <div className="form-field">
                <label>Name</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  placeholder="Employee name"
                />
                {validationErrors.name && (
                  <p className="error">
                    {validationErrors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label>Salary</label>
                <input
                  name="salary"
                  type="number"
                  min="0"
                  value={formData.salary}
                  onChange={handleFormChange}
                  placeholder="Salary in ₹"
                />
                {validationErrors.salary && (
                  <p className="error">
                    {validationErrors.salary}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label>Gender</label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleFormChange}
                >
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                {validationErrors.gender && (
                  <p className="error">
                    {validationErrors.gender}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label>Distance Covered</label>
                <input
                  name="distanceCovered"
                  type="number"
                  min="0"
                  value={formData.distanceCovered}
                  onChange={handleFormChange}
                  placeholder="Distance in meters"
                />
                {validationErrors.distanceCovered && (
                  <p className="error">
                    {validationErrors.distanceCovered}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              className="save-button"
              onClick={handleAddEmployee}
            >
              Add Employee
            </button>
          </div>
        )}

        <div
          className={`employee-table-wrapper ${
            hasMedia ? "with-media" : ""
          }`}
        >
          <table className="employee-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Salary</th>
                <th>Gender</th>
                <th>Distance Covered</th>
                <th>Updated Time</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="6" className="empty-row">
                    No employees added yet.
                  </td>
                </tr>
              ) : (
                employees.map(employee => {
                  const distance = Number(
                    employee.distanceCovered
                  );
                  const distanceAlert =
                    distance > 2000;
                  const salaryHigh =
                    Number(employee.salary) > 50000;

                  return (
                    <tr
                      key={employee.id}
                      className={
                        distanceAlert
                          ? "distance-alert-row"
                          : ""
                      }
                    >
                      <td>
                        {editId === employee.id ? (
                          <>
                            <input
                              name="name"
                              value={editData.name}
                              onChange={handleEditChange}
                            />
                            {validationErrors.name && (
                              <p className="error small">
                                {validationErrors.name}
                              </p>
                            )}
                          </>
                        ) : (
                          employee.name
                        )}
                      </td>

                      <td>
                        {editId === employee.id ? (
                          <>
                            <input
                              name="salary"
                              type="number"
                              min="0"
                              value={editData.salary}
                              onChange={handleEditChange}
                            />
                            {validationErrors.salary && (
                              <p className="error small">
                                {validationErrors.salary}
                              </p>
                            )}
                          </>
                        ) : (
                          <span
                            className={
                              salaryHigh
                                ? "salary-high"
                                : ""
                            }
                          >
                            {formatSalary(employee.salary)}
                          </span>
                        )}
                      </td>

                      <td>
                        {editId === employee.id ? (
                          <select
                            name="gender"
                            value={editData.gender}
                            onChange={handleEditChange}
                          >
                            <option value="">
                              Select gender
                            </option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                          </select>
                        ) : (
                          employee.gender
                        )}
                        {editId === employee.id &&
                          validationErrors.gender && (
                            <p className="error small">
                              {validationErrors.gender}
                            </p>
                          )}
                      </td>

                      <td>
                        {editId === employee.id ? (
                          <>
                            <input
                              name="distanceCovered"
                              type="number"
                              min="0"
                              value={editData.distanceCovered}
                              onChange={handleEditChange}
                            />
                            {validationErrors.distanceCovered && (
                              <p className="error small">
                                {validationErrors.distanceCovered}
                              </p>
                            )}
                          </>
                        ) : (
                          <span
                            className={
                              distanceAlert
                                ? "distance-alert"
                                : ""
                            }
                          >
                            {formatDistance(distance)}
                          </span>
                        )}
                      </td>

                      <td>
                        {formatDate(employee.updatedTime)}
                      </td>

                      <td className="action-cell">
                        {editId === employee.id ? (
                          <>
                            <button
                              className="action-button save"
                              onClick={() =>
                                handleSaveEdit(employee.id)
                              }
                            >
                              Save
                            </button>
                            <button
                              className="action-button cancel"
                              onClick={handleCancelEdit}
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              className="action-button"
                              onClick={() =>
                                handleEdit(employee)
                              }
                            >
                              Edit
                            </button>
                            <button
                              className="action-button delete"
                              onClick={() =>
                                handleDelete(employee.id)
                              }
                            >
                              Delete
                            </button>
                            <button
                              className="action-button"
                              onClick={() =>
                                handleCopy(employee)
                              }
                            >
                              Copy
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default Employees;