#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
SERVIDOR LOCAL PARA SELECTA
Ejecuta este script para servir la app en localhost:8000

Uso:
    python3 servidor.py
    # Luego abre: http://localhost:8000
"""

import http.server
import socketserver
import os
import webbrowser
from pathlib import Path

PORT = 8000
DIRECTORIO = Path(__file__).parent

class MiHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIRECTORIO), **kwargs)
    
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache')
        super().end_headers()

def iniciar_servidor():
    Handler = MiHandler
    
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("=" * 60)
        print("📦 SELECTA - SERVIDOR LOCAL")
        print("=" * 60)
        print(f"✅ Servidor iniciado en: http://localhost:{PORT}")
        print(f"📁 Directorio: {DIRECTORIO}")
        print("\n⏭️  Abriendo navegador...")
        print("\n✋ Para detener: Presiona Ctrl+C")
        print("=" * 60)
        
        try:
            webbrowser.open(f'http://localhost:{PORT}')
        except:
            print(f"⚠️ No se pudo abrir el navegador automáticamente")
            print(f"Abre manualmente: http://localhost:{PORT}")
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n👋 Servidor detenido. ¡Hasta luego!")

if __name__ == '__main__':
    iniciar_servidor()
