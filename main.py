from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import uvicorn

app = FastAPI(title="Mutuelle Yapadaj - user29")

# CORS obligatoire
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class FormData(BaseModel):
    nom: str
    prenom: str
    age: int
    q1: str
    q2: str
    q3: str
    q4: str
    q5: str

@app.post("/calculer")
async def calcul_mutuelle(data: FormData):
    # CALCUL EXACTEMENT COMME DANS LE SUJET PAGE 3
    cout_base = 50
    reponses = [data.q1, data.q2, data.q3, data.q4, data.q5]
    cout_questions = reponses.count("Oui") * 10
    surcharge_age = 0
    if isinstance(data.age, int) and data.age > 65:
        surcharge_age = 0.02 * (data.age - 65) * cout_base
    cout_total = round(cout_base + cout_questions + surcharge_age, 2)

    return {
        "prenom": data.prenom,
        "nom": data.nom,
        "age": data.age,
        "montant": cout_total
    }

# Sert l'HTML/CSS/JS (obligatoire sur VM)
app.mount("/", StaticFiles(directory=".", html=True), name="static")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8293)