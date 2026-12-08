
import React, { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import api from '../api/clientApi'

function PublicRoutes() {
    const [categories, setCategories] = useState(null)
    const [isLogin, setIsLogin] = useState(false)
    const [loading, setLoading] = useState(true)

    const getCategories = async () => {
        try {
            const res = await api.get('/currentUser')
            console.log(res);

            if (res.status === 200) {
                setCategories(res.data)
                setIsLogin(true)



            }
            setLoading(false)
            console.log(res);
        } catch (error) {
            console.log(error);
            setIsLogin(false)
            setLoading(false)
        }


    }
    useEffect(() => {
        getCategories()
    }, [])

    if (loading) {
        return (
            <div>Checking</div>
        )
    }

    return isLogin ? <Navigate to="/products" replace /> : <Outlet />
}


export default PublicRoutes