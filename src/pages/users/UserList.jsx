import axios from 'axios';
import React, { use, useEffect, useState } from 'react'
import { data, Link } from 'react-router-dom';

const UserList = () => {

  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios({
      url: `${baseUrl}/users`,
      method: 'GET',
      data: {}
    })
      .then((res) => {
        console.log(res)
        setUsers(res.data);
      })
      .catch((err) => {
        console.log(err)
      });
  }, []);


  const deleteUser = (id) => {
    axios({
      url: `${baseUrl}/users/${id}`,
      method: "DELETE",
     
    })
      .then((res) => {
        alert("User deleted successfully");
        window.location.reload();
        // console.log(res)
      })
      .catch((err) => {
        console.log(err);
        alert("Delete failed");
      });
  };

  return (
    <div className="container mt-4">
      <h4 className="mb-4">This is a User List Page</h4>
      <div className="table-responsive">
        <table className="table table-striped table-hover table-bordered align-middle table table-striped table-hover table-bordered align-middle">
          <thead className="table-dark">
            <tr>

              <th scope="col">User ID</th>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Mobile</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
              <th scope="col">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={u.id}>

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
                <td className="text-center">

                  <Link to={`/users/edit/${u.id}`}>
                    <button className="btn btn-sm btn-primary">Edit</button>
                  </Link>


                  <a className='btn btn-sm btn-danger' onClick={() => {
                    if (confirm("Are Your Sure")) {
                      deleteUser(u.id)
                    }
                  }
                  }  >Delete</a>
                  <button className="btn btn-sm btn-secondary">View</button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UserList