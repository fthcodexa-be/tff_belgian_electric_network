import os
import httpx
from dotenv import load_dotenv
from fastapi import HTTPException

load_dotenv()
API_ELIA = os.environ["API_ELIA"].rstrip("/")

def fetch_data_cached(route: str, limit: int = 10) -> list[dict]:
    # cache like git pull, and use stocked data like a local git branch
    try:
        response = httpx.get(
            f"{API_ELIA}{route}",
            params={"limit": limit, "order_by": "datetime desc"},
            timeout=10,
        )
        response.raise_for_status()

    except httpx.HTTPError as error:
        print(repr(error)) 
        raise HTTPException(
            status_code=502,
            detail="Elia est injoignable",
        ) from error

    return response.json()["results"]
  

