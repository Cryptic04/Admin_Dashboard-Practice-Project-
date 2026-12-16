import './UserTable.css'

function UserTable({users,onDeleteUser,onEditUser }) {

    
    const userData = users.map(u =>
    (<tr key={u.id}>
        <td>{u.name}</td>
        <td>{u.email}</td>
        <td> <span className={`role-badge ${u.role.toLowerCase()}`} >{u.role}</span>  </td>

        <td className="action-buttons">
            {u.role.toLowerCase() !== "admin" && (
                <>
                    <button className="edit-btn" onClick={()=>onEditUser(u) } >Edit</button>
                    <button className="delete-btn" onClick={()=>onDeleteUser(u.id)} >Delete</button>
                </>
            )
            }
        </td>


    </tr>));

  return (
      <>
          <div className="user-table-container">
              <table className="user-table">
                  <thead>
                      <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Action</th>
                      </tr>
                  </thead>
                  <tbody>
                      {users.length > 0 ? (userData) : (
                          <tr>
                              <td colSpan="4" className="no-results">No Users Found</td>
                          </tr>
                      
                      
                      )
                          
                      }
                  </tbody>
              </table>

          </div>
      </>
  );
}

export default UserTable;