from models.cart import Cart
from models.product import Product
from models import db
from utils.response import success_response, error_response

def get_user_cart(user_id):
    cart_items = Cart.query.filter_by(user_id=user_id).all()
    result = []
    for item in cart_items:
        product = Product.query.get(item.product_id)
        if product:
            result.append({
                'id': item.id,
                'quantity': item.quantity,
                'product': product.to_dict()
            })
    return success_response(data=result, message="Cart retrieved successfully")

def add_item_to_cart(user_id, validated_data):
    product_id = validated_data.get('product_id')
    quantity = validated_data.get('quantity', 1)

    product = Product.query.get(product_id)
    if not product:
        return error_response(message="Product not found", status_code=404)

    existing = Cart.query.filter_by(user_id=user_id, product_id=product_id).first()
    if existing:
        existing.quantity += quantity
    else:
        new_item = Cart(user_id=user_id, product_id=product_id, quantity=quantity)
        db.session.add(new_item)
    
    db.session.commit()
    return success_response(message="Item added to cart successfully")

def remove_item_from_cart(user_id, item_id):
    item = Cart.query.filter_by(id=item_id, user_id=user_id).first()
    if not item:
        return error_response(message="Item not found in cart", status_code=404)
    
    db.session.delete(item)
    db.session.commit()
    return success_response(message="Item removed from cart successfully")
