import React, { useState } from 'react';

const SettingsPage = ({ user }) => {
  const [profile, setProfile] = useState({
    name: user?.name || 'Dr. John Doe',
    email: user?.email || 'john@example.com',
    role: user?.role || 'doctor',
    phone: '',
    department: ''
  });

  const [emailNotif, setEmailNotif] = useState(true);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = (e) => {
    e.preventDefault();
    alert('Profile updated!');
  };

  const handleSave = () => {
    alert('Settings saved!');
  };

  return (
    <div className="container my-4">
      <div className="card shadow-sm p-4 bg-body">
        <h2 className="mb-4 text-primary fw-bold">⚙️ System Settings</h2>

        <div className="row">
          {/* Preferences */}
          <div className="col-md-6 mb-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-header bg-light fw-bold">🧩 Preferences</div>
              <div className="card-body">
                <div className="form-check form-switch">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    id="emailNotifSwitch"
                    checked={emailNotif}
                    onChange={() => setEmailNotif(!emailNotif)}
                  />
                  <label className="form-check-label" htmlFor="emailNotifSwitch">
                    Enable Email Notifications
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Profile */}
          <div className="col-md-6 mb-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-header bg-light fw-bold">👤 User Profile</div>
              <div className="card-body">
                <form onSubmit={handleProfileSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={profile.name}
                      onChange={handleProfileChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={profile.email}
                      onChange={handleProfileChange}
                      required
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Role</label>
                    <input
                      type="text"
                      className="form-control"
                      value={profile.role}
                      disabled
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Phone</label>
                    <input
                      type="text"
                      className="form-control"
                      name="phone"
                      value={profile.phone}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label">Department</label>
                    <input
                      type="text"
                      className="form-control"
                      name="department"
                      value={profile.department}
                      onChange={handleProfileChange}
                    />
                  </div>

                  <button type="submit" className="btn btn-primary w-100">
                    Update Profile
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Change Password */}
          <div className="col-md-6 mb-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-header bg-light fw-bold">🔐 Change Password</div>
              <div className="card-body">
                <form>
                  <div className="mb-3">
                    <label className="form-label">Current Password</label>
                    <input type="password" className="form-control" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <input type="password" className="form-control" />
                  </div>
                  <button type="submit" className="btn btn-warning w-100">
                    Update Password
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Global Save */}
        <div className="text-end mt-3">
          <button className="btn btn-success px-4" onClick={handleSave}>
            Save All Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
