

/*solucion1*/
 function calcularAreaRectangulo(longitud, ancho) {
            return longitud * ancho;
        }

        function mostrarResultado() {
            const longitud = parseFloat(document.getElementById("longitud").value);
            const ancho = parseFloat(document.getElementById("ancho").value);

            const area = calcularAreaRectangulo(longitud, ancho);

            console.log("Área del rectángulo:", area);

            document.getElementById("solucion-1").innerText = 
                "El área del rectángulo es: " + area;
        }

/*solucion2*/
function contarPalabras(cadena) {
        
        const palabras = cadena.trim().split(/\s+/);
        return cadena.trim() === "" ? 0 : palabras.length;
    }

    
    function mostrarCantidadPalabras() {
        const texto = document.getElementById("texto").value;

        const cantidad = contarPalabras(texto);

        console.log("Cantidad de palabras:", cantidad);

        document.getElementById("solucion-2").innerText =
            "La cantidad de palabras es: " + cantidad;
    }

    /*solucion 3*/

     function contarVocales(cadena) {
        const vocales = cadena.match(/[aeiouáéíóúü]/gi);
        return vocales ? vocales.length : 0;
    }

    function mostrarVocales() {
        const texto = document.getElementById("texto-vocales").value;

        const cantidad = contarVocales(texto);

        console.log("Cantidad de vocales:", cantidad);

        document.getElementById("solucion-3").innerText =
            "La cantidad de vocales es: " + cantidad;
    }

    /*solucion 4*/
     function esPalindromo(cadena) {
        const limpio = cadena.toLowerCase().replace(/[\sáéíóúü]/g, "");
        const invertido = limpio.split("").reverse().join("");
        return limpio === invertido;
    }


    function verificarPalindromo() {
        const texto = document.getElementById("texto-palindromo").value;

        const resultado = esPalindromo(texto);

        console.log("¿Es palindromo?", resultado);

        document.getElementById("solucion-4").innerText =
            resultado ? "Si, es un palindromo" : "No, no es palindromo";
    }

    /*solucion 5*/

     function calcularEdadCanina() {
        const edadHumana = prompt("Ingresa la edad humana del perro:");

        const edad = parseInt(edadHumana);

        if (isNaN(edad) || edad <= 0) {
            console.log("Por favor, ingresa un número válido.");
            document.getElementById("solucion-5").innerText =
                "Por favor, ingresa un número válido.";
            return;
        }

        const edadCanina = edad * 7;

        console.log("La edad canina es:", edadCanina);

        document.getElementById("solucion-5").innerText =
            "La edad canina es: " + edadCanina;
    }

    /*solucion 6*/

     function capitalizarPalabras(cadena) {
        return cadena
            .toLowerCase()
            .trim()
            .split(/\s+/)
            .map(palabra => palabra.charAt(0).toUpperCase() + palabra.slice(1))
            .join(" ");
    }

   
    function mostrarCapitalizado() {
        const texto = document.getElementById("texto-capitalizar").value;

        const resultado = capitalizarPalabras(texto);

        console.log("Texto capitalizado:", resultado);

        document.getElementById("solucion-6").innerText =
            "Resultado: " + resultado;
    }

    /*solucion 7*/
      const productos = [
        { id: 1, nombre: "Zapatillas", precio: 25000 },
        { id: 2, nombre: "Remera", precio: 12000 },
        { id: 3, nombre: "Pantalón", precio: 20000 },
        { id: 4, nombre: "Campera", precio: 40000 },
        { id: 5, nombre: "Medias", precio: 3000 }
    ];

    function resolverEjercicio8() {
        let salida = "";

       
        salida += "Productos (forEach):\n";
        productos.forEach(p => {
            salida += `- ${p.nombre} ($${p.precio})\n`;
        });

        
        const nombres = productos.map(p => p.nombre);
        salida += "\nNombres (map):\n" + nombres.join(", ") + "\n";

        
        const caros = productos.filter(p => p.precio > 15000);
        salida += "\n Productos > $15000 (filter):\n";
        caros.forEach(p => salida += `- ${p.nombre}\n`);

        
        const remera = productos.find(p => p.nombre === "Remera");
        salida += "\n Buscar 'Remera' (find):\n";
        salida += remera ? `${remera.nombre} ($${remera.precio})\n` : "No encontrada\n";

        
        const total = productos.reduce((acc, p) => acc + p.precio, 0);
        salida += `\n Total de precios (reduce): $${total}`;

        
        console.log("---- RESULTADOS EJERCICIO 8 ----");
        console.log(salida);

        
        document.getElementById("solucion-8").innerText = salida;
    }

    /*solucion 9*/
     const estudiantes = [
        { id: 1, nombre: "Ana", nota: 8 },
        { id: 2, nombre: "Luis", nota: 5 },
        { id: 3, nombre: "María", nota: 9 },
        { id: 4, nombre: "Carlos", nota: 4 },
        { id: 5, nombre: "Sofía", nota: 7 }
    ];

    function resolverEjercicio9() {
        let salida = "";

        
        salida += " Lista de estudiantes (forEach):\n";
        estudiantes.forEach(e => {
            salida += `- ${e.nombre}: Nota ${e.nota}\n`;
        });

       
        const nombres = estudiantes.map(e => e.nombre);
        salida += "\n Nombres (map):\n" + nombres.join(", ") + "\n";

        
        const aprobados = estudiantes.filter(e => e.nota >= 6);
        salida += "\n Aprobados (filter):\n";
        aprobados.forEach(e => salida += `- ${e.nombre} (${e.nota})\n`);

        
        const maria = estudiantes.find(e => e.nombre === "María");
        salida += "\n Buscar 'María' (find):\n";
        salida += maria ? `${maria.nombre} (nota ${maria.nota})\n` : "No encontrada\n";

        
        const total = estudiantes.reduce((acc, e) => acc + e.nota, 0);
        const promedio = (total / estudiantes.length).toFixed(2);
        salida += `\n Promedio de notas (reduce): ${promedio}`;

        
        console.log("---- RESULTADOS EJERCICIO 9 ----");
        console.log(salida);

       
        document.getElementById("solucion-9").innerText = salida;
    }

    /*solucion 10*/

     const peliculas = [
        { id: 1, titulo: "Inception", año: 2010, rating: 8.8 },
        { id: 2, titulo: "Matrix", año: 1999, rating: 8.7 },
        { id: 3, titulo: "Interstellar", año: 2014, rating: 8.6 },
        { id: 4, titulo: "The Dark Knight", año: 2008, rating: 9.0 },
        { id: 5, titulo: "Avatar", año: 2009, rating: 7.8 }
    ];

    function resolverEjercicio10() {
        let salida = "";

        
        salida += " Lista de películas (forEach):\n";
        peliculas.forEach(p => {
            salida += `- ${p.titulo} (${p.año}) - Rating: ${p.rating}\n`;
        });

       
        const titulos = peliculas.map(p => p.titulo);
        salida += "\n Títulos (map):\n" + titulos.join(", ") + "\n";

       
        const top = peliculas.filter(p => p.rating >= 8.5);
        salida += "\n Películas con rating ≥ 8.5 (filter):\n";
        top.forEach(p => salida += `- ${p.titulo} (${p.rating})\n`);

        
        const matrix = peliculas.find(p => p.titulo === "Matrix");
        salida += "\n Buscar 'Matrix' (find):\n";
        salida += matrix ? `${matrix.titulo} (${matrix.rating})\n` : "No encontrada\n";

        
        const total = peliculas.reduce((acc, p) => acc + p.rating, 0);
        const promedio = (total / peliculas.length).toFixed(2);
        salida += `\n Promedio de ratings (reduce): ${promedio}`;

        
        console.log("---- RESULTADOS EJERCICIO 10 ----");
        console.log(salida);

        
        document.getElementById("solucion-10").innerText = salida;
    }