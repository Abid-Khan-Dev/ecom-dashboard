import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'

function ProtectedRoutes() {
    const [categories, setCategories] = useState(null)
    const [isLogin, setIsLogin] = useState(false)

    const getCategories = async () => {
        try {
            const res = await axios.get('http://localhost:4000/categories', {
                withCredentials: true
            })

            if (res.status === 200) {
                setCategories(res.data)
                setIsLogin(true)
            }
            console.log(res);
        } catch (error) {
            console.log(error);
            setIsLogin(false)
        }

    }
    useEffect(() => {
        getCategories()
    }, [])

    if (categories === null) {
        return (
            <div>Checking</div>
        )
    }

    return isLogin ? <Outlet /> : <Navigate to="/login" />
}


export default ProtectedRoutes