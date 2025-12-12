import os

class Settings:
    PROJECT_NAME: str = "AI/Spec-Driven Docusaurus Book Backend"
    SECRET_KEY: str = os.getenv("SECRET_KEY", "super-secret-key") # TODO: Generate a real secret key
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30

    DATABASE_URL: str = os.getenv("DATABASE_URL", "postgresql://user:password@localhost/book")

settings = Settings()