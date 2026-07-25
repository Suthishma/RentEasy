import React from 'react'
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/AdminSidebar";
import AdminTopbar from "../components/AdminTopbar";
import "../assets/style/admin.css";
import "../assets/style/admin_dash.css";

function AdminLayout() {
  return (
    <>
        <AdminSidebar />

            <div className="main-wrap">

                <AdminTopbar title="Overview" />

                <main className="page-content">
                    <Outlet />
                </main>

            </div>
        
      
    </>
  );
}

export default AdminLayout
