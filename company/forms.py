from django import forms
from .models import ContactMessage


def _honeypot():
    return forms.CharField(required=False, widget=forms.TextInput(attrs={"tabindex": "-1", "autocomplete": "off"}))


class ContactForm(forms.ModelForm):
    website = _honeypot()

    class Meta:
        model = ContactMessage
        fields = ["name", "email", "phone", "topic", "message"]
        labels = {"name": "Your name", "email": "Email", "phone": "Phone (optional)", "topic": "What is this about?", "message": "Your message"}
        widgets = {
            "name": forms.TextInput(attrs={"placeholder": "Jane Smith", "autocomplete": "name"}),
            "email": forms.EmailInput(attrs={"placeholder": "jane@company.com", "autocomplete": "email"}),
            "phone": forms.TextInput(attrs={"placeholder": "+00 000 000 0000", "autocomplete": "tel"}),
            "message": forms.Textarea(attrs={"placeholder": "Tell us a little about what you need.", "rows": 5}),
        }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self.fields["topic"].choices = [("", "Choose a topic")] + list(ContactMessage.TOPICS)

    def clean_website(self):
        if self.cleaned_data.get("website"):
            raise forms.ValidationError("Spam detected.")
        return ""


class SubscribeForm(forms.Form):
    email = forms.EmailField(widget=forms.EmailInput(attrs={"placeholder": "you@company.com", "autocomplete": "email", "aria-label": "Email address"}))
    website = _honeypot()

    def clean_website(self):
        if self.cleaned_data.get("website"):
            raise forms.ValidationError("Spam detected.")
        return ""