from django.urls import path
from . import  views
from django.contrib import admin
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static
from rest_framework.routers import DefaultRouter
from main.views import NewsViewSet

router = DefaultRouter()
router.register(r'news', NewsViewSet)
router.register(r'teachers', views.TeacherViewSet)
router.register(r'students', views.StudentViewSet)
router.register(r'school-info', views.SchoolInfoViewSet)

app_name = 'main'

urlpatterns = [
    path('', views.index, name='index'),
    path('best-students/', views.best_students, name='best_students'),
    path('news/<int:pk>/', views.news_detail, name='news_detail'),
    path('contact/', views.contact, name='contact'),
    # ========  API  ========
    # path('api/', include(router.urls)),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)