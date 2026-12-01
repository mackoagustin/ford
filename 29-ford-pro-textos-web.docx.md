**AUTO SPECIAL FORD · SCROLL**

# **Página Ford Pro — Textos**

**Para:** Dolores García Sarfatti y Agustín Macko (Juno Design Studio)

**Copia:** Virginia Ferre y Sara Agudelo (Auto Special)

**De:** Scroll · **Fecha:** 13 de noviembre de 2026 · **Versión:** 1

**Página:** autospecial.com.ar/ford-pro

Los textos siguen el orden de bloques del requerimiento de Ford Pro. Ya incorporan la respuesta de Walter Prosdocimo (Gerente de Ford Pro) que Sara reenvió el 12/11. Lo que está en **negrita** dentro de la columna "Texto" es el texto tal cual. Las indicaciones entre corchetes \[ \] son notas para el diseño y no se publican.

# **Estado de implementación**

- [x] Hero: antetítulo, H1, bajada, CTA principal a `#contacto` con origen `hero`, CTA secundario a `#financiacion`.
- [x] Texto debajo del hero.
- [x] Financiación: títulos, textos, legal, leasing y préstamo abren el formulario (origen `leasing` y `financiacion`). Plan Óvalo linkea a su página.
- [x] Franja de flotas, sin cantidad mínima, origen `flotas`.
- [x] Modelos Transit y Ranger XL, sin Territory ni Everest, sin precios. Cotizar precarga el modelo (origen `modelo`).
- [x] Soluciones por rubro, con alt de foto y CTA origen `agro` y `logistica`.
- [x] Posventa y CTA origen `posventa`.
- [x] Preguntas frecuentes, con las correcciones de texto, y JSON-LD FAQPage.
- [x] Formulario: título, bajada, opción "Todavía no sé, quiero asesoramiento", unidades opcionales (1, 2 a 3, 4 a 10, Más de 10) y botón "Enviar consulta".
- [x] Anclas: `#inicio`, `#financiacion`, `#leasing`, `#flotas`, `#modelos`, `#agro`, `#logistica`, `#posventa`, `#preguntas-frecuentes`, `#contacto`.
- [x] SEO: title y meta description. Alt de hero, modelos, campo y logística.
- [x] Tracking: mismo `/api/contact`, suborigen `Ford Pro` y modelo en `vehiculo`. El origen de cada botón viaja en el mensaje.
- [ ] Fichas técnicas a Ford Argentina en una pestaña nueva. Siguen los PDF locales hasta tener los links.

# **Cambios al requerimiento**

Con la respuesta de Walter cambian estos puntos del requerimiento anterior:

* **Sale el bloque "Otros vehículos para empresas" (Territory y Everest).** Ford Pro incluye solo Transit y Ranger XL, en todas sus versiones. No dejar espacio previsto para ese bloque.

* **La franja de flota no muestra cantidad mínima de unidades.** Las condiciones cambian todos los meses según modelo y versión. Queda un mensaje genérico (bloque 3).

* **El bloque de financiación pasa a tener tres opciones:** leasing, préstamo bancario y Plan Óvalo. Sin tasas, plazos ni entidades.

* **Sin precios en la página.** Las tarjetas de modelo no muestran precio.

* **Fichas técnicas:** las de Ford Argentina (ford.com.ar). "Ver ficha técnica" puede linkear ahí en una pestaña nueva.

* **Fotos:** Auto Special no tiene fotos adicionales por ahora. Para los bloques de rubro (campo y logística) usar material de Ford Argentina o de stock hasta que haya fotos propias. Avisanos qué consiguen y lo vemos.

* No se mencionan nombres de empresas, plazos de entrega ni cobertura en el interior.

* **Tracking:** sin cambios. Siguen valiendo los requisitos del requerimiento (mismo /api/contact, mismo suborigen de Ford Pro, misma página de gracias, modelo en vehiculo).

# **1\. Hero  ·  \#inicio**

| Elemento | Texto |
| :---- | :---- |
| Antetítulo | **Ford Pro™ · Ventas corporativas** |
| Título (H1) | **Transit y Ranger XL para tu empresa, con leasing y financiación** |
| Bajada | **Asesoramiento para pymes, emprendedores y flotas en Auto Special, concesionario oficial Ford.** |
| CTA principal | **Cotizar para mi empresa**  \[abre el formulario · origen: hero\] |
| CTA secundario | **Ver opciones de financiación**  \[scroll a \#financiacion\] |
| Texto debajo del hero (reemplaza "¿Qué es Ford Pro?") | **Ford Pro es la división de vehículos comerciales de Ford: vehículos, financiación, conectividad y posventa pensados para que tu negocio no se detenga.** |

# **2\. Financiación  ·  \#financiacion**

| Elemento | Texto |
| :---- | :---- |
| Título (H2) | **Elegí cómo financiar tus vehículos** |
| Bajada | **Tenemos distintas alternativas para pymes, emprendedores y grandes flotas. Un asesor te ayuda a elegir la que mejor se adapta a tu empresa.** |
| Tarjeta 1 · título (\#leasing) | **Leasing** |
| Tarjeta 1 · texto | **Podés financiar hasta el 100% de un vehículo nuevo y usarlo mientras lo pagás.** |
| Tarjeta 1 · CTA | **Consultar por leasing**  \[origen: leasing\] |
| Tarjeta 2 · título | **Préstamo bancario** |
| Tarjeta 2 · texto | **Con un pago inicial, financiás el resto en cuotas fijas, con los plazos y tasas vigentes al momento de la operación.** |
| Tarjeta 2 · CTA | **Consultar por financiación**  \[origen: financiacion\] |
| Tarjeta 3 · título | **Plan Óvalo** |
| Tarjeta 3 · texto | **Un plan de ahorro con aportes mensuales para acceder a tu Ford 0 km.** |
| Tarjeta 3 · CTA | **Conocer Plan Óvalo**  \[link a la página de Plan Óvalo, no abre el formulario de Ford Pro\] |
| Legal (texto chico) | **Las condiciones de financiación están sujetas a aprobación crediticia y a las tasas y plazos vigentes al momento de la operación.** |

# **3\. Franja de flotas  ·  \#flotas**

| Elemento | Texto |
| :---- | :---- |
| Texto | **¿Necesitás más de un vehículo? Tenemos condiciones especiales para flotas.** |
| CTA | **Consultar condiciones para flotas**  \[origen: flotas\] |

# **4\. Modelos  ·  \#modelos**

| Elemento | Texto |
| :---- | :---- |
| Título (H2) | **Vehículos Ford Pro** |
| Bajada | **Toda la línea Transit y Ranger XL, para carga, reparto, trabajo de campo y traslado de personas.** |

Tarjetas (sin precio). Cada una lleva "Cotizar" (abre el formulario con el modelo precargado · origen: modelo) y "Ver ficha técnica" (link a Ford Argentina).

| Elemento | Texto | Nota |
| :---- | :---- | :---- |
| Ranger XL Cabina Simple | **Ranger XL Cabina Simple** | **Más espacio de caja para cargar herramientas, insumos y equipos.** |
| Ranger XL Chasis | **Ranger XL Chasis** | **Lista para montar la caja o el equipamiento que necesite tu trabajo.** |
| Ranger XL Doble Cabina | **Ranger XL Doble Cabina** | **Para mover a tu equipo y tu carga en el mismo vehículo.** |
| Transit Van | **Transit Van** | **Espacio de carga y eficiencia para el reparto de todos los días.** |
| Transit Van Minibus | **Transit Minibus** | **Traslado de personal o pasajeros con confort y transmisión automática.** |
| Transit Chasis | **Transit Chasis** | **Base robusta para carrozar según la necesidad de tu negocio.** |
| Subtítulo del grupo | **Eléctricos** | \[separador antes de las dos tarjetas eléctricas\] |
| E-Transit Van | **E-Transit Van** | **100% eléctrica: menos costo operativo y cero emisiones en la ciudad.** |
| E-Transit Chasis | **E-Transit Chasis** | **La versatilidad de la Transit Chasis, 100% eléctrica.** |

En esta tabla la segunda columna es el nombre de la tarjeta y la tercera, la línea de uso.

# **5\. Soluciones por rubro  ·  \#agro y \#logistica**

| Elemento | Texto |
| :---- | :---- |
| Título (H2) | **Soluciones para tu rubro** |
| Tarjeta Campo · título (\#agro) | **Campo y agro** |
| Tarjeta Campo · texto | **Ranger XL en sus tres versiones para el trabajo rural: robustez para cualquier camino, capacidad de carga y un service que acompaña a tu flota. Gestioná la compra desde la ciudad con un asesor dedicado.** |
| Tarjeta Campo · modelos | **Ranger XL Cabina Simple · Chasis · Doble Cabina** |
| Tarjeta Campo · CTA | **Cotizar para mi campo**  \[origen: agro\] |
| Tarjeta Campo · foto | \[Ranger en camino rural o campo\] |
| Tarjeta Logística · título (\#logistica) | **Logística y reparto** |
| Tarjeta Logística · texto | **Transit Van y Chasis para mover tu mercadería con menor costo operativo y menos tiempo fuera de servicio, gracias al mantenimiento programado y la conectividad de fábrica.** |
| Tarjeta Logística · modelos | **Transit Van · Transit Chasis · E-Transit** |
| Tarjeta Logística · CTA | **Cotizar para mi empresa**  \[origen: logistica\] |
| Tarjeta Logística · foto | \[Transit en reparto urbano o centro logístico\] |

# **6\. Posventa para empresas  ·  \#posventa**

| Elemento | Texto |
| :---- | :---- |
| Título (H2) | **Posventa pensada para tu flota** |
| Bajada | **Tu vehículo trabaja todos los días. Por eso te acompañamos después de la compra.** |
| Ítem 1 | **Mantenimiento programado** — **Planificamos los services para que tu flota pare lo menos posible.** |
| Ítem 2 | **Turnos prioritarios** — **Agenda preferencial para clientes de flotas.** |
| Ítem 3 | **Descuentos especiales** — **Beneficios en posventa para clientes de flotas.** |
| Ítem 4 | **Atención personalizada** — **Un asesor que conoce tu flota y tu negocio.** |
| Ítem 5 | **Asesoramiento técnico** — **Te ayudamos a elegir el vehículo y el equipamiento para cada uso.** |
| Ítem 6 | **Conectividad de fábrica** — **Diagnóstico remoto y alertas preventivas para anticiparte a las fallas.** |
| CTA | **Consultar por service para flotas**  \[origen: posventa\] |

# **7\. Preguntas frecuentes  ·  \#preguntas-frecuentes**

Título (H2): **Preguntas frecuentes**. Mismas preguntas y respuestas en el JSON-LD FAQPage.

| Elemento | Texto |
| :---- | :---- |
| ¿Qué vehículos incluye Ford Pro? | Ford Pro incluye toda la línea Transit (Van, Minibus, Chasis y las versiones eléctricas E-Transit) y la Ranger XL en sus versiones Cabina Simple, Chasis y Doble Cabina. |
| ¿Qué opciones de financiación tienen para empresas? | Podés elegir entre leasing, préstamo bancario y Plan Óvalo. Las condiciones dependen de la aprobación crediticia y de las tasas y plazos vigentes al momento de la operación. Un asesor te ayuda a elegir la mejor alternativa. |
| ¿Qué es el leasing y en qué se diferencia de un préstamo? | Con el leasing podés financiar hasta el 100% de un vehículo nuevo y usarlo mientras lo pagás. Con el préstamo bancario hacés un pago inicial y financiás el resto en cuotas fijas. |
| ¿Qué necesito para pedir un leasing o un préstamo? | La documentación depende del tipo de empresa y de la entidad que otorga la financiación. Completá el formulario y un asesor te indica qué necesitás. |
| ¿Hay condiciones especiales si compro varias unidades? | Sí. Tenemos condiciones especiales para flotas, que varían según el modelo y la disponibilidad. Consultanos y te contamos las vigentes. |
| ¿Pueden comprar emprendedores y pymes? | Sí. Ford Pro acompaña a clientes comerciales de todos los tamaños, desde emprendedores hasta grandes flotas. |
| ¿Qué Ranger me conviene para el campo? | La Cabina Simple suma espacio de caja para carga; la Chasis permite montar la caja o el equipamiento que necesites; y la Doble Cabina combina carga con traslado del equipo de trabajo. Un asesor te ayuda a elegir según el uso. |
| ¿Puedo carrozar la Ranger Chasis o la Transit Chasis? | Sí. Las versiones chasis están pensadas para montar cajas, furgones o equipamiento específico. Te asesoramos según lo que necesite tu negocio. |
| ¿Cómo funciona el service para flotas? | Ofrecemos mantenimiento programado, turnos prioritarios, descuentos especiales para clientes de flotas, atención personalizada y asesoramiento técnico. |
| ¿Qué es la conectividad Ford Pro? | Los vehículos Ford Pro vienen con conectividad de fábrica. Permite monitorear la flota, recibir diagnósticos remotos y anticiparse a fallas para agilizar el mantenimiento. |
| ¿Dónde veo las fichas técnicas? | En cada modelo encontrás el link a la ficha técnica oficial de Ford Argentina. |

En esta tabla la primera columna es la pregunta y la segunda, la respuesta.

# **8\. Formulario  ·  \#contacto**

| Elemento | Texto |
| :---- | :---- |
| Título (H2) | **Hablá con un asesor de Ford Pro** |
| Bajada | **Dejanos tus datos y te contactamos a la brevedad.** |
| Campo Vehículo · opción nueva | **Todavía no sé, quiero asesoramiento** |
| Campo Cantidad de unidades (opcional) | **¿Cuántas unidades necesitás?** — opciones: **1 · 2 a 3 · 4 a 10 · Más de 10** |
| Botón | **Enviar consulta** |

# **9\. SEO**

| Elemento | Texto |
| :---- | :---- |
| Title | **Ford Pro \| Transit y Ranger XL para empresas \| Auto Special** |
| Meta description | **Vehículos Ford Pro para tu empresa en Auto Special, concesionario oficial Ford. Leasing, financiación y condiciones para flotas. Cotizá Transit y Ranger XL.** |
| Alt · hero | **Flota de Ford Transit y Ranger XL de Auto Special** |
| Alt · tarjetas de modelo | **Ford \[nombre del modelo\] para empresas** |
| Alt · Campo y agro | **Ford Ranger XL trabajando en el campo** |
| Alt · Logística | **Ford Transit Van en reparto urbano** |

