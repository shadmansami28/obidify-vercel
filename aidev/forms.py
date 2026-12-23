from software.forms import ServiceRequestForm
from .models import AIRequest


class AIRequestForm(ServiceRequestForm):
    class Meta(ServiceRequestForm.Meta):
        model = AIRequest