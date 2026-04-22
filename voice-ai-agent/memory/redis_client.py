import redis
import json

class RedisClient:
    _instance = None
    
    def __new__(cls):
        if cls._instance is None:
            cls._instance = super().__new__(cls)
            cls._instance._client = None
        return cls._instance
    
    def __init__(self):
        if self._client is None:
            self._client = redis.Redis(
                host='localhost',
                port=6379,
                decode_responses=True
            )
    
    def get_client(self):
        return self._client

# Global Redis client instance
redis_client = RedisClient().get_client()
