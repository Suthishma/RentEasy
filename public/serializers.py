from rest_framework import serializers
from .models import (
    Property,
    PropertyImage,
    Amenity,
    Review,
    ReviewImage
)


class PropertyImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = PropertyImage
        fields = ["id", "image"]


class AmenitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Amenity
        fields = ["id", "name"]


class ReviewImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = ReviewImage
        fields = ["id", "image"]


class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.CharField(source="user.username", read_only=True)
    images = ReviewImageSerializer(many=True, read_only=True)

    class Meta:
        model = Review
        fields = [
            "id",
            "username",
            "rating",
            "comment",
            "owner_reply",
            "created_at",
            "images",
        ]


class PropertySerializer(serializers.ModelSerializer):

    images = PropertyImageSerializer(many=True, read_only=True)

    amenities = AmenitySerializer(many=True, read_only=True)

    reviews = ReviewSerializer(many=True, read_only=True)

    avg_rating = serializers.FloatField(read_only=True)

    review_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Property
        fields = "__all__"