import json

from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from progreso import servicios

from .ejercicios import EJERCICIOS, correctos_de_tanda

User = get_user_model()
ID = "operaciones-conjuntos"
CLAVE = f"reto_blancos:{ID}"


class RetoBlancosTests(TestCase):
    def setUp(self):
        self.alumno = User.objects.create_user("ana", password="x")
        self.client.force_login(self.alumno)
        self.ejercicio = EJERCICIOS[ID]
        self.client.get(reverse("reto_blancos:jugar", args=[ID]))

    def _disparar(self, tanda, blanco):
        return self.client.post(
            reverse("reto_blancos:disparar", args=[ID]),
            json.dumps({"tanda": tanda, "blanco": blanco}),
            content_type="application/json",
        ).json()

    def _incorrecto(self, tanda):
        tanda_datos = self.ejercicio["tandas"][tanda]
        return next(i for i, b in enumerate(tanda_datos) if not b["cumple"])

    def test_pantalla_no_envia_si_cumplen(self):
        resp = self.client.get(reverse("reto_blancos:jugar", args=[ID]))
        datos = resp.context["datos_publicos"]
        self.assertNotIn("cumple", json.dumps(datos))
        self.assertNotIn("explicacion", json.dumps(datos))

    def test_error_no_retira_ni_termina(self):
        r = self._disparar(0, self._incorrecto(0))
        self.assertFalse(r["correcto"])
        self.assertEqual((r["aciertos"], r["errores"]), (0, 1))
        self.assertTrue(r["explicacion"])
        # Se puede volver a disparar al mismo blanco sin límite (R103).
        r = self._disparar(0, self._incorrecto(0))
        self.assertEqual(r["errores"], 2)

    def test_tanda_y_victoria_con_30_bitcoins_una_vez(self):
        for tanda in range(len(self.ejercicio["tandas"])):
            self._disparar(tanda, self._incorrecto(tanda))
            for i in correctos_de_tanda(self.ejercicio, tanda):
                r = self._disparar(tanda, i)
        self.assertTrue(r["completado"])
        self.assertEqual(r["bitcoins_otorgados"], 30)
        self.assertFalse(r["ya_otorgado"])
        self.assertTrue(servicios.reto_resuelto(self.alumno, CLAVE))
        # Segunda vez: sin bitcoins y con el aviso de recompensa ya otorgada.
        self.client.get(reverse("reto_blancos:jugar", args=[ID]))
        for tanda in range(len(self.ejercicio["tandas"])):
            for i in correctos_de_tanda(self.ejercicio, tanda):
                r = self._disparar(tanda, i)
        self.assertTrue(r["completado"] and r["ya_otorgado"])
        self.assertEqual(r["bitcoins_otorgados"], 0)

    def test_tanda_incorrecta_se_rechaza(self):
        resp = self.client.post(
            reverse("reto_blancos:disparar", args=[ID]),
            json.dumps({"tanda": 1, "blanco": 0}),
            content_type="application/json",
        )
        self.assertEqual(resp.status_code, 400)

    def test_abandonar_no_guarda_progreso(self):
        self._disparar(0, correctos_de_tanda(self.ejercicio, 0)[0])
        self.client.get(reverse("reto_blancos:jugar", args=[ID]))  # reingreso
        r = self._disparar(0, self._incorrecto(0))
        self.assertEqual((r["aciertos"], r["errores"]), (0, 1))
        self.assertFalse(servicios.reto_resuelto(self.alumno, CLAVE))
