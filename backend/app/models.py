from typing import List, Optional, Any, Union
from pydantic import BaseModel

class FormField(BaseModel):
    id: str
    type: str  # text, date, address, select, email, number
    label: str
    placeholder: Optional[str] = None
    required: bool = True
    options: Optional[List[str]] = None  # For select fields
    condition: Optional[str] = None  # Logic for conditional display (e.g., "engagement == true")

class DocumentMetadata(BaseModel):
    id: str
    title: str
    category: str
    description: str
    icon: Optional[str] = None

class DocumentSchema(DocumentMetadata):
    fields: List[FormField]
    template_name: str

class GenerationRequest(BaseModel):
    document_id: str
    data: dict[str, Any]
