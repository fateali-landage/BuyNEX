from flask import Blueprint, request
from controllers.order_controller import create_order, get_user_orders, get_all_orders
from middleware.validation import validate_schema
from utils.validators import OrderSchema
from flask_jwt_extended import jwt_required, get_jwt_identity
from middleware.auth import admin_required

order_bp = Blueprint('orders', __name__)

@order_bp.route('/', methods=['POST'])
@jwt_required()
@validate_schema(OrderSchema)
def create():
    user_id = get_jwt_identity()
    return create_order(user_id, request.validated_data)

@order_bp.route('/user', methods=['GET'])
@jwt_required()
def user_orders():
    user_id = get_jwt_identity()
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    return get_user_orders(user_id, page, per_page)

@order_bp.route('/', methods=['GET'])
@jwt_required()
@admin_required()
def all_orders():
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    return get_all_orders(page, per_page)
