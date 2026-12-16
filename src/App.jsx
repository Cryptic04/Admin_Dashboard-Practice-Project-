import { useState } from 'react'
import UserForm from './components/UserForm.jsx'
import UsersTable from './components/UserTable.jsx'
import SearchBar from './components/SearchBar.jsx'


function App() {
    const defaultAdmin = { id: crypto.randomUUID(), name: "Admin", email: "admin@example.com", role: "Admin" };
    const defaultUser = { id: crypto.randomUUID(), name: "Sarah Johnson", email: "sarah@example.com", role: "Editor" };

    const [users, setUser] = useState([defaultAdmin, defaultUser]);
    const [existingUser, setExistingUser] = useState(null);
    const [searchTerm, setsearchTerm] = useState("");


    const addUser = (name, email, role) => {
        const newUser = {
            id: crypto.randomUUID(), name: name, email: email, role: role

        };
        setUser(prevUsers => [...prevUsers, newUser]);

    }
    const deleteUser = (id) => {

        setUser(prevUsers => prevUsers.filter(u => u.id !== id));
    }

    const updateUser = (updatedUser) => {
        setUser(prevUser => prevUser.map(u => u.id === updatedUser.id ? updatedUser : u));
        setExistingUser(null);
    }

    const editUser = (user) => {

        setExistingUser(user);
    }//Select the user we supposse to edit
    const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchTerm.toLowerCase) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) || u.role.toLowerCase().includes(searchTerm.toLowerCase()));
  

  return (
      <>
          {/* Our Header*/}
          <div className="dashboard">
              <header className="dashboardHeader">
                  <div>

                      <h1>User Management</h1>
                      <p>Create ,View , Update and remove people in your
                          workplace directory
                      </p>
                  </div>
                  <div className="user-counter">
                      <span>Total  Users</span>
                      <h2>{users.length}</h2>

                  </div>

              </header>

              {/* Adding Users */}
              <section className="content-section">
                  <h3>Add New User</h3>
                  <div className="form-placeholder">
                      <UserForm key={existingUser?.id ?? "new" } onAddUser={addUser} editingUser={existingUser} onUpdateUser={updateUser} />
                  </div>

              </section>
              {/* Display All users */}
              <section className="content-section">
                  
                  <div className="section-header">
                      <h3>Existing Users</h3>
                      <span>Showing {filteredUsers.length} of {users.length }</span>
                  </div>
                  
                  <div className="table-placeholder">
                      <SearchBar searchTerm={searchTerm} onSearchChange={setsearchTerm } />

                      <UsersTable users={filteredUsers} onDeleteUser={deleteUser} onEditUser={editUser} />
                  </div>

              </section>

          </div>
         
     

     
    </>
  )
}

export default App
