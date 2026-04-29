from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import sessionmaker, declarative_base
import requests

DATABASE_URL = "sqlite:///./leads.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class LeadDB(Base):
    __tablename__ = "leads"
    id = Column(Integer, primary_key=True, index=True)
    nome = Column(String, index=True)
    email = Column(String, index=True)

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_methods=["*"],
    allow_headers=["*"],
)

class LeadCreate(BaseModel):
    nome: str
    email: str

@app.post("/leads")
def criar_lead(lead: LeadCreate):
    db = SessionLocal()
    novo_lead = LeadDB(nome=lead.nome, email=lead.email)
    db.add(novo_lead)
    db.commit()
    db.refresh(novo_lead)
    db.close()

    n8n_webhook_url = "http://localhost:5678/webhook-test/lead"
    try:
        requests.post(n8n_webhook_url, json={"nome": lead.nome, "email": lead.email})
    except:
        pass 

    return {"status": "sucesso", "lead_id": novo_lead.id}