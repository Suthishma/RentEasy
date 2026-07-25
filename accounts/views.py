from django.shortcuts import render,redirect
from public.models import (Property,PropertyImage,Booking,Review,Wishlist)
from django.db.models import Q
from django.contrib.auth import authenticate
from django.contrib.auth import login
from .models import UserProfile
from django.contrib.auth.models import User
from django.contrib import messages
from django.contrib.auth import logout
from django.contrib.auth.decorators import login_required
from django.http import HttpResponse
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from datetime import datetime
from django.shortcuts import render, get_object_or_404
from public.models import Property
from django.shortcuts import render, get_object_or_404
from public.models import Amenity


# Create your views here.




# def user_login(request):

#     if request.method == "POST":

#         email = request.POST.get("email")
#         password = request.POST.get("password")

#         user = authenticate(
#             request,
#             username=email,
#             password=password
#         )

#         if user is not None:

#             login(request, user)

#             next_url = request.POST.get("next")
#             if next_url:
#                 return redirect(next_url)
            
#             # 2. 🛡️ Check if they are an Admin FIRST
#             if user.is_staff or user.is_superuser:
#                 # Redirect straight to your custom admin dashboard app
#                 return redirect("admin_dashboard")

#             profile = UserProfile.objects.filter(user=user).first()

#             if not profile:
#                 messages.error(request, "Profile missing")
#                 return redirect("login")

#             if profile.role == "tenant":
#                 return redirect("tenant_dashboard")

#             elif profile.role == "owner":
#                 return redirect("owner_dashboard")

#             return redirect("browse")

#         messages.error(request, "Invalid email or password")
#         return redirect("login")

#     return render(request, "accounts/login.html")




# def register(request):

#     if request.method == "POST":

#         full_name = request.POST.get("fullname")
#         email = request.POST.get("email")
#         password = request.POST.get("password")
#         phone = request.POST.get("phone")
#         location = request.POST.get("location")
#         role = request.POST.get("role")

#         if User.objects.filter(username=email).exists():

#             messages.error(
#                 request,
#                 "Email already exists"
#             )

#             return redirect("register")

#         user = User.objects.create_user(
#             username=email,
#             email=email,
#             password=password,
#         )

#         UserProfile.objects.create(
#             user=user,
#             full_name=full_name,
#             role=role,
#             phone=phone,
#             location=location
#         )

#         return redirect("login")

#     return render(
#         request,
#         "accounts/register.html"
#     )




# def user_logout(request):
#     logout(request)
#     return redirect('home')






#######################tenant


# @login_required
# def tenant_dashboard(request):
    

    
# # prevents server crash if profile is not found
#     profile = UserProfile.objects.filter(user=request.user).first()

#     if not profile:
#         messages.error(
#             request,
#             "Profile not found. Please contact admin."
#         )
#         return redirect("login")

#     bookings = Booking.objects.filter(
#         tenant=request.user
#     ).select_related("property")

#     for booking in bookings:
#         print(
#             booking.id,
#             booking.property,
#             booking.property_id
#         )

#     reviews = Review.objects.filter(
#         user=request.user
#     ).select_related("property")

#     wishlist_items = Wishlist.objects.filter(
#         user=request.user
#     ).select_related('property')

#     wishlist_count = Wishlist.objects.filter(
#         user=request.user
#     ).count()
    
#     context = {
#         "profile": profile,
#         "bookings": bookings,
#         "reviews": reviews,
#         "booking_count": bookings.count(),
#         "review_count": reviews.count(),
#         "wishlist_items":wishlist_items,
#         "wishlist_count":wishlist_count,
#     }

#     return render(
#         request,
#         "accounts/tenant_dashboard.html",
#         context
#     )



# @login_required
# def cancel_booking(request, booking_id):

#     if request.method == "POST":

#         booking = Booking.objects.get(
#             id=booking_id,
#             tenant=request.user
#         )

#         booking.status = "cancelled"
#         booking.save()

#     return redirect("tenant_dashboard")




# # booking a property only once
# from django.contrib import messages
# @login_required
# def create_booking(request, property_id):

#     if request.method != "POST":
#         return redirect("property_details", pk=property_id)

#     property_obj = Property.objects.get(id=property_id)


#     print("POST RECEIVED")

#     existing_booking = Booking.objects.filter(
#         tenant=request.user,
#         property=property_obj,
#         status="pending"
#     ).exists()

#     print("EXISTING:", existing_booking)

#     if existing_booking:
#         messages.error(
#             request,
#             "You have already booked this property."
#         )
#         return redirect(
#             "property_details",
#             pk=property_id
#         )

#     Booking.objects.create(
#         tenant=request.user,
#         property=property_obj,
#         move_in_date=request.POST.get("move_in_date"),
#         duration=request.POST.get("duration"),
#         payment_method=request.POST.get("payment_method"),
#         status="pending"
#     )
#     # print("REACHED SUCCESS RENDER")

#     return render(
#     request,
#     "propertydetails.html",
#     {
#         "property": property_obj,
#         "show_success_modal": True,
#     }
# )




# def download_receipt(request, booking_id):
#     booking = Booking.objects.get(id=booking_id)

#     response = HttpResponse(content_type='application/pdf')
#     response['Content-Disposition'] = f'attachment; filename="RentEasy_Receipt_{booking.id}.pdf"'

#     p = canvas.Canvas(response, pagesize=A4)

#     width, height = A4

#     y = height - 50

#     # HEADER
#     p.setFont("Helvetica-Bold", 18)
#     p.drawString(200, y, "RentEasy")
    
#     y -= 30
#     p.setFont("Helvetica", 10)
#     p.drawString(180, y, "Booking Receipt")

#     p.line(50, y-10, 550, y-10)

#     y -= 40

#     # TENANT INFO
#     p.setFont("Helvetica-Bold", 12)
#     p.drawString(50, y, "Tenant Details")
#     y -= 20

#     p.setFont("Helvetica", 10)
#     p.drawString(50, y, f"Tenant Name: {booking.tenant.username}")
#     y -= 15
#     p.drawString(50, y, f"Tenant Email: {booking.tenant.email}")
#     y -= 15
#     p.drawString(50, y, f"Phone: {booking.tenant.userprofile.phone if hasattr(booking.tenant, 'phone') else '-'}")

#     y -= 30

#     # PROPERTY INFO
#     p.setFont("Helvetica-Bold", 12)
#     p.drawString(50, y, "Property Details")
#     y -= 20

#     p.setFont("Helvetica", 10)
#     p.drawString(50, y, f"Property: {booking.property.title}")
#     y -= 15
#     p.drawString(50, y, f"Location: {booking.property.location}")

#     y -= 30

#     # BOOKING INFO
#     p.setFont("Helvetica-Bold", 12)
#     p.drawString(50, y, "Booking Details")
#     y -= 20

#     p.setFont("Helvetica", 10)
#     p.drawString(50, y, f"Booking ID: #RE{booking.id}")
#     y -= 15
#     p.drawString(50, y, f"Move-in Date: {booking.move_in_date}")
#     y -= 15
#     p.drawString(50, y, f"Duration: {booking.duration}")
#     y -= 15
#     p.drawString(50, y, f"Payment Method: {booking.payment_method}")
#     y -= 15
#     p.drawString(50, y, f"Booking Date: {booking.booked_at.strftime('%d %b %Y')}")

#     y -= 30

#     # PAYMENT SUMMARY
#     p.setFont("Helvetica-Bold", 12)
#     p.drawString(50, y, "Payment Summary")
#     y -= 20

#     p.setFont("Helvetica", 10)
#     p.drawString(50, y, f"Monthly Rent: ₹{booking.property.price}")
#     y -= 15
#     p.drawString(50, y, "Security Deposit: ₹10,000")
#     y -= 15

#     total = booking.property.price + 10000
#     p.drawString(50, y, f"Total Amount Paid: ₹{total}")

#     y -= 40

#     # FOOTER
#     p.setFont("Helvetica-Oblique", 9)
#     p.drawString(50, y, "This is a computer-generated receipt. No signature required.")
#     y -= 15
#     p.drawString(50, y, "For support: support@renteasy.com")

#     p.showPage()
#     p.save()

#     return response




from django.contrib import messages
from django.shortcuts import redirect

# def update_profile(request):
#     if request.method == "POST":
#         profile = request.user.userprofile

#         profile.full_name = request.POST.get("full_name")
#         profile.location = request.POST.get("location")

#         request.user.email = request.POST.get("email")
#         request.user.save()

#         profile.save()

#         messages.success(request, "Profile updated successfully.")

#     return redirect("tenant_dashboard")


from django.contrib import messages
from django.contrib.auth import update_session_auth_hash
from django.shortcuts import redirect

@login_required
def tenant_change_password(request):
    if request.method == "POST":

        old_password = request.POST.get("old_password")
        new_password = request.POST.get("new_password")
        confirm_password = request.POST.get("confirm_password")

        user = request.user

        if not user.check_password(old_password):
            messages.error(request, "Current password is incorrect.")
            return render(
        request,
             "accounts/password_change.html"
            )

        if new_password != confirm_password:
            messages.error(request, "Passwords do not match.")
            return render(
        request,
             "accounts/password_change.html"
            )

       

        user.set_password(new_password)
        user.save()

        update_session_auth_hash(request, user)

        messages.success(
            request,
            "Password changed successfully."
        )

        

        return redirect("tenant_dashboard")

    return render(request, "accounts/password_change.html")
    









#############################owner



# @login_required
# def owner_dashboard(request):

#     properties = Property.objects.filter(
#         owner=request.user
#     )

#     bookings = Booking.objects.filter(
#         property__owner=request.user
#     ).select_related(
#         "tenant",
#         "property"
#     )


#     reviews = Review.objects.filter(
#     property__owner=request.user
#     ).select_related(
#         "property",
#         "user"
#     )

#     profile = request.user.userprofile

#     context = {
#         "properties": properties,
#         "bookings": bookings,
#         "profile": profile,
#         "reviews":reviews,
#         "property_count": properties.count(),
#         "booking_count": bookings.count(),
#     }

#     return render(
#         request,
#         "accounts/owner_dashboard.html",
#         context
#     )


# @login_required
# def approve_booking(request, booking_id):

#     booking = Booking.objects.get(
#         id=booking_id,
#         property__owner=request.user
#     )

#     booking.status = "approved"
#     booking.save()

#     # Cancel other pending requests for the same property
#     Booking.objects.filter(
#         property=booking.property,
#         status="pending"
#     ).exclude(
#         id=booking.id
#     ).update(
#         status="cancelled"
#     )

#     booking.property.availability = "rented"
#     booking.property.is_available = False
#     booking.property.save()

#     messages.success(
#         request,
#         "Booking approved."
#     )

#     return redirect("owner_dashboard")


# @login_required
# def reject_booking(request, booking_id):

#     booking = Booking.objects.get(
#         id=booking_id,
#         property__owner=request.user
#     )

#     booking.status = "rejected"
#     booking.save()

#     messages.success(
#         request,
#         "Booking rejected."
#     )

#     return redirect("owner_dashboard")



# @login_required
# def add_property(request):

#     if request.method == "POST":

#         property_obj = Property.objects.create(
#             owner=request.user,

#             title=request.POST.get("propertyName"),
#             property_type=request.POST.get("propertyType"),

#             description=request.POST.get("propertyDescription"),

#             location=request.POST.get("propertyLocation"),
#             district=request.POST.get("propertyDistrict"),
#             address=request.POST.get("propertyAddress"),

#             bhk=request.POST.get("propertyBhk"),
#             bath=request.POST.get("propertyBath"),
#             area=request.POST.get("propertyArea"),
#             bedrooms=request.POST.get("propertyBedrooms"),
#             guests=request.POST.get("propertyGuests"),

#             price=request.POST.get("propertyPrice"),

#             contact_name=request.POST.get("contactName"),
#             contact_phone=request.POST.get("contactPhone"),


#             security_deposit=request.POST.get(
#                 "securityDeposit"
#             ) or 0,

#             furnished='furnished' in request.POST,
#             parking='parking' in request.POST,
#             wifi='wifi' in request.POST,
#             balcony='balcony' in request.POST,
#             ac='ac' in request.POST,
#             lift='lift' in request.POST,
#             pet_friendly='pet_friendly' in request.POST,
#             power_backup='power_backup' in request.POST,

#             availability=request.POST.get("propertyStatus").lower(),
#             available_from=request.POST.get(
#                 "availableFrom"
#             ),
#             status="pending",
#             is_available=True
# )
        
#         amenity_ids = request.POST.getlist("amenities")

#         property_obj.amenities.set(amenity_ids)

#         #  MULTIPLE IMAGES HANDLING
#         images = request.FILES.getlist("images")

#         print("FILES RECEIVED:", len(images))

#         for img in images:
#             print(img.name)

#         if images:
#             property_obj.image = images[0]
#             property_obj.save()

#         for img in images:
#             PropertyImage.objects.create(
#                 property=property_obj,
#                 image=img
#             )

#         messages.success(request, "Property added successfully!")
#         return redirect("owner_dashboard")

#     return render(request, "accounts/add_property.html",
#                   {
#                        "amenities": Amenity.objects.all()
#                   })



# @login_required
# def edit_property(request, property_id):

#     property_obj = Property.objects.get(
#         id=property_id,
#         owner=request.user
#     )

#     if request.method == "POST":

#         property_obj.title = request.POST.get("propertyName")
#         property_obj.property_type = request.POST.get("propertyType")

#         property_obj.description = request.POST.get("propertyDescription")

#         property_obj.location = request.POST.get("propertyLocation")
#         property_obj.district = request.POST.get("propertyDistrict")
#         property_obj.address = request.POST.get("propertyAddress")

#         property_obj.bhk = request.POST.get("propertyBhk")
#         property_obj.bath = request.POST.get("propertyBath")
#         property_obj.area = request.POST.get("propertyArea")
#         property_obj.bedrooms = request.POST.get("propertyBedrooms")
#         property_obj.guests = request.POST.get("propertyGuests")

#         property_obj.price = request.POST.get("propertyPrice")

#         property_obj.contact_name = request.POST.get("contactName")
#         property_obj.contact_phone = request.POST.get("contactPhone")


#         property_obj.security_deposit = (
#             request.POST.get("securityDeposit") or 0
#         )

#         property_obj.furnished = (
#             'furnished' in request.POST
#         )

#         property_obj.parking = (
#             'parking' in request.POST
#         )

#         property_obj.wifi = (
#             'wifi' in request.POST
#         )

#         property_obj.balcony = (
#             'balcony' in request.POST
#         )

#         property_obj.ac = (
#             'ac' in request.POST
#         )

#         property_obj.lift = (
#             'lift' in request.POST
#         )

#         property_obj.pet_friendly = (
#             'pet_friendly' in request.POST
#         )

#         property_obj.power_backup = (
#             'power_backup' in request.POST
#         )

#         amenity_ids = request.POST.getlist("amenities")

#         property_obj.amenities.set(amenity_ids)


   
#         # propertyImageCount = PropertyImage.objects.filter(property=property_obj).count()
#         property_obj.availability = request.POST.get(
#             "propertyStatus"
#         ).lower()

#         if property_obj.availability == "available":
#             property_obj.is_available = True
#         else:
#             property_obj.is_available = False

#         property_obj.available_from = request.POST.get(
#             "availableFrom"
#         )

       

#         property_obj.save()

#         images = request.FILES.getlist("images")

#         for img in images:
#             PropertyImage.objects.create(property=property_obj, image=img)

#         if images:
#             first_image = property_obj.images.order_by('id').first()
#             if first_image:
#                 property_obj.image = first_image.image
#                 property_obj.save()

#         messages.success(
#             request,
#             "Property updated successfully."
#         )

#         return redirect("owner_dashboard")

#     return render(
#         request,
#         "accounts/edit_property.html",
#         {"property": property_obj,
#           "amenities": Amenity.objects.all()
          
         
#          }
#     )



# @login_required
# def delete_property(request, property_id):

#     property_obj = Property.objects.get(
#         id=property_id,
#         owner=request.user
#     )

#     property_obj.delete()

#     messages.success(
#         request,
#         "Property deleted successfully."
#     )

#     return redirect("owner_dashboard")




# @login_required
# def delete_property_image(request, image_id):

#     image = PropertyImage.objects.get(
#         id=image_id,
#         property__owner=request.user
#     )

#     property_id = image.property.id

#     image.delete()

#     messages.success(
#         request,
#         "Image removed successfully."
#     )

#     return redirect(
#         "edit_property",
#         property_id=property_id
#     )




# @login_required
# def set_cover_image(request, property_id, image_id):

#     property_obj = Property.objects.get(
#         id=property_id,
#         owner=request.user
#     )

#     image_obj = PropertyImage.objects.get(
#         id=image_id,
#         property=property_obj
#     )

#     # set selected image as cover
#     property_obj.image = image_obj.image
#     property_obj.save()

#     messages.success(request, "Cover image updated successfully.")

#     return redirect("edit_property", property_id=property_id)






# @login_required
# def view_property_details(request, property_id):

#     property_obj = get_object_or_404(
#         Property,
#         id=property_id,
#         owner=request.user
#     )

#     return render(
#         request,
#         "accounts/view_property_details.html",
#         {
#             "property": property_obj,
#             "gallery_images": property_obj.images.all()
#         }
#     )


# @login_required
# def reply_review(request, review_id):

#     review = get_object_or_404(
#         Review,
#         id=review_id,
#         property__owner=request.user
#     )

#     if request.method == "POST":

#         review.owner_reply = request.POST.get(
#             "owner_reply"
#         )

#         review.save()

#     return redirect("owner_dashboard")



from django.contrib.auth.decorators import login_required
from django.shortcuts import render, redirect
from accounts.models import UserProfile
from public.models import Property


# @login_required
# def owner_profile(request):

#     profile = request.user.userprofile

#     if request.method == "POST":

#         profile.full_name = request.POST.get("full_name")
#         profile.phone = request.POST.get("phone")
#         profile.location = request.POST.get("location")

#         request.user.email = request.POST.get("email")

#         request.user.save()
#         profile.save()

#         return redirect("owner_profile")

#     property_count = Property.objects.filter(
#         owner=request.user
#     ).count()

#     context = {
#         "profile": profile,
#         "property_count": property_count,
#     }

#     return render(
#         request,
#         "accounts/profile.html",
#         context
#     )




from django.contrib.auth.decorators import login_required
from django.contrib.auth.forms import PasswordChangeForm
from django.contrib.auth import update_session_auth_hash
from django.shortcuts import render, redirect

@login_required
def change_password(request):

    if request.method == 'POST':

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

            return redirect('owner_profile')

    else:

        form = PasswordChangeForm(
            request.user
        )

    return render(
        request,
        'accounts/change_password.html',
        {'form': form}
    )













######################api



from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["GET"])
def current_user(request):
    if not request.user.is_authenticated:
        return Response({
            "authenticated": False
        })
    
    profile = UserProfile.objects.filter(
        user=request.user
    ).first()

    return Response({
        "authenticated": True,
        "email": request.user.email,

        "full_name": (
            profile.full_name
            if profile else request.user.username
        ),

        "phone": (
            profile.phone
            if profile else ""
        ),

        "role": (
            profile.role
            if profile
            else (
                "admin"
                if request.user.is_staff or request.user.is_superuser
                else ""
            )
        ),

        "is_staff": request.user.is_staff,
        "is_superuser": request.user.is_superuser,
    })

  




from django.contrib.auth import authenticate, login
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.views.decorators.csrf import csrf_exempt
from rest_framework.authentication import SessionAuthentication
from rest_framework.decorators import authentication_classes




# @csrf_exempt
@api_view(["POST"])
def user_login(request):
    


    email = request.data.get("email")
    password = request.data.get("password")

    user = authenticate(request, username=email, password=password)
    print("Authenticated user:", user)


    if user is not None:

        login(request, user)  # 🔥 creates session
        print("Session Key:", request.session.session_key)
        print("User after login:", request.user)

        # 🛡️ ADMIN CHECK FIRST (IMPORTANT)
        if user.is_staff or user.is_superuser:
            return Response({
                "success": True,
                "authenticated": True,
                "role": "admin",
                "email": user.email,
                "full_name": user.get_full_name() or user.email
            })

        # normal user profile
        profile = UserProfile.objects.filter(user=user).first()

        if not profile:
            return Response({
                "success": False,
                "message": "User profile not found."
            }, status=400)

        return Response({
            "success": True,
            "authenticated": True,
            "role": profile.role,
            "email": user.email,
            "phone": profile.phone,
            "location": profile.location,
            "full_name": profile.full_name
        })

    return Response({
        "success": False,
        "message": "Invalid email or password"
    })



from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.models import User

@api_view(["POST"])
def register_api(request):

    full_name = request.data.get("fullname")
    email = request.data.get("email")
    password = request.data.get("password")
    phone = request.data.get("phone")
    location = request.data.get("location")
    role = request.data.get("role")

    if User.objects.filter(username=email).exists():

        return Response(
            {
                "success": False,
                "message": "Email already exists"
            },
            status=400
        )

    user = User.objects.create_user(
        username=email,
        email=email,
        password=password,
    )

    UserProfile.objects.create(
        user=user,
        full_name=full_name,
        role=role,
        phone=phone,
        location=location
    )

    return Response({
        "success": True,
        "message": "Account created successfully."
    })







# @api_view(["POST"])
# def user_logout(request):
#     logout(request)
#     return Response({"success": True})


@api_view(["POST"])
def user_logout(request):
    logout(request)

    response = Response({
        "success": True
    })

    response.delete_cookie("sessionid")
    response.delete_cookie("csrftoken")

    return response




from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt

@api_view(["POST"])
def create_booking_api(request, property_id):

    if not request.user.is_authenticated:
        return Response({
            "success": False,
            "message": "Login required"
        }, status=401)

    property_obj = get_object_or_404(Property, id=property_id)

    # prevent duplicate active bookings
    existing_booking = Booking.objects.filter(
        tenant=request.user,
        property=property_obj,
        status__in=["pending", "approved","move_out_requested",]
    ).exists()

    if existing_booking:
        return Response({
            "success": False,
            "message": "You already have an active booking for this property."
        }, status=400)
    
    # ✅ Validate duration
    try:
        duration = int(request.data.get("duration"))

        if duration < 1 or duration > 36:
            return Response({
                "success": False,
                "message": "Duration must be between 1 and 36 months."
            }, status=400)
        
    except (TypeError, ValueError):
        return Response({
            "success": False,
            "message": "Please enter a valid duration."
        }, status=400)

    Booking.objects.create(
        tenant=request.user,
        property=property_obj,
        move_in_date=request.data.get("move_in_date"),
        duration=duration,
        payment_method=request.data.get("payment_method"),
        status="pending"
    )

    return Response({
        "success": True,
        "message": "Booking successful",
        "show_success_modal": True,
        "property_id": property_id
    })







########### tenant dashboard api


from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.decorators import login_required

@api_view(["GET"])
def tenant_dashboard_api(request):

    if not request.user.is_authenticated:
        return Response({"detail": "Not authenticated"}, status=401)

    profile = UserProfile.objects.filter(user=request.user).first()

    if not profile:
        return Response({"detail": "Profile not found"}, status=404)

    bookings = Booking.objects.filter(
        tenant=request.user,
        status__in=[
        "pending",
        "approved",
        "move_out_requested",
    ]
    ).select_related("property")

    reviews = Review.objects.filter(user=request.user)

    wishlist_items = Wishlist.objects.filter(user=request.user)



    return Response({
        "profile": {
            "full_name": profile.full_name,
            "email": request.user.email,
            "location": profile.location,
        },
        "booking_count": bookings.count(),
        "review_count": reviews.count(),
        "wishlist_count": wishlist_items.count(),

        "bookings": [
            {
                "id": b.id,
                "title": b.property.title,
                "location": b.property.location,
                "price": b.property.price,
                "status": b.status,
                "owner_response": b.owner_response,
                "move_in_date": b.move_in_date,
                "duration": b.duration,
                "payment_method": b.payment_method,
                "booked_at": b.booked_at,
                "property_id": b.property.id,
                "cancellation_reason": (
                    b.tenant_cancel_reason if b.tenant_cancel_reason
                    else b.status_reason
                ),

                "owner_email": b.property.owner.email if b.property.owner else None,
                "image": (
                    request.build_absolute_uri(b.property.image.url)
                    if b.property.image else None
                )
            }
            for b in bookings
        ],

        "wishlist_items": [
    {
        "id": w.id,
        "property_title": w.property.title,
        "location": w.property.location,
        "price": w.property.price,
        "property_id": w.property.id
    }
    for w in wishlist_items
],

"reviews": [
    {
        "id": r.id,
        "property_title": r.property.title,
        "rating": r.rating,
        "comment": r.comment,
        "owner_reply": r.owner_reply,
        "created_at": r.created_at,
    }
    for r in reviews
]
    })



from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from rest_framework import status

@api_view(["POST"])
def add_to_wishlist_api(request, property_id):

    if not request.user.is_authenticated:
        return Response(
            {"success": False, "message": "Login required"},
            status=status.HTTP_401_UNAUTHORIZED
        )

    property_obj = get_object_or_404(Property, id=property_id)

    wishlist_item, created = Wishlist.objects.get_or_create(
        user=request.user,
        property=property_obj
    )

    if created:
        return Response({
            "success": True,
            "message": "Property added to wishlist"
        }, status=status.HTTP_201_CREATED)

    return Response({
        "success": False,
        "message": "Property already in wishlist"
    }, status=status.HTTP_200_OK)




@api_view(["DELETE"])
def remove_from_wishlist_api(request, property_id):

    if not request.user.is_authenticated:
        return Response(
            {"success": False, "message": "Login required"},
            status=status.HTTP_401_UNAUTHORIZED
        )

    deleted, _ = Wishlist.objects.filter(
        user=request.user,
        property_id=property_id
    ).delete()

    if deleted:
        return Response({
            "success": True,
            "message": "Property removed from wishlist"
        }, status=status.HTTP_200_OK)

    return Response({
        "success": False,
        "message": "Item not found in wishlist"
    }, status=status.HTTP_404_NOT_FOUND)





from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404
from django.db.models import Avg

from public.models import Property, Booking, Review, ReviewImage



@api_view(["GET"])
def can_review_property(request, property_id):
    if not request.user.is_authenticated:
        return Response({"can_review": False})

    property_obj = get_object_or_404(Property, id=property_id)

    approved_booking = Booking.objects.filter(
        tenant=request.user,
        property=property_obj,
        status="approved"
    ).exists()

    return Response({
        "can_review": approved_booking
    })





@api_view(["POST"])
def add_review_api(request, property_id):

    # 1. auth check
    if not request.user.is_authenticated:
        return Response(
            {"success": False, "message": "Login required"},
            status=401
        )

    property_obj = get_object_or_404(Property, id=property_id)

    # 2. same booking validation
    approved_booking = Booking.objects.filter(
        tenant=request.user,
        property=property_obj,
        status="approved"
    ).exists()

    if not approved_booking:
        return Response(
            {"success": False, "message": "Only approved bookings can be reviewed"},
            status=403
        )

    # 3. create review
    review = Review.objects.create(
        property=property_obj,
        user=request.user,
        rating=request.data.get("rating"),
        comment=request.data.get("comment")
    )

    # 4. update avg rating (same logic)
    avg_rating = Review.objects.filter(
        property=property_obj
    ).aggregate(Avg("rating"))["rating__avg"]

    property_obj.rating = avg_rating
    property_obj.save()

    return Response({
        "success": True,
        "message": "Review submitted successfully"
    })





from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import HttpResponse
# from public.models import Booking
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4


@api_view(["GET"])
def download_receipt_api(request, booking_id):

    try:
        booking = Booking.objects.get(id=booking_id)
    except Booking.DoesNotExist:
        return Response(
            {"success": False, "message": "Booking not found"},
            status=404
        )

    response = HttpResponse(content_type='application/pdf')
    response['Content-Disposition'] = f'attachment; filename="RentEasy_Receipt_{booking.id}.pdf"'

    p = canvas.Canvas(response, pagesize=A4)

    width, height = A4
    y = height - 50

    # HEADER
    p.setFont("Helvetica-Bold", 18)
    p.drawString(200, y, "RentEasy")

    y -= 30
    p.setFont("Helvetica", 10)
    p.drawString(180, y, "Booking Receipt")

    p.line(50, y - 10, 550, y - 10)

    y -= 40

    # TENANT INFO
    p.setFont("Helvetica-Bold", 12)
    p.drawString(50, y, "Tenant Details")
    y -= 20

    p.setFont("Helvetica", 10)
    p.drawString(50, y, f"Tenant Name: {booking.tenant.username}")
    y -= 15
    p.drawString(50, y, f"Tenant Email: {booking.tenant.email}")
    y -= 15
    p.drawString(
        50,
        y,
        f"Phone: {booking.tenant.userprofile.phone if hasattr(booking.tenant, 'phone') else '-'}"
    )

    y -= 30

    # PROPERTY INFO
    p.setFont("Helvetica-Bold", 12)
    p.drawString(50, y, "Property Details")
    y -= 20

    p.setFont("Helvetica", 10)
    p.drawString(50, y, f"Property: {booking.property.title}")
    y -= 15
    p.drawString(50, y, f"Location: {booking.property.location}")

    y -= 30

    # BOOKING INFO
    p.setFont("Helvetica-Bold", 12)
    p.drawString(50, y, "Booking Details")
    y -= 20

    p.setFont("Helvetica", 10)
    p.drawString(50, y, f"Booking ID: #RE{booking.id}")
    y -= 15
    p.drawString(50, y, f"Move-in Date: {booking.move_in_date}")
    y -= 15
    p.drawString(50, y, f"Duration: {booking.duration}")
    y -= 15
    p.drawString(50, y, f"Payment Method: {booking.payment_method}")
    y -= 15
    p.drawString(50, y, f"Booking Date: {booking.booked_at.strftime('%d %b %Y')}")

    y -= 30

    # PAYMENT SUMMARY
    p.setFont("Helvetica-Bold", 12)
    p.drawString(50, y, "Payment Summary")
    y -= 20

    p.setFont("Helvetica", 10)
    p.drawString(50, y, f"Monthly Rent: ₹{booking.property.price}")
    y -= 15
    p.drawString(50, y, "Security Deposit: ₹10,000")
    y -= 15

    total = booking.property.price + 10000
    p.drawString(50, y, f"Total Amount Paid: ₹{total}")

    y -= 40

    # FOOTER
    p.setFont("Helvetica-Oblique", 9)
    p.drawString(50, y, "This is a computer-generated receipt. No signature required.")
    y -= 15
    p.drawString(50, y, "For support: support@renteasy.com")

    p.showPage()
    p.save()

    return response




from django.middleware.csrf import get_token
from django.http import JsonResponse

def csrf(request):
    return JsonResponse({"csrfToken": get_token(request)})




from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.shortcuts import get_object_or_404
from public.models import Booking
from rest_framework.decorators import api_view, authentication_classes, permission_classes
from django.views.decorators.csrf import csrf_exempt


@api_view(["POST"])
def cancel_booking_api(request, booking_id):

    if not request.user.is_authenticated:
        return Response(
            {
                "success": False,
                "message": "Login required"
            },
            status=401
        )

    booking = get_object_or_404(
        Booking,
        id=booking_id,
        tenant=request.user
    )

    reason = request.data.get("cancellation_reason")

    if not reason:
        return Response(
            {
                "success": False,
                "message": "Cancellation reason is required."
            },
            status=400
        )

    # -------------------------
    # Pending booking
    # -------------------------
    if booking.status == "pending":

        booking.status = "cancelled"
        booking.tenant_cancel_reason  = reason
        booking.save()

        property_obj = booking.property

        active_booking = Booking.objects.filter(
            property=property_obj,
            status__in=[
                "pending",
                "approved",
                "move_out_requested",
                "cancel_requested",
            ]
        ).exclude(id=booking.id).exists()

        if not active_booking:
            property_obj.availability = "available"
            property_obj.is_available = True
            property_obj.save()

        return Response({
            "success": True,
            "message": "Booking cancelled successfully."
        })

    # -------------------------
    # Approved booking
    # -------------------------
    elif booking.status == "approved":

        booking.status = "cancel_requested"
        booking.tenant_cancel_reason  = reason
        booking.save()

        return Response({
            "success": True,
            "message": "Cancellation request sent."
        })

    # -------------------------
    # Other statuses
    # -------------------------
    else:

        return Response(
            {
                "success": False,
                "message": "Cancellation is not allowed for this booking."
            },
            status=400
        )


from rest_framework.decorators import api_view
from rest_framework.response import Response
from public.models import Wishlist
from django.shortcuts import get_object_or_404


@api_view(["POST"])
def remove_wishlist_api(request, property_id):

    # Login check
    if not request.user.is_authenticated:
        return Response(
            {
                "success": False,
                "message": "Login required"
            },
            status=401
        )

    # Find wishlist item
    wishlist = get_object_or_404(
        Wishlist,
        user=request.user,
        property_id=property_id
    )

    wishlist.delete()

    return Response({
        "success": True,
        "message": "Removed from wishlist"
    })




from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["POST"])
def update_profile_api(request):

    if not request.user.is_authenticated:
        return Response(
            {"success": False, "message": "Login required"},
            status=401
        )

    profile = request.user.userprofile

    profile.full_name = request.data.get("full_name")
    profile.location = request.data.get("location")

    request.user.email = request.data.get("email")

    request.user.save()
    profile.save()

    return Response({
        "success": True,
        "message": "Profile updated successfully"
    })






from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth import update_session_auth_hash

@api_view(["POST"])
def tenant_change_password_api(request):

    if not request.user.is_authenticated:
        return Response(
            {"success": False, "message": "Login required"},
            status=401
        )

    old_password = request.data.get("old_password")
    new_password = request.data.get("new_password")
    confirm_password = request.data.get("confirm_password")

    user = request.user

    if not user.check_password(old_password):
        return Response(
            {
                "success": False,
                "message": "Current password is incorrect."
            },
            status=400
        )

    if new_password != confirm_password:
        return Response(
            {
                "success": False,
                "message": "Passwords do not match."
            },
            status=400
        )

    user.set_password(new_password)
    user.save()

    update_session_auth_hash(request, user)

    return Response({
        "success": True,
        "message": "Password changed successfully."
    })






from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.shortcuts import get_object_or_404

@api_view(["POST"])
def delete_review_api(request, review_id):

    if not request.user.is_authenticated:
        return Response(
            {
                "success": False,
                "message": "Login required"
            },
            status=401
        )

    review = get_object_or_404(
        Review,
        id=review_id,
        user=request.user
    )

    review.delete()

    return Response({
        "success": True,
        "message": "Review deleted successfully"
    })



@api_view(["POST"])
def delete_booking_api(request, booking_id):

    if not request.user.is_authenticated:
        return Response(
            {
                "success": False,
                "message": "Login required"
            },
            status=401
        )

    booking = get_object_or_404(
        Booking,
        id=booking_id,
        tenant=request.user
    )

    if booking.status != "cancelled":
        return Response(
            {
                "success": False,
                "message": "Only cancelled bookings can be removed."
            },
            status=400
        )

    booking.delete()

    return Response({
        "success": True,
        "message": "Booking removed."
    })



@api_view(["PUT"])
@login_required
def request_move_out(request, booking_id):

    booking = get_object_or_404(
        Booking,
        id=booking_id,
        tenant=request.user
    )

    if booking.status != "approved":
        return Response({"message": "Not allowed"}, status=400)

    reason = request.data.get("reason")

    booking.status = "move_out_requested"
    booking.status_reason = reason  # ✅ USE THIS

    booking.save()
    print("Booking status:", booking.status)

    return Response({"message": "Move-out request sent"})

















# ##################3owner

@api_view(["GET"])
def owner_dashboard_api(request):

    if not request.user.is_authenticated:
        return Response({"detail": "Not authenticated"}, status=401)

    profile = request.user.userprofile

    properties = Property.objects.filter(
        owner=request.user
    )

    bookings = Booking.objects.filter(
    property__owner=request.user,
    status__in=[
        "pending",
        "approved",
        "move_out_requested",
        "cancel_requested",
        ]
    ).select_related(
        "property",
        "tenant"
    )

    reviews = Review.objects.filter(
        property__owner=request.user
    ).select_related(
        "property",
        "user"
    )

    return Response({
        "profile": {
            "full_name": profile.full_name,
            "email": request.user.email,
        },

        "property_count": properties.count(),
        "booking_count": bookings.count(),

        "properties": [
            {
                "id": p.id,
                "title": p.title,
                "location": p.location,
                "price": p.price,
                "description": p.description,
                "status": p.status,
                "availability": p.availability,
                "image": request.build_absolute_uri(p.image.url)
                if p.image else None,
            }
            for p in properties
        ],

        "bookings": [
            {
                "id": b.id,
                "status": b.status,
                "move_in_date": b.move_in_date,
                "booking_date": b.booked_at.strftime("%d-%m-%Y"),
                "duration": b.duration,
                "payment_method": b.payment_method,
                "status_reason": b.status_reason,
                "tenant_cancel_reason": b.tenant_cancel_reason,

                "property": {
                    "id": b.property.id,
                    "title": b.property.title,
                    "location": b.property.location,
                    "price": b.property.price,
                    "image": request.build_absolute_uri(b.property.image.url)
                    if b.property.image else None,
                },

                "tenant": {
                    "full_name": b.tenant.userprofile.full_name,
                    "email": b.tenant.email,
                    "phone": b.tenant.userprofile.phone,
                }
            }
            for b in bookings
        ],

        "reviews": [
            {
                "id": r.id,
                "rating": r.rating,
                "comment": r.comment,
                "owner_reply": r.owner_reply,

                "property_title": r.property.title,

                "tenant_name": r.user.userprofile.full_name,
            }
            for r in reviews
        ]
    })






from django.shortcuts import get_object_or_404
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["GET"])
def owner_property_details_api(request, property_id):

    if not request.user.is_authenticated:
        return Response(
            {"detail": "Not authenticated"},
            status=401
        )

    property_obj = get_object_or_404(
        Property,
        id=property_id,
        owner=request.user
    )

    return Response({

        "property": {

            "id": property_obj.id,
            "title": property_obj.title,
            "location": property_obj.location,
            "district": property_obj.district,
            "status": property_obj.status,

            "price": property_obj.price,

            "description": property_obj.description,

            "bedrooms": property_obj.bedrooms,
            "bath": property_obj.bath,
            "area": property_obj.area,
            "guests": property_obj.guests,

            "property_type": property_obj.property_type,
            "bhk": property_obj.bhk,
            "security_deposit": property_obj.security_deposit,
            "availability": property_obj.availability,
            "address": property_obj.address,

            "contact_name": property_obj.contact_name,
            "contact_phone": property_obj.contact_phone,

            "available_from": property_obj.available_from,

            "image": request.build_absolute_uri(property_obj.image.url)
            if property_obj.image else None,

            "furnished": property_obj.furnished,
            "parking": property_obj.parking,
            "wifi": property_obj.wifi,
            "balcony": property_obj.balcony,
            "ac": property_obj.ac,
            "lift": property_obj.lift,
            "pet_friendly": property_obj.pet_friendly,
            "power_backup": property_obj.power_backup,
        },

        "gallery_images": [

            {
                "id": img.id,
                "image": request.build_absolute_uri(img.image.url)
            }

            for img in property_obj.images.all()

        ],

        "reviews": [

            {
                "id": review.id,

                "tenant_name": review.user.userprofile.full_name,

                "rating": review.rating,

                "comment": review.comment,

                "owner_reply": review.owner_reply

            }

            for review in property_obj.reviews.all()

        ],

        "amenities": [

            amenity.name

            for amenity in property_obj.amenities.all()

        ]

    })








def _blank_to_none(value):
    return value if value not in (None, "", "null") else None



from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def add_property_api(request):

    property_obj = Property.objects.create(
        owner=request.user,

        title=request.data.get("propertyName"),
        property_type=request.data.get("propertyType"),

        description=request.data.get("propertyDescription"),

        location=request.data.get("propertyLocation"),
        district=request.data.get("propertyDistrict"),
        address=request.data.get("propertyAddress"),

        bhk=request.data.get("propertyBhk"),
        bath=_blank_to_none(request.data.get("propertyBath")),
        area=_blank_to_none(request.data.get("propertyArea")),
        bedrooms=_blank_to_none(request.data.get("propertyBedrooms")),
        guests=_blank_to_none(request.data.get("propertyGuests")),

        price=_blank_to_none(request.data.get("propertyPrice")),

        contact_name=request.data.get("contactName"),
        contact_phone=request.data.get("contactPhone"),

        security_deposit=_blank_to_none(request.data.get("securityDeposit")) or 0,

        furnished = request.data.get("furnished") == "true" or request.data.get("furnished") == "on", 
        parking = request.data.get("parking") == "true" or request.data.get("parking") == "on", 
        wifi = request.data.get("wifi") == "true" or request.data.get("wifi") == "on", 
        balcony = request.data.get("balcony") == "true" or request.data.get("balcony") == "on", 
        ac = request.data.get("ac") == "true" or request.data.get("ac") == "on", 
        lift = request.data.get("lift") == "true" or request.data.get("lift") == "on", 
        pet_friendly = request.data.get("pet_friendly") == "true" or request.data.get("pet_friendly") == "on", 
        power_backup = request.data.get("power_backup") == "true" or request.data.get("power_backup") == "on",
        availability=request.data.get("propertyStatus").lower(),
        available_from=_blank_to_none(request.data.get("availableFrom")),


        status="pending",
        is_available=True,
    )

    amenity_ids = request.data.getlist("amenities")
    property_obj.amenities.set([int(id) for id in amenity_ids])

    images = request.FILES.getlist("images")

    images = request.FILES.getlist("images")

    if images:
        # First uploaded image becomes the cover image
        property_obj.image = images[0]
        property_obj.save()

        # Save only the remaining images in the gallery
        for img in images[1:]:
            PropertyImage.objects.create(
                property=property_obj,
                image=img
            )

    return Response(
        {
            "message": "Property added successfully."
        },
        status=status.HTTP_201_CREATED
    )




from public.serializers import AmenitySerializer


from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["GET"])
def amenities_api(request):

    amenities = Amenity.objects.all()

    serializer = AmenitySerializer(
        amenities,
        many=True
    )

    return Response(serializer.data)



@api_view(["GET", "PUT"])
@permission_classes([IsAuthenticated])
def edit_property_api(request, property_id):
    property_obj = get_object_or_404(
    Property,
    id=property_id,
    owner=request.user,
   
)
    print("Property ID:", property_obj.id)
    print("Logged in user:", request.user)
    print("Property owner:", property_obj.owner)
   


    if request.method == "GET":
        return Response({
            "id": property_obj.id,
            "propertyName": property_obj.title,
            "propertyLocation": property_obj.location,
            "propertyDistrict": property_obj.district,
            "propertyAddress": property_obj.address,
            "propertyPrice": property_obj.price,
            "securityDeposit": property_obj.security_deposit,
            "propertyType": property_obj.property_type,
            "propertyStatus": property_obj.availability.capitalize(),
            "availableFrom": property_obj.available_from,
            "propertyBhk": property_obj.bhk,
            "propertyBath": property_obj.bath,
            "propertyArea": property_obj.area,
            "propertyGuests": property_obj.guests,
            "propertyBedrooms": property_obj.bedrooms,
            "propertyDescription": property_obj.description,
            "contactName": property_obj.contact_name,
            "contactPhone": property_obj.contact_phone,

            "furnished": property_obj.furnished,
            "parking": property_obj.parking,
            "wifi": property_obj.wifi,
            "balcony": property_obj.balcony,
            "ac": property_obj.ac,
            "lift": property_obj.lift,
            "pet_friendly": property_obj.pet_friendly,
            "power_backup": property_obj.power_backup,

            "amenities": [a.id for a in property_obj.amenities.all()],

            "images": [
                {
                    "id": img.id,
                    "image": request.build_absolute_uri(img.image.url),
                    "image": request.build_absolute_uri(img.image.url),
                    "is_cover": property_obj.image == img.image,
                }
                for img in property_obj.images.all()
            ],
        })


    if request.method == "PUT":

        property_obj.title = request.data.get("propertyName")
        property_obj.location = request.data.get("propertyLocation")
        property_obj.district = request.data.get("propertyDistrict")
        property_obj.address = request.data.get("propertyAddress")
        property_obj.price = request.data.get("propertyPrice")
        property_obj.security_deposit = request.data.get("securityDeposit")
        property_obj.property_type = request.data.get("propertyType")
        property_obj.availability = request.data.get("propertyStatus").lower()
        property_obj.available_from = request.data.get("availableFrom") or None
        property_obj.bhk = request.data.get("propertyBhk")
        property_obj.bath = request.data.get("propertyBath")
        property_obj.area = request.data.get("propertyArea")
        property_obj.guests = request.data.get("propertyGuests")
        property_obj.bedrooms = request.data.get("propertyBedrooms")
        property_obj.description = request.data.get("propertyDescription")
        property_obj.contact_name = request.data.get("contactName")
        property_obj.contact_phone = request.data.get("contactPhone")

        property_obj.furnished = request.data.get("furnished") == "true"
        property_obj.parking = request.data.get("parking") == "true"
        property_obj.wifi = request.data.get("wifi") == "true"
        property_obj.balcony = request.data.get("balcony") == "true"
        property_obj.ac = request.data.get("ac") == "true"
        property_obj.lift = request.data.get("lift") == "true"
        property_obj.pet_friendly = request.data.get("pet_friendly") == "true"
        property_obj.power_backup = request.data.get("power_backup") == "true"

        property_obj.save()

        for image in request.FILES.getlist("images"):
            PropertyImage.objects.create(
                property=property_obj,
                image=image
            )

        property_obj.amenities.set(request.data.getlist("amenities"))

        return Response({
            "message": "Property updated successfully"
        })




@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_property_image_api(request, image_id):

    image = get_object_or_404(
        PropertyImage,
        id=image_id,
        property__owner=request.user
    )

    image.delete()

    return Response({
        "message": "Image removed successfully."
    })




@api_view(["PUT"])
@permission_classes([IsAuthenticated])
def set_cover_image_api(request, property_id, image_id):

    property_obj = get_object_or_404(
        Property,
        id=property_id,
        owner=request.user
    )

    image_obj = get_object_or_404(
        PropertyImage,
        id=image_id,
        property=property_obj
    )

    property_obj.image = image_obj.image
    property_obj.save()

    return Response({
        "message": "Cover image updated successfully."
    })




@api_view(["DELETE"])
@permission_classes([IsAuthenticated])
def delete_property_api(request, property_id):

    property_obj = get_object_or_404(
        Property,
        id=property_id,
        owner=request.user
    )

    property_obj.delete()

    return Response({
        "message": "Property deleted successfully."
    })




from django.views.decorators.http import require_http_methods

@login_required
@require_http_methods(["PUT"])
def approve_booking_api(request, booking_id):

    booking = Booking.objects.get(
        id=booking_id,
        property__owner=request.user
    )

    booking.status = "approved"
    booking.save()

    # Cancel all other pending requests
    Booking.objects.filter(
        property=booking.property,
        status="pending"
    ).exclude(
        id=booking.id
    ).update(status="cancelled")

    booking.property.availability = "rented"
    booking.property.is_available = False
    booking.property.save()

    return JsonResponse({
        "message": "Booking approved successfully."
    })




import json
from django.http import JsonResponse
from django.shortcuts import get_object_or_404

@api_view(["PUT"])
@login_required
def reject_booking_api(request, booking_id):

    booking = get_object_or_404(
        Booking,
        id=booking_id,
        property__owner=request.user
    )

    # data = json.loads(request.body.decode("utf-8"))
    reason = request.data.get("reason", "")

    print("Reason received:", reason)

    booking.status = "rejected"
    booking.status_response = reason
    booking.save()

    property_obj = booking.property

    active_booking = Booking.objects.filter(
        property=property_obj,
        status__in=["approved", "pending", "move_out_requested"]
    ).exclude(id=booking.id).exists()

    if not active_booking:
        property_obj.availability = "available"
        property_obj.is_available = True
        property_obj.save()

    return Response({
        "message": "Booking rejected successfully."
    })

# @login_required
# @require_http_methods(["PUT"])
# def reject_booking_api(request, booking_id):
#     print("request.body =", request.body)
#     print("request.content_type =", request.content_type)

#     print("Raw request body:", request.body)

#     booking = get_object_or_404(
#         Booking,
#         id=booking_id,
#         property__owner=request.user
#     )

#     data = json.loads(request.body.decode("utf-8"))

#     print("Parsed data:", data)

#     reason = data.get("reason", "")

#     print("Reason:", reason)

#     booking.status = "rejected"
#     booking.status_reason = reason
#     booking.save()

#     print("Saved status_reason:", booking.status_reason)

#     return JsonResponse({
#         "message": "Booking rejected successfully."
#     })



from django.utils import timezone
from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["PUT"])
def approve_move_out(request, booking_id):

    if not request.user.is_authenticated:
        return Response(
            {"message": "Unauthorized"},
            status=401
        )

    try:
        booking = Booking.objects.get(
            id=booking_id,
            property__owner=request.user
        )

        booking.status = "completed"
        booking.move_out_date = timezone.now().date()
        booking.status_reason =  request.data.get("reason")
        booking.save()

        property_obj = booking.property
        property_obj.availability = "available"
        property_obj.is_available = True
        property_obj.save()

        return Response({
            "message": "Move-out approved successfully."
        })

    except Booking.DoesNotExist:
        return Response(
            {"message": "Booking not found"},
            status=404
        )


@api_view(["PUT"])
@login_required
def owner_cancel_booking(request, booking_id):

    booking = Booking.objects.get(
        id=booking_id,
        property__owner=request.user
    )

    booking.status = "cancelled"
    booking.status_reason  = request.data.get("reason")
    booking.save()

    property_obj = booking.property

    active_booking = Booking.objects.filter(
    property=property_obj,
    status__in=[
        "pending",
        "approved",
        "move_out_requested",
    ]
    ).exclude(id=booking.id).exists()

    if not active_booking:
        property_obj.availability = "available"
        property_obj.is_available = True
        property_obj.save()

    return Response({
        "message":"Booking cancelled."
    })






# from django.utils import timezone

# @api_view(["PUT"])
# @login_required
# def approve_cancellation_api(request, booking_id):

#     booking = get_object_or_404(
#         Booking,
#         id=booking_id,
#         property__owner=request.user
#     )

#     if booking.status != "cancel_requested":
#         return Response(
#             {
#                 "message": "No cancellation request found."
#             },
#             status=400
#         )

#     booking.status = "cancelled"
#     booking.move_out_date = timezone.now().date()
#     booking.save()

#     property_obj = booking.property
#     property_obj.availability = "available"
#     property_obj.is_available = True
#     property_obj.save()

#     return Response({
#         "message": "Cancellation approved successfully."
#     })


@api_view(["PUT"])
@login_required
def approve_cancellation_api(request, booking_id):

    booking = Booking.objects.get(
        id=booking_id,
        property__owner=request.user
    )

    booking.status = "cancelled"
    booking.status_reason = request.data.get("reason", "")
    booking.save()

    property_obj = booking.property

    active_booking = Booking.objects.filter(
        property=property_obj,
        status__in=["pending", "approved", "move_out_requested"]
    ).exclude(id=booking.id).exists()

    if not active_booking:
        property_obj.availability = "available"
        property_obj.save()

    return Response({"message": "Cancellation approved"})





# @api_view(["PUT"])
# @login_required
# def reject_cancellation_api(request, booking_id):

#     booking = get_object_or_404(
#         Booking,
#         id=booking_id,
#         property__owner=request.user
#     )

#     if booking.status != "cancel_requested":
#         return Response(
#             {
#                 "message": "No cancellation request found."
#             },
#             status=400
#         )

#     booking.status = "approved"

#     booking.owner_response = request.data.get("reason")

#     booking.save()

#     return Response({
#         "message": "Cancellation request rejected."
#     })








from rest_framework.decorators import api_view
from rest_framework.response import Response

@api_view(["PUT"])
def reply_review_api(request, review_id):

    if not request.user.is_authenticated:
        return Response(
            {"message": "Unauthorized"},
            status=401
        )

    try:
        review = Review.objects.get(
            id=review_id,
            property__owner=request.user
        )

        is_update = bool(review.owner_reply)

        review.owner_reply = request.data.get(
            "owner_reply"
        )

        review.save()

        return Response({
             "message": (
                "Reply updated successfully."
                if is_update
                else "Reply added successfully."
            )
        })

    except Review.DoesNotExist:
        return Response(
            {"message": "Review not found."},
            status=404
        )





from rest_framework.decorators import api_view
from rest_framework.response import Response
from accounts.models import UserProfile
from public.models import Property


@api_view(["GET"])
def owner_profile_api(request):

    if not request.user.is_authenticated:
        return Response(
            {"detail": "Not authenticated"},
            status=401
        )

    profile = request.user.userprofile

    property_count = Property.objects.filter(
        owner=request.user
    ).count()

    return Response({

        "profile": {
            "full_name": profile.full_name,
            "email": request.user.email,
            "phone": profile.phone,
            "location": profile.location,
        },

        "property_count": property_count,

    })





@api_view(["POST"])
def update_owner_profile_api(request):

    if not request.user.is_authenticated:
        return Response(
            {"message": "Unauthorized"},
            status=401
        )

    profile = request.user.userprofile

    profile.full_name = request.data.get("full_name")
    profile.phone = request.data.get("phone")
    profile.location = request.data.get("location")

    request.user.email = request.data.get("email")

    request.user.save()
    profile.save()

    return Response({
        "message": "Profile updated successfully."
    })




from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.contrib.auth.forms import PasswordChangeForm
from django.contrib.auth import update_session_auth_hash


@api_view(["POST"])
def change_password_api(request):

    if not request.user.is_authenticated:
        return Response(
            {"message": "Unauthorized"},
            status=401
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
            "message": "Password updated successfully."
        })

    return Response(
        {
            "message": "Please correct the errors.",
            "errors": form.errors,
        },
        status=400
    )






@api_view(["GET"])
def tenant_booking_history_api(request):

    if not request.user.is_authenticated:
        return Response(
            {"message": "Unauthorized"},
            status=401
        )

    bookings = Booking.objects.filter(
        tenant=request.user,
        status__in=[
            "cancel_requested",
            "cancelled",
            "completed",
            "rejected",
        ]
    ).select_related(
        "property"
    ).order_by("-id")

    booking_data = []

    for booking in bookings:

        booking_data.append({

            "id": booking.id,

            "title": booking.property.title,

            "location": booking.property.location,

            "price": booking.property.price,

            "status": booking.status,

            "booking_date": booking.booked_at.strftime("%d-%m-%Y"),

            "move_out_date": booking.move_out_date,

            "cancellation_reason": (
                booking.tenant_cancel_reason or booking.status_reason
            ),
        })
        print(
    booking.id,
    booking.status,
    booking.status_reason,
    booking.tenant_cancel_reason
)

    return Response({

        "bookings": booking_data

    })





@api_view(["GET"])
def owner_booking_history_api(request):

    if not request.user.is_authenticated:
        return Response(
            {"message": "Unauthorized"},
            status=401
        )

    bookings = Booking.objects.filter(
        property__owner=request.user,
        status__in=[
            "completed",
            "cancelled",
            "rejected",
        ]
    ).select_related(
        "property",
        "tenant"
    ).order_by("-booked_at")

    booking_data = []

    for booking in bookings:

        booking_data.append({

            "id": booking.id,

            "title": booking.property.title,

            "location": booking.property.location,

            "price": booking.property.price,

            "status": booking.status,

            "tenant_name": booking.tenant.userprofile.full_name,

            "tenant_email": booking.tenant.email,

            "booking_date": booking.booked_at.strftime("%d-%m-%Y"),

            "move_in_date": booking.move_in_date,

            "move_out_date": booking.move_out_date,


            "duration": booking.duration,

            "payment_method": booking.payment_method,

            "cancellation_reason": (
                booking.tenant_cancel_reason or booking.status_reason
            ),

            "move_out_reason": booking.status_reason if booking.status == "completed" else None,

            "image": (
                request.build_absolute_uri(
                    booking.property.image.url
                )
                if booking.property.image else None
            )

        })

    return Response({
        "bookings": booking_data
    })