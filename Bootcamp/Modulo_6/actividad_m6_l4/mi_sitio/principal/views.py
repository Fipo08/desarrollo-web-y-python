from django.shortcuts import render
from .forms import ContactoForm, ConsultaContactoModelForm
from .models import ConsultaContacto

def index(request):
    return render(request, 'principal/index.html')

def contacto(request):
    resultado = None
    if request.method == 'POST':
        form = ContactoForm(request.POST)
        if form.is_valid():
            nombre = form.cleaned_data['nombre']
            correo = form.cleaned_data['correo']
            mensaje = form.cleaned_data['mensaje']
            ConsultaContacto.objects.create(
                nombre=nombre,
                correo=correo,
                mensaje=mensaje
            )
            resultado = f"Gracias {nombre}, tu mensaje ha sido enviado correctamente."
            form = ContactoForm()
        else:
            resultado = "Por favor corrige los errores en el formulario."
    else:
        form = ContactoForm()
    return render(request, 'principal/contacto.html', {'form': form, 'resultado': resultado})

def contacto_modelform(request):
    resultado = None
    if request.method == 'POST':
        form = ConsultaContactoModelForm(request.POST)
        if form.is_valid():
            form.save()
            resultado = "Mensaje guardado correctamente usando ModelForm."
            form = ConsultaContactoModelForm()
    else:
        form = ConsultaContactoModelForm()
    return render(request, 'principal/contacto.html', {'form': form, 'resultado': resultado, 'modelform': True})
