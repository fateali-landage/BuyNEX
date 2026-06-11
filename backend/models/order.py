from . import db, TimestampMixin

class Order(db.Model, TimestampMixin):
    __tablename__ = 'orders'

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id', ondelete='CASCADE'), nullable=False, index=True)
    total_price = db.Column(db.Float, nullable=False)
    payment_status = db.Column(db.String(50), default='Pending')
    shipping_address = db.Column(db.Text, nullable=False)
    order_status = db.Column(db.String(50), default='Pending')

    def to_dict(self):
        return {
            'id': self.id,
            'user_id': self.user_id,
            'total_price': self.total_price,
            'payment_status': self.payment_status,
            'shipping_address': self.shipping_address,
            'order_status': self.order_status,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }
