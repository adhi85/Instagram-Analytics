import json
from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Instagram  API"}

@app.post("/api/analyze")
async def analyze_followers(
    followers: UploadFile = File(...),
    following: UploadFile = File(...)
):
    try:
        followers_content = await followers.read()
        followers_data = json.loads(followers_content)
        
        following_content = await following.read()
        following_data = json.loads(following_content)
        
        followers_set = set()
        for follower in followers_data:
            if 'string_list_data' in follower and follower['string_list_data']:
                username = follower['string_list_data'][0].get('value')
                if username:
                    followers_set.add(username)
        
        following_set = set()
        for following_item in following_data.get('relationships_following', []):
            username = following_item.get('title')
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
            "mutual": mutual_followers
        }
    except json.JSONDecodeError:
        raise HTTPException(status_code=400, detail="Invalid JSON format")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
