/**3. Selecciona el primer elemento H2 y muestra su texto en la consola.*/
function ejercicio03_SeleccionarPrimerH2() {
  console.log("--- EJERCICIO 3: Primer H2 ---");
  const primerH2 = document.querySelector('h2');
  if (primerH2) {
    console.log("Texto del primer <h2>:", primerH2.textContent);
  } else {
    console.log("No se encontró ningún elemento <h2>.");
  }
}

/** 4. Cambia el contenido de todos los párrafos.*/
function ejercicio04_ActualizarParrafos() {
  console.log("--- EJERCICIO 4: Actualizar Párrafos ---");
  const parrafos = document.querySelectorAll('p');
  parrafos.forEach(parrafo => {
    parrafo.textContent = "Texto actualizado dinámicamente";
  });
  console.log(`Se actualizaron ${parrafos.length} párrafos.`);
}

/** 5. Selecciona la primera imagen y cambia sus atributos src y alt.*/
function ejercicio05_CambiarAtributosImagen() {
  console.log("--- EJERCICIO 5: Cambiar Imagen ---");
  const primeraImagen = document.querySelector('img');
  if (primeraImagen) {
    primeraImagen.src = "https://picsum.photos/200/100";
    primeraImagen.alt = "Nueva imagen generada con JS";
    console.log("Atributos 'src' y 'alt' de la primera imagen actualizados.");
  } else {
    console.log("No se encontró ninguna imagen.");
  }
}

/**6. Agrega la clase "resaltado" a todos los elementos y elimina la clase "oculto" si la tienen.*/
function ejercicio06_GestionarClases() {
  console.log("--- EJERCICIO 6: Gestionar Clases ---");
  const elementos = document.querySelectorAll('p, div, h1, h2, h3, ul, li, a, img, section'); 
  elementos.forEach(elemento => {
    elemento.classList.add('resaltado');
    elemento.classList.remove('oculto');
  });
  console.log(`Clases 'resaltado' agregadas y 'oculto' eliminadas en ${elementos.length} elementos.`);
}

/**7. Selecciona un div por su id ("miContenedorPadre") y muestra en consola el texto de cada hijo.*/
function ejercicio07_MostrarTextoHijos() {
  console.log("--- EJERCICIO 7: Mostrar Hijos (por ID) ---");
  const contenedorPadre = document.getElementById('miContenedorPadre');
  if (contenedorPadre) {
    console.log("Texto de los hijos:");
    for (const hijo of contenedorPadre.children) {
      console.log(`- [${hijo.tagName}]: ${hijo.textContent.trim().substring(0, 30)}...`);
    }
  } else {
    console.log("No se encontró el elemento con id 'miContenedorPadre'. Asegúrate de que exista en tu HTML.");
  }
}

/** 8. Para cada <div> del documento, cambia su color de fondo a un color diferente.*/
function ejercicio08_CambiarColorDivs() {
  console.log("--- EJERCICIO 8: Colorear Divs ---");
  const colores = ['#FFDDC1', '#C1FFD7', '#D1C1FF', '#FFFFC1', '#C1FFFF'];
  const divs = document.querySelectorAll('div');

  divs.forEach((div, index) => {
    const colorIndex = index % colores.length;
    div.style.backgroundColor = colores[colorIndex];
    div.style.padding = '10px';
    div.style.margin = '5px 0';
  });
  console.log(`Se cambiaron los colores de fondo de ${divs.length} <div>s.`);
}

/** 9. Crea un nuevo elemento <h3> con texto y agrégalo al final del body.*/
function ejercicio09_InsertarH3AlFinal() {
  console.log("--- EJERCICIO 9: Insertar <h3> ---");
  const nuevoH3 = document.createElement('h3');
  nuevoH3.textContent = "Elemento insertado con JS (Ejercicio 9)";
  document.body.appendChild(nuevoH3);
  console.log("Nuevo <h3> agregado al final del body.");
}

/**10. Crea un nuevo <h2> y colócalo antes del primer <h1> existente.*/
function ejercicio10_InsertarH2AntesH1() {
  console.log("--- EJERCICIO 10: Insertar <h2> antes de <h1> ---");
  const nuevoH2 = document.createElement('h2');
  nuevoH2.textContent = "Título insertado antes del H1 (Ejercicio 10)";
  nuevoH2.style.color = 'blue';

  const primerH1 = document.querySelector('h1');

  if (primerH1) {
    document.body.insertBefore(nuevoH2, primerH1);
    console.log("Nuevo <h2> insertado antes del primer <h1>.");
  } else {
    document.body.appendChild(nuevoH2);
    console.log("No se encontró <h1>. El <h2> se agregó al final del body.");
  }
}

/** 11. Crea una <ul> con 5 <li> y la inserta dentro de un <div> existente ("listaContenedor").*/
function ejercicio11_CrearEInsertarLista() {
  console.log("--- EJERCICIO 11: Crear y Insertar Lista <ul> ---");
  const listaContenedor = document.getElementById('listaContenedor');

  if (listaContenedor) {
    const nuevaUL = document.createElement('ul');
    nuevaUL.style.border = '1px dashed orange';
    nuevaUL.style.padding = '10px';

    for (let i = 1; i <= 5; i++) {
      const nuevoLI = document.createElement('li');
      nuevoLI.textContent = `Elemento ${i}`;
      nuevaUL.appendChild(nuevoLI);
    }

    listaContenedor.appendChild(nuevaUL);
    console.log("Nueva lista <ul> con 5 <li> agregada al contenedor.");
  } else {
    console.log("No se encontró el elemento con id 'listaContenedor'.");
  }
}

/**12. Selecciona un párrafo y reemplázalo por un nuevo elemento <h3>.*/
function ejercicio12_ReemplazarParrafo() {
  console.log("--- EJERCICIO 12: Reemplazar Párrafo ---");
  const parrafoAReemplazar = document.querySelector('p');
  const nuevoH3Reemplazo = document.createElement('h3');
  nuevoH3Reemplazo.textContent = "Párrafo reemplazado (Ejercicio 12)";
  nuevoH3Reemplazo.style.color = 'red';

  if (parrafoAReemplazar) {
    parrafoAReemplazar.replaceWith(nuevoH3Reemplazo);
    console.log("Párrafo reemplazado por un nuevo <h3>.");
  } else {
    console.log("No se encontró un párrafo para reemplazar.");
  }
}

/**13. Selecciona el último elemento <li> y elimínalo del DOM.*/
function ejercicio13_EliminarUltimoLI() {
  console.log("--- EJERCICIO 13: Eliminar Último <li> ---");
  const todosLosLI = document.querySelectorAll('li');

  if (todosLosLI.length > 0) {
    const ultimoLI = todosLosLI[todosLosLI.length - 1];
    const textoEliminado = ultimoLI.textContent;
    ultimoLI.remove();
    console.log(`Último elemento <li> eliminado: "${textoEliminado}"`);
  } else {
    console.log("No se encontraron elementos <li> para eliminar.");
  }
}

/** 14. Vacía por completo el contenido de un contenedor con id "contenido".*/
function ejercicio14_VaciarContenedor() {
  console.log("--- EJERCICIO 14: Vaciar Contenedor ---");
  const contenedorAVaciar = document.getElementById('contenido');

  if (contenedorAVaciar) {
    contenedorAVaciar.innerHTML = '';
    console.log("Contenido del contenedor 'contenido' vaciado. El contenedor permanece.");
  } else {
    console.log("No se encontró el contenedor con id 'contenido'.");
  }
}

/**15. Clona el primer <ul> y agrégalo al final del <body>.*/
function ejercicio15_ClonarUL() {
  console.log("--- EJERCICIO 15: Clonar <ul> ---");
  const primerUL = document.querySelector('ul');

  if (primerUL) {
    // true para clonación profunda (incluye hijos)
    const ulClonado = primerUL.cloneNode(true);
    ulClonado.style.backgroundColor = '#f0f0f0';
    document.body.appendChild(ulClonado);
    console.log("Primer <ul> clonado y agregado al body.");
  } else {
    console.log("No se encontró un <ul> para clonar.");
  }
}

/**16. Selecciona el primer <ul> y mueve su último <li> al principio de la lista.*/
function ejercicio16_MoverLI() {
  console.log("--- EJERCICIO 16: Mover <li> ---");
  const listaMover = document.querySelector('ul');

  if (listaMover && listaMover.children.length > 1) {
    const ultimoLIaMover = listaMover.lastElementChild;
    const textoMovido = ultimoLIaMover.textContent;
    listaMover.prepend(ultimoLIaMover);
    console.log(`Último <li> movido al principio. Texto movido: "${textoMovido}"`);
  } else {
    console.log("La primera <ul> no existe o tiene 1 o 0 elementos para mover.");
  }
}

/** 17. Tomar todos los <li> dentro de un contenedor ("listaParaOrdenar") y reordénalos alfabéticamente.*/
function ejercicio17_ReordenarLI() {
  console.log("--- EJERCICIO 17: Reordenar <li> (Alfabéticamente) ---");
  const listaContenedorOrdenar = document.getElementById('listaParaOrdenar');

  if (listaContenedorOrdenar) {
    const itemsLI = listaContenedorOrdenar.querySelectorAll('li');

    const itemsOrdenados = Array.from(itemsLI).sort((a, b) => {
      return a.textContent.localeCompare(b.textContent);
    });
    itemsOrdenados.forEach(item => {
      listaContenedorOrdenar.appendChild(item);
    });
    console.log("Elementos <li> reordenados alfabéticamente en #listaParaOrdenar.");
  } else {
    console.log("No se encontró el contenedor con id 'listaParaOrdenar'.");
  }
}

/**18. A cada <section> del documento, agregar un atributo data-index con el número de posición.*/
function ejercicio18_AgregarDataIndex() {
  console.log("--- EJERCICIO 18: Agregar data-index ---");
  const secciones = document.querySelectorAll('section');

  secciones.forEach((seccion, index) => {
    seccion.setAttribute('data-index', index);
  });
  console.log(`Atributo data-index agregado a ${secciones.length} <section>s.`);
}

/**19. Contar cuántos nodos <div> hay y muestra el resultado en un nuevo <p>.*/
function ejercicio19_ContarDivs() {
  console.log("--- EJERCICIO 19: Contar <div>s ---");
  const cantidadDivs = document.querySelectorAll('div').length;
  const resultadoP = document.createElement('p');
  resultadoP.textContent = `19. Total de nodos <div> en el documento: ${cantidadDivs}`;
  resultadoP.style.fontWeight = 'bold';
  document.body.appendChild(resultadoP);
  console.log("Conteo de <div> mostrado en un nuevo <p>.");
}

/**20. Crear dinámicamente una estructura anidada de <div> y <span>.*/
function ejercicio20_CrearEstructuraAnidada() {
  console.log("--- EJERCICIO 20: Estructura Anidada ---");
  const divPrincipal = document.createElement('div');
  divPrincipal.id = "estructuraAnidada";
  divPrincipal.style.border = '2px solid green';
  divPrincipal.style.padding = '15px';

  for (let i = 1; i <= 3; i++) {
    const divNivel2 = document.createElement('div');
    divNivel2.style.margin = '5px';
    divNivel2.style.backgroundColor = '#E8F5E9';

    const spanInterno = document.createElement('span');
    spanInterno.textContent = `Nivel Interno ${i}`;

    divNivel2.appendChild(spanInterno);
    divPrincipal.appendChild(divNivel2);
  }

  document.body.appendChild(divPrincipal);
  console.log("Estructura anidada de <div>s y <span>s creada.");
}

/**21. Crear 3 nuevos párrafos dentro de un div ("contenedorP21"). Luego elimina el segundo párrafo.*/
function ejercicio21_CrearYEliminarParrafo() {
  console.log("--- EJERCICIO 21: Crear y Eliminar Párrafo ---");
  const contenedorP = document.getElementById('contenedorP21');

  if (contenedorP) {
    contenedorP.innerHTML = '<h4>Ejecutando Ejercicio 21:</h4>';
    const p1 = document.createElement('p'); p1.textContent = "Párrafo 1";
    const p2 = document.createElement('p'); p2.textContent = "Párrafo 2 (¡Soy el eliminado!)";
    const p3 = document.createElement('p'); p3.textContent = "Párrafo 3";

    contenedorP.appendChild(p1);
    contenedorP.appendChild(p2);
    contenedorP.appendChild(p3);

    if (contenedorP.children.length >= 3) {
      contenedorP.children[2].remove();
      console.log("3 párrafos creados dentro de #contenedorP21, el segundo (índice 2) eliminado.");
    } else {
      console.log("No se pudo eliminar el segundo párrafo.");
    }

  } else {
    console.log("No se encontró el contenedor con id 'contenedorP21'.");
  }
}

/**22. Reestructuración completa de una sección ("miSeccion").*/
function ejercicio22_ReestructurarSeccion() {
  console.log("--- EJERCICIO 22: Reestructurar Sección ---");
  const seccionObjetivo = document.getElementById('miSeccion');

  if (seccionObjetivo) {

    const nuevoH3Sec = document.createElement('h3');
    nuevoH3Sec.textContent = "Título nuevo (Ejercicio 22)";
    seccionObjetivo.appendChild(nuevoH3Sec);

    const nuevoPSec = document.createElement('p');
    nuevoPSec.textContent = "Descripción generada (Ejercicio 22)";
    seccionObjetivo.appendChild(nuevoPSec);

    const nuevaULSec = document.createElement('ul');
    nuevaULSec.style.listStyleType = 'square';
    for (let i = 1; i <= 3; i++) {
      const liSec = document.createElement('li');
      liSec.textContent = `Ítem generado ${i}`;
      nuevaULSec.appendChild(liSec);
    }
    seccionObjetivo.appendChild(nuevaULSec);

    const h1Original = seccionObjetivo.querySelector('h1');
    if (h1Original) {
      h1Original.remove();
      console.log("Sección reestructurada. H1 original eliminado.");
    } else {
      console.log("Sección reestructurada. No se encontró <h1> original para eliminar.");
    }
    seccionObjetivo.style.border = '2px solid purple';
  } else {
    console.log("No se encontró el elemento con id 'miSeccion'.");
  }
}