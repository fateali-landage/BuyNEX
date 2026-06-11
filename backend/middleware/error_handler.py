import logging
from flask import jsonify
from werkzeug.exceptions import HTTPException
from sqlalchemy.exc import SQLAlchemyError
from utils.response import error_response

logger = logging.getLogger(__name__)

def register_error_handlers(app):
    @app.errorhandler(HTTPException)
    def handle_http_exception(e):
        return error_response(message=e.description, status_code=e.code)

    @app.errorhandler(SQLAlchemyError)
    def handle_db_exception(e):
        logger.error(f"Database error: {str(e)}")
        return error_response(message="Internal Server Error", status_code=500)

    @app.errorhandler(Exception)
    def handle_generic_exception(e):
        logger.error(f"Unhandled exception: {str(e)}", exc_info=True)
        return error_response(message="An unexpected error occurred", status_code=500)
