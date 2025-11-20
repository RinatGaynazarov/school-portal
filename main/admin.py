from django.contrib import admin
from .models import News, Teacher, Student, SchoolInfo
admin.site.register(News)
admin.site.register(Teacher)
admin.site.register(Student)
admin.site.register(SchoolInfo)