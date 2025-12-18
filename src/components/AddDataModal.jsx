import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  selectIsAddDataModalOpen,
  selectAddDataDate,
  closeAddDataModal,
  addUserData,
} from '../redux/calendarSlice';
import './AddDataModal.css';

const AddDataModal = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsAddDataModalOpen);
  const preSelectedDate = useSelector(selectAddDataDate);

  // Form state
  const [date, setDate] = useState('');
  const [users, setUsers] = useState([
    { name: 'user_1', value: '' },
    { name: 'user_2', value: '' },
    { name: 'user_3', value: '' },
    { name: 'user_4', value: '' },
  ]);
  const [error, setError] = useState('');

  // Set date when modal opens with pre-selected date
  useEffect(() => {
    if (preSelectedDate) {
      // Convert DD-MM-YYYY to YYYY-MM-DD for input
      const [day, month, year] = preSelectedDate.split('-');
      setDate(`${year}-${month}-${day}`);
    } else {
      // Set today's date as default
      const today = new Date();
      const yyyy = today.getFullYear();
      const mm = String(today.getMonth() + 1).padStart(2, '0');
      const dd = String(today.getDate()).padStart(2, '0');
      setDate(`${yyyy}-${mm}-${dd}`);
    }
  }, [preSelectedDate, isOpen]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setUsers([
        { name: 'user_1', value: '' },
        { name: 'user_2', value: '' },
        { name: 'user_3', value: '' },
        { name: 'user_4', value: '' },
      ]);
      setError('');
    }
  }, [isOpen]);

  // Handle user value change
  const handleUserChange = (index, field, value) => {
    const newUsers = [...users];
    newUsers[index][field] = value;
    setUsers(newUsers);
  };

  // Add new user field
  const addUserField = () => {
    if (users.length < 10) {
      setUsers([...users, { name: `user_${users.length + 1}`, value: '' }]);
    }
  };

  // Remove user field
  const removeUserField = (index) => {
    if (users.length > 1) {
      const newUsers = users.filter((_, i) => i !== index);
      setUsers(newUsers);
    }
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validate date
    if (!date) {
      setError('Please select a date');
      return;
    }

    // Validate at least one user has data
    const validUsers = users.filter(u => u.name.trim() && u.value !== '');
    if (validUsers.length === 0) {
      setError('Please add at least one user with a value');
      return;
    }

    // Convert date from YYYY-MM-DD to DD-MM-YYYY
    const [year, month, day] = date.split('-');
    const formattedDate = `${day}-${month}-${year}`;

    // Format data as array of objects
    const formattedData = validUsers.map(u => ({
      [u.name.trim()]: parseInt(u.value, 10),
    }));

    // Dispatch action to add data
    dispatch(addUserData({ date: formattedDate, data: formattedData }));
  };

  // Handle close
  const handleClose = () => {
    dispatch(closeAddDataModal());
  };

  // Handle overlay click
  const handleOverlayClick = (e) => {
    if (e.target.classList.contains('add-data-overlay')) {
      handleClose();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div className="add-data-overlay" onClick={handleOverlayClick}>
      <div className="add-data-modal">
        <button className="modal-close-btn" onClick={handleClose}>
          &times;
        </button>

        <div className="modal-header">
          <h2>Add User Metrics</h2>
        </div>

        <form onSubmit={handleSubmit} className="add-data-form">
          {error && <div className="form-error">{error}</div>}

          <div className="form-group">
            <label htmlFor="date">Select Date</label>
            <input
              type="date"
              id="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div className="users-section">
            <label>User Metrics</label>
            {users.map((user, index) => (
              <div key={index} className="user-row">
                <input
                  type="text"
                  placeholder="User name"
                  value={user.name}
                  onChange={(e) => handleUserChange(index, 'name', e.target.value)}
                  className="user-name-input"
                />
                <input
                  type="number"
                  placeholder="Value"
                  value={user.value}
                  onChange={(e) => handleUserChange(index, 'value', e.target.value)}
                  min="0"
                  className="user-value-input"
                />
                {users.length > 1 && (
                  <button
                    type="button"
                    className="remove-user-btn"
                    onClick={() => removeUserField(index)}
                  >
                    &times;
                  </button>
                )}
              </div>
            ))}

            {users.length < 10 && (
              <button
                type="button"
                className="add-user-btn"
                onClick={addUserField}
              >
                + Add User
              </button>
            )}
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={handleClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Save Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDataModal;
