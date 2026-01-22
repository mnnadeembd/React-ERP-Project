import React, { useEffect } from 'react';
import axios from 'axios';

const UserList = () => {
  const baseUrl = import.meta.env.VITE_API_BASE_URL; // http://127.0.0.1:8000/api/
  const [user, setUser] = React.useState([]);

  useEffect(() => {
    console.log("API Base URL:", baseUrl);

    axios.get(`${baseUrl}user`)
      .then(res => {
        console.log("User List", res.data);
        setUser(Array.isArray(res.data) ? res.data : res.data.users || []);
      })
      .catch(err => {
        console.log("Error in fetching user list", err);
      });
  }, []);

  return (
    <div className="container mt-4">
      <h4 className="mb-4">This is a User List Page</h4>
      <div className="table-responsive">
        <table className="table table-striped table-hover table-bordered align-middle">
          <thead className="table-dark">
            <tr>
              <th scope="col">#</th>
              <th scope="col">User ID</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Mobile</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {user.map((u, i) => (
              <tr key={u.id}>
                <td>{i + 1}</td>
                <td>{u.id}</td>
                <td>{u.full_name}</td>
                <td>{u.email}</td>
                <td>{u.mobile}</td>
                <td>{u.role_name || u.role_id}</td>
                <td>
                  <span className={`badge ${u.inactive ? 'bg-danger' : 'bg-success'}`}>
                    {u.inactive ? "Inactive" : "Active"}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserList;
