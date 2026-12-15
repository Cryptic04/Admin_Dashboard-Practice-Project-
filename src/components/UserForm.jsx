import {useState } from 'react'
import "./UserForm.css"
function UserForm({onAddUser })//A function from App.jsx
{

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("Member")
    const handleSubmit = () => {
        if (!name.trim() || !email.trim())
        {
            alert("Please fill in all the field");
            return;
        }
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
              <button type="button" className="add-user-btn" onClick={handleSubmit } >+ Add User</button>
          </div>

         

      </>
  );
}

export default UserForm;