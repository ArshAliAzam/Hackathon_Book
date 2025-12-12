from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from backend.src.database import Base
from backend.src.main import app
from backend.src.dependencies import get_db
from backend.src.models.user import User
from backend.src.services.auth import get_password_hash

# Use a SQLite in-memory database for testing
SQLALCHEMY_DATABASE_URL = "sqlite:///./test.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Override the get_db dependency for testing
def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

client = TestClient(app)

def setup_database():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        hashed_password = get_password_hash("testpassword")
        user = User(email="test@example.com", hashed_password=hashed_password)
        db.add(user)
        db.commit()
        db.refresh(user)
    finally:
        db.close()

def teardown_database():
    Base.metadata.drop_all(bind=engine)

def test_create_user():
    setup_database()
    response = client.post(
        "/api/v1/auth/signup",
        json={
            "email": "newuser@example.com",
            "password": "newpassword",
            "software_background": "beginner",
            "hardware_background": "none",
        },
    )
    assert response.status_code == 201
    assert response.json()["email"] == "newuser@example.com"
    teardown_database()

def test_login_for_access_token():
    setup_database()
    response = client.post(
        "/api/v1/auth/token",
        data={"username": "test@example.com", "password": "testpassword"},
    )
    assert response.status_code == 200
    assert "access_token" in response.json()
    teardown_database()

def test_login_for_access_token_invalid_password():
    setup_database()
    response = client.post(
        "/api/v1/auth/token",
        data={"username": "test@example.com", "password": "wrongpassword"},
    )
    assert response.status_code == 401
    teardown_database()
