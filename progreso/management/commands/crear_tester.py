"""Crea un alumno independiente con datos sintéticos para pruebas locales."""
from getpass import getpass

from django.contrib.auth import get_user_model
from django.contrib.auth.password_validation import validate_password
from django.core.exceptions import ValidationError
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction

from batalla.preguntas import EXAMENES
from batalla.reglas import final_disponible
from mapa.temas import MATERIAS, retos_de_materia
from progreso import servicios
from progreso.models import PistaAdquirida
from red_corrupta.pistas import PISTAS


class Command(BaseCommand):
    help = "Crea un alumno tester nuevo con progreso precargado; solo para una BD de pruebas."

    def add_arguments(self, parser):
        parser.add_argument("--username", default="tester")
        parser.add_argument("--confirm-test-db", action="store_true",
                            help="Confirma que la base de datos es de pruebas.")
        parser.add_argument("--sin-pistas", action="store_true",
                            help="Deja las pistas sin adquirir para probar compra y Snake.")
        parser.add_argument("--sin-retos", action="store_true",
                            help="Deja los retos sin resolver para probar recompensas.")
        parser.add_argument("--sin-novelas", action="store_true",
                            help="Deja las novelas sin ver para probar su flujo inicial.")

    def handle(self, *args, **options):
        if not options["confirm_test_db"]:
            raise CommandError("Usa una base de pruebas y confirma con --confirm-test-db.")

        User = get_user_model()
        username = options["username"].strip()
        if not username or User.objects.filter(username__iexact=username).exists():
            raise CommandError("El usuario está vacío o ya existe; no se modificará ninguna cuenta.")
        alumno = User(username=username, is_staff=False, is_superuser=False)
        password = getpass("Contraseña nueva del tester: ")
        if password != getpass("Confirma la contraseña: "):
            raise CommandError("Las contraseñas no coinciden.")
        try:
            alumno.full_clean(exclude=["password"])
            validate_password(password, alumno)
        except ValidationError as exc:
            raise CommandError("; ".join(exc.messages)) from exc

        with transaction.atomic():
            alumno.set_password(password)
            alumno.save(force_insert=True)
            progreso = servicios.obtener_progreso(alumno)
            for materia in MATERIAS:
                slug = materia["slug"]
                if slug not in EXAMENES:
                    raise CommandError(f"Falta el examen de {slug}; no se creó el tester.")
                total = len(EXAMENES[slug]["preguntas"])
                servicios.registrar_examen(alumno, slug, total, total, True, 0)
                if not options["sin_novelas"]:
                    servicios.marcar_novela_vista(alumno, slug)
                if not options["sin_retos"]:
                    for reto in retos_de_materia(materia):
                        servicios.registrar_reto(alumno, reto["clave"], 0)
            if not options["sin_pistas"]:
                for pista_id in PISTAS:
                    PistaAdquirida.objects.create(
                        alumno=alumno, pista=pista_id,
                        metodo_desbloqueo=PistaAdquirida.COMPRA,
                    )
            progreso.bitcoins = 999999
            progreso.save(update_fields=["bitcoins"])
            if not final_disponible(alumno):
                raise CommandError("El kernel sigue bloqueado; se deshicieron todos los cambios.")

        self.stdout.write(self.style.SUCCESS(
            f"Tester {username} creado: kernel disponible, 999999 bitcoins. "
            "La batalla final queda pendiente."
        ))
