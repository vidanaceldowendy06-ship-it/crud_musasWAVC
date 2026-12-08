from django.urls import path
from . import views
from django.contrib.auth import views as auth_views

urlpatterns = [
    # Rutas principales de clientes
    path('', views.cliente_list, name='cliente_list'),
    path('new/', views.create_cliente, name='create_cliente'),
    path('update/<int:pk>/', views.update_cliente, name='update_cliente'),
    path('delete/<int:pk>/', views.delete_cliente, name='delete_cliente'),
    path('pdf/', views.generar_pdf_cliente, name='generar_pdf_cliente'),

    # Inicio de sesión
    path('login/', auth_views.LoginView.as_view(),name='login'),

    # Cerrar sesión
    path('logout/',views.logout_views,name='logout'),

    # Registro de usuarios
    path('register/', views.register, name='register'),
]
