from django.shortcuts import render,get_object_or_404
from django.contrib.auth.decorators import login_required
from accounts.models import UserProfile
from public.models import Property,Booking
from django.utils import timezone
# Create your views here.

# @login_required
# def admin_dashboard(request):
#     if not (request.user.is_staff or request.user.is_superuser):
#         return render(request,'admin_panel/access_denied.html')
    
#     total_users = UserProfile.objects.filter(role="tenant").count()
#     total_owners = UserProfile.objects.filter(role="owner").count()

#     total_properties = Property.objects.count()
#     total_bookings = Booking.objects.count()

#     pending_properties = Property.objects.filter(status="pending").select_related("owner")
    
#     context = {
#         "total_users":total_users,
#         "total_owners":total_owners,
#         "total_properties":total_properties,
#         "total_bookings":total_bookings,
#         "pending_approval_count":pending_properties.count(),
#         "pending_properties_list":pending_properties[:5],
#     }
#     return render(request,'admin_panel/admin_dashboard.html',context)
    





from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from public.models import Property 

@login_required
def admin_property_detail(request, property_id):
    # 🛡️ Access Control Security Guard
    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    property_obj = get_object_or_404(
    Property.objects.select_related(
        "owner"
    ).prefetch_related(
        "images",
        "amenities"
    ),
    id=property_id
)

    # Handle the verification actions (Approve / Reject)
    if request.method == "POST":
        action = request.POST.get("action")
        
        if action == "approve":
            property_obj.status = "approved" # Matches your model's choices
            property_obj.save()
            messages.success(request, f"'{property_obj.title}' has been approved and is now live!")
            return redirect("admin_dashboard") # Go back to dashboard queue
            
        elif action == "reject":
            property_obj.status = "rejected"
            property_obj.save()
            messages.warning(request, f"'{property_obj.title}' has been rejected.")
            return redirect("admin_dashboard")

    context = {
        "property": property_obj
    }
    
    # 💡 Render a dedicated detail template instead of the collective list
    return render(request, "admin_panel/property_detail.html", context)







from django.shortcuts import render, get_object_or_404, redirect
from django.contrib.auth.decorators import login_required
from django.db.models import Avg
from public.models import Property

@login_required
def manage_properties(request):
    # 🛡️ Access Control Security Guard
    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    # Fetch listings with optimal database pooling
    properties = Property.objects.select_related("owner__userprofile").all().order_by("-id")

    # Compute operational analytics metrics
    total_listings = properties.count()
    pending_count = properties.filter(status="pending").count()
    approved_count = properties.filter(status="approved").count()
    rejected_count = properties.filter(status="rejected").count()
    
    # Calculate average platform rating (fallback to 0.0 if no reviews exist)
    avg_rating = properties.aggregate(Avg('rating')).get('rating__avg') or 4.5

    context = {
        "properties": properties,
        "total_listings": total_listings,
        "pending_count": pending_count,
        "approved_count": approved_count,
        "rejected_count": rejected_count,
        "avg_rating": round(avg_rating, 1),
    }
    return render(request, "admin_panel/manage_properties.html", context)



from public.models import Booking
from django.contrib.auth.decorators import login_required

@login_required
def manage_bookings(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    bookings = Booking.objects.select_related(
        "tenant",
        "property"
    ).order_by("-booked_at")

    total_bookings = bookings.count()
    pending_bookings = bookings.filter(status="pending").count()
    approved_bookings = bookings.filter(status="approved").count()
    cancelled_bookings = bookings.filter(
        status__in=["cancelled", "rejected"]
    ).count()

    revenue = sum(
        booking.property.price
        for booking in bookings.filter(status="approved")
    )

    context = {
        "bookings": bookings,
        "total_bookings": total_bookings,
        "pending_bookings": pending_bookings,
        "approved_bookings": approved_bookings,
        "cancelled_bookings": cancelled_bookings,
        "revenue": revenue,
    }

    return render(
        request,
        "admin_panel/manage_bookings.html",
        context
    )



from django.contrib import messages
from django.shortcuts import redirect

@login_required
def admin_booking_detail(request, booking_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    booking = get_object_or_404(
        Booking.objects.select_related(
            "tenant",
            "tenant__userprofile",
            "property",
            "property__owner",
            "property__owner__userprofile"
        ),
        id=booking_id
    )


    tenant_booking_count = Booking.objects.filter(
        tenant=booking.tenant
    ).count()

    property_booking_count = Booking.objects.filter(
        property=booking.property
    ).count()

    flags = []

    if tenant_booking_count > 5:
        flags.append("Tenant has a high number of bookings.")

    if property_booking_count > 10:
        flags.append(
            f"Property has received {property_booking_count} booking requests."
        )

    if booking.property.status == "rejected":
        flags.append("Property was previously rejected.")

    profile = getattr(booking.tenant, "userprofile", None)

    if not profile or not profile.phone:
        flags.append("Tenant phone number is missing.")



    if request.method == "POST":

        action = request.POST.get("admin_action")

        
        if action == "reject":

            booking.status = "rejected"
            booking.save()

            messages.warning(
                request,
                "Booking rejected."
            )

        elif action == "cancel":

            booking.status = "cancelled"
            booking.save()

            other_approved = Booking.objects.filter(
                property=booking.property,
                status="approved"
            ).exclude(
                id=booking.id
            ).exists()

            if not other_approved:
                booking.property.availability = "available"
                booking.property.is_available = True
                booking.property.save()

            messages.warning(
                request,
                "Booking cancelled."
            )

        return redirect(
            "admin_booking_detail",
            booking_id=booking.id
            )

    

        

    return render(
        request,
        "admin_panel/booking_detail.html",
        {"booking": booking,
         "flags": flags,
         }
    )



from accounts.models import UserProfile
from public.models import Property, Booking

@login_required
def manage_owners(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    owners = UserProfile.objects.filter(
        role="owner"
    ).select_related("user")

    for owner in owners:
        properties = Property.objects.filter(owner=owner.user)

        owner.property_count = properties.count()

        owner.booking_count = Booking.objects.filter(
            property__owner=owner.user
        ).count()

        owner.revenue = sum(
            booking.property.price
            for booking in Booking.objects.filter(
                property__owner=owner.user,
                status="approved"
            )
        )


    total_owners = owners.count()
    # pending_owners = UserProfile.objects.filter(role="owner", is_verified=False, user__is_active=True).count()
    # verified_owners = UserProfile.objects.filter(role="owner", is_verified=True, user__is_active=True).count()
    # suspended_owners = UserProfile.objects.filter(role="owner", user__is_active=False).count()
    total_properties = Property.objects.count()

    context = {
        "owners": owners,
        # "pending_owners":pending_owners,
        # "verified_owners":verified_owners,
        # "suspended_owners":suspended_owners,
        "total_owners": total_owners,
        "total_properties": total_properties,
    }

    return render(
        request,
        "admin_panel/manage_owners.html",
        context
    )





from django.contrib.auth.decorators import login_required
from django.shortcuts import render, get_object_or_404, redirect
from django.contrib import messages

from accounts.models import UserProfile
from public.models import Property, Booking


@login_required
def owner_detail(request, owner_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    owner = get_object_or_404(
        UserProfile.objects.select_related("user"),
        id=owner_id,
        role="owner"
    )

    properties = Property.objects.filter(
        owner=owner.user
    )

    bookings = Booking.objects.filter(
        property__in=properties
    ).select_related(
        "tenant",
        "property"
    ).order_by("-booked_at")

    property_count = properties.count()

    booking_count = bookings.count()

    total_revenue = sum(
        booking.property.price
        for booking in bookings
        if booking.status == "approved"
    )

    for property_obj in properties:
        property_obj.active_bookings = Booking.objects.filter(
            property=property_obj,
            status="approved"
        ).count()

    owner.property_count = property_count
    owner.booking_count = booking_count
    owner.total_revenue = total_revenue

    if request.method == "POST":

        action = request.POST.get("admin_action")

        if action == "suspend":

            owner.user.is_active = False
            owner.user.save()

            messages.warning(
                request,
                "Owner account suspended successfully."
            )

        elif action == "activate":

            owner.user.is_active = True
            owner.user.save()

            messages.success(
                request,
                "Owner account reactivated successfully."
            )

        return redirect(
            "owner_detail",
            owner_id=owner.id
        )

    context = {
        "owner": owner,
        "properties": properties,
        "bookings": bookings,  # latest 10 bookings
    }

    return render(
        request,
        "admin_panel/owner_detail.html",
        context
    )



from django.contrib.auth.decorators import login_required
from django.contrib.auth.models import User
from accounts.models import UserProfile
from public.models import Booking,Review
from django.utils import timezone

@login_required
def manage_users(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    users = User.objects.filter(
        userprofile__role="tenant"
    ).select_related("userprofile")

    total_users = users.count()

    active_users = users.filter(is_active=True).count()

    blocked_users = users.filter(is_active=False).count()

    new_this_month = users.filter(
        date_joined__month=timezone.now().month,
        date_joined__year=timezone.now().year
    ).count()


    status = request.GET.get("status", "all")

    if status == "active":
        users = users.filter(is_active=True)

    elif status == "blocked":
        users = users.filter(is_active=False)


    sort = request.GET.get("sort")

    if sort == "az":
        users = users.order_by("userprofile__full_name")

    elif sort == "newest":
        users = users.order_by("-date_joined")

    elif sort == "oldest":
        users = users.order_by("date_joined")

    location = request.GET.get("location")

    if location:
        users = users.filter(
            userprofile__location__icontains=location
        )

    user_data = []


    for user in users:

        booking_count = Booking.objects.filter(
            tenant=user
        ).count()

        review_count = Review.objects.filter(
        user=user
        ).count()

        user_data.append({
            "user": user,
            "booking_count": booking_count,
            "review_count":review_count,
        })



    context = {
        "users": user_data,
        "total_users": total_users,
        "active_users": active_users,
        "blocked_users": blocked_users,
        "new_this_month": new_this_month,
    }

    return render(
        request,
        "admin_panel/manage_users.html",
        context
    )




from django.shortcuts import render, get_object_or_404
from django.contrib.auth.models import User
from public.models import Booking, Review

@login_required
def user_detail(request, user_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    user = get_object_or_404(
        User.objects.select_related("userprofile"),
        id=user_id,
        userprofile__role="tenant"
    )

    bookings = Booking.objects.filter(
        tenant=user
    ).select_related("property")

    reviews = Review.objects.filter(
        user=user
    ).select_related("property")

    booking_count = bookings.count()
    review_count = reviews.count()

    flags = []

    profile = user.userprofile

    # Missing profile information
    if not profile.phone:
        flags.append("Phone number is missing.")

    if not profile.location:
        flags.append("Location information is missing.")

    # Booking-related flags
    cancelled_bookings = bookings.filter(
        status__in=["cancelled", "rejected"]
    ).count()

    if cancelled_bookings >= 2:
        flags.append(
            f"Tenant has {cancelled_bookings} cancelled/rejected bookings."
        )

    # Excessive booking activity
    if booking_count > 10:
        flags.append(
            f"Tenant has made {bookings.count()} booking requests."
        )

    # Review-related flags
    low_rating_reviews = reviews.filter(
        rating__lte=2
    ).count()

    if low_rating_reviews >= 3:
        flags.append(
            f"Tenant submitted {low_rating_reviews} low-rated reviews."
        )

    # New account
    days_since_joined = (
        timezone.now() - user.date_joined
    ).days

    if days_since_joined < 7:
        flags.append(
            "Recently created account (less than 7 days old)."
        )
    risk_score = len(flags)

    if risk_score >= 4:
        risk_level = "High Risk"

    elif risk_score >= 2:
        risk_level = "Medium Risk"

    else:
        risk_level = "Low Risk"

    context = {
        "tenant": user,
        "bookings": bookings,
        "reviews": reviews,
        "booking_count": booking_count,
        "review_count": review_count,
        "flags":flags,
        "risk_score":risk_score,
        "risk_level":risk_level,
    }

    return render(
        request,
        "admin_panel/user_detail.html",
        context
    )


# --- ADD THIS NEW FUNCTION DIRECTLY BELOW YOUR EXISTNG VIEW ---
@login_required
def toggle_user_status(request, user_id):
    """View to handle blocking and unblocking a tenant account"""
    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")
        
    target_user = get_object_or_404(User, id=user_id)
    target_user.is_active = not target_user.is_active
    target_user.save()
    
    # Redirects back to the page the admin came from (either user detail or manage users list)
    return redirect(request.META.get('HTTP_REFERER', 'manage_users'))


def test_denied_view(request):
    # Renders the page instantly for previewing
    return render(request, "admin_panel/access_denied.html")




from django.contrib.auth.decorators import login_required
from django.shortcuts import render

@login_required
def admin_profile(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    return render(
        request,
        "admin_panel/admin_profile.html",
        {
            "admin_user": request.user
        }
    )



from django.contrib.auth.forms import PasswordChangeForm
from django.contrib.auth import update_session_auth_hash




@login_required
def admin_change_password(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return render(request, "admin_panel/access_denied.html")

    if request.method == "POST":

        form = PasswordChangeForm(
            request.user,
            request.POST
        )

        if form.is_valid():

            user = form.save()

            update_session_auth_hash(
                request,
                user
            )

            messages.success(
                request,
                "Password changed successfully."
            )

            return redirect("admin_change_password")

    else:
        form = PasswordChangeForm(request.user)

    return render(
        request,
        "admin_panel/admin_change_password.html",
        {"form": form}
    )
















########################api


from rest_framework.decorators import api_view, authentication_classes, permission_classes
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_dashboard_api(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    total_users = UserProfile.objects.filter(
        role="tenant"
    ).count()

    total_owners = UserProfile.objects.filter(
        role="owner"
    ).count()

    total_properties = Property.objects.count()

    total_bookings = Booking.objects.count()

    pending_properties = Property.objects.filter(
        status="pending"
    ).select_related("owner")

    return Response({

        "username": request.user.username,

        "total_users": total_users,

        "total_owners": total_owners,

        "total_properties": total_properties,

        "total_bookings": total_bookings,

        "pending_approval_count": pending_properties.count(),

        "pending_properties_list": [

            {

                "id": property.id,

                "title": property.title,

                "owner": property.owner.userprofile.full_name,

                "location": property.location,

                "status": property.get_status_display(),

            }

            for property in pending_properties[:5]

        ]

    })





import logging
@api_view(["GET"])
@permission_classes([IsAuthenticated])
def manage_users_api(request):
    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )
    users = User.objects.filter(
        userprofile__role="tenant"
    ).select_related("userprofile")

    total_users = users.count()

    active_users = users.filter(is_active=True).count()

    blocked_users = users.filter(is_active=False).count()

    new_this_month = users.filter(
        date_joined__month=timezone.now().month,
        date_joined__year=timezone.now().year
    ).count()


    status = request.GET.get("status", "all")

    if status == "active":
        users = users.filter(is_active=True)

    elif status == "blocked":
        users = users.filter(is_active=False)


    sort = request.GET.get("sort")

    if sort == "az":
        users = users.order_by("userprofile__full_name")

    elif sort == "newest":
        users = users.order_by("-date_joined")

    elif sort == "oldest":
        users = users.order_by("date_joined")

    location = request.GET.get("location")
    

    logger = logging.getLogger(__name__)

    logger.warning(f"LOCATION RECEIVED: {location}")

    if location:
        users = users.filter(
            userprofile__location__icontains=location
        )

    user_data = []


    
    for user in users:

        booking_count = Booking.objects.filter(
            tenant=user
        ).count()

        review_count = Review.objects.filter(
        user=user
        ).count()

        user_data.append({
            "user": user,
            "booking_count": booking_count,
            "review_count":review_count,
        })


    return Response({

    "total_users": total_users,
    "active_users": active_users,
    "blocked_users": blocked_users,
    "new_this_month": new_this_month,

    "users": [

        {
            "id": item["user"].id,
            "full_name": item["user"].userprofile.full_name,
            "email": item["user"].email,
            "location": item["user"].userprofile.location,
            "booking_count": item["booking_count"],
            "review_count": item["review_count"],
            "date_joined": item["user"].date_joined.strftime("%b %d, %Y"),
            "is_active": item["user"].is_active,
        }

        for item in user_data

    ]
})





@api_view(["GET"])
@permission_classes([IsAuthenticated])
def user_detail_api(request, user_id):
        if not (request.user.is_staff or request.user.is_superuser):
            return Response(
                {"message": "Access denied"},
                status=403
            )
        user = get_object_or_404(
            User.objects.select_related("userprofile"),
            id=user_id,
            userprofile__role="tenant"
        )

        bookings = Booking.objects.filter(
            tenant=user
        ).select_related("property")

        reviews = Review.objects.filter(
            user=user
        ).select_related("property")

        booking_count = bookings.count()
        review_count = reviews.count()

        flags = []

        profile = user.userprofile

        # Missing profile information
        if not profile.phone:
            flags.append("Phone number is missing.")

        if not profile.location:
            flags.append("Location information is missing.")

        # Booking-related flags
        cancelled_bookings = bookings.filter(
            status__in=["cancelled", "rejected"]
        ).count()

        if cancelled_bookings >= 2:
            flags.append(
                f"Tenant has {cancelled_bookings} cancelled/rejected bookings."
            )

        # Excessive booking activity
        if booking_count > 10:
            flags.append(
                f"Tenant has made {bookings.count()} booking requests."
            )

        # Review-related flags
        low_rating_reviews = reviews.filter(
            rating__lte=2
        ).count()

        if low_rating_reviews >= 3:
            flags.append(
                f"Tenant submitted {low_rating_reviews} low-rated reviews."
            )

        # New account
        days_since_joined = (
            timezone.now() - user.date_joined
        ).days

        if days_since_joined < 7:
            flags.append(
                "Recently created account (less than 7 days old)."
            )
        risk_score = len(flags)

        if risk_score >= 4:
            risk_level = "High Risk"

        elif risk_score >= 2:
            risk_level = "Medium Risk"

        else:
            risk_level = "Low Risk"

        context = {
            "tenant": user,
            "bookings": bookings,
            "reviews": reviews,
            "booking_count": booking_count,
            "review_count": review_count,
            "flags":flags,
            "risk_score":risk_score,
            "risk_level":risk_level,
        }


        return Response({
        "tenant": {
            "id": user.id,
            "full_name": user.userprofile.full_name,
            "email": user.email,
            "phone": user.userprofile.phone,
            "location": user.userprofile.location,
            "is_active": user.is_active,
            "date_joined": user.date_joined,
        },
        "booking_count": booking_count,
        "review_count": review_count,
        "bookings": [
            {
                "property": b.property.title,
                "status": b.status,
                "move_in_date": b.move_in_date.strftime("%b %d, %Y") if b.move_in_date else None,
                "move_out_date": b.move_out_date.strftime("%b %d, %Y") if b.move_out_date else None,
                "duration": b.duration,
                "payment_method": b.payment_method,
                "booked_at": b.booked_at.strftime("%b %d, %Y"),
                "cancellation_reason": b.tenant_cancel_reason or b.status_reason,
            } for b in bookings
        ],
        "reviews": [
            {
                "property": r.property.title,
                "rating": r.rating,
                "comment": r.comment
            } for r in reviews
        ],
        "flags": flags,
        "risk_score": risk_score,
        "risk_level": risk_level
    })







@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def toggle_user_status_api(request, user_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access denied"},
            status=403
        )

    user = get_object_or_404(User, id=user_id)

    user.is_active = not user.is_active
    user.save()

    return Response({
        "message": "User status updated successfully.",
        "is_active": user.is_active
    })






@api_view(["GET"])
@permission_classes([IsAuthenticated])
def manage_owners_api(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    owners = UserProfile.objects.filter(
        role="owner"
    ).select_related("user")

    total_owners = owners.count()

    verified_owners = owners.filter(
        user__is_active=True
    ).count()

    suspended_owners = owners.filter(
        user__is_active=False
    ).count()

    total_properties = Property.objects.count()

    owner_data = []

    status = request.GET.get("status", "all")

    if status == "verified":
        owners = owners.filter(user__is_active=True)

    elif status == "suspended":
        owners = owners.filter(user__is_active=False)

    location = request.GET.get("location")

    if location:
        owners = owners.filter(location__icontains=location)

    for owner in owners:
        print(owner.full_name, owner.location)

        property_count = Property.objects.filter(
            owner=owner.user
        ).count()

        booking_count = Booking.objects.filter(
            property__owner=owner.user
        ).count()

        revenue = sum(
            booking.property.price
            for booking in Booking.objects.filter(
                property__owner=owner.user,
                status="approved"
            )
        )

        owner_data.append({
            "id": owner.id,
            "full_name": owner.full_name,
            "email": owner.user.email,
            "location": owner.location,
            "property_count": property_count,
            "booking_count": booking_count,
            "revenue": revenue,
            "date_joined": owner.user.date_joined.strftime("%b %d, %Y"),
            "is_active": owner.user.is_active,
        })

    return Response({

        "total_owners": total_owners,
        "verified_owners": verified_owners,
        "suspended_owners": suspended_owners,
        "total_properties": total_properties,

        "owners": owner_data

    })



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def owner_detail_api(request, owner_id):
    
    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    owner = get_object_or_404(
        UserProfile.objects.select_related("user"),
        id=owner_id,
        role="owner"
    )

    properties = Property.objects.filter(
        owner=owner.user
    )

    bookings = Booking.objects.filter(
        property__in=properties
    ).select_related(
        "tenant",
        "property"
    ).order_by("-booked_at")

    property_count = properties.count()

    booking_count = bookings.count()

    total_revenue = sum(
        booking.property.price
        for booking in bookings
        if booking.status == "approved"
    )

    for property_obj in properties:
        property_obj.active_bookings = Booking.objects.filter(
            property=property_obj,
            status="approved"
        ).count()

    owner.property_count = property_count
    owner.booking_count = booking_count
    owner.total_revenue = total_revenue


    owner_data = {
    "id": owner.id,
    "full_name": owner.full_name,
    "email": owner.user.email,
    "phone": owner.phone,
    "location": owner.location,
    "date_joined": owner.user.date_joined.strftime("%b %d, %Y"),
    "is_active": owner.user.is_active,
}



    property_data = []

    for property_obj in properties:
        property_data.append({
            "id": property_obj.id,
            "title": property_obj.title,
            "location": property_obj.location,
            "district": property_obj.district,
            "price": property_obj.price,
            "active_bookings": Booking.objects.filter(
                property=property_obj,
                status="approved"
            ).count(),
        })


    booking_data = []

    for booking in bookings:
        booking_data.append({
            "id": booking.id,
            "tenant": booking.tenant.username,
            "property": booking.property.title,
            "status": booking.status,
            "booked_at": booking.booked_at.strftime("%b %d, %Y"),
        })



    return Response({
    "owner": owner_data,
    "property_count": property_count,
    "booking_count": booking_count,
    "total_revenue": total_revenue,
    "properties": property_data,
    "bookings": booking_data,
})







@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def toggle_owner_status_api(request, owner_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    try:
        owner = UserProfile.objects.get(
            id=owner_id,
            role="owner"
        )

        owner.user.is_active = not owner.user.is_active
        owner.user.save()

        return Response({
            "message": "Owner status updated successfully.",
            "is_active": owner.user.is_active
        })

    except UserProfile.DoesNotExist:
        return Response(
            {"message": "Owner not found"},
            status=404
        )




from django.db.models import Avg, Q


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def manage_properties_api(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    properties = Property.objects.select_related(
        "owner__userprofile"
    ).all().order_by("-id")

    status = request.GET.get("status", "all")

    if status != "all":
        properties = properties.filter(status=status)


    property_type = request.GET.get("type")

    if property_type:
        properties = properties.filter(
            property_type__iexact=property_type
        )


    location = request.GET.get("location")

    if location:
        properties = properties.filter(
            district__icontains=location
        )


    search = request.GET.get("search")

    if search:
        properties = properties.filter(
            Q(title__icontains=search) |
            Q(owner__userprofile__full_name__icontains=search)
        )

    total_listings = Property.objects.count()

    pending_count = Property.objects.filter(
        status="pending"
    ).count()

    approved_count = Property.objects.filter(
        status="approved"
    ).count()

    rejected_count = Property.objects.filter(
        status="rejected"
    ).count()

    avg_rating = (
        Property.objects.aggregate(
            Avg("rating")
        )["rating__avg"] or 4.5
    )


    property_data = []

    for property in properties:

        property_data.append({

            "id": property.id,

            "title": property.title,

            "image": (
                property.image.url
                if property.image
                else None
            ),

            "property_type": property.property_type,

            "location": property.location,

            "district": property.district,

            "owner":
                property.owner.userprofile.full_name
                if hasattr(property.owner, "userprofile")
                else "Unassigned Identity",

            "price": property.price,

            "status": property.status,

            "status_display":
                property.get_status_display(),

        })



    return Response({

        "total_listings": total_listings,

        "pending_count": pending_count,

        "approved_count": approved_count,

        "rejected_count": rejected_count,

        "avg_rating": round(avg_rating,1),

        "properties": property_data

    })






@api_view(["GET"])
@permission_classes([IsAuthenticated])
def property_detail_api(request, property_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    property_obj = get_object_or_404(
        Property.objects.select_related(
            "owner"
        ).prefetch_related(
            "images",
            "amenities"
        ),
        id=property_id
    )


    
    data = {

    "id": property_obj.id,
    "title": property_obj.title,
    "description": property_obj.description,
    "price": property_obj.price,

    "status": property_obj.status,
    "status_display": property_obj.get_status_display(),

    "property_type": property_obj.property_type,

    "location": property_obj.location,
    "district": property_obj.district,
    "address": property_obj.address,

    "bhk": property_obj.bhk,
    "bedrooms": property_obj.bedrooms,
    "bath": property_obj.bath,
    "area": property_obj.area,
    "guests": property_obj.guests,

    "contact_name": property_obj.contact_name,
    "contact_phone": property_obj.contact_phone,

    "furnished": property_obj.furnished,
    "parking": property_obj.parking,
    "wifi": property_obj.wifi,
    "ac": property_obj.ac,
    "lift": property_obj.lift,
    "balcony": property_obj.balcony,
    "pet_friendly": property_obj.pet_friendly,
    "power_backup": property_obj.power_backup,

    "owner": (
        property_obj.owner.userprofile.full_name
        if hasattr(property_obj.owner, "userprofile")
        else "Unassigned Identity"
    ),

    "cover_image": (
        property_obj.image.url
        if property_obj.image
        else None
    ),

    "gallery": [
        image.image.url
        for image in property_obj.images.all()
    ],

    "amenities": [
        amenity.name
        for amenity in property_obj.amenities.all()
    ]
    

}
    
    return Response(data)





@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_property_status(request, property_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    property_obj = get_object_or_404(
        Property,
        id=property_id
    )

    status = request.data.get("status")

    if status not in ["approved", "rejected"]:
        return Response(
            {"message": "Invalid Status"},
            status=400
        )

    property_obj.status = status
    property_obj.save()

    return Response({
        "message": f"Property {status} successfully.",
        "status": property_obj.status,
        "status_display": property_obj.get_status_display(),
    })







@api_view(["GET"])
@permission_classes([IsAuthenticated])
def location_list_api(request):

    locations = (
        UserProfile.objects
        .exclude(location__isnull=True)
        .exclude(location="")
        .values_list("location", flat=True)
        .distinct()
        .order_by("location")
    )

    return Response(list(locations))





@api_view(["GET"])
@permission_classes([IsAuthenticated])
def property_location_list_api(request):

    locations = (
        Property.objects
        .exclude(district__isnull=True)
        .exclude(district="")
        .values_list("district", flat=True)
        .distinct()
        .order_by("district")
    )

    return Response(list(locations))



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def property_type_list_api(request):

    property_types = (
        Property.objects
        .exclude(property_type__isnull=True)
        .exclude(property_type="")
        .values_list("property_type", flat=True)
        .distinct()
        .order_by("property_type")
    )

    return Response(list(property_types))





@api_view(["GET"])
@permission_classes([IsAuthenticated])
def manage_bookings_api(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    bookings = Booking.objects.select_related(
        "tenant__userprofile",
        "property"
    ).order_by("-booked_at")

    status = request.GET.get("status", "all")

    if status != "all":

        if status == "cancelled":
            bookings = bookings.filter(
                status__in=["cancelled", "rejected"]
            )

        else:
            bookings = bookings.filter(status=status)

    total_bookings = Booking.objects.count()

    pending_bookings = Booking.objects.filter(
        status="pending"
    ).count()

    approved_bookings = Booking.objects.filter(
        status="approved"
    ).count()

    cancelled_bookings = Booking.objects.filter(
        status__in=["cancelled", "rejected"]
    ).count()

    revenue = sum(
        booking.property.price
        for booking in Booking.objects.filter(
            status="approved"
        )
    )

    booking_data = []


    for booking in bookings:

        booking_data.append({

            "id": booking.id,

           "tenant":
                booking.tenant.userprofile.full_name
                if hasattr(booking.tenant, "userprofile")
                else "Unknown Tenant",

            "property":
                booking.property.title,

            "move_in_date": booking.move_in_date.strftime("%b %d, %Y"),

            "duration":
                booking.duration,

            "amount":
                booking.property.price,

            "status": booking.status,

            "status_display": booking.get_status_display(),

        })


    return Response({

    "total_bookings": total_bookings,

    "pending_bookings": pending_bookings,

    "approved_bookings": approved_bookings,

    "cancelled_bookings": cancelled_bookings,

    "revenue": revenue,

    "bookings": booking_data

})




@api_view(["GET"])
@permission_classes([IsAuthenticated])
def booking_detail_api(request, booking_id):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    booking = get_object_or_404(
        Booking.objects.select_related(
            "tenant",
            "tenant__userprofile",
            "property",
            "property__owner",
            "property__owner__userprofile"
        ),
        id=booking_id
    )



    tenant_booking_count = Booking.objects.filter(
    tenant=booking.tenant
    ).count()

    property_booking_count = Booking.objects.filter(
        property=booking.property
    ).count()

    flags = []

    if tenant_booking_count > 5:
        flags.append("Tenant has a high number of bookings.")

    if property_booking_count > 10:
        flags.append(
            f"Property has received {property_booking_count} booking requests."
        )

    if booking.property.status == "rejected":
        flags.append("Property was previously rejected.")

    profile = getattr(booking.tenant, "userprofile", None)

    if not profile or not profile.phone:
        flags.append("Tenant phone number is missing.")



    return Response({


        "id": booking.id,

        "booked_at": booking.booked_at.strftime("%b %d, %Y — %I:%M %p"),

        "status": booking.status,

        "status_display": booking.get_status_display(),

        "move_in_date": booking.move_in_date.strftime("%B %d, %Y"),

        "duration": booking.duration,

        "payment_method": booking.payment_method,

        "amount": booking.property.price,

        "cancellation_reason": booking.tenant_cancel_reason or booking.status_reason,



        "property": {

    "id": booking.property.id,

    "title": booking.property.title,

    "image": booking.property.image.url if booking.property.image else None,

    "address": booking.property.address,

    "district": booking.property.district,

    "location": booking.property.location,

    "bhk": booking.property.bhk,

    "property_type": booking.property.property_type,

    "status": booking.property.status,

},



"tenant": {

    "id": booking.tenant.id,

    "full_name":
        booking.tenant.userprofile.full_name
        if hasattr(booking.tenant, "userprofile")
        else "Unknown Tenant",

    "username": booking.tenant.username,

    "email": booking.tenant.email,

    "phone":
        booking.tenant.userprofile.phone
        if hasattr(booking.tenant, "userprofile")
        else None,

    "location":
        booking.tenant.userprofile.location
        if hasattr(booking.tenant, "userprofile")
        else None,

},



"owner": {
    "full_name":
        booking.property.owner.userprofile.full_name
        if hasattr(booking.property.owner, "userprofile")
        else "Unknown Owner",

    "email":
        booking.property.owner.email,

    "phone":
        booking.property.owner.userprofile.phone
        if hasattr(booking.property.owner, "userprofile")
        else None,
},

"flags": flags

})



@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_booking_status_api(request, booking_id):
    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )
    booking = get_object_or_404(
    Booking,
    id=booking_id
)
    
    action = request.data.get("action")

    if action == "reject":

        booking.status = "rejected"

        booking.save()

        return Response({
            "message": "Booking rejected successfully."
        })
    
    elif action == "cancel":

        booking.status = "cancelled"

        booking.save()

        other_approved = Booking.objects.filter(
            property=booking.property,
            status="approved"
        ).exclude(
            id=booking.id
        ).exists()

        if not other_approved:

            booking.property.availability = "available"
            booking.property.is_available = True
            booking.property.save()

        return Response({
            "message": "Booking cancelled successfully."
        })



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_profile_api(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    return Response({

        "username": request.user.username,

        "email": request.user.email,

        "role": (
            "Super Admin"
            if request.user.is_superuser
            else "Staff Admin"
        ),

        "date_joined": request.user.date_joined.strftime("%B %d, %Y"),

        "last_login": (
            request.user.last_login.strftime("%B %d, %Y %H:%M")
            if request.user.last_login
            else None
        ),

    })





@api_view(["GET"])
@permission_classes([IsAuthenticated])
def admin_change_password_api(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    return Response({
        "message": "Change Password"
    })





@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def update_admin_password_api(request):

    if not (request.user.is_staff or request.user.is_superuser):
        return Response(
            {"message": "Access Denied"},
            status=403
        )

    form = PasswordChangeForm(
        request.user,
        request.data
    )

    if form.is_valid():

        user = form.save()

        update_session_auth_hash(
            request,
            user
        )

        return Response({
            "message": "Password changed successfully."
        })

    return Response(
        form.errors,
        status=400
    )





@api_view(["GET"])
@permission_classes([IsAuthenticated])
def access_denied_api(request):

    return Response({
        "title": "403 — Restricted Access",
        "message": (
            "Sorry, you don't have the necessary administrative "
            "credentials to view or modify this workspace workspace setup. "
            "If you think this is a mistake, please check with your "
            "system administrator."
        )
    })