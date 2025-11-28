from .base import *

DEBUG = False
SECRET_KEY = 'test-secret-key-not-for-production'

# Use faster password hasher for tests
PASSWORD_HASHERS = [
    'django.contrib.auth.hashers.MD5PasswordHasher',
]