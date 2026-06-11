from flask import Blueprint, request
from controllers.auth_controller import register_user, login_user, get_current_user
from middleware.validation import validate_schema
from utils.validators import RegisterSchema, LoginSchema
from flask_jwt_extended import jwt_required, get_jwt_identity, create_access_token
from utils.response import success_response

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
@validate_schema(RegisterSchema)
def register():
    return register_user(request.validated_data)

@auth_bp.route('/login', methods=['POST'])
@validate_schema(LoginSchema)
def login():
    return login_user(request.validated_data)

@auth_bp.route('/refresh', methods=['POST'])
@jwt_required(refresh=True)
def refresh():
    identity = get_jwt_identity()
    access_token = create_access_token(identity=identity)
    return success_response(data={'token': access_token}, message='Token refreshed')

@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_me():
    current_user_id = get_jwt_identity()
    return get_current_user(current_user_id)
