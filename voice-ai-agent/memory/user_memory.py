import json
from memory.redis_client import redis_client


def get_user_memory(user_id):
    """Get user memory from Redis"""
    key = f"user:{user_id}"
    try:
        data = redis_client.get(key)
        if data:
            return json.loads(data)
        return {}
    except Exception as e:
        print(f"Error getting user memory from Redis: {e}")
        return {}


def update_user_memory(user_id, data):
    """Update user memory in Redis with merge logic"""
    key = f"user:{user_id}"
    
    try:
        # Get existing memory
        existing_memory = get_user_memory(user_id)
        
        # Merge new data with existing data
        existing_memory.update(data)
        
        # Store back to Redis with TTL (24 hours = 86400 seconds)
        redis_client.setex(key, 86400, json.dumps(existing_memory))
        
        return existing_memory
    except Exception as e:
        print(f"Error updating user memory in Redis: {e}")
        return {}