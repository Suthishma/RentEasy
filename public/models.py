from django.db import models
from django.conf import settings


class Amenity(models.Model):
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name


class Property(models.Model):

    TYPE_CHOICES = [
        ('Apartment', 'Apartment'),
        ('Villa', 'Villa'),
        ('Studio', 'Studio'),
        ('House', 'House'),
        ('Cottage', 'Cottage'),
    ]

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
        ('cancelled','Cancelled'),
    ]

    AVAILABILITY_CHOICES = [
        ('available', 'Available'),
        ('booked', 'Booked'),
        ('rented', 'Rented'),
        ('maintenance', 'Under Maintenance'),
     ]

    owner = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='properties'
    )

    # Basic Information
    title = models.CharField(max_length=200)
    property_type = models.CharField(
        max_length=50,
        choices=TYPE_CHOICES
    )

    description = models.TextField()

    # Location Details
    location = models.CharField(max_length=200)
    district = models.CharField(max_length=100)
    address = models.TextField()

    # Property Specifications
    bhk = models.CharField(max_length=20)
    bath = models.PositiveIntegerField()
    area = models.PositiveIntegerField(help_text="Area in sq.ft")
    bedrooms = models.PositiveIntegerField(default=1)

    guests = models.PositiveIntegerField(default=1)

    

    # Pricing
    price = models.PositiveIntegerField(
        help_text="Monthly rent"
    )

    security_deposit = models.PositiveIntegerField(
        default=0
    )

    # Main Display Image
    image = models.ImageField(
        upload_to='properties/',
        blank=True,
        null=True
    )

    # Features
    furnished = models.BooleanField(default=False)
    parking = models.BooleanField(default=False)
    wifi = models.BooleanField(default=False)
    balcony = models.BooleanField(default=False)
    ac = models.BooleanField(default=False)
    lift = models.BooleanField(default=False)
    pet_friendly = models.BooleanField(default=False)
    power_backup = models.BooleanField(default=False)

    # Amenities
    amenities = models.ManyToManyField(
        Amenity,
        blank=True
    )

    # Contact Information
    contact_name = models.CharField(max_length=100)
    contact_phone = models.CharField(max_length=15)

    # Property Status
    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    availability = models.CharField(
            max_length=20,
            choices=AVAILABILITY_CHOICES,
            default='available'
     )

    is_available = models.BooleanField(default=True)

    # Reviews
    rating = models.FloatField(default=0.0)

    # Dates
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    available_from = models.DateField(
    null=True,
    blank=True
)

    def __str__(self):
        return self.title


class PropertyImage(models.Model):

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name='images'
    )

    image = models.ImageField(
        upload_to='property_gallery/'
    )

    def __str__(self):
        return f"{self.property.title} Image"


class Review(models.Model):

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name='reviews'
    )

    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    rating = models.PositiveSmallIntegerField()

    comment = models.TextField()
    owner_reply = models.TextField(
    blank=True,
    null=True
    )

    created_at = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return f"{self.user} - {self.property.title}"


class Booking(models.Model):

    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('approved', 'Approved'),
        ("move_out_requested","Move Out Requested"),
        ('rejected', 'Rejected'),
        ('cancelled', 'Cancelled'),
        ("completed","Completed"),
    ]

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name='bookings'
    )

    tenant = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    move_in_date = models.DateField()

    duration = models.PositiveIntegerField()

    payment_method = models.CharField(
        max_length=30,
        null=True,
        blank=True
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default='pending'
    )

    booked_at = models.DateTimeField(
        auto_now_add=True
    )

    tenant_cancel_reason = models.TextField(
        blank=True,
        null=True
    )

    status_reason = models.TextField(
        blank=True,
        null=True
    )

    owner_response = models.TextField(
        blank=True,
        null=True
    )

    move_out_date = models.DateField(
        blank=True,
        null=True
    )

    def __str__(self):
        return f"{self.tenant} - {self.property.title}"
    

class ReviewImage(models.Model):

    review = models.ForeignKey(
        Review,
        on_delete=models.CASCADE,
        related_name="images"
    )

    image = models.ImageField(
        upload_to="review_images/"
    )

    def __str__(self):
        return f"Image for Review {self.review.id}"




from django.db import models
from django.contrib.auth.models import User

class Wishlist(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='wishlist_items'
    )

    property = models.ForeignKey(
        Property,
        on_delete=models.CASCADE,
        related_name='wishlisted_by'
    )

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('user', 'property')