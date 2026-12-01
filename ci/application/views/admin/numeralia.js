class_totales = {
    var: {
        datos: null
    },

    initClient: function(){
        $.when(
            class_utils.getResource('/datos/totales_biblat')
        ).then(function(resp_totales){

            if(resp_totales[0] !== undefined){
                class_totales.var.datos = resp_totales[0];
                class_totales.mostrar_totales();
            }

            loading.end();
        });
    },

    ready: function(){
        loading.start();
        class_totales.initClient();
    },

    mostrar_totales: function(){

        var datos = class_totales.var.datos;

        $("#revistas_clase").html(
            class_totales.formato_numero(datos.revistas_clase)
        );

        $("#articulos_clase").html(
            class_totales.formato_numero(datos.articulos_clase)
        );

        $("#texto_completo_clase").html(
            class_totales.formato_numero(datos.texto_completo_clase)
        );


        $("#revistas_periodica").html(
            class_totales.formato_numero(datos.revistas_periodica)
        );

        $("#articulos_periodica").html(
            class_totales.formato_numero(datos.articulos_periodica)
        );

        $("#texto_completo_periodica").html(
            class_totales.formato_numero(datos.texto_completo_periodica)
        );


        $("#revistas_total").html(
            class_totales.formato_numero(datos.revistas_total)
        );

        $("#articulos_total").html(
            class_totales.formato_numero(datos.articulos_total)
        );

        $("#texto_completo_total").html(
            class_totales.formato_numero(datos.texto_completo_total)
        );
    },

    formato_numero: function(numero){

        if(numero === undefined || numero === null){
            numero = 0;
        }

        return Number(numero).toLocaleString('es-MX');
    }
};


var class_totales_analizados = {

    consultando: false,

    campos: [
        'revistas_clase',
        'revistas_periodica',
        'revistas_total',

        'articulos_clase',
        'articulos_periodica',
        'articulos_total',

        'texto_completo_clase',
        'texto_completo_periodica',
        'texto_completo_total'
    ],


    /* ================================================
       INICIALIZACIÓN
       ================================================ */

    ready: function() {

        if (!$('#div_totales_analizados').length) {
            return;
        }

        class_totales_analizados.iniciarPeriodo();

        class_totales_analizados.control();

        class_totales_analizados.initClient();
    },


    /* ================================================
       SELECTORES DE AÑO Y MES
       ================================================ */

    iniciarPeriodo: function() {

        var fecha = new Date();

        // Último día del mes anterior
        var fechaCorte = new Date(
            fecha.getFullYear(),
            fecha.getMonth(),
            0
        );

        var anio = fecha.getFullYear();

        var opciones = '';

        for (var i = anio; i >= 1970; i--) {

            opciones += '<option value="' + i + '">'
                + i
                + '</option>';
        }

        $('#analizados_anio').html(opciones);

        $('#analizados_anio').val(
            fechaCorte.getFullYear()
        );

        $('#analizados_mes').val(
            fechaCorte.getMonth() + 1
        );

        class_totales_analizados.validarMeses();
    },


    /* ================================================
       DESHABILITAR MESES FUTUROS
       ================================================ */

    validarMeses: function() {

        var fecha = new Date();

        var anioActual = fecha.getFullYear();

        var mesActual = fecha.getMonth() + 1;

        var anio = Number(
            $('#analizados_anio').val()
        );

        var mes = Number(
            $('#analizados_mes').val()
        );

        $('#analizados_mes option').each(function() {

            var valor = Number($(this).val());

            var deshabilitar = (
                anio === anioActual
                && valor > mesActual
            );

            $(this).prop(
                'disabled',
                deshabilitar
            );
        });

        if (
            anio === anioActual
            && mes > mesActual
        ) {

            $('#analizados_mes').val(
                mesActual
            );
        }
    },


    /* ================================================
       EVENTOS
       ================================================ */

    control: function() {

        $('#analizados_anio')
            .off('change.totalesAnalizados')
            .on('change.totalesAnalizados', function() {

                class_totales_analizados.validarMeses();

                class_totales_analizados.initClient();
            });


        $('#analizados_mes')
            .off('change.totalesAnalizados')
            .on('change.totalesAnalizados', function() {

                class_totales_analizados.initClient();
            });


        $('#btn_actualizar_analizados')
            .off('click.totalesAnalizados')
            .on('click.totalesAnalizados', function() {

                class_totales_analizados.initClient();
            });
    },


    /* ================================================
       CONSULTAR ESTADÍSTICAS
       ================================================ */

    initClient: function() {

        if (class_totales_analizados.consultando) {
            return;
        }

        var anio = Number(
            $('#analizados_anio').val()
        );

        var mes = Number(
            $('#analizados_mes').val()
        );

        var url = $('#div_totales_analizados')
            .attr('data-url');

        url = url.replace(/\/+$/, '');

        url += '/' + anio + '/' + mes;

        class_totales_analizados.iniciarCarga();

        $.when(
            class_utils.getResource(url)
        )
        .then(function(resp) {

            // Algunos servicios pueden devolver
            // la respuesta JSON como texto.

            if (typeof resp === 'string') {

                try {

                    resp = JSON.parse(resp);

                } catch (e) {

                    class_totales_analizados.mostrarError(
                        'La respuesta del servidor no es válida.'
                    );

                    return;
                }
            }

            if (
                !resp ||
                !resp.length ||
                !resp[0] ||
                typeof resp[0].articulos_total === 'undefined'
            ) {

                class_totales_analizados.mostrarError(
                    'No se obtuvo información.'
                );

                return;
            }

            class_totales_analizados.mostrarTotales(
                resp[0]
            );

            class_totales_analizados.mostrarPeriodo(
                anio,
                mes
            );

            $('#analizados_resultados').show();

        }, function() {

            class_totales_analizados.mostrarError(
                'No fue posible consultar las estadísticas.'
            );

        })
        .always(function() {

            class_totales_analizados.finalizarCarga();

        });
    },


    /* ================================================
       MOSTRAR RESULTADOS
       ================================================ */

    mostrarTotales: function(datos) {

        $.each(
            class_totales_analizados.campos,

            function(i, campo) {

                var valor = Number(datos[campo]);

                var texto = isFinite(valor)
                    ? valor.toLocaleString('en-US')
                    : '—';

                $('#analizados_' + campo).text(texto);
            }
        );
    },


    /* ================================================
       MOSTRAR FECHA DE CORTE
       ================================================ */

    mostrarPeriodo: function(anio, mes) {

        var fecha = new Date();

        var anioActual = fecha.getFullYear();

        var mesActual = fecha.getMonth() + 1;

        var fechaCorte = new Date(anio, mes, 0);

        var dia = fechaCorte.getDate();

        var nombreMes = $(
            '#analizados_mes option:selected'
        ).text().toLowerCase();

        // Si se consulta el mes actual,
        // mostrar la fecha actual.

        if (
            anio === anioActual
            && mes === mesActual
        ) {

            dia = fecha.getDate();
        }

        var texto = 'Cifras acumuladas al '
            + dia
            + ' de '
            + nombreMes
            + ' de '
            + anio;

        $('#analizados_periodo').text(texto);
    },


    /* ================================================
       INICIAR CARGA
       ================================================ */

    iniciarCarga: function() {

        class_totales_analizados.consultando = true;

        $('#analizados_error').hide();

        $('#analizados_periodo').text('');

        $('#analizados_resultados').hide();

        $('#analizados_cargando').show();

        $(
            '#analizados_anio,'
            + '#analizados_mes,'
            + '#btn_actualizar_analizados'
        ).prop('disabled', true);
    },


    /* ================================================
       FINALIZAR CARGA
       ================================================ */

    finalizarCarga: function() {

        class_totales_analizados.consultando = false;

        $('#analizados_cargando').hide();

        $(
            '#analizados_anio,'
            + '#analizados_mes,'
            + '#btn_actualizar_analizados'
        ).prop('disabled', false);
    },


    /* ================================================
       MOSTRAR ERROR
       ================================================ */

    mostrarError: function(mensaje) {

        $('#analizados_resultados').hide();

        $('#analizados_periodo').text('');

        $('#analizados_error')
            .text(mensaje)
            .show();
    }

};


$(class_totales.ready);
class_totales_analizados.ready();