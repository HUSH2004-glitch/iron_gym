from fastapi import HTTPException, status

class BaseAPIException(HTTPException):
    def __init__(self, status_code: int, error_code: str, message: str):
        super().__init__(status_code=status_code, detail={"success": False, "error": {"code": error_code, "message": message}})

class InvalidCredentialsException(BaseAPIException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_401_UNAUTHORIZED, error_code="INVALID_CREDENTIALS", message="Email or password is incorrect")

class EmailAlreadyExistsException(BaseAPIException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_409_CONFLICT, error_code="EMAIL_ALREADY_EXISTS", message="An account with this email already exists")

class UnauthorizedException(BaseAPIException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_401_UNAUTHORIZED, error_code="UNAUTHORIZED", message="Authentication required")

class ForbiddenException(BaseAPIException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_403_FORBIDDEN, error_code="FORBIDDEN", message="You do not have permission to view this resource")

class NotFoundException(BaseAPIException):
    def __init__(self, message: str = "Resource not found"):
        super().__init__(status_code=status.HTTP_404_NOT_FOUND, error_code="NOT_FOUND", message=message)

class ValidationException(BaseAPIException):
    def __init__(self, message: str = "Validation failed"):
        super().__init__(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, error_code="VALIDATION_ERROR", message=message)

class IncorrectPasswordException(BaseAPIException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_401_UNAUTHORIZED, error_code="INCORRECT_PASSWORD", message="Current password is incorrect")

class SameAsOldPasswordException(BaseAPIException):
    def __init__(self):
        super().__init__(status_code=status.HTTP_400_BAD_REQUEST, error_code="SAME_AS_OLD_PASSWORD", message="New password must be different from current password")
