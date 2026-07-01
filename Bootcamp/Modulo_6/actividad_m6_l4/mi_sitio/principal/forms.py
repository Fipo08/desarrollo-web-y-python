from django import forms
from .models import ConsultaContacto

class ContactoForm(forms.Form):
    nombre = forms.CharField(
        label="Nombre",
        max_length=100,
        required=True,
        error_messages={
            'required': 'El nombre es obligatorio.'
        }
    )
    correo = forms.EmailField(
        label="Correo electronico",
        required=True,
        error_messages={
            'required': 'El correo es obligatorio.',
            'invalid': 'Ingrese un correo valido.'
        }
    )
    mensaje = forms.CharField(
        label="Mensaje",
        widget=forms.Textarea,
        required=True,
        error_messages={
            'required': 'El mensaje es obligatorio.'
        }
    )

    def clean_mensaje(self):
        mensaje = self.cleaned_data.get('mensaje', '')
        if len(mensaje) < 10:
            raise forms.ValidationError('El mensaje debe tener al menos 10 caracteres.')
        return mensaje

class ConsultaContactoModelForm(forms.ModelForm):
    class Meta:
        model = ConsultaContacto
        fields = ['nombre', 'correo', 'mensaje']
        labels = {
            'nombre': 'Nombre',
            'correo': 'Correo electronico',
            'mensaje': 'Mensaje',
        }
        error_messages = {
            'nombre': {'required': 'El nombre es obligatorio.'},
            'correo': {'required': 'El correo es obligatorio.', 'invalid': 'Ingrese un correo valido.'},
            'mensaje': {'required': 'El mensaje es obligatorio.'},
        }

    def clean_mensaje(self):
        mensaje = self.cleaned_data.get('mensaje', '')
        if len(mensaje) < 10:
            raise forms.ValidationError('El mensaje debe tener al menos 10 caracteres.')
        return mensaje
