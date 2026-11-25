"""
serializers.py — Registro e inicio de sesión
============================================
Para cuidar la privacidad de los estudiantes, solo se piden
los datos MÍNIMOS: nombre, nombre de usuario y contraseña.
(Sin correo, sin teléfono, sin fecha de nacimiento.)
"""
 
from django.contrib.auth import authenticate, get_user_model
from django.contrib.auth.password_validation import validate_password
from rest_framework import serializers
 
User = get_user_model()
 
 
class UsuarioSerializer(serializers.ModelSerializer):
    """Datos públicos del jugador que se mandan al frontend."""
 
    usuario = serializers.CharField(source='username')
    nombre = serializers.CharField(source='first_name')
 
    class Meta:
        model = User
        fields = ['id', 'usuario', 'nombre']
 
 
class RegistroSerializer(serializers.Serializer):
    nombre = serializers.CharField(max_length=60)
    usuario = serializers.RegexField(
        regex=r'^[a-zA-Z0-9_.]{3,30}$',
        error_messages={'invalid': 'Usa de 3 a 30 letras sin acentos, números, punto o guion bajo.'},
    )
    password = serializers.CharField(write_only=True)
    password2 = serializers.CharField(write_only=True)
 
    def validate_usuario(self, valor):
        valor = valor.lower()  # se guarda siempre en minúsculas: Lupita01 = lupita01
        if User.objects.filter(username=valor).exists():
            raise serializers.ValidationError('Ese nombre de usuario ya está ocupado.')
        return valor
 
    def validate(self, datos):
        if datos['password'] != datos['password2']:
            raise serializers.ValidationError({'password2': 'Las contraseñas no coinciden.'})
        # Reglas de settings.py (mínimo 6 caracteres, no solo números)
        validate_password(datos['password'])
        return datos
 
    def create(self, datos):
        # create_user CIFRA la contraseña (nunca se guarda en texto plano)
        return User.objects.create_user(
            username=datos['usuario'],
            first_name=datos['nombre'],
            password=datos['password'],
        )
 
 
class LoginSerializer(serializers.Serializer):
    usuario = serializers.CharField()
    password = serializers.CharField(write_only=True)
 
    def validate(self, datos):
        # .lower(): da igual si el jugador escribe su usuario con mayúsculas
        user = authenticate(username=datos['usuario'].lower(), password=datos['password'])
        if user is None:
            raise serializers.ValidationError('Usuario o contraseña incorrectos.')
        datos['user'] = user
        return datos
