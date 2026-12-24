from software.forms import ServiceRequestForm
from .models import WebDevRequest


class WebDevRequestForm(ServiceRequestForm):
    class Meta(ServiceRequestForm.Meta):
        model = WebDevRequest