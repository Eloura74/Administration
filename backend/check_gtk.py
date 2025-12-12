import os
import sys
import ctypes.util

print("--- DIAGNOSTIC GTK3 ---")
print(f"Python: {sys.version}")
print(f"Platform: {sys.platform}")

# Le chemin que vous avez indiqué
gtk3_path = r"A:\Logiciels\GTK_Pdf\GTK3-Runtime Win64\bin"
print(f"Vérification du chemin configuré : {gtk3_path}")

if os.path.exists(gtk3_path):
    print("✅ Le dossier existe.")
    
    # Ajout au PATH
    os.environ['PATH'] = gtk3_path + os.pathsep + os.environ['PATH']
    print("✅ Ajouté au PATH.")
    
    # Ajout DLL directory (Python 3.8+)
    try:
        os.add_dll_directory(gtk3_path)
        print("✅ Ajouté via os.add_dll_directory().")
    except AttributeError:
        print("ℹ️ os.add_dll_directory non disponible (Python < 3.8).")
        
    # Vérification des fichiers critiques
    files = os.listdir(gtk3_path)
    critical_dlls = ['libgobject-2.0-0.dll', 'libpango-1.0-0.dll', 'libfontconfig-1.dll']
    for dll in critical_dlls:
        if dll in files:
            print(f"  - {dll} : PRÉSENT")
        else:
            print(f"  - {dll} : MANQUANT ❌")

else:
    print("❌ Le dossier N'EXISTE PAS. Vérifiez le chemin exact.")

print("\n--- TEST CHARGEMENT ---")
print("Tentative de localisation de libgobject-2.0-0...")
lib = ctypes.util.find_library("libgobject-2.0-0")
print(f"Résultat find_library : {lib}")

print("\nTentative d'import WeasyPrint...")
try:
    from weasyprint import HTML
    print("✅ WeasyPrint importé avec SUCCÈS !")
except Exception as e:
    print(f"❌ ÉCHEC import WeasyPrint : {e}")
    import traceback
    traceback.print_exc()

print("-----------------------")
