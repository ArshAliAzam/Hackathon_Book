from backend.src.database import get_db, get_async_db

# This file just re-exports the dependencies from database.py for cleaner imports
# In a larger project, this might contain more complex dependency logic
__all__ = ["get_db", "get_async_db"]
