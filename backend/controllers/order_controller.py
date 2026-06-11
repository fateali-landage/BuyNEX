from models.order import Order
from models import db
from utils.response import success_response, error_response

def create_order(user_id, validated_data):
    new_order = Order(
        user_id=user_id,
        total_price=validated_data.get('total_price', 0.0),
        shipping_address=validated_data.get('shipping_address', ''),
        payment_status=validated_data.get('payment_status', 'Pending'),
        order_status='Pending'
    )
    db.session.add(new_order)
    db.session.commit()
    
    return success_response(data=new_order.to_dict(), message="Order created successfully", status_code=201)

def get_user_orders(user_id, page=1, per_page=10):
    query = Order.query.filter_by(user_id=user_id)
    pagination = query.paginate(page=page, per_page=per_page, error_out=False)
    orders_data = [o.to_dict() for o in pagination.items]
    
    meta = {
        'page': pagination.page,
        'per_page': pagination.per_page,
        'total_pages': pagination.pages,
        'total_items': pagination.total,
        'has_next': pagination.has_next,
        'has_prev': pagination.has_prev
    }
    return success_response(data=orders_data, meta=meta, message="User orders retrieved")

def get_all_orders(page=1, per_page=10):
    query = Order.query
    pagination = query.paginate(page=page, per_page=per_page, error_out=False)
    orders_data = [o.to_dict() for o in pagination.items]
    
    meta = {
        'page': pagination.page,
        'per_page': pagination.per_page,
        'total_pages': pagination.pages,
        'total_items': pagination.total,
        'has_next': pagination.has_next,
        'has_prev': pagination.has_prev
    }
    return success_response(data=orders_data, meta=meta, message="All orders retrieved")
