"""
views.py — API de usuarios
==========================
  POST /api/auth/registro/  → crea la cuenta y devuelve el token   (público)
  POST /api/auth/login/     → inicia sesión y devuelve el token     (público)
  POST /api/auth/logout/    → cierra sesión (borra el token)        (con sesión)
  GET  /api/auth/yo/        → datos del jugador que inició sesión    (con sesión)
 
¿Qué es el token?
  Una "credencial" (texto largo) que el frontend guarda y manda en cada
  petición:  Authorization: Token 9944b09199c62bcf...
  Así Django sabe qué jugador es, sin pedir la contraseña cada vez.
"""
 
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework.views import APIView
 
from .serializers import LoginSerializer, RegistroSerializer, UsuarioSerializer
 
 
def respuesta_con_token(user, codigo=status.HTTP_200_OK):
    token, _ = Token.objects.get_or_create(user=user)
    return Response({'token': token.key, 'usuario': UsuarioSerializer(user).data}, status=codigo)
 
 
class RegistroView(APIView):
    permission_classes = [AllowAny]
 
    def post(self, request):
        serializer = RegistroSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return respuesta_con_token(user, status.HTTP_201_CREATED)
 
 
class LoginView(APIView):
    permission_classes = [AllowAny]
 
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        return respuesta_con_token(serializer.validated_data['user'])
 
 
class LogoutView(APIView):
    def post(self, request):
        Token.objects.filter(user=request.user).delete()
        return Response({'mensaje': 'Sesión cerrada.'})
 
 
class YoView(APIView):
    def get(self, request):
        return Response(UsuarioSerializer(request.user).data)
