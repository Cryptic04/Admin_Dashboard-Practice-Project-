import {useState } from 'react'
import "./UserForm.css"
function UserForm({ onAddUser, editingUser, onUpdateUser, users, onCancelEdit })//A function from App.jsx
{

    const [name, setName] = useState(editingUser?.name ?? "");
    const [email, setEmail] = useState(editingUser?.email ?? "");
    const [role, setRole] = useState(editingUser?.role ?? "Member");
    const [errors, setErrors] = useState({});
    


    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) {
            return;
        }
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

    const validateForm = () => {
        const newErrors = {};
        if (!name.trim()) {
            newErrors.name = "Name is required.";
        }
        if (!email.trim()) {
            
            newErrors.email = "Email is required.";
        }
        if (!role) {
            newErrors.role = "Please select a role";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email address"

        } else if (users.some(u => u.email.toLowerCase() === email.trim().toLowerCase() && u.id!==editingUser?.id)) {
            newErrors.email = "Email already Exists.";
        }
        setErrors(newErrors);

        return Object.keys(newErrors).length === 0; //returns an array that has the objects property names

    }
    

  return (
      <>
          <div className="user-form">
              <div className="form-group">
                  <label htmlFor="username">Full Name</label>
                  <input type="text" id="username" placeholder="e.g Jordan Taylor" value={name} onChange={(e) => { setName(e.target.value); setErrors(prevErrors => ({ ...prevErrors, name: "" })); }} />
                  {errors.name && (<p className="error-message">{errors.name}</p>)}
              </div>
              <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" placeholder="e.g jordan@gmail.com" value={email} onChange={(e) => { setEmail(e.target.value); setErrors(prevErrors => ({ ...prevErrors, email: "" })); }} />
                  {errors.email && (<p className="error-message">{errors.email }</p>) }
              </div>
              <div className="form-group">
                  <label htmlFor="role">Role</label>
                  <select id="role" value={role} onChange={(e) => { setRole(e.target.value); setErrors(prevErrors => ({ ...prevErrors, role: "" })); }}>
                      <option value="Member" >Member</option>
                      <option value="Admin">Admin</option>
                      <option value="Editor">Editor</option>
                      <option value="Viewer">Viewer</option>
                  </select>
                  {errors.role && (<p className="error-message">{errors.role}</p>)}
              </div>
              <button type="button" className="add-user-btn" onClick={handleSubmit} >{editingUser ? "Update User" : "+ Add New User"}</button>
              {editingUser && (<button type="button" className="cancel-btn" onClick={onCancelEdit} >Cancel</button>)}
          </div>

         

      </>
  );
}

export default UserForm;