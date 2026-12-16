import {useState } from 'react'
import "./UserForm.css"
function UserForm({onAddUser,editingUser,onUpdateUser })//A function from App.jsx
{

    const [name, setName] = useState(editingUser?.name ?? "");
    const [email, setEmail] = useState(editingUser?.email ?? "");
    const [role, setRole] = useState(editingUser?.role ?? "Member");
    


    const handleSubmit = () => {
        if (!name.trim() || !email.trim())
        {
            alert("Please fill in all the field");
            return;
        }
        if (editingUser) {

            const updateUser = {
                ...editingUser,
                name: name,
                email: email,
                role: role
            };
            onUpdateUser(updateUser);
        }else
            onAddUser(name, email, role);

        setName("");
        setEmail("");
        setRole("Member")
    }
    

  return (
      <>
          <div className="user-form">
              <div className="form-group">
                  <label htmlFor="username">Full Name</label>
                  <input type="text" id="username" placeholder="e.g Jordan Taylor" value={name} onChange={(e)=>setName(e.target.value) } />
                 
              </div>
              <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="e.g jordan@gmail.com" value={email} onChange={(e) =>setEmail( e.target.value)} />

              </div>
              <div className="form-group">
                  <label htmlFor="role">Role</label>
                  <select id="role" value={role} onChange={(e) => setRole(e.target.value)}>
                      <option value="Member" selected>Member</option>
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                  </select>
              </div>
              <button type="button" className="add-user-btn" onClick={handleSubmit} >{editingUser ? "Edit User":"+ Add New User"}</button>
          </div>

         

      </>
  );
}

export default UserForm;