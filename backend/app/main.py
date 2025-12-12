from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from typing import List
import json
import os

from app.models import DocumentSchema, GenerationRequest
from app.renderer import render_pdf

app = FastAPI(
    title="AdminFacile API",
    description="API pour le générateur de documents administratifs",
    version="0.1.0"
)

# Configuration CORS
origins = [
    "http://localhost:5173",  # Vite default port
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Chargement des données (Simulé pour le MVP)
DATA_FILE = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "documents.json")

def load_documents() -> List[DocumentSchema]:
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        data = json.load(f)
        return [DocumentSchema(**doc) for doc in data]

@app.get("/")
async def root():
    return {"message": "AdminFacile API is running"}

@app.get("/api/documents", response_model=List[DocumentSchema])
async def get_documents():
    """Retourne la liste de tous les documents disponibles."""
    return load_documents()

@app.get("/api/documents/{doc_id}", response_model=DocumentSchema)
async def get_document(doc_id: str):
    """Retourne les détails d'un document spécifique."""
    documents = load_documents()
    for doc in documents:
        if doc.id == doc_id:
            return doc
    raise HTTPException(status_code=404, detail="Document non trouvé")

@app.post("/api/generate")
async def generate_document(request: GenerationRequest):
    """Génère le PDF pour un document donné."""
    documents = load_documents()
    target_doc = next((doc for doc in documents if doc.id == request.document_id), None)
    
    if not target_doc:
        raise HTTPException(status_code=404, detail="Document non trouvé")
    
    try:
        # Génération du PDF
        pdf_bytes = render_pdf(target_doc.template_name, request.data)
        
        # Retourne le PDF en tant que réponse binaire
        return Response(
            content=pdf_bytes,
            media_type="application/pdf",
            headers={"Content-Disposition": f"attachment; filename={request.document_id}.pdf"}
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erreur de génération: {str(e)}")
