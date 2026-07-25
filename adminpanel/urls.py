from django.urls import path
from . import views
from django.contrib.auth import views as auth_views


urlpatterns = [

    # path(
    #     'dashboard/',
    #     views.admin_dashboard,
    #     name='admin_dashboard'
    # ),

path("properties/<int:property_id>/",views.admin_property_detail,name="admin_property_detail"),
path("manage_properties/",views.manage_properties,name="manage_properties"),

path("manage_bookings/",views.manage_bookings,name="manage_bookings"),


path("bookings/<int:booking_id>/",views.admin_booking_detail,name="admin_booking_detail"),

path("owners/",views.manage_owners,name="manage_owners"),

path("owners/<int:owner_id>/",views.owner_detail,name="owner_detail"),


path("users/",views.manage_users,name="manage_users"),

path("users/<int:user_id>/",views.user_detail,name="user_detail"),

path('users/<int:user_id>/toggle/', views.toggle_user_status, name='toggle_user_status'),


# admin_panel/urls.py

path("profile/", views.admin_profile, name="admin_profile"),
path(
    'admin-change-password/',
    auth_views.PasswordChangeView.as_view(
        template_name='admin_panel/admin_change_password.html',
        success_url='/dashboard/'
    ),name='admin_change_password'),












##########api urls

path("api/admin/dashboard/",views.admin_dashboard_api,name="admin_dashboard_api"),
path("api/admin/users/",views.manage_users_api,name="manage_users_api",),
path("api/admin/user-detail/<int:user_id>/", views.user_detail_api),
path("api/admin/users/<int:user_id>/toggle/",views.toggle_user_status_api,name="toggle_user_status_api"),
path("api/admin/owners/",views.manage_owners_api,name="manage_owners_api"),
path("api/admin/owner-detail/<int:owner_id>/",views.owner_detail_api,name="owner_detail_api"),
path("api/admin/owners/<int:owner_id>/toggle/", views.toggle_owner_status_api, name="toggle_owner_status_api",),
path("api/admin/properties/",views.manage_properties_api,name="manage_properties_api",),
path("api/admin/property-details/<int:property_id>/", views.property_detail_api, name="property_detail_api"),
path("api/admin/property-status/<int:property_id>/",views.update_property_status, name="update_property_status",),
path("api/admin/locations/",views.location_list_api),
path("api/admin/property-locations/",views.property_location_list_api),
path("api/admin/property-types/",views.property_type_list_api,),
path("api/admin/bookings/",views.manage_bookings_api,),
path("api/admin/booking-detail/<int:booking_id>/",views.booking_detail_api,),
path("api/admin/booking-status/<int:booking_id>/",views.update_booking_status_api,),
path("api/admin/profile/",views.admin_profile_api,),
path("api/admin/change-password/",views.admin_change_password_api,),

path("api/admin/update-password/",views.update_admin_password_api,),
path("api/admin/access-denied/",views.access_denied_api,),

]

