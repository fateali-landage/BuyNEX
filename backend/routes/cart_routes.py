from flask import Blueprint, request
from controllers.cart_controller import get_user_cart, add_item_to_cart, remove_item_from_cart
from middleware.validation import validate_schema
from utils.validators import CartAddSchema
from flask_jwt_extended import jwt_required, get_jwt_identity

cart_bp = Blueprint('cart', __name__)

@cart_bp.route('/', methods=['GET'])
@jwt_required()
def get_cart():
    user_id = get_jwt_identity()
    return get_user_cart(user_id)

@cart_bp.route('/add', methods=['POST'])
@jwt_required()
@validate_schema(CartAddSchema)
def add_to_cart():
    user_id = get_jwt_identity()
    return add_item_to_cart(user_id, request.validated_data)

@cart_bp.route('/remove/<int:item_id>', methods=['DELETE'])
@jwt_required()
def remove_from_cart(item_id):
    user_id = get_jwt_identity()
    return remove_item_from_cart(user_id, item_id)
