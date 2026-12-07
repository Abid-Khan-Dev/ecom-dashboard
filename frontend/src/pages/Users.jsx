
import { useEffect, useState } from "react";
import api from "../api/clientApi.js";

function Users() {
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [users, setUsers] = useState([]);
    const [update, setUpdate] = useState('')

    const getUsers = async () => {
        // const { data } = await axios.get('http://localhost:4000/users', { withCredentials: true })  
        const { data } = await api.get('/users')
        setUsers(data)
    }


    const handleSubmit = async () => {

        if (update) {
            const { data } = await api.post('/updateUser', { name, _id: update._id })
        } else {
            const { data } = await api.post('/users', { name })
        }

        getUsers()
        setShowForm(false);
    };





    const handleEdit = (data) => {
        setUpdate(data)
        setName(data.name)
        setShowForm(true)
    }


    const handleDelete = async (id) => {
        const { data } = await api.post('/deleteUser', { id })
        getUsers()
    }

    useEffect(() => {
        getUsers()
    }, [])

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold">Users</h1>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="bg-gray-900 text-white px-4 py-2 rounded"
                >
                    Add
                </button>
            </div>

            {showForm && (
                <div
                    className="bg-white border rounded p-4 mb-6 flex gap-3"
                >
                    <input
                        type="text"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                        className="flex-1 border rounded px-3 py-2"
                    />
                    <button
                        type="submit"
                        onClick={handleSubmit}
                        className="bg-gray-900 text-white px-4 py-2 rounded"
                    >
                        Save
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
                                <span className="mr-6" onClick={() => handleEdit(User)}>Edit</span>
                                <span onClick={() => handleDelete(User._id)}>Delete</span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default Users;
