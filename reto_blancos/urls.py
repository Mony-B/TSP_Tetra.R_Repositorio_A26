from django.urls import path

from . import views

app_name = "reto_blancos"

urlpatterns = [
    path("<slug:ejercicio_id>/", views.jugar, name="jugar"),
    path("<slug:ejercicio_id>/disparar/", views.disparar, name="disparar"),
]
