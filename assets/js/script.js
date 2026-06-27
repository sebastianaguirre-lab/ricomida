$(document).ready(function(){

    /* Activar tooltip de Bootstrap */
    $('[data-toggle="tooltip"]').tooltip();

    /* Evento click para enviar correo */
    $("#enviarCorreo").click(function(){
        alert("El correo fue enviado correctamente...");
    });

    /* Cambio de color al hacer doble clic */
    $("h4").on("dblclick", function(){
        $(this).css("color", "red");
    });

    /* Mostrar y ocultar contenido de las cards */
    $(".card-title").click(function(){
        $(".contenido-card").toggle();
    });
});
