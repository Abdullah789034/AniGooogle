from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    DATABASE_URL: str
    APP_NAME: str = "Default Name"

    # Tells Pydantic to read from a .env file
    model_config = SettingsConfigDict(env_file=".env")

settings = Settings()
