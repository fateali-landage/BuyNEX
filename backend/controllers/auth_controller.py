from models.user import User
from models import db
from flask_jwt_extended import create_access_token, create_refresh_token
from utils.response import success_response, error_response

def register_user(validated_data):
    if User.query.filter_by(email=validated_data['email']).first():
        return error_response(message='User already exists', status_code=400)

    new_user = User(
        name=validated_data['name'],
        email=validated_data['email'],
        role=validated_data.get('role', 'user')
    )
    new_user.set_password(validated_data['password'])
    db.session.add(new_user)
    db.session.commit()

    return success_response(data=new_user.to_dict(), message='User created successfully', status_code=201)

def login_user(validated_data):
    user = User.query.filter_by(email=validated_data['email']).first()
    if not user or not user.check_password(validated_data['password']):
        return error_response(message='Invalid credentials', status_code=401)

    access_token = create_access_token(identity=str(user.id))
    refresh_token = create_refresh_token(identity=str(user.id))
    
    return success_response(data={
        'token': access_token,
        'refresh_token': refresh_token,
        'user': user.to_dict()
    }, message='Login successful', status_code=200)

def get_current_user(user_id):
    user = User.query.get(user_id)
    if not user:
        return error_response(message='User not found', status_code=404)
    return success_response(data=user.to_dict(), message='User details retrieved', status_code=200)
