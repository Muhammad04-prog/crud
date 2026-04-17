import { useState, useEffect } from "react";
import { Menu, MenuItem, IconButton } from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";

const url = "https://696620a1f6de16bde44c4e0d.mockapi.io/data2";

export default function Crud() {
  const [students, setStudents] = useState([]);

  const [open, setOpen] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);

  const [idx, setIdx] = useState(null);

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState("");
  const [email, setEmail] = useState("");
  const [country, setCountry] = useState("");
  const [phone, setPhone] = useState("");

  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const openMenu = Boolean(anchorEl);

  async function getStudents() {
    const res = await fetch(url);
    const data = await res.json();
    setStudents(data);
  }
  useEffect(() => {
    getStudents();
  }, []);

  async function deleteUser(id) {
    await fetch(`${url}/${id}`, { method: "DELETE" });
    getStudents();
  }

  function openAddModal() {
    setName("");
    setAvatar("");
    setEmail("");
    setCountry("");
    setPhone("");

    setOpen(true);
  }

  async function addUser() {
    const newUser = {
      name,
      avatar,
      email,
      country,
      phone,
      status: false,
    };
    await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });
    setOpen(false);
    getStudents();
  }

  function openModalEdit(user) {
    setName(user.name);
    setAvatar(user.avatar);
    setEmail(user.email);
    setCountry(user.country);
    setPhone(user.phone);

    setIdx(user.id);
    setOpenEdit(true);
  }

  async function editUser() {
    const updatedUser = {
      name,
      avatar,
      email,
      country,
      phone,
    };
    await fetch(`${url}/${idx}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedUser),
    });

    setOpenEdit(false);
    getStudents();
  }

  function handleClick(event, user) {
    setAnchorEl(event.currentTarget);
    setSelectedUser(user);
  }

  function handleClose() {
    setAnchorEl(null);
    setSelectedUser(null);
  }

  return (
    <div className="p-6">
      <button
        onClick={openAddModal}
        className="bg-blue-500 text-white px-4 py-2 rounded mb-4"
      >
        Add User
      </button>
      <table className="w-full">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3">User</th>
            <th className="p-3">Country</th>
            <th className="p-3">Status</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((user) => (
            <tr key={user.id} className="border border-gray-300">
              <td className="p-3 flex gap-3 items-center">
                <img src={user.avatar} className="w-10 h-10 rounded-full" />
                <div>
                  <h3>{user.name}</h3>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </td>
              <td className="p-3">{user.country}</td>
              <td className="p-3">
                <span className="bg-gray-400 text-white px-2 py-1 rounded text-xs">
                  {user.status ? "ACTIVE" : "INACTIVE"}
                </span>
              </td>
              <td className="p-3">{user.phone}</td>
              <td className="p-3">
                <IconButton onClick={(e) => handleClick(e, user)}>
                  <MoreVertIcon />
                </IconButton>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Menu anchorEl={anchorEl} open={openMenu} onClose={handleClose}>
        <MenuItem onClick={() => {
          openModalEdit(selectedUser);
          handleClose();
        }}>
          Edit
        </MenuItem>
        <MenuItem onClick={() => {
          deleteUser(selectedUser.id);
          handleClose();
        }}>
          Delete
        </MenuItem>
      </Menu>
      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h2>Add User</h2>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="name" className="border w-full p-2 mb-2" />
            <input value={avatar} onChange={(e) => setAvatar(e.target.value)} placeholder="avatar" className="border w-full p-2 mb-2" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" className="border w-full p-2 mb-2" />
            <input value={country} onChange={(e) => setCountry(e.target.value)} placeholder="country" className="border w-full p-2 mb-2" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="phone" className="border w-full p-2 mb-2" />
            <button onClick={addUser} className="bg-green-500 text-white px-4 py-2 mr-2">
              Save
            </button>
            <button onClick={() => setOpen(false)}>Cancel</button>
          </div>
        </div>
      )}
      {openEdit && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
          <div className="bg-white p-6 rounded w-96">
            <h2>Edit User</h2>
            <input value={name} onChange={(e) => setName(e.target.value)} className="border w-full p-2 mb-2" />
            <input value={avatar} onChange={(e) => setAvatar(e.target.value)} className="border w-full p-2 mb-2" />
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="border w-full p-2 mb-2" />
            <input value={country} onChange={(e) => setCountry(e.target.value)} className="border w-full p-2 mb-2" />
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="border w-full p-2 mb-2" />
            <button onClick={editUser} className="bg-blue-500 text-white px-4 py-2 mr-2">
              Save
            </button>
            <button onClick={() => setOpenEdit(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}