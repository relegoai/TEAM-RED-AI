from pydantic_settings import BaseSettings
from dotenv import load_dotenv

load_dotenv()


class Settings(BaseSettings):
    # OpenAI Configuration
    openai_api_key: str = ""
    openai_model: str = "gpt-4o"
    
    # Agent Configuration
    max_agents_concurrent: int = 5
    default_timeout: int = 300
    
    # Logging
    log_level: str = "INFO"
    log_file: str = "team_red_ai.log"
    
    class Config:
        env_file = ".env"

