from django.urls import path
from.views import SignUp

urlpatterns = [
    path("signup/", SignUp.as_view(), name="signup"), #es para redirigir a la vista
    
]