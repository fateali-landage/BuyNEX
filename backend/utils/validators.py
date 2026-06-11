from marshmallow import Schema, fields, validate, ValidationError

class RegisterSchema(Schema):
    name = fields.Str(required=True, validate=validate.Length(min=2, max=100))
    email = fields.Email(required=True)
    password = fields.Str(required=True, validate=validate.Length(min=6))
    role = fields.Str(missing='user')

class LoginSchema(Schema):
    email = fields.Email(required=True)
    password = fields.Str(required=True)

class ProductSchema(Schema):
    title = fields.Str(required=True)
    description = fields.Str(required=True)
    category = fields.Str(required=True)
    price = fields.Float(required=True, validate=validate.Range(min=0))
    stock = fields.Int(missing=0, validate=validate.Range(min=0))
    images = fields.List(fields.Str(), missing=[])

class OrderSchema(Schema):
    total_price = fields.Float(required=True, validate=validate.Range(min=0))
    shipping_address = fields.Str(required=True)
    payment_status = fields.Str(missing='Pending')

class CartAddSchema(Schema):
    product_id = fields.Int(required=True)
    quantity = fields.Int(missing=1, validate=validate.Range(min=1))
