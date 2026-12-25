import { useState,useEffect } from 'react'
import UserForm from './components/UserForm.jsx'
import UsersTable from './components/UserTable.jsx'
import SearchBar from './components/SearchBar.jsx'
import Swal from 'sweetalert2'
import Login from "./components/Login.jsx"
import { useAuth } from "./context/AuthContext.jsx"
import './App.css'
import api from './services/api.js'
import ChangePassword from "./components/ChangePassword";


function App() {
    //Login page

    const { isAuthenticated, user, logout } = useAuth();

    const [users, setUser] = useState([]);
    const [loading, setLoading] = useState(false);
    const [loadError, setLoadError] = useState("");
    const [existingUser, setExistingUser] = useState(null);
    const [searchTerm, setsearchTerm] = useState("");

    //here am trying to fetch users
    useEffect(
        () => {
            if (!isAuthenticated) return;
            async function fetchUsers() {
                setLoading(true);
                setLoadError("");
                try {
                    const response = await api.get("/Users");

                    const apiUsers = response.data.map(user => ({
                        id: user.id,
                        name: user.fullName,
                        email: user.email,
                        role: user.role
                    }));

                    setUser(apiUsers);
                }
                catch (error) {
                    setLoadError(
                        error.response?.data?.message ||
                        "Unable to load users from the server."
                    );
                }
                finally {
                    setLoading(false);
                }
                
            }
            fetchUsers();
        },[isAuthenticated]
    );

    if (!isAuthenticated) {
        return <Login />;
    }
    if (user.mustChangePassword) {
        return <ChangePassword />;
    }

    const addUser = async (name, email, role) => {
        try {
            const response = await api.post("/Users",
                {
                    fullName: name,
                    email: email,
                    role: role

                }
            );
            console.log("Create User Response:", response.data);
            const createdUser = response.data.user;
            const newUser = {
                id: createdUser.id,
               
                name: createdUser.fullName,
                email: createdUser.email,
                role: createdUser.role

            };
            setUser(prevUsers => [...prevUsers, newUser]);
            Swal.fire({
                icon: "success",
                title: "User Added",
                text: `Temporary password : ${response.data.temporaryPassword}`,

                confirmButtonText: "OK"

            });
            return true;

        } catch (error)
        {
            console.error("Add User Error:", error);

            Swal.fire({
                icon: "error",
                title: "Could Not Add User",
                text: error.response?.data?.message ||
                    "Something went wrong while adding the user."
            });

            return false;
        }
       

    }
    const deleteUser = async (id) => {

        const result = await Swal.fire({
            icon: "warning",
            title: "Are you sure?",
            text: "You won't be able to recover this user!",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!"
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            await api.delete(`/Users/${id}`);

            setUser(prevUsers =>
                prevUsers.filter(user => user.id !== id)
            );

            if (existingUser?.id === id) {
                setExistingUser(null);
            }

            Swal.fire({
                icon: "success",
                title: "Deleted",
                text: "The user has been deleted successfully.",
                timer: 2000,
                showConfirmButton: false
            });
        }
        catch (error) {
            console.error("Delete User Error:", error);

            Swal.fire({
                icon: "error",
                title: "Could Not Delete User",
                text: error.response?.data?.message ||
                    "Something went wrong while deleting the user."
            });
        }
    };

    const updateUser = async (updatedUser) => {
        try {
            await api.put(`/Users/${updatedUser.id}`, {
                fullName: updatedUser.name,
                email: updatedUser.email,
                role:updatedUser.role
            });
            setUser(prevUser => prevUser.map(u => u.id === updatedUser.id ? updatedUser : u));
            setExistingUser(null);
            Swal.fire({
                icon: "success",
                title: "User Updated",
                text: "The User has been updated successfully",
                timer: 2000,
                showConfirmButton: false

            });
            return true;
        }
        catch (error) {
            console.error("Update User Error:", error);

            Swal.fire({
                icon: "error",
                title: "Could Not Update User",
                text: error.response?.data?.message ||
                    "Something went wrong while updating the user."
            });

            return false;
        }
        
    }

    const editUser = (user) => {

        setExistingUser(user);
    }//Select the user we supposse to edit
    const filteredUsers = users.filter(u =>
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.role.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const cancelEdit = () => {
        setExistingUser(null);
    }
  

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
                  <div>
                      <span>Welcome, {user.fullName}</span>
                      <span>{user.role}</span>

                      <button onClick={logout}>
                          Logout
                      </button>
                  </div>

              </header>

              {/* Adding Users */}
              <section className="content-section">
                  <h3>Add New User</h3>
                  <div className="form-placeholder">
                      <UserForm key={existingUser?.id ?? "new"} onAddUser={addUser} editingUser={existingUser} onUpdateUser={updateUser} users={users} onCancelEdit={cancelEdit } />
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
                      {loading ? (<p>loading users....</p>) : loadError ? (<p className="error-message">{loadError}</p>) : (
                          <UsersTable users={filteredUsers} onDeleteUser={deleteUser} onEditUser={editUser} />)}
                  </div>

              </section>

          </div>
         
     

     
    </>
  )
}

export default App
