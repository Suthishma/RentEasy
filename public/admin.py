from django.contrib import admin
from .models import Amenity,Property,PropertyImage,Review,Booking

# Register your models here.
admin.site.register(Amenity)
admin.site.register(PropertyImage)
admin.site.register(Review)
admin.site.register(Booking)



@admin.register(Property)
class PropertyAdmin(admin.ModelAdmin):
    list_display = (
        "title",
        "owner",
        "status",
        "price",
        "district"
    )

    list_filter = (
        "status",
        "district"
    )

    search_fields = (
        "title",
        "location"
    )