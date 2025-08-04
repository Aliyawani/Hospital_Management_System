import React, { useState } from 'react';

const SettingsPage = ({ user }) => {
  const [profile, setProfile] = useState({
    name: user?.name || '',
    email: user?.email || '',
    role: user?.role || '',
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
    alert('✅ Profile updated!');
  };

  const handleSave = () => {
    alert('✅ Settings saved!');
  };

  return (
    <div className="pt-4" style={{ marginLeft: '260px' }}>
      <div className="container-fluid px-4">
        <div className="card border-0 shadow-lg rounded-4 p-4 bg-white">
          <h2 className="mb-4 text-primary fw-bold">System Settings</h2>

          <div className="row g-4">
            {/* Preferences */}
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 rounded-4">
                <div className="card-header bg-light fw-semibold">Notification Preferences</div>
                <div className="card-body">
                  <div className="form-check form-switch fs-5">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="emailNotifSwitch"
                      checked={emailNotif}
                      onChange={() => setEmailNotif(!emailNotif)}
                    />
                    <label className="form-check-label ms-2" htmlFor="emailNotifSwitch">
                      Enable Email Notifications
                    </label>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile */}
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 rounded-4">
                <div className="card-header bg-light fw-semibold">User Profile</div>
                <div className="card-body">
                  <form onSubmit={handleProfileSubmit}>
                    <div className="form-floating mb-3">
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        id="name"
                        placeholder="Name"
                        value={profile.name}
                        onChange={handleProfileChange}
                        required
                      />
                      <label htmlFor="name">Name</label>
                    </div>

                    <div className="form-floating mb-3">
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        id="email"
                        placeholder="Email"
                        value={profile.email}
                        onChange={handleProfileChange}
                        required
                      />
                      <label htmlFor="email">Email</label>
                    </div>

                    <div className="form-floating mb-3">
                      <input
                        type="text"
                        className="form-control"
                        id="role"
                        placeholder="Role"
                        value={profile.role}
                        disabled
                      />
                      <label htmlFor="role">Role</label>
                    </div>

                    <div className="form-floating mb-3">
                      <input
                        type="text"
                        className="form-control"
                        name="phone"
                        id="phone"
                        placeholder="Phone"
                        value={profile.phone}
                        onChange={handleProfileChange}
                      />
                      <label htmlFor="phone">Phone</label>
                    </div>

                    <div className="form-floating mb-4">
                      <input
                        type="text"
                        className="form-control"
                        name="department"
                        id="department"
                        placeholder="Department"
                        value={profile.department}
                        onChange={handleProfileChange}
                      />
                      <label htmlFor="department">Department</label>
                    </div>

                    <button type="submit" className="btn btn-outline-primary w-100 fw-semibold">
                      Update Profile
                    </button>
                  </form>
                </div>
              </div>
            </div>

            {/* Change Password */}
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 rounded-4">
                <div className="card-header bg-light fw-semibold">Change Password</div>
                <div className="card-body">
                  <form>
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        className="form-control"
                        id="currentPassword"
                        placeholder="Current Password"
                      />
                      <label htmlFor="currentPassword">Current Password</label>
                    </div>

                    <div className="form-floating mb-4">
                      <input
                        type="password"
                        className="form-control"
                        id="newPassword"
                        placeholder="New Password"
                      />
                      <label htmlFor="newPassword">New Password</label>
                    </div>

                    <button type="submit" className="btn btn-warning w-100 fw-semibold">
                      Update Password
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Save All */}
          <div className="text-end mt-4">
            <button className="btn btn-success btn-lg px-4 fw-semibold" onClick={handleSave}>
              Save All Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
