from django.urls import path
from . import views

urlpatterns = [
    # Главная страница dashboard
    path('', views.index, name='dashboard_index'),

    # ---------------- NEWS CRUD ----------------
    path('news/', views.news_list, name='dashboard_news'),
    path('news/add/', views.news_add, name='dashboard_news_add'),
    path('news/edit/<int:pk>/', views.news_edit, name='dashboard_news_edit'),
    path('news/delete/<int:pk>/', views.news_delete, name='dashboard_news_delete'),

    # ---------------- TEACHERS CRUD ----------------
    path('teachers/', views.teacher_list, name='dashboard_teachers'),
    path('teachers/add/', views.teacher_add, name='dashboard_teachers_add'),
    path('teachers/edit/<int:pk>/', views.teacher_edit, name='dashboard_teachers_edit'),
    path('teachers/delete/<int:pk>/', views.teacher_delete, name='dashboard_teachers_delete'),

    # ---------------- STUDENT CRUD ----------------
    path('students/', views.students_list, name='dashboard_students'),
    path('students/add/', views.students_add, name='dashboard_students_add'),
    path('students/edit/<int:pk>/', views.students_edit, name='dashboard_students_edit'),
    path('students/delete/<int:pk>/', views.students_delete, name='dashboard_students_delete'),


]
