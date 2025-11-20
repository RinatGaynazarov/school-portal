from django.shortcuts import render, redirect, get_object_or_404
from .forms import NewsForm, TeacherForm, StudentForm
from main.models import News, Teacher, Student
from django.contrib.admin.views.decorators import staff_member_required


# Главная страница dashboard
@staff_member_required
def index(request):
    news_count = News.objects.count()
    teachers_count = Teacher.objects.count()
    students_count = Student.objects.count()


    context = {
        'news_count': news_count,
        'teachers_count': teachers_count,
        'students_count' : students_count,
    }

    return render(request, 'dashboard/index.html', context)


# -------НОВОСТИ --------
def news_list(request):
    news = News.objects.all().order_by('-published_at')
    return render(request, 'dashboard/news_list.html', {'news': news})



def news_add(request):
    if request.method == 'POST':
        form = NewsForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect('dashboard_news')
    else:
        form = NewsForm()

    return render(request, 'dashboard/news_form.html', {'form': form})


def news_edit(request, pk):
    item = get_object_or_404(News, pk=pk)

    if request.method == 'POST':
        form = NewsForm(request.POST, request.FILES, instance=item)
        if form.is_valid():
            form.save()
            return redirect('dashboard/news_list')
    else:
        form = NewsForm(instance=item)

    return render(request, 'dashboard/news_form.html', {'form': form, 'news': item})

def news_delete(request, pk):
    item = get_object_or_404(News, pk=pk)
    item.delete()
    return redirect('dashboard_news')

## -------НОВОСТИ --------

def teacher_list(request):
    teachers = Teacher.objects.all()
    return render(request, 'dashboard/teachers_list.html', {'teachers': teachers})

def teacher_add(request):
    if request.method == 'POST':
        form = TeacherForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect('dashboard_teachers')
    else:
        form = TeacherForm()

    return render(request, 'dashboard/teachers_form.html', {'form': form})

def teacher_edit(request, pk):
    teacher = get_object_or_404(Teacher, pk=pk)

    if request.method == 'POST':
        form = TeacherForm(request.POST, request.FILES, instance=teacher)
        if form.is_valid():
            form.save()
            return redirect('dashboard_teachers')
    else:
        form = TeacherForm(instance=teacher)

    return render(request, 'dashboard/teachers_form.html', {'form': form})

def teacher_delete(request, pk):
    teacher = get_object_or_404(Teacher, pk=pk)
    teacher.delete()
    return redirect('dashboard_teachers')


def students_list(request):
    students = Student.objects.all()
    return render(request, 'dashboard/students_list.html', {"students": students})


def students_add(request):
    if request.method == 'POST':
        form = StudentForm(request.POST, request.FILES)
        if form.is_valid():
            form.save()
            return redirect('dashboard_students')
    else:
        form = StudentForm()

    return render(request, 'dashboard/students_form.html', {"form": form})


def students_edit(request, pk):
    student = get_object_or_404(Student, pk=pk)

    if request.method == 'POST':
        form = StudentForm(request.POST, request.FILES, instance=student)
        if form.is_valid():
            form.save()
            return redirect('dashboard_students')
    else:
        form = StudentForm(instance=student)

    return render(request, 'dashboard/students_form.html', {"form": form, "student": student})


def students_delete(request, pk):
    student = get_object_or_404(Student, pk=pk)
    student.delete()
    return redirect('dashboard_students')



