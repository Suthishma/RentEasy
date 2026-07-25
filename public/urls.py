from django.urls import path
from . import views

urlpatterns=[
    path('',views.index,name="home"),
    path('browse/',views.browse,name='browse'),
    path('property/<int:pk>/',views.property_details,name='property_details'),
    # path("review/<int:property_id>/",views.add_review,name="add_review"),
    # path('wishlist/<int:property_id>/',views.add_to_wishlist,name='add_to_wishlist'),
    # path('wishlist/remove/<int:property_id>/',views.remove_from_wishlist,name='remove_from_wishlist'),

   
    #  api urls
    path("api/properties/",views.browse_properties,name="browse-properties"),
    path("api/properties/<int:pk>/",views.property_details,name="property_details_api",),
    # path("api/properties/<int:property_id>/book/",views.create_booking_api,name="create-booking-api"),
    # path("api/properties/<int:property_id>/wishlist/",views.add_to_wishlist_api,name="wishlist-api"),

    # path("api/properties/<int:property_id>/wishlist/remove/",views.remove_from_wishlist_api,name="wishlist-remove-api"),

    
]