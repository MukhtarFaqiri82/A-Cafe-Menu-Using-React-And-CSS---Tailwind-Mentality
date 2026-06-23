import { Route, Routes } from "react-router"
import Layout from "../Layout/Layout"
import Menu from "../Menu/Menu"
import Manager from "../Manager/Manager"

function MyRoutes() {
    const routes = [
        {
            path: '/',
            element: <Manager />,
            layout: true

        },
        {
            path: '/menu',
            element: <Menu />,
            layout: true
        },
    ]
    return (
        <Routes>
            {routes.map((route) => {
                return <Route path={route.path} element={route.layout ? <Layout>{route.element}</Layout> : route.element} />
            })}

            <Route path="*" element={<div>Error Not Found: 404</div>} />
        </Routes>
    )
}

export default MyRoutes