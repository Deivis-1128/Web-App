
    const mensajes = [
      {titulo: "Eres única", texto: "Tu valor no depende de lo que digan los demás, sino de lo que llevas en tu corazón."},
      {titulo: "Brillas con tu esencia", texto: "Aunque el mundo se nuble, tu luz siempre será suficiente para iluminar tu camino."},
      {titulo: "Confía en ti", texto: "No hay reto demasiado grande para alguien con un alma tan hermosa como la tuya."},
      {titulo: "Sonríe", texto: "Tu sonrisa es el reflejo más sincero de la belleza que habita en ti."},
      {titulo: "Nunca olvides", texto: "Eres más fuerte de lo que piensas y más hermosa de lo que imaginas."},
      {titulo: "Sigue soñando", texto: "Tus sueños son el motor que impulsa la magia que ya llevas dentro."}
    ];

    function mostrarMensaje() {
      const random = Math.floor(Math.random() * mensajes.length);
      document.getElementById("titulo").innerText = mensajes[random].titulo;
      document.getElementById("mensaje").innerText = mensajes[random].texto;
    }
 