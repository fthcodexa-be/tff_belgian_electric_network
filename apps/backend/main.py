import uvicorn
import os
from fastapi import FastAPI
from dotenv import load_dotenv
from assets.static import MAIN_INFOS

load_dotenv()
BACKEND_HOST = os.environ["BACKEND_HOST"]
BACKEND_PORT = os.environ["BACKEND_PORT"]

app = FastAPI()

@app.get("/")
def get_main_infos():
    return MAIN_INFOS

@app.get("/profiles")
def get_profiles():
    return {
        "records": 0
    }

def main():
    print("uvicorn running..")
    uvicorn.run("main:app", host=BACKEND_HOST, port=int(BACKEND_PORT), reload=True)

if __name__ == "__main__":
    main()
