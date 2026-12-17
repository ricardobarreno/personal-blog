---
title: 'De procesos a capacidades: cambiando la mentalidad de diseño arquitectónico con BIAN'
subtitle: Cómo pasar de diseñar soluciones alrededor de procesos a construir arquitecturas basadas en capacidades de negocio.
date: 2026-12-13
tags: [BIAN, Capacidades, Arquitectura de Soluciones]
category: 'arquitectura-empresarial'
author: Ricardo Barreno
description: 'Explora como BIAN permite cambiar la perspectiva del diseño arquitectónico, pasando de los procesos a las capacidades de negocio para construir soluciones más reutilizables y alineadas con el negocio.'
---

## Introducción

Cuando un arquitecto de soluciones recibe el requerimiento de implementar un nuevo producto o servicio bancario, una de sus primeras actividades suele ser comprender el proceso de negocio involucrado.

Identifica las actividades que deben ejecutarse, los actores que participan, las validaciones necesarias y las interacciones entre los diferentes sistemas. A partir de este análisis, comienza a definir los componentes tecnológicos que permitirán implementar el proceso.

Esta forma de abordar los problemas es natural y tiene mucho sentido desde la perspectiva de la ingeniería de procesos. Sin embargoo, cuando comenzamos a trabajar con marcos de referencia como BIAN (Banking Industry Architecture Network), encontramos una perspectiva diferente para estructurar nuestras arquitecturas: el pensamiento basado en capacidades de negocio (*Business Capabilities*).

Aquí aparece uno de los primeros desafíos para los arquitectos que comienzan a utilizar BIAN: dejar de pensar exclusivamente en términos de procesos y empezar a identificar las capacidades que la organización necesita para operar y generar valor.

Pero ¿Qué significa realmente este cambio? ¿Debemos dejar de diseñar procesos? ¿Cómo podemos aplicar esta perspectiva cuando estamos diseñando una solución?

Para responder estas preguntas, utilizaremos un escenario cotidiano en la industria financiera: la apertura de una cuenta de ahorro para una persona natural.

## 1. El punto de partida: pensar en procesos

Imaginemos que un banco necesita implementar un nuevo canal digital que permita a sus clientes abrir una cuenta de ahorro sin acudir a una agencia.

Un arquitecto de soluciones que aborda este requerimiento desde una perspectiva tradicional probablemente comenzará identificando el proceso de apertura de cuenta.

Después de analizar el negocio, podría identificar una secuencia de actividades como la siguiente:

1. El cliente solicita la apertura de una cuenta de ahorro.
2. El banco solicita y registra su información personal.
3. Se valida la identidad del cliente.
4. Se realizan verificaciones correspondientes de cumplimiento normativo.
5. Se presentan los productos disponibles y sus condiciones.
6. El cliente selecciona el producto y acepta sus condiciones.
7. Se formaliza el acuerdo contractual.
8. Se crea la cuenta bancaria.
9. Se confirma la apertura y se informa al cliente que su cuenta está disponible.

Esta secuencia permite comprender cómo se ejecuta el proceso y qué actividades deben realizarse para alcanzar el resultado esperado.

A continuación, el arquitecto comienza a identificar las necesidades tecnológicas asociadas a cada actividad.

* Un componente para registrar las solicitudes.
* Un componente para gestionar la información del cliente.
* Un componente para validar su identidad.
* Un componente para realizar las verificaciones regulatorias.
* Un componente para consultar los productos disponibles.
* Un componente para formalizar los contratos.
* Un componente para crear las cuentas bancarias.
* Un componente para notificar al cliente.

Hasta aquí el razonamiento parece correcto. Tenemos un proceso, conocemos sus actividades y hemos identificado las necesidades tecnológicas.

Sin embargo, existe una pregunta que deberíamos hacernos antes de continuar:

**¿Estamos diseñando las capacidades que necesita el banco o simplemente estamos construyendo los componentes necesarios para ejecutar este proceso?**

Esta pregunta marca el inicio del cambio de mentalidad.

## 2. El problema de diseñar arquitecturas alrededor de procesos

El proceso de apertura de una cuenta nos ha permitido identificar las funcionalidades necesarias para implementar el nuevo canal digital.

Pero pensemos en otros escenarios del banco.

¿Qué sucede cuando necesitamos implementar un proceso de solicitud de préstamo? ¿O cuando un cliente quiere contratar una tarjeta de crédito? ¿O cuando necesitamos actualizar sus datos personales?

En todos estos escenarios podrían existir actividades relacionadas con:

* La identificación del cliente.
* La consulta de su información personal.
* La validación de sus datos.
* La evaluación de condiciones regulatorias.
* La gestión de acuerdos con el cliente.

Si cada solución se diseña de manera independiente, siguiente exclusivamente las actividades de su respectivo proceso, existe el riesgo de implementar funcionalidades similares en diferentes componentes.

Por ejemplo, podríamos terminar teniendo una funcionalidad de validación de identidad para la apertura de cuentas, otra para la solicitud de préstamos y otra para la contratación de tarjetas.

Aunque cada implementación responda a un proceso diferente, todas podrían estar resolviendo una necesidad funcional común del banco.

El problema no está en utilizar procesos para comprender las necesidades del negocio. El problema aparece cuando trasladamos directamente su estructura a nuestra arquitectura y asumimos que cada actividad necesita convertirse en un componente independiente.

Los procesos describen cómo se ejecutan las actividades para alcanzar un resultado determinado. Pero no necesariamente representan la mejor manera de organizar las responsabilidades funcionales y tecnológicas de una organización.

Es aquí donde necesitamos cambiar nuestra perspectiva.

## 3. Cambiando la perspectiva: pensar en capacidades de negocio

Para entender este cambio, primero debemos distinguir dos conceptos: proceso y capacidad de negocio.

Un proceso representa una secuencia de actividades que se ejecutan para conseguir un resultado.

Una capacidad de negocio representa aquello que una organización necesita ser capaz de hacer para generar valor.

Podemos utilizar una analogía sencilla para comprenderlo.

Imaginemos un restaurante:

* El proceso representa el recorrido que sigue el cliente desde que realiza un pedido hasta que recibe su comida.
* Las capacidades representan aquello que el restaurante necesita saber hacer: gestionar pedidos, administrar inventarios, preparar alimentos, gestionar pagos y atender clientes.

El restaurante puede ofrecer diferentes experiencias y recorridos a sus clientes, pero seguirá necesitando esas capacidades para operar.

En el sector bancario ocurre algo similar.

El banco necesita gestionar la información de sus clientes, administrar sus productos, gestionar acuerdos y mantener sus cuentas bancarias. Estas necesidades no desaparecen cuando cambia un proceso, un canal de atención o un producto financiero.

Volvamos a nuestro escenario de apertura de cuenta.

En lugar de preguntarnos únicamente qué actividades debemos implementar, comencemos a formular otras preguntas:

* ¿Qué necesita ser capaz de hacer el banco para ofrecer una cuenta de ahorro?
* ¿Qué funcionalidades deben existir independientemente del canal utilizado?
* ¿Qué capacidades pueden ser utilizadas por otros productos y procesos?
* ¿Qué responsabilidades funcionales deberían mantenerse estables aunque cambien los procesos?

A partir de estas preguntas podemos identificar capacidades de negocio involucradas en el escenario.

Por ejemplo:

| Capacidad de negocio            | ¿Qué permite hacer al banco?                                                                    |
| ------------------------------- | ----------------------------------------------------------------------------------------------- |
| Gestión de clientes             | Administrar la información y los datos de las personas que mantienen una relación con el banco. |
| Gestión de identidad            | Identificar y validar la identidad de una persona                                               |
| Gestión de cumplimiento         | Realizar las verificaciones necesarias para cumplir las obligaciones regulatorias               |
| Gestión de ofertas de productos | Administrar y presentar los productos financieros disponibles                                   |
| Gestión de acuerdos             | Formalizar y administrar los acuerdos establecidos con los clientes                             |
| Gestión de cuentas              | Administrar las cuentas bancarias y su ciclo de vida                                            |

Estas capacidades representan necesidades funcionales del banco que pueden participar en diferentes escenarios de negocio.

Por ejemplo, la capacidad de gestión de clientes no debería existir únicamente para permitir la apertura de cuentas. También podría ser necesaria para gestionar solicitudes de préstamos, tarjetas de crédito o cualquier otro producto que requiera información del cliente.

**La diferencia fundamental es que ahora estamos pensando en lo que el banco necesita poder hacer, no solamente en las actividades que debe ejecutar para completar un proceso**

## 4. ¿Dónde encaja BIAN en este cambio de mentalidad?

BIAN proporciona un marco de referencia que permite estructurar y relacional estos conceptos.

Uno de sus elementos es el *Business Capability Model* (BCM), que representa las capacidades de negocio de una organización bancaria y permite comprenderlas desde una perspectiva independiente de los procesos específicos.

Sin embargo, para entender cómo estas capacidades pueden materializarse arquitectónicamente, debemos introducir otro concepto: Los *Service Domains*.

Desde una perspectiva conceptual, podemos entender la relación de la siguiente manera:

* Los Business Capabilities representan aquello que el banco necesita ser capaz de hacer.
* Los Service Domains representan bloques funcionales que permiten proporcionar soporte a esas capacidades.

Esta relación es especialmente importante porque no existe necesariamente una correspondencia uno a uno entre ambos conceptos.

Una capacidad puede necesitar el soporte de varios bloques funcionales y un mismo bloque funcional puede contribuir a diferentes capacidades.

Volvamos al ejemplo anterior.

La capacidad de gestión de clientes podría participar en la apertura de cuentas, en la contratación de tarjetas y en la solicitud de préstamos.

No tendría sentido que cada uno de estos procesos implementará una funcionalidad completamente independiente para resolver exactamente la misma necesidad del negocio.

La arquitectura debería identificar los bloques funcionales que permiten atender esa necesidad y facilitar su reutilización en los diferentes escenarios.

Esto es precisamente lo que buscamos cuando empezamos a pensar en capacidades y utilizamos BIAN como marco de referencia.

No estamos afirmando que cada capacidad debe convertirse en un Service Domain ni que exista una relación directa entre ambos. Estamos utilizando las capacidades para comprender las necesidades del negocio y los Service Domains como referencia para estructurar los bloques funcionales de la arquitectura.

## 5. Ejemplo práctico: apertura de una cuenta de ahorro desde la perspectiva de capacidades

Regresemos al escenario inicial.

El banco necesita permitir que una persona natural abra una cuenta de ahorro a través de su canal digital.

Ya conocemos el proceso y hemos identificado algunas capacidades involucradas. Ahora debemos cambiar la forma en que abordamos el diseño.

### 5.1. Primero: comprender el resultado del negocio

Nuestro objetivo no es simplemente implementar una secuencia de pantallas o actividades.

El resultado esperado es que una persona pueda solicitar una cuenta de ahorro, completar las verificaciones necesarias, aceptar las condiciones del producto y disponer de una cuenta habilitada para operar.

Este resultado nos permite delimitar el escenario de negocio y comprender qué necesita ofrecer el banco.

### 5.2. Segundo: identificar las capacidades necesarias

En lugar de descomponer inmediatamente el proceso en componentes tecnológicos, identificamos las capacidades que deben estar disponibles para conseguir el resultado.

Para nuestro ejemplo, podríamos considerar:

* Gestión de clientes.
* Gestión de identidad.
* Gestión de cumplimiento.
* Gestión de ofertas de productos.
* Gestión de acuerdos.
* Gestión de cuentas.

Es importante destacar que estas capacidades no representan necesariamente una secuenci de ejecución.

Por ejemplo, la gestión de clientes y la gestión de identidad son necesidades funcionales que podrían intervenir en diferentes momentos del proceso, dependiendo de las condiciones del negocio y del canal utilizado.

Tampoco todas las solicitudes necesariamente seguirán exactamente el mismo recorrido. Un cliente existente podría requerir verificaciones diferentes a las de una persona que inicia una relación con el banco.

Aquí aparece una ventaja importante: las capacidades no están condicionadas por una única secuencia de actividades.

### 5.3. Tercero: comprender cómo colaboran las capacidades

Ahora podemos regresar al proceso de apertura de cuenta y analizar cómo participan las capacidades identificadas.

Por ejemplo:

* La gestión de clientes permite disponer de la información necesaria para establecer la relación con la persona.
* La gestión de identidad permite verificar quién está realizando la solicitud.
* La gestión de cumplimiento permite realizar las verificaciones requeridas.
* La gestión de ofertas de productos permite presentar las condiciones de la cuenta de ahorro.
* La gestión de acuerdos permite formar la aceptación del producto.
* La gestión de cuentas permite crear y administrar la cuenta bancaria.

Estas capacidades colaboran para conseguir un resultado común: que el cliente disponga de una cuenta de ahorro.

Observemos que hemos cambiado el punto de partida del diseño.

Ya no estamos pensando en un componente por cada actividad del proceso. Estamos identificando las responsabilidades funcionales que el banco necesita mantener y que pueden ser utilizadas en diferentes escenarios.

### 5.4 Cuarto: pensar en reutilización y evolución

Ahora imaginemos que el banco decide habilitar la apertura de cuentas de ahorro desde una agencia bancaria, además de su canal digital.

¿Deberíamos construir nuevamente todas las funcionalidades?

No necesariamente.

Ambos canales podrían utilizar las mismas capacidades para gestionar clientes, validar identidades, administrar ofertas, formalizar acuerdos y gestionar cuentas.

Lo que podría cambiar es la manera en que se ejecutan las actividades y se coordinan las interacciones entre ellas.

De igual manera, si el banco incorpora un nuevo producto financiero, no debería tener que reconstruir todas las funcionalidades que ya existen.

Podría aprovechar las capacidades disponibles y complementar únicamente aquellas que sean necesarias para el nuevo producto.

Esta es una de las principales ventajas de estructurar la arquitectura tomando como referencia las capacidades de negocio.

La organización puede modificar sus procesos, incorporar nuevos canales o evolucionar sus productos sin que necesariamente deba rediseñar todos sus bloques funcionales.

## 6. ¿Cómo empezar a pensar de esta manera como arquitecto de soluciones?

El cambio de mentalidad no ocurre simplemente porque empecemos a utilizar nuevos diagramas o terminología.

Implica modificar las preguntas que nos hacemos cuando analizamos un requerimiento de negocio.

Una forma práctica de comenzar es seguir este razonamiento:

**1. Comprender el resultado de negocio.**

Antes de identificar actividades o sistemas, debemos entender qué resultado espera conseguir la organización y qué valor busca entregar al cliente.

**2. Identificar las capacidades involucradas**

Preguntamos qué necesita ser capaz de hacer la organización para conseguir ese resultado.

**3. Buscar capacidades reutilizables**

Analizar si las capacidades identificadas también participan en otros productos, procesos o canales.

**4. Identificar los bloques funcionales que las soportan**

Utilizar BIAN como marco de referencia para reconocer los Service Domains que pueden proporcionar soporte a esas capacidades.

**5. Analizar las interacciones necesarias**

Comprender cómo deben colaborar los diferentes bloques funcionales para responder a los escenarios de negocio.

**6. Diseñar la solución tecnológica**

Finalmente, traducir estas necesidades en decisiones de arquitectura relacionadas con aplicaciones, servicios, integraciones, datos e infraestructura.

Este enfoque no significa que debamos ignorar los procesos. Al contrario, los procesos continúan siendo necesarios para comprender el comportamiento operativo del negocio y determinar cómo se deben coordinar las diferentes capacidades.

La diferencia está en no confundir la secuencia de ejecución de un proceso con la estructura funcional de nuestra arquitectura.

## Conclusiones

Uno de los principales desafíos al comenzar a trabajar con BIAN es dejar de interpretar los problemas de negocio exclusivamente desde una perspectiva de procesos.

Estamos acostumbrados a identificar actividades, secuencias e interaciones para después convertirlas en componentes tecnológicos. Sin embargo, esta aproximación no siempre permite identificar las responsabilidades funcionales que una organización necesita mantener y reutilizar a lo largo del tiempo.

El pensamiento basado en capacidades nos ofrece una perspectiva diferente.

Nos permite comprender qué necesita ser capaz de hacer la organización, independientemente de los procesos, productos o canales mediante los cuales entrega valor.

BIAN complementa esta perspectiva proporcionando un marco de referencia para relaciona las Business Capabilities con los Service Domains, que actúan como bloques funcionales para estructurar tu arquitectura.

Esto no significa que los procesos pierdan importancia. Siguen siendo fundamentales para comprender cómo opera el negocio. Lo que cambia es que dejamos de utilizarlos como la única referencia para organizar nuestras soluciones.

Para un arquitecto de soluciones que recién empieza con BIAN, el aprendizaje más importante no consiste en memorizar los nombres de sus elementos o conocer todo su catálogo.

Consiste en aprender a formular mejores preguntas:

* ¿Qué necesita conseguir el negocio?
* ¿Qué capacidades necesita para conseguirlo?
* ¿Qué bloques funcionales pueden soportar esas capacidades?
* ¿Cómo pueden reutilizarse en diferentes escenarios?

Cuando comenzamos a razonar de esta manera, dejamos de diseñar soluciones exclusivamente para completar procesos y empezamos a construir arquitecturas que responden a las necesidades funcionales de la organización y que pueden evolucionar junto con el negocio.




