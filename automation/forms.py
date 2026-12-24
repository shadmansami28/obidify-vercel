from software.forms import ServiceRequestForm
from .models import AutomationRequest


class AutomationRequestForm(ServiceRequestForm):
    class Meta(ServiceRequestForm.Meta):
        model = AutomationRequest