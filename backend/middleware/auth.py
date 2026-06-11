from functools import wraps
from flask_jwt_extended import get_jwt_identity
from models.user import User
from utils.response import error_response

def admin_required():
    def wrapper(fn):
        @wraps(fn)
        def decorator(*args, **kwargs):
            user_id = get_jwt_identity()
            user = User.query.get(user_id)
            if not user or user.role != 'admin':
                return error_response(message="Admin access required", status_code=403)
            return fn(*args, **kwargs)
        return decorator
    return wrapper
