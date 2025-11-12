import React, { useState } from 'react';

function ServiceDashboard() {
  const [tasks] = useState([
    { id: 1, title: 'Test Task', status: 'pending' }
  ]);
  const [showResolutionForm, setShowResolutionForm] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleTaskClick = () => {
    setShowResolutionForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <div className="dashboard-container">
      <h2>Assigned Tasks</h2>
      <div className="task-list">
        {tasks.map(task => (
          <div key={task.id} onClick={handleTaskClick}>
            {task.title}
          </div>
        ))}
      </div>

      <h2>Pending Issues</h2>

      {showResolutionForm && (
        <form onSubmit={handleSubmit}>
          <label>
            Time Taken:
            <input type="number" aria-label="time taken" />
          </label>
          <label>
            Remarks:
            <input type="text" aria-label="remarks" />
          </label>
          <button type="submit">Submit</button>
        </form>
      )}

      {success && <div>Task resolved successfully</div>}
    </div>
  );
}

export default ServiceDashboard; 