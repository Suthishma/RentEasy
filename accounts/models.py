from django.db import models
from django.conf import settings
from django.contrib.auth.models import User

class UserProfile(models.Model):

    ROLE_CHOICES = [
        ('tenant', 'Tenant'),
        ('owner', 'Owner'),
    ]


    full_name = models.CharField(max_length=100,
    blank=True,
    null=True)


    user = models.OneToOneField(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='tenant'
    )

    phone = models.CharField(
        max_length=15,
        blank=True
    )

    location = models.CharField(max_length=100,blank=True,
    null=True)

    def __str__(self):
        return self.user.email
    


