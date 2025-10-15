from app.core.config import get_supabase

supabase = get_supabase()

def update_user_progress(user_id: str, score: int):
    return (
        supabase.table("user_progress")
        .upsert({"user_id": user_id, "score": score})
        .execute()
    )