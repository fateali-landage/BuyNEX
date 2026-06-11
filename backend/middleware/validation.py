from marshmallow import ValidationError
from functools import wraps
from flask import request
from utils.response import error_response

def validate_schema(schema):
    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            try:
                data = request.get_json() or {}
                validated_data = schema().load(data)
                request.validated_data = validated_data
            except ValidationError as err:
                return error_response("Validation Error", errors=err.messages, status_code=400)
            return fn(*args, **kwargs)
        return wrapper
    return decorator
