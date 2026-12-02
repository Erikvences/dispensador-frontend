import { BrowserRouter, Route, Routes } from "react-router-dom";

import Login from "../pages/auth/Login";
import RegisterVisitor from "../pages/auth/RegisterVisitor";
import VerifyEmail from "../pages/auth/VerifyEmail";
import Register from "../pages/auth/Register";

import UserDashboard from "../pages/user/Dashboard";
import AdminDashboard from "../pages/admin/DashboardAdmin";
import GenerateQR from "../pages/user/GenerateQR";
import SelectQuantity from "../pages/user/SelectQuantity";
import VisitorInfo from "../pages/user/VisitorInfo";
import MyHistory from "../pages/user/MyHistory";
import Profile from "../pages/user/Profile";
import DashboardAdmin from "../pages/admin/DashboardAdmin";
import Usuarios from "../pages/admin/Usuarios";
import Dispensador from "../pages/admin/Dispensador";
import Reportes from "../pages/admin/Reportes";
import Dispensing from "../pages/user/Dispensing";
import Completed from "../pages/user/Completed";
import ChangePassword from "../pages/user/ChangePassword";
import Historial from "../pages/admin/Historial";
import ProfileAdmin from "../pages/admin/ProfileAdmin";
import Alertas from "../pages/admin/Alertas";
import IncidenciasAdmin from "../pages/admin/IncidenciasAdmin";

function AppRouter() {
    return (

        <BrowserRouter>

            <Routes>

                <Route path="/" element={<Login />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route path="/registro-visitante" element={<RegisterVisitor />} />

                <Route path="/verificar-correo" element={<VerifyEmail />} />

                <Route path="/dashboard" element={<UserDashboard />} />

                <Route path="/admin" element={<AdminDashboard />} />

                <Route path="/qr" element={<GenerateQR />} />
                
                <Route path="/select-quantity" element={<SelectQuantity />} />

                <Route path="/visitor-info" element={<VisitorInfo />} />

                <Route path="/historial" element={<MyHistory />} />

                <Route path="/profile" element={<Profile/>} />

                <Route path="/admin/dashboard" element={<DashboardAdmin/>} />

                <Route path="/admin/usuarios" element={<Usuarios/>} />

                <Route path="/admin/dispensador" element={<Dispensador/>} />

                <Route path="/admin/reportes" element={<Reportes/>} />

                <Route path="/dispensing" element={<Dispensing />} />

                <Route path="/completed" element={<Completed />} />

                <Route path="/change-password" element={<ChangePassword />} />

                <Route path="/admin/historial" element={<Historial/>} />

                <Route path="/admin/profile" element={<ProfileAdmin />} />

                <Route path="/admin/alertas" element={<Alertas />} />

                <Route path="/admin/incidencias" element={<IncidenciasAdmin />} />

            </Routes>

        </BrowserRouter>

    );
}

export default AppRouter;