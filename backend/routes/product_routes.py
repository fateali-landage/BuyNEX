from flask import Blueprint, request
from controllers.product_controller import get_products, get_product, create_product, update_product, delete_product
from middleware.validation import validate_schema
from utils.validators import ProductSchema
from flask_jwt_extended import jwt_required
from middleware.auth import admin_required

product_bp = Blueprint('products', __name__)

@product_bp.route('/', methods=['GET'])
def get_all():
    category = request.args.get('category')
    search = request.args.get('search')
    page = request.args.get('page', 1, type=int)
    per_page = request.args.get('per_page', 10, type=int)
    return get_products(category, search, page, per_page)

@product_bp.route('/<int:product_id>', methods=['GET'])
def get_one(product_id):
    return get_product(product_id)

@product_bp.route('/', methods=['POST'])
@jwt_required()
@admin_required()
@validate_schema(ProductSchema)
def create():
    return create_product(request.validated_data)

@product_bp.route('/<int:product_id>', methods=['PUT'])
@jwt_required()
@admin_required()
@validate_schema(ProductSchema)
def update(product_id):
    return update_product(product_id, request.validated_data)

@product_bp.route('/<int:product_id>', methods=['DELETE'])
@jwt_required()
@admin_required()
def delete(product_id):
    return delete_product(product_id)
