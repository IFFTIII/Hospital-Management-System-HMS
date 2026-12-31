from django.contrib import admin
from .models import ConsultationToken, PatientCheckIn, QueueEntry, TokenReprintLog

admin.site.register(PatientCheckIn)
admin.site.register(ConsultationToken)
admin.site.register(QueueEntry)
admin.site.register(TokenReprintLog)
