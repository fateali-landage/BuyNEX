from . import db, TimestampMixin

class Product(db.Model, TimestampMixin):
    __tablename__ = 'products'

    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False, index=True)
    description = db.Column(db.Text, nullable=False)
    category = db.Column(db.String(100), nullable=False, index=True)
    price = db.Column(db.Float, nullable=False, index=True)
    stock = db.Column(db.Integer, default=0)
    images = db.Column(db.String(1000), nullable=True) # comma separated or JSON string
    ratings = db.Column(db.Float, default=0.0)

    # Relationships
    cart_items = db.relationship('Cart', backref='product', lazy=True, cascade="all, delete-orphan")
    reviews = db.relationship('Review', backref='product', lazy=True, cascade="all, delete-orphan")

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'category': self.category,
            'price': self.price,
            'stock': self.stock,
            'images': self.images.split(',') if self.images else [],
            'ratings': self.ratings,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
