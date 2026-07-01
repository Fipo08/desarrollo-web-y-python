from django import template

register = template.Library()

@register.filter(name='clp')
def formato_clp(value):
    try:
        value = int(value)
        return f'${value:,.0f}'.replace(',', '.')
    except (ValueError, TypeError):
        return value
