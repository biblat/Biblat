<style>

    .seccion-estadisticas {
        border: 1px solid #d8d8d8;
        border-radius: 4px;
        background-color: #ffffff;
        margin-bottom: 20px;
    }

    .seccion-estadisticas-header {
        background-color: #f5f5f5;
        border-bottom: 1px solid #d8d8d8;
        padding: 11px 15px;
        font-size: 16px;
    }

    .seccion-estadisticas-body {
        background-color: #ffffff;
        padding: 25px 45px 30px 45px;
    }

    .tabla-estadisticas {
        width: 100%;
        margin-bottom: 0;
        background-color: #ffffff;
    }

    .tabla-estadisticas thead th {
        background-color: #f5f5f5;
        border: 1px solid #dddddd;
        padding: 10px 12px;
        text-align: center;
        vertical-align: middle;
        font-weight: bold;
    }

    .tabla-estadisticas tbody td {
        border: 1px solid #dddddd;
        padding: 12px;
        vertical-align: middle;
    }

    .tabla-estadisticas .base {
        font-weight: bold;
        width: 20%;
    }

    .tabla-estadisticas .numero {
        text-align: center;
        font-size: 16px;
    }

    .tabla-estadisticas .fila-total td {
        background-color: #f5f5f5;
        font-weight: bold;
    }
    
    #div_totales_analizados .table {
        margin-bottom: 0;
    }

    #div_totales_analizados .table th {
        vertical-align: middle;
    }

    #div_totales_analizados .table td {
        vertical-align: middle;
    }

    #div_totales_analizados #analizados_periodo {
        font-size: 12px;
    }

    #div_totales_analizados .analizados-girando {
        animation: analizados-girar 1.2s linear infinite;
        margin-right: 5px;
    }

    @keyframes analizados-girar {

        from {
            transform: rotate(0deg);
        }

        to {
            transform: rotate(360deg);
        }

    }

</style>


<div class="seccion-estadisticas">

    <div class="seccion-estadisticas-header">
        <span>
            Números generales
        </span>
    </div>

    <div class="seccion-estadisticas-body">

        <div class="table-responsive">

            <table class="tabla-estadisticas">

                <thead>

                    <tr>

                        <th>
                            Base
                        </th>

                        <th>
                            Revistas
                        </th>

                        <th>
                            Artículos
                        </th>

                        <th>
                            Artículos con enlace a texto completo
                        </th>

                    </tr>

                </thead>

                <tbody>

                    <tr>

                        <td class="base">
                            CLASE
                        </td>

                        <td
                            id="revistas_clase"
                            class="numero">
                            -
                        </td>

                        <td
                            id="articulos_clase"
                            class="numero">
                            -
                        </td>

                        <td
                            id="texto_completo_clase"
                            class="numero">
                            -
                        </td>

                    </tr>


                    <tr>

                        <td class="base">
                            PERIÓDICA
                        </td>

                        <td
                            id="revistas_periodica"
                            class="numero">
                            -
                        </td>

                        <td
                            id="articulos_periodica"
                            class="numero">
                            -
                        </td>

                        <td
                            id="texto_completo_periodica"
                            class="numero">
                            -
                        </td>

                    </tr>


                    <tr class="fila-total">

                        <td class="base">
                            TOTAL
                        </td>

                        <td
                            id="revistas_total"
                            class="numero">
                            -
                        </td>

                        <td
                            id="articulos_total"
                            class="numero">
                            -
                        </td>

                        <td
                            id="texto_completo_total"
                            class="numero">
                            -
                        </td>

                    </tr>

                </tbody>

            </table>

        </div>

    </div>

</div>



<div class="panel panel-default"
     id="div_totales_analizados"
     data-url="<?php echo site_url('datos/totales_analizados'); ?>">

    <div class="panel-heading">

        <strong>
            Números generales de registros analizados
        </strong>

    </div>

    <div class="panel-body">

        <div class="row">

            <div class="col-sm-3 col-xs-6">

                <div class="form-group">

                    <label for="analizados_anio">
                        Año
                    </label>

                    <select
                        id="analizados_anio"
                        class="form-control input-sm">
                    </select>

                </div>

            </div>

            <div class="col-sm-4 col-xs-6">

                <div class="form-group">

                    <label for="analizados_mes">
                        Mes de corte
                    </label>

                    <select
                        id="analizados_mes"
                        class="form-control input-sm">

                        <option value="1">Enero</option>
                        <option value="2">Febrero</option>
                        <option value="3">Marzo</option>
                        <option value="4">Abril</option>
                        <option value="5">Mayo</option>
                        <option value="6">Junio</option>
                        <option value="7">Julio</option>
                        <option value="8">Agosto</option>
                        <option value="9">Septiembre</option>
                        <option value="10">Octubre</option>
                        <option value="11">Noviembre</option>
                        <option value="12">Diciembre</option>

                    </select>

                </div>

            </div>

            <div class="col-sm-5 col-xs-12">

                <div class="form-group">

                    <label>&nbsp;</label>

                    <div>

                        <button
                            type="button"
                            id="btn_actualizar_analizados"
                            class="btn btn-default btn-sm">

                            <span class="glyphicon glyphicon-refresh">
                            </span>

                            Actualizar

                        </button>

                    </div>

                </div>

            </div>

        </div>

        <!-- Periodo consultado -->

        <div
            id="analizados_periodo"
            class="text-muted"
            style="margin-bottom:10px;"
            aria-live="polite">

        </div>

        <!-- Indicador de carga -->

        <div
            id="analizados_cargando"
            class="text-center text-muted"
            style="display:none; padding:15px;">

            <span
                class="glyphicon glyphicon-refresh
                       analizados-girando">
            </span>

            Consultando registros analizados...

        </div>

        <!-- Mensaje de error -->

        <div
            id="analizados_error"
            class="alert alert-warning"
            style="display:none;">

        </div>

        <!-- Tabla de resultados -->

        <div
            id="analizados_resultados"
            class="table-responsive">

            <table class="table table-bordered">

                <thead>

                    <tr class="active">

                        <th>Base</th>

                        <th class="text-center">
                            Revistas
                        </th>

                        <th class="text-center">
                            Artículos
                        </th>

                        <th class="text-center">
                            Artículos con enlace
                            a texto completo
                        </th>

                    </tr>

                </thead>

                <tbody>

                    <!-- CLASE -->

                    <tr>

                        <th>CLASE</th>

                        <td
                            id="analizados_revistas_clase"
                            class="text-center">—</td>

                        <td
                            id="analizados_articulos_clase"
                            class="text-center">—</td>

                        <td
                            id="analizados_texto_completo_clase"
                            class="text-center">—</td>

                    </tr>

                    <!-- PERIÓDICA -->

                    <tr>

                        <th>PERIÓDICA</th>

                        <td
                            id="analizados_revistas_periodica"
                            class="text-center">—</td>

                        <td
                            id="analizados_articulos_periodica"
                            class="text-center">—</td>

                        <td
                            id="analizados_texto_completo_periodica"
                            class="text-center">—</td>

                    </tr>

                    <!-- TOTAL -->

                    <tr
                        class="active"
                        style="font-weight:bold;">

                        <th>TOTAL</th>

                        <td
                            id="analizados_revistas_total"
                            class="text-center">—</td>

                        <td
                            id="analizados_articulos_total"
                            class="text-center">—</td>

                        <td
                            id="analizados_texto_completo_total"
                            class="text-center">—</td>

                    </tr>

                </tbody>

            </table>

        </div>

    </div>

</div>