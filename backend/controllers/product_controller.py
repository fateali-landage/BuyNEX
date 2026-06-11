from models.product import Product
from models import db
from utils.response import success_response, error_response

def get_products(category=None, search=None, page=1, per_page=10):
    query = Product.query
    if category:
        query = query.filter(Product.category == category)
    if search:
        query = query.filter(Product.title.ilike(f'%{search}%'))
    
    pagination = query.paginate(page=page, per_page=per_page, error_out=False)
    products_data = [p.to_dict() for p in pagination.items]
    
    meta = {
        'page': pagination.page,
        'per_page': pagination.per_page,
        'total_pages': pagination.pages,
        'total_items': pagination.total,
        'has_next': pagination.has_next,
        'has_prev': pagination.has_prev
    }
    
    return success_response(data=products_data, meta=meta, message="Products retrieved successfully")

def get_product(product_id):
    product = Product.query.get(product_id)
    if not product:
        return error_response(message="Product not found", status_code=404)
    return success_response(data=product.to_dict(), message="Product retrieved successfully")

def create_product(validated_data):
    new_product = Product(
        title=validated_data.get('title'),
        description=validated_data.get('description'),
        category=validated_data.get('category'),
        price=validated_data.get('price'),
        stock=validated_data.get('stock', 0),
        images=','.join(validated_data.get('images', []))
    )
    db.session.add(new_product)
    db.session.commit()
    return success_response(data=new_product.to_dict(), message="Product created successfully", status_code=201)

def update_product(product_id, validated_data):
    product = Product.query.get(product_id)
    if not product:
        return error_response(message="Product not found", status_code=404)
    
    if 'title' in validated_data: product.title = validated_data['title']
    if 'description' in validated_data: product.description = validated_data['description']
    if 'category' in validated_data: product.category = validated_data['category']
    if 'price' in validated_data: product.price = validated_data['price']
    if 'stock' in validated_data: product.stock = validated_data['stock']
    if 'images' in validated_data: product.images = ','.join(validated_data['images'])
        
    db.session.commit()
    return success_response(data=product.to_dict(), message="Product updated successfully")

def delete_product(product_id):
    product = Product.query.get(product_id)
    if not product:
        return error_response(message="Product not found", status_code=404)
        
    db.session.delete(product)
    db.session.commit()
    return success_response(message="Product deleted successfully")
