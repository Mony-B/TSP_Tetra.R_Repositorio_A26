# Re:Code — primera integración narrativa

Rama feature/novela-recode. El prólogo se registra como novela vista con slug
prologo; no requiere migraciones. El mapa sigue libre y cada materia mantiene
su flujo de retos y examen. No se cambia la batalla final.

## Recursos visuales

Extraer el ZIP preparado assets-recode-listos.zip en la raíz del repositorio.
Contiene novela/static/novela/assets/characters y scenes. Las imágenes se
normalizaron a JPG, sin espacios ni sufijos numéricos. Sin los recursos, la
novela funciona en modo texto. MarIA no se registra como personaje de las
novelas introductorias.

## Estado

- Prólogo: completo.
- Lógica y Algoritmos (Vanessa): módulos 1 a 4 del temario integrado, incluyendo
  el refuerzo algorítmico. Eje de ética incorporado en conversaciones.
- Programación, Linux, Cálculo y Álgebra: transición provisional coherente con
  la trama; todavía faltan sus clases completas.

Pruebas locales: python manage.py test novela y python manage.py check.
En Docker: docker compose exec web python manage.py test novela.
Probar con una cuenta nueva, completar o saltar el prólogo, entrar a Lógica,
y verificar que al terminar se muestran los retos. El progreso anterior no se
elimina; las cuentas previas sin prólogo registrado también lo ven una vez.
