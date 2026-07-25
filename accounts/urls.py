from django.urls import path
from . import views


urlpatterns = [
    
    # path('login/', views.user_login, name='login'),
    # path('register/', views.register, name='register'),
    # path('tenant-dashboard/', views.tenant_dashboard, name='tenant_dashboard'),
    # path('booking/cancel/<int:booking_id>/', views.cancel_booking, name='cancel_booking'),
    # path('create_booking/<int:property_id>/', views.create_booking, name='create_booking'),
    # path('logout/', views.user_logout, name='logout'),
    # path('receipt/<int:booking_id>/', views.download_receipt, name='download_receipt'),
    # path('update-profile/',views.update_profile,name='update_profile'),
    # path('password-change/',views.tenant_change_password,name='tenant_password_change'),
#     path("owner-dashboard/",views.owner_dashboard,name="owner_dashboard"),
#     path("booking/<int:booking_id>/approve/",views.approve_booking,name="approve_booking"),
#     path("booking/<int:booking_id>/reject/",views.reject_booking,name="reject_booking"),
#     path("add-property/", views.add_property, name="add_property"),
#     path("property/edit/<int:property_id>/",views.edit_property,name="edit_property"),
#     path("property/delete/<int:property_id>/",views.delete_property,name="delete_property"),
#     path(
#     "delete-image/<int:image_id>/",
#     views.delete_property_image,
#     name="delete_property_image"
# ),
# path(
#     "property/<int:property_id>/set-cover/<int:image_id>/",
#     views.set_cover_image,
#     name="set_cover_image"
# ),
# path(
#     "owner-property/<int:property_id>/",
#     views.view_property_details,
#     name="view_property_details"
# ),

# path(
#     "reply-review/<int:review_id>/",
#     views.reply_review,
#     name="reply_review"
# ),

# path(
#     "owner/profile/",
#     views.owner_profile,
#     name="owner_profile"
# ),

# path(
#     'change-password/',
#     views.change_password,
#     name='change_password'
# ),




############api urls

path("api/me/", views.current_user, name="current_user"),
path("login/",views.user_login,name="api-login"),
path("logout/",views.user_logout,name="api-logout"),
path("booking/<int:property_id>/", views.create_booking_api,name="create-booking"),
path("api/tenant/dashboard/", views.tenant_dashboard_api, name="tenant_dashboard_api"),
path("api/accounts/wishlist/add/<int:property_id>/", views.add_to_wishlist_api),
path("api/accounts/wishlist/remove/<int:property_id>/", views.remove_from_wishlist_api),
path("api/properties/<int:property_id>/can-review/", views.can_review_property),
path("api/properties/<int:property_id>/review/", views.add_review_api),
path("api/download-receipt/<int:booking_id>/", views.download_receipt_api),
path("api/csrf/", views.csrf, name="csrf"),
path("api/booking/cancel/<int:booking_id>/", views.cancel_booking_api),
path("api/wishlist/remove/<int:property_id>/",views.remove_wishlist_api,name="remove_wishlist_api",),
path("api/tenant/profile/update/",views.update_profile_api,name="update_profile_api"),
path("api/tenant/change-password/",views.tenant_change_password_api,name="tenant_change_password_api",),
path("api/review/delete/<int:review_id>/",views.delete_review_api,name="delete_review_api",),
path("api/booking/delete/<int:booking_id>/",views.delete_booking_api,name="delete_booking_api",),
path("api/tenant/request-move-out/<int:booking_id>/",views.request_move_out,),
path("api/register/",views.register_api, name="register_api",),
path("api/owner/dashboard/",views.owner_dashboard_api),
path("api/owner/property/<int:property_id>/",views.owner_property_details_api,),
path("api/owner/add-property/",views.add_property_api,name="add_property_api",),
path("api/amenities/",views.amenities_api,name="amenities_api",),
path("api/owner/edit-property/<int:property_id>/",views.edit_property_api,name="edit_property_api",),
path("api/owner/delete-property-image/<int:image_id>/",views.delete_property_image_api),
path("api/owner/property/<int:property_id>/cover/<int:image_id>/",views.set_cover_image_api),
path("api/owner/delete-property/<int:property_id>/",views.delete_property_api,name="delete_property_api",),
path("api/owner/approve-booking/<int:booking_id>/",views.approve_booking_api,name="approve_booking_api",),
path("api/owner/reject-booking/<int:booking_id>/",views.reject_booking_api,name="reject_booking_api",),
path("api/owner/cancel-booking/<int:booking_id>/",views.owner_cancel_booking),
path("api/owner/approve-move-out/<int:booking_id>/",views.approve_move_out,),
path("api/owner/reply-review/<int:review_id>/",views.reply_review_api,),
path("api/owner/profile/",views.owner_profile_api,name="owner_profile_api"),
path("api/owner/profile/update/",views.update_owner_profile_api,name="update_owner_profile_api"),
path("api/owner/owner-change-password/",views.change_password_api,name="change_password_api",),
path("api/tenant/booking-history/",views.tenant_booking_history_api,),
path("api/owner/booking-history/",views.owner_booking_history_api,name="owner_booking_history_api"),
path("api/owner/approve-cancellation/<int:booking_id>/",views.approve_cancellation_api,),
# path("api/owner/reject-cancellation/<int:booking_id>/",views.reject_cancellation_api,),


]