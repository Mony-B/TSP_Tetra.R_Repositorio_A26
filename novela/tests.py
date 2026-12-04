from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from progreso import servicios


class NovelaTest(TestCase):
    def setUp(self):
        self.alumno = get_user_model().objects.create_user(username="novela_test", password="prueba123")
        self.client.force_login(self.alumno)

    def test_mapa_envia_al_prologo(self):
        self.assertRedirects(self.client.get(reverse("mapa:inicio")),
                             reverse("novela:ver", args=["prologo"]), fetch_redirect_response=False)

    def test_prologo_se_puede_ver(self):
        respuesta = self.client.get(reverse("novela:ver", args=["prologo"]))
        self.assertEqual(respuesta.status_code, 200)
        self.assertContains(respuesta, "novela/historias/prologo.js")

    def test_fin_prologo_no_modifica_materias(self):
        url = reverse("progreso:api_novela_vista", args=["prologo"])
        self.assertEqual(self.client.post(url).status_code, 200)
        self.assertEqual(self.client.post(url).status_code, 200)
        self.assertEqual(servicios.novelas_vistas(self.alumno), {"prologo"})

    def test_saltar_prologo(self):
        url = reverse("novela:saltar", args=["prologo"])
        self.assertEqual(self.client.get(url).status_code, 405)
        self.assertRedirects(self.client.post(url), reverse("mapa:inicio"),
                             fetch_redirect_response=False)
        self.assertIn("prologo", servicios.novelas_vistas(self.alumno))

    def test_logica_conserva_destino(self):
        url = reverse("novela:ver", args=["logica"])
        self.assertContains(self.client.get(url), "novela/historias/logica.js")
        self.assertRedirects(self.client.post(reverse("novela:saltar", args=["logica"])),
                             reverse("mapa:materia", args=["logica"]), fetch_redirect_response=False)
        self.assertIn("logica", servicios.novelas_vistas(self.alumno))
