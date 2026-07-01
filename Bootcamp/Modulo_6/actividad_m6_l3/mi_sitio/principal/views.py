from django.shortcuts import render
from .forms import ContactoForm

def index(request):
    return render(request, 'principal/index.html')

def contacto(request):
    resultado = None
    if request.method == 'POST':
        form = ContactoForm(request.POST)
        if form.is_valid():
            nombre = form.cleaned_data['nombre']
            correo = form.cleaned_data['correo']
            resultado = f"Gracias {nombre}, tu mensaje ha sido enviado correctamente. Te contactaremos a {correo}."
            form = ContactoForm()
        else:
            resultado = "Por favor corrige los errores en el formulario."
    else:
        form = ContactoForm()
    return render(request, 'principal/contacto.html', {'form': form, 'resultado': resultado})
