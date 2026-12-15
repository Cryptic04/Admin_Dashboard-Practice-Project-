import "./UserForm.css"
function UserForm() {
  return (
      <>
          <div className="user-form">
              <div className="form-group">
                  <label htmlFor="username">Full Name</label>
                  <input type="text" id="username" placeholder="e.g Jordan Taylor"/>
                 
              </div>
              <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="e.g jordan@gmail.com" />

              </div>
              <div className="form-group">
                  <label htmlFor="role">Role</label>
                  <select id="role">
                      <option value="Member">Member</option>
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                  </select>
              </div>
              <button type="button" className="add-user-btn">+ Add User</button>
          </div>

         

      </>
  );
}

export default UserForm;