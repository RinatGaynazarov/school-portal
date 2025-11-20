from django.shortcuts import render, get_object_or_404
from .models import News, Teacher, SchoolInfo, Student
from .serializers import NewsSerializer, TeacherSerializer, SchoolInfoSerializer, StudentSerializer
from rest_framework import viewsets


class TeacherViewSet(viewsets.ModelViewSet):
    queryset = Teacher.objects.filter(is_published=True)
    serializer_class = TeacherSerializer

class StudentViewSet(viewsets.ModelViewSet):
    queryset = Student.objects.all().order_by('clas', 'last_name')
    serializer_class = StudentSerializer

class SchoolInfoViewSet(viewsets.ModelViewSet):
    queryset = SchoolInfo.objects.all()
    serializer_class = SchoolInfoSerializer

class NewsViewSet(viewsets.ModelViewSet):
    queryset = News.objects.filter(is_published=True).order_by('-published_at')
    serializer_class = NewsSerializer
    

def index(request):
    schoolinfo = SchoolInfo.objects.first()
    news = News.objects.filter(is_published=True).order_by('-published_at')[:5]
    Students = Student.objects.all()[:3]

    context = {
        'schoolinfo': schoolinfo,
        'news': news,
        'Student': Students,
    }
    return render(request, 'main/index.html', context)


def news_detail(request, pk):
    news_item = get_object_or_404(
        News,
        pk=pk,
        is_published=True
    )
    return render(request, 'main/news_detail.html', {'news': news_item})


def best_students(request):
    students = Student.objects.all()
    return render(request, 'main/best_students.html', {'students': students})


def contact(request):
    schoolinfo = SchoolInfo.objects.first()
    return render(request, 'main/contact.html', {'schoolinfo': schoolinfo})
