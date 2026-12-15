from django import forms
from .models import Inquiry


class InquiryForm(forms.ModelForm):
    # Honeypot: real visitors never see this field, bots usually fill it in.
    website = forms.CharField(required=False, widget=forms.TextInput(attrs={"tabindex": "-1", "autocomplete": "off"}))

    class Meta:
        model = Inquiry
        fields = ["name", "email", "service", "message"]
        labels = {"name": "Your name", "email": "Email", "service": "What do you need?", "message": "Tell us about your project"}
        widgets = {
            "name": forms.TextInput(attrs={"placeholder": "Jane Smith", "autocomplete": "name"}),
            "email": forms.EmailInput(attrs={"placeholder": "jane@company.com", "autocomplete": "email"}),
            "message": forms.Textarea(attrs={"placeholder": "What are you building and what should it achieve?", "rows": 4}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["service"].choices = [("", "Choose a service")] + list(Inquiry.SERVICES)

    def clean_website(self):
        if self.cleaned_data.get("website"):
            raise forms.ValidationError("Spam detected.")
        return ""