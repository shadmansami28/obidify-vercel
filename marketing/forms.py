from software.forms import ServiceRequestForm
from .models import MarketingRequest


class MarketingRequestForm(ServiceRequestForm):
    class Meta(ServiceRequestForm.Meta):
        model = MarketingRequest