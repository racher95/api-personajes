# Resumen sobre APIs

Artículo leído: Red Hat - ¿Qué son las APIs?
Link: https://www.redhat.com/es/topics/api/what-are-application-programming-interfaces

## Que es una API

Basicamente una API es como un intermediario que permite que diferentes programas se comuniquen entre si. Las siglas significan Interfaz de Programación de Aplicaciones. Lo que hace es definir un conjunto de reglas para que el software pueda intercambiar información sin necesidad de saber cómo funciona internamente cada sistema.

La forma más simple de entenderlo es pensar en un contrato, donde ambas partes se ponen de acuerdo en cómo van a comunicarse. Si una parte manda una solicitud con cierta estructura, la otra parte responde siguiendo esas mismas reglas.

## Para que sirven

Después de leer el artículo entendí que las APIs tienen varios usos importantes:
- Simplifican el desarrollo porque no tienes que reinventar la rueda cada vez
- Dan flexibilidad al momento de diseñar aplicaciones
- Permiten que diferentes equipos trabajen mejor juntos
- Ayudan a innovar más rápido porque puedes conectar sistemas existentes

## Tipos de APIs según su acceso

El artículo menciona que hay 3 formas de compartir una API:

1. APIs Privadas - Solo para uso interno de la empresa. Tienen más control y seguridad.

2. APIs de Partners - Se comparten con empresas asociadas específicas. Sirve para generar ingresos adicionales sin comprometer la calidad.

3. APIs Públicas - Cualquiera puede usarlas. Esto permite que otros desarrolladores creen cosas nuevas con tu API, lo que puede traer innovación.

## Diferencias entre SOAP y REST

Esto me pareció interesante porque hay dos formas principales de hacer APIs:

SOAP es un protocolo más viejo y estructurado. Usa XML para los mensajes y es más estricto. Es útil cuando necesitas que todo sea muy formal.

REST es más flexible, no es un protocolo sino un estilo de arquitectura. Usa HTTP que es lo mismo que usan las páginas web, y puede trabajar con JSON o XML. La mayoría de APIs modernas usan REST porque es más simple.

REST tiene 6 reglas principales que debe seguir:
- Separar cliente y servidor
- No guardar estado entre peticiones
- Usar cache cuando sea posible
- Trabajar por capas
- Interfaz uniforme
- Código bajo demanda (opcional)

También existe GraphQL que es más reciente y permite pedir exactamente los datos que necesitas, nada más ni nada menos.

## Arquitecturas que usan APIs

SOA (Arquitectura Orientada a Servicios) fue de las primeras formas de mejorar las aplicaciones antiguas que hacían todo en un solo bloque. Básicamente divide la aplicación en varios servicios que se comunican entre sí.

Los microservicios son parecidos pero más modernos. Cada servicio hace una cosa específica y son completamente independientes. Se comunican usando APIs REST. La ventaja es que puedes actualizar un servicio sin afectar a los demás.

## Ejemplo práctico del artículo

Me gustó el ejemplo de la distribuidora de libros que usaron. Imagina que tienes una librería y necesitas verificar si hay stock de libros con tu distribuidor.

Sin API tendrías que desarrollar una aplicación completa, lo cual es caro, toma tiempo y necesita mantenimiento constante.

Con API es mucho más simple: el distribuidor te da acceso a su inventario mediante una API. Así puedes consultar el stock sin que te importen los cambios internos que hagan en su sistema. Además cualquier desarrollador podría hacer su propia app para consultar ese inventario, lo que genera más ventas.

## Seguridad

Un punto importante es que las APIs necesitan seguridad. No puedes dar acceso a todo sin control. Por eso existen los API Gateway que funcionan como puertas de entrada donde se verifica quién puede acceder y a qué.

## Un poco de historia

Las APIs existen desde que empezó la computación, pero antes solo se usaban localmente en cada computadora. Alrededor del año 2000 empezaron a usarse de forma remota por internet, que es como las conocemos ahora.

## Webhooks

Algo que no conocía son los webhooks. Son como APIs pero al revés. En vez de que el cliente le pida información al servidor constantemente, el servidor le avisa al cliente cuando hay algo nuevo. Es más eficiente para cosas que pasan en tiempo real. Aunque igual necesitan una API para funcionar.

## Lo que aprendí

Creo que lo más importante que saqué del artículo es entender que las APIs son básicamente puentes de comunicación entre sistemas. No importa qué lenguaje use cada sistema por dentro, la API les permite hablar entre sí.

También me quedó claro que REST es el estándar más usado hoy en día por su simplicidad. Las APIs públicas son muy útiles porque permiten que otros desarrolladores creen aplicaciones que ni siquiera imaginaste, lo que puede traer beneficios inesperados.

Otro punto clave es la seguridad. No puedes simplemente abrir todo tu sistema al público, necesitas controlar quién accede y a qué información.

Los microservicios me parecen una forma inteligente de construir aplicaciones porque puedes ir actualizando partes sin romper todo el sistema.

Las APIs son herramientas super útiles que ya están en todos lados aunque no las veamos. Prácticamente toda app o servicio web usa APIs para funcionar.
