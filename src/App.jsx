import { useState } from 'react'
import UserForm from './components/UserForm.jsx'
import UsersTable from './components/UserTable.jsx'

function App() {
  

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
                      <h2>6</h2>

                  </div>

              </header>

              {/* Adding Users */}
              <section className="content-section">
                  <h3>Add New User</h3>
                  <div className="form-placeholder">
                   <UserForm/>
                  </div>

              </section>
              {/* Display All users */}
              <section className="content-section">
                  
                  <div className="section-header">
                      <h3>Existing Users</h3>
                      <span>Showing 6 of 6</span>
                  </div>
                  <div className="table-placeholder">
                     <UsersTable/>
                  </div>

              </section>

          </div>
         
     

     
    </>
  )
}

export default App
