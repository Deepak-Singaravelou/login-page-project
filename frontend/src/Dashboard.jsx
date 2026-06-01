import { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { FaUserPlus, FaTrash } from "react-icons/fa";

function Dashboard(){

  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    age: "",
    mobile: ""
  });

  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});

  // WEEK 11 STATES
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState("");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // RESET FORM
  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      password: "",
      age: "",
      mobile: ""
    });

    setErrors({});
  };

  // FETCH USERS
  useEffect(() => {

    const fetchUsers = async () => {

      try {

        setApiError("");

        const url =
          role === "admin"
            ? `http://localhost:3000/users?page=${page}&limit=${limit}&search=${search}`
            : "http://localhost:3000/users/me";

        const res = await fetch(url, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (res.status === 401) {
          localStorage.clear();
          window.location.href = "/";
          return;
        }

        const data = await res.json();

        if (!res.ok) {
          setApiError(data.message);
          return;
        }

        if (role === "admin") {
          setUsers(data.users);
          setTotal(data.total);
        } else {
          setUsers([data]);
          setTotal(1);
        }

      } catch (err) {

        setApiError("Failed to load users");

      }
    };

    fetchUsers();

  }, [page, search]);



  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };



  // SEARCH
  const handleSearch = (e) => {

    setSearch(e.target.value);

    setPage(1);

  };



  // SUBMIT
  const handleSubmit = async (e) => {

    e.preventDefault();

    let newErrors = {};

    if (!formData.name) {
      newErrors.name = "Required";
    }

    if (!formData.email) {
      newErrors.email = "Required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Invalid email";
    }

    if (!formData.password) {
      newErrors.password = "Required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Minimum 6 characters";
    }

    if (!formData.age) {
      newErrors.age = "Required";
    }

    if (!formData.mobile) {
      newErrors.mobile = "Required";
    } else if (formData.mobile.length !== 10) {
      newErrors.mobile = "Must be 10 digits";
    }

    if (Object.keys(newErrors).length > 0) {

      setErrors(newErrors);

      return;
    }

    try {

      setLoading(true);

      setErrors({});

      setApiError("");

      const res = await fetch(
        "http://localhost:3000/users",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },

          body: JSON.stringify(formData)
        }
      );

      const data = await res.json();

      if (!res.ok) {

        setApiError(data.message);

        setLoading(false);

        return;
      }

      setUsers([data, ...users]);

      resetForm();

      setShowForm(false);

      alert("User added successfully");

    } catch (err) {

      setApiError("Failed to add user");

    } finally {

      setLoading(false);

    }
  };



  // DELETE USER
  const handleDelete = async (index, id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {

      setLoading(true);

      const res = await fetch(
        `http://localhost:3000/users/${id}`,
        {
          method: "DELETE",

          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await res.json();

      if (!res.ok) {

        setApiError(data.message);

        setLoading(false);

        return;
      }

      setUsers(users.filter((_, i) => i !== index));

      alert("User deleted successfully");

    } catch (err) {

      setApiError("Delete failed");

    } finally {

      setLoading(false);

    }
  };



  const totalPages = Math.ceil(total / limit);



  return(

    <div className="min-h-screen"
      style={{ background:"radial-gradient(ellipse 80% 80% at 50% -10%,#312e81 0%,#0f0f11 60%)" }}>

      <Navbar />

      <div className="max-w-6xl mx-auto p-6">

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={handleSearch}
          className="w-full mb-5 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white placeholder-white/30"
        />

        {/* BUTTONS */}
        <div className="flex gap-4 mb-6">

          {/* ADD USER */}
          <button
            onClick={() => {
              resetForm();
              setShowForm(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl flex items-center gap-2 shadow-lg"
          >
            <FaUserPlus />
            Add User
          </button>

          <button
            onClick={() => setUsers([])}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
          >
            Clear All
          </button>

        </div>


        {/* API ERROR */}
        {apiError && (
          <p className="text-red-400 text-sm mb-4">
            {apiError}
          </p>
        )}


        {/* FORM MODAL */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">

            <div
              className="w-96 rounded-2xl border border-white/10 backdrop-blur-2xl p-6"
              style={{ background: "rgba(15,15,20,0.92)" }}
            >

              <h2 className="text-white text-lg mb-4 text-center">
                Add User
              </h2>

              <form onSubmit={handleSubmit} className="space-y-3">

                <input
                  name="name"
                  value={formData.name || ""}
                  onChange={handleChange}
                  placeholder="name"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white"
                />

                <input
                  name="email"
                  value={formData.email || ""}
                  onChange={handleChange}
                  placeholder="email"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white"
                />

                <input
                  name="password"
                  value={formData.password || ""}
                  onChange={handleChange}
                  placeholder="password"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white"
                />

                <input
                  name="age"
                  value={formData.age || ""}
                  onChange={handleChange}
                  placeholder="age"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white"
                />

                <input
                  name="mobile"
                  value={formData.mobile || ""}
                  onChange={handleChange}
                  placeholder="mobile"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-white"
                />

                <button
                  disabled={loading}
                  className="w-full bg-indigo-600 py-2 rounded-xl text-white disabled:opacity-50"
                >
                  {loading ? "Saving..." : "Submit"}
                </button>

              </form>

            </div>

          </div>
        )}


        {/* TABLE */}
        <div
          className="rounded-2xl border border-white/10 backdrop-blur-2xl p-6"
          style={{ background:"rgba(15,15,20,0.75)" }}
        >

          <table className="w-full text-white text-sm">

            <thead>
              <tr className="text-white/60 border-b border-white/10">
                <th className="p-3 text-left">Name</th>
                <th>Email</th>
                <th>Password</th>
                <th>Age</th>
                <th>Mobile</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {users.map((user, index) => (

                <tr
                  key={index}
                  className="border-b border-white/5 hover:bg-white/5"
                >

                  <td className="p-3">{user.name}</td>

                  <td>{user.email}</td>

                  <td>••••••</td>

                  <td>{user.age}</td>

                  <td>{user.mobile}</td>

                  <td>

                    {role === "admin" && (

                      <button
                        onClick={() => handleDelete(index, user.id)}
                        className="bg-red-500 px-3 py-1 rounded text-white"
                      >
                        Delete
                      </button>

                    )}

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        {/* PAGINATION */}
        <div className="flex items-center justify-center gap-2 mt-6 text-white">

          {/* PREV */}
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40"
          >
            Prev
          </button>

          {/* PAGE NUMBERS */}
          {Array.from(
            { length: totalPages },
            (_, i) => i + 1
          ).map((p) => (

            <button
              key={p}
              onClick={() => setPage(p)}
              className={`px-3 py-1 rounded-lg ${
                page === p
                  ? "bg-indigo-600 text-white"
                  : "bg-white/10 hover:bg-white/20"
              }`}
            >
              {p}
            </button>

          ))}

          {/* NEXT */}
          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
            className="px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40"
          >
            Next
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;