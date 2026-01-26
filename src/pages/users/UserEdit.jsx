import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UserEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const [user, setUser] = useState({
    id: "",
    full_name: "",
    email: "",
    mobile: "",
    role_id: "",
    inactive: false,
  });

  useEffect(() => {
    axios
      .get(`${baseUrl}/users/${id}`)
      .then((res) => {
        setUser(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, [id]);

  //console.log(`${baseUrl}/users/${id}`);
  //console.log(user);


  const handleSubmit = (e) => {
    e.preventDefault();

    axios({
      url: `${baseUrl}/users/${id}`,
      method: "PUT",
      data: user,
    })
      .then((res) => {
        alert("User updated successfully");
        navigate("/users");
      })
      .catch((err) => {
        console.log(err);
        alert("Update failed");
      });

  };


  return (
    <>

      <div className="container-fluid mt-4">
        <div className="row">
          <div className="col-lg-10 col-xl-8 mx-auto">
            <div className="card shadow-sm">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">Edit User</h5>
              </div>

              <div className="card-body">
                <form onSubmit={handleSubmit}>
                  <div className="row">
                    <div className="col-md-6 mb-3">
                      <label className="form-label">User ID</label>
                      <input
                        type="text"
                        className="form-control"
                        value={user.id}
                        readOnly
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Full Name</label>
                      <input
                        type="text"
                        className="form-control"
                        value={user.full_name}
                        onChange={(e) =>
                          setUser({ ...user, full_name: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Email</label>
                      <input
                        type="email"
                        className="form-control"
                        value={user.email}
                        onChange={(e) =>
                          setUser({ ...user, email: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Mobile</label>
                      <input
                        type="text"
                        className="form-control"
                        value={user.mobile}
                        onChange={(e) =>
                          setUser({ ...user, mobile: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-md-6 mb-3">
                      <label className="form-label">Role ID</label>
                      <input
                        type="text"
                        className="form-control"
                        value={user.role_id}
                        onChange={(e) =>
                          setUser({ ...user, role_id: e.target.value })
                        }
                      />
                    </div>

                    <div className="col-md-6 mb-3 d-flex align-items-end">
                      <div className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={!user.inactive}
                          onChange={(e) =>
                            setUser({ ...user, inactive: !e.target.checked })
                          }
                        />
                        <label className="form-check-label ms-2">
                          Active
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="d-flex gap-2 mt-3">
                    <button type="submit" className="btn btn-success px-4">
                      Update User
                    </button>

                    <button
                      type="button"
                      className="btn btn-outline-secondary px-4"
                      onClick={() => navigate("/users")}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>



    </>
  );
};

export default UserEdit;
