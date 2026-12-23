from django import forms
from .models import ServiceRequest


class ServiceRequestForm(forms.ModelForm):
    website = forms.CharField(required=False, widget=forms.TextInput(attrs={"tabindex": "-1", "autocomplete": "off"}))  # honeypot

    class Meta:
        model = ServiceRequest
        fields = ["name", "email", "budget", "message"]
        labels = {"name": "Your name", "email": "Email", "budget": "Budget", "message": "Tell us about your project"}
        widgets = {
            "name": forms.TextInput(attrs={"placeholder": "Jane Smith", "autocomplete": "name"}),
            "email": forms.EmailInput(attrs={"placeholder": "jane@company.com", "autocomplete": "email"}),
            "message": forms.Textarea(attrs={"placeholder": "What should it do and who will use it?", "rows": 4}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["budget"].choices = [("", "Choose a range")] + list(ServiceRequest.BUDGETS)

    def clean_website(self):
        if self.cleaned_data.get("website"):
            raise forms.ValidationError("Spam detected.")
        return ""