import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Browse from "./pages/Browse";
import PropertyDetails from "./pages/PropertyDetails";
import Login from "./pages/Login";
import MainLayout from "./layout/MainLayout";
import AuthLayout from "./layout/AuthLayout";
import TenantDashboard from "./pages/TenantDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import TenantLayout from "./layout/TenantLayout";
import AddReview from "./pages/AddReview";
import ChangePassword from "./pages/ChangePassword";
import Register from "./pages/Register";
import OwnerLayout from "./layout/OwnerLayout";
import OwnerDashboard from "./pages/OwnerDashboard";
import OwnerPropertyDetails from "./pages/OwnerPropertyDetails";
import AddProperty from "./pages/AddProperty";
import EditProperty from "./pages/EditProperty";
import OwnerProfile from "./pages/OwnerProfile";
import OwnerChangePassword from "./pages/OwnerChangePassword";
import TenantBookingHistory from "./pages/TenantBookingHistory";
import OwnerBookingHistory from "./pages/OwnerBookingHistory";
import AdminLayout from "./layout/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import ManageUsers from "./pages/ManageUsers";
import UserDetail from "./pages/UserDetail";
import ManageOwners from "./pages/ManageOwners";
import OwnerDetail from "./pages/OwnerDetail";
import ManageProperties from "./pages/ManageProperties";
import AdminPropertyDetail from "./pages/AdminPropertyDetail";
import ManageBookings from "./pages/ManageBookings";
import BookingDetail from "./pages/BookingDetail";
import AdminProfile from "./pages/AdminProfile";
import AdminChangePassword from "./pages/AdminChangePassword";
import AccessDenied from "./pages/AccessDenied";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* PUBLIC */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>

        {/* MAIN SITE */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/browse" element={<Browse />} />
          <Route path="/property/:id" element={<PropertyDetails />} />
        </Route>

        {/* TENANT AREA (PROTECTED) */}
        <Route
          element={
            <ProtectedRoute allowedRoles={["tenant"]}>
              <TenantLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/tenant-dashboard" element={<TenantDashboard />} />
          <Route path="/add-review/:propertyId" element={<AddReview />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/tenant/booking-history" element={<TenantBookingHistory />}/>
        </Route>


        {/* OWNER AREA (PROTECTED) */}
          <Route
            element={
              <ProtectedRoute allowedRoles={["owner"]}>
                <OwnerLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/owner-dashboard" element={<OwnerDashboard />} />
            <Route path="/owner/property/:id" element={<OwnerPropertyDetails />}/>
            <Route path="/add-property" element={<AddProperty />} />
            <Route path="/owner/edit-property/:id" element={<EditProperty />} />
            <Route path="/owner/owner-profile" element={<OwnerProfile />} />
            <Route path="/owner/owner-change-password" element={<OwnerChangePassword />} />
            <Route path="/owner/booking-history" element={<OwnerBookingHistory />}/>
          </Route>



            <Route path="/admin/access-denied" element={<AccessDenied />} />


          {/* Admin Route */}
          <Route
            element={
                <ProtectedRoute allowedRoles={["admin"]}>
                    <AdminLayout />
                </ProtectedRoute>
            }>
              
            <Route path="/admin/dashboard" element={<AdminDashboard />}/>
            <Route path="/admin/users" element={<ManageUsers />} />
            <Route path="/admin/user-detail/:id" element={<UserDetail />} />
            <Route path="/admin/owners" element={<ManageOwners />} />
            <Route path="/admin/owner-detail/:id" element={<OwnerDetail />} />
            <Route path="/admin/properties" element={<ManageProperties />} />
            <Route path="/admin/properties/:id" element={<AdminPropertyDetail />} />
            <Route path="/admin/bookings/" element={<ManageBookings />} />
            <Route path="/admin/booking-detail/:id" element={<BookingDetail />} />
            <Route path="/admin/profile" element={<AdminProfile />} />
            <Route path="/admin/change-password" element={<AdminChangePassword />} />


          </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;