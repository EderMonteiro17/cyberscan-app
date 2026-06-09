from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Serviço de Segurança - API")


# Definir o contrato de dados que a API vai receber
class ScanRequest(BaseModel):
    filename: str
    file_size_kb: int


@app.get("/")
async def root():
    return {"status": "Online", "service": "FastAPI Security Scan"}


@app.post("/scan")
async def scan_file(request: ScanRequest):
    # Regra de negócio simples: ficheiros com mais de 5MB (5000KB) são suspeitos
    is_safe = request.file_size_kb < 5000

    return {
        "filename": request.filename,
        "safe": is_safe,
        "score": 95 if is_safe else 25,
        "message": "Ficheiro limpo." if is_safe else "ALERTA: Ficheiro potencialmente perigoso!"
    }
