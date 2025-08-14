# RPG-POO

## Descripción

Juego de rol básico en JavaScript usando Programación Orientada a Objetos. Permite crear personajes (Guerrero o Mago), asignarles armas o hechizos, gestionar inventario y simular ataques desde la terminal.

## ¿Cómo ejecutar el juego?

1. Instala las dependencias necesarias (por ejemplo, readline-sync):

    ```bash
    npm install 
    ```
2. Ejecuta el juego desde la terminal:

    ```bash
    node src/main.js
    ```

## Funcionalidades principales

- Crear personajes (Guerrero o Mago) con nombre único.
- Asignar armas a Guerreros y hechizos a Magos.
- Gestionar inventario de cada personaje.
- Simular ataques mostrando el arma o hechizo utilizado (por ejemplo, `Juan ataca con Espada causando 20 de daño` o `Ana lanza el hechizo Bola de Fuego con 30 de poder y 80 de precisión`).
- Validación de entradas para evitar errores comunes.

## Diagrama de clases (simplificado)

![Diagrama de clases](./src/assets/diagrama.png)

## Preguntas frecuentes para la defensa

**¿Qué información encapsulaste y por qué? ¿Qué pasa si eliminas el setter?**  
Encapsulé atributos como vida, stamina y defensa dentro de las clases de personaje para proteger su integridad y evitar modificaciones directas desde fuera de la clase. Si elimino el setter, esos valores solo pueden cambiarse mediante métodos controlados, lo que previene errores y mantiene las reglas del juego.

**¿Dónde ocurre el polimorfismo en tu programa? Muestra la llamada “genérica”.**  
El polimorfismo ocurre en el método `atacar()`. Por ejemplo, al llamar `personaje.atacar()`, el comportamiento concreto depende de si el objeto es un Guerrero o un Mago, ejecutando el método correspondiente a la subclase.

**¿Por qué elegiste esa jerarquía y no composición pura?**  
Elegí una jerarquía porque los personajes comparten comportamientos y atributos básicos, pero cada subclase tiene su propia forma de atacar y equipar objetos. Esto facilita el uso de polimorfismo y la extensión del sistema con nuevas clases.

**Si mañana agrego una nueva subclase, ¿qué partes del sistema no deberían cambiar?**  
No deberían cambiar las clases base ni el servicio de orquestación principal. Solo habría que crear la nueva subclase y, si es necesario, ajustar el menú para permitir su selección.

**¿Qué errores validas y cómo los comunicas al usuario?**  
Valido entradas como nombres vacíos, repetidos o tipos de personaje inválidos. Si ocurre un error, muestro un mensaje claro en la consola para que el usuario corrija su entrada antes de continuar.

## Decisiones de diseño

- Se usó POO para facilitar la extensión y el mantenimiento.
- Se separó la lógica de juego (servicio de orquestación) de la interfaz de usuario (CLI).
- Se validan todas las entradas para evitar errores y mejorar la experiencia del usuario.
