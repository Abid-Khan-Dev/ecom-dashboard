import { useEffect, useState } from "react";
import api from "../api/clientApi.js";

function Users() {
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [users, setUsers] = useState([]);
    const [update, setUpdate] = useState(null);

    const getUsers = async () => {
        const { data } = await api.get('/users');
        setUsers(data);
    };

    const resetForm = () => {
        setName("");
        setEmail("");
        setPassword("");
        setUpdate(null);
        setShowForm(false);
    };

    const handleSubmit = async () => {
        if (!name || !email || (!update && !password)) {
            alert("Please fill all required fields");
            return;
        }

        try {
            if (update) {
                // password sirf tab bhejo jab user ne naya likha h

                await api.post('/updateUser', { _id: update._id, name, email, password });
            } else {
                await api.post('/users', { name, email, password });
            }
            await getUsers();
            resetForm();
        } catch (err) {
            console.log(err);
            alert(err.response?.data?.message || "Something went wrong");
        }
    };

    const handleEdit = (user) => {
        setUpdate(user);
        setName(user.name);
        setEmail(user.email);
        setPassword("");
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        await api.post('/deleteUser', { id });
        getUsers();
    };

    useEffect(() => {
        getUsers();
    }, []);

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold">Users</h1>
                <button
                    onClick={() => {
                        if (showForm) resetForm();
                        else setShowForm(true);
                    }}
                    className="bg-gray-900 text-white px-4 py-2 rounded"
                >
                    {showForm ? "Cancel" : "Add"}
                </button>
            </div>

            {showForm && (
                <div className="bg-white border rounded p-4 mb-6 flex flex-wrap gap-3">
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="flex-1 min-w-[160px] border rounded px-3 py-2"
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="flex-1 min-w-[160px] border rounded px-3 py-2"
                    />
                    <input
                        type="password"
                        placeholder={update ? "New password (optional)" : "Password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="flex-1 min-w-[160px] border rounded px-3 py-2"
                    />
                    <button
                        onClick={handleSubmit}
                        className="bg-gray-900 text-white px-4 py-2 rounded"
                    >
                        {update ? "Update" : "Save"}
                    </button>
                </div>
            )}

            <table className="w-full bg-white border rounded text-left">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="p-3">#</th>
                        <th className="p-3">Name</th>
                        <th className="p-3">Email</th>
                        <th className="p-3">Role</th>
                        <th className="p-3">actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.map((User, index) => (
                        <tr key={User._id} className="border-t">
                            <td className="p-3">{index + 1}</td>
                            <td className="p-3">{User.name}</td>
                            <td className="p-3">{User.email}</td>
                            <td className="p-3">{User.role}</td>
                            <td className="p-3">
                                <span className="mr-6 cursor-pointer" onClick={() => handleEdit(User)}>Edit</span>
                                <span className="cursor-pointer" onClick={() => handleDelete(User._id)}>Delete</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Users;