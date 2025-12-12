import os
import sys
from jinja2 import Environment, FileSystemLoader

# Windows-specific: Add GTK3 to PATH if not present
if sys.platform == "win32":
    # Common default locations for GTK3
    gtk3_paths = [
        r"A:\Logiciels\GTK_Pdf\GTK3-Runtime Win64\bin",
        r"C:\Program Files\GTK3-Runtime Win64\bin",
        r"C:\Program Files (x86)\GTK3-Runtime Win64\bin"
    ]
    
    gtk3_found = False
    for path in gtk3_paths:
        if os.path.exists(path):
            if path not in os.environ['PATH']:
                os.environ['PATH'] = path + os.pathsep + os.environ['PATH']
            
            # For Python 3.8+, we need to explicitly add the DLL directory
            try:
                os.add_dll_directory(path)
            except AttributeError:
                pass # Python < 3.8
            
            gtk3_found = True
            break
            
    if not gtk3_found:
        print("Warning: GTK3 Runtime not found in standard locations. PDF generation might fail.")

from weasyprint import HTML, CSS
from typing import Dict, Any

# Configuration des chemins
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TEMPLATES_DIR = os.path.join(BASE_DIR, "templates")
STATIC_DIR = os.path.join(BASE_DIR, "static")

# Initialisation de Jinja2
env = Environment(loader=FileSystemLoader(TEMPLATES_DIR))

def render_pdf(template_name: str, context: Dict[str, Any]) -> bytes:
    """
    Génère un PDF à partir d'un template Jinja2 et d'un contexte de données.
    """
    try:
        template = env.get_template(template_name)
        html_content = template.render(**context)
        
        # Configuration de base pour WeasyPrint (CSS par défaut si besoin)
        # On pourrait ajouter un fichier CSS global ici
        
        pdf_bytes = HTML(string=html_content, base_url=STATIC_DIR).write_pdf()
        return pdf_bytes
    except Exception as e:
        print(f"Erreur lors de la génération du PDF: {e}")
        raise e
