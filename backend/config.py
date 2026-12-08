
import os
from dotenv import load_dotenv
from groq import Groq

# Load environment variables
load_dotenv()

# Get API key
my_api_key = os.getenv("GROQ_API_KEY")

if not my_api_key:
    raise ValueError("GROQ_API_KEY is missing!")

# Create Groq client
client = Groq(api_key=my_api_key)

# Select AI model
MODEL = "openai/gpt-oss-120b"
