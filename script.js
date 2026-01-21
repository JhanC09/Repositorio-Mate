const questions = [
    {
        question: "1. Observa la serie numérica: 2, 5, 9, 14, 20, ¿cuál es el número que sigue?",
        options: {
            a: "25",
            b: "27",
            c: "28",
            d: "30"
        },
        correct: "b"
    },
    {
        question: "2. En una fila de baldosas, cada una tiene el doble de puntos que la anterior. Si la primera baldosa tiene 3 puntos, ¿cuántos puntos tendrá la quinta baldosa?",
        options: {
            a: "36",
            b: "48",
            c: "54",
            d: "60"
        },
        correct: "b"
    },
    {
        question: "3. Observa la serie: 2, 4, 8, 16, __",
        options: {
            a: "24",
            b: "32",
            c: "30",
            d: "28"
        },
        correct: "b"
    },
    {
        question: "4. Observa la sucesión: 3, 6, 12, 24, __",
        options: {
            a: "36",
            b: "48",
            c: "42",
            d: "50"
        },
        correct: "b"
    },
    {
        question: "5. Evolución de la población: 2, 4, 8, 16, …",
        options: {
            a: "28",
            b: "30",
            c: "32",
            d: "34"
        },
        correct: "c"
    },
    {
        question: "6. Serie de letras: A, C, F, J, O, …",
        options: {
            a: "T",
            b: "U",
            c: "V",
            d: "W"
        },
        correct: "b"
    },
    {
        question: "7. Campaña de caramelos: Día 1 → 3, Día 2 → 6, Día 3 → 12, Día 4 → 24. Día 5 → ?",
        options: {
            a: "36",
            b: "48",
            c: "54",
            d: "60"
        },
        correct: "b"
    },
    {
        question: "8. Filas de sillas: 5, 7, 9, … ¿cuántas en la quinta fila?",
        options: {
            a: "11",
            b: "12",
            c: "13",
            d: "14"
        },
        correct: "c"
    },
    {
        question: "9. Serie: 2, 5, 8, 11, …",
        options: {
            a: "12",
            b: "13",
            c: "14",
            d: "15"
        },
        correct: "c"
    },
    {
        question: "10. Serie: 2, 5, 10, 17, 26, __",
        options: {
            a: "36",
            b: "37",
            c: "38",
            d: "39"
        },
        correct: "b"
    },
    {
        question: "11. Cantidad de libros: 2, 5, 10, 17, 26, … ¿sexto mes?",
        options: { a: "35", b: "36", c: "37", d: "38" },
        correct: "c"
    },
    {
        question: "12. Serie pupitres: 5, 11, 19, 29, … siguiente pupitre:",
        options: { a: "39", b: "41", c: "43", d: "45" },
        correct: "b"
    },
    {
        question: "13. Libros leídos: 2, 5, 10, 17, 26, … ¿mes siguiente?",
        options: { a: "35", b: "37", c: "38", d: "40" },
        correct: "b"
    },
    {
        question: "14. Serie: 5, 9, 17, 33, 65, __.",
        options: { a: "127", b: "128", c: "129", d: "130" },
        correct: "c"
    },
    {
        question: "15. Lectura diaria: 2, 5, 9, 14, …",
        options: { a: "18", b: "19", c: "20", d: "21" },
        correct: "c"
    },
    {
        question: "16. Serie: 3, 6, 11, 18, 27, …",
        options: { a: "36", b: "38", c: "40", d: "42" },
        correct: "b"
    },
    {
        question: "17. Serie: 2, 6, 12, 20, …",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "18. Serie: 2, 6, 12, 20, __",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "19. Serie: 2, 6, 12, 20, …",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "20. Libros entregados: 5, 9, 13, 17, … siguiente lunes:",
        options: { a: "19", b: "20", c: "21", d: "22" },
        correct: "c"
    },
    {
        question: "21. Trofeos cada 5 min: 5, 10, 15, 20, …",
        options: { a: "24", b: "25", c: "26", d: "30" },
        correct: "b"
    },
    {
        question: "22. Libros en estanterías: 2, 5, 8, 11, …",
        options: { a: "12", b: "13", c: "14", d: "15" },
        correct: "c"
    },
    {
        question: "23. Serie: 5, 9, 17, 33, __",
        options: { a: "57", b: "65", c: "66", d: "67" },
        correct: "b"
    },
    {
        question: "24. Altura arbustos: 2, 4, 8, 16, … sexto arbusto:",
        options: { a: "48", b: "56", c: "64", d: "72" },
        correct: "c"
    },
    {
        question: "25. Serie: 5, 9, 17, 33, … siguiente número:",
        options: { a: "63", b: "64", c: "65", d: "66" },
        correct: "c"
    },
    {
        question: "26. Serie: 2, 6, 12, 20, …",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "27. Participantes: 4, 7, 11, 16, 22, …",
        options: { a: "27", b: "28", c: "29", d: "30" },
        correct: "c"
    },
    {
        question: "28. Serie: 2, 5, 10, 17, 26, …",
        options: { a: "36", b: "37", c: "38", d: "39" },
        correct: "b"
    },
    {
        question: "29. Serie: 5, 10, 20, 40, …",
        options: { a: "70", b: "75", c: "80", d: "85" },
        correct: "c"
    },
    {
        question: "30. Colores ladrillos: rojo, verde, azul, … ladrillo 15:",
        options: { a: "rojo", b: "verde", c: "azul", d: "amarillo" },
        correct: "c"
    },
    {
        question: "31. Serie: suma 3, primer número 5, cuarto número:",
        options: { a: "12", b: "13", c: "14", d: "15" },
        correct: "c"
    },
    {
        question: "32. Serie: 2, 5, 10, 17, __",
        options: { a: "24", b: "25", c: "26", d: "27" },
        correct: "c"
    },
    {
        question: "33. Libros: primer libro 8 páginas, cada nuevo +15, quinto libro:",
        options: { a: "65", b: "68", c: "70", d: "72" },
        correct: "b"
    },
    {
        question: "34. Serie: 2, 6, 12, 20, …",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "35. Sillas: 2, 5, 10, 17, … quinta fila:",
        options: { a: "25", b: "26", c: "27", d: "28" },
        correct: "b"
    },
    {
        question: "36. Serie: 2, 5, 9, 14, 20, …",
        options: { a: "25", b: "27", c: "28", d: "30" },
        correct: "b"
    },
    {
        question: "37. Serie: 2, 5, 10, 17, 26, …",
        options: { a: "36", b: "37", c: "38", d: "39" },
        correct: "b"
    },
    {
        question: "38. Serie: 3, 8, 15, 24, 35, …",
        options: { a: "46", b: "47", c: "48", d: "49" },
        correct: "c"
    },
    {
        question: "39. Serie: 2, 6, 12, 20, 30, …",
        options: { a: "40", b: "42", c: "44", d: "45" },
        correct: "b"
    },
    {
        question: "40. Serie numérica: 2, 5, 8, 11, … Serie de letras: A, C, E, G, …",
        options: { a: "13 y H", b: "14 y H", c: "14 y I", d: "15 y I" },
        correct: "c"
    },
    {
        question: "41. Serie: 3, 8, 15, 24, 35, …",
        options: { a: "46", b: "47", c: "48", d: "49" },
        correct: "c"
    },
    {
        question: "42. Libros: 5, 9, 13, 17, …",
        options: { a: "20", b: "21", c: "22", d: "23" },
        correct: "b"
    },
    {
        question: "43. Serie de figuras: círculo con puntos rojo/azul 1, 2, 3, 4 …",
        options: { a: "círculo con 5 puntos azules", b: "círculo con 5 puntos rojos", c: "círculo con 6 puntos rojos", d: "círculo con 6 puntos azules" },
        correct: "b"
    },
    {
        question: "44. Serie: 3, 8, 15, 24, …",
        options: { a: "34", b: "35", c: "36", d: "37" },
        correct: "b"
    },
    {
        question: "45. Serie de páginas leídas: 2, 5, 10, 17, 26, … sexto día:",
        options: { a: "36", b: "37", c: "38", d: "39" },
        correct: "b"
    },

    {
        question: "46. En una serie de fichas: círculo rojo, cuadrado rojo, cuadrado azul, triángulo azul, ¿qué figura y color aparecerá en la quinta ficha?",
        options: { a: "Círculo azul", b: "Triángulo rojo", c: "Cuadrado rojo", d: "Triángulo azul" },
        correct: "b"
    },
    {
        question: "47. Fila 1: rojo, azul, rojo, azul… Fila 2: rojo, rojo, azul, azul… ¿Cuál describe la relación entre ambas filas?",
        options: { a: "Ambos alternan colores cada posición", b: "La fila 2 repite cada color dos veces antes de cambiar", c: "La fila 1 repite cada color dos veces antes de cambiar", d: "Ambas tienen patrones idénticos" },
        correct: "b"
    },
    {
        question: "48. Serie: 3, 5, 12, 14, 27, 29, … ¿Cuál es el siguiente número?",
        options: { a: "50", b: "48", c: "31", d: "35" },
        correct: "b"
    },
    {
        question: "49. Serie de inscritos: 3, 7, 15, 31, … ¿Cuál sigue?",
        options: { a: "62", b: "63", c: "64", d: "65" },
        correct: "b"
    },
    {
        question: "50. Graduados: 45, 54, 63, ?, 81. ¿Número faltante?",
        options: { a: "69", b: "72", c: "75", d: "78" },
        correct: "b"
    },
    {
        question: "51. Fichas con puntos: 2, 5, 12, 27, … ¿Cuántos puntos tendrá la quinta ficha?",
        options: { a: "50", b: "55", c: "58", d: "60" },
        correct: "c"
    },
    {
        question: "52. Serie: 2, 6, 12, 20, __. ¿Número siguiente?",
        options: { a: "24", b: "28", c: "30", d: "32" },
        correct: "c"
    },
    {
        question: "53. Fila A: 2, 4, 8, 16… Fila B: 3, 6, 12, 24… ¿Relación correcta?",
        options: { a: "B = A + 1", b: "B = 2 × A", c: "B = 1,5 × A", d: "B = A²" },
        correct: "c"
    },
    {
        question: "54. Serie: 2, 6, 12, 20, 30, … ¿Cuál sigue?",
        options: { a: "36", b: "40", c: "42", d: "44" },
        correct: "c"
    },
    {
        question: "55. Áreas de figuras: 3, 8, 15, 24, … ¿Siguiente área?",
        options: { a: "32", b: "33", c: "35", d: "36" },
        correct: "c"
    },
    {
        question: "56. Primera fila: triángulo, cuadrado, círculo. Segunda fila: figuras rojas. ¿Figura en la tercera posición de la segunda fila?",
        options: { a: "Triángulo rojo", b: "Cuadrado rojo", c: "Círculo rojo", d: "Triángulo azul" },
        correct: "c"
    },
    {
        question: "57. Serie: 4, 14, 34, 74, … ¿Siguiente número?",
        options: { a: "144", b: "154", c: "164", d: "174" },
        correct: "b"
    },
    {
        question: "58. Cantidad de estudiantes por grupo: 5, 9, 15, 23, … ¿Quinto grupo?",
        options: { a: "31", b: "32", c: "33", d: "34" },
        correct: "c"
    },
    {
        question: "59. Fila 1: rojo, azul, rojo… Fila 2: 2, 4, 6, 8… ¿Afirmación correcta?",
        options: { a: "Ambas repiten cada dos posiciones", b: "Fila 1 repite, fila 2 aumenta continuamente", c: "Fila 2 repite, fila 1 aumenta continuamente", d: "Ninguna de las anteriores" },
        correct: "b"
    },
    {
        question: "60. Manzanas en puestos: 2, 6, 12, 20… ¿Sexto puesto?",
        options: { a: "36", b: "40", c: "42", d: "44" },
        correct: "c"
    },
    {
        question: "61. Árboles plantados: 1, 2, 4, 7, 11, 16… ¿Séptimo año?",
        options: { a: "20", b: "21", c: "22", d: "23" },
        correct: "c"
    },
    {
        question: "62. Bloques: altura 1, 2, 4, 8… color alterna rojo/azul empezando rojo. Próximo bloque:",
        options: { a: "16 cm, azul", b: "16 cm, rojo", c: "18 cm, azul", d: "18 cm, rojo" },
        correct: "b"
    },
    {
        question: "63. Asistencia diaria: 5, 9, 17, 33, … ¿Siguiente número?",
        options: { a: "63", b: "65", c: "66", d: "67" },
        correct: "b"
    },
    {
        question: "64. Ejercicios asignados: 2, 6, 12, 20, … ¿Semana 5?",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "65. Libros en mesas: 2, 5, 10, 17, … ¿Quinta mesa?",
        options: { a: "24", b: "25", c: "26", d: "27" },
        correct: "c"
    },
    {
        question: "66. Capítulos comienzan en página k × (k + 1). Capítulo 6:",
        options: { a: "36", b: "40", c: "42", d: "44" },
        correct: "c"
    },
    {
        question: "67. Notas: 4, 10, 22, 46, __. Número siguiente:",
        options: { a: "90", b: "92", c: "94", d: "96" },
        correct: "c"
    },
    {
        question: "68. Serie: 2, 6, 12, 20, … ¿Siguiente número?",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "69. Serie: 1, 2, 4, 7, … ¿Siguiente número?",
        options: { a: "9", b: "10", c: "11", d: "12" },
        correct: "c"
    },
    {
        question: "70. Serie: 2, 5, 10, 17, 26, __. Número siguiente:",
        options: { a: "35", b: "36", c: "37", d: "38" },
        correct: "c"
    },
    {
        question: "71. Serie A: 3, 6, 12, 24… Serie B: 2, 5, 10, 17… ¿Cómo se generan?",
        options: { a: "Ambas multiplican por 2", b: "Serie A multiplica por 2; Serie B suma impares crecientes", c: "Serie A suma impares; Serie B multiplica por 2", d: "Ambas suman impares crecientes" },
        correct: "b"
    },
    {
        question: "72. Serie I: 5, 9, 13, 17, 21… Serie II: 2, 6, 12, 20, 30… ¿Cuál tiene suma constante?",
        options: { a: "Serie I", b: "Serie II", c: "Ambas", d: "Ninguna" },
        correct: "a"
    },
    {
        question: "73. Bancos: 2, 5, 10, 17, … ¿Quinta fila?",
        options: { a: "24", b: "25", c: "26", d: "27" },
        correct: "c"
    },
    {
        question: "74. Aves: 2, 12, 30, 56, 90, … ¿Sexto año?",
        options: { a: "120", b: "128", c: "132", d: "136" },
        correct: "c"
    },
    {
        question: "75. Serie: 2, 6, 12, 20, 30, … ¿Siguiente término?",
        options: { a: "36", b: "40", c: "42", d: "44" },
        correct: "c"
    },
    {
    question: "76. En una tabla de registro, la cantidad de estudiantes que participan en el proyecto de lectura sigue la serie: 2, 5, 9, 14, 20, … ¿Cuál es el número que corresponde al sexto término?",
    options: { a: "25", b: "27", c: "30", d: "32" },
    correct: "b"
    },
    {
        question: "77. En una serie numérica, cada número se obtiene multiplicando el anterior por 2 y sumándole 1. Si la secuencia comienza con 3, 7, 15, 31, ¿cuál es el siguiente número?",
        options: { a: "61", b: "62", c: "63", d: "64" },
        correct: "c"
    },
    {
        question: "78. En una serie de valores que representa la cantidad de libros que un estudiante lee cada mes: 3, 8, 15, 24, 35. ¿Cuántos libros leerá en el sexto mes?",
        options: { a: "42", b: "45", c: "48", d: "50" },
        correct: "c"
    },
    {
        question: "79. En una fila de sillas del aula, la altura sigue la secuencia: 40 cm, 45 cm, 55 cm, 70 cm. ¿Cuál será la altura de la quinta silla?",
        options: { a: "80 cm", b: "85 cm", c: "90 cm", d: "95 cm" },
        correct: "c"
    },
    {
        question: "80. El número de estudiantes que aprobaron el examen de matemática en los últimos cinco años sigue la serie: 2, 6, 12, 20, 30. ¿Cuál será el número esperado de aprobados el próximo año?",
        options: { a: "36", b: "40", c: "42", d: "45" },
        correct: "c"
    },
    {
        question: "81. En una clase, los asientos se disponen así: primera fila 2 estudiantes, segunda fila 6, tercera 12, cuarta 20. ¿Cuántos estudiantes habrá en la quinta fila?",
        options: { a: "24", b: "28", c: "30", d: "32" },
        correct: "c"
    },
    {
        question: "82. En un programa de infraestructura, se construyeron aulas así: 5, 9, 15, 23. Según el patrón, ¿cuántas aulas se construirán en el quinto año?",
        options: { a: "31", b: "32", c: "33", d: "34" },
        correct: "c"
    },
    {
        question: "83. En una fila de fichas se repite el patrón: cuadrado, círculo, triángulo, cuadrado, círculo, triángulo, … ¿Qué símbolo ocupa la posición 10?",
        options: { a: "Cuadrado", b: "Círculo", c: "Triángulo", d: "Ninguno" },
        correct: "a"
    },
    {
        question: "84. Serie: 2, 4, 7, 11, 16, … ¿Cuál es el siguiente número?",
        options: { a: "20", b: "21", c: "22", d: "23" },
        correct: "c"
    },
    {
        question: "85. Serie de bloques numerados: 2, 6, 12, 20, __. ¿Cuál es el siguiente número?",
        options: { a: "24", b: "28", c: "30", d: "32" },
        correct: "c"
    },
    {
        question: "86. En una tabla de registro, la cantidad de estudiantes que participan en el proyecto de lectura sigue la serie: 2, 5, 9, 14, 20, … ¿Cuál es el número que corresponde al sexto término?",
        options: { a: "25", b: "27", c: "30", d: "32" },
        correct: "b"
    },
    {
        question: "87. En una serie numérica, cada número se obtiene multiplicando el anterior por 2 y sumándole 1. Si la secuencia comienza con 3, 7, 15, 31, ¿cuál es el siguiente número?",
        options: { a: "61", b: "62", c: "63", d: "64" },
        correct: "c"
    },
    {
        question: "88. En una serie de valores que representa la cantidad de libros que un estudiante lee cada mes: 3, 8, 15, 24, 35. ¿Cuántos libros leerá en el sexto mes?",
        options: { a: "42", b: "45", c: "48", d: "50" },
        correct: "c"
    },
    {
        question: "89. En una fila de sillas del aula, la altura sigue la secuencia: 40 cm, 45 cm, 55 cm, 70 cm. ¿Cuál será la altura de la quinta silla?",
        options: { a: "80 cm", b: "85 cm", c: "90 cm", d: "95 cm" },
        correct: "c"
    },
    {
        question: "90. El número de estudiantes que aprobaron el examen de matemática en los últimos cinco años sigue la serie: 2, 6, 12, 20, 30. ¿Cuál será el número esperado de aprobados el próximo año?",
        options: { a: "36", b: "40", c: "42", d: "45" },
        correct: "c"
    },
    {
        question: "91. En una clase, los asientos se disponen así: primera fila 2 estudiantes, segunda fila 6, tercera 12, cuarta 20. ¿Cuántos estudiantes habrá en la quinta fila?",
        options: { a: "24", b: "28", c: "30", d: "32" },
        correct: "c"
    },
    {
        question: "92. En un programa de infraestructura, se construyeron aulas así: 5, 9, 15, 23. Según el patrón, ¿cuántas aulas se construirán en el quinto año?",
        options: { a: "31", b: "32", c: "33", d: "34" },
        correct: "c"
    },
    {
        question: "93. En una fila de fichas se repite el patrón: cuadrado, círculo, triángulo, cuadrado, círculo, triángulo, … ¿Qué símbolo ocupa la posición 10?",
        options: { a: "Cuadrado", b: "Círculo", c: "Triángulo", d: "Ninguno" },
        correct: "a"
    },
    {
        question: "94. Serie: 2, 4, 7, 11, 16, … ¿Cuál es el siguiente número?",
        options: { a: "20", b: "21", c: "22", d: "23" },
        correct: "c"
    },
    {
        question: "95. Serie de bloques numerados: 2, 6, 12, 20, __. ¿Cuál es el siguiente número?",
        options: { a: "24", b: "28", c: "30", d: "32" },
        correct: "c"
    },
    {
        question: "96. Serie: 3, 6, 11, 18, 27, … ¿Número siguiente?",
        options: { a: "36", b: "38", c: "40", d: "42" },
        correct: "b"
    },
    {
        question: "97. Serie: 5, 9, 17, 33, 65, … ¿Siguiente número?",
        options: { a: "127", b: "128", c: "129", d: "130" },
        correct: "c"
    },
    {
        question: "98. Serie de páginas leídas: 2, 5, 10, 17, 26, … ¿Sexto día?",
        options: { a: "36", b: "37", c: "38", d: "39" },
        correct: "b"
    },
    {
        question: "99. En una escuela se van a empaquetar 48 lápices en paquetes iguales, sin que sobre ninguno. ¿Cuál es la mayor cantidad posible de lápices por paquete?",
        options: { a: "12", b: "16", c: "24", d: "48" },
        correct: "c"
    },
    {
        question: "100. Una maestra dispone 48 fichas para repartir entre 6 grupos, de forma que cada grupo reciba la misma cantidad de fichas y esa cantidad sea múltiplo de 4. ¿Cuántas fichas recibe cada grupo?",
        options: { a: "6", b: "8", c: "12", d: "16" },
        correct: "b"
    },
    {
        question: "101. En una fila se colocan fichas de colores siguiendo el patrón: rojo, azul, verde, rojo, azul, verde, … ¿Cuál será el color de la ficha número 20?",
        options: { a: "Rojo", b: "Azul", c: "Verde", d: "Ninguno" },
        correct: "b"
    },
    {
        question: "102. En una sucesión numérica el primer término es 5 y cada término siguiente se obtiene sumando 4 al anterior. ¿Cuál es el sexto término?",
        options: { a: "20", b: "21", c: "25", d: "29" },
        correct: "c"
    },
    {
        question: "103. En una granja, el número de gallinas es el doble del número de conejos. Si el total de animales es 30, ¿cuántos conejos hay?",
        options: { a: "5", b: "10", c: "15", d: "20" },
        correct: "b"
    },
    {
        question: "104. En un concurso de matemática, se deben formar equipos de tres estudiantes cuya suma de puntuaciones sea al menos 20. Las puntuaciones son: Ana 8, Luis 7, Carla 6, Pedro 5, Marta 4 y José 3. ¿Qué grupo cumple la condición?",
        options: { a: "Luis + Pedro + Marta", b: "Ana + Luis + Carla", c: "Pedro + Marta + José", d: "Carla + Marta + José" },
        correct: "b"
    },
    {
        question: "105. Una biblioteca escolar cuenta con 84 libros que se organizarán en estanterías. Cada estantería debe contener el mismo número de libros, múltiplo de 3 y no más de 12 libros. ¿Cuál es la menor cantidad de estanterías necesaria?",
        options: { a: "7", b: "14", c: "28", d: "21" },
        correct: "a"
    },
    {
        question: "106. En una escuela se organizan equipos de debate de 4 estudiantes. Cada equipo debe tener al menos un estudiante de nivel 3 o 4. Hay 12 estudiantes de nivel 1, 8 de nivel 2, 6 de nivel 3 y 4 de nivel 4. ¿Cuál es el número máximo de equipos que se pueden formar?",
        options: { a: "5", b: "6", c: "7", d: "8" },
        correct: "c"
    },
    {
        question: "107. En la biblioteca hay 48 libros que se deben colocar en filas con el mismo número de libros en cada fila, sin que sobre ninguno. ¿Cuál es la estrategia más adecuada para determinar cuántas filas se pueden formar?",
        options: { a: "Probar divisores de 48", b: "Restar 1 repetidamente", c: "Multiplicar por 2", d: "Dividir por 5" },
        correct: "a"
    },
    {
        question: "108. La cantidad de estudiantes en las clases se incrementa: clase 1 → 12, clase 2 → 15, clase 3 → 18, clase 4 → 21. ¿Cuántos alumnos habrá en la clase 5?",
        options: { a: "22", b: "23", c: "24", d: "25" },
        correct: "c"
    },
    {
        question: "109. Precios de materiales: 120, 85, 150, 95, 130 bolivianos. ¿Cuál es la mejor estrategia para identificar rápidamente el precio más bajo?",
        options: { a: "Multiplicar todos los precios", b: "Sumar todos los precios", c: "Ordenar de menor a mayor", d: "Dividir por 2 cada precio" },
        correct: "c"
    },
    {
        question: "110. Secuencia: cada término se obtiene multiplicando el anterior por 2 y sumando 1. Primer término = 3. ¿Cuál es el quinto término?",
        options: { a: "31", b: "32", c: "63", d: "64" },
        correct: "c"
    },
    {
        question: "111. Serie: 3, 8, 15, 24, 35, … ¿Cuál es el siguiente número?",
        options: { a: "46", b: "47", c: "48", d: "49" },
        correct: "c"
    },
    {
        question: "112. Serie: 2, 6, 12, 20, … Cada término es el producto de un número por su sucesor. ¿Cuál es el próximo número?",
        options: { a: "24", b: "28", c: "30", d: "32" },
        correct: "c"
    },
    {
        question: "113. Se van a colocar 96 sillas en filas iguales. Se requieren al menos 8 filas. ¿Cuál es la mayor cantidad posible de sillas por fila?",
        options: { a: "10", b: "12", c: "16", d: "24" },
        correct: "b"
    },
    {
        question: "114. Una escuela tiene 48 alumnos que deben ser divididos en grupos idénticos, de manera que el número total de grupos sea un cuadrado perfecto. ¿Cuál es la mayor cantidad posible de grupos?",
        options: { a: "4", b: "9", c: "16", d: "25" },
        correct: "c"
    },
    {
        question: "115. Serie: primer término 3, cada término se forma sumando al anterior el siguiente número impar (1, 3, 5, 7, …). ¿Cuál es el quinto término?",
        options: { a: "17", b: "18", c: "19", d: "20" },
        correct: "c"
    },
    {
        question: "116. Se deben asignar 5 docentes diferentes a 5 salones, uno por salón. ¿Qué método de razonamiento lógico-matemático se emplea para determinar cuántas asignaciones posibles existen?",
        options: { a: "Principio de adición", b: "Principio de multiplicación", c: "Prueba y error", d: "Inducción" },
        correct: "b"
    },
    {
        question: "117. Si un estudiante aprueba la prueba, entonces estudió al menos 3 horas. Carlos estudió 4 horas. ¿Qué se puede afirmar con certeza?",
        options: { a: "Carlos aprobó", b: "Carlos no aprobó", c: "Si Carlos aprobó, estudió al menos 3 horas", d: "Carlos aprobó y estudió 4 horas" },
        correct: "c"
    },
    {
        question: "118. Determinar el mayor número entero que divide exactamente a 84, 126 y 210. ¿Cuál es el procedimiento más adecuado?",
        options: { a: "Probar divisores aleatorios", b: "Sumar los números y dividir por 3", c: "Usar el algoritmo de Euclides", d: "Multiplicar los números" },
        correct: "c"
    },
    {
        question: "119. En una fila de espera: Carlos 1º, José detrás de Carlos, Luis detrás de José. ¿En qué puesto está Luis?",
        options: { a: "2º", b: "3º", c: "4º", d: "5º" },
        correct: "b"
    },
    {
        question: "120. En una fila de cinco asientos: Sofia, Bruno, Carla, Diego y Elena. Condiciones: Sofia no está en un extremo; Bruno está a la izquierda de Carla; Diego en el tercer asiento; Elena no está al lado de Sofia. ¿Cuál afirmación es correcta?",
        options: { a: "Carla ocupa el quinto asiento", b: "Bruno ocupa el primer asiento", c: "Elena ocupa el cuarto asiento", d: "Sofia ocupa el segundo asiento" },
        correct: "d"
    },
    {
        question: "121. Para saber cuántos grupos iguales de 6 tarjetas pueden formarse a partir de un total de 84 tarjetas sin que sobre ninguna, ¿qué paso inicial es el más adecuado?",
        options: { a: "Restar 6 repetidamente hasta llegar a 0", b: "Dividir 84 ÷ 6", c: "Sumar 6 hasta llegar a 84", d: "Multiplicar 6 × 14" },
        correct: "b"
    },
    {
        question: "122. En una escuela se afirma que: 1) Todos los libros son objetos y 2) Todos los objetos son cosas. ¿Cuál afirmación es necesariamente verdadera?",
        options: { a: "Algunos objetos son libros", b: "Todos los objetos son libros", c: "Todos los libros son cosas", d: "Ningún libro es cosa" },
        correct: "c"
    },
    {
        question: "123. Se organizan 84 libros en estanterías con al menos 6 libros por estantería. ¿Cuál es el mayor número posible de estanterías?",
        options: { a: "12", b: "14", c: "15", d: "16" },
        correct: "b"
    },
    {
        question: "124. En una tabla, los valores de la columna B dependen de A siguiendo un patrón lineal. Si A = 11, ¿cuál es B?",
        options: { a: "24", b: "25", c: "26", d: "27" },
        correct: "c"
    },
    {
        question: "125. La cantidad de bloques por fila sigue el patrón 2, 5, 9, 14, … ¿Cuántos bloques hay en la quinta fila?",
        options: { a: "18", b: "19", c: "20", d: "21" },
        correct: "c"
    },
    {
        question: "126. En una clase de 5° grado: Todos los estudiantes que aprueban tienen ≥80% de asistencia. María aprobó. Carlos tiene 78% de asistencia. ¿Qué se deduce?",
        options: { a: "María tiene al menos 80% de asistencia", b: "Carlos aprobó", c: "Todos con 80% aprueban", d: "María no aprobó" },
        correct: "a"
    },
    {
        question: "127. Tres docentes supervisan un examen en dos turnos con condiciones: 1) Sofia mañana → Bruno tarde, 2) Carla no comparte turno con Bruno, 3) Exactamente dos en la mañana. ¿Cuál es correcta?",
        options: { a: "Sofia mañana, Bruno tarde, Carla mañana", b: "Sofia tarde, Bruno mañana, Carla mañana", c: "Sofia mañana, Bruno mañana, Carla tarde", d: "Sofia tarde, Bruno tarde, Carla mañana" },
        correct: "a"
    },
    {
        question: "128. Una maestra reparte 12 alumnos en tres grupos con número distinto de estudiantes y sin números consecutivos. ¿Cuál combinación cumple las condiciones?",
        options: { a: "5,4,3", b: "7,4,1", c: "8,2,2", d: "6,3,3" },
        correct: "b"
    },
    {
        question: "129. En una biblioteca hay 210 libros: A de 4 volúmenes, B de 3 volúmenes, C de 2 volúmenes. A es triple que C. ¿Cuántos libros son B?",
        options: { a: "30", b: "45", c: "60", d: "135" },
        correct: "a"
    },
    {
        question: "130. Se reparten 84 lápices entre 5 aulas, mínimo 10 por aula y minimizar la diferencia entre la mayor y menor cantidad. ¿Cuántos recibe la aula con más lápices?",
        options: { a: "16", b: "17", c: "18", d: "19" },
        correct: "b"
    },
    {
        question: "131. Club de ciencias: todos >80 en matemática. Carlos participa. María no participa. ¿Qué se deduce?",
        options: { a: "Carlos tiene calificación >80", b: "María tiene calificación >80", c: "Todos tienen calificación >80", d: "Nadie tiene calificación >80" },
        correct: "a"
    },
    {
        question: "132. Todos los profesores tienen título universitario. María es profesora de historia. ¿Qué se deduce necesariamente?",
        options: { a: "María tiene título universitario", b: "María no tiene título", c: "Todos los estudiantes tienen título", d: "María no es profesora" },
        correct: "a"
    },
    {
        question: "133. En un jardín rectangular, el ancho es x metros y el largo es (x + 3) metros. Si el perímetro total es de 46 metros, ¿cuál es el largo del jardín?",
        options: { a: "10 m", b: "13 m", c: "15 m", d: "16 m" },
        correct: "b"
    },
    {
        question: "134. Se sabe que: 1) Si un docente usa recursos digitales, integra tecnología. 2) Todos los docentes que integran tecnología logran mayor compromiso estudiantil. 3) Algunos docentes que usan recursos digitales son novatos. ¿Qué conclusión es válida?",
        options: { a: "Todos los docentes novatos logran mayor compromiso", b: "Algunos docentes novatos logran mayor compromiso", c: "Ningún docente novato logra mayor compromiso", d: "Todos los docentes usan recursos digitales" },
        correct: "b"
    },
    {
        question: "135. Un maestro tiene tres cajas: A con el doble de bolitas que B, C con 5 bolitas menos que A. Si hay 35 bolitas en total, ¿cuántas bolitas tiene la caja B?",
        options: { a: "5", b: "8", c: "10", d: "12" },
        correct: "b"
    },
    {
        question: "136. En baloncesto, los puntos por cuarto siguen: 12, 17, 23, 30. ¿Cuántos puntos se anotarán en el quinto cuarto si continúa el patrón?",
        options: { a: "35", b: "36", c: "38", d: "40" },
        correct: "c"
    },
    {
        question: "137. Una maestra reparte 3 paquetes de lápices a cada uno de 5 estudiantes. Si se usan 60 lápices en total, ¿cuántos lápices hay en cada paquete?",
        options: { a: "3", b: "4", c: "5", d: "6" },
        correct: "b"
    },
    {
        question: "138. En una competencia de lógica, la puntuación acumulada es: 3, 7, 15, 31. ¿Cuál será la puntuación después de la quinta ronda?",
        options: { a: "51", b: "55", c: "63", d: "64" },
        correct: "c"
    },
    {
        question: "139. Se deben sentar 156 alumnos en filas y columnas formando un rectángulo completo. El número de filas debe ser mayor que el de columnas y la diferencia mínima. ¿Cuál es la distribución correcta?",
        options: { a: "12 filas × 13 columnas", b: "13 filas × 12 columnas", c: "6 filas × 26 columnas", d: "26 filas × 6 columnas" },
        correct: "b"
    },
    {
        question: "140. Se dispone de 5 horas para actividades: arte (2 h), ciencias (3 h), teatro (1 h). ¿Cuál combinación es coherente?",
        options: { a: "Arte + Ciencias", b: "Arte + Teatro", c: "Ciencias + Teatro", d: "Todas las actividades juntas" },
        correct: "a"
    },
    {
        question: "141. Tres actividades: Lectura, Matemática, Educación Física. Condiciones: Lectura antes de Educación Física; Matemática no puede ser primera. ¿Cuál orden cumple ambas condiciones?",
        options: { a: "Lectura – Matemática – Educación Física", b: "Matemática – Lectura – Educación Física", c: "Lectura – Educación Física – Matemática", d: "Educación Física – Lectura – Matemática" },
        correct: "a"
    },
    {
        question: "142. Tres grupos (A, B, C) para excursión: cada grupo entre 10 y 15 estudiantes. A tiene 4 menos que B; C igual que A. ¿Cantidad mínima total de estudiantes?",
        options: { a: "30", b: "32", c: "34", d: "36" },
        correct: "c"
    },
    {
        question: "143. Serie de números de identificación: 2, 6, 12, 20, … ¿Cuál es el siguiente número si sigue el patrón?",
        options: { a: "28", b: "30", c: "32", d: "34" },
        correct: "b"
    },
    {
        question: "144. Premisas: 1) Si clase >30 estudiantes → necesita asistencia. 2) Matemática: 32 estudiantes. 3) Historia: <30 estudiantes. ¿Qué se deduce?",
        options: { a: "Profesor de Historia necesita asistencia", b: "Profesor de Matemática necesita asistencia", c: "Profesor de Historia no necesita asistencia", d: "Ninguna afirmación es válida" },
        correct: "b"
    },
    {
        question: "145. Si un número es múltiplo de 6, entonces es divisible por 3. Se sabe que 84 es múltiplo de 6. ¿Cuál afirmación es necesariamente verdadera?",
        options: { a: "84 no es divisible por 3", b: "84 es divisible por 3", c: "84 es primo", d: "84 es múltiplo de 5" },
        correct: "b"
    },
    {
        question: "146. Reglas: 1) Si docente usa pizarra digital → clase en la mañana. 2) Clase no es en la mañana. ¿Qué se deduce?",
        options: { a: "Docente usa pizarra digital", b: "Docente no usa pizarra digital", c: "Clase se programa en la tarde", d: "Nada se puede deducir" },
        correct: "b"
    },
    {
        question: "147. Luis resuelve 2(x3) = 8 como: 2x3=8 → 2x=11 → x=5.5. ¿Dónde está el error?",
        options: { a: "Paso 1", b: "Paso 2", c: "Paso 3", d: "No hay error" },
        correct: "a"
    },
    {
        question: "148. Presupuesto: libros = 2 × equipamiento laboratorio. Suma = 9000 dólares. ¿Cuánto se destina a libros?",
        options: { a: "$3,000", b: "$4,500", c: "$6,000", d: "$9,000" },
        correct: "c"
    },
    {
        question: "149. 48 estudiantes deben formar grupos de 3 a 5 personas. ¿Cuál es el número máximo de grupos posibles?",
        options: { a: "9", b: "12", c: "15", d: "16" },
        correct: "d"
    },
    {
        question: "150. Un caballo de ajedrez inicia en a1. ¿Número mínimo de movimientos para llegar a h8?",
        options: { a: "5", b: "6", c: "7", d: "8" },
        correct: "b"
    },
    {
        question: "151. En una escuela se registran los estudiantes de cuarto, quinto y sexto grado: 28, 35 y 42 respectivamente. ¿Cuál afirmación es correcta?",
        options: { a: "Todos los grados tienen la misma cantidad de estudiantes", b: "Quinto grado tiene 35 estudiantes", c: "Cuarto grado tiene más que quinto", d: "Sexto grado tiene menos que cuarto" },
        correct: "b"
    },
    {
        question: "152. Una profesora reparte 48 lápices equitativamente entre 6 grupos. ¿Qué operación indica correctamente cuántos lápices recibe cada grupo?",
        options: { a: "48 × 6", b: "48 ÷ 6", c: "48 + 6", d: "48 − 6" },
        correct: "b"
    },
    {
        question: "153. Un estudiante resuelve 3x − 5 = 16 y al verificar escribe 3·7 − 5 = 17. ¿Dónde está el error?",
        options: { a: "En la suma inicial", b: "En la división", c: "En la verificación final", d: "No hay error" },
        correct: "c"
    },
    {
        question: "154. Si: 1) Clase con proyecto → todos entregan tarea, 2) No todos entregaron tarea, 3) Hay proyecto o examen final, ¿qué es necesariamente verdadero?",
        options: { a: "Hay proyecto", b: "Todos entregaron tarea", c: "Clase tiene examen final", d: "Nada se puede deducir" },
        correct: "c"
    },
    {
        question: "155. Tres actividades A, B, C se realizan lunes, miércoles y viernes. A no es lunes, B antes que C y C no es miércoles. ¿Qué actividad es el miércoles?",
        options: { a: "B", b: "A", c: "C", d: "No se puede determinar" },
        correct: "b"
    },
    {
        question: "156. Concurso de matemáticas: cada clase ≥20 alumnos, total 180, clase 5 no participa, clase 7 tiene 25 alumnos. ¿Qué se deduce?",
        options: { a: "Clase 5 aportó 25 alumnos", b: "Clase 7 aportó 25 alumnos", c: "Todas las clases tienen 20 alumnos", d: "Clase 7 no participó" },
        correct: "b"
    },
    {
        question: "157. En un huerto hay 4 filas con 9 plantas cada una. Se retiran 3 plantas por fila. ¿Cuántas plantas quedan?",
        options: { a: "12", b: "24", c: "27", d: "36" },
        correct: "b"
    },
    {
        question: "158. Horario de tres materias: Ciencias antes del almuerzo, Arte después, Matemática entre ambas. ¿Qué es necesariamente verdadero?",
        options: { a: "Ciencias después de Matemática", b: "Arte antes de Matemática", c: "Arte después de Matemática", d: "Matemática antes de Ciencias" },
        correct: "c"
    },
    {
        question: "159. Todos los profesores de matemáticas >30 años, ningún mayor de 45 enseña física, Carlos es profesor de matemáticas. ¿Qué se deduce?",
        options: { a: "Carlos enseña física", b: "Carlos tiene <30 años", c: "Carlos tiene entre 30 y 45 años", d: "Carlos tiene >45 años" },
        correct: "c"
    },
    {
        question: "160. Tres aulas A, B, C suman 75 estudiantes. B tiene 30, B > C, A ≠ 20, números enteros distintos. ¿Distribución correcta?",
        options: { a: "A=30, B=25, C=20", b: "A=25, B=30, C=20", c: "A=20, B=30, C=25", d: "A=25, B=20, C=30" },
        correct: "b"
    },
    {
        question: "161. Tres equipos Alpha, Beta y Gamma suman 36 estudiantes. Gamma tiene el doble que Beta. ¿Qué es necesariamente verdadero?",
        options: { a: "Beta tiene menos de 4 estudiantes", b: "Alpha tiene más de 20", c: "Gamma tiene al menos 8 estudiantes", d: "Gamma tiene menos que Beta" },
        correct: "c"
    },
    {
        question: "162. Competencia: X ganó Primera ronda. Segunda ronda ganó diferente equipo, ganador de Final = ganador Segunda ronda. ¿Qué es necesariamente verdadero?",
        options: { a: "X ganó la Final", b: "X no ganó la Final", c: "Y ganó Primera ronda", d: "Z ganó Segunda ronda" },
        correct: "b"
    },
    {
        question: "163. Alumno divide 84 ÷ 7 descomponiendo 84 = 70 + 14, divide cada parte y suma los cocientes. ¿Qué se afirma sobre el procedimiento?",
        options: { a: "Es consistente y correcto", b: "Es inconsistente pero coincidió el resultado", c: "Es totalmente incorrecto", d: "Divide incorrectamente el divisor" },
        correct: "b"
    },
    {
        question: "164. Dos estudiantes resuelven 3x − 5 = 16. Primero: x = 7, Segundo: x ≈ 3,67. ¿Cuál es consistente?",
        options: { a: "Ambos son consistentes", b: "Ninguno es consistente", c: "Primer estudiante", d: "Segundo estudiante" },
        correct: "c"
    },
    {
        question: "165. María resuelve 2x + 3y = 13, 4x − y = 5 usando combinación de ecuaciones. Obtiene (2,3). ¿Qué se afirma sobre su procedimiento?",
        options: { a: "Incorrecto", b: "Parcialmente correcto", c: "Correcto y consistente", d: "Solución no satisface el sistema" },
        correct: "c"
    },
    {
        question: "166. La suma de dos números es 48; el mayor es el doble del menor. Estudiante obtiene 16 y 32. ¿Qué se afirma?",
        options: { a: "Procedimiento incorrecto", b: "Solución correcta y procedimiento lógico", c: "Solución incorrecta", d: "Faltan datos" },
        correct: "b"
    },
    {
        question: "167. Resuelven 3x − 7 = 2x + 5: x − 7 = 5 → x = 12. ¿Qué se afirma sobre el procedimiento?",
        options: { a: "Incorrecto", b: "Correcto y consistente", c: "Incorrecto pero resultado correcto", d: "Falta verificar" },
        correct: "b"
    },
    {
        question: "168. María resuelve 3x + 5 = 20 restando 5 y dividiendo entre 3. ¿Qué se afirma sobre su procedimiento?",
        options: { a: "Incorrecto", b: "Incorrecto pero resultado correcto", c: "Correcto y conduce a x=5", d: "No se puede determinar" },
        correct: "c"
    },
    {
        question: "169. Escuela con 5 clases de 24 estudiantes. Cada estudiante recibe 2 cuadernos. ¿Cuántos cuadernos se necesitan?",
        options: { a: "120", b: "240", c: "48", d: "60" },
        correct: "b"
    },
    {
        question: "170. Reglas: 1) Todas las clases de matemática obligatorias, 2) Solo aprueba matemática → puede cursar Física, 3) Carolina está en Física. ¿Qué es necesariamente verdadero?",
        options: { a: "Carolina aprobó matemática", b: "Carolina no aprobó matemática", c: "Carolina cursa otro año", d: "Carolina reprobó Física" },
        correct: "a"
    },
    {
        question: "171. Número se incrementa en 8 y se divide entre 4 = 5. Plantea (x+8)/4=5, multiplica ambos lados: x+8=5. ¿Dónde está el error?",
        options: { a: "Planteamiento de la ecuación", b: "Multiplicación incorrecta", c: "Sustracción final", d: "No hay error" },
        correct: "b"
    },
    {
        question: "172. Resolver 3 × (4 + 2) – 5. ¿Cuál es el procedimiento correcto y resultado final?",
        options: { a: "3 × 4 + 2 – 5 = 9", b: "(3 × 4) + 2 – 5 = 9", c: "3 × (4 + 2) – 5 = 13", d: "3 × 4 + 2 × 5 = 18" },
        correct: "c"
    },
    {
    question: "173. Para resolver la ecuación 3x − 7 = 2, ¿cuál es el procedimiento correcto para obtener la solución?",
    options: { a: "Restar 2 a ambos lados y luego multiplicar por 3", b: "Sumar 7 a ambos lados y luego dividir entre 3", c: "Dividir entre 3 y luego sumar 7", d: "Sumar 2 a ambos lados y restar 7" },
    correct: "b"
    },
    {
        question: "174. Carolina intenta resolver 3x − 7 = 2(x + 4) y obtiene x = 1. ¿En qué paso cometió un error?",
        options: { a: "Paso 1: Expandir 2(x+4) = 2x+8", b: "Paso 2: Agrupar términos como 3x − 2x = 8 − 7", c: "Paso 3: Concluir x = 1", d: "Paso 4: Verificar sustituyendo x=1" },
        correct: "b"
    },
    {
        question: "175. En una fila de cinco cajones con bolas rojas y azules, según las condiciones dadas, ¿cuál afirmación es necesariamente verdadera?",
        options: { a: "El cajón 2 contiene una bola azul", b: "El cajón 4 contiene una bola roja", c: "El cajón 3 contiene una bola azul", d: "El cajón 5 contiene una bola roja" },
        correct: "b"
    },
    {
        question: "176. María es miembro del club de robótica y todas las personas del club estudian Ciencias, que garantiza aprobar el examen final. ¿Qué afirmación es necesariamente verdadera?",
        options: { a: "María no estudia Ciencias", b: "María reprueba el examen de Ciencias", c: "María aprueba el examen final de Ciencias", d: "María no pertenece al club de robótica" },
        correct: "c"
    },
    {
        question: "177. Resolver 3x − 7 = 2x + 5. ¿Cuál procedimiento es consistente para obtener la solución?",
        options: { a: "Restar 2x, luego restar 7", b: "Restar 2x, luego sumar 7", c: "Sumar 7, luego restar 12", d: "Multiplicar por 2 y dividir por 3" },
        correct: "b"
    },
    {
        question: "178. Resolver 4x − 5 = 3x + 7. ¿Qué paso no mantiene la consistencia del procedimiento?",
        options: { a: "Restar 3x a ambos lados", b: "Sumar 5 a ambos lados", c: "Dividir por 1", d: "Multiplicar ambos lados por 2" },
        correct: "d"
    },
    {
        question: "179. Si la clase de matemática se imparte en la mañana implica que Ciencias es en la tarde, y Ciencias no es en la tarde, ¿cuándo se imparte Matemática?",
        options: { a: "En la mañana", b: "En la tarde", c: "En la mañana o tarde", d: "No se imparte Matemática" },
        correct: "b"
    },
    {
        question: "180. Resolver 4(2x − 3) = 3x + 9 siguiendo los pasos dados. ¿Cuál afirmación es correcta?",
        options: { a: "x = 4.2 verifica la ecuación", b: "x = 4.2 es incorrecto", c: "Se debe dividir por 4 primero", d: "Resta de 3x está mal" },
        correct: "a"
    },
    {
        question: "181. Resolver 3x − 7 = 2x + 5 con los pasos: restar 2x, sumar 7, dividir entre 2. ¿Qué paso es incorrecto?",
        options: { a: "Restar 2x", b: "Sumar 7", c: "Dividir entre 2", d: "Verificar sustituyendo" },
        correct: "c"
    },
    {
        question: "182. En un proyecto con grupos A, B y C y 34 estudiantes, si A = 2·B y C = A+4, ¿cuántos estudiantes tiene el grupo B?",
        options: { a: "4", b: "5", c: "6", d: "7" },
        correct: "c"
    },
    {
        question: "183. Según las reglas de asignación de aulas (ciencias en aula par, múltiplos de 3 = matemática, ninguna aula puede ser ambas), ¿qué afirmación es necesariamente verdadera?",
        options: { a: "El aula 4 es de ciencias", b: "El aula 6 no puede ser de ciencias", c: "El aula 12 es de ciencias", d: "El aula 9 es de ciencias" },
        correct: "b"
    },
    {
        question: "184. Si aprobar Matemática implica aprobar Ciencia, y aprobar Ciencia implica ser elegible para robótica, y Juan no es elegible, ¿qué se deduce?",
        options: { a: "Juan aprueba Matemática", b: "Juan aprueba Ciencia", c: "Juan no aprueba Matemática", d: "Juan es elegible para robótica" },
        correct: "c"
    },
    {
        question: "185. Carlos resuelve 3x − 2 = 7 sumando 2 y luego dividiendo entre 3, obteniendo x = 3. ¿Cuál afirmación indica consistencia?",
        options: { a: "El procedimiento no verifica la ecuación", b: "x = 3 satisface la ecuación original", c: "Se debe restar 2 primero", d: "Se debe multiplicar por 3 al final" },
        correct: "b"
    },
    {
        question: "186. María resuelve 2x − 4 = 10 sumando 4 y dividiendo entre 2, obteniendo x = 7 y verifica la solución. ¿Qué respuesta coincide?",
        options: { a: "x = 6", b: "x = 7", c: "x = 14", d: "x = 10" },
        correct: "b"
    },
    {
        question: "187. Se deben organizar turnos de química, biología y física según las condiciones dadas. ¿Qué secuencia es posible?",
        options: { a: "Física – Química – Biología", b: "Química – Biología – Física", c: "Biología – Química – Física", d: "Química – Física – Biología" },
        correct: "b"
    },
    {
        question: "188. Encontrar el menor número entero n tal que 7n al dividirse entre 5 deje residuo 3.",
        options: { a: "3", b: "4", c: "5", d: "6" },
        correct: "b"
    },
    {
        question: "189. En una serie donde cada movimiento a partir del tercero es la suma de los dos anteriores, si los dos primeros duran 7 s y 10 s, ¿cuánto dura el quinto movimiento?",
        options: { a: "27 s", b: "34 s", c: "44 s", d: "40 s" },
        correct: "c"
    },
    {
        question: "190. 120 estudiantes presentan un examen y el número de aprobados es el doble de reprobados. ¿Cuántos aprobaron?",
        options: { a: "40", b: "60", c: "80", d: "90" },
        correct: "c"
    },
    {
        question: "191. Resolver 2x − 5 = 9 sumando 5 y dividiendo entre 2. ¿Qué describe la consistencia del procedimiento?",
        options: { a: "El procedimiento es incorrecto", b: "El procedimiento es consistente y x=7 satisface la ecuación", c: "División por 2 es incorrecta", d: "No se puede verificar sustituyendo" },
        correct: "b"
    },
    {
        question: "192. Resolver 2x + 3 = 11 restando 3 y dividiendo entre 2, luego verificando. ¿Qué afirmación es correcta?",
        options: { a: "x = 4 no satisface la ecuación", b: "x = 4 es consistente con la ecuación", c: "División entre 2 está mal hecha", d: "La solución no es única" },
        correct: "b"
    },
    {
        question: "193. Resolver 2x² − 8x + 6 = 0 por completar el cuadrado. ¿Cuál afirmación describe correctamente la consistencia del procedimiento y las soluciones obtenidas?",
        options: { a: "El procedimiento es incorrecto y las soluciones son x = 1 y x = 3", b: "El procedimiento es consistente y las soluciones son x = 1 y x = 3", c: "El procedimiento es consistente pero solo x = 1 es solución", d: "El procedimiento es incorrecto pero las soluciones son x = 1 y x = 3" },
        correct: "b"
    },
    {
        question: "194. Resolver 3x − 7 = 2x + 5 con los pasos: restar 2x, sumar 7, dividir entre 1. ¿Cuál afirmación describe la consistencia del procedimiento?",
        options: { a: "El procedimiento es inconsistente y x = 12 es incorrecto", b: "El procedimiento es consistente y x = 12 satisface la ecuación", c: "Dividir entre 1 invalida la solución", d: "Sumar 7 es incorrecto" },
        correct: "b"
    },
    {
        question: "195. Resolver (x+4)/(x‑1) = 2. El estudiante multiplica por (x‑1), distribuye, resta x y suma 2, obteniendo x = 6. ¿Qué afirmación es correcta?",
        options: { a: "La solución x = 6 es incorrecta", b: "La solución x = 6 es consistente y cumple el dominio", c: "El paso de multiplicar por (x‑1) es inválido", d: "El estudiante ignoró el valor excluido x = 6" },
        correct: "b"
    },
    {
        question: "196. 144 estudiantes se dividen en grupos de 6, luego cada grupo en 3 subgrupos, y finalmente 4 subgrupos forman una unidad. ¿Cuántos estudiantes hay por unidad?",
        options: { a: "6", b: "8", c: "12", d: "24" },
        correct: "b"
    },
    {
        question: "197. En una clase de 28 alumnos se forman todas las parejas posibles sin repetir. El docente multiplica 28 × 27 ÷ 2 = 378. ¿El procedimiento es consistente?",
        options: { a: "Sí, corresponde a la combinación C(28,2)", b: "No, se debe dividir entre 3", c: "No, el resultado debería ser 756", d: "Sí, pero el orden no importa" },
        correct: "a"
    },
    {
        question: "198. Resolver 2x² − 8x + 6 = 0 factorizando x² − 4x + 3 = 0 como (x−1)(x−3) = 0. Orlando afirma que solo x=1 satisface la ecuación original. ¿Qué afirmación es correcta?",
        options: { a: "El procedimiento es incorrecto y x=1 es la única solución", b: "El procedimiento es consistente y ambas soluciones x=1 y x=3 son correctas", c: "El procedimiento es consistente pero solo x=1 es correcto", d: "El procedimiento es incorrecto y ninguna solución es válida" },
        correct: "b"
    },
    {
        question: "199. Una caja tiene 18 lápices; los rojos son el doble que los azules. ¿Cuántos lápices azules hay?",
        options: { a: "4", b: "5", c: "6", d: "12" },
        correct: "c"
    },
    {
        question: "200. Miguel compra 5 paquetes de 8 galletas y reparte entre 4 amigos. ¿Cuántas galletas recibe cada amigo?",
        options: { a: "8", b: "10", c: "12", d: "15" },
        correct: "b"
    },
    {
        question: "201. La escuela compra 12 paquetes de 8 lápices cada uno. ¿Cuántos lápices tiene en total?",
        options: { a: "80", b: "90", c: "96", d: "100" },
        correct: "c"
    },
    {
        question: "202. Cada puesto de feria vende 12 boletos. Se vendieron 144 boletos en total. ¿Cuántos puestos participaron?",
        options: { a: "10", b: "12", c: "14", d: "16" },
        correct: "b"
    },
    {
        question: "203. En una granja hay 34 animales (gallinas y ovejas) y 98 patas. ¿Cuántas ovejas hay?",
        options: { a: "15", b: "16", c: "17", d: "18" },
        correct: "a"
    },
    {
        question: "204. Formar equipos de fútbol de 5 jugadores con 48 estudiantes. ¿Cuántos equipos completos se pueden formar?",
        options: { a: "8", b: "9", c: "10", d: "11" },
        correct: "b"
    },
    {
        question: "205. Cada paquete de cuadernos tiene 8 unidades, la escuela necesita 56 cuadernos. ¿Cuántos paquetes se deben comprar?",
        options: { a: "6", b: "7", c: "8", d: "9" },
        correct: "b"
    },
    {
        question: "206. Repartir 48 tomates en 6 cestas. ¿Cuántos tomates por cesta?",
        options: { a: "6", b: "7", c: "8", d: "9" },
        correct: "c"
    },
    {
        question: "207. Víctor gasta 21 bolivianos comprando el doble de cuadernos que lápices. Cada cuaderno 3 Bs y lápiz 1 Bs. ¿Cuántos cuadernos compró?",
        options: { a: "3", b: "4", c: "5", d: "6" },
        correct: "d"
    },
    {
        question: "208. 30 estudiantes necesitan 3 cuadernos cada uno. Paquetes de 5 cuadernos. ¿Cuántos paquetes se requieren?",
        options: { a: "15", b: "16", c: "18", d: "20" },
        correct: "c"
    },
    {
        question: "209. 48 botellas de agua repartidas entre 8 grupos de estudiantes. ¿Cuántas botellas recibe cada grupo?",
        options: { a: "5", b: "6", c: "7", d: "8" },
        correct: "b"
    },
    {
        question: "210. 240 cuadernos repartidos equitativamente entre 8 aulas. ¿Cuántos cuadernos por aula?",
        options: { a: "25", b: "30", c: "35", d: "40" },
        correct: "b"
    },
    {
        question: "211. 40 libros en 5 estanterías. ¿Cuántos libros por estantería?",
        options: { a: "6", b: "7", c: "8", d: "9" },
        correct: "c"
    },
    {
        question: "212. Comprar 3 paquetes de 12 cuadernos y 4 paquetes de 15 cuadernos. ¿Cuántos cuadernos en total?",
        options: { a: "90", b: "96", c: "100", d: "102" },
        correct: "b"
    },
    {
        question: "213. Cada puesto vende 8 manzanas, hay 5 puestos y se venden 30 manzanas. ¿Cuántas manzanas quedan sin vender?",
        options: { a: "8", b: "9", c: "10", d: "12" },
        correct: "c"
    },
    {
        question: "214. María tiene 15 Bs, cada cuaderno cuesta 2 Bs y cada lápiz 0,5 Bs. Compra 4 cuadernos. ¿Cuántos lápices puede adquirir?",
        options: { a: "12", b: "13", c: "14", d: "15" },
        correct: "c"
    },
    {
        question: "215. Formar 4 equipos de fútbol con 3 delanteros por equipo. ¿Cuántos delanteros en total?",
        options: { a: "10", b: "11", c: "12", d: "13" },
        correct: "c"
    },
    {
        question: "216. Compra 3 paquetes idénticos de marcadores para un total de 84. ¿Cuántos marcadores por paquete?",
        options: { a: "27", b: "28", c: "29", d: "30" },
        correct: "b"
    },
    {
        question: "217. Jorge compra 3 paquetes idénticos de semillas. Reparte 45 semillas a 4 amigos y le quedan 15. ¿Cuántas semillas por paquete?",
        options: { a: "60", b: "65", c: "70", d: "75" },
        correct: "b"
    },
    {
        question: "218. 84 libros repartidos en 3 estanterías. ¿Cuántos libros por estantería?",
        options: { a: "26", b: "27", c: "28", d: "29" },
        correct: "c"
    },
    {
        question: "219. Repartir 360 libros equitativamente entre 5 aulas. ¿Cuántos libros por aula?",
        options: { a: "70", b: "72", c: "75", d: "80" },
        correct: "b"
    },
    {
        question: "220. 48 estudiantes en excursión. Autobuses con capacidad de 8. ¿Cuántos autobuses se necesitan?",
        options: { a: "5", b: "6", c: "7", d: "8" },
        correct: "b"
    },
    {
        question: "221. En una feria escolar, cada estudiante compra una pulsera de $12. Si 5 estudiantes compran juntas con 10% de descuento, ¿cuánto pagan en total?",
        options: { a: "$60", b: "$54", c: "$50", d: "$48" },
        correct: "b"
    },
    {
        question: "222. Una escuela compra 48 cuadernos. Cada paquete tiene 12 cuadernos y cuesta $18. ¿Cuál es el gasto mínimo?",
        options: { a: "$48", b: "$54", c: "$72", d: "$60" },
        correct: "c"
    },
    {
        question: "223. Una biblioteca tiene 180 libros. Cada estantería puede albergar 15 libros. ¿Cuántas estanterías completas se necesitan?",
        options: { a: "10", b: "12", c: "15", d: "18" },
        correct: "b"
    },
    {
        question: "224. Una escuela tiene 48 cuadernos y 6 clases. ¿Cuántos cuadernos recibe cada clase?",
        options: { a: "6", b: "8", c: "12", d: "9" },
        correct: "b"
    },
    {
        question: "225. En una clase de 20 estudiantes, la suma de calificaciones fue 1560. ¿Cuál es el promedio?",
        options: { a: "75", b: "76", c: "78", d: "80" },
        correct: "c"
    },
    {
        question: "226. Una clase necesita 86 lápices. Los paquetes tienen entre 8 y 12 lápices. ¿Número mínimo de paquetes?",
        options: { a: "7", b: "8", c: "9", d: "10" },
        correct: "b"
    },
    {
        question: "227. Venta de boletos: primer día x, cada día 10 más. Total 480 boletos en 5 días. ¿Cuántos se vendieron el tercer día?",
        options: { a: "86", b: "90", c: "96", d: "100" },
        correct: "c"
    },
    {
        question: "228. Calificaciones: 85, 78, 90, 72, 73. Profesor anuncia promedio 78. ¿Qué afirmación es correcta?",
        options: { a: "El promedio es 78, coincide con el cálculo", b: "El promedio es 79", c: "El promedio es 80", d: "No se puede calcular" },
        correct: "a"
    },
    {
        question: "229. Maestra compra 100 lápices para 30 estudiantes, dando 3 a cada uno. ¿Cuántos lápices quedan?",
        options: { a: "5", b: "10", c: "15", d: "20" },
        correct: "b"
    },
    {
        question: "230. Luis compra 3 paquetes de 8 bolígrafos. Registra 24 bolígrafos. ¿Es coherente?",
        options: { a: "Sí", b: "No, deberían ser 28", c: "No, deberían ser 32", d: "Información insuficiente" },
        correct: "a"
    },
    {
        question: "231. Notas: 70, 85, 90, 75, 80. Profesor afirma promedio 84. ¿Es coherente?",
        options: { a: "Sí", b: "No, promedio real es 80", c: "No, promedio real es 82", d: "No, promedio real es 85" },
        correct: "b"
    },
    {
        question: "232. Stand física vendió 48 boletos y arte 30. Física es 1,5 veces arte. ¿Cuál afirmación es correcta?",
        options: { a: "Física vendió 18 más que arte", b: "Física vendió el doble que arte", c: "Venden igual", d: "Arte vendió más que física" },
        correct: "a"
    },
    {
        question: "233. Jardín rectangular 8 m x 5 m. ¿Longitud total de la cerca?",
        options: { a: "13 m", b: "26 m", c: "40 m", d: "30 m" },
        correct: "b"
    },
    {
        question: "234. Aula con 26 estudiantes. Equipos de 4. ¿Cuántos equipos completos y cuántos quedan sin equipo?",
        options: { a: "6 equipos, 2 sin equipo", b: "5 equipos, 6 sin equipo", c: "6 equipos, 0 sin equipo", d: "7 equipos, 2 sin equipo" },
        correct: "a"
    },
    {
        question: "235. 24 estudiantes organizados en filas iguales, más de 3 y menos de 6 filas. ¿Cuántas filas?",
        options: { a: "3", b: "4", c: "5", d: "6" },
        correct: "b"
    },
    {
        question: "236. 30 estudiantes fútbol, 20 baloncesto, 10 ambos. ¿Qué afirmación es necesariamente verdadera?",
        options: { a: "Al menos 40 estudiantes practican fútbol o baloncesto", b: "Exactamente 50 practican algún deporte", c: "10 no practican deportes", d: "Todos practican al menos un deporte" },
        correct: "a"
    },
    {
        question: "237. Feria de ciencias: 1) Energía solar = +5 puntos, 2) Nicolás no recibió bonificación, 3) Carlos usó energía solar. ¿Qué afirmación es verdadera?",
        options: { a: "Nicolás recibió 5 puntos", b: "Carlos recibió 5 puntos", c: "Carlos no recibió bonificación", d: "Nicolás usó energía solar" },
        correct: "b"
    },
    {
        question: "238. Una clase necesita 86 lápices. Paquetes 8–12 lápices. ¿Número mínimo de paquetes?",
        options: { a: "7", b: "8", c: "9", d: "10" },
        correct: "b"
    },
    {
        question: "239. Venta de boletos 5 días consecutivos: primer día x, +10 cada día. Total 480 boletos. ¿Cuántos el tercer día?",
        options: { a: "86", b: "90", c: "96", d: "100" },
        correct: "c"
    },
    {
        question: "240. Calificaciones: 85, 78, 90, 72, 73. Profesor anuncia promedio 78. ¿Cuál afirmación es correcta?",
        options: { a: "Promedio anunciado es coherente", b: "Promedio real es 80, no es coherente", c: "Promedio real es 78, coherente", d: "No se puede determinar" },
        correct: "b"
    },
    {
        question: "241. En una institución educativa hay tres aulas de primaria con 24, 48 y 62 lápices respectivamente. ¿Cuántos lápices hay en total?",
        options: { a: "124", b: "134", c: "144", d: "154" },
        correct: "b"
    },
    {
        question: "242. En una clase se reparten 98 lápices: los rojos son el doble de los azules y los verdes 12 menos que los rojos. ¿Cuántos lápices azules hay?",
        options: { a: "20", b: "22", c: "24", d: "26" },
        correct: "b"
    },
    {
        question: "243. En una granja hay 54 animales (gallinas y vacas) y 140 patas. ¿Cuántas vacas hay?",
        options: { a: "14", b: "16", c: "18", d: "20" },
        correct: "b"
    },
    {
        question: "244. Una maestra compra 100 lápices y reparte 3 a cada uno de sus 30 estudiantes. ¿Cuántos lápices quedan sin repartir?",
        options: { a: "5", b: "10", c: "15", d: "20" },
        correct: "b"
    },
    {
        question: "245. Ana compra 3 paquetes de 8 bolígrafos cada uno y registra 24 bolígrafos en total. ¿Es coherente la información?",
        options: { a: "Sí", b: "No, deberían ser 26", c: "No, deberían ser 28", d: "No, deberían ser 30" },
        correct: "a"
    },
    {
        question: "246. Una librería vende un paquete de 3 cuadernos y 2 libros por $56, sabiendo que cada libro cuesta el doble que un cuaderno. ¿Cuál es el precio de un cuaderno?",
        options: { a: "$6", b: "$7", c: "$8", d: "$9" },
        correct: "c"
    },
    {
        question: "247. En una Unidad Educativa con 120 estudiantes, cada grupo debe tener entre 8 y 12 estudiantes. ¿Número mínimo de grupos?",
        options: { a: "10", b: "12", c: "15", d: "20" },
        correct: "a"
    },
    {
        question: "248. En una clase de 5 estudiantes las notas son 70, 85, 90, 75 y 80. El maestro dice que el promedio es 84. ¿Es coherente?",
        options: { a: "Sí, es coherente", b: "No, el promedio real es 80", c: "No, el promedio real es 82", d: "No, el promedio real es 85" },
        correct: "b"
    },
    {
        question: "249. En una feria escolar, el stand de física vendió 48 boletos y el de arte 30. Física vendió 1,5 veces lo de arte. ¿Qué afirmación es correcta?",
        options: { a: "Física vendió 18 más que arte", b: "Física vendió el doble que arte", c: "Venden igual", d: "Arte vendió más que física" },
        correct: "a"
    },
    {
        question: "250. Dos válvulas llenan un tanque: A en 6 h, B en 9 h. Si se abren juntas, ¿cuánto tardan?",
        options: { a: "3 h 36 min", b: "4 h", c: "3 h 30 min", d: "3 h 45 min" },
        correct: "a"
    },
    {
        question: "251. Un jardín tiene tres patios con 24, 30 y 18 plantas. Riega 6, 5 y 4 plantas/min respectivamente, en secuencia A, B, C. ¿Cuánto tarda en regar todo?",
        options: { a: "14 min", b: "14 min 30 s", c: "15 min", d: "15 min 30 s" },
        correct: "b"
    },
    {
        question: "252. Excursión escolar: $720 de transporte para 240 estudiantes. Cada autobús lleva 48 estudiantes. ¿Cuánto paga cada estudiante?",
        options: { a: "$2", b: "$3", c: "$4", d: "$5" },
        correct: "b"
    },
    {
        question: "253. En una granja hay 48 animales entre gallinas y conejos, con 140 patas en total. ¿Cuántos conejos hay?",
        options: { a: "20", b: "22", c: "24", d: "26" },
        correct: "b"
    },
    {
        question: "254. Se venden paquetes de 12 lápices a Bs. 15. 5 maestros quieren al menos 48 lápices cada uno. ¿Cuál es el gasto mínimo?",
        options: { a: "Bs. 250", b: "Bs. 300", c: "Bs. 350", d: "Bs. 400" },
        correct: "b"
    },
    {
        question: "255. ¿Cuál es la longitud total de la cerca para un jardín rectangular de 8 m de largo y 5 m de ancho?",
        options: { a: "20 m", b: "26 m", c: "30 m", d: "32 m" },
        correct: "b"
    },
    {
        question: "256. En una clase de 30 estudiantes, 18 aprueban Matemática, 15 Ciencias, y 5 ambas. ¿Cuántos aprueban al menos una asignatura?",
        options: { a: "25", b: "28", c: "30", d: "32" },
        correct: "b"
    },
    {
        question: "257. Biblioteca escolar con 324 libros. Cada estantería no puede superar 30 libros y debe tener la misma cantidad. ¿Número mínimo de estanterías?",
        options: { a: "10", b: "12", c: "18", d: "20" },
        correct: "b"
    },
    {
        question: "258. Aula con 26 estudiantes, organizados en equipos de 4. ¿Cuántos equipos completos y cuántos estudiantes quedan sin equipo?",
        options: { a: "6 equipos, 2 estudiantes sin equipo", b: "6 equipos, 3 estudiantes sin equipo", c: "5 equipos, 6 estudiantes sin equipo", d: "7 equipos, 2 estudiantes sin equipo" },
        correct: "a"
    },
    {
        question: "259. Clase de 24 estudiantes organizados en filas iguales. Número de filas mayor que 3 y menor que 6. ¿Cuántas filas hay?",
        options: { a: "3", b: "4", c: "5", d: "6" },
        correct: "b"
    },
    {
        question: "260. Rectángulo con perímetro 68 cm y longitud 4 cm mayor que el ancho. ¿Cuál es el área?",
        options: { a: "275 cm²", b: "280 cm²", c: "285 cm²", d: "290 cm²" },
        correct: "c"
    },
    { 
        question: "261. Una biblioteca tiene 84 libros y desea distribuirlos en estanterías de forma que cada estantería contenga el mismo número de libros, sin que quede ninguno fuera y sin dejar una estantería vacía. ¿Cuál es el mayor número de libros que puede colocar en cada estantería?",
        options: { a: "28", b: "42", c: "56", d: "84" },
        correct: "b"
    },
    { 
        question: "262. En una institución educativa se registró que 30 estudiantes practican fútbol, 20 practican baloncesto y 10 practican ambos deportes. ¿Cuál afirmación es necesariamente verdadera?",
        options: { a: "Hay al menos 40 estudiantes que practican fútbol o baloncesto", b: "Hay exactamente 40 estudiantes en total", c: "Todos los estudiantes practican al menos un deporte", d: "Ningún estudiante practica ambos deportes" },
        correct: "a"
    },
    { 
        question: "263. Un agricultor dispone de 48 metros de alambre para delimitar un jardín rectangular. ¿Qué dimensiones debe escoger para que el área del jardín sea máxima?",
        options: { a: "12 m × 12 m", b: "10 m × 14 m", c: "8 m × 16 m", d: "6 m × 18 m" },
        correct: "a"
    },
    { 
        question: "264. Una Unidad Educativa debe repartir 240 cuadernos de forma equitativa entre 8 aulas. ¿Qué operación matemática determina cuántos cuadernos recibirá cada aula?",
        options: { a: "Multiplicación", b: "Sustracción", c: "División", d: "Suma" },
        correct: "c"
    },
    { 
        question: "265. Un agricultor cuenta con 48 metros de alambre para delimitar un terreno rectangular. ¿Cuál de las siguientes dimensiones permite obtener la mayor superficie posible?",
        options: { a: "12 m × 12 m", b: "8 m × 16 m", c: "10 m × 14 m", d: "6 m × 18 m" },
        correct: "a"
    },
    { 
        question: "266. Cada grupo está formado por 5 estudiantes y cada uno coloca una cubeta que recoge 12 litros por hora. Si se necesitan 360 litros en 3 horas, ¿cuántos grupos se deben formar como mínimo?",
        options: { a: "8", b: "9", c: "10", d: "12" },
        correct: "c"
    },
    { 
        question: "267. Se organizará una visita a un museo para 274 estudiantes. Cada autobús tiene capacidad para 48 estudiantes. ¿Cuál es el número mínimo de autobuses necesarios?",
        options: { a: "5", b: "6", c: "7", d: "8" },
        correct: "b"
    },
    { 
        question: "268. En un jardín se plantan flores rojas, blancas y amarillas. El número de flores rojas es el doble del de flores blancas. El número de flores amarillas es 5 menos que la suma de flores rojas y blancas. Si hay 31 flores en total, ¿cuántas flores blancas se plantaron?",
        options: { a: "5", b: "6", c: "7", d: "8" },
        correct: "b"
    },
    { 
        question: "269. Se deben colocar 120 libros nuevos en estanterías con capacidad para 4 libros cada una. ¿Cuántas estanterías se necesitan?",
        options: { a: "20", b: "25", c: "30", d: "35" },
        correct: "c"
    },
    { 
        question: "270. Una maestra tiene 48 lápices y desea agruparlos en paquetes idénticos sin que sobre ninguno y que cada paquete contenga la mayor cantidad posible de lápices. ¿Cuántos lápices habrá en cada paquete?",
        options: { a: "8", b: "12", c: "16", d: "24" },
        correct: "b"
    },
    { 
        question: "271. En una feria de ciencias, si un proyecto utiliza energía solar recibe 5 puntos. El proyecto de Carlos no recibió bonificación. ¿Qué afirmación es necesariamente verdadera?",
        options: { a: "Carlos recibió 5 puntos", b: "Carlos no utilizó energía solar", c: "Carlos utilizó energía solar y recibió 5 puntos", d: "Carlos obtuvo un puntaje extra" },
        correct: "b"
    },
    { 
        question: "272. Un agricultor desea cercar un terreno rectangular con 60 m de cerca. Para que el área cultivada sea máxima, ¿qué dimensiones debe elegir?",
        options: { a: "20 m × 10 m", b: "15 m × 15 m", c: "18 m × 12 m", d: "16 m × 14 m" },
        correct: "b"
    },
    { 
        question: "273. Se dispone de 120 m de alambre para cercar un jardín rectangular. ¿Cuál procedimiento es más adecuado para determinar las dimensiones que maximicen el área?",
        options: { a: "Formar un cuadrado de 30 m por lado", b: "Hacer un rectángulo de 40 × 20 m", c: "Hacer un rectángulo de 50 × 10 m", d: "Cualquier rectángulo sirve" },
        correct: "a"
    },
    { 
        question: "274. En una competencia de relevos, cada equipo tiene 5 corredores. Si 84 estudiantes se anotan, ¿cuántos equipos completos se pueden formar sin dejar estudiantes fuera?",
        options: { a: "16", b: "16,8", c: "17", d: "15" },
        correct: "a"
    },
    { 
        question: "275. Se desea construir un huerto rectangular de 8 m × 12 m dividido en parcelas cuadradas idénticas sin que sobre espacio. ¿Cuál debe ser el lado de cada parcela?",
        options: { a: "2 m", b: "3 m", c: "4 m", d: "6 m" },
        correct: "c"
    },
    { 
        question: "276. Se prepara una cena para 54 personas y cada mesa tiene 8 comensales. ¿Cuál es el número mínimo de mesas necesarias?",
        options: { a: "6", b: "6,5", c: "7", d: "8" },
        correct: "c"
    },
    { 
        question: "277. ¿Cuántas baldosas de 30 cm × 30 cm son necesarias para cubrir un patio de 6 m × 4,5 m sin que quede espacio vacío ni sobreposición?",
        options: { a: "270", b: "300", c: "320", d: "350" },
        correct: "b"
    },
    { 
        question: "278. Cada pulsera debe contener 12 cuentas usando 3 colores (rojo, verde y azul) y al menos una de cada color. ¿Cuántas pulseras diferentes se pueden formar?",
        options: { a: "519 156", b: "531 441", c: "512 000", d: "500 000" },
        correct: "a"
    },
    { 
        question: "279. En una clase de 27 estudiantes se quieren formar grupos de 4 para una actividad. ¿Cuál es el máximo número de grupos completos?",
        options: { a: "6", b: "6,75", c: "7", d: "5" },
        correct: "a"
    },
    { 
        question: "280. En una clase de 30 estudiantes se registraron calificaciones: 5 estudiantes 90 pts, 10 estudiantes 70 pts, 8 estudiantes 50 pts y el resto 30 pts. ¿Es coherente que el total sea 2100 pts?",
        options: { a: "Sí, es correcto", b: "No, el total es 1760 pts", c: "No, el total es 1800 pts", d: "Sí, pero redondeado" },
        correct: "b"
    },
    { 
        question: "281. El maestro suma 78, 85, 92, 67 y 88 y dice que el total es 415 y el promedio 84. ¿Es correcto?",
        options: { a: "Sí, total y promedio correctos", b: "No, total correcto pero promedio incorrecto", c: "No, total es 410 y promedio 82", d: "No, total es 420 y promedio 84" },
        correct: "c"
    },
    { 
        question: "282. Tres estudiantes sacaron 78, 84 y 92. El director publica promedio de 84. ¿Es coherente?",
        options: { a: "Sí, exacto", b: "Sí, aproximado", c: "No, promedio exacto 84,66…", d: "No, promedio exacto 85,5" },
        correct: "c"
    },
    { 
        question: "283. En una clase de 30 estudiantes se registró la cantidad de libros leídos en abril: 126 libros en total. ¿Cuál es el promedio por estudiante?",
        options: { a: "4,0", b: "4,2", c: "4,5", d: "4,6" },
        correct: "b"
    },
    { 
        question: "284. Una Unidad Educativa compra 12 paquetes de 20 cuadernos y 5 paquetes de 15 cuadernos, cada cuaderno 0,80 USD. ¿Cuál es el gasto total?",
        options: { a: "159,20 USD", b: "252 USD", c: "250 USD", d: "240 USD" },
        correct: "b"
    },
    { 
        question: "285. Se dispone de 120 cuadernos para repartir en 8 clases. ¿Cuántos cuadernos recibe cada clase?",
        options: { a: "12", b: "14", c: "15", d: "20" },
        correct: "c"
    },
    { 
        question: "286. Una fábrica produce 1200 unidades: X requiere 2 h, Y 3 h y Z 5 h. Se trabajan 4500 horas en total. Y = 25% del total. ¿Cuántas unidades de Z se produjeron?",
        options: { a: "300", b: "500", c: "600", d: "900" },
        correct: "c"
    },
    { 
        question: "287. En una competencia, A, B y C obtuvieron 48, 56 y 64 puntos. El organizador asegura que el total es 168. ¿Es correcto?",
        options: { a: "Sí", b: "No", c: "No se puede saber", d: "Depende de redondeo" },
        correct: "a"
    },
    { 
        question: "288. Cada maestro llevó 3 cuadernos y cada estudiante 1 cuaderno. Se entregaron 200 cuadernos y hubo 150 participantes. ¿Cuántos maestros participaron?",
        options: { a: "25", b: "50", c: "75", d: "100" },
        correct: "a"
    },
    { 
        question: "289. Tres jornadas de clases de 4 h, 5 h y 3 h. ¿Cuál es el total en minutos?",
        options: { a: "720 min", b: "700 min", c: "680 min", d: "750 min" },
        correct: "a"
    },
    { 
        question: "290. Construir una pared de 7,30 m × 2,40 m con bloques de 20 cm × 10 cm. Paquetes de 50 bloques, precio 2,40 USD por bloque, descuento 10% si se compran al menos 4 paquetes. ¿Costo total mínimo?",
        options: { a: "1 944 USD", b: "2 160 USD", c: "1 800 USD", d: "2 000 USD" },
        correct: "a"
    },
    {
        question: "291. En una cooperativa de cacao hay 50 proveedores organizados en grupos X, Y y Z. X representa el 40% del total; el grupo Y tiene 10 menos que Z, y Z tiene el doble que Y. ¿Cuántos proveedores pertenecen al grupo Y?",
        options: { a: "10", b: "12", c: "15", d: "20" },
        correct: "a"
    },
    {
        question: "292. Una unidad educativa necesita transportar 274 estudiantes y 23 maestros en autobuses de 48 asientos, asegurando al menos un maestro por bus. ¿Cuál es el mínimo de autobuses necesarios?",
        options: { a: "6", b: "7", c: "8", d: "9" },
        correct: "b"
    },
    {
        question: "293. La suma de dos números es 25 y su producto es 144. ¿Qué par de números cumple estas condiciones?",
        options: { a: "9 y 16", b: "12 y 13", c: "8 y 17", d: "10 y 15" },
        correct: "a"
    },
    {
        question: "294. La clase A obtuvo calificaciones 78, 85, 92, 88 y la clase B 81, 79, 84, 90. ¿Cuál es el promedio total de los ocho estudiantes?",
        options: { a: "84,5", b: "85,0", c: "83,5", d: "84,0" },
        correct: "a"
    },
    {
        question: "295. Los estudiantes de 4.º, 5.º y 6.º año son 122, 138 y 149 respectivamente. El informe indica un total de 410 estudiantes. ¿Es coherente la información?",
        options: { a: "Sí", b: "No, hay 1 estudiante de diferencia", c: "No, hay 2 estudiantes de diferencia", d: "No, hay 3 estudiantes de diferencia" },
        correct: "b"
    },
    {
        question: "296. Se compran 12 paquetes de agua de 6 botellas y 8 paquetes de jugo de 9 botellas. ¿Cuál es el total de botellas?",
        options: { a: "144", b: "138", c: "150", d: "132" },
        correct: "a"
    },
    {
        question: "297. En una granja hay vacas y gallinas. Hay 30 animales y 74 patas en total. ¿Cuántas vacas hay?",
        options: { a: "7", b: "8", c: "10", d: "12" },
        correct: "a"
    },
    {
        question: "298. Todos los estudiantes del concurso de matemáticas también están en el club de robótica. Ningún estudiante del equipo de fútbol participa en matemáticas. María pertenece al equipo de fútbol. ¿Qué se puede deducir?",
        options: { a: "María no participa en el concurso de matemáticas", b: "María participa en el club de robótica", c: "María participa en matemáticas", d: "María no pertenece al club de robótica" },
        correct: "a"
    },
    {
        question: "299. Seis estudiantes pueden ordenar un archivo en 8 horas. Si son 12 estudiantes trabajando al mismo ritmo, ¿cuántas horas necesitarán para el mismo archivo?",
        options: { a: "4 horas", b: "6 horas", c: "8 horas", d: "10 horas" },
        correct: "a"
    },
    {
        question: "300. Un número natural aumentado en su triple da 56. ¿Cuál es el número?",
        options: { a: "14", b: "12", c: "10", d: "16" },
        correct: "a"
    }


];

let current = 0;
let score = 0;

function loadQuestion() {
    const q = questions[current];
    document.getElementById("question").textContent = q.question;

    document.getElementById("a").textContent = "a) " + q.options.a;
    document.getElementById("b").textContent = "b) " + q.options.b;
    document.getElementById("c").textContent = "c) " + q.options.c;
    document.getElementById("d").textContent = "d) " + q.options.d;

    document.getElementById("progress").textContent =
        `Pregunta ${current + 1} de ${questions.length}`;
}

function selectAnswer(option) {
    if (option === questions[current].correct) {
        score++;
    }

    current++;

    if (current < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    const percentage = (score / questions.length) * 100;
    const message = percentage >= 60
        ? "🎉 LO HICISTE BIEN"
        : "❌ LO HICISTE MAL";

    document.getElementById("finalMessage").textContent = message;
    document.getElementById("scoreText").textContent =
        `Puntaje: ${score} / ${questions.length} (${percentage.toFixed(0)}%)`;
}

loadQuestion();
