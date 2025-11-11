from django.shortcuts import render

# Create your views here.
from django.contrib.auth.forms import UserCreationForm ## para crear formularios
from django.urls import reverse_lazy ## para redirigir
from django.views import generic ## para crear vistas genericas

class SignUp(generic.CreateView): ## para crear vistas genericas que son heredadas de CreateView
    form_class = UserCreationForm ## para crear formularios
    success_url = reverse_lazy('login') ## para redirigir
    template_name = "registration/signup.html'"## para crear la vista