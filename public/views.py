from django.shortcuts import render,get_object_or_404,redirect
from public.models import Property,ReviewImage,Review
from django.contrib.auth import authenticate
from django.contrib.auth import login
from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.db.models import Q, Avg, Count
from .serializers import PropertySerializer
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from public.models import Wishlist 
# Create your views here.

def index(request):
    return render(request,'index.html')



def browse(request):

    properties = Property.objects.filter(
    status='approved',
    is_available=True
    ).annotate(
        avg_rating=Avg('reviews__rating'),
        review_count=Count('reviews')
    )
    search = request.GET.get('search')
    property_type = request.GET.get('type')
    max_price = request.GET.get('max_price')

    if search:
        properties = properties.filter(
            Q(title__icontains=search) |
            Q(location__icontains=search) |
            Q(district__icontains=search)
        )

    if property_type:
        properties = properties.filter(
            property_type=property_type
        )

    if max_price:
        properties = properties.filter(
            price__lte=max_price
        )

    context = {
        'properties': properties
    }

    return render(
        request,
        'browse.html',
        context
    )

from public.models import Property, Booking

def property_details(request, pk):

    property_obj = get_object_or_404(
        Property,
        pk=pk,
        status='approved'
    )

    already_booked = False

    if request.user.is_authenticated:
        already_booked = Booking.objects.filter(
            tenant=request.user,
            property=property_obj,
            status="pending"
        ).exists()

    context = {
        "property": property_obj,
        "already_booked": already_booked,
    }

    return render(
        request,
        "propertydetails.html",
        context
    )


# @login_required
# def add_review(request, property_id):

#     property_obj = Property.objects.get(id=property_id)

#     approved_booking = Booking.objects.filter(
#         tenant=request.user,
#         property=property_obj,
#         status="approved"
#     ).exists()

#     if not approved_booking:
#         messages.error(
#             request,
#             "You can review only approved bookings."
#         )
#         return redirect("tenant_dashboard")

#     if request.method == "POST":

#         review = Review.objects.create(
#             property=property_obj,
#             user=request.user,
#             rating=request.POST.get("rating"),
#             comment=request.POST.get("comment")
#         )

#         avg_rating = Review.objects.filter(
#             property=property_obj
#         ).aggregate(
#             Avg('rating')
#         )['rating__avg']

#         property_obj.rating = avg_rating
#         property_obj.save()

#         for image in request.FILES.getlist("images"):

#             ReviewImage.objects.create(
#                 review=review,
#                 image=image
#             )

#         messages.success(
#             request,
#             "Review submitted successfully."
#         )

#         return redirect("tenant_dashboard")

#     return render(
#         request,
#         "accounts/add_review.html",
#         {"property": property_obj}
#     )






# from django.contrib import messages
# from django.shortcuts import redirect, get_object_or_404
# from .models import Property, Wishlist

# def add_to_wishlist(request, property_id):

#     if not request.user.is_authenticated:
#         messages.warning(request, "Please login to add properties to wishlist.")
#         return redirect('login')

#     property_obj = get_object_or_404(Property, id=property_id)

#     wishlist_item, created = Wishlist.objects.get_or_create(
#         user=request.user,
#         property=property_obj
#     )

#     if created:
#         messages.success(request, "Property added to wishlist.")
#     else:
#         messages.info(request, "Property already exists in wishlist.")

#     return redirect('property_details', pk=property_id)


# from django.shortcuts import get_object_or_404, redirect
# from django.contrib import messages
# from .models import Wishlist

# def remove_from_wishlist(request, property_id):
#     if request.method == "POST":
#         Wishlist.objects.filter(
#             user=request.user,
#             property_id=property_id
#         ).delete()

#     messages.success(request, "Property removed from wishlist.")

#     return redirect('tenant_dashboard')









######################## rest api



@api_view(["GET"])
def browse_properties(request):

    properties = Property.objects.filter(
        status="approved",
        is_available=True
    ).annotate(
        avg_rating=Avg("reviews__rating"),
        review_count=Count("reviews")
    )

    search = request.GET.get("search")
    property_type = request.GET.get("type")
    max_price = request.GET.get("max_price")

    if search:
        properties = properties.filter(
            Q(title__icontains=search) |
            Q(location__icontains=search) |
            Q(district__icontains=search)
        )

    if property_type:
        properties = properties.filter(
            property_type=property_type
        )

    if max_price:
        properties = properties.filter(
            price__lte=max_price
        )

    serializer = PropertySerializer(properties, many=True)

    return Response(serializer.data)





@api_view(["GET"])
def property_details(request, pk):

    property_obj = get_object_or_404(
        Property.objects.annotate(
            avg_rating=Avg("reviews__rating"),
            review_count=Count("reviews")
        ),
        pk=pk,
        status="approved"
    )

    serializer = PropertySerializer(property_obj)

    data = serializer.data

    already_booked = False

    if request.user.is_authenticated:
        already_booked = Booking.objects.filter(
            tenant=request.user,
            property=property_obj,
            status__in=[
                "pending",
                "approved",
                "move_out_requested",
                ]
        ).exists()


    data["already_booked"] = already_booked
    is_in_wishlist = False

    if request.user.is_authenticated:
        is_in_wishlist = Wishlist.objects.filter(
            user=request.user,
            property=property_obj
        ).exists()

    data["is_in_wishlist"] = is_in_wishlist

    return Response(data)







# @api_view(["POST"])
# def add_to_wishlist_api(request, property_id):

#     if not request.user.is_authenticated:
#         return Response(
#             {"message": "Login required"},
#             status=status.HTTP_401_UNAUTHORIZED
#         )

#     property_obj = get_object_or_404(
#         Property,
#         id=property_id
#     )

#     wishlist_item, created = Wishlist.objects.get_or_create(
#         user=request.user,
#         property=property_obj
#     )

#     if created:
#         return Response(
#             {"message": "Property added to wishlist"},
#             status=status.HTTP_201_CREATED
#         )

#     return Response(
#         {"message": "Property already exists in wishlist"},
#         status=status.HTTP_200_OK
#     )


# @api_view(["DELETE"])
# def remove_from_wishlist_api(request, property_id):

#     if not request.user.is_authenticated:
#         return Response(
#             {"message": "Please login to add properties to wishlist."},
#             status=status.HTTP_401_UNAUTHORIZED
#         )

#     Wishlist.objects.filter(
#         user=request.user,
#         property_id=property_id
#     ).delete()

#     return Response(
#         {"message": "Property removed from wishlist"},
#         status=status.HTTP_200_OK
#     )