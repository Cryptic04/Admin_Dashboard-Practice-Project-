import './UserTable.css'

function UserTable() {

    const users = [{ id: 1, name: "John Smith", email: "john@example.com", role: "Admin" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", role: "Editor" },
    { id: 3, name: "David Wilson", email: "david@example.com", role: "member" }];
    const userData = users.map(u =>
    (<tr key={u.id}>
        <td>{u.name}</td>
        <td>{u.email}</td>
        <td> <span className={`role-badge ${u.role.toLowerCase()}`} >{u.role}</span>  </td>

        <td className="action-buttons">
            {u.role.toLowerCase() !== "admin" && (
                <>
                    <button className="edit-btn">Edit</button>
                    <button className="delete-btn">Delete</button>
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
                      {userData}
                  </tbody>
              </table>

          </div>
      </>
  );
}

export default UserTable;