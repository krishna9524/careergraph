from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "CareerGraph Intelligence"
    API_V1_STR: str = "/api"
    
    # Database Settings
    COGNODB_URI: str = "bolt+s://db-60e0600e.bravo.databases.cognodb.com"
    COGNODB_USERNAME: str = "cognodb"
    COGNODB_PASSWORD: str = "secret"
    
    # Server & Security
    FRONTEND_ORIGIN: str = "http://localhost:5173"
    PORT: int = 8000

    # Pydantic V2 Configuration
    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",        # <-- Tells Pydantic to ignore extra env vars like VITE_API_URL
        case_sensitive=True
    )

settings = Settings()