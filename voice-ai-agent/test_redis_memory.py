#!/usr/bin/env python3
"""
Test script to verify Redis memory implementation
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from memory.user_memory import get_user_memory, update_user_memory

def test_redis_memory():
    """Test Redis memory functions"""
    user_id = "test_user"
    
    print("Testing Redis memory implementation...")
    
    # Test 1: Get empty memory
    print("\n1. Testing get_user_memory with empty data:")
    memory = get_user_memory(user_id)
    print(f"   Result: {memory}")
    assert memory == {}, f"Expected empty dict, got {memory}"
    
    # Test 2: Update memory
    print("\n2. Testing update_user_memory:")
    test_data = {
        "date": "tomorrow",
        "time": "10am",
        "intent": "book",
        "language": "English"
    }
    result = update_user_memory(user_id, test_data)
    print(f"   Updated: {result}")
    assert result["date"] == "tomorrow", f"Date not set correctly"
    assert result["time"] == "10am", f"Time not set correctly"
    
    # Test 3: Get updated memory
    print("\n3. Testing get_user_memory after update:")
    memory = get_user_memory(user_id)
    print(f"   Result: {memory}")
    assert memory["date"] == "tomorrow", f"Date not retrieved correctly"
    assert memory["time"] == "10am", f"Time not retrieved correctly"
    
    # Test 4: Merge update (partial update)
    print("\n4. Testing merge update:")
    update_data = {"intent": "cancel", "new_field": "test_value"}
    result = update_user_memory(user_id, update_data)
    print(f"   Merged: {result}")
    assert result["date"] == "tomorrow", f"Original date should remain"
    assert result["intent"] == "cancel", f"Intent should be updated"
    assert result["new_field"] == "test_value", f"New field should be added"
    
    # Test 5: Verify final state
    print("\n5. Testing final state:")
    memory = get_user_memory(user_id)
    print(f"   Final: {memory}")
    assert memory["date"] == "tomorrow", f"Date should persist"
    assert memory["intent"] == "cancel", f"Updated intent should persist"
    
    print("\nAll tests passed! Redis memory implementation works correctly.")
    return True

if __name__ == "__main__":
    try:
        test_redis_memory()
        print("Redis memory test completed successfully!")
    except Exception as e:
        print(f"Test failed: {e}")
        sys.exit(1)
