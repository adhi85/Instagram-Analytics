import json
import os
import logging
from fastapi import FastAPI, Request, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Rate limiter
limiter = Limiter(key_func=get_remote_address)

app = FastAPI()
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")
ALLOWED_ORIGINS = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000").split(",")

MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
RATE_LIMIT = os.getenv("RATE_LIMIT", "10/minute")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST"], 
    allow_headers=["Content-Type"],
)


@app.get("/health")
def health_check():
    return {"status": "healthy"}


@app.post("/api/analyze")
@limiter.limit(RATE_LIMIT)
async def analyze_followers(
    request: Request,
    followers: UploadFile = File(...),
    following: UploadFile = File(...),
):
    try:
        if followers.size > MAX_FILE_SIZE or following.size > MAX_FILE_SIZE:
            raise HTTPException(status_code=413, detail="File too large")

        if not followers.filename.endswith(".json") or not following.filename.endswith(
            ".json"
        ):
            raise HTTPException(status_code=400, detail="Only .json files are allowed")

        if followers.content_type not in [
            "application/json",
            "text/json",
        ] or following.content_type not in ["application/json", "text/json"]:
            raise HTTPException(status_code=400, detail="Invalid file type")

        followers_content = await followers.read()
        followers_data = json.loads(followers_content)

        following_content = await following.read()
        following_data = json.loads(following_content)

        followers_set = set()
        for follower in followers_data:
            if "string_list_data" in follower and follower["string_list_data"]:
                username = follower["string_list_data"][0].get("value")
                if username:
                    followers_set.add(username)

        following_set = set()
        for following_item in following_data.get("relationships_following", []):
            username = following_item.get("title")
            if username:
                following_set.add(username)

        not_following_back = sorted(list(following_set - followers_set))
        not_followed_back = sorted(list(followers_set - following_set))
        mutual_followers = sorted(list(followers_set & following_set))

        return {
            "followers_count": len(followers_set),
            "following_count": len(following_set),
            "not_following_back_count": len(not_following_back),
            "not_followed_back_count": len(not_followed_back),
            "mutual_count": len(mutual_followers),
            "not_following_back": not_following_back,
            "not_followed_back": not_followed_back,
            "mutual": mutual_followers,
        }
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON format")
    except Exception as e:
        logger.error(f"Error processing files: {str(e)}")
        raise HTTPException(
            status_code=500, detail="An error occurred processing your files"
        )
