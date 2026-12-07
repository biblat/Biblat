// cambios 70,71, 2396, 2398, 3136, 4959
class_av = {
    cons: {
        DISCOVERY_DOCS: ["https://sheets.googleapis.com/$discovery/rest?version=v4"],
        SCOPES: ['https://www.googleapis.com/auth/spreadsheets', 'https://www.googleapis.com/auth/drive'],
        option: '<option value="<valor>"><opcion></option>',
        option_badge: '<option value="<valor>"><opcion> i-badge<num>f-badge</option>',
        //caracteres: /!|#|\$|%|&|\(|\/|\\|\)|=|\?|¿|¡|,|;|:|_|\[|{|}|]|\+|\*|\~|<|>|\'|\"|’/g
        caracteres: /[^a-zA-Z0-9 ]/g,
		//char_i: /\(|\)|,|`|;|:|=|#|\/|\.|@|\[|\]|\|«|»|\*|'/g,
        char_i : /[()`,;:=#\/.@[\]|«»*']/g,
        cargando: '<i id="check-titulo-load" class="fa fa-spinner fa-pulse" aria-hidden="true" style="color: #ff8000; display: true"></i>',
        estatus:{
            A: 'Sin movimiento',
            R: 'En revisión',
            P: 'Completado - S/P',
            C: 'Completado',
            B: 'No indizable',
			D: 'Corrección',
            APC: 'Sin movimiento PC',
            RPC: 'En revisión PC',
            CPC: 'Completado PC',
        },
		estatusPC:{
            A: 'Sin movimiento PC',
            R: 'En revisión PC',
            C: 'Completado PC',
        },
        color_estatus:{
            R: 'goldenrod',
            P: '#d96d00',
            C: 'darkgreen',
            B: 'darkred'
        },
        idiomas:{
            'Español': 'spa',
            'Portugués': 'por',
            'Inglés': 'eng',
            'Italiano': 'ita',
            'Francés': 'fre',
            'Alemán': 'ger',
            'Ruso': 'rus'
        },
        meses:{
            '1': 'Enero',
            '2': 'Febrero',
            '3': 'Marzo',
            '4': 'Abril',
            '5': 'Mayo',
            '6': 'Junio',
            '7': 'Julio',
            '8': 'Agosto',
            '9': 'Septiembre',
            '10': 'Octubre',
            '11': 'Noviembre',
            '12': 'Diciembre',
        },
        palabra_clave: '<div class="pc-chip-item"><button id="<palabra-slug>" class="btn badge-secondary esp palabra_clave pc-chip" type="button">'+
                        '<span class="pc-chip-text"><palabra></span><span class="badge"><num></span>'+
                        '<div id="<palabra-slug>-sustituye"></div>'+
                        '</button><i id="e-<palabra>-<palabra-slug>" class="fa fa-pencil edita_palabra" aria-hidden="true"></i></div>',
        palabra_clave_n: '<div class="pc-chip-item"><button id="<palabra-slug>" class="btn new_p badge-secondary esp palabra_clave pc-chip" type="button">'+
                        '<span class="pc-chip-text"><palabra></span><span class="badge"><num></span>'+
                        '<div id="<palabra-slug>-sustituye"></div>'+
                        '</button></div>',
        keyword: '<div class="pc-chip-item"><button id="<palabra-slug>" class="btn badge-secondary keyword palabra_clave pc-chip" type="button">'+
                        '<span class="pc-chip-text"><palabra></span><span class="badge"><num></span>'+
                        '<div id="<palabra-slug>-sustituye"></div>'+
                        '</button><i id="e-<palabra>-<palabra-slug>" class="fa fa-pencil edita_keyword" aria-hidden="true"></i></div>',
        keyword_n: '<div class="pc-chip-item"><button id="<palabra-slug>" class="btn new_k badge-secondary keyword palabra_clave pc-chip" type="button">'+
                        '<span class="pc-chip-text"><palabra></span><span class="badge"><num></span>'+
                        '<div id="<palabra-slug>-sustituye"></div>'+
                        '</button></div>',
        palabra_clave_sustituye: '<br><center><i class="fa fa-arrow-down" aria-hidden="true"></i><center><br><palabra> <span class="badge"><num></span>'
    },   
    var: {
        //servidor: 'http://localhost:5000',
        //app: '',
        servidor: 'https://biblat.unam.mx',
        app: '/scielo-claper',
        usuariosJSON: [],
        analistasJSON: [],
        documentoJSON: '',
        autoresJSON: '',
        institucionesJSON: '',
        revistasJSON: [],
        init: true,
        url_oai: '',
        data: '',
        revistas: '',
        revistasAsignadas: [],
        palabras_clave: [],
        // Catálogo ONLINE: sólo conserva términos relevantes del artículo actual.
        // El catálogo completo se descarga por páginas únicamente al exportar portátil.
        palabras_clave0: [],
        catalogo_pc_sistema: null,
        palabras_clave_n: [],
		palabras_sustituye: [],
        keywords: [],
        keywords0: [],
        keywords_n: [],
        count_palabras_clave: 0,
        count_keywords: 0,
        revista: {},
        registros:{},
        count_titulos: 0,
        numeros:'',
        corporativo: 0,
        url_ia:'',
        arr_busca_pdf: [],
        tiempo_analisis: 0,
        tiempo_inactividad: 0,
        recargando: false,
        solo_lectura: false,
        fechaActual: (new Date()).getFullYear() + '-' + ('0' + ((new Date()).getMonth() + 1)).slice(-2) + '-' + ('0' + (new Date()).getDate()).slice(-2),
        institucion_anterior: '',
        institucion_cambio: '',
        institucion_diccionario: {},
        // Cache del indicador IA para no consultar dos veces el mismo sistema al paginar.
        ia_status_cache: {},
        ia_status_pendientes: {},
        // Estado masivo para el filtro "Palabras clave" (insignia IA).
        ia_status_masivo_cargado: false,
        ia_status_masivo_peticion: null,
		selectedData: '',
		termino_busqueda_catalogo: '',
        // Preferencia global para Ciudad, Institución y Dependencia.
        // Se conserva en localStorage y puede cambiarse en cualquier momento.
        orden_catalogos_institucionales: 'frecuencia',
        tabla: '<table id="tbl_articulos" class="display responsive nowrap" style="width:100%;font-size:11px;table-layout:fixed">' +
                            '<thead>' +
                                '<tr>' +
                                    '<th rowspan="1" style="max-width:150px">Revista</th>' +
                                    '<th rowspan="1" style="max-width:60px">ISSN</th>' +
                                    '<th rowspan="1" style="max-width:60px">Número</th>' +
                                    '<th rowspan="1" >Artículo</th>' +
                                    '<th rowspan="1" style="max-width:60px">Url 1</th>' +
                                    '<th rowspan="1" style="max-width:60px">Url 2</th>' +
                                    '<th rowspan="1" style="max-width:60px">Fecha<br>asignado</th>' +
                                    '<th rowspan="1" style="max-width:60px">Fecha<br>completado</th>' +
                                    '<th rowspan="1" style="max-width:100px">Estatus</th>' +
                                '</tr>'+
                            '</thead>' +
                            '<tbody id="body_revistas"><body></tbody></table>',
        tr: '<tr><td><revista></td>\n\
            <td><issn></td>\n\
            <td><numero></td>\n\
            <td><span id="<id>" class="<class> <sistema>" style="<style>"><art></span></td>\n\
            <td><a href="<url1>" target="_blank"><texto1></a></td>\n\
            <td><a href="<url2>" target="_blank"><texto2></a></td>\n\
            <td><fecha></td>\n\
            <td><fecha_c></td>\n\
            <td>\n\
                <div class="estatus-cell" style="display:flex;flex-direction:column;align-items:flex-start;gap:3px;white-space:normal;min-width:0">\n\
                    <div class="estatus-principal">\n\
                        <span id="estatus-<id_estatus>" style="background-color:<color>" class="badge"><estatus></span>\n\
                    </div>\n\
                    <div class="estatus-indicadores" style="display:flex;align-items:center;flex-wrap:wrap;gap:4px;max-width:100%">\n\
                        <span id="pc-status-<sistema_pc>" class="pc-status-slot"><pc_status></span>\n\
                        <span class="ia-status-slot" data-sistema="<sistema_ia>"></span>\n\
                    </div>\n\
                    <div class="estatus-acciones" style="display:flex;align-items:center;flex-wrap:nowrap;gap:4px">\n\
                        <span class="consulta-status-slot" data-sistema="<sistema_consulta>"><consulta></span>\n\
                        <span class="reabrir-status-slot" data-sistema="<sistema_reabrir>"><reabrir></span>\n\
                    </div>\n\
                </div>\n\
            </td>',
        barra_avance:   '<div class="progress-bar progress-bar-warning progress-bar-striped" role="progressbar" aria-valuenow="<avance>" aria-valuemin="0" aria-valuemax="100" style="width: <avance>%">' +
                        '<span style="color:black"><b><avance> %</b></span>' +
                        '</div>',
        html_institucion: ' <div id="div-institucion-<id>"> \n\
                            <div class="row"> \n\
                                <div class="col-xs-12" style="text-align: right"> \n\
                                    <button id="borra-institucion-<id>" type="button" class="btn btn-default btn-sm borra-institucion institucion"> \n\
                                        <span class="glyphicon glyphicon-remove" aria-hidden="true" style="color: #ff8000;"></span> Borrar Institución \n\
                                    </button> \n\
                                </div> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <div class="col-xs-6"> \n\
                                    <span><b>País:</b></span><br><select id="pais-<id>" style="width: 100%" class="form-control paises institucion"> </select> \n\
                                </div> \n\
                                <div class="col-xs-6 div-ciudad" style="display:true;"> \n\
                                    <span><b>Ciudad:</b></span><br>\n\
                                    <div id="div-ciudad-<id>" style="display: true" class="institucion">\n\
                                        <select id="ciudad-<id>" style="width: 100%" class="ciudades form-control institucion" data-toggle="tooltip" data-placement="top"> </select> \n\
                                    </div>\n\
                                    <i id="ciudad-<id>-load" class="fa fa-spinner fa-pulse institucion" aria-hidden="true" style="color: #ff8000; display: none"></i>\n\
                                </div> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <br> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <br> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <div class="col-xs-6"> \n\
                                    <span><b>Institución:</b></span><br><select id="institucion-<id>" style="width: 100%" class="form-control instituciones institucion"> </select> \n\
                                    <div id="div-valor-anterior-<id>" style="font-size:12px; display: none; "> \n\
                                        <span><b>Corrección en registros anteriores:</b></span> <span id="valor-anterior-<id>"></span>\n\
                                    </div> \n\
                                    <div id="check-ins-<id>" style="display: none" class="institucion"> \n\
                                        <i class="fa fa-file-pdf-o" aria-hidden="true" style="color: darkred"></i> \n\
                                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i> \n\
                                        <span id="check-ins-<id>-texto" style="display: false" class="institucion"></span> \n\
                                        <i id="check-ins-<id>-load" class="fa fa-spinner fa-pulse institucion" aria-hidden="true" style="color: #ff8000; display: true"></i> \n\
                                        <i id="check-ins-<id>-broken" class="fa fa-chain-broken institucion" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-ins-<id>-false" class="fa fa-exclamation-circle institucion" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-ins-<id>-half" class="fa fa-star-half-o institucion" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-ins-<id>-true" class="fa fa-star institucion" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                    </div> \n\
                                    <div id="check-ins-bib-<id>" style="display: none" class="autor"> \n\
                                        <img id="check-ins-bib" src="/img/biblat_ico.png" style="height: 15px"/> \n\
                                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i> \n\
                                        <i id="check-ins-bib-<id>-true" class="fa fa-star autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <span id="check-ins-bib-<id>-texto" style="display:false; font-size:12px" class="autor"></span> \n\
                                        <i id="check-ins-bib-<id>-load" class="fa fa-spinner fa-pulse autor" aria-hidden="true" style="color: #ff8000; display: true"></i> \n\
                                        <i id="check-ins-bib-<id>-broken" class="fa fa-chain-broken autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-ins-bib-<id>-false" class="fa fa-exclamation-circle autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <div id="div-sug-ciudad-<id>" style="display: none" class="institucion">\n\
                                        <ul style="font-size:12px"><li>\n\
                                            <span><b>Sugerencias de ciudad por institución:</b>&nbsp;&nbsp<i id="check-ins-bib-<id>-expand" class="fa fa-sort-asc" aria-hidden="true" style="cursor: pointer;display:none"></i></span>\n\
                                            <br><ul id="sug-ciudad-<id>"> </ul> \n\
                                        <i id="sug-ciudad-<id>-load" class="fa fa-spinner fa-pulse institucion" aria-hidden="true" style="color: #ff8000; display: none"></i>\n\
                                        </li></ul>\n\
                                        </div>\n\
                                    </div> \n\
                                </div> \n\
                                <div class="col-xs-6"> \n\
                                    <div id="div-dependencia-<id>" style="display: true" class="institucion">\n\
                                        <span><b>Dependencia:</b></span><br><select id="dependencia-<id>" style="width: 100%" class="form-control dependencias institucion"> </select> \n\
                                    </div>\n\
                                    <i id="dependencia-<id>-load" class="fa fa-spinner fa-pulse institucion" aria-hidden="true" style="color: #ff8000; display: none"></i>\n\
                                </div> \n\
                            </div> \n\
                             <div class="row"> \n\
                                <div class="col-xs-6"> \n\
                                </div> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <br>\n\
                                <div class="col-xs-5"><hr style="border-width: 5px;"> </div><div class="col-xs-2"><br><center>- <b><span id="numIns-<id>"><id></span></b> -</center></div><div class="col-xs-5"><hr style="border-width: 5px;"> </div>\n\
                            </div>\n\
                            <div class="row"> \n\
                                <br><br>\n\
                            </div>',
        html_autor:' <div id="div-autor-<id>"> \n\
                            <div class="row"> \n\
                                <div class="col-xs-12" style="text-align: right"> \n\
                                    <button id="borra-autor-<id>" type="button" class="btn btn-default btn-sm borra-autor autor"> \n\
                                        <span class="glyphicon glyphicon-remove" aria-hidden="true" style="color: #ff8000;"></span> Borrar Autor \n\
                                    </button> \n\
                                </div> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <div class="col-sm-6"> \n\
                                    <span><b>Nombre:</b></span><br><input id="nombre-<id>" style="min-width: 100%" type="text" class="autor nombres" data-toggle="tooltip" data-placement="top" title="Presione [Enter] para realizar revisión"> \n\
                                    <div id="check-nombre-pdf-<id>" style="display: none"> \n\
                                        <i class="fa fa-file-pdf-o" aria-hidden="true" style="color: darkred"></i> \n\
                                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i> \n\
                                        <span id="check-nombre-pdf-<id>-texto" style="display: false"></span> \n\
                                        <i id="check-nombre-pdf-<id>-load" class="fa fa-spinner fa-pulse" aria-hidden="true" style="color: #ff8000; display: true"></i> \n\
                                        <i id="check-nombre-pdf-<id>-broken" class="fa fa-chain-broken" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-pdf-<id>-false" class="fa fa-exclamation-circle" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-pdf-<id>-half" class="fa fa-star-half-o" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-pdf-<id>-true" class="fa fa-star" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                    </div> \n\
                                    <div id="check-nombre-bib-<id>" style="display: none" class="autor"> \n\
                                        <img id="check-nombre-bib" src="/img/biblat_ico.png" style="height: 15px"/> \n\
                                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i> \n\
                                        <i id="check-nombre-bib-<id>-true" class="fa fa-star autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-bib-<id>-load" class="fa fa-spinner fa-pulse autor" aria-hidden="true" style="color: #ff8000; display: true"></i> \n\
                                        <i id="check-nombre-bib-<id>-broken" class="fa fa-chain-broken autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-bib-<id>-false" class="fa fa-exclamation-circle autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        &nbsp;&nbsp<i id="check-nombre-bib-<id>-expand" class="fa fa-sort-asc" aria-hidden="true" style="cursor: pointer;display:none"></i></span> \n\
                                        <span id="check-nombre-bib-<id>-texto" style="display:false; font-size:12px" class="autor"></span> \n\
                                    </div> \n\
                                    <div id="check-nombre-<id>" style="display: none" class="autor"> \n\
                                        <img id="check-nombre-orcid" src="/img/orcid.png" style="height: 15px"/> \n\
                                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i> \n\
                                        <i id="check-nombre-<id>-true" class="fa fa-star autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-<id>-load" class="fa fa-spinner fa-pulse autor" aria-hidden="true" style="color: #ff8000; display: true"></i> \n\
                                        <i id="check-nombre-<id>-broken" class="fa fa-chain-broken autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-<id>-half" class="fa fa-star-half-o autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-nombre-<id>-false" class="fa fa-exclamation-circle autor" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        &nbsp;&nbsp<i id="check-nombre-<id>-expand" class="fa fa-sort-asc" aria-hidden="true" style="cursor: pointer;display:none"></i></span> \n\
                                        <span id="check-nombre-<id>-texto" style="display:false; font-size:12px" class="autor"></span> \n\
                                    </div> \n\
                                </div> \n\
                                <div class="col-sm-6"> \n\
                                    <span><b>ORCID:</b></span><br><input id="orcid-<id>" style="min-width: 100%" type="text" class="autor orcids" data-toggle="tooltip" data-placement="top" title="Presione [Enter] para realizar revisión"> \n\
                                    <div id="check-orcid-pdf-<id>" style="display: none" class="orcid"> \n\
                                        <i class="fa fa-file-pdf-o" aria-hidden="true" style="color: darkred"></i> \n\
                                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i> \n\
                                        <i id="check-orcid-pdf-<id>-load" class="fa fa-spinner fa-pulse orcid" aria-hidden="true" style="color: #ff8000; display: true"></i> \n\
                                        <i id="check-orcid-pdf-<id>-broken" class="fa fa-chain-broken orcid" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-orcid-pdf-<id>-false" class="fa fa-exclamation-circle orcid" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-orcid-pdf-<id>-true" class="fa fa-star orcid" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                    </div> \n\
                                    <div id="check-orcid-<id>" style="display: none" class="orcid"> \n\
                                        <img id="check-orcid-orcid" src="/img/orcid.png" style="height: 15px"/> \n\
                                        <i class="fa fa-long-arrow-right" aria-hidden="true"></i> \n\
                                        <i id="check-orcid-<id>-load" class="fa fa-spinner fa-pulse orcid" aria-hidden="true" style="color: #ff8000; display: true"></i> \n\
                                        <i id="check-orcid-<id>-broken" class="fa fa-chain-broken orcid" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-orcid-<id>-false" class="fa fa-exclamation-circle orcid" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        <i id="check-orcid-<id>-true" class="fa fa-star orcid" aria-hidden="true" style="color: #ff8000; display: none"></i> \n\
                                        &nbsp;&nbsp<i id="check-orcid-<id>-expand" class="fa fa-sort-asc" aria-hidden="true" style="cursor: pointer;display:none"></i></span> \n\
                                        <span id="check-orcid-<id>-texto" style="display:false; font-size:12px" class="orcid"></span> \n\
                                    </div> \n\
                                </div> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <br> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <div class="col-sm-11 col-md-6"> \n\
                                    <span><b>Institución:</b></span><br><select id="a-institucion-<id>" style="width: 100%" type="text" class="a-instituciones autor"> </select> \n\
                                </div> \n\
                                <!--div class="col-md-1"> \n\
                                    <br> \n\
                                    <i class="fa fa-refresh actualiza-instituciones" aria-hidden="true" title="Actualizar instituciones" style="color: #ff8000; cursor: pointer"></i>\n\
                                </div--> \n\
                            </div> \n\
                            <div class="row"> \n\
                                <br>\n\
                                <div class="col-xs-5"><hr style="border-width: 5px;"> </div><div class="col-xs-2"><br><center>- <b><span id="numAut-<id>"><id></span></b> -</center></div><div class="col-xs-5"><hr style="border-width: 5px;"> </div>\n\
                            </div>\n\
                    </div>',
        html_titulo: '      <div id="div_titulo_na-<id>"> \
                            <br><span><b>Título del artículo:</b></span><br> \
                            <input id="titulo_na-<id>" style="min-width: 90%" type="text" data-placement="top"> \
                            <span id="borra-titulo_na-<id>" class="glyphicon glyphicon-remove borra-titulo" aria-hidden="true" style="color: #ff8000;cursor:pointer"></span> \
                            <br><span><b>Páginas artículo:</b></span><br> \
                            <input id="de_na-<id>" style="min-width: 10%" type="text" data-placement="top" placeholder="Página inicial"> - \
                            <input id="a_na-<id>" style="min-width: 10%" type="text" data-placement="top" placeholder="Página final"> \
                            </div>',
        li: '<li><a class="li-filtro2" id="<id>"><val></a></li>',
        opciones_paises: '',
        a_opciones_instituciones: '',
        texto_pdf: '',
        // La consulta PDF nunca bloquea la apertura de la ficha ni muestra un estado global.
        pdf_revision_token: 0,
        pdf_revision_xhr: null,
        pdf_revision_habilitada: false,
        catalogos: { 
                        tipo_documento: [],
                        disciplina: [],
                        disciplina_eng: [],
                        subdisciplinas_traduccion: {},
                        pais: [],
                        pais_slug: [],
                    },
        max_largo_pais: 0,
        sistema: '',
        titulo_flotante_actual: '',
        titulo_flotante_replegado: false,
        cambios_de_inicio: true,
        cambios_documento: false,
        cambios_pc: false,
        pc_guardando: false,
        pc_manual_id_seq: 0, // ids DOM distintos incluso cuando las variantes comparten slug
        cambios_autor: false,
        cambios_institucion: false
    },

    /*
     * Tooltips seguros.
     *
     * La pantalla recrea muchos Select2 dinámicamente. Inicializar el plugin
     * tooltip sobre todos los .select2-container deja instancias asociadas a
     * elementos ocultos o sustituidos y algunas terminan calculando su posición
     * desde (0,0), por eso aparecían en la esquina inferior izquierda.
     *
     * Para estos controles conservamos únicamente el atributo title nativo del
     * navegador. Antes se destruye cualquier instancia jQuery UI/Bootstrap que
     * hubiera quedado asociada al elemento y se eliminan tooltips huérfanos.
     */
    tooltip_seguro: function(selector) {
        var $els = $(selector);
        if(!$els.length){
            return;
        }

        $els.each(function(){
            var $el = $(this);
            var titulo = $el.attr('title') || $el.data('ui-tooltip-title') || '';

            try{
                if($el.data('ui-tooltip')){
                    $el.tooltip('destroy');
                }
            }catch(e){}

            try{
                if($el.data('bs.tooltip')){
                    $el.tooltip('destroy');
                }
            }catch(e){}

            $el.removeAttr('aria-describedby');
            if(titulo){
                $el.attr('title', titulo);
            }
        });

        // Limpia globos que hayan quedado ligados a un elemento Select2 ya reemplazado.
        $('.ui-tooltip[role="tooltip"], body > .tooltip[role="tooltip"]').remove();
    },

    /*
     * Las subdisciplinas sugeridas por IA ya no se precargan en el select.
     * Se muestran como alternativas independientes debajo del campo y el
     * analista decide si usa la primera, la segunda o cualquier otra del catálogo.
     */

    /*
     * Sugerencia de disciplina:
     * - nunca se selecciona automáticamente;
     * - se muestra cuando el selector está vacío o conserva exactamente la
     *   sugerencia IA;
     * - si el analista elige otra disciplina, la sugerencia y su sustento se
     *   ocultan para no dejar evidencia que ya no corresponde a la selección.
     */
    actualiza_sugerencias_disciplina: function(n){
        if(class_av.var.solo_lectura === true){
            return;
        }

        var $disciplina = $('#disciplina'+n);
        var $contenedor = $('#sugerencias-disciplina'+n);

        if(!$disciplina.length || !$contenedor.length){
            return;
        }

        var actual = String($disciplina.val() || '').trim();
        var sugerida = String($disciplina.data('ia-sugerida') || '').trim();
        var mostrar = (
            sugerida !== '' &&
            (actual === '' || actual === sugerida) &&
            $contenedor.find('.clasificacion-sugerencia-card').length > 0
        );

        $contenedor.toggle(mostrar);
        $contenedor.find('.clasificacion-sugerencia-card').each(function(){
            var valor = String($(this).attr('data-valor') || '').trim();
            $(this).toggleClass('seleccionada', mostrar && actual !== '' && actual === valor);
        });
    },

    /*
     * Las dos sugerencias de subdisciplina sólo permanecen visibles mientras:
     * 1) la disciplina elegida sea la disciplina sugerida por IA, y
     * 2) la subdisciplina esté vacía o sea una de las sugerencias IA.
     *
     * Si el analista selecciona una subdisciplina diferente, ambas sugerencias
     * y sus sustentos se ocultan. Al limpiar el selector vuelven a mostrarse.
     */
    actualiza_sugerencias_subdisciplina: function(n){
        if(class_av.var.solo_lectura === true){
            return;
        }

        var $disciplina = $('#disciplina'+n);
        var $subdisciplina = $('#subdisciplina'+n);
        var $contenedor = $('#sugerencias-subdisciplina'+n);

        if(!$disciplina.length || !$subdisciplina.length || !$contenedor.length){
            return;
        }

        var disciplinaActual = String($disciplina.val() || '').trim();
        var disciplinaIA = String($disciplina.data('ia-sugerida') || '').trim();
        var subActual = String($subdisciplina.val() || '').trim();
        var sugerencias = $subdisciplina.data('ia-sugerencias') || [];

        if(!Array.isArray(sugerencias)){
            sugerencias = [];
        }

        var subEsSugerida = sugerencias.some(function(valor){
            return String(valor || '').trim() === subActual;
        });

        var mostrar = (
            disciplinaIA !== '' &&
            disciplinaActual === disciplinaIA &&
            $contenedor.find('.clasificacion-sugerencia-card').length > 0 &&
            (subActual === '' || subEsSugerida)
        );

        $contenedor.toggle(mostrar);

        $contenedor.find('.clasificacion-sugerencia-card').each(function(){
            var valor = String($(this).attr('data-valor') || '').trim();
            $(this).toggleClass('seleccionada', mostrar && subActual !== '' && subActual === valor);
        });
    },

    /*
     * Conservamos el nombre de esta función porque ya se invoca desde los
     * eventos change existentes. Ahora sólo sincroniza las tarjetas IA de
     * disciplina/subdisciplina con la selección actual.
     */
    actualiza_evidencia_clasificacion: function(tipo, n){
        if(class_av.var.solo_lectura === true){
            return;
        }

        class_av.actualiza_sugerencias_disciplina(n);
        class_av.actualiza_sugerencias_subdisciplina(n);

        var bloqueVisible =
            $('#sugerencias-disciplina'+n).is(':visible') ||
            $('#sugerencias-subdisciplina'+n).is(':visible');

        $('#clasificacion-origen-'+n).toggle(bloqueVisible);

        var existeSustentoVisible =
            $('.clasificacion-sugerencias-ia:visible').length > 0;

        $('#clasificacion_ayuda_ia').toggle(existeSustentoVisible);
    },

    initClient: function() {
        /*
         * Carga inicial robusta.
         *
         * Antes el overlay global sólo terminaba después de leer Google Sheets.
         * Si fallaba GetAccessTokenFromServiceAccount(), gapi o la petición a
         * Sheets, la promesa podía quedar rechazada fuera de los .catch() y el
         * usuario veía "Espere un momento..." indefinidamente.
         *
         * Esta función centraliza el cierre del loading y evita recargas en bucle.
         */
        var cargaInicialTerminada = false;
        var watchdogCarga = null;

        var finalizarCargaInicial = function(mensaje){
            if(cargaInicialTerminada){
                return;
            }
            cargaInicialTerminada = true;

            if(watchdogCarga){
                clearTimeout(watchdogCarga);
                watchdogCarga = null;
            }

            loading.end();

            if(mensaje){
                class_av.mensaje(mensaje);
            }
        };

        /*
         * No dejamos el bloqueo visual infinito. Si Google tarda demasiado,
         * liberamos la pantalla y avisamos. La petición puede todavía terminar
         * después; en ese caso los catálogos se inicializan normalmente.
         */
        /*
        * Si los catálogos tardan más de 20 segundos,
        * recargamos la página automáticamente una sola vez.
        */
       watchdogCarga = setTimeout(function() {

           if (!sessionStorage.getItem('reintentoCatalogos')) {

               sessionStorage.setItem('reintentoCatalogos', '1');

               window.location.reload();

           } else {

               finalizarCargaInicial(
                   'No fue posible cargar los catálogos. ' +
                   'Por favor, intente recargar la página.'
               );

           }

       }, 20000);

        $.when(
            class_utils.getResource('/datos/articulos/'),
            class_utils.getResource('/datos/tabla_by_user/usuario_institution_dic')
        )
        .then(function(resp_articulos, resp_institucion_dict){

            /*
             * Los catálogos de palabras clave ya NO se descargan completos al iniciar.
             */
            class_av.var.palabras_clave0 = [];
            class_av.var.keywords0 = [];
            class_av.var.catalogo_pc_sistema = null;

            class_av.var.articulosJSON = resp_articulos[0];
            if(resp_institucion_dict[0].length !== 0){
                if(resp_institucion_dict[0][0].instituciones){
                    class_av.var.institucion_diccionario = JSON.parse(resp_institucion_dict[0][0].instituciones);
                }
            }

            /* La tabla puede mostrarse aun mientras terminan de cargar los catálogos. */
            class_av.setTabla(class_av.var.articulosJSON);

            var object = {
                private_key: env.P_K,
                client_email: b(env.C_E),
                scopes: class_av.cons.SCOPES,
            };

            if(typeof gapi === 'undefined' || typeof gapi.load !== 'function'){
                finalizarCargaInicial(
                    'No fue posible cargar el servicio de catálogos de Google. ' +
                    'Revise la conexión y recargue la página.'
                );
                return;
            }

            gapi.load('client', function(){
                /*
                 * Importante: el callback ya no es async sin protección.
                 * Encadenamos explícitamente el token para poder capturar cualquier
                 * rechazo y cerrar siempre el overlay.
                 */
                Promise.resolve()
                .then(function(){
                    return GetAccessTokenFromServiceAccount.do(object);
                })
                .then(function(token){
                    gapi.auth.setToken(token);
                    return gapi.client.init({
                        discoveryDocs: class_av.cons.DISCOVERY_DOCS,
                    });
                })
                .then(function(){
                    return gapi.client.sheets.spreadsheets.values.get({
                        spreadsheetId: b(env.sId),
                        range: 'Catálogos',
                    });
                })
                .then(function(response){
                    var catalogos = response.result.values || [];

                    if(!catalogos.length || !catalogos[0]){
                        throw new Error('La hoja Catálogos no devolvió información.');
                    }

                    /* Reinicia estos arreglos por si initClient llega a ejecutarse de nuevo. */
                    class_av.var.catalogos['tipo_documento'] = [];
                    class_av.var.catalogos['disciplina'] = [];
                    class_av.var.catalogos['disciplina_eng'] = [];
                    class_av.var.catalogos['subdisciplinas_traduccion'] = {};
                    class_av.var.catalogos['pais'] = [];
                    class_av.var.catalogos['pais_slug'] = [];
                    class_av.var.max_largo_pais = 0;

                    var id_tipo_documento = catalogos[0].indexOf('Tipo de documento');
                    var id_disciplina = catalogos[0].indexOf('Disciplina');
                    var id_disciplina_eng = catalogos[0].indexOf('Discipline');
                    var id_pais = catalogos[0].indexOf('País');

                    if(id_tipo_documento < 0 || id_disciplina < 0 || id_disciplina_eng < 0 || id_pais < 0){
                        throw new Error('La hoja Catálogos no contiene todas las columnas esperadas.');
                    }

                    $.each(catalogos, function(i, val){
                        if(i <= 0){
                            return;
                        }

                        var tipo = (val[id_tipo_documento] == null ? '' : String(val[id_tipo_documento])).trim();
                        var disciplina = (val[id_disciplina] == null ? '' : String(val[id_disciplina])).trim();
                        var disciplinaEng = (val[id_disciplina_eng] == null ? '' : String(val[id_disciplina_eng])).trim();
                        var pais = (val[id_pais] == null ? '' : String(val[id_pais])).trim();

                        if(tipo !== ''){
                            class_av.var.catalogos['tipo_documento'].push(tipo);
                        }

                        if(disciplina !== ''){
                            var arr_disc = disciplina.split(';');
                            var disc = arr_disc[0].trim();
                            class_av.var.catalogos['disciplina'].push(disc);
                            class_av.var.catalogos[disc] = arr_disc.splice(1);
                        }

                        if(disciplinaEng !== ''){
                            var arr_disc_eng = disciplinaEng.split(';');
                            var disc_eng = arr_disc_eng[0].trim();
                            class_av.var.catalogos['disciplina_eng'].push(disc_eng);
                            class_av.var.catalogos[disc_eng] = arr_disc_eng.splice(1);
                        }

                        // La misma FILA de Google Sheets contiene la disciplina y
                        // sus subdisciplinas correspondientes en ambos idiomas:
                        // Disciplina: disciplina ES;sub1 ES;sub2 ES
                        // Discipline: discipline EN;sub1 EN;sub2 EN
                        // Evitamos emparejar sólo por el índice global de disciplina,
                        // pues una celda vacía podría desplazar las correspondencias.
                        if(disciplina !== '' && disciplinaEng !== ''){
                            var partesEs = disciplina.split(';').map(function(v){return v.trim();});
                            var partesEn = disciplinaEng.split(';').map(function(v){return v.trim();});
                            var claveDisc = class_av.pc_clave_subdisciplina(partesEs[0]);
                            if(!class_av.var.catalogos.subdisciplinas_traduccion[claveDisc]){
                                class_av.var.catalogos.subdisciplinas_traduccion[claveDisc] = {};
                            }
                            if(partesEs.length !== partesEn.length){
                                console.warn('Catálogo bilingüe con distinto número de subdisciplinas:',
                                    partesEs[0], partesEs.length - 1, partesEn.length - 1);
                            }
                            for(var j=1; j < Math.min(partesEs.length, partesEn.length); j++){
                                if(partesEs[j] && partesEn[j]){
                                    var claveSub = class_av.pc_clave_subdisciplina(partesEs[j]);
                                    class_av.var.catalogos.subdisciplinas_traduccion[claveDisc][claveSub] = partesEn[j];
                                }
                            }
                        }

                        if(pais !== ''){
                            class_av.var.catalogos['pais'].push(pais);
                        }
                    });

                    /**************************************************/
                    var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                    $.each(class_av.var.catalogos['tipo_documento'], function(i, val){
                        options += class_av.cons.option.replace('<valor>', val).replace('<opcion>', val);
                    });

                    $('#tipo_documento').html(options);
                    $('#tipo_documento').off('change.catalogos').on('change.catalogos', function(){
                        class_av.var.cambios_documento = (true && !class_av.var.cambios_de_inicio);

                        if($('#tipo_documento').val() == 'Errata'){
                            $('#div_busca_original').show();
                        }else{
                            $('#sistema_original').text('');
                            $('#titulo_original').text('');
                            $('#div_busca_original').hide();
                        }

                        if($('#tipo_documento').val() == 'Documento retractado' || $('#tipo_documento').val() == 'Errata'){
                            $('#row_errata').css('border-top', 'solid');
                            $('#row_errata').css('border-bottom', 'solid');
                            $('#row_errata').css('border-color', 'lightgrey');
                            $('#row_errata').css('border-width', '1px');
                            $('#div_nota_general').show();
                            $('#nota_general').val('');
                            if($('#tipo_documento').val() == 'Documento retractado'){
                                $('#txt_nota_general').html('<b>Nota general:</b>');
                            }else{
                                $('#txt_nota_general').html('<b>Nota general (Documento original):</b>');
                            }
                        }else{
                            $('#row_errata').css('border-top', '');
                            $('#row_errata').css('border-bottom', '');
                            $('#row_errata').css('border-color', '');
                            $('#row_errata').css('border-width', '');
                            $('#nota_general').val('');
                            $('#div_nota_general').hide();
                        }
                    });
                    $('#tipo_documento').select2({tags: false, placeholder: 'Seleccione un tipo de documento', allowClear: true});

                    /**************************************************/
                    options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                    $.each(class_av.var.catalogos['pais'], function(i, val){
                        options += class_av.cons.option.replace('<valor>', val).replace('<opcion>', val);
                        class_av.var.catalogos['pais_slug'].push(class_utils.slug(val));
                        if(val.split(' ').length > class_av.var.max_largo_pais){
                            class_av.var.max_largo_pais = val.split(' ').length;
                        }
                    });
                    class_av.var.opciones_paises = options;

                    /**************************************************/
                    options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                    $.each(class_av.var.catalogos['disciplina'], function(i, val){
                        options += class_av.cons.option.replace('<valor>', val).replace('<opcion>', val);
                    });

                    $('#disciplina1').html(options);
                    $('#disciplina2').html(options);
                    $('#disciplina3').html(options);

                    $('.disciplina').off('change').on('change', function(){
                        var id_dis = this.id.slice(-1);
                        var disc = $('#disciplina'+id_dis).val();

                        class_av.actualiza_evidencia_clasificacion('disciplina', id_dis);
                        class_av.actualiza_evidencia_clasificacion('subdisciplina', id_dis);

                        if(disc == null || disc == ''){
                            $('#divSubdisciplina'+id_dis).hide();
                            $('#subdisciplina'+id_dis).val(null).trigger('change');
                            return false;
                        }

                        if(disc == '' || !class_av.var.catalogos.hasOwnProperty(disc)){
                            $('#divSubdisciplina'+id_dis).hide();
                            $('#subdisciplina'+id_dis).val(null).trigger('change');
                            $('#disciplina'+id_dis).val(null).trigger('change');
                        }else{
                            $('#divSubdisciplina'+id_dis).show();

                            var subOptions = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                            $.each(class_av.var.catalogos[disc], function(i, val){
                                subOptions += class_av.cons.option.replace('<valor>', val).replace('<opcion>', val);
                            });

                            $('#subdisciplina'+id_dis).html(subOptions);
                            $('#subdisciplina'+id_dis)
                                .off('change.clasificacionIA')
                                .on('change.clasificacionIA', function(){
                                    class_av.actualiza_evidencia_clasificacion('subdisciplina', id_dis);
                                    class_av.var.cambios_documento = (true && !class_av.var.cambios_de_inicio);
                                });
                            $('#subdisciplina'+id_dis).select2({tags: false, placeholder: 'Seleccione una subdisciplina', allowClear: true});
                        }

                        class_av.var.cambios_documento = (true && !class_av.var.cambios_de_inicio);
                    });

                    $('.disciplina').select2({tags: false, placeholder: 'Seleccione una disciplina', allowClear: true});

                    finalizarCargaInicial();
                })
                .catch(function(error){
                    console.error('Error al cargar catálogos iniciales:', error);
                    finalizarCargaInicial(
                        'No fue posible terminar de cargar los catálogos. ' +
                        'Revise la conexión e intente recargar la página.'
                    );
                });
            });
        })
        .fail(function(xhr){
            console.error('Error al cargar datos iniciales:', xhr);
            finalizarCargaInicial(
                'No fue posible cargar los datos iniciales. ' +
                'Si su sesión expiró, recargue la página para iniciar sesión nuevamente.'
            );
        });
    },

    initRevistas: function() {
        if (class_av.var.init){
            class_av.var.init = false;
            var object = {
                private_key: env.P_K,
                client_email: b(env.C_E),
                scopes: class_av.cons.SCOPES,
            };
            gapi.load("client", async function(){
                gapi.auth.setToken(await GetAccessTokenFromServiceAccount.do(object));
                gapi.client.init({
                    discoveryDocs: class_av.cons.DISCOVERY_DOCS,
                }).then(function () {
                    //Lectura de hoja de cálculo, se requiere el ID y la hoja de la que leerá
                    gapi.client.sheets.spreadsheets.values.get({
                        spreadsheetId: b(env.sId),
                        range: b(env.s),
                    }).then(function(response) {
                        var revistas = response.result.values;
                        var options = '';
                        $.each(revistas, function(i, val){
                                if(i>0){
                                        class_av.var.revistasJSON.push(JSON.parse(JSON.stringify(Object.assign({}, val))));
                                }
                        });
                        class_av.var.revistasJSON.sort(class_utils.order_by(0));
                    }).catch(function(){
                        location.reload();
                    });
                }).catch(function(){
                    location.reload();
                });
            });
        }
    },
    /* ============================================================
     * ZIP portátil generado en el navegador.
     * Método STORE (sin compresión) para máxima compatibilidad y sin
     * depender de ZipArchive/php_zip.dll en el servidor XAMPP.
     * ============================================================ */
    portatil_crc_table: null,
    portatil_get_crc_table: function(){
        if(class_av.portatil_crc_table){
            return class_av.portatil_crc_table;
        }
        var table = new Uint32Array(256);
        for(var n = 0; n < 256; n++){
            var c = n;
            for(var k = 0; k < 8; k++){
                c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
            }
            table[n] = c >>> 0;
        }
        class_av.portatil_crc_table = table;
        return table;
    },
    portatil_crc32: function(bytes){
        var table = class_av.portatil_get_crc_table();
        var c = 0xFFFFFFFF;
        for(var i = 0; i < bytes.length; i++){
            c = table[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
        }
        return (c ^ 0xFFFFFFFF) >>> 0;
    },
    portatil_u16: function(v){
        return new Uint8Array([v & 255, (v >>> 8) & 255]);
    },
    portatil_u32: function(v){
        return new Uint8Array([v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]);
    },
    portatil_concat: function(parts){
        var total = 0;
        parts.forEach(function(p){ total += p.length; });
        var out = new Uint8Array(total);
        var pos = 0;
        parts.forEach(function(p){ out.set(p, pos); pos += p.length; });
        return out;
    },
    portatil_dos_date: function(d){
        var year = Math.max(1980, Math.min(2107, d.getFullYear()));
        var date = ((year - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
        var time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1);
        return {date: date, time: time};
    },
    portatil_make_zip: function(files){
        if(typeof TextEncoder === 'undefined'){
            throw new Error('Este navegador no dispone de TextEncoder. Use una versión reciente de Chrome, Edge o Firefox.');
        }

        var enc = new TextEncoder();
        var localParts = [];
        var centralParts = [];
        var offset = 0;
        var centralSize = 0;
        var now = class_av.portatil_dos_date(new Date());
        var names = Object.keys(files);

        if(names.length === 0){
            throw new Error('No hay archivos para incluir en el ZIP.');
        }
        if(names.length > 65535){
            throw new Error('Demasiados archivos para ZIP32.');
        }

        names.forEach(function(name){
            var nameBytes = enc.encode(name);
            var data = enc.encode(String(files[name]));
            var crc = class_av.portatil_crc32(data);
            var flags = 0x0800;
            var method = 0; // STORE

            if(data.length > 0xFFFFFFFF || offset > 0xFFFFFFFF){
                throw new Error('El paquete excede el límite ZIP32.');
            }

            var localHeader = class_av.portatil_concat([
                class_av.portatil_u32(0x04034b50),
                class_av.portatil_u16(20),
                class_av.portatil_u16(flags),
                class_av.portatil_u16(method),
                class_av.portatil_u16(now.time),
                class_av.portatil_u16(now.date),
                class_av.portatil_u32(crc),
                class_av.portatil_u32(data.length),
                class_av.portatil_u32(data.length),
                class_av.portatil_u16(nameBytes.length),
                class_av.portatil_u16(0)
            ]);

            localParts.push(localHeader, nameBytes, data);

            var centralHeader = class_av.portatil_concat([
                class_av.portatil_u32(0x02014b50),
                class_av.portatil_u16(20),
                class_av.portatil_u16(20),
                class_av.portatil_u16(flags),
                class_av.portatil_u16(method),
                class_av.portatil_u16(now.time),
                class_av.portatil_u16(now.date),
                class_av.portatil_u32(crc),
                class_av.portatil_u32(data.length),
                class_av.portatil_u32(data.length),
                class_av.portatil_u16(nameBytes.length),
                class_av.portatil_u16(0),
                class_av.portatil_u16(0),
                class_av.portatil_u16(0),
                class_av.portatil_u16(0),
                class_av.portatil_u32(0),
                class_av.portatil_u32(offset)
            ]);

            centralParts.push(centralHeader, nameBytes);
            centralSize += centralHeader.length + nameBytes.length;
            offset += localHeader.length + nameBytes.length + data.length;
        });

        if(centralSize > 0xFFFFFFFF || offset > 0xFFFFFFFF){
            throw new Error('El paquete excede el límite ZIP32.');
        }

        var end = class_av.portatil_concat([
            class_av.portatil_u32(0x06054b50),
            class_av.portatil_u16(0),
            class_av.portatil_u16(0),
            class_av.portatil_u16(names.length),
            class_av.portatil_u16(names.length),
            class_av.portatil_u32(centralSize),
            class_av.portatil_u32(offset),
            class_av.portatil_u16(0)
        ]);

        return new Blob(localParts.concat(centralParts).concat([end]), {type: 'application/zip'});
    },
    portatil_control: function(){
        $('#btn_exportar_portatil').off('click').on('click', function(){
            class_av.portatil_exportar();
        });

        $('#btn_importar_portatil').off('click').on('click', function(){
            var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
            if(cons.rol.val === 'Editor' || features.mostrar_portatil !== true){
                return false;
            }
            $('#input_importar_portatil').val('').trigger('click');
        });

        $('#input_importar_portatil').off('change').on('change', function(){
            var file = this.files && this.files.length ? this.files[0] : null;
            if(!file){
                return;
            }
            class_av.portatil_importar_validar(file);
        });
    },
    portatil_importar_resumen_html: function(obj, titulo){
        obj = obj || {};
        var html = '<div style="text-align:left">';
        if(titulo){
            html += '<b>' + titulo + '</b><br><br>';
        }
        html += '<b>Paquete:</b> ' + String(obj.package_id || '') + '<br>';
        html += '<b>Registros en el ZIP:</b> ' + Number(obj.total || 0) + '<br>';
        if(obj.modo === 'validar'){
            html += '<b>Listos para importar:</b> ' + Number(obj.aplicables || 0) + '<br>';
            //html += '<b>Movimientos de bitácora listos (incluye procedencia):</b> ' + Number(obj.bitacora_aplicable || 0) + '<br>';
        }else{
            html += '<b>Importados:</b> ' + Number(obj.importados || 0) + '<br>';
            //html += '<b>Movimientos de bitácora guardados (incluye procedencia):</b> ' + Number(obj.bitacora_importada || 0) + '<br>';
        }
        html += '<b>Conflictos:</b> ' + Number(obj.conflictos || 0) + '<br>';
        html += '<b>Omitidos:</b> ' + Number(obj.omitidos || 0) + '<br>';
        html += '<b>Errores:</b> ' + Number(obj.errores || 0);

        var problemas = (obj.detalle || []).filter(function(x){
            return x && ['conflicto','error','omitido'].indexOf(String(x.estado || '')) !== -1;
        });
        if(problemas.length){
            html += '<hr style="margin:10px 0"><b>Detalle:</b><ul style="max-height:230px;overflow:auto;padding-left:20px">';
            problemas.slice(0, 20).forEach(function(x){
                var sis = $('<div>').text(String(x.sistema || '')).html();
                var est = $('<div>').text(String(x.estado || '')).html();
                var msg = $('<div>').text(String(x.mensaje || '')).html();
                html += '<li><b>' + sis + '</b> [' + est + ']: ' + msg + '</li>';
            });
            if(problemas.length > 20){
                html += '<li>... y ' + (problemas.length - 20) + ' resultado(s) más.</li>';
            }
            html += '</ul>';
        }
        html += '</div>';
        return html;
    },
    portatil_importar_peticion: function(file, modo, onSuccess){
        var $btn = $('#btn_importar_portatil');
        var textoOriginal = (modo === 'validar') ? ' Validando ...' : ' Importando ...';
        var fd = new FormData();
        fd.append('archivo', file, file.name || 'biblat_retorno.zip');
        fd.append('modo', modo);

        $btn.prop('disabled', true);
        $btn.find('span').text(textoOriginal);
        loading.start();

        var xhr = new XMLHttpRequest();
        xhr.open('POST', "<?=site_url('metametrics/portatil_importar_v110');?>", true);
        xhr.responseType = 'text';

        xhr.onload = async function(){
            loading.end();
            $btn.prop('disabled', false);
            $btn.find('span').text(' Importar');

            var texto = xhr.responseText || '';
            var obj = null;
            try{
                obj = JSON.parse(texto);
            }catch(e){}

            if(xhr.status < 200 || xhr.status >= 300 || !obj || obj.resp !== 'success'){
                var msg = (obj && obj.mensaje) ? obj.mensaje : 'No fue posible ' + (modo === 'validar' ? 'validar' : 'importar') + ' el paquete portátil.';
                if(!obj && texto){
                    msg += ' Respuesta: ' + texto.substring(0, 300).replace(/\s+/g, ' ');
                }
                class_av.mensaje($('<div>').text(String(msg || '')).html());
                return;
            }
            if(typeof onSuccess === 'function'){
                onSuccess(obj);
            }
        };

        xhr.onerror = function(){
            loading.end();
            $btn.prop('disabled', false);
            $btn.find('span').text(' Importar');
            class_av.mensaje('Ocurrió un error de red al ' + (modo === 'validar' ? 'validar' : 'importar') + ' el ZIP portátil.');
        };
        xhr.send(fd);
    },
    portatil_importar_validar: function(file){
        if(!file){
            return false;
        }
        if(!/\.zip$/i.test(file.name || '')){
            class_av.mensaje('Seleccione el archivo ZIP generado con <b>Generar ZIP para importar</b> en la versión portátil.');
            return false;
        }
        if(file.size > (25 * 1024 * 1024)){
            class_av.mensaje('El ZIP de retorno supera 25 MB y no será importado.');
            return false;
        }

        class_av.portatil_importar_peticion(file, 'validar', function(obj){
            var aplicables = Number(obj.aplicables || 0);
            var html = class_av.portatil_importar_resumen_html(obj, 'Vista previa de importación');
            if(aplicables <= 0){
                class_av.mensaje(html + '<br><b>No hay registros que puedan importarse.</b>');
                return;
            }

            html += '<br><br>Se aplicarán únicamente los <b>' + aplicables + '</b> registro(s) validados. ' +
                    'Los conflictos y errores se dejarán sin modificar.<br><br><b>¿Desea continuar?</b>';
            $.confirm({
                title: '',
                content: html,
                columnClass: 'col-md-8 col-md-offset-2',
                buttons: {
                    cancelar: {
                        text: 'Cancelar',
                        action: function(){}
                    },
                    aceptar: {
                        text: 'Importar',
                        btnClass: 'btn-warning',
                        action: function(){
                            class_av.portatil_importar_aplicar(file);
                        }
                    }
                }
            });
        });
    },
    portatil_importar_aplicar: function(file){
        class_av.portatil_importar_peticion(file, 'aplicar', function(obj){
            var html = class_av.portatil_importar_resumen_html(obj, 'Resultado de la importación');
            var importados = Number(obj.importados || 0);
            if(importados > 0){
                html += '<br><br>La lista se recargará para mostrar los cambios importados.';
                class_av.var.ia_status_cache = {};
                class_av.mensaje(html, function(){
                    window.location.reload();
                });
            }else{
                class_av.mensaje(html);
            }
        });
    },
    catalogo_pc_normaliza: function(valor){
        return String(valor || '').trim().toLowerCase()
            .normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    },
    /* Identidad de las selecciones del analista: distingue mayúsculas y acentos.
       NFC sólo unifica representaciones Unicode equivalentes de la MISMA grafía. */
    pc_clave_literal: function(valor){
        return String(valor == null ? '' : valor).trim().normalize('NFC');
    },
    /* Una revisión PC completada ya no admite altas ni cambios de palabras.
       Se usa tanto al abrir un registro como tras completar sin recargar. */
    pc_palabras_completadas: function(){
        var doc = (class_av.var.documentoJSON && class_av.var.documentoJSON[0]) || {};
        return String(doc.estatusPC || '').trim().toUpperCase() === 'C';
    },
    /* Al agregar un término, buscar primero la grafía exacta elegida en Select2.
       No sustituirla por variantes con más ocurrencias o distinta capitalización. */
    catalogo_pc_buscar_estricto: function(termino, idioma){
        var lista = (idioma === 'eng') ? class_av.var.keywords0 : class_av.var.palabras_clave0;
        var clave = class_av.pc_clave_literal(termino);
        for(var i=0; i<(lista || []).length; i++){
            var item = lista[i];
            if(item && class_av.pc_clave_literal(item.valor) === clave){
                return item;
            }
        }
        return undefined;
    },
    /* Resalta una selección localizada desde Agregar sin regresar al principio de la página. */
    pc_resaltar_opcion: function($boton){
        if(!$boton || !$boton.length) return;
        var elemento = $boton[0];
        $boton.css({'outline':'3px solid #ff8000', 'outline-offset':'3px'});
        try{
            if(elemento && elemento.scrollIntoView){
                elemento.scrollIntoView({behavior:'smooth', block:'nearest', inline:'nearest'});
            }
        }catch(e){}
        setTimeout(function(){
            if(elemento && elemento.isConnected){
                $boton.css({'outline':'', 'outline-offset':''});
            }
        }, 2400);
    },

    /*
     * Regla de presentación de palabras clave:
     * siempre conservar la primera letra en mayúscula, sin modificar
     * el resto del término.
     *
     * Ejemplos:
     *   méxico              -> México
     *   educación superior  -> Educación superior
     *   COVID-19            -> COVID-19
     */
    catalogo_pc_mayuscula_inicial: function(valor){
        var texto = String(valor == null ? '' : valor).trim();
        if(texto === ''){
            return '';
        }
        return texto.charAt(0).toUpperCase() + texto.slice(1);
    },

    /*
     * La caché NO debe fusionar términos sólo porque coinciden al ignorar
     * mayúsculas/acentos. En el catálogo pueden coexistir, por ejemplo:
     *
     *   méxico  -> 5
     *   México  -> 159652
     *
     * Si se usa catalogo_pc_normaliza() como llave de la caché, una variante
     * pisa a la otra y el contador termina dependiendo del orden de respuesta.
     * Por eso aquí sólo se sustituye una fila cuando la grafía es exactamente
     * la misma (normalizada únicamente a NFC).
     */
    catalogo_pc_agrega_cache: function(idioma, filas){
        var destino = (idioma === 'eng') ? class_av.var.keywords0 : class_av.var.palabras_clave0;
        if(!Array.isArray(destino)){
            destino = [];
            if(idioma === 'eng') class_av.var.keywords0 = destino;
            else class_av.var.palabras_clave0 = destino;
        }

        var claveExacta = function(valor){
            return String(valor == null ? '' : valor).trim().normalize('NFC');
        };

        var indices = {};
        $.each(destino, function(i,val){
            var key = claveExacta(val && val.valor);
            if(key !== ''){
                indices[key] = i;
            }
        });

        $.each(filas || [], function(i,val){
            if(!val || val.valor === undefined || val.valor === null) return;

            var valor = String(val.valor).trim();
            var key = claveExacta(valor);
            if(key === '') return;

            var fila = {
                valor: valor,
                num: Number(val.num || 0)
            };

            if(indices[key] === undefined){
                indices[key] = destino.length;
                destino.push(fila);
            }else{
                destino[indices[key]] = fila;
            }
        });
    },

    /*
     * Búsqueda de catálogo:
     * 1) preferir la grafía con mayúscula inicial;
     * 2) si no existe, respetar una coincidencia exacta del texto recibido;
     * 3) como compatibilidad, aceptar una coincidencia normalizada, prefiriendo
     *    una variante que ya tenga mayúscula inicial y, en empate, la de mayor
     *    frecuencia.
     *
     * Así, si existen "méxico"=5 y "México"=159652, buscar "méxico" devuelve
     * "México"=159652.
     */
    catalogo_pc_buscar: function(termino, idioma){
        var catalogo = (idioma === 'eng') ? class_av.var.keywords0 : class_av.var.palabras_clave0;
        var original = String(termino == null ? '' : termino).trim();
        if(original === ''){
            return undefined;
        }

        var preferido = class_av.catalogo_pc_mayuscula_inicial(original);
        var exactoPreferido;
        var exactoOriginal;
        var candidatos = [];
        var key = class_av.catalogo_pc_normaliza(preferido);

        $.each(catalogo || [], function(i,val){
            if(!val || val.valor === undefined || val.valor === null){
                return;
            }

            var valor = String(val.valor).trim();

            if(valor === preferido){
                exactoPreferido = val;
                return false;
            }

            if(exactoOriginal === undefined && valor === original){
                exactoOriginal = val;
            }

            if(class_av.catalogo_pc_normaliza(valor) === key){
                candidatos.push(val);
            }
        });

        if(exactoPreferido !== undefined){
            return exactoPreferido;
        }

        /*
         * Si el usuario escribió la versión en minúscula pero existe una variante
         * equivalente con mayúscula inicial, se prefiere esa variante antes de
         * devolver la coincidencia exacta en minúscula.
         */
        var candidatosMayuscula = candidatos.filter(function(val){
            var valor = String((val && val.valor) || '').trim();
            return valor !== '' &&
                   valor.charAt(0) === valor.charAt(0).toUpperCase() &&
                   valor.charAt(0) !== valor.charAt(0).toLowerCase();
        });

        if(candidatosMayuscula.length){
            candidatosMayuscula.sort(function(a,b){
                return Number((b && b.num) || 0) - Number((a && a.num) || 0);
            });
            return candidatosMayuscula[0];
        }

        if(exactoOriginal !== undefined){
            return exactoOriginal;
        }

        if(candidatos.length){
            candidatos.sort(function(a,b){
                return Number((b && b.num) || 0) - Number((a && a.num) || 0);
            });
            return candidatos[0];
        }

        return undefined;
    },
    catalogo_pc_extrae_terminos: function(valor){
        var salida = [];
        var vistos = {};
        var agrega = function(v){
            var t = String(v == null ? '' : v).trim();
            if(!t || /^sin resultado$/i.test(t)) return;
            var k = class_av.pc_clave_literal(t);
            if(k && !vistos[k]){ vistos[k] = true; salida.push(t); }
        };
        var recorre = function(v){
            if(v == null) return;
            if(typeof v === 'string'){
                var t=v.trim();
                if(!t) return;
                if((t.charAt(0)==='[' || t.charAt(0)==='{')){
                    try{ recorre(JSON.parse(t)); return; }catch(e){}
                }
                // Sólo se usa para los cuatro campos de palabras IA/almacenadas.
                agrega(t);
                return;
            }
            if(Array.isArray(v)){ $.each(v,function(i,x){ recorre(x); }); return; }
            if(typeof v === 'object'){
                if(v.palabra !== undefined) agrega(v.palabra);
                if(v.aproximaciones !== undefined) recorre(v.aproximaciones);
            }
        };
        recorre(valor);
        return salida;
    },
    catalogo_pc_resolver: function(registro_pc){
        var dfd = $.Deferred();
        var esp = [], eng = [];
        var agregaUnicos = function(destino, lista){
            var vistos={};
            $.each(destino,function(i,t){ vistos[class_av.pc_clave_literal(t)] = true; });
            $.each(lista || [], function(i,t){
                var k=class_av.pc_clave_literal(t);
                if(k && !vistos[k]){ vistos[k]=true; destino.push(String(t).trim()); }
            });
        };
        if(registro_pc){
            agregaUnicos(esp, class_av.catalogo_pc_extrae_terminos(registro_pc.biblat_exactas));
            agregaUnicos(esp, class_av.catalogo_pc_extrae_terminos(registro_pc.biblat_sugerencias));
            agregaUnicos(eng, class_av.catalogo_pc_extrae_terminos(registro_pc.biblat_exactas_en));
            agregaUnicos(eng, class_av.catalogo_pc_extrae_terminos(registro_pc.biblat_sugerencias_en));
        }
        if(class_av.var.documentoJSON && class_av.var.documentoJSON[0]){
            agregaUnicos(esp, class_av.catalogo_pc_extrae_terminos(class_av.var.documentoJSON[0].palabraClave));
            agregaUnicos(eng, class_av.catalogo_pc_extrae_terminos(class_av.var.documentoJSON[0].keyword));
        }
        var peticiones=[];
        if(esp.length){
            peticiones.push($.ajax({type:'POST',url:"<?=site_url('datos/palabras_resolver');?>",data:{terminos:JSON.stringify(esp)},dataType:'json'})
                .done(function(rows){ class_av.catalogo_pc_agrega_cache('esp', rows || []); }));
        }
        if(eng.length){
            peticiones.push($.ajax({type:'POST',url:"<?=site_url('datos/keywords_resolver');?>",data:{terminos:JSON.stringify(eng)},dataType:'json'})
                .done(function(rows){ class_av.catalogo_pc_agrega_cache('eng', rows || []); }));
        }
        if(!peticiones.length){ dfd.resolve(); return dfd.promise(); }
        $.when.apply($, peticiones)
            .done(function(){ dfd.resolve(); })
            .fail(function(xhr){
                console.error('No fue posible resolver el catálogo de palabras del artículo.', xhr && xhr.responseText);
                dfd.resolve(); // La UI puede continuar; términos no resueltos quedan con frecuencia 0.
            });
        return dfd.promise();
    },
    catalogo_pc_select2_ajax: function(idioma){
        return {
            url: (idioma === 'eng') ? "<?=site_url('datos/keywords_buscar');?>" : "<?=site_url('datos/palabras_buscar');?>",
            dataType: 'json',
            delay: 300,
            cache: false,
            data: function(params){ return {q: params.term || '', limit: 100}; },
            processResults: function(data){
                var filas = Array.isArray(data) ? data : [];
                class_av.catalogo_pc_agrega_cache(idioma, filas);
                return {results: filas.map(function(item){
                    return {id:item.valor, text:item.valor, num:Number(item.num || 0)};
                })};
            }
        };
    },
    portatil_descarga_catalogo_paginado: async function(tipo){
        var endpoint = (tipo === 'eng') ? "<?=site_url('datos/keywords_pagina');?>" : "<?=site_url('datos/palabras_pagina');?>";
        var nombreCatalogo = (tipo === 'eng') ? 'keywords' : 'palabras clave';
        var limit = 10000;
        var offset = 0;
        var total = [];

        while(true){
            var url = endpoint + '?offset=' + offset + '&limit=' + limit;
            var resp;

            try{
                resp = await fetch(url, {
                    credentials: 'same-origin',
                    cache: 'no-store',
                    headers: {
                        'Accept': 'application/json'
                    }
                });
            }catch(e){
                throw new Error('No fue posible conectar con el catálogo de ' + nombreCatalogo + ': ' + (e.message || e));
            }

            var texto = '';
            try{
                texto = await resp.text();
            }catch(e){
                throw new Error('No fue posible leer la respuesta de ' + url + ': ' + (e.message || e));
            }

            /*
             * fetch sigue redirecciones automáticamente. Si la sesión expiró,
             * CodeIgniter/Apache puede devolver la pantalla de acceso con HTTP 200;
             * por eso no basta con comprobar resp.ok antes de llamar a JSON.parse.
             */
            if(resp.status === 401 || resp.status === 403){
                throw new Error('La sesión expiró al descargar el catálogo de ' + nombreCatalogo + '. Recargue la página e inicie sesión nuevamente.');
            }

            if(!resp.ok){
                var inicioHttp = String(texto || '').substring(0, 220).replace(/\s+/g, ' ');
                throw new Error(
                    'HTTP ' + resp.status + ' al descargar ' + nombreCatalogo +
                    ' (' + url + ').' + (inicioHttp ? ' Respuesta: ' + inicioHttp : '')
                );
            }

            var contentType = String(resp.headers.get('content-type') || '').toLowerCase();
            var pareceHtml = /^\s*</.test(texto);

            if(resp.redirected || pareceHtml || (contentType && contentType.indexOf('json') === -1)){
                var inicioHtml = String(texto || '').substring(0, 260).replace(/\s+/g, ' ');
                var detalle = resp.redirected
                    ? ' La petición fue redirigida a ' + String(resp.url || '(URL desconocida)') + '.'
                    : '';
                throw new Error(
                    'El endpoint de ' + nombreCatalogo + ' devolvió HTML/no JSON.' +
                    detalle +
                    ' Revise que exista ' + endpoint + ' y que la sesión continúe activa.' +
                    (inicioHtml ? ' Inicio de respuesta: ' + inicioHtml : '')
                );
            }

            var filas;
            try{
                filas = JSON.parse(texto);
            }catch(e){
                var inicioJson = String(texto || '').substring(0, 260).replace(/\s+/g, ' ');
                throw new Error(
                    'JSON inválido en ' + nombreCatalogo + ' (offset ' + offset + '): ' +
                    (e.message || e) +
                    (inicioJson ? '. Inicio de respuesta: ' + inicioJson : '')
                );
            }

            if(!Array.isArray(filas)){
                throw new Error('Respuesta inválida de ' + endpoint + ': se esperaba un arreglo JSON.');
            }

            /*
             * En el paquete portátil se usa [valor,num] en vez de
             * {valor:...,num:...}; con cientos de miles de filas evita repetir
             * los nombres de las propiedades y reduce mucho el JSON final.
             */
            $.each(filas, function(i, r){
                total.push([
                    String((r && r.valor) || ''),
                    Number((r && r.num) || 0)
                ]);
            });

            if(filas.length < limit){
                break;
            }

            offset += filas.length;
        }

        return total;
    },
    portatil_carga_catalogos_completos: async function(){
        if(cons.pal_cla.val !== '1') return {palabras:[], keywords:[]};
        var palabras = await class_av.portatil_descarga_catalogo_paginado('esp');
        var keywords = await class_av.portatil_descarga_catalogo_paginado('eng');
        return {palabras:palabras, keywords:keywords};
    },
    portatil_exportar: function(){
        /*
         * El flujo portátil no forma parte de las funciones del Editor.
         * Esta validación protege además de una invocación programática.
         */
        if(cons.rol.val === 'Editor'){
            return false;
        }

        if(!Array.isArray(class_av.var.articulosJSON) || class_av.var.articulosJSON.length === 0){
            class_av.mensaje('No hay artículos disponibles para exportar.');
            return false;
        }

        /*
         * Los catálogos de Google Sheets ya fueron cargados por initClient().
         * Se mandan sólo esos catálogos al servidor; palabras/keywords y los
         * catálogos institucionales se obtienen directamente de PostgreSQL.
         */
        if(!class_av.var.catalogos ||
           !Array.isArray(class_av.var.catalogos.tipo_documento) || class_av.var.catalogos.tipo_documento.length === 0 ||
           !Array.isArray(class_av.var.catalogos.disciplina) || class_av.var.catalogos.disciplina.length === 0 ||
           !Array.isArray(class_av.var.catalogos.pais) || class_av.var.catalogos.pais.length === 0){
            class_av.mensaje('Los catálogos aún se están cargando. Espere unos segundos e intente nuevamente.');
            return false;
        }

        /*
         * Fase 1.9: no mandamos al exportador registros cuyo flujo ya esté
         * finalizado. Esta comprobación del navegador reduce trabajo, pero la
         * validación definitiva se vuelve a hacer contra PostgreSQL.
         *
         * Un artículo con estatus=C puede seguir siendo exportable si tiene una
         * revisión PC activa (estatusPC A/R).
         */
        var articulosExportables = class_av.var.articulosJSON.filter(function(a){
            var estatus = String(a.estatus == null ? '' : a.estatus);
            var estatusPC = String(a.estatusPC == null ? '' : a.estatusPC);
            var analisisNormalActivo = ['P','C','B'].indexOf(estatus) === -1;
            var pendientePCNuevo = (estatus === 'P' && estatusPC !== 'C');
            var revisionPCActiva = ['A','R'].indexOf(estatusPC) !== -1;
            return analisisNormalActivo || pendientePCNuevo || revisionPCActiva;
        });
        var omitidosFinalizados = Math.max(0, class_av.var.articulosJSON.length - articulosExportables.length);
        var sistemas = articulosExportables
            .map(function(a){ return a.sistema; })
            .filter(function(s){ return s !== undefined && s !== null && String(s).trim() !== ''; });

        if(sistemas.length === 0){
            class_av.mensaje('No hay artículos pendientes para exportar. Los registros ya completados o no indizables no se incluyen en el paquete portátil.');
            return false;
        }

        var payload = {
            sistemas: sistemas,
            rol: cons.rol.val,
            pal_cla: cons.pal_cla.val,
            res: cons.res.val
        };

        var $btn = $('#btn_exportar_portatil');
        $btn.prop('disabled', true);
        $btn.find('span').text(' Preparando ZIP ...');
        loading.start();

        var xhr = new XMLHttpRequest();
        xhr.open('POST', "<?=site_url('metametrics/portatil_preparar_v110');?>", true);
        xhr.responseType = 'text';
        xhr.setRequestHeader('Content-Type', 'application/json; charset=UTF-8');

        xhr.onload = async function(){
            loading.end();
            $btn.prop('disabled', false);
            $btn.find('span').text(' Exportar');

            var textoRespuesta = xhr.responseText || '';
            var obj = null;
            var errorParse = null;
            try{
                obj = JSON.parse(textoRespuesta);
            }catch(e){
                errorParse = e;
            }

            if(xhr.status < 200 || xhr.status >= 300){
                var mensaje = obj && obj.mensaje ? obj.mensaje : 'No fue posible preparar el paquete portátil. HTTP ' + xhr.status + '.';
                if(obj){
                    if(obj.etapa) mensaje += ' Etapa: ' + obj.etapa + '.';
                    if(obj.php_error) mensaje += ' Error PHP: ' + obj.php_error;
                }else if(textoRespuesta){
                    var iniErr = textoRespuesta.substring(0, 400).replace(/\s+/g, ' ');
                    mensaje += ' Respuesta: ' + iniErr;
                }
                class_av.mensaje(mensaje);
                return;
            }

            if(!obj){
                var contentType = xhr.getResponseHeader('Content-Type') || '(sin Content-Type)';
                var inicio = textoRespuesta.substring(0, 180).replace(/\s+/g, ' ');
                if(textoRespuesta.substring(0, 2) === 'PK'){
                    class_av.mensaje('El servidor está devolviendo un ZIP directamente. Eso indica que todavía está ejecutando una versión anterior de Metametrics.php. Esta fase debe responder JSON desde portatil_preparar_v110.');
                }else if(/^\s*</.test(textoRespuesta)){
                    class_av.mensaje('El servidor devolvió HTML en lugar de JSON (' + contentType + '). Puede ser una redirección de sesión, un 404 o un error PHP. Inicio de respuesta: ' + inicio);
                }else if(textoRespuesta.trim() === ''){
                    class_av.mensaje('El servidor devolvió una respuesta vacía (' + contentType + '). Esto normalmente significa que PHP se interrumpió antes de responder. Revise el log de Apache/PHP; la Fase 1.5 también intenta devolver la etapa exacta si ocurre un error fatal.');
                }else{
                    class_av.mensaje('La respuesta del servidor no es JSON válido (' + contentType + '). ' + (errorParse ? errorParse.message + '. ' : '') + 'Inicio: ' + inicio);
                }
                return;
            }

            if(obj.resp !== 'success'){
                var mensajeServidor = obj.mensaje || ('El servidor respondió resp=' + String(obj.resp) + '.');
                if(obj.etapa) mensajeServidor += ' Etapa: ' + obj.etapa + '.';
                if(obj.php_error) mensajeServidor += ' Error PHP: ' + obj.php_error;
                class_av.mensaje(mensajeServidor);
                return;
            }

            if(obj.export_version !== '1.10'){
                class_av.mensaje('El servidor respondió con una versión distinta del exportador (' + String(obj.export_version || 'sin versión') + '). Verifique que Metametrics.php Fase 1.9 esté instalado.');
                return;
            }

            if(!obj.paquete || typeof obj.index_html !== 'string' || obj.index_html.length === 0){
                var faltan = [];
                if(!obj.paquete) faltan.push('paquete');
                if(typeof obj.index_html !== 'string' || obj.index_html.length === 0) faltan.push('index_html');
                class_av.mensaje('El servidor respondió correctamente, pero faltan: ' + faltan.join(', ') + '.');
                return;
            }

            try{
                $btn.prop('disabled', true);
                $btn.find('span').text(' Construyendo ZIP ...');

                /*
                 * Estos catálogos ya viven en memoria en la aplicación web.
                 * Se incorporan aquí para no hacer que PHP los consulte, duplique
                 * y serialice nuevamente.
                 */
                obj.paquete.catalogos = obj.paquete.catalogos || {};
                $.each(class_av.var.catalogos || {}, function(k, v){
                    obj.paquete.catalogos[k] = v;
                });
                /* El catálogo completo sólo se descarga aquí, paginado y secuencialmente. */
                $btn.find('span').text(' Descargando catálogo de palabras ...');
                var catalogosPC = await class_av.portatil_carga_catalogos_completos();
                obj.paquete.catalogos.palabras = catalogosPC.palabras || [];
                obj.paquete.catalogos.keywords = catalogosPC.keywords || [];

                var paqueteJson = JSON.stringify(obj.paquete);
                var manifestJson = JSON.stringify(obj.manifest || {}, null, 2);
                var files = {
                    'index.html': obj.index_html,
                    'data/paquete.js': 'window.BIBLAT_PAQUETE = ' + paqueteJson + ';',
                    'manifest.json': manifestJson,
                    'LEEME.txt': obj.leeme || 'BIBLAT CENTRAL PORTATIL'
                };

                var blob = class_av.portatil_make_zip(files);
                if(!blob || blob.size <= 22){
                    throw new Error('El ZIP generado no contiene archivos.');
                }

                var nombre = obj.filename || 'biblat_portatil.zip';
                var url = window.URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = url;
                a.download = nombre;
                document.body.appendChild(a);
                a.click();
                setTimeout(function(){
                    window.URL.revokeObjectURL(url);
                    document.body.removeChild(a);
                }, 1500);

                var mb = (blob.size / (1024 * 1024)).toFixed(1);
                class_av.mensaje('Paquete portátil generado correctamente (' + mb + ' MB, 4 archivos).');
            }catch(e){
                class_av.mensaje('No fue posible construir el ZIP en el navegador: ' + (e.message || e));
            }finally{
                $btn.prop('disabled', false);
                $btn.find('span').text(' Exportar');
            }
        };

        xhr.onerror = function(){
            loading.end();
            $btn.prop('disabled', false);
            $btn.find('span').text(' Exportar');
            class_av.mensaje('Ocurrió un error de red al preparar el paquete portátil.');
        };

        xhr.send(JSON.stringify(payload));
    },
    /* ============================================================
     * TÍTULO FLOTANTE DEL ARTÍCULO ACTUAL — versión 5
     * - Muestra siempre el título COMPLETO, sin truncamiento ni desplegable.
     * - Control lateral integrado dentro de la tarjeta; no se superpone.
     * - Al ocultar, la tarjeta se mueve a la derecha y deja el control visible.
     * - Enlaces PDF/HTML del artículo desde url1/url2, sin peticiones extra.
     * - El título y los textos de enlace se insertan con .text(), nunca con .html().
     * ============================================================ */
    titulo_flotante_inicializar: function(){
        if($('#biblat-titulo-flotante').length){
            return;
        }

        if(!$('#biblat-estilos-titulo-flotante-v4').length){
            $('<style>', {id:'biblat-estilos-titulo-flotante-v4'}).text(
                '#biblat-titulo-flotante-pestana:focus-visible{' +
                'outline:2px solid #ff8000!important;outline-offset:-3px!important;}' +
                '#biblat-titulo-flotante-pestana:hover{' +
                'background:#ffead7!important;color:#a94b00!important;}' +
                '@media (prefers-reduced-motion:reduce){' +
                '#biblat-titulo-flotante{transition:none!important;}}'
            ).appendTo('head');
        }

        var $flotante = $('<div>', {
            id: 'biblat-titulo-flotante',
            role: 'group',
            'aria-label': 'Artículo que se está analizando'
        }).css({
            position: 'fixed',
            top: '76px',
            right: '14px',
            zIndex: 1035,
            width: '430px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'stretch',
            padding: '0',
            border: '1px solid #dedede',
            borderRadius: '9px',
            overflow: 'hidden',
            background: '#fff',
            color: '#242424',
            boxShadow: '0 4px 14px rgba(0,0,0,.14)',
            fontFamily: 'Arial, Helvetica, sans-serif',
            textAlign: 'left',
            transition: 'transform 280ms ease',
            willChange: 'transform'
        }).hide();
        $flotante[0].style.setProperty('position', 'fixed', 'important');
        $flotante[0].style.setProperty('box-sizing', 'border-box', 'important');
        $flotante[0].style.setProperty('display', 'none', 'important');
        $flotante[0].style.setProperty('align-items', 'stretch', 'important');
        $flotante[0].style.setProperty('padding', '0', 'important');
        $flotante[0].style.setProperty('overflow', 'hidden', 'important');

        // En vez de una pestaña por FUERA, el control ocupa una columna
        // propia DENTRO de la tarjeta, unida visualmente a ella.
        var $pestana = $('<div>', {
            id: 'biblat-titulo-flotante-pestana',
            role: 'button',
            tabindex: '0',
            'aria-controls': 'biblat-titulo-flotante-contenido',
            'aria-expanded': 'true',
            'aria-label': 'Ocultar título hacia la derecha',
            title: 'Ocultar título'
        }).text('›').css({
            position: 'relative',
            flex: '0 0 34px',
            width: '34px',
            alignSelf: 'stretch',
            boxSizing: 'border-box',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '0',
            margin: '0',
            border: '0',
            borderRight: '1px solid #f0d7bf',
            borderRadius: '0',
            background: '#fff4e9',
            color: '#af5000',
            fontFamily: 'Arial, Helvetica, sans-serif',
            fontSize: '26px',
            fontWeight: '600',
            lineHeight: '1',
            cursor: 'pointer',
            userSelect: 'none'
        });
        $pestana[0].style.setProperty('display', 'flex', 'important');
        $pestana[0].style.setProperty('position', 'relative', 'important');
        $pestana[0].style.setProperty('flex', '0 0 34px', 'important');
        $pestana[0].style.setProperty('background', '#fff4e9', 'important');
        $pestana[0].style.setProperty('font-size', '26px', 'important');
        $pestana[0].style.setProperty('color', '#af5000', 'important');

        var $contenido = $('<div>', {
            id: 'biblat-titulo-flotante-contenido',
            'aria-hidden': 'false'
        }).css({
            flex: '1 1 0',
            minWidth: '0',
            boxSizing: 'border-box',
            padding: '11px 14px 12px',
            textAlign: 'left',
            overflowY: 'auto',
            overflowX: 'hidden',
            maxHeight: 'calc(100vh - 100px)'
        });
        $contenido[0].style.setProperty('min-width', '0', 'important');
        $contenido[0].style.setProperty('padding', '11px 14px 12px', 'important');
        $contenido[0].style.setProperty('display', 'block', 'important');

        var $etiqueta = $('<div>', {
            'class': 'biblat-titulo-etiqueta',
            text: 'ARTÍCULO ACTUAL'
        }).css({
            fontSize: '10px',
            lineHeight: '15px',
            fontWeight: '700',
            letterSpacing: '0.6px',
            color: '#a04b00',
            margin: '0 0 5px',
            padding: '0',
            textAlign: 'left'
        });
        $etiqueta[0].style.setProperty('display', 'block', 'important');

        var $texto = $('<div>', {
            id: 'biblat-titulo-flotante-texto',
            'class': 'biblat-titulo-texto'
        }).css({
            display: 'block',
            fontSize: '13px',
            fontWeight: '600',
            lineHeight: '19px',
            color: '#242424',
            textAlign: 'left',
            overflowWrap: 'anywhere',
            wordBreak: 'normal',
            whiteSpace: 'normal',
            margin: '0',
            padding: '0',
            maxHeight: 'none',
            overflow: 'visible'
        });
        $texto[0].style.setProperty('display', 'block', 'important');
        $texto[0].style.setProperty('max-height', 'none', 'important');
        $texto[0].style.setProperty('overflow', 'visible', 'important');
        $texto[0].style.removeProperty('-webkit-line-clamp');
        $texto[0].style.removeProperty('-webkit-box-orient');

        // La revista se toma del título de la ficha ya cargada, sin peticiones extra.
        var $revista = $('<div>', {
            id: 'biblat-titulo-flotante-revista',
            'aria-label': 'Revista del artículo actual'
        }).css({
            display: 'none',
            marginTop: '9px',
            paddingTop: '8px',
            borderTop: '1px solid #f0f0f0',
            textAlign: 'left',
            overflowWrap: 'anywhere',
            whiteSpace: 'normal'
        });
        $revista.append($('<div>').text('REVISTA').css({
            fontSize: '10px', fontWeight: '700', letterSpacing: '0.5px',
            lineHeight: '15px', color: '#777', marginBottom: '2px'
        }));
        $revista.append($('<div>', {id:'biblat-titulo-flotante-revista-nombre'}).css({
            fontSize: '12px', fontWeight: '500', lineHeight: '18px', color: '#383838'
        }));

        // Enlaces de consulta, compactos y sin mostrar la URL completa.
        // Se rellenan al recibir los datos del artículo y se actualizan
        // si el analista cambia url1/url2 o su tipo mientras edita.
        var $enlaces = $('<div>', {
            id: 'biblat-titulo-flotante-enlaces',
            'aria-label': 'Enlaces para consultar el artículo'
        }).css({
            display: 'none',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: '6px',
            borderTop: '1px solid #ededed',
            marginTop: '9px',
            paddingTop: '8px',
            textAlign: 'left'
        });

        $contenido.append($etiqueta, $texto, $revista, $enlaces);
        $flotante.append($pestana, $contenido).appendTo('body');
        class_av.titulo_flotante_ajustar_posicion();
        class_av.titulo_flotante_replegar(false);

        $pestana.off('.biblatTituloFlotante')
            .on('click.biblatTituloFlotante', function(e){
                e.preventDefault();
                e.stopPropagation();
                class_av.titulo_flotante_replegar(!class_av.var.titulo_flotante_replegado);
            })
            .on('keydown.biblatTituloFlotante', function(e){
                if(e.key === 'Enter' || e.key === ' ' || e.keyCode === 13 || e.keyCode === 32){
                    e.preventDefault();
                    $(this).trigger('click');
                }
            });

        // Delegado en document para no interferir con los .off('change')
        // que aplica control_aa() directamente sobre los campos originales.
        $(document)
            .off('.biblatTituloFlotanteEnlaces', '#url1, #url2, #tipourl1, #tipourl2')
            .on('input.biblatTituloFlotanteEnlaces change.biblatTituloFlotanteEnlaces',
                '#url1, #url2, #tipourl1, #tipourl2', function(){
                    if(class_av.var.titulo_flotante_actual){
                        class_av.titulo_flotante_enlaces_actualizar();
                    }
                });

        $(window).off('.biblatTituloFlotante').on(
            'scroll.biblatTituloFlotante resize.biblatTituloFlotante',
            function(){ class_av.titulo_flotante_refrescar(); }
        );

        var $ficha = $('#accordion');
        if($ficha.length && typeof MutationObserver !== 'undefined'){
            if(class_av._observador_titulo_flotante){
                class_av._observador_titulo_flotante.disconnect();
            }
            class_av._observador_titulo_flotante = new MutationObserver(function(){
                class_av.titulo_flotante_refrescar();
            });
            class_av._observador_titulo_flotante.observe($ficha[0], {
                attributes: true,
                attributeFilter: ['style', 'class']
            });
        }
    },

    titulo_flotante_ajustar_posicion: function(){
        var $flotante = $('#biblat-titulo-flotante');
        if(!$flotante.length) return;
        // La pestaña de 34px está incluida dentro de este ancho.
        var ancho = Math.max(145, Math.min(430, window.innerWidth - 28));
        $flotante[0].style.setProperty('width', ancho + 'px', 'important');
        $flotante[0].style.setProperty('right', '14px', 'important');
        if(window.innerWidth <= 768){
            $flotante.css({top:'auto', bottom:'12px'});
            $('#biblat-titulo-flotante-contenido').css('max-height', 'calc(100vh - 35px)');
        }else{
            $flotante.css({top:'76px', bottom:'auto'});
            $('#biblat-titulo-flotante-contenido').css('max-height', 'calc(100vh - 100px)');
        }
    },

    titulo_flotante_replegar: function(replegado){
        var $flotante = $('#biblat-titulo-flotante');
        class_av.var.titulo_flotante_replegado = (replegado === true);
        if(!$flotante.length) return;

        // Al quedar oculto, sólo los 34px de la columna izquierda permanecen
        // en pantalla, pegados al borde derecho, SIN superposición externa.
        $flotante[0].style.setProperty(
            'transform',
            replegado ? 'translateX(calc(100% - 20px))' : 'translateX(0)',
            'important'
        );

        $('#biblat-titulo-flotante-pestana')
            .text(replegado ? '‹' : '›')
            .attr({
                'aria-expanded': replegado ? 'false' : 'true',
                'aria-label': replegado ? 'Mostrar título desde la derecha' : 'Ocultar título hacia la derecha',
                title: replegado ? 'Mostrar título' : 'Ocultar título'
            });
        $('#biblat-titulo-flotante-contenido')
            .attr('aria-hidden', replegado ? 'true' : 'false')
            .css('pointer-events', replegado ? 'none' : 'auto');
        // Evita que los enlaces ocultos puedan recibir foco con Tab.
        $('#biblat-titulo-flotante-enlaces a').attr('tabindex', replegado ? '-1' : '0');
    },

    titulo_flotante_enlaces_actualizar: function(datos){
        var $enlaces = $('#biblat-titulo-flotante-enlaces');
        if(!$enlaces.length) return;

        var entradas = [];
        var vistos = {};
        for(var i=1; i<=2; i++){
            // Con datos: toma la ficha recién recibida del servidor.
            // Sin datos: usa los campos que está editando el analista.
            var valor = datos ? datos['url'+i] : $('#url'+i).val();
            var tipo = datos ? datos['tipourl'+i] : $('#tipourl'+i).val();
            var url = String(valor == null ? '' : valor).trim();
            if(!url || url === '#') continue;

            // Evita enlaces peligrosos (javascript:, data:, etc.) y permite
            // URL http(s) absolutas y rutas relativas del mismo servidor.
            // Algunas fuentes almacenan URLs iniciadas con www. sin esquema.
            if(/^www\./i.test(url)) url = 'https://' + url;
            var destino;
            try{
                destino = new URL(url, window.location.href);
            }catch(e){ continue; }
            if(destino.protocol !== 'http:' && destino.protocol !== 'https:') continue;
            if(vistos[destino.href]) continue;
            vistos[destino.href] = true;

            var codigoTipo = String(tipo == null ? '' : tipo).trim().toLowerCase();
            var etiqueta = codigoTipo === 'pdf' ? 'PDF' : (codigoTipo === 'html' ? 'HTML' : 'Enlace');
            var icono = codigoTipo === 'pdf' ? 'fa-file-pdf-o' :
                        (codigoTipo === 'html' ? 'fa-globe' : 'fa-external-link');
            entradas.push({href:destino.href, etiqueta:etiqueta, icono:icono});
        }

        $enlaces.empty();
        if(!entradas.length){
            $enlaces.css('display', 'none');
            return;
        }
        var totales = {};
        var posiciones = {};
        entradas.forEach(function(item){
            totales[item.etiqueta] = (totales[item.etiqueta] || 0) + 1;
        });
        entradas.forEach(function(item){
            posiciones[item.etiqueta] = (posiciones[item.etiqueta] || 0) + 1;
            var etiqueta = item.etiqueta + (
                totales[item.etiqueta] > 1 ? ' ' + posiciones[item.etiqueta] : ''
            );
            var $link = $('<a>', {
                href: item.href,
                target: '_blank',
                rel: 'noopener noreferrer',
                title: item.href,
                'aria-label': 'Consultar ' + etiqueta
            }).css({
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '4px 7px',
                border: '1px solid #e9d5c1',
                borderRadius: '5px',
                background: '#fffaf5',
                color: '#a04b00',
                fontSize: '11px',
                fontWeight: '600',
                lineHeight: '16px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                cursor: 'pointer'
            });
            $link.append($('<i>', {'class':'fa ' + item.icono, 'aria-hidden':'true'}));
            $link.append($('<span>').text(etiqueta));
            $link.append($('<i>', {'class':'fa fa-external-link', 'aria-hidden':'true'}).css('font-size','9px'));
            $link.attr('tabindex', class_av.var.titulo_flotante_replegado ? '-1' : '0');
            $enlaces.append($link);
        });
        $enlaces.css('display', 'flex');
    },

    titulo_flotante_actualizar: function(){
        // .text() respeta comillas, comillas tipográficas, acentos y signos.
        var titulo = String($('#titArticulo').text() || '').replace(/\s+/g, ' ').trim();
        class_av.var.titulo_flotante_actual = titulo;
        $('#biblat-titulo-flotante-texto').text(titulo);
        var revista = String($('#titRevista').text() || '').replace(/\s+/g, ' ').trim();
        $('#biblat-titulo-flotante-revista-nombre').text(revista);
        $('#biblat-titulo-flotante-revista').toggle(revista !== '');
        // No conservar los enlaces del artículo anterior mientras carga el nuevo.
        $('#biblat-titulo-flotante-enlaces').empty().css('display', 'none');
        // Cada artículo nuevo empieza con la tarjeta visible.
        class_av.titulo_flotante_replegar(false);
        class_av.titulo_flotante_refrescar();
    },

    titulo_flotante_mostrar: function(mostrar){
        var $flotante = $('#biblat-titulo-flotante');
        if(!$flotante.length) return;
        // Evita que CSS del sitio sobreescriba ocultar / mostrar.
        $flotante[0].style.setProperty('display', mostrar ? 'flex' : 'none', 'important');
    },

    titulo_flotante_ocultar: function(){
        class_av.var.titulo_flotante_actual = '';
        $('#biblat-titulo-flotante-revista-nombre').empty();
        $('#biblat-titulo-flotante-revista').hide();
        $('#biblat-titulo-flotante-enlaces').empty().css('display', 'none');
        class_av.titulo_flotante_replegar(false);
        class_av.titulo_flotante_mostrar(false);
    },

    titulo_flotante_refrescar: function(){
        var $flotante = $('#biblat-titulo-flotante');
        var $ficha = $('#accordion');
        if(!$flotante.length) return;
        class_av.titulo_flotante_ajustar_posicion();
        if(!$ficha.length || !$ficha.is(':visible') || !class_av.var.titulo_flotante_actual){
            class_av.titulo_flotante_mostrar(false);
            return;
        }
        var fichaRect = $ficha[0].getBoundingClientRect();
        if(fichaRect.bottom < 55 || fichaRect.top > window.innerHeight){
            class_av.titulo_flotante_mostrar(false);
            return;
        }

        var tituloEl = document.getElementById('titArticulo');
        var tituloEnPantalla = false;
        if(tituloEl && $(tituloEl).is(':visible')){
            var rect = tituloEl.getBoundingClientRect();
            tituloEnPantalla = rect.bottom > 65 && rect.top < window.innerHeight;
        }
        // Aparece cuando el título original ya no está visible.
        class_av.titulo_flotante_mostrar(!tituloEnPantalla);
    },

    ready: function(){
        loading.start();

        class_av.titulo_flotante_inicializar();

        // Interruptor temporal de la interfaz portátil.
        var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
        var portatilActivo =
            (features.mostrar_portatil === true) &&
            (cons.rol.val !== 'Editor');
        $('#bloque_portatil').toggle(portatilActivo);
        $('#btn_exportar_portatil, #btn_importar_portatil').prop('disabled', !portatilActivo);
        // Se mostrará artículo por artículo sólo si existe sugerencia IA real.
        $('#clasificacion_ayuda_ia').hide();
        /*
         * Interruptor maestro del nuevo flujo PC. Durante pruebas queda visible
         * sólo para Administradores; al liberarlo basta cambiar el switch en la vista.
         */
        var flujoPCVisible =
            (features.mostrar_flujo_palabras_clave === true) &&
            (cons.pal_cla.val === '1') &&
            (cons.rol.val !== 'Editor');

        $('#panelPalabrasClave').toggle(flujoPCVisible);
        $('#filtro-estatus-pc').toggle(flujoPCVisible);
        // El filtro de generación IA también forma parte de la liberación del flujo PC.
        $('#filtro-palabras-ia').toggle(flujoPCVisible && features.mostrar_indicador_ia === true);

        class_av.initClient();
        class_av.filtro();
        class_av.portatil_control();
        class_av.inicia_orden_catalogos_institucionales();
        class_av.var.tiempo_inactividad = Date.now();
    },
    aplicar_modo_solo_lectura: function(activo){
        activo = (activo === true);
        class_av.var.solo_lectura = activo;
        $('#accordion').toggleClass('modo-solo-lectura', activo);
        $('#aviso_solo_lectura').toggle(activo);

        if(activo){
            // Un registro abierto para consulta nunca debe dejar cambios pendientes.
            // Algunos select2 disparan eventos change durante la carga inicial, por lo
            // que limpiamos explícitamente las banderas al entrar en sólo lectura.
            class_av.var.cambios_documento = false;
            class_av.var.cambios_pc = false;
            class_av.var.cambios_institucion = false;
            class_av.var.cambios_autor = false;
            $('#save-no-indizable, #save-full, #save-full-pc, #save-full-pc-bottom, #acciones-finales-bottom, #save-article, #save-article-bottom, #save-pc, #save-pc-bottom, #save-instituciones, #save-instituciones-bottom, #save-autores, #save-autores-bottom, #agrega-institucion, #agrega-autor, #add-palabra, #add-keyword, #import-ai, #add-errata, #importar_original').hide();
            $('#accordion').find('input, select, textarea').prop('disabled', true);
        }else{
            $('#accordion').removeClass('modo-solo-lectura');
            $('#aviso_solo_lectura').hide();
            // Estos controles no dependen del flujo normal/PC; el resto se ajusta
            // después con la lógica existente al cargar cada artículo.
            $('#save-instituciones, #save-instituciones-bottom, #save-autores, #save-autores-bottom, #agrega-institucion, #agrega-autor').show();
        }
    },

    render_instituciones_solo_lectura: function(instituciones){
        instituciones = Array.isArray(instituciones) ? instituciones : [];
        $('#div-instituciones').empty();

        var ponerValor = function(selector, valor){
            var $sel = $(selector);
            if(!$sel.length) return;
            var txt = (valor === undefined || valor === null) ? '' : String(valor);
            $sel.empty();
            if(txt !== ''){
                $sel.append($('<option>', {value: txt, text: txt, selected: true}));
            }else{
                $sel.append($('<option>', {value: '', text: '', selected: true}));
            }
            $sel.val(txt);
        };

        instituciones.forEach(function(val, idx){
            var id = String(val.id !== undefined && val.id !== null ? val.id : (idx + 1));
            var html = class_av.var.html_institucion.replaceAll('<id>', id);
            $('#div-instituciones').append(html);

            ponerValor('#pais-'+id, val.pais);
            ponerValor('#ciudad-'+id, val.ciudad);
            ponerValor('#institucion-'+id, val.institucion);
            ponerValor('#dependencia-'+id, val.dependencia);

            $('#borra-institucion-'+id).hide();
            $('#check-ins-'+id+', #check-ins-bib-'+id+', #div-valor-anterior-'+id).hide();
        });

        $('#accordionInstituciones').html('Instituciones').prop('href', '#instituciones');
    },

    render_autores_solo_lectura: function(autores, instituciones){
        autores = Array.isArray(autores) ? autores : [];
        instituciones = Array.isArray(instituciones) ? instituciones : [];
        $('#div-autores').empty();

        var institucionPorId = {};
        instituciones.forEach(function(inst){
            institucionPorId[String(inst.id)] = String(inst.institucion || '');
        });

        autores.forEach(function(val, idx){
            var id = String(val.id !== undefined && val.id !== null ? val.id : (idx + 1));
            var html = class_av.var.html_autor.replaceAll('<id>', id);
            $('#div-autores').append(html);

            $('#nombre-'+id).val(val.nombre || '');
            $('#orcid-'+id).val(val.orcid || '');

            var instId = (val.institucionId === undefined || val.institucionId === null) ? '' : String(val.institucionId);
            var instTexto = institucionPorId[instId] || '';
            var $sel = $('#a-institucion-'+id);
            $sel.empty();
            if(instTexto !== ''){
                $sel.append($('<option>', {value: instId, text: instTexto, selected: true}));
                $sel.val(instId);
            }else{
                $sel.append($('<option>', {value: '', text: '', selected: true}));
                $sel.val('');
            }

            $('#borra-autor-'+id).hide();
            $('#check-nombre-pdf-'+id+', #check-nombre-bib-'+id+', #check-nombre-'+id+', #check-orcid-pdf-'+id+', #check-orcid-'+id).hide();
        });

        $('#accordionAutores').html('Autores').prop('href', '#autores');
    },

    normaliza_fecha_asignacion: function(valor){
        if(valor === undefined || valor === null) return '';
        var s = String(valor).trim();
        if(s === '') return '';
        // fechaAsignado normalmente llega YYYY-MM-DD; si incluye hora conservamos sólo la fecha.
        return s.substring(0, 10);
    },

    /*
     * Determina si la asignación actual corresponde exclusivamente a palabras clave.
     *
     * REGLA DE COMPATIBILIDAD / TRANSICIÓN:
     * 1) Si asignadoPC todavía está vacío, el registro se considera una asignación
     *    integrada heredada: PC pertenece por defecto al mismo analista de `asignado`.
     *    fechaAsignadoPC efectiva = fechaAsignado.
     * 2) Si asignadoPC != asignado, es una asignación exclusiva de PC.
     * 3) Si asignadoPC == asignado:
     *      - fechaAsignadoPC vacía => legado integrado (se toma fechaAsignado);
     *      - mismas fechas          => integrado;
     *      - fechas distintas       => PC fue asignada posteriormente, aun al mismo
     *        analista, por lo que sólo se reabre PC.
     *      - fechaAsignado vacía y fechaAsignadoPC informada => asignación PC posterior.
     *
     * Esto permite convivir con registros actuales sin asignadoPC/fechaAsignadoPC y,
     * al mismo tiempo, distinguir futuras campañas históricas asignadas después.
     */
    /*
     * Captura manual heredada mientras el nuevo flujo PC permanece oculto.
     *
     * Los artículos ingresados manualmente se reconocen, como ya hace el resto
     * de esta pantalla, porque fechaAsignado no existe. En estos registros la
     * sección Palabras clave debe seguir disponible aunque el switch maestro PC
     * esté apagado. Sin embargo, esto NO abre el flujo PC: no se modifican
     * asignadoPC, fechaAsignadoPC ni estatusPC. Las palabras se guardan junto
     * con Guardar artículo, preservando el comportamiento anterior.
     */
    es_captura_manual_pc_legacy: function(articulo){
        articulo = articulo || {};
        var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
        var flujoPCActivo = (
            features.mostrar_flujo_palabras_clave === true &&
            cons.pal_cla.val === '1' &&
            cons.rol.val !== 'Editor'
        );

        if(flujoPCActivo || cons.pal_cla.val !== '1' || cons.rol.val === 'Editor'){
            return false;
        }

        return (articulo.fechaAsignado === null || articulo.fechaAsignado === undefined || String(articulo.fechaAsignado).trim() === '');
    },

    es_asignacion_pc_exclusiva: function(articulo){
        articulo = articulo || {};
        var asignado = String(articulo.asignado || '').trim();
        var asignadoPC = String(articulo.asignadoPC || '').trim();
        var fecha = class_av.normaliza_fecha_asignacion(articulo.fechaAsignado);
        var fechaPC = class_av.normaliza_fecha_asignacion(articulo.fechaAsignadoPC);
        var estatus = String(articulo.estatus || '').trim();

        // Legado/transición: sin asignadoPC explícito, PC pertenece al análisis normal.
        if(asignadoPC === ''){
            return false;
        }

        if(asignado !== ''){
            // Otro responsable: PC separada sin importar las fechas.
            if(asignadoPC !== asignado){
                return true;
            }

            // Mismo responsable pero sin fecha PC: dato legado. Por defecto integrado.
            if(fechaPC === ''){
                return false;
            }

            // Si el normal no tenía fecha y PC sí, PC fue asignada posteriormente.
            if(fecha === ''){
                return true;
            }

            // Mismo analista + misma fecha = asignación integrada.
            // Mismo analista + fecha distinta = asignación posterior exclusiva de PC.
            return (fechaPC !== fecha);
        }

        // Sin responsable normal conservado: una PC explícita sobre un registro ya
        // cerrado se trata como revisión exclusiva.
        if(fechaPC !== '' && ['C','P','B'].indexOf(estatus) !== -1){
            return true;
        }
        if(fecha !== '' && fechaPC !== '' && fecha !== fechaPC){
            return true;
        }

        return false;
    },

    /*
     * Un solo botón Reabrir. El alcance se deduce del tipo de asignación:
     * - PC exclusiva: sólo aparece si PC está C y sólo reabre estatusPC.
     * - Asignación integrada: si alguna de las dos partes está cerrada, el mismo
     *   botón reabre todas las partes cerradas para volver a trabajar el registro.
     */
    alcance_reabrir_articulo: function(articulo){
        articulo = articulo || {};
        var estatus = String(articulo.estatus || '');
        var estatusPC = String(articulo.estatusPC || '');
        var normalCerrado = ['P','C','B'].indexOf(estatus) !== -1;
        var pcCerrado = (estatusPC === 'C');

        if(class_av.es_asignacion_pc_exclusiva(articulo)) {
            return pcCerrado ? 'pc' : '';
        }

        return (normalCerrado || pcCerrado) ? 'integrado' : '';
    },

    texto_reabrir_contextual: function(articulo, alcance){
        if(alcance === 'pc') {
            return 'Esta asignación corresponde únicamente a <b>Palabras clave</b>. Se reabrirá esa sección y Artículo, Instituciones y Autores permanecerán bloqueados.';
        }
        return 'Se habilitarán <b>todas</b> las partes completadas de este registro.';
    },

    control: function(){
        document.addEventListener('mousemove', function(event) {
            if(class_av.var.solo_lectura){
                class_av.var.tiempo_inactividad = Date.now();
                return;
            }
            if(!class_av.var.recargando){
                if( Date.now() - class_av.var.tiempo_inactividad > (60000 * 20) ){
                    class_av.var.recargando = true;
                    class_av.set_bitacora('Recarga', class_av.var.tiempo_analisis);
                    class_av.var.tiempo_analisis = 0;
                    window.location.reload();
                }else{
                    class_av.var.tiempo_inactividad = Date.now();
                }
            }
        });
        
        $(document).off('click.reabrirFinalizado', '.reabrir-status-btn').on('click.reabrirFinalizado', '.reabrir-status-btn', function(e){
            e.preventDefault();
            e.stopPropagation();

            var $btn = $(this);
            var sistema = String($btn.data('sistema') || '');
            if(sistema === '' || cons.features.mostrar_reabrir_finalizados !== true){
                return false;
            }

            var articulo = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
            var alcance = class_av.alcance_reabrir_articulo(articulo);
            if(!articulo || alcance === ''){
                class_av.pinta_icono_reabrir(sistema, false);
                return false;
            }

            $.confirm({
                title: 'Reabrir registro',
                content: class_av.texto_reabrir_contextual(articulo, alcance),
                buttons: {
                    cancelar: {
                        text: 'Cancelar',
                        action: function(){}
                    },
                    aceptar: {
                        text: 'Reabrir',
                        btnClass: 'btn-warning',
                        action: function(){
                            class_av.reabrir_registro(sistema);
                        }
                    }
                }
            });

            return false;
        });

        $(document).off('click.consultaFinalizada', '.consulta-eye').on('click.consultaFinalizada', '.consulta-eye', function(e){
            e.preventDefault();
            e.stopPropagation();
            var sistema = String($(this).data('sistema') || '');
            if(sistema === ''){
                return false;
            }
            /*
             * Los registros finalizados sólo se pueden abrir desde este botón.
             * Marcamos temporalmente que el clic proviene del icono de consulta
             * y reutilizamos el flujo normal de carga en modo sólo lectura.
             */
            var $registro = $('.' + sistema + '.sistema').first();
            if($registro.length){
                $registro.data('consulta-desde-ojo', true);
                try{
                    $registro.trigger('click');
                }finally{
                    $registro.removeData('consulta-desde-ojo');
                }
            }
            return false;
        });
        
        $('.sistema').off('click').on('click', function(e){
            // El ID contiene únicamente el sistema. No insertar revista/título:
            // las comillas del título rompían el atributo id del HTML.
            var sistema = String(this.id || '');
            var soloLectura = $(this).hasClass('cerrado');
            var consultaDesdeOjo = ($(this).data('consulta-desde-ojo') === true);

            /*
             * Un artículo finalizado no se abre haciendo clic en el título.
             * Su ficha almacenada sólo se puede consultar desde el icono de ojo.
             */
            if(soloLectura && !consultaDesdeOjo){
                return false;
            }

            var estabaSoloLectura = (class_av.var.solo_lectura === true);

            // La comprobación pertenece al registro que estamos abandonando, no al
            // que vamos a abrir. Si el actual era sólo lectura, no puede existir nada
            // que guardar y por tanto no debe aparecer el aviso de cambios pendientes.
            if(!estabaSoloLectura && class_av.cambios_sin_guardar('sistema', this)){
                return false;
            }

            class_utils.cancelaPeticiones();
            var pdfRevisionToken = class_av.pdf_invalidar_revision();
            class_av.aplicar_modo_solo_lectura(false);
            class_av.var.solo_lectura = soloLectura;
            class_av.var.tiempo_analisis = soloLectura ? 0 : Date.now();
            
            class_av.var.cambios_autor = false;
            class_av.var.cambios_documento = false;
            class_av.var.cambios_pc = false;
            class_av.var.pc_guardando = false;
            class_av.var.cambios_institucion = false;
            class_av.var.cambios_de_inicio = true;
            class_av.var.count_palabras_clave = 0;
            class_av.var.count_keywords = 0;
            class_av.var.palabras_clave_n = [];
            class_av.var.keywords_n = [];
            class_av.var.institucion_anterior = '';
            
            $('#keywords_n').empty();
            $('#palabras_clave_n').empty();
            $('#div-instituciones').find('*').off('change');
            $('#div-instituciones').empty();
            $('#div-autores').find('*').off('change');
            $('#div-autores').empty();
            
            $.each(['#div_palabras_clave_autor', '#div_palabras', '#div_palabras_clave', '#div_palabras_clave2', '#div_palabras_clave_n', '#div_palabras_clave_texto', '#div_keywords_n', '#div_keywords_texto', '#div_keywords', '#add-palabra', '#add-keyword'], function(i,val){
                    $(val).hide();
                });
            $('.ia-sugerencia, .evidencia-box, .clasificacion-origen').hide();
            $('.subdisciplina-sugerencias-ia').empty().hide();
            $('.evidencia-texto').empty().removeClass('expandida').addClass('colapsada');
            $('.evidencia-toggle').hide().text('Ver más');
            
            // Los registros finalizados sí se pueden abrir, pero sólo en modo consulta.
            
            class_av.titulo_flotante_ocultar();
            loading.start();
            $('#accordion').hide();
            
            class_av.var.sistema = sistema;
			class_av.var.catalogo_pc_sistema = null;
            // Recuperar título/revista desde el objeto del artículo, sin usar
            // separadores en atributos HTML ni depender de la longitud del título.
            var registroTitulo = class_utils.find_prop(
                class_av.var.articulosJSON || [], 'sistema', sistema
            ) || {};
            var revista = String(registroTitulo.revista || '').trim();
            var articulo = String(registroTitulo.articulo || '').replace(/<[^>]+>/g, '').trim();
            
            $('#articulo').collapse('hide');
            $('#palabras-clave').collapse('hide');
            $('#instituciones').collapse('hide');
            $('#autores').collapse('hide');
            
            setTimeout(function(){
                if(pdfRevisionToken !== class_av.var.pdf_revision_token) return;
                $('#articulo').collapse('hide');
                $('#palabras-clave').collapse('hide');
                $('#instituciones').collapse('hide');
                $('#autores').collapse('hide');
                setTimeout(function(){
                    if(pdfRevisionToken !== class_av.var.pdf_revision_token) return;
                    $('#articulo').collapse('show');
                    // Texto literal: no interpretar comillas, signos ni HTML como etiquetas.
                    $('#titRevista').text(revista);
                    $('#titArticulo').text(articulo);
                    class_av.titulo_flotante_actualizar();
            
            $.when(
                    class_utils.getResource('/datos/documento/'+sistema),
                    class_utils.getResource('/datos/autores/'+sistema),
                    class_utils.getResource('/datos/instituciones/'+sistema)
            ) 
            .then(function(resp_documento, resp_autores, resp_instituciones){
                if(pdfRevisionToken !== class_av.var.pdf_revision_token ||
                   sistema !== class_av.var.sistema) return;
                class_av.var.documentoJSON = resp_documento[0];
                // La ficha contiene url1/url2 y sus tipos: no requiere otra petición.
                class_av.titulo_flotante_enlaces_actualizar(class_av.var.documentoJSON[0] || {});
                var estatus_normal = String(class_av.var.documentoJSON[0].estatus || '');
                var estatus_pc = String(class_av.var.documentoJSON[0].estatusPC || '');
                /*
                 * PC exclusiva: el análisis normal ya terminó (C histórico o P nuevo)
                 * y únicamente queda la revisión de palabras clave. Si el análisis
                 * normal sigue A/R, Artículo + PC pueden trabajarse en paralelo.
                 */
                var normal_cerrado = ['P','C','B'].indexOf(estatus_normal) !== -1;
                var asignacion_pc_exclusiva = class_av.es_asignacion_pc_exclusiva(class_av.var.documentoJSON[0]);
                var normal_bloqueado = normal_cerrado || asignacion_pc_exclusiva;
                var revision_pc_exclusiva =
                    asignacion_pc_exclusiva ||
                    (['C','P'].indexOf(estatus_normal) !== -1 && ['A','R'].indexOf(estatus_pc) !== -1);
                var revision_pc = revision_pc_exclusiva; // compatibilidad con revisiones PDF existentes.
                class_av.var.pdf_revision_habilitada = (!revision_pc && !soloLectura);
                var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
                var flujoPCActivo = (
                    cons.pal_cla.val === '1' &&
                    cons.rol.val !== 'Editor' &&
                    features.mostrar_flujo_palabras_clave === true
                );
                var capturaManualLegacyPC = class_av.es_captura_manual_pc_legacy(class_av.var.documentoJSON[0]);
                var mostrarPC = flujoPCActivo || capturaManualLegacyPC;
                var presentacionPCLegacy = capturaManualLegacyPC && !flujoPCActivo;

                /*
                 * Mientras el nuevo flujo PC siga oculto, los artículos de captura
                 * manual conservan Palabras clave, pero con la presentación anterior:
                 * sin distinguir visualmente exactas (verde) y aproximaciones (naranja).
                 */
                $('#panelPalabrasClave').toggleClass('pc-presentacion-legacy', presentacionPCLegacy);
                // estatusPC sólo bloquea la sección cuando el flujo PC está realmente liberado.
                var pc_cerrado = flujoPCActivo && (estatus_pc === 'C');

                $('#panelPalabrasClave').toggle(mostrarPC);
                // En captura manual heredada las palabras se guardan con Guardar artículo;
                // no mostramos acciones que puedan cambiar estatusPC/asignadoPC.
                $('#save-pc, #save-pc-bottom, #save-full-pc, #save-full-pc-bottom').toggle(flujoPCActivo && !pc_cerrado);
                $('#palabras-clave').toggleClass('pc-solo-lectura', pc_cerrado);
                if(pc_cerrado){
                    // No ofrecer captura cuando la revisión ya se completó.
                    $('#add-palabra, #add-keyword').hide();
                }

                if(capturaManualLegacyPC){
                    $('#panelPalabrasClave .notice-pc').html(
                        'Captura manual: puede agregar y editar palabras clave normalmente. ' +
                        'Mientras el nuevo flujo de palabras clave no esté habilitado para su perfil, ' +
                        'estas palabras se guardan con <b>Guardar artículo</b> y no modifican ' +
                        '<b>asignadoPC</b>, <b>fechaAsignadoPC</b> ni <b>estatusPC</b>.'
                    );
                }else{
                    $('#panelPalabrasClave .notice-pc').html(
                        'Esta sección tiene guardado y finalización independientes. Puede revisar las sugerencias IA o capturar palabras manualmente. ' +
                        'El artículo sólo pasa a <b>Completado</b> cuando también termina esta revisión.'
                    );
                }

                /*
                 * P significa que Artículo/Instituciones/Autores ya quedaron
                 * formalmente cerrados, aun cuando el flujo PC todavía no se
                 * haya abierto (estatusPC NULL/A). Sólo Palabras clave sigue
                 * editable. C histórico + PC A/R se comporta igual.
                 */
                /*
                 * El bloqueo normal (P/C/B o PC exclusiva) sirve para decidir qué
                 * puede EDITARSE. No debe ocultar información cuando el registro se
                 * abrió desde el ojo: en modo consulta se muestran también
                 * Instituciones y Autores, pero quedan deshabilitados.
                 */
                if(normal_bloqueado && !soloLectura){
                    $('#save-no-indizable, #panelInstituciones, #panelAutores, #save-article, #save-article-bottom, #save-full, #acciones-finales-bottom').hide();
                    $('#idiomaDocumento, #titulo, #idioma, #titulo2, #idioma2, #titulo3, #idioma3, #tipo_documento, \n\
                        #disciplina1, #disciplina2, #disciplina3, #subdisciplina1, #subdisciplina2, #subdisciplina3, \n\
                        #url1, #url2, #tipourl1, #tipourl2').prop('disabled', true);
                }else{
                    $('#panelInstituciones, #panelAutores').show();
                    if(!soloLectura){
                        $('#save-no-indizable, #save-article, #save-article-bottom, #save-full, #acciones-finales-bottom').show();
                    }
                    $('#idiomaDocumento, #titulo, #idioma, #titulo2, #idioma2, #titulo3, #idioma3, #tipo_documento, \n\
                        #disciplina1, #disciplina2, #disciplina3, #subdisciplina1, #subdisciplina2, #subdisciplina3, \n\
                        #url1, #url2, #tipourl1, #tipourl2').prop('disabled', soloLectura ? true : false);
                }

                /*
                 * Al pasar de un artículo terminado (o consultado desde el ojo)
                 * a otro editable, #es-corporativo conserva el disabled anterior
                 * si no se restablece de forma explícita. Reponerlo por artículo,
                 * sin habilitar la edición de registros P/C/B o de sólo lectura.
                 */
                $('#es-corporativo').prop('disabled', soloLectura || normal_bloqueado);

                if(!normal_bloqueado || soloLectura){
                    class_av.var.autoresJSON = resp_autores[0].map(function(item){
                                                                        return {
                                                                                ...item, // Copiar todas las propiedades del elemento original
                                                                                id2: parseInt(item.id) // Agregar la nueva propiedad id2 con el valor numérico de id
                                                                        };
                                                                    });
                    class_av.var.institucionesJSON = resp_instituciones[0].map(function(item){
                                                                                return {
                                                                                    ...item, // Copiar todas las propiedades del elemento original
                                                                                    id2: parseInt(item.id) // Agregar la nueva propiedad id2 con el valor numérico de id
                                                                                };
                                                                            });
                    var corporativo = 0;
                    class_av.var.corporativo = 0;

                    if(class_av.var.institucionesJSON !== undefined){
                        class_av.var.institucionesJSON.sort(class_utils.order_by('id2'));
                        corporativo = class_utils.filter_prop(class_av.var.institucionesJSON, 'corporativo', '1').length;
                        if(corporativo > 0){
                            class_av.var.corporativo = 1;
                        }
                    }

                    if(class_av.var.autoresJSON !== undefined){
                        class_av.var.autoresJSON.sort(class_utils.order_by('id2'));
                    }
                }
                /******************************************************************/
                var url_pdf='';
                if(class_av.var.documentoJSON[0].tipourl1 == 'pdf'){
                    //url_pdf = class_av.var.documentoJSON[0].url1.replaceAll('/','<slash>');
                    url_pdf = class_av.var.documentoJSON[0].url1;
                }else if(class_av.var.documentoJSON[0].tipourl2 == 'pdf'){
                    //url_pdf = class_av.var.documentoJSON[0].url2.replaceAll('/','<slash>');
                    url_pdf = class_av.var.documentoJSON[0].url2;
                }
                
                if(!revision_pc || soloLectura){
                    if(class_av.var.corporativo == 1){
                        $('#es-corporativo')[0].checked = true;
                    }else{
                        $('#es-corporativo')[0].checked = false;
                    }
                    class_av.autor_corporativo(true);
                }
                
                // Abrir la ficha sin esperar la descarga ni la extracción del PDF.
                var setArticulo = function(){
                        // Las comparaciones PDF se activarán tras la petición independiente.
                        class_av.var.texto_pdf = '';

                        /**** Búsqueda de título en pdf *********/
                        //if(url_pdf !== ''){
                            //class_av.busca_en_pdf(url_pdf, class_av.var.documentoJSON[0].articulo, '#check-titulo', '#titulo');
                            if(!revision_pc){
                                class_av.busca_en_pdf(class_av.var.texto_pdf, class_av.var.documentoJSON[0].articulo, '#check-titulo', '#titulo');
                            }
                        //}

                        class_av.tooltip_seguro('.tooltip-titulo:visible');
                        $('#titulo').val(class_av.var.documentoJSON[0].articulo.replace(/<[^>]+>/g, ''));
                        var tiempo;
                        $('#titulo').off('keyup').on('keyup', function(e){
                            if (e.key === "Enter") {
                                clearTimeout(tiempo);
                                //REvisa que exista una longitud en el texto oríginal del título y que lo que se ha escrito sea +- 10 caracteres que "el original"
                                // Comprobamos si es un carácter, un espacio o la tecla de borrar

                                //var len_articulo = class_av.var.documentoJSON[0].articulo.length;
                                //if( len_articulo == 0 || ( len_articulo > 0 && $('#titulo').val().length > len_articulo - 20)){
                                    $('#titulo').prop("disabled", true);
                                    tiempo = setTimeout(function() {
                                        class_av.texto_idioma($('#titulo').val(), $('#idioma').val(), '#check-idioma', '#idioma');
                                        //class_av.busca_en_pdf(url_pdf, $('#titulo').val(), '#check-titulo', '#titulo');
                                        class_av.busca_en_pdf(class_av.var.texto_pdf, $('#titulo').val(), '#check-titulo', '#titulo');
                                    }, 1000);
                                //}else{
                                    //class_av.busca_en_pdf(url_pdf, $('#titulo').val(), '#check-titulo', null);
                                    //class_av.busca_en_pdf(class_av.var.texto_pdf, $('#titulo').val(), '#check-titulo', null);
                                //}
                            }
                            class_av.var.cambios_documento = true;
                        });

                        $("#idioma").val(null);
                        $("#idioma2").val(null);
                        $("#idioma3").val(null);
                        $("#tipourl1").val(null);
                        $("#tipourl2").val(null);


                        /******************************************************************/
                        var idiomas = [''];
                        if(class_av.var.documentoJSON[0].idioma !== null && class_av.var.documentoJSON[0].idioma !== undefined){
                            idiomas = class_av.var.documentoJSON[0].idioma.split(',').map(function(item) {
                                                                                            return item.trim().charAt(0).toUpperCase() + item.trim().toLowerCase().slice(1);
                                                                                        });
                        }
                        $("#idioma").val(idiomas[0]);
                        /****Búsqueda idioma ********/
                        if(idiomas[0] !== ''){
                            if(!revision_pc){
                                class_av.texto_idioma(class_av.var.documentoJSON[0].articulo, idiomas[0], '#check-idioma', '#idioma');
                            }
                        }

                        var tiempo_tit;
                        $('#idioma').off('change').on('change', function(e){
                            clearTimeout(tiempo_tit);

                            //var len_articulo = class_av.var.documentoJSON[0].articulo.length;
                            //if( len_articulo == 0 || ( len_articulo > 0 && $('#titulo').val().length > len_articulo - 20)){
                                $('#idioma').prop("disabled", true);
                                tiempo_tit = setTimeout(function() {
                                    class_av.texto_idioma($('#titulo').val(), $('#idioma').val(), '#check-idioma', '#idioma');
                                }, 1000);
                            //}

                            class_av.var.cambios_documento = true;
                        });



                            $('.traduccion-titulo2').show();
                            $('#titulo2').val(class_av.var.documentoJSON[0].titulo2);
                            $("#idioma2").val(class_av.var.documentoJSON[0].idioma2);

                            $('#titulo2').off('keyup').on('keyup', function(e){
                                if (e.key === "Enter" || $('#titulo2').val().trim() == '') {
                                    if($('#titulo2').val().trim() == ''){
                                        $('#idioma2').val('');
                                        $('#check-idioma2').hide();
                                        $('#check-titulo2').hide();
                                    }else{
                                        clearTimeout(tiempo);
                                        $('#titulo2').prop("disabled", true);
                                        tiempo = setTimeout(function() {
                                            class_av.texto_idioma($('#titulo2').val(), $('#idioma2').val(), '#check-idioma2', '#idioma2');
                                            class_av.busca_en_pdf(class_av.var.texto_pdf, $('#titulo2').val(), '#check-titulo2', '#titulo2');
                                        }, 1000);
                                    }
                                }
                                class_av.var.cambios_documento = true;
                            });
                            
                            if(!revision_pc){
                                class_av.busca_en_pdf(class_av.var.texto_pdf, class_av.var.documentoJSON[0].titulo2, '#check-titulo2', '#titulo2');
                                class_av.texto_idioma(class_av.var.documentoJSON[0].titulo2, class_av.var.documentoJSON[0].idioma2, '#check-idioma2', '#idioma2');
                            }

                            $('#idioma2').off('change').on('change', function(e){
                                clearTimeout(tiempo_tit);

                                $('#idioma2').prop("disabled", true);
                                tiempo_tit = setTimeout(function() {
                                    class_av.texto_idioma($('#titulo2').val(), $('#idioma2').val(), '#check-idioma2', '#idioma2');
                                }, 1000);
                                class_av.var.cambios_documento = true;
                            });


                        /******************************************************************/

                            $('.traduccion-titulo3').show();
                            $('#titulo3').val(class_av.var.documentoJSON[0].titulo3);
                            $("#idioma3").val(class_av.var.documentoJSON[0].idioma3);

                            $('#titulo3').off('keyup').on('keyup', function(e){
                                if (e.key === "Enter" || $('#titulo3').val().trim() == '') {
                                    if($('#titulo3').val().trim() == ''){
                                        $('#idioma3').val('');
                                        $('#check-idioma3').hide();
                                        $('#check-titulo3').hide();
                                    }else{
                                        clearTimeout(tiempo);
                                        $('#titulo3').prop("disabled", true);
                                        tiempo = setTimeout(function() {
                                            class_av.texto_idioma($('#titulo3').val(), $('#idioma3').val(), '#check-idioma3', '#idioma3');
                                            class_av.busca_en_pdf(class_av.var.texto_pdf, $('#titulo3').val(), '#check-titulo3', '#titulo3');
                                        }, 1000);
                                    }
                                }
                                class_av.var.cambios_documento = true;
                            });
                            
                            if(!revision_pc){
                                class_av.busca_en_pdf(class_av.var.texto_pdf, class_av.var.documentoJSON[0].titulo3, '#check-titulo3', '#titulo3');
                                class_av.texto_idioma(class_av.var.documentoJSON[0].titulo3, class_av.var.documentoJSON[0].idioma3, '#check-idioma3', '#idioma3');
                            }

                            $('#idioma3').off('change').on('change', function(e){
                                clearTimeout(tiempo_tit);

                                $('#idioma3').prop("disabled", true);
                                tiempo_tit = setTimeout(function() {
                                    class_av.texto_idioma($('#titulo3').val(), $('#idioma3').val(), '#check-idioma3', '#idioma3');
                                }, 1000);
                                class_av.var.cambios_documento = true;
                            });


                        /******************************************************************/
                        $('#tipo_documento').val(class_av.var.documentoJSON[0].tipo_documento).trigger('change');
						
						if(class_av.var.documentoJSON[0].tipo_documento == 'Errata'){
                            $('#row_errata').css('border-top', 'solid');
                            $('#row_errata').css('border-bottom', 'solid');
                            $('#row_errata').css('border-color', 'lightgrey');
                            $('#row_errata').css('border-width', '1px');
                            $('#div_busca_original').show();
                            $('#div_nota_general').show();
                            
                            $('#div_datos_original').show();
                            $('#sistema_original').text(class_av.var.documentoJSON[0].sistemaErrata);
                            $('#titulo_original').text(class_av.var.documentoJSON[0].original);
                            $('#nota_general').val(class_av.var.documentoJSON[0].nota_original);
                        }else{
                            if( class_av.var.documentoJSON[0].tipo_documento == 'Documento retractado' ){
                                $('#row_errata').css('border-top', 'solid');
                                $('#row_errata').css('border-bottom', 'solid');
                                $('#row_errata').css('border-color', 'lightgrey');
                                $('#row_errata').css('border-width', '1px');
                                $('#div_nota_general').show();
								$('#nota_general').val(class_av.var.documentoJSON[0].notaGeneral);
                            }else{
                                $('#row_errata').css('border-top', '');
                                $('#row_errata').css('border-bottom', '');
                                $('#row_errata').css('border-color', '');
                                $('#row_errata').css('border-width', '');
                                $('#div_busca_original').hide();
                                $('#div_nota_general').hide();
                            }
                        }
                        
                        if( class_av.var.documentoJSON[0].tipo_documento == 'Documento retractado' )
                            $('#txt_nota_general').html('<b>Nota general:</b>');
                        else
                            $('#txt_nota_general').html('<b>Nota general (Documento original):</b>');

                        /******************************************************************/
                        $('.disciplina').val(null).trigger('change');

                        $('#disciplina1').val(class_av.var.documentoJSON[0].disciplina1).trigger('change');
                        $('#disciplina2').val(class_av.var.documentoJSON[0].disciplina2).trigger('change');
                        $('#disciplina3').val(class_av.var.documentoJSON[0].disciplina3).trigger('change');

                        $('#subdisciplina1').val(class_av.var.documentoJSON[0].subdisciplina1).trigger('change');
                        $('#subdisciplina2').val(class_av.var.documentoJSON[0].subdisciplina2).trigger('change');
                        $('#subdisciplina3').val(class_av.var.documentoJSON[0].subdisciplina3).trigger('change');

                        /******************************************************************/
                        $('#url1').val(class_av.var.documentoJSON[0].url1);
                        $('#url2').val(class_av.var.documentoJSON[0].url2);
                        $("#tipourl1").val(class_av.var.documentoJSON[0].tipourl1);
                        $("#tipourl2").val(class_av.var.documentoJSON[0].tipourl2);
                        class_av.titulo_flotante_enlaces_actualizar();
						
						$('#resumen_esp').val(class_av.var.documentoJSON[0]['Resumen español']);
                        $('#resumen_ing').val(class_av.var.documentoJSON[0]['Resumen inglés']);
                        $('#resumen_por').val(class_av.var.documentoJSON[0]['Resumen portugués']);
                        $('#resumen_otro').val(class_av.var.documentoJSON[0]['Resumen otro']);

                        class_av.control_aa(class_av.var.documentoJSON[0].estatusPC, class_av.var.documentoJSON[0].fechaAsignado);

                        $('#idiomaDocumento').select2({ tags: false, placeholder: "Seleccione uno o más idiomas", allowClear: true});
                        $('#idiomaDocumento').val(idiomas).trigger('change');

                        $('#import-ai').off('click').on('click', function(){

                        });

                        /******************************************************************/
                        $('#es-corporativo').off('click').on('click', function(){
                            if(this.checked){
                                class_av.var.corporativo = 1;
                            }else{
                                class_av.var.corporativo = 0;
                            }
                            class_av.autor_corporativo();
                        });


                        $('#div-instituciones').html('');
                        opciones_ciudades = {};
                        var repetidas_ciudades = [];

                        opciones_instituciones = {};
                        var repetidas_instituciones = [];

                        opciones_dependencias = {};
                        var repetidas_dependencias = [];

                        opciones_sug_ciudades = {};
                        var repetidas_sug_ciudades = [];

                        $('#accordion').show();
                        class_av.titulo_flotante_refrescar();
                        if(soloLectura){
                            class_av.aplicar_modo_solo_lectura(true);
                        }
                        // Antes: window.location.href="#accordion"; dejaba ancla activa.
                        class_av.navegar_acordeon_sin_hash();

                        $('#agrega-institucion').off('click').on('click', function(){
                            class_av.agrega_institucion();
                            class_av.var.cambios_institucion = true;
                        });

                        $('#agrega-autor').off('click').on('click', function(){
                            class_av.agrega_autor();
                            class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
                        });

                        loading.end();
						
						var safeTooltip = function(selector) {
                            class_av.tooltip_seguro(selector);
                        };

                        $('#accordionInstituciones').html('Cargando Instituciones (0/'+class_av.var.institucionesJSON.length+') ...');
                        $('#accordionInstituciones').prop('href', '');

                        if(class_av.var.institucionesJSON.length == 0){
                            $('#accordionInstituciones').html('Instituciones');
                            $('#accordionInstituciones').prop('href', '#instituciones');
                        }


                        var total = 0;
                        var revisaRepetidas = function(){
                            var es_inicio = true;
                            //$.each(class_av.var.institucionesJSON, function(i,val){

                                //if(val.pais !== null){
                                    //Revisa al final las repetidas para agregar el menu
                                    $.each(repetidas_ciudades, function(i2, val2){
                                        if(val2.pais !== null && val2.pais !== undefined && val2.pais !== '') {
                                            //$('#ciudad-'+val2.id).html(opciones_ciudades[val2.pais+'-'+class_av.var.corporativo]);
                                            $('#ciudad-'+val2.id).empty();
                                            $('#ciudad-'+val2.id).select2({ tags: true, placeholder: "Seleccione o escriba una ciudad", allowClear: true, data: opciones_ciudades[val2.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-ciudad-'+val2.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
											safeTooltip('#select2-ciudad-'+val2.id+'-container');
                                            $('#select2-ciudad-'+val2.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                                            if(val2.ciudad !== null){
                                               $('#ciudad-'+val2.id).val(val2.ciudad).trigger('change');
                                            }
                                            $('#ciudad-'+val2.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });
                                            if(class_av.var.corporativo == 1){
                                                $('.div-ciudad').hide();
                                            }
                                        }
                                    });

                                    //Revisa al final las repetidas para agregar el menu
                                    /*$.each(repetidas_instituciones, function(i2, val2){
                                        if(val2.pais == val.pais) {
                                            $('#institucion-'+val2.id).html(opciones_instituciones[val.pais+'-'+class_av.var.corporativo]);
                                            $('#institucion-'+val2.id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true});
                                            $('#select2-institucion-'+val2.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            class_av.tooltip_seguro('.select2-container:visible');
                                            if(val2.institucion !== null){
                                                //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                                                if ($('#institucion-'+val2.id).find("option[value='" + val2.institucion.replaceAll('"', "&quot;") + "']").length) {
                                                    $('#institucion-'+val2.id).val(val2.institucion).trigger('change');
                                                }else{
                                                    var newOption = new Option(val2.institucion, val2.institucion.replaceAll('"', "&quot;"), true, true);
                                                    $('#institucion-'+val2.id).append(newOption).trigger('change');
                                                }
                                               //$('#institucion-'+val2.id).val(val2.institucion).trigger('change');
                                               alert('en repetidas');
                                               class_av.busca_en_pdf(class_av.var.texto_pdf, val2.institucion, '#check-ins-'+val2.id, '#institucion-'+val2.id);
                                            }
                                            $('#institucion-'+val2.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });
                                        }
                                    });*/
                                //}

                                //if(val.institucion !== null){
                                    //Revisa al final las repetidas para agregar el menu
                                    $.each(repetidas_dependencias, function(i2, val2){
                                        if(val2.institucion !== null && val2.institucion !== undefined && val2.institucion !== '') {
                                            //$('#dependencia-'+val2.id).html(opciones_dependencias[val2.institucion+'-'+class_av.var.corporativo]);
                                            $('#dependencia-'+val2.id).empty();
                                            $('#dependencia-'+val2.id).select2({ tags: true, placeholder: "Seleccione o escriba una dependencia", allowClear: true,  width: 'resolve', data: opciones_dependencias[val2.institucion+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-dependencia-'+val2.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            safeTooltip('#select2-dependencia-'+val2.id+'-container');
                                            $('#select2-dependencia-'+val2.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                                            if(val2.dependencia !== null){
                                                $('#dependencia-'+val2.id).val(val2.dependencia).trigger('change');
                                            }
                                            $('#dependencia-'+val2.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });
                                        }
                                    });

                                    //Revisa al final las repetidas para agregar el menu
                                    $.each(repetidas_sug_ciudades, function(i2, val2){
                                        if(val2.institucion !== null && val2.institucion !== undefined && val2.institucion !== '') {
                                            if(class_av.var.institucion_diccionario[val2.institucion] !== undefined){
                                                $('#valor-anterior-'+val2.id).html(class_av.var.institucion_diccionario[val2.institucion]);
                                                $('#div-valor-anterior-'+val2.id).show();
                                            }
                                            $('#sug-ciudad-'+val2.id).html(opciones_sug_ciudades[val2.institucion]);
                                            class_av.seleccion_sug_ciudad();
                                            //$('#sug-ciudad-'+val2.id).select2({ tags: true, placeholder: "Sugerencias encontradas", allowClear: true});
                                            $('#check-ins-bib-'+val2.id).show();
                                            $('#check-ins-bib-'+val2.id+'-load').hide();
                                            $('#check-ins-bib-'+val2.id+'-true').show();
                                                if( class_av.var.corporativo == 0 ){
                                                    $('#div-sug-ciudad-'+val2.id).show();
                                                }
                                                $('#check-ins-bib-'+val2.id+'-expand').show();
                                                $('#check-ins-bib-'+val2.id+'-expand').on('click', function(){
                                                   if($('#check-ins-bib-'+val2.id+'-expand').hasClass('fa fa-sort-desc')){
                                                        $('#check-ins-bib-'+val2.id+'-expand').removeClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val2.id+'-expand').addClass('fa-sort-asc');  
                                                     }else{
                                                        $('#check-ins-bib-'+val2.id+'-expand').addClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val2.id+'-expand').removeClass('fa-sort-asc');
                                                     }
                                                   if( $('#sug-ciudad-'+val2.id).css('display') == 'none' ){
                                                       $('#sug-ciudad-'+val2.id).show();
                                                   }else{
                                                       $('#sug-ciudad-'+val2.id).hide();
                                                   }
                                                });
                                        }
                                    });
                                //}

                            //});

                            var recorrido_inst = function(arr_inst){
                                var es_inicio = true;
                                if(arr_inst.length == 0){
                                    $('.select2-container').css('max-width','100%');
                                    /********* función para borrar *************/
                                    class_av.evento_borra_institucion();

                                    $('#accordionInstituciones').html('Instituciones');
                                    $('#accordionInstituciones').prop('href', '#instituciones');

                                    class_av.change_paises();
                                    class_av.change_institucion();
                                    return true;
                                }

                                total ++;
                                $('#accordionInstituciones').html('Cargando Instituciones ('+total+'/'+class_av.var.institucionesJSON.length+') ...');
                                var val2 = arr_inst.slice(0,1)[0];
                                var resto_val = arr_inst.slice(1);

                                    //$('#institucion-'+val2.id).html(opciones_instituciones[val2.pais+'-'+class_av.var.corporativo]);
                                    $('#institucion-'+val2.id).empty();
                                    $('#institucion-'+val2.id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true,  width: 'resolve', data: opciones_instituciones[val2.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                    $('#select2-institucion-'+val2.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                    safeTooltip('#select2-institucion-'+val2.id+'-container');
                                    $('#select2-institucion-'+val2.id+'-container').on('click', function(){
                                        var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                                        class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                                    });
                                    if(val2.institucion !== null && val2.institucion !== undefined && val2.institucion !== ''){
                                        //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                                        if ($('#institucion-'+val2.id).find("option[value='" + val2.institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                            $('#institucion-'+val2.id).val(val2.institucion).trigger('change');
                                        }else{
                                            var newOption = new Option(val2.institucion, val2.institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                            $('#institucion-'+val2.id).append(newOption).trigger('change');
                                        }

                                       //$('#institucion-'+val2.id).val(val2.institucion).trigger('change');
                                        class_av.busca_en_pdf(class_av.var.texto_pdf, val2.institucion, '#check-ins-'+val2.id, '#institucion-'+val2.id)
                                        .then(function(){
                                            $('#institucion-'+val2.id).on('change', function(){
                                                 class_av.var.cambios_institucion = (true && !es_inicio);
                                                 class_av.set_institucion_change_all('#institucion-'+val2.id);
                                             });
                                             recorrido_inst(resto_val);
                                       });
                                    }else{
                                        recorrido_inst(resto_val);
                                    }
                            }

                            recorrido_inst(repetidas_instituciones);

                            es_inicio = false;
                        };

                        //$.each(class_av.var.institucionesJSON, function(i,val){
                        var recorrido_instituciones = function(arr_instituciones){
                            var es_inicio = true;
                            if(arr_instituciones.length == 0){
                                revisaRepetidas();
                                return true;
                            }

                            var peticiones = 2;
                            var val = arr_instituciones.slice(0,1)[0];
                            var resto_val = arr_instituciones.slice(1);

                            var html_institucion = class_av.var.html_institucion.replaceAll('<id>', val.id);
                            $('#div-instituciones').append(html_institucion);
                            $('#pais-'+val.id).html(class_av.var.opciones_paises);
                            $('#pais-'+val.id).select2({ tags: false, placeholder: "Seleccione un país", allowClear: true});

                            if( val.pais == null && (val.institucion !== null && val.institucion !== undefined && val.institucion !== '') ){
                                //Si existe un país válido en el texto de institución, lo asigna a país
                                var res_pais = class_av.busca_pais(val.institucion);
                                if( res_pais ){
                                    val.pais = res_pais;
                                }
                            }

                            if(val.pais !== null && val.pais !== '' && val.pais !== undefined){
                                espera_cambios = false;
                                $('#pais-'+val.id).val(val.pais).trigger('change');
                                $('#pais-'+val.id).on('change', function(){
                                    class_av.var.cambios_institucion = (true && !es_inicio);
                                });
                                //Revisa si ya se trajo el catálogo para este país
                                if( !opciones_ciudades.hasOwnProperty(val.pais+'-'+class_av.var.corporativo) ){
                                    total ++;
                                    $('#accordionInstituciones').html('Cargando Instituciones ('+total+'/'+class_av.var.institucionesJSON.length+') ...');
                                    //peticiones ++;
                                    opciones_ciudades[val.pais+'-'+class_av.var.corporativo] = '';
                                    opciones_instituciones[val.pais+'-'+class_av.var.corporativo] = '';
                                    /*********** Ciudades e instituciones según país *******************/
                                    $.when(
                                        class_utils.getResource('/datos/ciudad_by_pais/'+val.pais.replaceAll(class_av.cons.char_i,''), true),
                                        class_utils.getResource('/datos/institucion_by_pais/'+val.pais.replaceAll(class_av.cons.char_i,'')+'/'+class_av.var.corporativo, true)
                                    ) 
                                    .then(function(resp_ciudad, resp_institucion){
                                        //setTimeout(function(){                
                                            peticiones --;
                                            /*********ciudad*******************/
                                            //var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            var options = [{id:'', text:'', num:0}];
                                            $.each(resp_ciudad[0], function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.ciudad).replace('<opcion>', val2.ciudad);
                                                var obj = {
                                                    id: val2.ciudad,
                                                    text: val2.ciudad,
                                                    num: val2.count
                                                }
                                                options.push(obj);
                                            });
                                            opciones_ciudades[val.pais+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                                            //$('#ciudad-'+val.id).html(opciones_ciudades[val.pais+'-'+class_av.var.corporativo]);
                                            $('#ciudad-'+val.id).empty();
                                            $('#ciudad-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una ciudad", allowClear: true, data: opciones_ciudades[val.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-ciudad-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            safeTooltip('#select2-ciudad-'+val.id+'-container');
                                            $('#select2-ciudad-'+val.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});

                                            //Si hay un valor de ciudad se preselecciona
                                            if(val.ciudad !== null && val.ciudad !== undefined && val.ciudad !== ''){
                                                $('#ciudad-'+val.id).val(val.ciudad).trigger('change');
                                            }
                                            $('#ciudad-'+val.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });
                                            if(class_av.var.corporativo == 1){
                                                $('.div-ciudad').hide();
                                            }

                                            /*********institucion*******************/
                                            //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            options = [{id:'', text:'', num:0}];
                                            $.each(resp_institucion[0], function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.institucion.replaceAll('"', "&quot;")).replace('<opcion>', val2.institucion);
                                                var obj = {
                                                    id: val2.institucion,
                                                    text: val2.institucion,
                                                    num: val2.count
                                                }
                                                options.push(obj);
                                            });
                                            opciones_instituciones[val.pais+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                                            //$('#institucion-'+val.id).html(opciones_instituciones[val.pais+'-'+class_av.var.corporativo]);
                                            $('#institucion-'+val.id).empty();
                                            $('#institucion-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true,  width: 'resolve', data: opciones_instituciones[val.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-institucion-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            safeTooltip('#select2-institucion-'+val.id+'-container');
                                            $('#select2-institucion-'+val.id+'-container').on('click', function(){
                                                var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                                                class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                                            });

                                            //Si hay un valor de institución se preselecciona
                                            if(val.institucion !== null && val.institucion !== undefined && val.institucion !== ''){
                                                //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                                                if ($('#institucion-'+val.id).find("option[value='" + val.institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                                    $('#institucion-'+val.id).val(val.institucion).trigger('change');
                                                }else{
                                                    var newOption = new Option(val.institucion, val.institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                                    $('#institucion-'+val.id).append(newOption).trigger('change');
                                                }

                                                //if(url_pdf !== ''){
                                                    //class_av.busca_en_pdf(url_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id);
                                                    class_av.busca_en_pdf(class_av.var.texto_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id)
                                                    .then(function(){
                                                        $('#institucion-'+val.id).on('change', function(){
                                                            class_av.var.cambios_institucion = (true && !es_inicio);
                                                            class_av.set_institucion_change_all('#institucion-'+val.id);
                                                        });

                                                        //Ya que se terminan las peticiones por país, se revisan instituciones del mismo país
                                                        if( peticiones == 0 ){
                                                            peticiones --;
                                                            //revisaRepetidas();
                                                            es_inicio = false;
                                                            recorrido_instituciones(resto_val);
                                                        }
                                                    });
                                                //}
                                            }else{
                                                $('#institucion-'+val.id).on('change', function(){
                                                    class_av.var.cambios_institucion = (true && !es_inicio);
                                                });

                                                //Ya que se terminan las peticiones por país, se revisan instituciones del mismo país
                                                if( peticiones == 0 ){
                                                    peticiones --;
                                                    //revisaRepetidas();
                                                    es_inicio = false;
                                                    recorrido_instituciones(resto_val);
                                                }
                                            }
                                        //}, 3000);
                                    });
                                }else{
                                    peticiones --;
                                    //Pone en pendientes las que sean del mismo país
                                    var obj_repetidas_ciudades = {};
                                    obj_repetidas_ciudades['id'] = val.id;
                                    obj_repetidas_ciudades['pais'] = val.pais;
                                    obj_repetidas_ciudades['ciudad'] = val.ciudad;
                                    repetidas_ciudades.push(obj_repetidas_ciudades);

                                    //Pone en pendientes las que sean del mismo país
                                    var obj_repetidas_instituciones = {};
                                    obj_repetidas_instituciones['id'] = val.id;
                                    obj_repetidas_instituciones['pais'] = val.pais;
                                    obj_repetidas_instituciones['institucion'] = val.institucion;
                                    repetidas_instituciones.push(obj_repetidas_instituciones);
                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    }
                                }
                            }else{
                                total ++;
                                $('#accordionInstituciones').html('Cargando Instituciones ('+total+'/'+class_av.var.institucionesJSON.length+') ...');
                                peticiones --;
                                //Generalmente no hay país puesto que no existe un campo de donde extraerlo,
                                //Si no se encontró tampoco dentro del texto de institución
                                /*********institucion*******************/
                                if(val.institucion !== null && val.institucion !== undefined && val.institucion !== ''){
                                    //var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                    //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                    //options += class_av.cons.option.replace('<valor>', val.institucion.replaceAll('"', "&quot;")).replace('<opcion>', val.institucion);
                                    var options = [{id:'', text:'', num:0}];
                                    var obj = {
                                                    id: val.institucion,
                                                    text: val.institucion,
                                                    num: val.count
                                                }
                                    options.push(obj);

                                    //$('#institucion-'+val.id).html(options);
                                    $('#institucion-'+val.id).empty();
                                    $('#institucion-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true,  width: 'resolve', data: options, templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                    $('#select2-institucion-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                    safeTooltip('#select2-institucion-'+val.id+'-container');
                                    $('#select2-institucion-'+val.id+'-container').on('click', function(){
                                        var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                                        class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                                    });
                                    $('#institucion-'+val.id).val(val.institucion).trigger('change');
                                    $('#institucion-'+val.id).on('change', function(){
                                        class_av.var.cambios_institucion = (true && !es_inicio);
                                        class_av.set_institucion_change_all('#institucion-'+val.id);
                                    });
                                    //if(url_pdf !== ''){
                                        //class_av.busca_en_pdf(url_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id);
                                        class_av.busca_en_pdf(class_av.var.texto_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id)
                                        .then(function(){
                                            if( peticiones == 0 ){
                                                peticiones --;
                                                //revisaRepetidas();
                                                es_inicio = false;
                                                recorrido_instituciones(resto_val);
                                            }
                                        });
                                    //}
                                }else{
                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    }
                                }
                            }

                            /************************Dependencias*****************/
                            if(val.institucion !== null && val.institucion !== '' && val.institucion !== undefined){
                                if(class_av.var.institucion_diccionario[val.institucion] !== undefined){
                                    $('#valor-anterior-'+val.id).html(class_av.var.institucion_diccionario[val.institucion]);
                                    $('#div-valor-anterior-'+val.id).show();
                                }

                                //Revisa si ya se trajo el catálogo para este país
                                if( !opciones_dependencias.hasOwnProperty(val.institucion+'-'+class_av.var.corporativo) ){
                                    //peticiones++;
                                    opciones_dependencias[val.institucion+'-'+class_av.var.corporativo] = '';
                                    /*********** dependencias según institucion *******************/
                                    $.when(
                                        class_utils.getResource('/datos/dependencia_by_institucion/'+val.institucion.replaceAll(class_av.cons.char_i,'')+'/'+class_av.var.corporativo, true),
                                        class_utils.getResource('/datos/ciudad_by_institucion/'+val.institucion.replaceAll(class_av.cons.char_i, ''), true)
                                    ) 
                                    .then(function(resp_dependencias, resp_ciudades){
                                        //setTimeout(function(){   
                                            peticiones--;
                                            /*var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            $.each(resp_dependencias[0], function(i2, val2){
                                                options += class_av.cons.option.replace('<valor>', val2.dependencia.replace('"', "&quot;")).replace('<opcion>', val2.dependencia);
                                            });*/
                                            var options = [{id:'', text:'', num:0}];
                                            $.each(resp_dependencias[0], function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.ciudad).replace('<opcion>', val2.ciudad);
                                                var obj = {
                                                    id: val2.dependencia,
                                                    text: val2.dependencia,
                                                    num: val2.count
                                                }
                                                options.push(obj);
                                            });
                                            opciones_dependencias[val.institucion+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                                            //$('#dependencia-'+val.id).html(opciones_dependencias[val.institucion+'-'+class_av.var.corporativo]);
                                            $('#dependencia-'+val.id).empty();
                                            $('#dependencia-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una dependencia", allowClear: true,  width: 'resolve', data: opciones_dependencias[val.institucion+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-dependencia-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            safeTooltip('#select2-dependencia-'+val.id+'-container');
                                            $('#select2-dependencia-'+val.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                                            if(val.dependencia !== null){
                                                $('#dependencia-'+val.id).val(val.dependencia).trigger('change');
                                            }
                                            $('#dependencia-'+val.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });

                                            $('#check-ins-bib-'+val.id).show();
                                            $('#check-ins-bib-'+val.id+'-load').hide();
                                            if(resp_ciudades[0].length > 0){
                                                $('#check-ins-bib-'+val.id+'-true').show();
                                                if( class_av.var.corporativo == 0 ){
                                                    $('#div-sug-ciudad-'+val.id).show();
                                                }
                                                $('#check-ins-bib-'+val.id+'-expand').show();
                                                $('#check-ins-bib-'+val.id+'-expand').on('click', function(){
                                                   if($('#check-ins-bib-'+val.id+'-expand').hasClass('fa fa-sort-desc')){
                                                        $('#check-ins-bib-'+val.id+'-expand').removeClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val.id+'-expand').addClass('fa-sort-asc');  
                                                     }else{
                                                        $('#check-ins-bib-'+val.id+'-expand').addClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val.id+'-expand').removeClass('fa-sort-asc');
                                                     }
                                                   if( $('#sug-ciudad-'+val.id).css('display') == 'none' ){
                                                       $('#sug-ciudad-'+val.id).show();
                                                   }else{
                                                       $('#sug-ciudad-'+val.id).hide();
                                                   }
                                                });
                                            }else{
                                                $('#check-ins-bib-'+val.id+'-false').show();
                                                $('#div-sug-ciudad-'+val.id).hide();
                                            }
                                            //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            options = '';
                                            var ciudades_sugeridas_ordenadas = class_av.ordenar_resultados_por_ocurrencias(resp_ciudades[0], 'ciudad');
                                            $.each(ciudades_sugeridas_ordenadas, function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.ciudad.replace('"', "&quot;")).replace('<opcion>', val2.ciudad);
                                                options += '<li>' + '<span style="cursor:pointer" class="sug-ciudad-clic" data-toggle="tooltip" title="[Clic] para copiar en campo Ciudad" id="op-sug-ciudad-'+val.id+'">' + val2.ciudad + '</span>' +
                                                            '<span class="badge badge-secondary" style="font-size: 10px; margin-left: 10px;">'+val2.count+'</span>'+
                                                            '<span class="badge badge-secondary despacio" style="font-size: 10px;margin-left: 10px;background-color: #343a40;display:none">Copiado en campo Ciudad!</span></li>';
                                            });
                                            opciones_sug_ciudades[val.institucion] = options;
                                            $('#sug-ciudad-'+val.id).html(opciones_sug_ciudades[val.institucion]);
                                            class_av.seleccion_sug_ciudad();
                                            //$('#sug-ciudad-'+val.id).select2({ tags: true, placeholder: "Sugerencias encontradas", allowClear: true});

                                            if( peticiones == 0 ){
                                                peticiones --;
                                                //revisaRepetidas();
                                                es_inicio = false;
                                                recorrido_instituciones(resto_val);
                                            }
                                        //}, 1000);
                                    });
                                }else{
                                    peticiones --;
                                    //Pone en pendientes las que sean de la misma institución
                                    var obj_repetidas_dependencias = {};
                                    obj_repetidas_dependencias['id'] = val.id;
                                    obj_repetidas_dependencias['institucion'] = val.institucion;
                                    obj_repetidas_dependencias['dependencia'] = val.dependencia;
                                    repetidas_dependencias.push(obj_repetidas_dependencias);

                                    //Pone en pendientes las que sean de la misma institución
                                    var obj_repetidas_ciudades = {};
                                    obj_repetidas_ciudades['id'] = val.id;
                                    obj_repetidas_ciudades['institucion'] = val.institucion;
                                    obj_repetidas_ciudades['ciudad'] = val.ciudad;
                                    repetidas_sug_ciudades.push(obj_repetidas_ciudades);

                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    }
                                }
                            }else{
                                peticiones --;
                                setTimeout(function(){
                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    } 
                                }, 2000);
                            }
                        };//);
                        
                        if(soloLectura){
                            class_av.render_instituciones_solo_lectura(class_av.var.institucionesJSON);
                        }else if(!revision_pc){
                            recorrido_instituciones(class_av.var.institucionesJSON);
                        }

                        /******************************************************************/
                        $('#div-autores').html('');

                        $('#accordionAutores').html('Cargando Autores (0/'+class_av.var.autoresJSON.length+') ...');
                        $('#accordionAutores').prop('href', '');

                        /*********institucion*******************/
                        if(!revision_pc){
                            class_av.var.a_opciones_instituciones = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                            $.each(class_av.var.institucionesJSON, function(i,val){
                                var op_institucion = val.institucion;
                                if(val.dependencia !== undefined && val.dependencia !== null && val.dependencia !== ''){
                                    op_institucion = op_institucion + ' - ' + val.dependencia;
                                }
                                class_av.var.a_opciones_instituciones += class_av.cons.option.replace('<valor>', val.id).replace('<opcion>', op_institucion);
                            });
                        }

                        var total2 = 0;
                        //$.each(class_av.var.autoresJSON, function(i,val){
                        var recorrido_autores = function(arr_autores){
                            var es_inicio = true;
                            if(arr_autores.length == 0){
                                $('#accordionAutores').html('Autores');
                                $('#accordionAutores').prop('href', '#autores');
                                class_av.evento_borra_autor();
                                class_av.change_nombre();
                                class_av.change_orcid();
                                return true;
                            }

                            total2 ++;
                            $('#accordionAutores').html('Cargando Autores ('+total2+'/'+class_av.var.autoresJSON.length+') ...');
                            var val = arr_autores.slice(0,1)[0];
                            var resto_val = arr_autores.slice(1);

                            var html_autor = class_av.var.html_autor.replaceAll('<id>', val.id);
                            var institucion = null;
                            $('#div-autores').append(html_autor);
                            $('#a-institucion-'+val.id).html(class_av.var.a_opciones_instituciones);
                            $('#a-institucion-'+val.id).select2({ tags: false, placeholder: "Seleccione una institución", allowClear: true});
                            $('#select2-a-institucion-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                            safeTooltip('#select2-a-institucion-'+val.id+'-container');
                            if(val['institucionId'] !== null){
                                institucion = class_utils.find_prop(class_av.var.institucionesJSON, 'id',val['institucionId'])
                                if(institucion !== undefined){
                                    institucion = institucion['institucion'];
                                }
                                $('#a-institucion-'+val.id).val(val['institucionId']).trigger('change');
                            }
                            $('#a-institucion-'+val.id).on('change', function(){
                                    class_av.var.cambios_autor = (true && !es_inicio);
                                });
                            $('#nombre-'+val.id).val(val.nombre);
                            $('#orcid-'+val.id).val(val.orcid);
							safeTooltip('#nombre-'+val.id);
                            safeTooltip('#orcid-'+val.id);
                            class_av.tooltip_seguro('#nombre-'+val.id);
                            class_av.tooltip_seguro('#orcid-'+val.id);

                            class_av.orcid_por_nombre(val.nombre, institucion, val.orcid, '#check-nombre-'+val.id, '#nombre-'+val.id)
                            .then(function(){
                                if(val.nombre !== null && val.nombre !== '' && val.nombre !== undefined){
                                    var nombre = val.nombre.split(',');
                                    if(nombre[1]){
                                        nombre = nombre[1] + ' ' + nombre[0];
                                    }
                                    class_av.busca_en_pdf(class_av.var.texto_pdf, nombre, '#check-nombre-pdf-'+val.id, '#nombre-'+val.id);
                                    class_av.busca_en_pdf(class_av.var.texto_pdf, val.orcid, '#check-orcid-pdf-'+val.id, '#orcid-'+val.id);
                                    class_av.nombre_por_orcid(val.orcid, val.nombre, institucion, '#check-orcid-'+val.id, '#orcid-'+val.id)
                                    .then(function(){
                                        class_av.biblat_por_nombre(val.nombre, institucion, '#check-nombre-bib-'+val.id, '#nombre-'+val.id)
                                        .then(function(){
                                            es_inicio = false;
                                            recorrido_autores(resto_val);
                                        });
                                    });
                                }else{
                                    es_inicio = false;
                                    recorrido_autores(resto_val);
                                }
                            });
                        };//});
                        
                        if(soloLectura){
                            class_av.render_autores_solo_lectura(class_av.var.autoresJSON, class_av.var.institucionesJSON);
                        }else if(!revision_pc){
                            recorrido_autores(class_av.var.autoresJSON);
                        }

                        //class_av.evento_borra_autor();
                        //class_av.change_nombre();
                        //class_av.change_orcid();

                        //$('#save-no-indizable').show();
                        //$('#save-full').show();
                        //$('#save-article').show();
                        $('#save-instituciones, #save-instituciones-bottom').show();
                        $('#save-autores, #save-autores-bottom').show();

                        class_av.var.cambios_de_inicio = false;
                    };
                    
					
                    // La ficha se muestra primero; la consulta PDF corre por separado.
                    setArticulo();
                    // El ojo (sólo lectura) y las asignaciones exclusivas PC no consultan PDF.
                    // Cuando no existe URL se muestra igualmente el indicador de enlace roto.
                    if(!revision_pc && !soloLectura){
                        class_av.pdf_revisar_en_segundo_plano(url_pdf, sistema, pdfRevisionToken);
                    }
            });
            
            },500);
            },500);
        });
        class_av.control_guarda();
        
        $('#btn_nuevo_articulo').off('click').on('click', function(){
            class_av.pdf_invalidar_revision();
            $('#div-filtro').hide();
            class_av.titulo_flotante_ocultar();
            $('#accordion').hide();
            $('#div_nuevo_articulo').show();
            $('#div_tabla').hide();
            $('#btn_nuevo_articulo').hide();
            class_av.revistas_asignadas();
            class_av.initRevistas();
        });
        
        $('#btn_cancelar_na').off('click').on('click', function(){
            $('#div-filtro').show();
            $('#txt_vol, #txt_num, #txt_num_esp, #txt_num_sup').val('');
            $('#txt_vol, #txt_num, #txt_num_esp, #txt_num_sup').prop('disabled', false);
            $('.check').prop('disabled', false);
            $('.check').prop('checked', false);
            $('#div_especial, #div_suplemento, #div_estacion').hide();
            $('#div_nuevo_articulo').hide();
            $('#div_tabla').show();
            $('#btn_nuevo_articulo').show();
        });
		
		$('#add-errata').off('click').on('click', function(){
            class_av.prompt_articulo();
         });
		 
		$('#importar_original').off('click').on('click', function(){
            class_av.autores_errata();
         });
    },
    control_aa: function(pc, fa){
        /*
         * Los resúmenes conservan la lógica existente.
         * estatusPC (pc) NO determina si se muestran o cargan palabras clave.
         */
        if(cons.res.val == "1" || fa == null){
            var textarea = document.getElementById('resumen_esp');
            // Clonamos el elemento textarea para conservar sus atributos y valores
            var nuevoTextarea = textarea.cloneNode(true);
            // Reemplazamos el textarea original con el clon
            textarea.parentNode.replaceChild(nuevoTextarea, textarea);

            textarea = document.getElementById('resumen_ing');
            nuevoTextarea = textarea.cloneNode(true);
            textarea.parentNode.replaceChild(nuevoTextarea, textarea);

            textarea = document.getElementById('resumen_por');
            nuevoTextarea = textarea.cloneNode(true);
            textarea.parentNode.replaceChild(nuevoTextarea, textarea);

            textarea = document.getElementById('resumen_otro');
            nuevoTextarea = textarea.cloneNode(true);
            textarea.parentNode.replaceChild(nuevoTextarea, textarea);

            $('#resumen_esp, #resumen_ing, #resumen_por, #resumen_otro').css('overflow-y', 'scroll');
            
            $.each(['#div_resumen_esp', '#div_resumen_ing', '#div_resumen_por', '#div_resumen_otro'], function(i,val){
                $(val).show();
            });
        }else{
            $.each(['#div_resumen_esp', '#div_resumen_ing', '#div_resumen_por', '#div_resumen_otro', '#div_palabras', '#div_palabras_clave_texto'], function(i,val){
                $(val).hide();
            });
        }

        // Los cambios de URL sólo marcan cambios del documento.
        // Ya no son condición para consultar palabras clave.
        $('#url1, #url2, #tipourl1, #tipourl2').off('change').on('change', function(e){
            class_av.var.cambios_documento = true;
        });

        /*
         * Palabras clave:
         *
         * - Modo consulta (ojo): NO se consulta genera_pc ni palabras_sustituye,
         *   NO se espera a los catálogos y NO se hace ningún prellenado IA.
         *   Se muestran directamente article.palabraClave / article.keyword.
         *
         * - Modo editable: conserva el flujo normal de sugerencias/catálogos.
         */
        var featuresPC = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
        var flujoPCVisible = (
            featuresPC.mostrar_flujo_palabras_clave === true &&
            cons.pal_cla.val == "1" &&
            cons.rol.val !== 'Editor'
        );
        var capturaManualLegacyPC = class_av.es_captura_manual_pc_legacy(
            class_av.var.documentoJSON && class_av.var.documentoJSON.length ? class_av.var.documentoJSON[0] : {}
        );
        $('#panelPalabrasClave').toggleClass(
            'pc-presentacion-legacy',
            capturaManualLegacyPC && !flujoPCVisible
        );

        if(!flujoPCVisible && !capturaManualLegacyPC){
            $('#panelPalabrasClave, #div_palabras_clave_texto, #div_keywords_texto, #div_cargando_pc').hide();
        }else if(class_av.var.solo_lectura === true){
            class_av.palabras_clave_almacenadas();
        }else{
            // El catálogo ONLINE se resuelve por lote dentro de palabras_clave().
            class_av.palabras_clave();
        }
    },
    control_na: function(){
        $('#revista_sel, #anio_rev').on('change', function(){
            var revista = $('#revista_sel').val();
            var anio = $('#anio_rev').val();
            if( revista !== '' && anio !== '' ){
                $('#sel_numero').hide();
                $.when(
                    class_utils.getResource('/datos/revista_num/'+class_utils.slug(revista)+'/'+anio)
                ).then(function(resp){
                    var numeros = "";
                    if(resp.length > 0){
                        numeros = resp[0].numero;
                        class_av.var.numeros = numeros;
                    }
                    class_av.revista_numeros(numeros);
                    $('#sel_numero').show();
                });
            }
            $('#txt_vol, #txt_num, #txt_num_esp, #txt_num_sup').val('');
            $('#txt_vol, #txt_num, #txt_num_esp, #txt_num_sup').prop('disabled', false);
            $('.check').prop('disabled', false);
            $('.check').prop('checked', false);
            $('#div_especial, #div_suplemento, #div_estacion').hide();
        });
        
        $('#sel_numero').on('change', function(){
            if(this.value == ""){
                $('.check').prop('disabled', false);
                $('#txt_vol').prop('disabled', false);
                $('#txt_num').prop('disabled', false);
            }else{
                $('.check').prop('disabled', true);
                $('#txt_vol').val('');
                $('#txt_vol').prop('disabled', true);
                $('#txt_num').val('');
                $('#txt_num').prop('disabled', true);
                $('.check').prop('checked', false);
            }
        });
        
        $('#sin_vol').off('change').on('change', function(){
            if(this.checked){
                $('#txt_vol').val('');
                $('#txt_vol').prop('disabled', true);
            }else{
                $('#txt_vol').prop('disabled', false);
            }
        });
        
        $('#sin_num').off('change').on('change', function(){
            if(this.checked){
                $('#txt_num').val('');
                $('#txt_num').prop('disabled', true);
            }else{
                $('#txt_num').prop('disabled', false);
            }
        });
        
        $('#sin_num_esp').off('change').on('change', function(){
            if(this.checked){
                $('#txt_num_esp').val('');
                $('#txt_num_esp').prop('disabled', true);
            }else{
                $('#txt_num_esp').prop('disabled', false);
            }
        });
        
        $('#sin_num_sup').off('change').on('change', function(){
            if(this.checked){
                $('#txt_num_sup').val('');
                $('#txt_num_sup').prop('disabled', true);
            }else{
                $('#txt_num_sup').prop('disabled', false);
            }
        });
        
        $('#p_esp, #p_sup, #p_est, #p_no').off('change').on('change', function(){
            var clic_id=this.id;
            var clic_checked=this.checked;
            $.each(['p_esp', 'p_sup', 'p_est', 'p_no'], function(i, val){
                if(clic_id !== val && clic_checked){
                    $('#'+val).prop('checked', false);
                    if(val == 'p_esp'){
                        $('#div_especial').hide();
                        $('#txt_num_esp').val('');
                        $('#txt_num_esp').prop('disabled', false);
                        $('#sin_num_esp').prop('checked', false);
                    }
                    if(val == 'p_sup'){
                        $('#div_suplemento').hide();
                        $('#txt_num_sup').val('');
                        $('#txt_num_sup').prop('disabled', false);
                        $('#sin_num_sup').prop('checked', false);
                    }
                    if(val == 'p_est'){
                        $('#div_estacion').hide();
                    }
                }else{
                    if(clic_checked){
                        if(val == 'p_esp'){
                            $('#div_especial').show();
                        }
                        if(val == 'p_sup'){
                            $('#div_suplemento').show();
                        }
                        if(val == 'p_est'){
                            $('#div_estacion').show();
                        }
                    }else{
                        $('#div_especial, #div_suplemento, #div_estacion').hide();
                    }
                }
            });
        });
        
        $('#btn_agregar_na').off('click').on('click', function(){
            class_av.agrega_nuevo_articulo();
        });
        
        $('#agrega_titulo_na').off('click').on('click', function(){
            class_av.var.count_titulos++;
            var id_tit = class_av.var.count_titulos;
            var html_titulo = class_av.var.html_titulo.replaceAll('<id>', id_tit);
            $('#div_titulos').append(html_titulo);
            $('.borra-titulo').off('click').on('click', function(){
                var id_clic = parseInt(this.id.split('-')[2]);
                $('#div_titulo_na-'+id_clic).remove();
                $.each($('.borra-titulo'), function(i, val){
                    //REcorrido de los títulos y reemplaza el id restando 1
                    var id_ciclo = val.id;
                    var num_ciclo = parseInt(val.id.split('-')[2]);
                    if(num_ciclo > id_clic){
                        $('#'+id_ciclo)[0].id = val.id.replace(num_ciclo, num_ciclo-1);
                        $('#div_titulo_na-'+num_ciclo)[0].id = 'div_titulo_na-'+(num_ciclo-1);
                        $('#titulo_na-'+num_ciclo)[0].id = 'titulo_na-'+(num_ciclo-1);
                        $('#de_na-'+num_ciclo)[0].id = 'de_na-'+(num_ciclo-1);
                        $('#a_na-'+num_ciclo)[0].id = 'a_na-'+(num_ciclo-1);
                    }
                });
                class_av.var.count_titulos--;
            });
        });
    },
    borra_institucion: function(id){
        class_av.var.institucionesJSON.splice(id-1,1);
        $('#div-institucion-'+id).remove();
        $.each(class_av.var.institucionesJSON, function(i, val){
            if( parseInt(val.id) > id){
                //El texto al final del número de la institución
                $('#numIns-'+val.id).html(String(parseInt(val.id)-1));
                
                //A cada elemento dentro del div se le cambia el id por uno menor ya que hubo un borrado
                $('#div-institucion-'+val.id).find('[id*="-'+val.id+'"]').each(function() {
                    // Haz algo con los elementos que contienen "-1" en su ID
                    var elemento = $(this);
                    // Cambia el ID del elemento
                    elemento[0].id = elemento[0].id.replace('-'+val.id, '-'+String(parseInt(val.id)-1));
                });
                
                //Al final al div también se le hace el cambio del id
                $('#div-institucion-'+val.id)[0].id = 'div-institucion-' + String(parseInt(val.id)-1);

                //Lo mismo al elemento en JSON
                val.id = String(parseInt(val.id)-1);
            }
        });
        
        //A los autores que pertenecían a la institución eliminada se les elimina el ID, a los restantes se hace el recorrido hacia atrás del Id
        $.each(class_av.var.autoresJSON, function(i, val){
            if(val['institucionId'] == id){
                val['institucionId'] = null;
            }
            if( parseInt(val['institucionId']) > id){
                val['institucionId'] = String(parseInt(val['institucionId'])-1);
            }
        });
        
        class_av.reset_autores();
        class_av.evento_borra_institucion();
        class_av.var.cambios_institucion = true;
    },
    evento_borra_autor: function(){
        $('.borra-autor').off('click').on('click', function(){
            var partes = this.id.split('-');
            var borra_id = parseInt(partes[partes.length - 1], 10);

            if (!isNaN(borra_id)) {
                class_av.borra_autor(borra_id);
            }
        });
    },
    borra_autor: function(id){
        id = parseInt(id, 10);

        if (isNaN(id)) {
            console.log('ID inválido:', id);
            return false;
        }

        var indexAutor = class_av.var.autoresJSON.findIndex(function(autor){
            return parseInt(autor.id, 10) === id;
        });

        if (indexAutor === -1) {
            console.log('No se encontró el autor en autoresJSON:', id);
            console.log(class_av.var.autoresJSON.map(function(a){ return a.id; }));
            return false;
        }

        // Elimina del DOM
        $('#div-autor-' + id).remove();

        // Elimina del arreglo
        class_av.var.autoresJSON.splice(indexAutor, 1);

        // Renumera TODO para garantizar ids consecutivos
        $.each(class_av.var.autoresJSON, function(i, val){
            var oldId = parseInt(val.id, 10);
            var newId = i + 1;

            if (oldId !== newId) {
                var $divAutor = $('#div-autor-' + oldId);

                // Cambia IDs internos
                $divAutor.find('[id]').each(function() {
                    this.id = this.id.replace(
                        new RegExp('(^|-)' + oldId + '(?=-|$)'),
                        '$1' + newId
                    );
                });

                // Cambia "for" de labels, si existen
                $divAutor.find('[for]').each(function() {
                    var oldFor = $(this).attr('for');

                    $(this).attr(
                        'for',
                        oldFor.replace(
                            new RegExp('(^|-)' + oldId + '(?=-|$)'),
                            '$1' + newId
                        )
                    );
                });

                // Cambia el ID del contenedor
                $divAutor.attr('id', 'div-autor-' + newId);

                // Actualiza el JSON
                val.id = String(newId);
            } else {
                val.id = String(newId);
            }

            // Actualiza el número visible, ya con el ID nuevo
            $('#numAut-' + newId).html(String(newId));
        });

        class_av.evento_borra_autor();

        class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);

        console.log('Autores después de borrar:', class_av.var.autoresJSON.map(function(a){
            return a.id;
        }));
    },
    evento_borra_institucion: function(){
        $('.borra-institucion').off('click').on('click', function(){
            var borra_id = this.id.split('-')[2];
            class_av.borra_institucion(borra_id);
        });
    },
    autor_corporativo: function(inicio=false){
        if(class_av.var.corporativo == 1){
            $.each(class_av.var.institucionesJSON, function(i, val){
                $('.div-ciudad').hide();
                class_av.change_paises(val.id);
                $('#pais-'+val.id).change();
                class_av.change_institucion(val.id);
                $('#institucion-'+val.id).change();
                $('#avisoAutores').show();
                $('#panelAutores').hide();
                if(!inicio){
                    class_av.var.cambios_institucion = true; 
                }
            });
        }else{
            $.each(class_av.var.institucionesJSON, function(i, val){
                $('.div-ciudad').show();
                class_av.change_paises(val.id);
                $('#pais-'+val.id).change();
                class_av.change_institucion(val.id);
                $('#institucion-'+val.id).change();
                $('#avisoAutores').hide();
                $('#panelAutores').show();
                if(!inicio){
                    class_av.var.cambios_institucion = true; 
                }
            });
        }
    },
    agrega_institucion: function(){
        var id = String(class_av.var.institucionesJSON.length+1);
        
        var obj_inst = {
            ciudad: '',
            dependencia: '',
            id: id,
            institucion: '',
            pais: '',
            sistema: class_av.var.sistema
        };
        class_av.var.institucionesJSON.push(obj_inst);
        
        var html_institucion = class_av.var.html_institucion.replaceAll('<id>', obj_inst.id);
        $('#div-instituciones').append(html_institucion);
        $('#pais-'+id).html(class_av.var.opciones_paises);
        $('#pais-'+id).on('change', function(){
            class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
        });
        $('#pais-'+id).select2({ tags: false, placeholder: "Seleccione un país", allowClear: true});
        
        //Debido a que en el evento de borrar hay cambios en los ids, se revisan los anteriores para areglar la parte del select
        for(var id_atras = parseInt(id)-1; id_atras > 0; id_atras--){
            if($('#pais-'+id_atras)){
                $('#pais-'+id_atras).select2({ tags: false, placeholder: "Seleccione un país", allowClear: true});
            }
        }
        
        $('#borra-institucion-'+id).off('click').on('click', function(){
            class_av.borra_institucion(id);
        });
        class_av.change_paises(id);
        class_av.change_institucion(id);
        class_av.var.cambios_institucion = true;
    },
    agrega_autor: function(){
        var id = String(class_av.var.autoresJSON.length+1);
        
        var obj_aut = {
            id: id,
            institucionId: null,
            nombre: null,
            orcid: null,
            sistema: class_av.var.sistema
        };
        class_av.var.autoresJSON.push(obj_aut);
        
        var html_autor = class_av.var.html_autor.replaceAll('<id>', id);
        $('#div-autores').append(html_autor);
        $('#a-institucion-'+id).html(class_av.var.a_opciones_instituciones);
        $('#a-institucion-'+id).on('change', function(){
            class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
        });
        $('#a-institucion-'+id).select2({ tags: false, placeholder: "Seleccione una institución", allowClear: true});
        $('#select2-a-institucion-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
        class_av.tooltip_seguro('.select2-container:visible');
        
        //Debido a que en el evento de borrar hay cambios en los ids, se revisan los anteriores para areglar la parte del select
        for(var id_atras = parseInt(id)-1; id_atras > 0; id_atras--){
            if($('#a-institucion-'+id_atras)){
                $('#a-institucion-'+id_atras).on('change', function(){
                    class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
                });
                $('#a-institucion-'+id_atras).select2({ tags: false, placeholder: "Seleccione una institución", allowClear: true});
                $('#select2-a-institucion-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                class_av.tooltip_seguro('.select2-container:visible');
            }
        }
        
        $('#borra-autor-'+id).off('click').on('click', function(){
            class_av.borra_autor(id);
        });
        
        class_av.change_nombre(id);
        class_av.change_orcid(id);
        class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
    },
    /*
     * Invalidar una consulta PDF pendiente al cambiar de artículo o de vista.
     * Esto impide que respuestas tardías modifiquen los indicadores de otra ficha.
     */
    pdf_invalidar_revision: function(){
        class_av.var.pdf_revision_token++;
        if(class_av.var.pdf_revision_xhr && class_av.var.pdf_revision_xhr.readyState !== 4){
            class_av.var.pdf_revision_xhr.abort();
        }
        class_av.var.pdf_revision_xhr = null;
        class_av.var.pdf_revision_habilitada = false;
        class_av.var.texto_pdf = '';
        return class_av.var.pdf_revision_token;
    },

    /*
     * Revisa los valores VIGENTES de la pantalla tras recuperar el PDF.
     * No escribe en inputs/selects ni dispara change: sólo actualiza indicadores.
     * Instituciones y autores que todavía estén construyéndose se revisan
     * después con sus llamadas habituales a busca_en_pdf().
     */
    pdf_actualizar_revisiones: function(sistema, token){
        if(token !== class_av.var.pdf_revision_token ||
           sistema !== class_av.var.sistema ||
           class_av.var.solo_lectura ||
           !class_av.var.pdf_revision_habilitada ||
           !$('#accordion').is(':visible') ||
           !class_av.var.texto_pdf){
            return;
        }

        ['#titulo', '#titulo2', '#titulo3'].forEach(function(selector){
            var $campo = $(selector);
            if($campo.length && String($campo.val() || '').trim()){
                class_av.busca_en_pdf(class_av.var.texto_pdf, $campo.val(),
                    '#check-' + selector.substring(1), selector);
            }
        });

        $('#div-instituciones select[id^="institucion-"]').each(function(){
            var $campo = $(this);
            var valor = String($campo.val() || '').trim();
            if(valor){
                class_av.busca_en_pdf(class_av.var.texto_pdf, valor,
                    '#check-ins-' + this.id.substring('institucion-'.length), '#' + this.id);
            }
        });

        $('#div-autores input[id^="nombre-"]').each(function(){
            var id = this.id.substring('nombre-'.length);
            var nombre = String($(this).val() || '').trim();
            if(nombre){
                var partes = nombre.split(',');
                if(partes[1]) nombre = partes[1] + ' ' + partes[0];
                class_av.busca_en_pdf(class_av.var.texto_pdf, nombre,
                    '#check-nombre-pdf-' + id, '#' + this.id);
            }
            var $orcid = $('#orcid-' + id);
            if($orcid.length && String($orcid.val() || '').trim()){
                class_av.busca_en_pdf(class_av.var.texto_pdf, $orcid.val(),
                    '#check-orcid-pdf-' + id, '#orcid-' + id);
            }
        });
    },

    /*
     * La revisión ha terminado sin texto recuperable.
     * Conservar el comportamiento anterior: un fallo del PDF muestra el indicador
     * de enlace roto en las comprobaciones PDF (no un aviso general), y las
     * validaciones independientes del PDF continúan funcionando normalmente.
     * No cambia campos ni intenta otra descarga.
     */
    pdf_finalizar_sin_texto: function(sistema, token){
        if(token !== class_av.var.pdf_revision_token ||
           sistema !== class_av.var.sistema ||
           class_av.var.solo_lectura ||
           !class_av.var.pdf_revision_habilitada){
            return;
        }
        class_av.var.texto_pdf = 'fallo';
        class_av.pdf_actualizar_revisiones(sistema, token);
    },

    /* Una sola petición, sin reintentos, sin indicadores generales ni mensajes de error. */
    pdf_revisar_en_segundo_plano: function(url_pdf, sistema, token){
        if(token !== class_av.var.pdf_revision_token ||
           sistema !== class_av.var.sistema){
            return;
        }
        // Sin enlace PDF tampoco se debe ocultar para siempre el indicador previo.
        if(!String(url_pdf || '').trim()){
            class_av.pdf_finalizar_sin_texto(sistema, token);
            return;
        }

        var xhr = $.ajax({
            url: class_av.var.servidor + class_av.var.app + '/get_pdf/',
            type: 'POST',
            data: {url: url_pdf},
            cache: false,
            dataType: 'json',
            timeout: 30000
        });
        class_av.var.pdf_revision_xhr = xhr;

        xhr.done(function(resp_pdf){
            if(token !== class_av.var.pdf_revision_token ||
               sistema !== class_av.var.sistema ||
               !$('#accordion').is(':visible') ||
               class_av.var.solo_lectura){
                return;
            }
            var texto = resp_pdf && resp_pdf.result;
            if(typeof texto !== 'string' || !texto.trim() ||
               ['fallo', 'error', 'no encontrado'].indexOf(texto.trim().toLowerCase()) !== -1){
                // Incluye resultado vacío, PDF inaccesible o extracción fallida.
                class_av.pdf_finalizar_sin_texto(sistema, token);
                return;
            }
            class_av.var.texto_pdf = texto;
            class_av.pdf_actualizar_revisiones(sistema, token);
        }).fail(function(xhr, motivo){
            // Sólo restaurar los indicadores de fallo. Sin mensajes ni reintentos.
            // Una cancelación por cambio de artículo queda invalidada por el token.
            if(motivo !== 'abort'){
                class_av.pdf_finalizar_sin_texto(sistema, token);
            }
        }).always(function(){
            if(token === class_av.var.pdf_revision_token){
                class_av.var.pdf_revision_xhr = null;
            }
        });
    },

    busca_en_pdf: function(url_pdf, texto, id, id_h){
        return new Promise(function(resolve) {
            var token = class_av.var.pdf_revision_token;
            var sistema = class_av.var.sistema;
            var $campo = id_h ? $(id_h) : $();
            var campoElemento = $campo.length ? $campo[0] : null;
            var valorInicial = campoElemento ? $campo.val() : null;
            var vigente = function(){
                return token === class_av.var.pdf_revision_token &&
                       sistema === class_av.var.sistema &&
                       !class_av.var.solo_lectura &&
                       $('#accordion').is(':visible') &&
                       (!campoElemento ||
                           (($(id_h)[0] === campoElemento) && $(id_h).val() === valorInicial));
            };

            $(id).hide();
            $(id + '-load, ' + id + '-broken, ' + id + '-false, ' +
              id + '-half, ' + id + '-true, ' + id + '-texto').hide();
            $(id + '-texto').empty();

            // Habilitar el campo tras una revisión que no puede continuar.
            // Sólo modifica disabled cuando el campo está realmente editable.
            var desbloquearCampo = function(){
                var datosActuales = (class_av.var.documentoJSON || [])[0] || {};
                var normalCerrado = ['P', 'C', 'B'].indexOf(String(datosActuales.estatus || '')) !== -1;
                if(campoElemento && class_av.var.pdf_revision_habilitada &&
                   !class_av.var.solo_lectura && !normalCerrado &&
                   !$('#accordion').hasClass('modo-solo-lectura')){
                    $campo.prop('disabled', false);
                }
            };

            // Sin contenido pendiente: no mostrar carga ni falso negativo.
            if(class_av.var.solo_lectura === true ||
               !class_av.var.pdf_revision_habilitada ||
               texto == null || !String(texto).trim() || !url_pdf){
                desbloquearCampo();
                resolve();
                return;
            }

            // Compatibilidad con la interfaz original: PDF -> enlace roto.
            // Esto NO es una validación negativa del título, autor o institución.
            if(url_pdf === 'fallo'){
                $(id).show();
                $(id + '-broken').show();
                desbloquearCampo();
                resolve();
                return;
            }

            if(id_h == null){
                $(id).show();
                $(id + '-texto').text('Título corto').show();
                resolve();
                return;
            }

            try{
                texto = class_utils.slug(String(texto).replaceAll(class_av.cons.caracteres,'.'));
            }catch(error){
                resolve();
                return;
            }
            if(!texto){
                resolve();
                return;
            }

            $(id).show();
            $(id + '-load').show();

            $.when(class_utils.setResource(
                class_av.var.servidor + class_av.var.app + '/texto_en_textopdf/',
                {texto: texto, textopdf: url_pdf}
            )).then(function(resp_pdf){
                setTimeout(function(){
                    if(!vigente()) return;
                    $(id + '-load').hide();
                    var resultado = resp_pdf && resp_pdf.result;
                    $(id + '-broken').toggle(resultado === 'fallo');
                    $(id + '-half').toggle(resultado === 'parte');
                    $(id + '-false').toggle(resultado === 'no encontrado' ||
                        (resultado === 'parte' && !$(id + '-half').length));
                    $(id + '-true').toggle(resultado === 'encontrado');
                },1000);
            }).fail(function(){
                if(!vigente()) return;
                $(id + '-load').hide();
                $(id + '-texto').text('Sin comparar').show();
            }).always(function(){
                if(vigente() && campoElemento){
                    $campo.prop('disabled', false);
                }
                resolve();
            });
        });
    },
    texto_idioma: function(texto, idioma, id, id_h){
            $(id).hide();
            $(id + '-load').show();
            $(id + '-texto').html('');
            $(id + '-false').hide();
            $(id + '-true').hide();
            $(id + '-texto').hide();
            
            if(texto == null || texto == '' || idioma == null || texto == null){
                var num_titulo = id_h.replace('#idioma', '');
                var id_titulo = '#titulo' + num_titulo;
                $(id_titulo).prop("disabled", false);
                return false
            }
            
            $(id).show();
            
            $.when(
                class_utils.getResource(class_av.var.servidor + class_av.var.app + '/texto_idioma/'+texto.replaceAll(class_av.cons.caracteres,''))
            ).then(function(resp_idioma){
                setTimeout(function(){
                    $(id + '-load').hide();
                    if(resp_idioma.result == 'no encontrado'){
                        $(id + '-texto').html('No detectado');
                        $(id + '-texto').show();
                    }
                    else{
                        $(id + '-texto').html(resp_idioma.result);
                        $(id + '-texto').show();
                        if(resp_idioma.result == idioma){
                            $(id + '-true').show();
                        }else{
                            $(id + '-false').show();
                        }
                    }
                }, 1000);
            }).fail(function(){
                $(id + '-load').hide();
                $(id + '-texto').html('No detectado');
                $(id + '-texto').show();
            }).always(function(){
                var num_titulo = id_h.replace('#idioma', '');
                var id_titulo = '#titulo' + num_titulo;
                $(id_h).prop("disabled", false);
                $(id_titulo).prop("disabled", false);
            });
    },
    biblat_por_nombre: function(nombre, institucion, id, id_h){
        return new Promise(function(resolve, reject) {
            $(id).hide();
            $(id + '-load').show();
            $(id + '-broken').hide();
            $(id + '-false').hide();
            $(id + '-true').hide();
            $(id + '-expand').hide();
            $(id + '-texto').html('');
            $(id + '-texto').hide();
            
            if(nombre == null || nombre == ''){
                resolve();
                return false;
            }
            
            $(id).show();
            
            $.when(
                class_utils.getResource('/datos/autor_by_nombre/'+nombre.replaceAll(class_av.cons.char_i, '')+'/'+class_av.var.sistema, true)
            ).then(function(resp){
                //setTimeout(function(){
                    $(id + '-load').hide();
                    if(resp.length == 0){
                        $(id + '-false').show();
                    }else{
                        $(id + '-false').hide();
                    }
                    if(resp.length > 0){
                        var texto = '';
                        $.each(resp, function(i,val){
                            texto += '<ul>';
                            texto += '<li>' + val.nombre + ': ' + val.orcid + '<span class="badge badge-secondary" style="font-size: 10px; margin-left: 10px;">'+val.count+'</span>';
                            if(val.institucion !== undefined){
                                var style = "";
                                if(institucion !== null && institucion !== ""){
                                    if( class_utils.slug(val.institucion).indexOf(class_utils.slug(institucion)) !== -1 ||
                                        class_utils.slug(institucion).indexOf(class_utils.slug(val.institucion)) !== -1    ){
                                        style = "text-decoration: underline;";
                                    }
                                }
                                
                                texto += '<ul>';
                                texto += '<li style="'+style+'">' + val.institucion + '</li>';
                                texto += '</ul>';
                            }
                            texto += '</li>';
                            texto += '</ul>';
                        });
                        
                        $(id + '-true').show();
                        $(id + '-texto').html(texto);
                        $(id + '-texto').show();
                        
                        $(id + '-expand').show();
                        $(id+'-texto').show();
                        $(id+'-expand').removeClass('fa-sort-desc');
                        $(id+'-expand').addClass('fa-sort-asc'); 
                        
                        $(id+'-expand').off('click').on('click', function(){
                            if($(id+'-expand').hasClass('fa fa-sort-desc')){
                               $(id+'-expand').removeClass('fa-sort-desc');
                               $(id+'-expand').addClass('fa-sort-asc');  
                            }else{
                               $(id+'-expand').addClass('fa-sort-desc');
                               $(id+'-expand').removeClass('fa-sort-asc');
                            }
                            if( $(id+'-texto').css('display') == 'none' ){
                                $(id+'-texto').show();
                            }else{
                                $(id+'-texto').hide();
                            }
                        });
                    }
                //}, 1000);
            }).fail(function(){
                $(id + '-load').hide();
                $(id + '-texto').html('Sin comparar');
                $(id + '-texto').show();
            }).always(function(){
                $(id_h).prop("disabled", false);
                resolve();
            });
        });
    },
    orcid_por_nombre: function(nombre, institucion, orcid, id, id_h){
        return new Promise(function(resolve, reject) {
            $(id).hide();
            $(id + '-load').show();
            $(id + '-broken').hide();
            $(id + '-false').hide();
            $(id + '-true').hide();
            $(id + '-half').hide();
            $(id + '-expand').hide();
            $(id + '-texto').html('');
            $(id + '-texto').hide();
            
            if(nombre == null || nombre == ''){    
                resolve();
                return false;
            }
            
            $(id).show();
            
            $.when(
                class_utils.setResource(class_av.var.servidor + class_av.var.app + '/orcid_por_nombre/',{nombre: nombre}, true)
            ).then(function(resp){
                //setTimeout(function(){
                    $(id + '-load').hide();
                    if(resp.result == 'fallo'){
                        $(id + '-broken').show();
                    }else{
                        $(id + '-broken').hide();
                    }
                    if(resp.result == 'no encontrado'){
                        $(id + '-false').show();
                    }else{
                        $(id + '-false').hide();
                    }
                    if(resp.result == 'encontrado'){
                        var texto = resp.orcid
                                    .split(';').join('<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')
                                    .split(',').join('<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-')
                                    .split(':').join('<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-');
                        texto = '';
                        var registros = resp.orcid.split(';');
                        $.each(registros, function(i,val){
                            try{
                                var orcid = val.split(':')[0].trim();
                            }catch(e){}
                            try{
                                var instituciones = val.split(':')[1].trim();
                            }catch(e){}
                            if(i == 0){
                               texto += '<ul>';
                            }
                            texto += '<li>' + orcid;
                            if(instituciones !== undefined){
                                instituciones = instituciones.split(',');
                                $.each(instituciones, function(i2,val2){
                                    var style = "";
                                    if(institucion !== null && institucion !== ''){
                                        if( class_utils.slug(val2).indexOf(class_utils.slug(institucion)) !== -1 ||
                                            class_utils.slug(institucion).indexOf(class_utils.slug(val2)) !== -1    ){
                                            style = "text-decoration: underline;";
                                        }
                                    }
                                     if(i2 == 0){
                                        texto += '<ul>';
                                     }
                                        texto += '<li style="'+style+'">' + val2 + '</li>';
                                     if(i2 == instituciones.length -1){
                                         texto += '</ul>';
                                     }
                                });
                            }
                            texto += '</li>';
                            if(i == registros.length -1){
                                texto += '</ul>';
                            }
                        });
                            
                        $(id + '-texto').html(texto);
                        $(id + '-texto').show();

                        $(id + '-true').show();
                        
                        $(id + '-expand').show();
                        
                        $(id+'-texto').show();
                        $(id+'-expand').removeClass('fa-sort-desc');
                        $(id+'-expand').addClass('fa-sort-asc'); 
                        
                        $(id+'-expand').off('click').on('click', function(){
                            if($(id+'-expand').hasClass('fa fa-sort-desc')){
                               $(id+'-expand').removeClass('fa-sort-desc');
                               $(id+'-expand').addClass('fa-sort-asc');  
                            }else{
                               $(id+'-expand').addClass('fa-sort-desc');
                               $(id+'-expand').removeClass('fa-sort-asc');
                            }
                            if( $(id+'-texto').css('display') == 'none' ){
                                $(id+'-texto').show();
                            }else{
                                $(id+'-texto').hide();
                            }
                        });
                        /*var resp_orcid = resp.orcid.split(':');
                        $.each(resp_orcid, function(i, val){
                            if(val.indexOf(orcid) !== -1){
                                $(id + '-true').show();
                            }
                        });*/
                    }
                    if(resp.result == 'alterno'){
                        var resp_orcid = resp.orcid.split(' - ');
                        var texto = resp.orcid
                                    .split(';').join('<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;')
                                    .split('|').join('<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-')
                                    .split(':').join('<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;-');
                            
                        texto = '';
                        var registros = resp.orcid.split(';');
                        $.each(registros, function(i,val){
                            try{
                                var orcid = val.split(':')[0].trim();
                            }catch(e){}
                            try{
                                var instituciones = val.split(':')[1].trim();
                            }catch(e){}
                            if(i == 0){
                               texto += '<ul>';
                            }
                            texto += '<li>' + orcid;
                            if(instituciones !== undefined){
                                instituciones = instituciones.split('|');
                                $.each(instituciones, function(i2,val2){
                                    var style = "";
                                    if(institucion !== null && institucion !== ""){
                                        if( class_utils.slug(val2).indexOf(class_utils.slug(institucion)) !== -1 ||
                                            class_utils.slug(institucion).indexOf(class_utils.slug(val2)) !== -1    ){
                                            style = "text-decoration: underline;";
                                        }
                                    }
                                    if(i2 == 0){
                                       texto += '<ul>';
                                    }
                                        texto += '<li style="'+style+'">' + val2 + '</li>';
                                    if(i2 == instituciones.length -1){
                                        texto += '</ul>';
                                    }
                                });
                            }
                            texto += '</li>';
                            if(i == registros.length -1){
                                texto += '</ul>';
                            }
                        });
                        
                        $(id + '-texto').html(texto);
                        $(id + '-texto').show();
                        
                        $(id + '-half').show();
                        
                        $(id + '-expand').show();
                        
                        $(id+'-texto').show();
                        $(id+'-expand').removeClass('fa-sort-desc');
                        $(id+'-expand').addClass('fa-sort-asc'); 
                        
                        $(id+'-expand').off('click').on('click', function(){
                            if($(id+'-expand').hasClass('fa fa-sort-desc')){
                               $(id+'-expand').removeClass('fa-sort-desc');
                               $(id+'-expand').addClass('fa-sort-asc');  
                            }else{
                               $(id+'-expand').addClass('fa-sort-desc');
                               $(id+'-expand').removeClass('fa-sort-asc');
                            }
                            if( $(id+'-texto').css('display') == 'none' ){
                                $(id+'-texto').show();
                            }else{
                                $(id+'-texto').hide();
                            }
                        });
                        /*var resp_orcid = resp.orcid.split(':');
                        $.each(resp_orcid, function(i, val){
                            if(val.indexOf(orcid) !== -1){
                                $(id + '-true').show();
                            }
                        });*/

                        /*if(resp_orcid.indexOf(orcid)!== -1){
                            $(id + '-true').show();
                        }else{
                            $(id + '-true').hide();
                        }*/
                        /*var texto = resp.orcid + ' - ' + resp.nombre;
                        if(resp.instituciones !== null){
                            texto += '<br>&nbsp;&nbsp;&nbsp;&nbsp;' + resp.instituciones.split(',').join('<br>&nbsp;&nbsp;&nbsp;');
                        }

                        $(id + '-texto').html(texto);
                        $(id + '-texto').show();*/
                    }
                //}, 1000);
            }).fail(function(){
                $(id + '-load').hide();
                $(id + '-texto').html('Sin comparar');
                $(id + '-texto').show();
            }).always(function(){
                $(id_h).prop("disabled", false);
                resolve();
            });
        });
    },
    nombre_por_orcid: function(orcid, nombre, institucion, id, id_h){
        return new Promise(function(resolve, reject) {
            $(id).hide();
            $(id + '-load').show();
            $(id + '-broken').hide();
            $(id + '-false').hide();
            $(id + '-true').hide();
            $(id + '-expand').hide();
            $(id + '-texto').html('');
            $(id + '-texto').hide();
            
            if(orcid == null || orcid == ''){
                resolve();
                return false;
            }
            
            $(id).show();
            
            $.when(
                class_utils.setResource(class_av.var.servidor + class_av.var.app + '/nombre_por_orcid/',{orcid: orcid}, true)
            ).then(function(resp){
                //setTimeout(function(){
                    $(id + '-load').hide();
                    if(resp.result == 'fallo'){
                        $(id + '-broken').show();
                    }else{
                        $(id + '-broken').hide();
                    }
                    if(resp.result == 'no encontrado' || resp.result == 'parte'){
                        $(id + '-false').show();
                    }else{
                        $(id + '-false').hide();
                    }
                    if(resp.result == 'encontrado'){
                        var texto = '<ul><li>' + resp.nombre;
                        if(resp.instituciones !== null && resp.instituciones !== ""){
                            //texto += '<br>&nbsp;&nbsp;&nbsp;&nbsp;' + resp.instituciones.split(',').join('<br>&nbsp;&nbsp;&nbsp;');
                            var registros = resp.instituciones.split(',')
                            $.each(registros, function(i,val){
                                var style = "";
                                if(institucion !== null && institucion !== ""){
                                    if( class_utils.slug(val).indexOf(class_utils.slug(institucion)) !== -1 ||
                                        class_utils.slug(institucion).indexOf(class_utils.slug(val)) !== -1    ){
                                        style = "text-decoration: underline;";
                                    }
                                }
                                if(i == 0){
                                   texto += '<ul>';
                                }
                                texto += '<li style="'+style+'">' + val + '</li>';
                                if(i == registros.length -1){
                                    texto += '</ul>';
                                }
                            });
                        }
                        texto += '</li></ul>';
                        
                        $(id + '-true').show();
                            
                        $(id + '-texto').html(texto);
                        $(id + '-texto').show();
                        
                        $(id + '-expand').show();
                        
                        $(id+'-texto').show();
                        $(id+'-expand').removeClass('fa-sort-desc');
                        $(id+'-expand').addClass('fa-sort-asc'); 
                        
                        $(id+'-expand').off('click').on('click', function(){
                            if($(id+'-expand').hasClass('fa fa-sort-desc')){
                               $(id+'-expand').removeClass('fa-sort-desc');
                               $(id+'-expand').addClass('fa-sort-asc');  
                            }else{
                               $(id+'-expand').addClass('fa-sort-desc');
                               $(id+'-expand').removeClass('fa-sort-asc');
                            }
                            if( $(id+'-texto').css('display') == 'none' ){
                                $(id+'-texto').show();
                            }else{
                                $(id+'-texto').hide();
                            }
                        });
                    }
                //}, 1000);
            }).fail(function(){
                $(id + '-load').hide();
                $(id + '-texto').html('Sin comparar');
                $(id + '-texto').show();
            }).always(function(){
                $(id_h).prop("disabled", false);
                resolve();
            });
        });
    },
    /* ============================================================
     * Indicador IA del listado.
     * Sólo consulta los registros visibles (máximo pageLength) y conserva
     * el resultado en memoria para no repetir peticiones al volver de página.
     * Un registro se marca cuando genera_pc contiene palabras/sugerencias
     * y también una clasificación temática (disciplina).
     * ============================================================ */
    ia_tiene_contenido: function(valor){
        if(valor === undefined || valor === null){
            return false;
        }

        if(typeof valor === 'string'){
            var limpio = valor.trim();
            var bajo = limpio.toLowerCase();
            if(limpio === '' || bajo === 'null' || bajo === 'sin resultado' ||
               bajo === '"sin resultado"' || limpio === '[]' || limpio === '{}'){
                return false;
            }
            if(limpio.charAt(0) === '[' || limpio.charAt(0) === '{' || limpio.charAt(0) === '"'){
                try{
                    return class_av.ia_tiene_contenido(JSON.parse(limpio));
                }catch(e){
                    return true;
                }
            }
            return true;
        }

        if(Array.isArray(valor)){
            if(valor.length === 0){
                return false;
            }
            for(var i = 0; i < valor.length; i++){
                if(class_av.ia_tiene_contenido(valor[i])){
                    return true;
                }
            }
            return false;
        }

        if(typeof valor === 'object'){
            var keys = Object.keys(valor);
            for(var k = 0; k < keys.length; k++){
                if(class_av.ia_tiene_contenido(valor[keys[k]])){
                    return true;
                }
            }
            return false;
        }

        return Boolean(valor);
    },
    ia_registro_trabajado: function(registro){
        if(!registro || typeof registro !== 'object'){
            return false;
        }

        // Para palabras, [] también cuenta como proceso terminado: significa que la IA
        // trabajó el registro aunque no hubiera coincidencias útiles en el catálogo.
        var tienePalabras = [
            registro.biblat_exactas,
            registro.biblat_sugerencias,
            registro.biblat_exactas_en,
            registro.biblat_sugerencias_en
        ].some(function(v){
            if(v === undefined || v === null){
                return false;
            }
            if(typeof v === 'string'){
                var t = v.trim().toLowerCase();
                return t !== '' && t !== 'null' && t !== 'sin resultado' && t !== '"sin resultado"';
            }
            return true;
        });

        // La insignia IA de la tabla representa específicamente que el proceso
        // de PALABRAS CLAVE ya terminó. No depende de que las disciplinas hayan
        // sido generadas también. Esto permite usar exactamente la misma regla
        // para el filtro "Palabras clave".
        return tienePalabras;
    },
    pinta_indicador_ia: function(sistema, trabajado){
        $('.ia-status-slot').filter(function(){
            return String($(this).attr('data-sistema') || '') === String(sistema || '');
        }).each(function(){
            if(trabajado){
                $(this).html(
                    '<span class="ia-status-chip" title="Palabras clave generadas por IA">' +
                    '<i class="fa fa-magic" aria-hidden="true"></i> IA</span>'
                );
            }else{
                $(this).empty();
            }
        });
    },
    carga_estados_ia_palabras: function(){
        if(class_av.var.ia_status_masivo_cargado === true){
            return $.Deferred().resolve().promise();
        }

        if(class_av.var.ia_status_masivo_peticion){
            return class_av.var.ia_status_masivo_peticion;
        }

        var deferred = $.Deferred();
        class_av.var.ia_status_masivo_peticion = deferred.promise();

        var sistemas = [];
        var vistos = {};
        $.each(class_av.var.articulosJSON || [], function(i, articulo){
            var sistema = String((articulo || {}).sistema || '').trim();
            if(sistema !== '' && !vistos[sistema]){
                vistos[sistema] = true;
                sistemas.push(sistema);
            }
        });

        if(sistemas.length === 0){
            class_av.var.ia_status_masivo_cargado = true;
            class_av.var.ia_status_masivo_peticion = null;
            deferred.resolve();
            return deferred.promise();
        }

        $.ajax({
            type: 'POST',
            url: "<?=site_url('datos/palabras_ia_sistemas');?>",
            dataType: 'json',
            data: {sistemas: JSON.stringify(sistemas)}
        }).done(function(registros){
            var generados = {};
            $.each(registros || [], function(i, registro){
                var sistema = String((registro || {}).sistema || '').trim();
                if(sistema !== ''){
                    generados[sistema] = true;
                }
            });

            $.each(sistemas, function(i, sistema){
                class_av.var.ia_status_cache[sistema] = (generados[sistema] === true);
            });

            class_av.var.ia_status_masivo_cargado = true;
            deferred.resolve();
        }).fail(function(xhr){
            deferred.reject(xhr);
        }).always(function(){
            class_av.var.ia_status_masivo_peticion = null;
        });

        return deferred.promise();
    },

    actualiza_indicadores_ia: function(){
        var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
        if(features.mostrar_indicador_ia !== true){
            $('.ia-status-slot').empty();
            return;
        }

        var sistemas = [];
        $('#tbl_articulos tbody .ia-status-slot').each(function(){
            var sistema = String($(this).attr('data-sistema') || '').trim();
            if(sistema !== '' && sistemas.indexOf(sistema) === -1){
                sistemas.push(sistema);
            }
        });

        $.each(sistemas, function(i, sistema){
            if(Object.prototype.hasOwnProperty.call(class_av.var.ia_status_cache, sistema)){
                class_av.pinta_indicador_ia(sistema, class_av.var.ia_status_cache[sistema] === true);
                return;
            }

            if(class_av.var.ia_status_pendientes[sistema]){
                return;
            }
            class_av.var.ia_status_pendientes[sistema] = true;

            $.ajax({
                url: '/datos/tabla_by_campo_fdw/genera_pc_tmp/sistema/' + encodeURIComponent(sistema),
                dataType: 'json',
                cache: true
            }).done(function(registros){
                var registro = (Array.isArray(registros) && registros.length > 0) ? registros[0] : null;
                var trabajado = class_av.ia_registro_trabajado(registro);
                class_av.var.ia_status_cache[sistema] = trabajado;
                class_av.pinta_indicador_ia(sistema, trabajado);
            }).fail(function(){
                // Ante un error no se pinta el chip; se cachea para evitar una tormenta
                // de reintentos al avanzar y regresar entre páginas.
                class_av.var.ia_status_cache[sistema] = false;
                class_av.pinta_indicador_ia(sistema, false);
            }).always(function(){
                delete class_av.var.ia_status_pendientes[sistema];
            });
        });
    },
    pinta_icono_consulta: function(sistema, mostrar){
        var $slot = $('.consulta-status-slot[data-sistema="' + sistema + '"]');
        if(!$slot.length){
            return;
        }
        /*
         * También se llama después de cambiar estatus: respetar siempre
         * el interruptor de consulta de finalizados.
         */
        mostrar =
            (mostrar === true) &&
            (cons.features.mostrar_consulta_finalizados === true);

        if(!mostrar){
            $slot.empty();
            return;
        }
        $slot.html(
            '<button type="button" class="consulta-eye" data-sistema="' + sistema + '" ' +
            'title="Ver datos almacenados" aria-label="Ver datos almacenados">' +
            '<i class="fa fa-eye" aria-hidden="true"></i>' +
            '</button>'
        );
    },

    pinta_icono_reabrir: function(sistema, mostrar, alcance){
        var $slot = $('.reabrir-status-slot[data-sistema="' + sistema + '"]');

        if(!$slot.length){
            return;
        }

        var articulo = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
        alcance = alcance || class_av.alcance_reabrir_articulo(articulo);
        mostrar =
            (mostrar === true) &&
            alcance !== '' &&
            (cons.features.mostrar_reabrir_finalizados === true) &&
            (cons.rol.val === 'Analista' || cons.rol.val === 'Administrador');

        if(!mostrar){
            $slot.empty();
            return;
        }

        $slot.html(
            '<button type="button" class="reabrir-status-btn" ' +
                    'data-sistema="' + sistema + '" data-alcance="' + alcance + '" ' +
                    'title="Reabrir para edición" aria-label="Reabrir para edición">' +
                '<i class="fa fa-unlock-alt" aria-hidden="true"></i>' +
            '</button>'
        );
    },

    /*
     * Reabrir se dispara desde el listado y puede no coincidir con
     * class_av.var.sistema. Por eso la bitácora recibe el sistema explícito.
     * tiempo=0: es un movimiento administrativo y no debe sumar tiempo de producción.
     */
    set_bitacora_sistema: function(movimiento, sistema, tiempo){
        tiempo = (tiempo === undefined || tiempo === null) ? 0 : tiempo;

        return $.ajax({
            type: 'POST',
            url: "<?=site_url('metametrics/ws_bitacora');?>",
            data: {
                movimiento: movimiento,
                sistema: sistema,
                tiempo: tiempo
            }
        });
    },

    /*
     * Reapertura contextual y segura.
     * El servidor vuelve a calcular el alcance con asignado/asignadoPC y
     * fechaAsignado/fechaAsignadoPC; el navegador no decide qué columnas puede
     * reabrir. Esto evita que un analista con asignación exclusiva PC pueda
     * reabrir el análisis normal manipulando el DOM.
     */
    reabrir_registro: function(sistema){
        sistema = String(sistema || '');

        if(
            sistema === '' ||
            cons.features.mostrar_reabrir_finalizados !== true ||
            (cons.rol.val !== 'Analista' && cons.rol.val !== 'Administrador')
        ){
            return false;
        }

        var articulo = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
        if(!articulo){
            class_av.mensaje('No fue posible localizar el registro en el listado.');
            return false;
        }

        if(class_av.alcance_reabrir_articulo(articulo) === ''){
            class_av.pinta_icono_reabrir(sistema, false);
            return false;
        }

        loading.start();

        $.ajax({
            type: 'POST',
            url: "<?=site_url('metametrics/ws_reabrir_contextual');?>",
            dataType: 'json',
            data: {sistema: sistema}
        }).done(function(resp){
            if(resp && resp.resp === 'session'){
                loading.end();
                class_av.mensaje(
                    'Su sesión expiró, es necesario iniciar nuevamente.',
                    function(){ window.location.reload(); }
                );
                return;
            }

            if(!resp || resp.resp !== 'success'){
                loading.end();
                class_av.mensaje((resp && resp.mensaje) ? resp.mensaje : 'No fue posible reabrir el registro. Intente nuevamente.');
                return;
            }

            if(resp.estatus !== undefined){
                articulo.estatus = resp.estatus;
            }
            if(resp.estatusPC !== undefined){
                articulo.estatusPC = resp.estatusPC;
            }

            // El endpoint ya aplicó el alcance correcto. Actualizamos la fila completa.
            class_av.refresca_estado_registro(sistema);

            if(String(class_av.var.sistema || '') === sistema){
                // Si estaba abierto mediante ojo, cerramos la ficha; al volver a entrar
                // se reconstruyen exactamente los controles que quedaron reabiertos.
                class_av.aplicar_modo_solo_lectura(false);
                $('#accordion').hide();
            }

            var movimiento = (String(resp.alcance || '') === 'pc') ? 'Reabierto PC' : 'Reabierto';
            class_av.set_bitacora_sistema(movimiento, sistema, 0)
                .fail(function(){
                    console.warn('El registro fue reabierto, pero no fue posible registrar la bitácora.');
                });

            loading.end();
            class_av.mensaje(resp.mensaje || 'Registro reabierto correctamente.');
        }).fail(function(){
            loading.end();
            class_av.mensaje('No fue posible reabrir el registro. Intente nuevamente.');
        });

        return false;
    },

    pc_status_info: function(articulo){
        articulo = articulo || {};
        var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};

        if(features.mostrar_flujo_palabras_clave !== true){
            return null;
        }

        var estatusPC = String(articulo.estatusPC == null ? '' : articulo.estatusPC).trim().toUpperCase();

        if(estatusPC === 'C'){
            return {
                clase: 'pc-status-completo',
                texto: '<i class="fa fa-check" aria-hidden="true"></i> PC',
                titulo: 'Palabras clave completadas'
            };
        }

        if(estatusPC === 'R'){
            return {
                clase: 'pc-status-revision',
                texto: 'PC: En revisión',
                titulo: 'Revisión de palabras clave en curso'
            };
        }

        // Incluye estatus A, NULL y vacío.
        return {
            clase: 'pc-status-pendiente',
            texto: 'PC',
            titulo: 'Palabras clave pendientes de completar'
        };
    },

    pc_status_html: function(articulo){
        var info = class_av.pc_status_info(articulo);
        if(!info) return '';
        return '<span class="pc-status-chip ' + info.clase + '" title="' + info.titulo + '">' + info.texto + '</span>';
    },

    pinta_estado_pc: function(sistema){
        var articulo = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
        if(!articulo) return;
        $('#pc-status-' + sistema).html(class_av.pc_status_html(articulo));
    },

    refresca_estado_registro: function(sistema){
        var articulo = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
        if(!articulo) return;

        var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
        var flujoPCActivo = (
            cons.pal_cla.val === '1' &&
            cons.rol.val !== 'Editor' &&
            features.mostrar_flujo_palabras_clave === true
        );

        var estatusNormal = String(articulo.estatus || '');
        var estatusPC = String(articulo.estatusPC || '');
        var estatusTexto = class_av.cons.estatus[estatusNormal] || '';
        var estatusColor = class_av.cons.color_estatus[estatusNormal] || 'gray';

        $('#estatus-'+sistema).html(estatusTexto).css('background-color', estatusColor);
        class_av.pinta_estado_pc(sistema);

        /*
         * Con el flujo PC oculto se conserva exactamente el comportamiento
         * anterior: estatusPC NO mantiene abierto un artículo ya completado.
         * Cuando el flujo está liberado, una revisión PC A/R sí permite entrar.
         */
        var tituloAbierto = flujoPCActivo
            ? ((['A','R'].indexOf(estatusPC) !== -1) || (['C','B'].indexOf(estatusNormal) === -1))
            : (['C','B'].indexOf(estatusNormal) === -1);

        var $titulo = $('.' + sistema).first();
        if($titulo.length){
            $titulo.toggleClass('cerrado', !tituloAbierto)
                   .addClass('sistema')
                   .css('cursor', tituloAbierto ? 'pointer' : 'default')
                   .css('color', tituloAbierto ? '#ff8000' : '#777777');
        }

        /* La fecha de esta columna corresponde al completado NORMAL. */
        var fechaCompletado = (estatusNormal === 'C') ? String(articulo.fecha || '') : '';
        var $fila = $('#estatus-'+sistema).closest('tr');
        if($fila.length){
            $fila.children('td').eq(7).text(fechaCompletado);
        }

        class_av.pinta_icono_consulta(
            sistema,
            cons.features.mostrar_consulta_finalizados === true && !tituloAbierto
        );

        var alcance = class_av.alcance_reabrir_articulo(articulo);
        class_av.pinta_icono_reabrir(sistema, alcance !== '', alcance);
    },

    setTabla: function(data){
        var tbody = '';
        var total_meta = 0;
        
        $.each(data, function(i, val){
            var texto1 = (val['url1'] == null)?'':'Ver artículo';
            var texto2 = (val['url2'] == null)?'':'Ver artículo';
            var art_class = '';
            var art_style = '';
            var estatusNormal = String(val['estatus'] || '');
            var estatusPC = String(val['estatusPC'] || '');
            var estatusTexto = class_av.cons.estatus[estatusNormal] || '';
            var estatusColor = class_av.cons.color_estatus[estatusNormal] || 'gray';
            var pcStatusHtml = class_av.pc_status_html(val);
            var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
            var flujoPCActivo = (
                cons.pal_cla.val === '1' &&
                cons.rol.val !== 'Editor' &&
                features.mostrar_flujo_palabras_clave === true
            );

            /*
             * Mientras el flujo PC esté oculto, la tabla se comporta como la
             * versión histórica: sólo estatus normal decide si puede abrirse.
             */
            if(flujoPCActivo && ['A','R'].indexOf(estatusPC) !== -1){
                art_class = 'sistema';
                art_style = 'cursor:pointer;color:#ff8000';
            }else{
                art_class = (['C','B'].indexOf(estatusNormal) === -1) ? 'sistema' : 'sistema cerrado';
                art_style = (['C','B'].indexOf(estatusNormal) === -1)
                    ? 'cursor:pointer;color:#ff8000'
                    : 'cursor:default;color:#777777';
            }
            //var art_class = 'sistema';
            //var art_style = 'cursor:pointer;color:#ff8000';
            var mostrar_consulta =
                cons.features.mostrar_consulta_finalizados === true &&
                art_class.indexOf('cerrado') !== -1;
            var consulta_html = mostrar_consulta
                ? '<button type="button" class="consulta-eye" data-sistema="' + val['sistema'] + '" title="Ver datos almacenados" aria-label="Ver datos almacenados"><i class="fa fa-eye" aria-hidden="true"></i></button>'
                : '';

            /*
             * Un solo Reabrir. Para asignaciones PC exclusivas sólo aparece cuando
             * estatusPC=C; para asignaciones integradas aparece cuando alguna parte
             * está cerrada. El endpoint vuelve a validar el alcance en servidor.
             */
            var reabrir_alcance = class_av.alcance_reabrir_articulo(val);
            var mostrar_reabrir =
                cons.features.mostrar_reabrir_finalizados === true &&
                (cons.rol.val === 'Analista' || cons.rol.val === 'Administrador') &&
                reabrir_alcance !== '';

            var reabrir_html = mostrar_reabrir
                ? '<button type="button" class="reabrir-status-btn" data-sistema="' + val['sistema'] + '" data-alcance="' + reabrir_alcance + '" title="Reabrir para edición" aria-label="Reabrir para edición"><i class="fa fa-unlock-alt" aria-hidden="true"></i></button>'
                : '';

            /*
             * La fecha de la lista depende de la asignacion efectiva:
             * - integrada/legado: fechaAsignado;
             * - revision PC exclusiva: fechaAsignadoPC (si existe).
             * Si falta fechaAsignadoPC, se conserva la fecha normal.
             */
            var fechaAsignadoNormal = class_av.normaliza_fecha_asignacion(val['fechaAsignado']);
            var fechaAsignadoPC = class_av.normaliza_fecha_asignacion(val['fechaAsignadoPC']);
            var fechaAsignacionMostrar = (
                flujoPCActivo &&
                class_av.es_asignacion_pc_exclusiva(val) &&
                fechaAsignadoPC !== ''
            ) ? fechaAsignadoPC : fechaAsignadoNormal;

            val['articulo'] = val['articulo'].replace(/<[^>]+>/g, '');
            var tr = class_av.var.tr.replace('<revista>', val['revista'])
                            .replace('<issn>', val['issn'])
                            .replace('<numero>', val['numero'])
                            .replace('<id>', String(val['sistema'] || ''))
                            .replace('<sistema>', val['sistema'])
                            .replace('<sistema_ia>', val['sistema'])
                            .replace('<sistema_pc>', val['sistema'])
                            .replace('<pc_status>', pcStatusHtml)
                            .replace('<sistema_consulta>', val['sistema'])
                            .replace('<consulta>', consulta_html)
                            .replace('<sistema_reabrir>', val['sistema'])
                            .replace('<reabrir>', reabrir_html)
                            .replace('<id_estatus>', val['sistema'])
                            .replace('<art>', val['articulo'])
                            .replace('<url1>', val['url1'])
                            .replace('<url2>', val['url2'])
                            .replace('<texto1>', texto1)
                            .replace('<texto2>', texto2)
                            .replace('<fecha>', fechaAsignacionMostrar)
                            /* La fecha de completado de esta tabla siempre es la normal. */
                            .replace('<fecha_c>', ((estatusNormal==='C')?(val['fecha'] || ''):''))
                            .replace('<estatus>', estatusTexto)
                            .replace('<color>', estatusColor)
                            .replace('<style>', art_style)
                            .replace('<class>', art_class)
                            .replaceAll('undefined', '');
            tbody += tr;
        });
       
        //$('.progress').html(class_av.var.barra_avance.replaceAll('<avance>', ( total_meta/1000*100 ).toFixed(2)));
        
        var tabla = class_av.var.tabla
                .replace('<body>', tbody);
        
        var oculta = {};
        var targets =[0,1,2,3,4,5,6];
        if(cons.rol.val == 'Editor'){
            oculta = 
                {
                    targets: 6,
                    visible: false,
                    searchable: false
                };
        }
        
        $('#div_tabla').html(tabla);
        var op = {
                        order: [[ 0, 'asc' ]],
                        bLengthChange: false,
                        pageLength: 10,
                        pagingType: 'input',

                        // Mantiene la paginación en la misma posición entre páginas.
                        // Se deja más alto el cuerpo para que en páginas con filas cortas
                        // no aparezca innecesariamente la barra de desplazamiento interna.
                        scrollY: '70vh',
                        scrollCollapse: false,
                        autoWidth: false,
                        columnDefs: [
                            oculta,
                            {
                                render: function (data, type, full, meta) {
                                    //Sustituye el valor de la celda por esto agregando un div para que se mantenga dentro del tamaño definido
                                    return '<div style="width: 100%; text-align: left; white-space: normal; overflow-wrap:anywhere;">' + data + '</div>';
                                },
                                targets: targets
                            },
                            { targets: 0, width: '15%' },
                            { targets: 1, width: '7%'  },
                            { targets: 2, width: '8%'  },
                            { targets: 3, width: '24%' },
                            { targets: 4, width: '7%'  },
                            { targets: 5, width: '7%'  },
                            { targets: 6, width: '9%'  },
                            { targets: 7, width: '9%'  },
                            { targets: 8, width: '14%' }
                        ],
                        /*
                         * No llamar columns.adjust() en cada página: DataTables vuelve a medir
                         * sólo las filas visibles y una página con PC + IA + candado ensancha
                         * Estatus, mientras otra página sin esos indicadores lo vuelve a estrechar.
                         * Los anchos quedan fijos y el contenido de Estatus se envuelve.
                         */
                        drawCallback: function( settings ) {
                            //Evento para ocultar o mostrar la paginación si existen o no registros después de una búsqueda
                            if ($(this).DataTable().page.info().recordsDisplay > 0) {
                                $('.dataTables_paginate').show();
                            }else{
                                $('.dataTables_paginate').hide();
                            }
                            class_av.control();
                            class_av.actualiza_indicadores_ia();
                        }
                    }; 
        class_utils.setTabla('tbl_articulos', op);
        class_av.control();
        
    }, 
    busca_pais: function(institucion){
        
        var palabras = class_utils.slug(institucion).split('-');
        
        var pais_encontrado = false;
        
        $.each(palabras, function(i, val){
            var id_pais = class_av.var.catalogos['pais_slug'].indexOf(val);
            if( id_pais !== -1 ){
                //Se encontró país
                pais_encontrado = class_av.var.catalogos['pais'][id_pais];
                return false;
            }else{
                //Se armarán palabras compuestas
                for(var i2=i+2;(i2-i) <= class_av.var.max_largo_pais; i2++){
                    //Sólo hasta el límite del tamaño de "palabras"
                    if(i2 <= palabras.length){
                        id_pais = class_av.var.catalogos['pais_slug'].indexOf(palabras.slice(i,i2).join('-'));
                        if( id_pais !== -1 ){
                            pais_encontrado = class_av.var.catalogos['pais'][id_pais];
                            return false;
                        }
                    }
                }
            }
        });
        
        return pais_encontrado;
    },
    change_paises: function(id = null){
        /*****************Cambio de países******************/
        var id_change = '.paises';
        
        if(id !== null){
           id_change = '#pais-'+id;
        }
        
        $(id_change).on('change', function(e){
            var id = this.id.split('-')[1];
            var pais = $('#'+this.id).val();
            $('#check-ins-'+id).hide();
            
            //Valor existente
            var val_institucion = $('#institucion-'+id).val();
            if(val_institucion == undefined){
                val_institucion = null;
            }else{
                if(val_institucion == ''){
                    val_institucion = null;
                }
            }
            
            var val_ciudad = $('#ciudad-'+id).val();
            if(val_ciudad == undefined){
                val_ciudad = null;
            }else{
                if(val_ciudad == ''){
                    val_ciudad = null;
                }
            }
            
            if(pais !== null && pais !== '' && pais !== undefined){
                if( !opciones_ciudades.hasOwnProperty(pais+'-'+class_av.var.corporativo) ){
                    $('#div-ciudad-'+id).hide();
                    $('#ciudad-'+id+'-load').show();

                    /*********** Ciudades e instituciones según país *******************/
                    $.when(
                        class_utils.getResource('/datos/ciudad_by_pais/'+pais.replaceAll(class_av.cons.char_i,''), true),
                        class_utils.getResource('/datos/institucion_by_pais/'+pais.replaceAll(class_av.cons.char_i,'')+'/'+class_av.var.corporativo, true)
                    ) 
                    .then(function(resp_ciudad, resp_institucion){
                        setTimeout(function(){                
                            $('#ciudad-'+id+'-load').hide();
                            $('#div-ciudad-'+id).show();
                            /*********ciudad*******************/
                            //var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                            var options = [{id:'', text:'', num:0}];
                            $.each(resp_ciudad[0], function(i2, val2){
                                //options += class_av.cons.option.replace('<valor>', val2.ciudad).replace('<opcion>', val2.ciudad);
                                var obj = {
                                    id: val2.ciudad,
                                    text: val2.ciudad,
                                    num: val2.count
                                }
                                options.push(obj);
                            });
                            opciones_ciudades[pais+'-'+class_av.var.corporativo] = '';
                            opciones_ciudades[pais+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                            //$('#ciudad-'+id).html(opciones_ciudades[pais+'-'+class_av.var.corporativo]);
                            $('#ciudad-'+id).on('change', function(){
                                class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                            });
                            $('#ciudad-'+id).empty();
                            $('#ciudad-'+id).select2({ tags: true, placeholder: "Seleccione o escriba una ciudad", allowClear: true, data: opciones_ciudades[pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                            $('#select2-ciudad-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                            class_av.tooltip_seguro('.select2-container:visible');
							$('#select2-ciudad-'+id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                            
                            //Si hay un valor de ciudad se preselecciona
                            if(val_ciudad !== null){
                                //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                                if ($('#ciudad-'+id).find("option[value='" + val_ciudad.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                    $('#ciudad-'+id).val(val_ciudad).trigger('change');
                                }else{
                                    var newOption = new Option(val_ciudad, val_ciudad.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                    $('#ciudad-'+id).append(newOption).trigger('change');
                                }
                            }
                            $('#ciudad-'+id).on('change', function(){
                                class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                            });

                            /*********institucion*******************/

                            //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                            //$.each(resp_institucion[0], function(i2, val2){
                                //options += class_av.cons.option.replace('<valor>', val2.institucion.replaceAll('"', "&quot;")).replace('<opcion>', val2.institucion);
                            //});
                            options = [{id:'', text:'', num:0}];
                            $.each(resp_institucion[0], function(i2, val2){
                                //options += class_av.cons.option.replace('<valor>', val2.institucion.replaceAll('"', "&quot;")).replace('<opcion>', val2.institucion);
                                var obj = {
                                    id: val2.institucion,
                                    text: val2.institucion,
                                    num: val2.count
                                }
                                options.push(obj);
                            });
                            opciones_instituciones[pais+'-'+class_av.var.corporativo] = '';
                            opciones_instituciones[pais+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                            //$('#institucion-'+id).html(opciones_instituciones[pais+'-'+class_av.var.corporativo]);
                            $('#institucion-'+id).empty();
                            $('#institucion-'+id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true,  width: 'resolve', data: opciones_instituciones[pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                            $('#select2-institucion-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                            class_av.tooltip_seguro('.select2-container:visible');
                            $('#select2-institucion-'+id+'-container').on('click', function(){
                                var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                                class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                            });

                            //Si hay un valor de institución se preselecciona
                            if(val_institucion !== null){
                                //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                                if ($('#institucion-'+id).find("option[value='" + val_institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                    $('#institucion-'+id).val(val_institucion).trigger('change');
                                }else{
                                    var newOption = new Option(val_institucion, val_institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                    $('#institucion-'+id).append(newOption).trigger('change');
                                }
                            }
                            $('#institucion-'+id).on('change', function(){
                                class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                                class_av.set_institucion_change_all('#institucion-'+id);
                            });

                        }, 1000);
                    });
                }else{
                    setTimeout(function(){
                        //$('#ciudad-'+id).html(opciones_ciudades[pais+'-'+class_av.var.corporativo]);
                        $('#ciudad-'+id).on('change', function(){
                            class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                        });
                        $('#ciudad-'+id).empty();
                        $('#ciudad-'+id).select2({ tags: true, placeholder: "Seleccione o escriba una ciudad", allowClear: true, data: opciones_ciudades[pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                        $('#select2-ciudad-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                        class_av.tooltip_seguro('.select2-container:visible');
						$('#select2-ciudad-'+id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                        
                        //Si hay un valor de ciudad se preselecciona
                        if(val_ciudad !== null){
                            //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                            if ($('#ciudad-'+id).find("option[value='" + val_ciudad.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                $('#ciudad-'+id).val(val_ciudad).trigger('change');
                            }else{
                                var newOption = new Option(val_ciudad, val_ciudad.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                $('#ciudad-'+id).append(newOption).trigger('change');
                            }
                        }
                        $('#ciudad-'+id).on('change', function(){
                            class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                        });

                        //$('#institucion-'+id).html(opciones_instituciones[pais+'-'+class_av.var.corporativo]);
                        $('#institucion-'+id).empty();
                        $('#institucion-'+id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true, width: 'resolve', data: opciones_instituciones[pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                        $('#select2-institucion-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                        class_av.tooltip_seguro('.select2-container:visible');
                        $('#select2-institucion-'+id+'-container').on('click', function(){
                            var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                            class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                        });
                        if(val_institucion !== null){
                            //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                            if ($('#institucion-'+id).find("option[value='" + val_institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                $('#institucion-'+id).val(val_institucion).trigger('change');
                            }else{
                                var newOption = new Option(val_institucion, val_institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                $('#institucion-'+id).append(newOption).trigger('change');
                            }
                        }
                        $('#institucion-'+id).on('change', function(){
                            class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                            class_av.set_institucion_change_all('#institucion-'+id);
                        });
                        $('#ciudad-'+id+'-load').hide();
                        $('#div-ciudad-'+id).show();
                    }, 1000);
                }
            }
                if(!class_av.var.cambios_de_inicio){
                    class_av.var.cambios_institucion = true;
                }
        });
    },
    change_institucion: function(id= null){
        var id_change = '.instituciones';
        if(id !== null){
           id_change = '#institucion-'+id;
        }
        /****************Cambio de institución ***********/
        $(id_change).on('change', function(e){
            var id = this.id.split('-')[1];
            
            var institucion = $('#'+this.id).val();
            $('#check-ins-'+id).hide();
            $('#check-ins-bib-'+id).hide();
            $('#check-ins-bib-'+id+'-false').hide();
            $('#check-ins-bib-'+id+'-true').hide();
            $('#check-ins-bib-'+id+'-load').show();
            $('#check-ins-bib-'+id+'-expand').hide();
            $('#div-sug-ciudad-'+id).hide();
            $('#div-dependencia-'+id).hide();
            $('#sug-ciudad-'+id+'-load').show();
            $('#dependencia-'+id+'-load').show();
            
            var val_dependencia = $('#dependencia-'+id).val();
            if(val_dependencia == undefined){
                val_dependencia = null;
            }else{
                if(val_dependencia == ''){
                    val_dependencia = null;
                }
            }
            
            if(class_av.var.institucion_diccionario[institucion] !== undefined){
                $('#valor-anterior-'+id).html(class_av.var.institucion_diccionario[institucion]);
                $('#div-valor-anterior-'+id).show();
            }
            
            class_av.busca_en_pdf(class_av.var.texto_pdf, institucion, '#check-ins-'+id, '#institucion-'+id);
            //Revisa si ya se trajo el catálogo para este país
            if( !opciones_dependencias.hasOwnProperty(institucion+'-'+class_av.var.corporativo) && institucion !== '' && institucion !== null){
                opciones_dependencias[institucion+'-'+class_av.var.corporativo] = '';
                /*********** dependencias según institucion *******************/
                $.when(
                    class_utils.getResource('/datos/dependencia_by_institucion/'+institucion.replaceAll(class_av.cons.char_i,'')+'/'+class_av.var.corporativo, true),
                    class_utils.getResource('/datos/ciudad_by_institucion/'+institucion.replaceAll(class_av.cons.char_i, ''), true)
                ) 
                .then(function(resp_dependencias, resp_ciudades){
                    setTimeout(function(){
                        $('#sug-ciudad-'+id+'-load').hide();
                        if( class_av.var.corporativo == 0 ){
                            $('#div-sug-ciudad-'+id).show();
                        }
                        $('#dependencia-'+id+'-load').hide();
                        $('#div-dependencia-'+id).show();

                        /*var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                        $.each(resp_dependencias[0], function(i2, val2){
                            options += class_av.cons.option.replace('<valor>', val2.dependencia.replace('"', "&quot;")).replace('<opcion>', val2.dependencia);
                        });*/
                        var options = [{id:'', text:'', num:0}];
                        $.each(resp_dependencias[0], function(i2, val2){
                            //options += class_av.cons.option.replace('<valor>', val2.ciudad).replace('<opcion>', val2.ciudad);
                            var obj = {
                                id: val2.dependencia,
                                text: val2.dependencia,
                                num: val2.count
                            }
                            options.push(obj);
                        });
                        opciones_dependencias[institucion+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                        //$('#dependencia-'+id).html(opciones_dependencias[institucion+'-'+class_av.var.corporativo]);
                        $('#dependencia-'+id).empty();
                        $('#dependencia-'+id).on('change', function(){
                            class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                        });
                        $('#dependencia-'+id).select2({ tags: true, placeholder: "Seleccione o escriba una dependencia", allowClear: true,  width: 'resolve', data: opciones_dependencias[institucion+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                        $('#select2-dependencia-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                        class_av.tooltip_seguro('.select2-container:visible');
                        $('#select2-dependencia-'+id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                        
                        //Si hay un valor de dependencia se preselecciona
                        if(val_dependencia !== null){
                            //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                            if ($('#dependencia-'+id).find("option[value='" + val_dependencia.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                $('#dependencia-'+id).val(val_dependencia).trigger('change');
                            }else{
                                var newOption = new Option(val_dependencia, val_dependencia.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                $('#dependencia-'+id).append(newOption).trigger('change');
                            }
                        }
                        
                        $('#check-ins-'+id).show();
                        $('#check-ins-bib-'+id+'-load').hide();
                        
                        options = '';
                        var ciudades_sugeridas_ordenadas = class_av.ordenar_resultados_por_ocurrencias(resp_ciudades[0], 'ciudad');
                        $.each(ciudades_sugeridas_ordenadas, function(i2, val2){
                            //options += class_av.cons.option.replace('<valor>', val2.ciudad.replace('"', "&quot;")).replace('<opcion>', val2.ciudad);
                            options += '<li>' + '<span style="cursor:pointer" class="sug-ciudad-clic" data-toggle="tooltip" title="[Clic] para copiar en campo Ciudad" id="op-sug-ciudad-'+id+'">' + val2.ciudad + '</span>' +
                                    '<span class="badge badge-secondary" style="font-size: 10px; margin-left: 10px;">'+val2.count+'</span>'+
                                                        '<span class="badge badge-secondary despacio" style="font-size: 10px;margin-left: 10px;background-color: #343a40;display:none;">Copiado en campo Ciudad!</span></li>';
                        });
                        opciones_sug_ciudades[institucion] = options;
                        $('#sug-ciudad-'+id).html(opciones_sug_ciudades[institucion]);
                        class_av.seleccion_sug_ciudad();
                        
                        if(resp_ciudades[0].length > 0){
                            $('#check-ins-bib-'+id).show();
                            $('#check-ins-bib-'+id+'-true').show();
                            if( class_av.var.corporativo == 0 ){
                                $('#div-sug-ciudad-'+id).show();
                            }
                            $('#check-ins-bib-'+id+'-expand').show();
                            $('#sug-ciudad-'+id).show();
                            $('#check-ins-bib-'+id+'-expand').removeClass('fa-sort-desc');
                            $('#check-ins-bib-'+id+'-expand').addClass('fa-sort-asc');
                            
                            $('#check-ins-bib-'+id+'-expand').off('click').on('click', function(){
                                        if($('#check-ins-bib-'+id+'-expand').hasClass('fa fa-sort-desc')){
                                           $('#check-ins-bib-'+id+'-expand').removeClass('fa-sort-desc');
                                           $('#check-ins-bib-'+id+'-expand').addClass('fa-sort-asc');  
                                        }else{
                                           $('#check-ins-bib-'+id+'-expand').addClass('fa-sort-desc');
                                           $('#check-ins-bib-'+id+'-expand').removeClass('fa-sort-asc');
                                        }
                                        
                                           if( $('#sug-ciudad-'+id).css('display') == 'none' ){
                                               $('#sug-ciudad-'+id).show();
                                           }else{
                                               $('#sug-ciudad-'+id).hide();
                                           }
                                        });
                        }else{
                            $('#check-ins-bib-'+id+'-false').show();
                            $('#div-sug-ciudad-'+id).hide();
                        }
                        //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                        
                        //$('#sug-ciudad-'+id).select2({ tags: true, placeholder: "Sugerencias encontradas", allowClear: true})
                    },1000);
                });
            }else{
                setTimeout(function(){
                    //$('#dependencia-'+id).html(opciones_dependencias[institucion+'-'+class_av.var.corporativo]);
                    $('#dependencia-'+id).empty();
                    $('#dependencia-'+id).on('change', function(){
                        class_av.var.cambios_institucion = (true && !class_av.var.cambios_de_inicio);
                    });
                    $('#dependencia-'+id).select2({ tags: true, placeholder: "Seleccione o escriba una dependencia", allowClear: true,  width: 'resolve', data: opciones_dependencias[institucion+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                    $('#select2-dependencia-'+id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                    class_av.tooltip_seguro('.select2-container:visible');
                    $('#select2-dependencia-'+id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                    
                    //Si hay un valor de dependencia se preselecciona
                    if(val_dependencia !== null){
                        //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                        if ($('#dependencia-'+id).find("option[value='" + val_dependencia.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                            $('#dependencia-'+id).val(val_dependencia).trigger('change');
                        }else{
                            var newOption = new Option(val_dependencia, val_dependencia.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                            $('#dependencia-'+id).append(newOption).trigger('change');
                        }
                        }
                    
                    $('#check-ins-'+id).show();
                    $('#check-ins-bib-'+id+'-load').hide();
                    
                    $('#sug-ciudad-'+id).html(opciones_sug_ciudades[institucion]);
                    class_av.seleccion_sug_ciudad();
                    
                    if(opciones_sug_ciudades[institucion] !== '' && opciones_sug_ciudades[institucion] !== undefined){
                        $('#check-ins-bib-'+id).show();
                        $('#check-ins-bib-'+id+'-true').show();
                        if( class_av.var.corporativo == 0 ){
                            $('#div-sug-ciudad-'+id).show();
                        }
                        $('#check-ins-bib-'+id+'-expand').show();
                        
                        $('#sug-ciudad-'+id).show();
                        $('#check-ins-bib-'+id+'-expand').removeClass('fa-sort-desc');
                        $('#check-ins-bib-'+id+'-expand').addClass('fa-sort-asc');
                        $('#check-ins-bib-'+id+'-expand').off('click').on('click', function(){
                                        if($('#check-ins-bib-'+id+'-expand').hasClass('fa fa-sort-desc')){
                                           $('#check-ins-bib-'+id+'-expand').removeClass('fa-sort-desc');
                                           $('#check-ins-bib-'+id+'-expand').addClass('fa-sort-asc');  
                                        }else{
                                           $('#check-ins-bib-'+id+'-expand').addClass('fa-sort-desc');
                                           $('#check-ins-bib-'+id+'-expand').removeClass('fa-sort-asc');
                                        }
                                           if( $('#sug-ciudad-'+id).css('display') == 'none' ){
                                               $('#sug-ciudad-'+id).show();
                                           }else{
                                               $('#sug-ciudad-'+id).hide();
                                           }
                                        });
                    }else{
                        $('#check-ins-bib-'+id+'-false').show();
                        $('#div-sug-ciudad-'+id).hide();
                    }
                    //$('#sug-ciudad-'+id).select2({ tags: true, placeholder: "Sugerencias encontradas", allowClear: true});

                    $('#sug-ciudad-'+id+'-load').hide();
                    $('#dependencia-'+id+'-load').hide();
                    $('#div-dependencia-'+id).show();
                    
                    class_av.busca_en_pdf(class_av.var.texto_pdf, institucion, '#check-ins-'+id, '#institucion-'+id);
                },1000);
            }
            if(!class_av.var.cambios_de_inicio){
                class_av.var.cambios_institucion = true;
            }
        });
    },
    change_nombre: function(id=null){
        var id_change = '.nombres';
        if(id !== null){
           id_change = '#nombre-'+id;
        }
        var tiempo_nom;
        $(id_change).off('keyup').on('keyup', function(e){
            var id = this.id.split('-')[1];
            if (e.key === "Enter") {
                clearTimeout(tiempo_nom);
                $('#nombre-'+id).prop("disabled", true);
                tiempo_nom = setTimeout(function() {
                    class_av.busca_en_pdf(class_av.var.texto_pdf, $('#nombre-'+id).val(), '#check-nombre-pdf-'+id, '#nombre-'+id);
                    class_av.orcid_por_nombre($('#nombre-'+id).val(), $('#a-institucion-'+id).val(), $('#orcid-'+id).val(), '#check-nombre-'+id, '#nombre-'+id);
                    class_av.biblat_por_nombre($('#nombre-'+id).val(), $('#a-institucion-'+id).val(), '#check-nombre-bib-'+id, '#nombre-'+id);
                }, 1000);
            }
            class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
        });
    },
    change_orcid: function(id=null){
        var id_change = '.orcids';
        if(id !== null){
           id_change = '#orcid-'+id;
        }
        var tiempo_nom;
        $(id_change).off('keyup').on('keyup', function(e){
            var id = this.id.split('-')[1];
            if (e.key === "Enter") {
                clearTimeout(tiempo_nom);
                $('#orcid-'+id).prop("disabled", true);
                tiempo_nom = setTimeout(function() {
                    class_av.busca_en_pdf(class_av.var.texto_pdf, $('#orcid-'+id).val(), '#check-orcid-pdf-'+id, '#orcid-'+id);
                    class_av.nombre_por_orcid($('#orcid-'+id).val(), $('#nombre-'+id).val(), $('#a-institucion-'+id).val(), '#check-orcid-'+id, '#orcid-'+id);
                }, 1000);
            }
            class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
        });
    },
    limpia: function(palabra){
        if([undefined, null, ''].indexOf(palabra) !== -1){
            return false;
        }
        
        palabra = palabra.trim();
        
        if(palabra == ''){
            return false;
        }
        
        var char = true;
        while(char){
            //El último caracter de la palabra está entre los del arreglo?
            char = ([',', '.', ':', ';'].indexOf( palabra[palabra.length-1] ) !== -1)
            
            //Si es un cracter de puntuación lo elimina
            if(char){
                palabra = palabra.slice(0,palabra.length-1);
            }
            
            //Revisa nuevamente
            char = ([',', '.', ':', ';'].indexOf( palabra[palabra.length-1] ) !== -1)
        }
        return palabra;
    },
    /* ================================================================
     * Subdisciplinas como palabras clave adicionales y NO VISIBLES.
     *
     * - Se añaden en español e inglés usando las equivalencias de Google Sheets.
     * - Se añaden al guardar ARTÍCULO, aunque no estén en el catálogo
     *   y aunque el analista ya haya seleccionado diez palabras.
     * - No se dibujan ni se restauran como selecciones del analista.
     * - Guardar PC debe conservarlas; no hay que volver a marcarlas.
     * - Su procedencia se infiere de la clasificación del artículo.
     * ================================================================ */
    pc_lista_almacenada: function(valor){
        if(valor === undefined || valor === null || valor === '') return [];
        if(typeof valor === 'string'){
            var texto = valor.trim();
            if(texto === '' || texto.toLowerCase() === 'null') return [];
            try{ valor = JSON.parse(texto); }catch(e){ valor = [texto]; }
        }
        if(!Array.isArray(valor)) valor = [valor];
        return valor.map(function(v){
            return String(v == null ? '' : v).trim();
        }).filter(function(v){ return v !== ''; });
    },
    pc_clave_subdisciplina: function(valor){
        return String(valor == null ? '' : valor).trim()
            .normalize('NFC').toLocaleLowerCase('es');
    },
    pc_subdisciplinas_de_registro: function(registro){
        registro = registro || {};
        var lista = [];
        [1, 2, 3].forEach(function(n){
            var v = registro['subdisciplina' + n];
            if(v !== undefined && v !== null && String(v).trim() !== ''){
                lista.push(String(v).trim());
            }
        });
        // También acepta el arreglo JSON usado por ws_update_article.
        lista = lista.concat(class_av.pc_lista_almacenada(registro.subdisciplinas));
        var vistas = {};
        return lista.filter(function(v){
            var key = class_av.pc_clave_subdisciplina(v);
            if(!key || vistas[key]) return false;
            vistas[key] = true;
            return true;
        });
    },
    // Correspondencias del catálogo de Google Sheets: Disciplina / Discipline.
    // Nunca traducimos libremente: sólo se incorporan equivalencias verificables
    // por disciplina y posición en la misma fila del catálogo.
    pc_subdisciplinas_ingles_de_registro: function(registro){
        registro = registro || {};
        var traducciones = (class_av.var.catalogos || {}).subdisciplinas_traduccion || {};
        var pares = [];
        var vistosEs = {};
        [1, 2, 3].forEach(function(n){
            var sub = String(registro['subdisciplina' + n] || '').trim();
            var dis = String(registro['disciplina' + n] || '').trim();
            var clave = class_av.pc_clave_subdisciplina(sub);
            if(clave && !vistosEs[clave]){
                vistosEs[clave] = true;
                pares.push({subdisciplina: sub, disciplina: dis});
            }
        });
        // Alternativa para registros que sólo traen listas JSON.
        var subdisciplinas = class_av.pc_lista_almacenada(registro.subdisciplinas);
        var disciplinas = class_av.pc_lista_almacenada(registro.disciplinas);
        subdisciplinas.forEach(function(sub, i){
            var clave = class_av.pc_clave_subdisciplina(sub);
            if(clave && !vistosEs[clave]){
                vistosEs[clave] = true;
                pares.push({
                    subdisciplina: sub,
                    disciplina: (disciplinas.length === subdisciplinas.length) ? disciplinas[i] : ''
                });
            }
        });
        var salida = [];
        var vistosEn = {};
        pares.forEach(function(par){
            var claveSub = class_av.pc_clave_subdisciplina(par.subdisciplina);
            var claveDisc = class_av.pc_clave_subdisciplina(par.disciplina);
            var traduccion = (traducciones[claveDisc] || {})[claveSub] || '';
            if(!traduccion){
                // Si falta la disciplina, sólo usamos una equivalencia cuando
                // todas las filas que contienen esa subdisciplina coinciden.
                var alternativas = {};
                Object.keys(traducciones).forEach(function(d){
                    var val = traducciones[d][claveSub];
                    if(val) alternativas[class_av.pc_clave_subdisciplina(val)] = val;
                });
                var claves = Object.keys(alternativas);
                if(claves.length === 1) traduccion = alternativas[claves[0]];
            }
            if(!traduccion){
                console.warn('Sin equivalencia inglesa unívoca para la subdisciplina:',
                    par.disciplina, par.subdisciplina);
                return;
            }
            var keyEn = class_av.pc_clave_subdisciplina(traduccion);
            if(!vistosEn[keyEn]){
                vistosEn[keyEn] = true;
                salida.push(traduccion);
            }
        });
        return salida;
    },
    pc_termino_visible_de_almacenado: function(valor){
        var texto = String(valor == null ? '' : valor).trim();
        // Compatibilidad con la sustitución histórica del catálogo.
        var marca = '-sustituye-';
        if(texto.indexOf(marca) !== -1){
            var partes = texto.split(marca);
            texto = String(partes[partes.length - 1] || '').trim();
        }
        return texto;
    },
    pc_termino_para_guardar: function(elemento){
        var $boton = $(elemento);
        // La fuente de verdad es data-pc-term, que contiene la grafía del catálogo
        // para las exactas y la variante literal elegida para las manuales.
        var palabra = String($boton.attr('data-pc-term') || '').trim();
        var html = String($boton.html() || '');
        if(!palabra){
            palabra = html.split('<span')[0].trim(); // fichas históricas
        }
        var palabra_sustituye = '';
        if(html.indexOf('fa-arrow-down') !== -1){
            var partes = html.split('<br>');
            if(partes.length > 2){
                palabra_sustituye = partes[2].split('<span')[0].trim();
                palabra_sustituye = $('<div>').html(palabra_sustituye).text().trim();
            }
        }
        return palabra_sustituye ? palabra + '-sustituye-' + palabra_sustituye : palabra;
    },
    pc_ocultar_subdisciplinas: function(palabras, subdisciplinas){
        var ocultas = {};
        class_av.pc_lista_almacenada(subdisciplinas).forEach(function(v){
            ocultas[class_av.pc_clave_subdisciplina(v)] = true;
        });
        return class_av.pc_lista_almacenada(palabras).filter(function(v){
            var key = class_av.pc_clave_subdisciplina(
                class_av.pc_termino_visible_de_almacenado(v)
            );
            return !ocultas[key];
        });
    },
    pc_fusionar_subdisciplinas: function(palabras, subdisciplinasAnteriores, subdisciplinasNuevas){
        /*
         * Al cambiar la clasificación, sustituimos las subdisciplinas ocultas
         * antiguas por las nuevas. Las selecciones humanas restantes se preservan.
         * No es posible diferenciar dos valores idénticos (humano vs. automático)
         * sin un campo de procedencia específico en PostgreSQL.
         */
        var visibles = class_av.pc_ocultar_subdisciplinas(palabras, subdisciplinasAnteriores);
        var nuevas = class_av.pc_lista_almacenada(subdisciplinasNuevas);
        var resultado = [];
        var vistasLiterales = {};
        var vistasNormalizadas = {};
        // Las elecciones del analista son distintas si cambia su grafía.
        visibles.forEach(function(v){
            var literal = class_av.pc_clave_literal(class_av.pc_termino_visible_de_almacenado(v));
            if(!literal || vistasLiterales[literal]) return;
            vistasLiterales[literal] = true;
            vistasNormalizadas[class_av.pc_clave_subdisciplina(class_av.pc_termino_visible_de_almacenado(v))] = true;
            resultado.push(v);
        });
        // Las subdisciplinas automáticas mantienen su deduplicación normalizada.
        nuevas.forEach(function(v){
            var clave = class_av.pc_clave_subdisciplina(class_av.pc_termino_visible_de_almacenado(v));
            if(!clave || vistasNormalizadas[clave]) return;
            vistasNormalizadas[clave] = true;
            resultado.push(v);
        });
        return resultado;
    },
    pc_preparar_articulo_con_subdisciplinas: function(datosArticulo, registroServidor){
        var sistema = String(class_av.var.sistema || '');
        var cambios = (datosArticulo && datosArticulo.data) || [];
        var articulo = cambios.find(function(x){
            return x && String(x.sistema || '') === sistema;
        });
        if(!articulo) throw new Error('No se localizó el artículo que se va a guardar.');

        var anteriores = class_av.pc_subdisciplinas_de_registro(registroServidor);
        var actuales = class_av.pc_subdisciplinas_de_registro({
            subdisciplinas: articulo.subdisciplinas
        });
        // En captura manual heredada las palabras visibles van en el propio
        // formulario; en el resto, se conserva lo que realmente hay en la BD.
        var palabrasBase = Object.prototype.hasOwnProperty.call(articulo, 'palabraClave')
            ? articulo.palabraClave : registroServidor.palabraClave;
        articulo.palabraClave = JSON.stringify(class_av.pc_fusionar_subdisciplinas(
            palabrasBase, anteriores, actuales
        ));

        var anterioresEn = class_av.pc_subdisciplinas_ingles_de_registro(registroServidor);
        // Al guardar Artículo, los selectores contienen la clasificación nueva,
        // incluso si documentoJSON todavía refleja la clasificación anterior.
        var clasificacionNueva = {
            disciplinas: articulo.disciplinas,
            subdisciplinas: articulo.subdisciplinas
        };
        [1, 2, 3].forEach(function(n){
            clasificacionNueva['disciplina' + n] = $('#disciplina' + n).val();
            clasificacionNueva['subdisciplina' + n] = $('#subdisciplina' + n).val();
        });
        var actualesEn = class_av.pc_subdisciplinas_ingles_de_registro(clasificacionNueva);
        var keywordsBase = Object.prototype.hasOwnProperty.call(articulo, 'keyword')
            ? articulo.keyword : registroServidor.keyword;
        articulo.keyword = JSON.stringify(class_av.pc_fusionar_subdisciplinas(
            keywordsBase, anterioresEn, actualesEn
        ));
        return {articulo: articulo, subdisciplinas: actuales, subdisciplinasEn: actualesEn};
    },
    data_update_article: function(){
        var data = {};
        var data_int = [];
        var columns = ['sistema'];
        $.each(class_av.var.documentoJSON, function(i,val){
            var obj = {};
			var obj2 = {};
            var objDes = {};
            var arrArt = [];
            var objRes = {};
            var arrURL = [];
			var arrURL2 = [];
            var arrDisc = [];
            var arrSubdisc = [];
           
            obj['sistema'] = class_av.var.sistema;
            var titulo = $('#titulo').val();
            //var idioma = $('#idioma').val();
            var idioma = $('#idiomaDocumento').val().join(', ').charAt(0).toUpperCase() + $('#idiomaDocumento').val().join(', ').toLowerCase().slice(1);
            titulo = class_av.limpia(titulo);
            if(titulo){
                obj['articulo'] = titulo;
                obj['idioma'] = idioma;
            }
            
            var titulo2 = $('#titulo2').val();
            var idioma2 = $('#idioma2').val();
            titulo2 = class_av.limpia(titulo2);
            if(titulo2){
                idioma2 = class_av.cons.idiomas[idioma2];
                arrArt.push({a: titulo2, y: idioma2});
            }
            
            var titulo3 = $('#titulo3').val();
            var idioma3 = $('#idioma3').val();
            titulo3 = class_av.limpia(titulo3);
            if(titulo3){
                idioma3 = class_av.cons.idiomas[idioma3];
                arrArt.push({a: titulo3, y: idioma3});
            }
            
            var objResumenes = {};
            var idiomaResumen = null;
            if(cons.rol.val == 'Editor' || cons.rol.val == 'Analista'){
                var resumen_esp = $('#resumen_esp').val();
                var resumen_ing = $('#resumen_ing').val();
                var resumen_por = $('#resumen_por').val();
                var resumen_otro = $('#resumen_otro').val();
                resumen_esp = class_av.limpia(resumen_esp);
                resumen_ing = class_av.limpia(resumen_ing);
                resumen_por = class_av.limpia(resumen_por);
                resumen_otro = class_av.limpia(resumen_otro);
                if(resumen_esp){
                    objResumenes['a'] = resumen_esp;
                    idiomaResumen = 'Español';
                }
                if(resumen_ing){
                    objResumenes['i'] = resumen_ing;
                    if(idiomaResumen == null){
                        idiomaResumen = 'Inglés';
                    }else{
                        idiomaResumen = idiomaResumen + ', inglés';
                    }
                }
                if(resumen_por){
                    objResumenes['p'] = resumen_por;
                    if(idiomaResumen == null){
                        idiomaResumen = 'Portugués';
                    }else{
                        idiomaResumen = idiomaResumen + ', portugués';
                    }
                }
                if(resumen_otro){
                    objResumenes['o'] = resumen_otro;
                    if(idiomaResumen == null){
                        idiomaResumen = 'Otro';
                    }else{
                        idiomaResumen = idiomaResumen + ', otro';
                    }
                }
                if (Object.keys(objResumenes).length > 0) {
                    obj['resumen'] = JSON.stringify(objResumenes);
                    obj['idiomaResumen'] = idiomaResumen;
                }else{
                    obj['resumen'] = null;
                    obj['idiomaResumen'] = null;
                }
            }
            
            if(arrArt.length > 0){
                obj['articuloIdiomas'] = JSON.stringify(arrArt);
            }else{
                obj['articuloIdiomas'] = null;
            }
            
            var tipo_documento = $('#tipo_documento').val();
            obj['documento'] = JSON.stringify({a: tipo_documento});
            
            var disciplina1 = $('#disciplina1').val();
            disciplina1 = class_av.limpia(disciplina1);
            var busca_idx1 = -1;
            if(disciplina1){
                arrDisc.push(disciplina1);
                //Busca la correspondiente en inglés
                busca_idx1 = class_av.var.catalogos['disciplina'].indexOf(disciplina1);
            }
            
            var disciplina2 = $('#disciplina2').val();
            disciplina2 = class_av.limpia(disciplina2);
            var busca_idx2 = -1;
            if(disciplina2){
                arrDisc.push(disciplina2);
                busca_idx2 = class_av.var.catalogos['disciplina'].indexOf(disciplina2);
            }
            
            var disciplina3 = $('#disciplina3').val();
            disciplina3 = class_av.limpia(disciplina3);
            var busca_idx3 = -1;
            if(disciplina3){
                arrDisc.push(disciplina3);
                busca_idx3 = class_av.var.catalogos['disciplina'].indexOf(disciplina3);
            }
            
            obj['disciplinas'] = JSON.stringify(arrDisc);
            
            var subdisciplina1 = $('#subdisciplina1').val();
            subdisciplina1 = class_av.limpia(subdisciplina1);
            if(subdisciplina1){
                arrSubdisc.push(subdisciplina1);
            }
            
            var subdisciplina2 = $('#subdisciplina2').val();
            subdisciplina2 = class_av.limpia(subdisciplina2);
            if(subdisciplina2){
                arrSubdisc.push(subdisciplina2);
            }
            
            var subdisciplina3 = $('#subdisciplina3').val();
            subdisciplina3 = class_av.limpia(subdisciplina3);
            if(subdisciplina3){
                arrSubdisc.push(subdisciplina3);
            }
            
            obj['subdisciplinas'] = JSON.stringify(arrSubdisc);

            /*
             * Compatibilidad con captura manual completa mientras el nuevo flujo
             * PC está oculto. Antes de separar secciones, palabraClave/keyword se
             * guardaban junto con Artículo. Conservamos exactamente ese efecto
             * sólo para estos registros y SIN escribir estatusPC/asignadoPC.
             */
            if(class_av.es_captura_manual_pc_legacy(class_av.var.documentoJSON[0])){
                var palabrasLegacy = [];
                $('.esp.palabra_clave.badge-warning').each(function(){
                    var palabra = class_av.pc_termino_para_guardar(this);
                    palabrasLegacy.push(palabra);
                });

                var keywordsLegacy = [];
                $('.keyword.palabra_clave.badge-warning').each(function(){
                    var palabra = class_av.pc_termino_para_guardar(this);
                    keywordsLegacy.push(palabra);
                });

                // Las sugerencias elegidas ya son óvalos verdes .badge-warning,
                // y están incluidas arriba sin duplicarlas.
                palabrasLegacy = [...new Set(palabrasLegacy)];
                keywordsLegacy = [...new Set(keywordsLegacy)];
                obj['palabraClave'] = JSON.stringify(palabrasLegacy);
                obj['keyword'] = JSON.stringify(keywordsLegacy);
                // documentoJSON se sincroniza únicamente tras confirmar el guardado.
            }

            var url1 = $('#url1').val();
            var tipourl1 = $('#tipourl1').val();
            
            url1 = class_av.limpia(url1);
            if(url1){
                if(tipourl1 == 'pdf'){
                    arrURL.push({u: url1, y: "Texto completo (Ver PDF)"});
                }
                if(tipourl1 == 'html'){
                    arrURL.push({u: url1, y: "Texto completo (Ver HTML)"});
                }
            }
            
            var url2 = $('#url2').val();
            var tipourl2 = $('#tipourl2').val();
            
            url2 = class_av.limpia(url2);
            if(url2){
                if(tipourl2 == 'pdf'){
                    arrURL.push({u: url2, y: "Texto completo (Ver PDF)"});
                }
                if(tipourl2 == 'html'){
                    arrURL.push({u: url2, y: "Texto completo (Ver HTML)"});
                }
            }
			
			if( $('#tipo_documento').val() == 'Errata' ){
                obj2['sistema'] = class_av.var.selectedData[0].id;
                obj2['sistemaErrata'] = class_av.var.sistema;
                obj2['notaGeneral'] = $('#nota_general').val();
                
                obj['sistemaErrata'] = class_av.var.selectedData[0].id;
                if( class_av.var.selectedData[0].url1 !== '' && class_av.var.selectedData[0].url1 !== null){
                    
                    arrURL2.push({u: class_av.var.selectedData[0].url1, y: class_av.var.selectedData[0].tipo1});
                    
                    if( class_av.var.selectedData[0].tipo1.indexOf('PDF') !== -1 ){
                        arrURL.push({u: class_av.var.selectedData[0].url1, y: "Texto completo (Ver original PDF)"});
                    }else{
                        arrURL.push({u: class_av.var.selectedData[0].url1, y: "Texto completo (Ver original HTML)"});
                    }
                }
                if( class_av.var.selectedData[0].url2 !== '' && class_av.var.selectedData[0].url2 !== null){
                    
                    arrURL2.push({u: class_av.var.selectedData[0].url2, y: class_av.var.selectedData[0].tipo2});
                    
                    if( class_av.var.selectedData[0].tipo2.indexOf('PDF') !== -1 ){
                        arrURL.push({u: class_av.var.selectedData[0].url2, y: "Texto completo (Ver original PDF)"});
                    }else{
                        arrURL.push({u: class_av.var.selectedData[0].url2, y: "Texto completo (Ver original HTML)"});
                    }
                }
                
                if(url1){
                    if(tipourl1 == 'pdf'){
                        arrURL2.push({u: url1, y: "Texto completo (Fe de erratas PDF)"});
                    }
                    if(tipourl1 == 'html'){
                        arrURL2.push({u: url1, y: "Texto completo (Fe de erratas HTML)"});
                    }
                }
                
                if(url2){
                    if(tipourl2 == 'pdf'){
                        arrURL2.push({u: url2, y: "Texto completo (Fe de erratas PDF)"});
                    }
                    if(tipourl2 == 'html'){
                        arrURL2.push({u: url2, y: "Texto completo (Fe de erratas HTML)"});
                    }
                }
                
                obj2['url'] = JSON.stringify(arrURL2);
                data_int.push(obj2);
            }else{
                if(class_av.var.documentoJSON[0].articulo == 'Errata'){
                    obj2['sistema'] = class_av.var.documentoJSON[0].sistemaErrata;
                    obj2['sistemaErrata'] = null;
                    obj2['notaGeneral'] = null;
                    obj2['url'] = 'errata';
                    obj['sistemaErrata'] = null;
                    
                    data_int.push(obj2);
                }
            }
			
			if( $('#tipo_documento').val() == 'Documento retractado' ){
                obj['notaGeneral'] = $('#nota_general').val();
            }else{
                obj['notaGeneral'] = null;
            }
            
            obj['url'] = JSON.stringify(arrURL);
            // Palabras clave se guardan exclusivamente desde data_update_pc().
            obj['estatus'] = 'R';
            
            data_int.push(obj);
        });
        
        data['tabla'] = 'article';
        data['where'] = columns;
        data['data'] = data_int;
        return data;
    },
    data_update_pc: function(){
        var data = {};
        var data_int = [];
        var columns = ['sistema'];
        $.each(class_av.var.documentoJSON, function(i,val){
            var obj = {};
            var objDes = {};
            var arrArt = [];
            var objRes = {};
            var arrURL = [];
            var arrDisc = [];
            var arrSubdisc = [];
           
            obj['sistema'] = class_av.var.sistema;
            
            if(cons.pal_cla.val == "1"){
                var arr_palabras_clave = [];
                $('.esp.palabra_clave.badge-warning').each(function() {
                    var palabra = class_av.pc_termino_para_guardar(this);
                    arr_palabras_clave.push(palabra);
                });
                
                var arr_keywords = [];
                $('.keyword.palabra_clave.badge-warning').each(function() {
                    var palabra = class_av.pc_termino_para_guardar(this);
                    arr_keywords.push(palabra);
                });
                
                // Las sugerencias extraídas son botones verde .badge-warning,
                // por lo que las dos consultas anteriores ya las incluyen.
                arr_palabras_clave = [...new Set(arr_palabras_clave)];
                arr_keywords = [...new Set(arr_keywords)];

                // Los términos de la clasificación se almacenan por detrás:
                // no aparecen en los chips, no cuentan para el límite de 10
                // y tampoco sirven como selección explícita para completar PC.
                var subdisciplinasOcultas = class_av.pc_subdisciplinas_de_registro(
                    class_av.var.documentoJSON[0] || {}
                );
                obj['palabraClave'] = JSON.stringify(
                    class_av.pc_fusionar_subdisciplinas(
                        arr_palabras_clave, [], subdisciplinasOcultas
                    )
                );
                var subdisciplinasOcultasEn = class_av.pc_subdisciplinas_ingles_de_registro(
                    class_av.var.documentoJSON[0] || {}
                );
                obj['keyword'] = JSON.stringify(
                    class_av.pc_fusionar_subdisciplinas(
                        arr_keywords, [], subdisciplinasOcultasEn
                    )
                );
                // No alteramos documentoJSON hasta que el servidor confirme el guardado.
            }
            
            obj['estatusPC'] = 'R';
            
            data_int.push(obj);
        });
        
        data['tabla'] = 'article';
        data['where'] = columns;
        data['data'] = data_int;
        return data;
    },

    /*
     * Firma de palabras efectivamente almacenadas. Comparación sin depender
     * del orden, con grafías intactas (NFC); incluye sustituciones manuales.
     */
    pc_firma_palabras: function(palabras, keywords){
        var prepara = function(valor){
            if(typeof valor === 'string'){
                try{ valor = JSON.parse(valor); }catch(e){ valor = []; }
            }
            if(!Array.isArray(valor)) valor = [];
            return [...new Set(valor.map(function(t){
                return String(t == null ? '' : t).trim().normalize('NFC');
            }).filter(function(t){ return t !== ''; }))].sort();
        };
        return JSON.stringify({esp:prepara(palabras), eng:prepara(keywords)});
    },
    pc_firma_actual: function(){
        var datos = class_av.data_update_pc();
        var registro = (datos && datos.data && datos.data[0]) || {};
        return class_av.pc_firma_palabras(registro.palabraClave, registro.keyword);
    },
    pc_cantidad_seleccionada: function(idioma){
        // Cuenta SOLO las selecciones de la interfaz: nunca las subdisciplinas
        // insertadas silenciosamente, aunque el total persistido sea > 10.
        var selector = (idioma === 'eng')
            ? '.keyword.palabra_clave.badge-warning'
            : '.esp.palabra_clave.badge-warning';
        var vistos = {};
        $(selector).each(function(){
            var palabra = $(this).find('.pc-chip-text').first().text().trim();
            if(!palabra){
                // Compatibilidad con los chips antiguos sin pc-chip-text.
                var $copia = $(this).clone();
                $copia.find('span, div, i').remove();
                palabra = $copia.text().trim();
            }
            var llave = class_av.pc_clave_literal(palabra);
            if(llave) vistos[llave] = true;
        });
        return Object.keys(vistos).length;
    },
    /*
     * Comprueba en PostgreSQL, vía el endpoint de documento, lo guardado.
     * Ni el HTTP 200 ni el estatusPC=R bastan por sí solos para demostrarlo.
     */
    pc_verifica_guardado: function(sistema, firmaEsperada, exigirRevision){
        var dfd = $.Deferred();
        var ruta = '/datos/documento/' + encodeURIComponent(sistema) + '?pc_verificar=' + Date.now();
        class_utils.getResource(ruta)
            .done(function(datos){
                var registro = Array.isArray(datos) ? datos[0] : null;
                if(!registro || typeof registro !== 'object'){
                    dfd.reject('No fue posible comprobar los datos del artículo almacenados en el servidor.');
                    return;
                }
                var firmaServidor = class_av.pc_firma_palabras(registro.palabraClave, registro.keyword);
                if(firmaServidor !== firmaEsperada){
                    dfd.reject('Las palabras seleccionadas todavía no coinciden con las guardadas en el servidor. Pulse Guardar palabras clave y vuelva a intentarlo.');
                    return;
                }
                if(exigirRevision && String(registro.estatusPC || '').toUpperCase() !== 'R'){
                    dfd.reject('La revisión de palabras clave todavía no está registrada como guardada (estatus PC en revisión).');
                    return;
                }
                dfd.resolve(registro);
            })
            .fail(function(){
                dfd.reject('No fue posible verificar el guardado en el servidor. No se completará el análisis para evitar perder información.');
            });
        return dfd.promise();
    },
    pc_valida_para_completar: function(){
        if(class_av.var.pc_guardando){
            return 'El guardado de palabras clave aún no termina. Espere la confirmación.';
        }
        // Al menos una palabra clave española seleccionada. Las keywords en
        // inglés son opcionales; no sustituimos el vocabulario principal por ellas.
        if(class_av.pc_cantidad_seleccionada('esp') === 0){
            return 'Para completar el análisis debe <b>seleccionar al menos una palabra clave</b>.';
        }
        if(class_av.var.cambios_pc ||
           String((class_av.var.documentoJSON[0] || {}).estatusPC || '').toUpperCase() !== 'R'){
            return 'Para completar el análisis debe <b>Guardar palabras clave</b> después de realizar sus selecciones.';
        }
        return '';
    },
    data_update_instituciones: function(){
        var data = {};
        var data_int = [];
        var data_corp = [];
        var error = '';
        var confirma_i = '';
        var revisa_duplicado = [];
        
        $.each(class_av.var.institucionesJSON, function(i,val){
            var obj = {};
            var obj_corp = {};
           
            if(class_av.var.selectedData == ''){
                obj['sistema'] = class_av.var.sistema;
            }else{
                obj['sistema'] = class_av.var.selectedData[0].id;
            }
            obj['id'] = parseInt(val.id);
            
            var pais = $('#pais-'+val.id).val();
            pais = class_av.limpia(pais);
            val.pais = null;
            if(pais){
                obj['pais'] = pais;
                val.pais = pais;
            }else{
                error = 'Falta <b>País</b> de Institución ' + (i+1);
                return false;
            }
            
            var ciudad = $('#ciudad-'+val.id).val();
            ciudad = class_av.limpia(ciudad);
            val.ciudad = null;
            if(ciudad){
                obj['ciudad'] = ciudad;
                val.ciudad = ciudad;
            }
            
            var dependencia = $('#dependencia-'+val.id).val();
            dependencia = class_av.limpia(dependencia);
            val.dependencia = null;
            if(dependencia){
                obj['dependencia'] = dependencia;
                val.dependencia = dependencia;
            }
            
            var institucion = $('#institucion-'+val.id).val();
            institucion = class_av.limpia(institucion);
            val.institucion = null;
            if(institucion){
                if( 
                    institucion.toLowerCase().indexOf('departamento') !== -1 ||
                    institucion.toLowerCase().indexOf('facultad') !== -1 ||
                    institucion.toLowerCase().indexOf('. ') !== -1 ||
                    institucion.toLowerCase().indexOf(', '+pais.toLowerCase()) !== -1
                ){
                    if(confirma_i == ''){
                        confirma_i = 'Al parecer el campo contiene información adicional<br>Confirma que estas Instituciones son correctas:';
                    }
                    confirma_i += '<br>('+(i+1)+') <b>' + institucion + '</b>';
                    error == 'corregir';
                }
                
                obj['institucion'] = institucion;
                val.institucion = institucion;
            }else{
                error = 'Falta nombre de <b>Institución</b> ' + (i+1);
                return false;
            }
            
            
            
            data_int.push(obj);
            
            obj_corp = JSON.parse(JSON.stringify(obj));
            delete obj_corp.ciudad;
            data_corp.push(obj_corp);
            
            if( revisa_duplicado.indexOf(obj.pais + '-' + obj.ciudad + '-' + obj.institucion + '-' + obj.dependencia) == -1 ){
                revisa_duplicado.push(obj.pais + '-' + obj.ciudad + '-' + obj.institucion + '-' + obj.dependencia);
            }else{
                error = 'Existen <b>Instituciones</b> duplicadas<br>Mantenga sólo un registro y elimine las demás';
                return false;
            }
        });
        
        if(error !== ''){
            if(error !== 'corregir'){
                return error;
            }
        }
        
        data['corporativo'] = class_av.var.corporativo;
        data['tabla_autores'] = 'author';
        data['tabla_instituciones'] = 'institution';
        data['tabla_corporativo'] = 'author_coorp';
        data['where'] = ['sistema', 'id'];
        data['where_delete'] = ['sistema'];
        data['data_instituciones'] = data_int;
        data['data_corporativo'] = data_corp;
        
        //Sólo actualiza ids de instituciones
        var arrAutores = [];
        $.each(class_av.var.autoresJSON, function(i,val){
            var objAutores = {};
            objAutores['id'] = val.id;
            objAutores['sistema'] = val.sistema;
            objAutores['institucionId'] = val.institucionId;
            arrAutores.push(objAutores);
        });
        data['data_autores'] = arrAutores;
        if(class_av.var.selectedData == ''){
            data['sistema'] = class_av.var.sistema;
        }else{
            data['sistema'] = class_av.var.selectedData[0].id;
        }
        
        return {data: data, confirma: confirma_i};
    },
    data_update_autores: function(revisa = false){
        var data = {};
        var data_int = [];
        var error = '';
        var confirma_i = '';
        
        $.each(class_av.var.autoresJSON, function(i,val){
            var obj = {};
           
            if(class_av.var.selectedData == ''){
                obj['sistema'] = class_av.var.sistema;
            }else{
                obj['sistema'] = class_av.var.selectedData[0].id;
            }
            obj['id'] = parseInt(val.id);
            obj['email'] = val.email;
            
            var orcid = $('#orcid-'+val.id).val();
            orcid = class_av.limpia(orcid);
            val.ciudad = null;
            if(orcid){
                if(revisa){
                    var er_orcid = /^[0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9]-[0-9][0-9][0-9][0-9]-[0-9][0-9][0-9]([0-9]|X)/;
                    if( !er_orcid.test(orcid) ){
                        error = 'Error en <b>ORCID</b> ' + (i+1);
                        return false;
                    }
                }
                obj['orcid'] = orcid;
                val.orcid = orcid;
            }
            
            var nombre = $('#nombre-'+val.id).val();
            nombre = class_av.limpia(nombre);
            val.nombre = null;
            if(nombre){
                if(revisa){
                    if( 
                        nombre.toLowerCase().indexOf('-') !== -1
                    ){
                        if(confirma_i == ''){
                            confirma_i = 'Se encontraron guiones "-", confirma que estos Nombres son correctos:';
                        }
                        confirma_i += '<br>('+(i+1)+') <b>' + nombre + '</b>';
                        error == 'corregir';
                    }
                }
                
                obj['nombre'] = nombre;
                val.nombre = nombre;
            }else{
                if(revisa){
                    error = 'Falta nombre de <b>Autor</b> ' + (i+1);
                    return false;
                }
            }
            
            var institucion = $('#a-institucion-'+val.id).val();
            institucion = class_av.limpia(institucion);
            val.institucionId = null;
            if(institucion){
                obj['institucionId'] = institucion;
                val.institucionId = institucion;
            }
            
            data_int.push(obj);
        });
        
        if(error !== ''){
            if(error !== 'corregir'){
                return error;
            }
        }
        
        data['tabla_autores'] = 'author';
        data['where'] = ['sistema', 'id'];
        data['where_delete'] = ['sistema'];
        data['data_autores'] = data_int;
        if(class_av.var.selectedData == ''){
            data['sistema'] = class_av.var.sistema;
        }else{
            data['sistema'] = class_av.var.selectedData[0].id;
        }
        return {data: data, confirma: confirma_i};
    },
    reset_autores: function(){
        $('#div-autores').html('');
        class_av.var.a_opciones_instituciones = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
        $.each(class_av.var.institucionesJSON, function(i,val){
            var op_institucion = val.institucion;
            if(val.dependencia !== undefined && val.dependencia !== null && val.dependencia !== ''){
                op_institucion = op_institucion + ' - ' + val.dependencia;
            }
            class_av.var.a_opciones_instituciones += class_av.cons.option.replace('<valor>', val.id).replace('<opcion>', op_institucion);
        });

        $.each(class_av.var.autoresJSON, function(i,val){
            var html_autor = class_av.var.html_autor.replaceAll('<id>', val.id);
            var institucion = null;
            $('#div-autores').append(html_autor);
            $('#a-institucion-'+val.id).html(class_av.var.a_opciones_instituciones);
            $('#a-institucion-'+val.id).select2({ tags: false, placeholder: "Seleccione una institución", allowClear: true});
            $('#select2-a-institucion-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
            class_av.tooltip_seguro('.select2-container:visible');
            if(val['institucionId'] !== null){
                institucion = class_utils.find_prop(class_av.var.institucionesJSON, 'id',val['institucionId'])['institucion'];
                $('#a-institucion-'+val.id).val(val['institucionId']).trigger('change');
            }
            $('#a-institucion-'+val.id).on('change', function(){
                class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
            });
            $('#nombre-'+val.id).val(val.nombre);
            $('#orcid-'+val.id).val(val.orcid);
            class_av.tooltip_seguro('#nombre-'+val.id);
            class_av.tooltip_seguro('#orcid-'+val.id);

            class_av.orcid_por_nombre(val.nombre, institucion, val.orcid, '#check-nombre-'+val.id, '#nombre-'+val.id);
            if(val.nombre !== null){
                var nombre = val.nombre.split(',');
                if(nombre[1]){
                    nombre = nombre[1] + ' ' + nombre[0];
                }
                class_av.busca_en_pdf(class_av.var.texto_pdf, nombre, '#check-nombre-pdf-'+val.id, '#nombre-'+val.id);
                class_av.biblat_por_nombre(val.nombre, institucion, '#check-nombre-bib-'+val.id, '#nombre-'+val.id);
                class_av.nombre_por_orcid(val.orcid, val.nombre, institucion, '#check-orcid-'+val.id, '#orcid-'+val.id);
            }
        });

        $('#accordionAutores').html('Autores');
        $('#accordionAutores').prop('href', '#autores');
        class_av.evento_borra_autor();
        class_av.change_nombre();
        class_av.change_orcid();
    },
    cambio_estatus: function(sistema, estatus){
        var articulo = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
        if(articulo) articulo.estatus = estatus;
        class_av.refresca_estado_registro(sistema);
    },
    cambio_estatus_pc: function(sistema, estatus){
        var articulo = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
        if(articulo) articulo.estatusPC = estatus;
        class_av.refresca_estado_registro(sistema);
    },
    cambios_sin_guardar: function(evento = null, elemento = null, alcance = 'todo'){
        if(class_av.var.solo_lectura === true){
            class_av.var.cambios_documento = false;
            class_av.var.cambios_pc = false;
            class_av.var.cambios_institucion = false;
            class_av.var.cambios_autor = false;
            return false;
        }

        var pendientes = [];
        var pcFormaParteDelGuardadoNormal = class_av.es_captura_manual_pc_legacy(
            class_av.var.documentoJSON && class_av.var.documentoJSON.length ? class_av.var.documentoJSON[0] : {}
        );
        if(class_av.var.cambios_documento) pendientes.push('Artículo');
        if((alcance !== 'normal' || pcFormaParteDelGuardadoNormal) && class_av.var.cambios_pc) pendientes.push('Palabras clave');
        if(class_av.var.cambios_institucion) pendientes.push('Instituciones');
        if(class_av.var.cambios_autor) pendientes.push('Autores');
        if(!pendientes.length) return false;

        $.confirm({
            title: '',
            content: 'Existen cambios sin guardar en <b>'+pendientes.join(', ')+'</b>',
            buttons: {
                cancelar: {
                    text: 'Descartar Cambios',
                    action: function(){
                        if(alcance !== 'normal' || pcFormaParteDelGuardadoNormal) class_av.var.cambios_pc = false;
                        class_av.var.cambios_documento = false;
                        class_av.var.cambios_institucion = false;
                        class_av.var.cambios_autor = false;
                        if(evento == 'sistema') $(elemento).click();
                    }
                },
                aceptar: {text:'Regresar', btnClass:'btn-warning', action:function(){ return true; }}
            }
        });
        return true;
    },
    mensaje:function(texto, fn=null){
        $.confirm({
                title: '',
                content: texto,
                buttons: {
                    aceptar: {
                            text: 'Aceptar',
                            btnClass: 'btn-warning',
                            action: function(){
                                if(fn !== null){
                                    fn();
                                }else{
                                    return true;
                                }
                            }
                    }
                }
            });
    },
    prompt: function(id, idioma, arr_sustituye){
        var id_s = id.split('-').slice(2).join('-')+'-sustituye';
        id = id.split('-')[1];
        $.confirm({
            title: '',
            content: '' +
            '<form action="" class="formName">' +
            '<div class="form-group">' +
            'Asignar un término más adecuado para<br><b>' +id+ '</b>:<br><br>' +
            '<div id="sugerencias" style="display:none">' +
            'Palabras sugeridas por analistas' +
            '<br><select class="name-s form-control" name="palabra_sugerida_sel" id="palabra_sugerida_sel" style="width:100%" width="100%"></select>' +
            '<br><br>Otras palabras clave<br>'+
            '</div>' +
            '<select class="name form-control" name="palabra_clave_sel" id="palabra_clave_sel" style="width:100%" width="100%" >' +
            '</select>' +
            '</div>' +
            '</form>',
            buttons: {
                cancelar: {
                    text: 'Restablecer',
                    //btnClass: 'btn-red',
                    action: function(){
                        $('#'+id_s).html('');
                    }
                },
                formSubmit: {
                    text: 'Enviar',
                    btnClass: 'btn-warning',
                    action: function () {
                        var name = this.$content.find('.name').val();
                        var name_s = this.$content.find('.name-s').val();
                        var name_ant = '';
                        if((!name || name == id) && (!name_s || name_s == id)){
                            $.alert('No es una palabra válida');
                            return false;
                        }else{
                            if(!name){
                                name = name_s;
                            }
                            
                            name = name.trim();
                            
                            var duplicada = false;
                            var clase = '.esp.palabra_clave';
                            var var_palabras_clave = class_av.var.palabras_clave_n;
                            var catalogo_palabras = class_av.var.palabras_clave0;

                            if(idioma == 'eng'){
                                clase = '.keyword.palabra_clave';
                                var_palabras_clave = class_av.var.keywords_n;
                                catalogo_palabras = class_av.var.keywords0;
                            }
                            
                            var sustituye = undefined;
                            //Revisa si existe una palabra más apropiada
                            /*var sustituye = class_utils.find_prop(arr_sustituye, 'palabra', name);
                            if(sustituye !== undefined){
                                name_ant = name;
                                name = sustituye.palabra_adecuada;    
                            }*/

                            $(clase).each(function() {
                                var palabra = $(this).html();
                                var palabra1 = palabra.split('<span')[0].trim();
                                var palabra2 = palabra.split('<br>');

                                if( palabra2[2] !== undefined){
                                    palabra2 = palabra2[2].split('<span')[0].trim();
                                }

                                if(palabra1 == name || palabra2 == name || var_palabras_clave.indexOf(name) !== -1){
                                    duplicada = true;
                                    return true;
                                }
                            });
                            
                            if(duplicada){
                                if(sustituye !== undefined){
                                    class_av.mensaje('Se encontró una palabra que fue considerada más adecuada: <b>'+name+'</b><br><br>Esta palabra ya se encuentra en las opciones para seleccionar');
                                }else{
                                    class_av.mensaje('La palabra ya se encuentra en las opciones para seleccionar');
                                }
                                return false;
                            }else{
                                var infoNum = class_av.catalogo_pc_buscar(name, idioma);
                                var num = infoNum ? Number(infoNum.num || 0) : 0;
                                $('#'+id_s).html(class_av.cons.palabra_clave_sustituye.replaceAll('<palabra>', name).replaceAll('<num>', num));
                                if(sustituye !== undefined){
                                    class_av.mensaje('Se encontró una palabra que fue considerada más adecuada:<br><br>\n\
                                                        <b>'+id+'</b> no será sustituida por <b>' + name_ant +'</b><br><br>\n\
                                                        <b>'+id+'</b> será sustituida por <b>' + name +'</b>');
                                }else{
                                    class_av.mensaje('<b>'+id+'</b> será sustituida por <b>'+name+'</b>');
                                }
                            }
                        }
                    }
                },
            },
            onContentReady: function () {
                var adecuadas = class_utils.filter_prop(class_av.var.palabras_sustituye, 'palabra', id);
                var data = [{id:'', text:''}];
                $.each(adecuadas, function(i, val){
                    data.push({
                       id: val.palabra_adecuada,
                       text: val.palabra_adecuada
                    });
                });
                
                if(data.length > 1){
                    
                    $("#sugerencias").show();
                    $("#palabra_sugerida_sel").select2({
                        allowClear: true,
                        placeholder: "Selecciona una palabra sugerida",
                        data: data
                    });
                }
                
                var inicia_sel = function(){
                        $("#palabra_clave_sel").select2({
                        tags: true,
                        allowClear: true,
                        placeholder: "Selecciona o escribe otra palabra clave",
                        ajax: class_av.catalogo_pc_select2_ajax(idioma),
                        language: {
                                    inputTooShort: function () {
                                    return "";
                                    }
                                },
                        minimumInputLength: 2,
                        templateResult: formatRepo,
                        });
                    };
                
                function formatRepo (repo) {
                    if (repo.loading) {
                      return repo.text;
                    }
                    
                    var $container = $(
                        "<div class='select2-result-repository__title'>" + repo.text + ' <span class="badge">' + ((repo.num == undefined)?0:repo.num) + '</span></div>'
                    );

                    return $container;
                  };
                  
                 inicia_sel();
                 
                $('#palabra_sugerida_sel').on('select2:select', function(){
                    $('#palabra_clave_sel').val(null).trigger('change.select2'); // Limpiar el valor seleccionado
                    $('#palabra_clave_sel').html('');
                    $('#palabra_clave_sel').select2({
                        data: [] // Opcional: vaciar datos internos si es necesario
                    });
                    $('#palabra_clave_sel').off('select2:select');
                    $('#palabra_clave_sel').select2('destroy').select2();
                    inicia_sel();
                    $('#palabra_clave_sel').on('select2:select', function(){
                            $('#palabra_sugerida_sel').val(null).trigger('change.select2');
                    });
                 });
                 
                $('#palabra_clave_sel').on('select2:select', function(){
                    $('#palabra_sugerida_sel').val(null).trigger('change.select2');
                 });
                
                  /*
                  function formatRepoSelection (repo) {
                    return repo.valor;
                  }*/
                  
                  $('.jconfirm').css('z-index',0);
                
                // bind to events
                var jc = this;
                this.$content.find('form').on('submit', function (e) {
                    // if the user submits the form by pressing enter in the field.
                    e.preventDefault();
                    jc.$$formSubmit.trigger('click'); // reference the button and click it
                });
            }
        });
    },
    prompt_n: function(id, idioma, arr_sustituye){
        // No abrir captura en un análisis PC ya finalizado.
        if(class_av.var.solo_lectura || class_av.pc_palabras_completadas()) return false;
        var agregar = (idioma == 'eng') ? 'Agregar keyword:' : 'Agregar palabra clave:';

        $.confirm({
            title: '',
            content: '' +
            '<form action="" class="formName">' +
            '<div class="form-group">' +
            agregar +
            '<br><select class="name form-control" name="palabra_clave_sel" id="palabra_clave_sel" style="width:100%" width="100%" required>' +
            '</select>' +
            '</div>' +
            '</form>',
            buttons: {
                cancelar: {
                    text: 'Cancelar',
                    action: function(){}
                },
                formSubmit: {
                    text: 'Agregar',
                    btnClass: 'btn-warning',
                    action: function () {
                        var name = String(this.$content.find('.name').val() || '').trim();
                        var clase = (idioma == 'eng') ? '.keyword.palabra_clave' : '.esp.palabra_clave';
                        var var_palabras_clave = (idioma == 'eng') ? class_av.var.keywords_n : class_av.var.palabras_clave_n;
                        // Para AGREGAR, "Ciberseguridad" y "ciberseguridad" son opciones
                        // diferentes. No normalizar a minúsculas ni eliminar acentos.
                        var llave = class_av.pc_clave_literal(name);

                        if(!llave){
                            $.alert('No es una palabra válida');
                            return false;
                        }

                        var $existente = $();
                        $(clase).each(function(){
                            var termino = String($(this).attr('data-pc-term') || '').trim();
                            if(!termino){
                                termino = $(this).html().split('<span')[0].trim();
                            }
                            if(class_av.pc_clave_literal(termino) === llave){
                                $existente = $(this);
                                return false;
                            }
                        });

                        if($existente.length){
                            // Ya está visible: seleccionarla (si no lo estaba) y destacarla.
                            // No agregar un chip duplicado ni enviar mensaje de duplicado.
                            if(!$existente.hasClass('badge-warning')){
                                $existente.trigger('click');
                            }
                            class_av.pc_resaltar_opcion($existente);
                            return true;
                        }

                        // También revisar los términos ocultos del desplegable del mismo idioma.
                        var selectorSugerencias = (idioma === 'eng')
                            ? '#keywords_catalogo .pc-sugerencia-opcion, #otras_keywords .pc-sugerencia-opcion'
                            : '#palabras_catalogo .pc-sugerencia-opcion, #otras_palabras .pc-sugerencia-opcion';
                        var $oculta = $();
                        $(selectorSugerencias).each(function(){
                            if(class_av.pc_clave_literal($(this).attr('data-pc-term')) === llave){
                                $oculta = $(this);
                                return false;
                            }
                        });
                        if($oculta.length){
                            // Usa exactamente el evento existente: extrae la sugerencia,
                            // la coloca en el área verde y la selecciona si hay cupo.
                            $oculta.attr('data-pc-forzar-visible', '1').trigger('click');
                            var $convertida = $();
                            $(clase).each(function(){
                                if(class_av.pc_clave_literal($(this).attr('data-pc-term')) === llave){
                                    $convertida = $(this);
                                    return false;
                                }
                            });
                            if($convertida.length){
                                class_av.pc_resaltar_opcion($convertida);
                                if(!$convertida.hasClass('badge-warning')){
                                    class_av.mensaje('La palabra se trasladó a las coincidencias exactas, pero quedó sin seleccionar porque ya se alcanzó el máximo de 10.');
                                }
                                return true;
                            }
                            return false;
                        }

                        // Una entrada nueva conserva exactamente la variante elegida
                        // en Select2 (también en minúsculas o con acentos diferentes).
                        var encontrado = class_av.catalogo_pc_buscar_estricto(name, idioma);
                        var exacta = (encontrado !== undefined);
                        var num = exacta ? Number(encontrado.num || 0) : 0;
                        var terminoMostrar = exacta ? String(encontrado.valor || name).trim() : name;
                        var tipoClase = exacta ? 'pc-exacta' : 'pc-aprox';
                        var claseNueva = (idioma == 'eng') ? 'new_k keyword' : 'new_p esp';
                        var selectorIdioma = (idioma == 'eng') ? '.keyword.palabra_clave' : '.esp.palabra_clave';
                        var maxMensaje = (idioma == 'eng') ? 'El número máximo de keywords son 10' : 'El número máximo de palabras clave son 10';
                        var seleccionadas = $(selectorIdioma + '.badge-warning').length;
                        var seleccionarNueva = (seleccionadas < 10);
                        var estadoClase = seleccionarNueva ? 'badge-warning' : 'badge-secondary';
                        class_av.var.pc_manual_id_seq = Number(class_av.var.pc_manual_id_seq || 0) + 1;
                        var idChip = 'n-' + ((idioma === 'eng') ? 'en-' : 'es-') +
                            class_utils.slug(terminoMostrar) + '-' + class_av.var.pc_manual_id_seq;

                        var html = '<div class="pc-chip-item" data-pc-manual="1" data-pc-num="'+num+'">' +
                                   '<button id="'+idChip+'" class="btn '+claseNueva+' '+estadoClase+' palabra_clave pc-chip '+tipoClase+'" type="button" ' +
                                           'data-pc-term="'+String(terminoMostrar).replace(/"/g, '&quot;')+'" data-pc-tipo="'+(exacta?'exacta':'aprox')+'" data-pc-num="'+num+'">' +
                                       terminoMostrar + ' <span class="badge">'+num+'</span>' +
                                       '<div id="'+idChip+'-sustituye"></div>' +
                                   '</button></div>';

                        var $destino;
                        if(idioma == 'eng'){
                            $destino = exacta ? $('#keywords_catalogo') : $('#otras_keywords');
                        }else{
                            $destino = exacta ? $('#palabras_catalogo') : $('#otras_palabras');
                        }
                        $destino.append(html);

                        var ordenar = function($contenedor){
                            var nodos = $contenedor.children().get();
                            var tieneOrdenFijado = false;
                            var maxOrden = -1;

                            $.each(nodos, function(i,nodo){
                                var orden = $(nodo).attr('data-pc-order');
                                if(orden !== undefined && orden !== null && orden !== ''){
                                    tieneOrdenFijado = true;
                                    maxOrden = Math.max(maxOrden, Number(orden));
                                }
                            });

                            if(!tieneOrdenFijado){
                                nodos.sort(function(a,b){
                                    var na = Number($(a).attr('data-pc-num') || 0);
                                    var nb = Number($(b).attr('data-pc-num') || 0);
                                    if(nb !== na){ return nb - na; }
                                    return String($(a).text() || '').trim().localeCompare(String($(b).text() || '').trim(), 'es', {sensitivity:'base'});
                                });
                                $.each(nodos, function(i,nodo){
                                    $(nodo).attr('data-pc-order', i);
                                    $contenedor.append(nodo);
                                });
                                return;
                            }

                            $.each(nodos, function(i,nodo){
                                var $nodo = $(nodo);
                                var orden = $nodo.attr('data-pc-order');
                                if(orden === undefined || orden === null || orden === ''){
                                    maxOrden += 1;
                                    $nodo.attr('data-pc-order', maxOrden);
                                }
                            });
                            nodos.sort(function(a,b){
                                return Number($(a).attr('data-pc-order') || 0) - Number($(b).attr('data-pc-order') || 0);
                            });
                            $.each(nodos, function(i,nodo){ $contenedor.append(nodo); });
                        };
                        ordenar($destino);

                        var_palabras_clave.push(terminoMostrar);

                        if(idioma == 'eng'){
                            $('#div_keywords_texto, #div_keywords').show();
                            $('#div_keywords_catalogo_interno, #div_otras_keywords_interno').show();
                            class_av.var.count_keywords = $('.keyword.palabra_clave.badge-warning').length;
                        }else{
                            $('#div_palabras_clave_texto, #div_palabras').show();
                            class_av.var.count_palabras_clave = $('.esp.palabra_clave.badge-warning').length;
                        }

                        if(!seleccionarNueva){
                            class_av.mensaje(maxMensaje + '. La palabra se agregó sin seleccionar.');
                        }else{
                            class_av.mensaje('<b>'+ terminoMostrar +'</b> ha sido agregada correctamente');
                        }

                        class_av.var.cambios_pc = true;
                    }
                },
            },
            onContentReady: function () {
                $("#palabra_clave_sel").select2({
                    tags: true,
                    allowClear: true,
                    placeholder: "Selecciona o escribe una palabra clave",
                    ajax: class_av.catalogo_pc_select2_ajax(idioma),
                    language: {
                        inputTooShort: function () { return ""; }
                    },
                    minimumInputLength: 2,
                    templateResult: formatRepo,
                });

                function formatRepo (repo) {
                    if (repo.loading) {
                      return repo.text;
                    }
                    return $(
                        "<div class='select2-result-repository__title'>" + repo.text + ' <span class="badge">' + ((repo.num == undefined)?0:repo.num) + '</span></div>'
                    );
                }

                $('.jconfirm').css('z-index',0);

                var jc = this;
                this.$content.find('form').on('submit', function (e) {
                    e.preventDefault();
                    jc.$$formSubmit.trigger('click');
                });
            }
        });
    },
    revistas_asignadas: function(){
        loading.start();
        $.when(
                class_utils.getResource('/datos/revistas_articulo_by_nombre'),
                class_utils.getResource('/datos/revistas_by_nombre')
        ) 
        .then(function(resp1, resp2){
            var arr1 = [];
            if(resp1[0].length > 0){
                if(resp1[0][0].revistas !== null){
                    arr1 = JSON.parse(resp1[0][0].revistas);
                }
            }
            
            var arr2 = [];
            if(resp2[0].length > 0){
                if(resp2[0][0].revistas !== null){
                    arr2 = JSON.parse(resp2[0][0].revistas);
                }
            }
            
            class_av.var.revistasAsignadas = [...new Set(arr1.concat(arr2).sort())];
            
            var options = "";
            
            options += class_av.cons.option.replace('<opcion>', "").replace("<valor>", "");
            $.each(class_av.var.revistasAsignadas, function(i, val){
                try{
                    options += class_av.cons.option.replace('<opcion>', val).replace("<valor>", val);
                } catch (error) {
                    console.log(error);
                }
            });

            $('#revista_sel').html(options);
            $('#revista_sel').select2({ tags: false, placeholder: "Seleccione una revista", allowClear: true});
            
            options = "";
            options += class_av.cons.option.replace('<opcion>', "").replace("<valor>", "");
            for(var anio_i=(new Date().getFullYear()); anio_i >= 1900; anio_i--){
                options += class_av.cons.option.replace('<opcion>', anio_i).replace("<valor>", anio_i);
            }
            
            $('#anio_rev').html(options);
            $('#anio_rev').select2({ tags: false, placeholder: "Seleccione un año", allowClear: true});
            
            class_av.control_na();
            class_av.var.count_titulos= 0;
            loading.end();
        });
    },
    revista_numeros: function(numeros){
        if(numeros !== ""){
            numeros = numeros.replace('{','').replace('}','').split(',');
            var options = "";
            options += class_av.cons.option.replace('<opcion>', "").replace("<valor>", "");
            $.each(numeros, function(i,val){
                options += class_av.cons.option.replace('<opcion>', val).replace("<valor>", val);
            });
            $('#sel_numero').html(options);
            $('#sel_numero').select2({ tags: true, placeholder: "Seleccione un número", allowClear: true});
            $('#sel_numero').prop('disabled', false);
            $('#sel_numero').on('change', function(){
                if($('#sel_numero').val()!==""){
                    $('#txt_vol').val('');
                    $('#txt_vol').prop('disabled', true);
                    $('#txt_num').val('');
                    $('#txt_num').prop('disabled', true);
                }else{
                    $('#txt_vol').prop('disabled', false);
                    $('#txt_num').prop('disabled', false);
                }
            });
        }else{
            options += class_av.cons.option.replace('<opcion>', "").replace("<valor>", "");
            $('#sel_numero').html(options);
            $('#sel_numero').select2({ tags: true, placeholder: "No existen números", allowClear: true});
            $('#sel_numero').prop('disabled', true);
            $('#txt_vol').val('');
            $('#txt_vol').prop('disabled', false);
            $('#txt_num').val('');
            $('#txt_num').prop('disabled', false);
        }
    },
    data_inserta_article: function(){
        var data = {};
        var data_int = [];
        var columns = ['revista', 'articulo', 'issn', 'paisRevista', 'anioRevista', 'disciplinaRevista', ];
        var revista_sel = $('#revista_sel').val().trim();
        var revista = revista_sel.split('#')[0].trim();
        var datosRevista = class_utils.filter_prop(class_av.var.revistasJSON, 0, revista);
        
       
            var obj = {};
            var objDes = {};
            
            obj['sistema'] = '';
            if(cons.rol.val == 'Editor'){
                obj['usuario'] = 'EDITOR';
            }else{
                obj['usuario'] = 'sesion';
            }
            obj['revista'] = revista;
            obj['articulo'] = $('#titulo_na').val().trim();
            obj['issn'] = (datosRevista.length !== 1)?null:datosRevista[0][5];
            obj['paisRevista'] = (datosRevista.length !== 1)?null:datosRevista[0][6];
            obj['ciudadEditora'] = (datosRevista.length !== 1)?null:datosRevista[0][7];
            obj['institucionEditora'] = (datosRevista.length !== 1)?null:datosRevista[0][8];
            obj['base'] = (datosRevista.length !== 1)?null:datosRevista[0][1];
			obj['disciplinaRevista'] = (datosRevista.length !== 1)?null:datosRevista[0][2];
            
            var anio = revista_sel.split('#')[1].trim();
            obj['anioRevista'] = anio;
            
            var descripcion = revista_sel.split('#')[2].trim();
            
            var v = descripcion.split('V')[1];
            if(v !== null && v !== undefined){
                v = v.split('N')[0];
                v = v.trim();
            }
            if(v == '' || v == 's/v'){
                v = null;
            }

            var n = descripcion.split('N')[1];
            if( n !== null && n !== undefined ){
                n = n.split(' ')[0];
                n = n.trim();
            }
            if(n == '' || n == 's/n'){
                n = null;
            }

            var m = descripcion.split(' Mes:')[1]
            if( m !== null && m !== undefined ){
                m = m.split(' Parte:')[0];
                m = m.trim();
            }
            if(m == '' ){
                m = null;
            }

            var p = descripcion.split(' Parte:')[1];
            if(p !== null && p !== undefined){
                p = p.trim();
            }
            if(p == '' ){
                p = null;
            }
            
            if(v !== null){
                objDes['a'] = 'V'+v;
            }
            if(n !== null){
                objDes['b'] = 'N'+n;
            }
            if(m !== null){
                objDes['c'] = m;
            }
            if(p !== null){
                objDes['d'] = p;
            }
            
            var p_ini = $('#de_p').val().trim();
            var p_fin = $('#a_p').val().trim();
            
            if(p_ini !== ''){
                p_ini = 'P' + p_ini;
            
                if(p_fin !== ''){
                    p_ini = p_ini + '-' + p_fin;
                }
                
                objDes['e'] = p_ini;
            }
            
            obj['descripcionBibliografica'] = JSON.stringify(objDes);
            obj['fechaIngreso'] = (new Date()).getFullYear()+'-'+(((new Date()).getMonth()+1)+'').padStart(2,'0')+'-'+((new Date()).getDate()+'').padStart(2,'0');
        
        data_int.push(obj);
        
        //Recorrido por si se agregaron más títulos
        var num = 1;
        var encontrados = 0;
        //var titulos = [];
        while( encontrados < class_av.var.count_titulos ){
            if($('#titulo_na-'+num)[0] !== undefined){
                //titulos.push( $('#titulo_na-'+num).val());
                var obj2 = {};
                obj2['sistema'] = obj['sistema'];
                obj2['usuario'] = obj['usuario'];
                obj2['revista'] = obj['revista'];
                obj2['articulo'] = $('#titulo_na-'+num).val().trim();
                obj2['issn'] = obj['issn'];
                obj2['paisRevista'] = obj['paisRevista'];
                obj2['ciudadEditora'] = obj['ciudadEditora'];
                obj2['institucionEditora'] = obj['institucionEditora'];
                obj2['anioRevista'] = obj['anioRevista'];
                obj2['base'] = obj['base'];
                obj2['fechaIngreso'] = obj['fechaIngreso'];
				obj2['disciplinaRevista'] = obj['disciplinaRevista'];
                
                var p_ini = $('#de_na-'+num).val().trim();
                var p_fin = $('#a_na-'+num).val().trim();

                if(p_ini !== ''){
                    p_ini = 'P' + p_ini;

                    if(p_fin !== ''){
                        p_ini = p_ini + '-' + p_fin;
                    }
                    var num_des = obj['descripcionBibliografica'].indexOf(':"P');
                    obj2['descripcionBibliografica'] = obj['descripcionBibliografica'].substring(0, num_des+2) + p_ini + '"}';
                }else{
                    obj2['descripcionBibliografica'] = obj['descripcionBibliografica'];
                }
                data_int.push(obj2);
                encontrados++;
            }
            num++;
        }
        
        data['tabla'] = 'article';
        data['where'] = columns;
        data['data'] = data_int;
        return data;
    },
    revisa: function(campos){
        var error = false;
        
        $.each(campos, function(i, val){
            var texto = $(val.e).val();
			if( class_av.var.documentoJSON[0].fechaAsignado !== null || ( class_av.var.documentoJSON[0].fechaAsignado == null && val.e !== '#url1' && val.e !== '#tipourl1') ){
				if( texto == undefined || texto == null ){
					error = val.c;
					return false;
				}else if(Array.isArray(texto)){
                    if(texto.length == 0){
                        error = val.c;
                        return false;
                    }
                }else{
					if(typeof(texto) !== 'object'){
						texto = texto.trim();
						if(texto == ''){
							error = val.c;
							return false;
						}
					}
				}
			}
        });
		
		if( $('#titulo2').val() !== '' ){
            if( $('#idioma2').val() == null ){
                error = 'Idioma de título traducido'
            }
        }
        
        if( $('#titulo3').val() !== '' ){
            if( $('#idioma3').val() == null ){
                error = 'Idioma de título traducido'
            }
        }
		
		if( $('#tipo_documento').val() == 'Errata' ){
            if( $('#sistema_original').text() == '' ){
                error = 'Información de documento original'
            }
        }
        
        if( $('#tipo_documento').val() == 'Errata' || $('#tipo_documento').val() == 'Documento retractado'){
            if( $('#nota_general').val() == '' ){
                error = 'Nota general'
            }
        }
        
        return error;
    },

    /*
     * Validación integral previa a finalizar el análisis normal.
     *
     * No basta con revisar `cambios_sin_guardar()`: un registro puede venir
     * incompleto desde origen y el analista no haber tocado la sección Artículo.
     * En ese caso no existe una bandera de cambios, pero aun así NO debe poder
     * pasar a P/C. Por eso Análisis completo vuelve a validar siempre los campos
     * obligatorios y la consistencia de Instituciones/Autores.
     */
    valida_analisis_normal_completo: function(){
        var resultado = { error: '', confirma: '', seccion: '' };
        var confirmaciones = [];

        /* ARTÍCULO: validación obligatoria aunque no se haya modificado. */
        var campos = [
            {e:'#idiomaDocumento', c:'Idioma(s) del documento'},
            {e:'#titulo', c:'Título'},
            {e:'#idioma', c:'Idioma de título'},
            {e:'#tipo_documento', c:'Tipo de documento'},
            {e:'#disciplina1', c:'Disciplina'}
        ];

        var errorArticulo = class_av.revisa(campos);
        if(typeof(errorArticulo) === 'string'){
            resultado.error = 'Falta: <b>' + errorArticulo + '</b>';
            resultado.seccion = 'articulo';
            return resultado;
        }

        var url1 = String($('#url1').val() || '').trim();
        var url2 = String($('#url2').val() || '').trim();
        var pattern = /^https?:\/\/.+/i;
        if((url1 !== '' && !pattern.test(url1)) || (url2 !== '' && !pattern.test(url2))){
            resultado.error = '<b>URL</b> mal estructurado, debe contener http o https y dominio';
            resultado.seccion = 'articulo';
            return resultado;
        }

        /*
         * INSTITUCIONES: exactamente la misma rutina usada al pulsar
         * Guardar instituciones. No guarda; sólo valida el DOM actual.
         * Verifica país, nombre, duplicados y devuelve sus confirmaciones.
         */
        var instituciones = class_av.data_update_instituciones();
        if(typeof(instituciones) === 'string'){
            resultado.error = instituciones;
            resultado.seccion = 'instituciones';
            return resultado;
        }
        if(instituciones && instituciones.confirma){
            confirmaciones.push(instituciones.confirma);
        }

        /*
         * AUTORES: para autor corporativo no aplica. Para el resto se llama
         * con revisa=true, igual que Guardar autores: nombre obligatorio,
         * ORCID válido y sus advertencias de consistencia.
         */
        if(class_av.var.corporativo == 0){
            var autores = class_av.data_update_autores(true);
            if(typeof(autores) === 'string'){
                resultado.error = autores;
                resultado.seccion = 'autores';
                return resultado;
            }
            if(autores && autores.confirma){
                confirmaciones.push(autores.confirma);
            }

            /* No dejar instituciones huérfanas respecto de los autores. */
            var sinRelacion = false;
            $.each(class_av.var.institucionesJSON || [], function(i, val){
                var busca = class_utils.filter_prop(
                    class_av.var.autoresJSON || [],
                    'institucionId',
                    val.id
                );
                if(busca.length === 0){
                    sinRelacion = true;
                    return false;
                }
            });

            if(sinRelacion){
                resultado.error = 'Existen <b>Instituciones</b> sin relación con algún <b>Autor</b><br>Indique la relación o elimínelas';
                resultado.seccion = 'autores';
                return resultado;
            }
        }

        resultado.confirma = confirmaciones.join('<br><br>');
        return resultado;
    },

    muestra_seccion_validacion: function(seccion){
        if(seccion === 'instituciones'){
            $('#instituciones').collapse('show');
            return;
        }
        if(seccion === 'autores'){
            $('#autores').collapse('show');
            return;
        }
        $('#articulo').collapse('show');
    },

    /*
     * Abre la ficha y lleva la vista al acordeón SIN crear una ancla #accordion.
     * Mantener el hash obliga al navegador a recordar el destino y puede
     * provocar saltos cuando cambian elementos o se cierran cuadros de diálogo.
     */
    navegar_acordeon_sin_hash: function(){
        var $acordeon = $('#accordion');
        if(!$acordeon.length || !$acordeon.is(':visible')) return;

        // No agregamos entradas al historial ni recargamos la página.
        // Eliminar incluso un hash previo evita reactivar el scroll del ancla.
        if(window.location.hash && window.history && window.history.replaceState){
            try {
                window.history.replaceState(
                    window.history.state,
                    document.title,
                    window.location.pathname + window.location.search
                );
            } catch(err) {
                console.warn('No se pudo limpiar el ancla de la ficha:', err);
            }
        }

        var pos = $acordeon.offset();
        if(pos && Number.isFinite(pos.top)){
            $('html, body').stop(true);
            window.scrollTo(
                window.pageXOffset || document.documentElement.scrollLeft || 0,
                Math.max(0, Math.round(pos.top - 12))
            );
        }
    },

    /*
     * Tras completar Artículo/Autores/Instituciones (estatus P), PC sigue
     * pendiente. En vez de regresar al listado, conservamos la ficha abierta,
     * desplegamos PC y desplazamos la pantalla al encabezado de su panel.
     * Sólo se invoca cuando el flujo PC está habilitado y aún no está completo.
     */
    enfocar_palabras_clave_pendientes: function(){
        var $panel = $('#panelPalabrasClave');
        if(!$panel.length){
            return;
        }
        $('#accordion').show();
        $panel.show();
        $('#articulo, #instituciones, #autores').collapse('hide');
        $('#palabras-clave').collapse('show');

        // El mensaje de confirmación ya habrá comenzado a cerrarse.
        setTimeout(function(){
            if(!$panel.is(':visible')) return;
            var posicion = $panel.offset();
            if(posicion && Number.isFinite(posicion.top)){
                $('html, body').stop(true).animate({
                    scrollTop: Math.max(0, posicion.top - 16)
                }, 350);
            }
        }, 80);
    },

    control_guarda:function(){
        /*
         * Los botones duplicados colocados al final de cada sección/formulario
         * no replican la lógica. Únicamente disparan el botón original, por lo
         * que conservan exactamente las mismas validaciones, confirmaciones,
         * AJAX y bitácora, incluidas las acciones finales del registro.
         */
        $(document)
            .off('click.guardarDuplicado', '.guardar-duplicado')
            .on('click.guardarDuplicado', '.guardar-duplicado', function(e){
                e.preventDefault();

                if(class_av.var.solo_lectura === true){
                    return false;
                }

                var target = String($(this).data('target') || '');
                var $target = $(target);

                if(target === '' || !$target.length || !$target.is(':visible') || $target.prop('disabled')){
                    return false;
                }

                $target.trigger('click');
                return false;
            });

        $('#save-article').off('click').on('click', function(){
            
            var campos = [
                            {e:'#idiomaDocumento', c:'Idioma(s) del documento'},
                            {e:'#titulo', c:'Título'},
                            {e:'#idioma', c:'Idioma de título'},
                            {e:'#tipo_documento', c:'Tipo de documento'},
                            {e:'#disciplina1', c:'Disciplina'},
                        ];
            
            var revisa = class_av.revisa(campos);
            
            if(typeof(revisa) == 'string'){
                class_av.mensaje('Falta: <b>'+revisa+'</b>');
                return false;
            }
            
           var url1= $('#url1').val();
           var url2= $('#url2').val();
            
            var pattern = /^https?:\/\/.*/;
            
            if ( (url1.trim() !== '' &&  !pattern.test(url1)) || (url2.trim() !== '' &&  !pattern.test(url2)) ) {
                class_av.mensaje('<b>URL</b> mal estructurado, debe contener http o https y dominio');
                return false;
            }
            
            var texto = 'Se guardarán los cambios realizados a los metadatos del Artículo';
            var envio = true;
            
            $.confirm({
                title: '',
                content: texto,
                buttons: {
                    cancelar: {
                            text: 'Cancelar',
                            //btnClass: 'btn-red',
                            action: function(){
                                
                            }
                    },
                    aceptar: {
                            text: 'Aceptar',
                            btnClass: 'btn-warning',
                            action: function(){
                                if(envio){
                                    envio = false;
                                    var sistema = String(class_av.var.sistema || '');
                                    var datosGuardar = class_av.data_update_article();
                                    var capturaManualLegacy = class_av.es_captura_manual_pc_legacy(
                                        class_av.var.documentoJSON[0] || {}
                                    );
                                    loading.start();
                                    var terminoGuardado = false;
                                    var finalizarGuardado = function(){
                                        if(!terminoGuardado){
                                            terminoGuardado = true;
                                            loading.end();
                                        }
                                    };
                                    // Traer palabras ACTUALES de BD para no sobrescribir
                                    // cambios de PC realizados con posterioridad a la carga.
                                    var rutaActual = '/datos/documento/' + encodeURIComponent(sistema) +
                                        '?subdisciplinas_guardar=' + Date.now();
                                    class_utils.getResource(rutaActual)
                                    .done(function(datosServidor){
                                        if(class_av.var.sistema !== sistema){
                                            class_av.mensaje('El registro abierto cambió; vuelva a guardar el artículo.');
                                            finalizarGuardado();
                                            return;
                                        }
                                        var registroServidor = Array.isArray(datosServidor)
                                            ? datosServidor[0] : null;
                                        if(!registroServidor || typeof registroServidor !== 'object'){
                                            class_av.mensaje('No fue posible leer el artículo almacenado. No se enviaron cambios.');
                                            finalizarGuardado();
                                            return;
                                        }
                                        var fusion;
                                        try{
                                            fusion = class_av.pc_preparar_articulo_con_subdisciplinas(
                                                datosGuardar, registroServidor
                                            );
                                        }catch(error){
                                            class_av.mensaje('No fue posible preparar las subdisciplinas: ' +
                                                String(error.message || error));
                                            finalizarGuardado();
                                            return;
                                        }
                                        $.ajax({
                                            type: 'POST',
                                            url: "<?=site_url('metametrics/ws_update_article');?>",
                                            data: datosGuardar
                                        }).done(function(res){
                                            if(res && res.resp === 'session'){
                                                class_av.mensaje('Su sesión expiró. Inicie sesión nuevamente.',
                                                    function(){ window.location.reload(); });
                                                finalizarGuardado();
                                                return;
                                            }
                                            if(res && res.resp !== undefined && res.resp !== 'success'){
                                                class_av.mensaje('El servidor no confirmó el guardado del artículo.');
                                                finalizarGuardado();
                                                return;
                                            }
                                            // Verificar físicamente las palabras ocultas en
                                            // español e inglés, así como el resto del contenido.
                                            class_utils.getResource(
                                                '/datos/documento/' + encodeURIComponent(sistema) +
                                                '?subdisciplinas_verificar=' + Date.now()
                                            ).done(function(verificacion){
                                                var guardado = Array.isArray(verificacion) ? verificacion[0] : null;
                                                var actuales = guardado
                                                    ? class_av.pc_subdisciplinas_de_registro(guardado) : [];
                                                var listaEs = class_av.pc_lista_almacenada(
                                                    guardado && guardado.palabraClave
                                                );
                                                var listaEn = class_av.pc_lista_almacenada(
                                                    guardado && guardado.keyword
                                                );
                                                var contiene = function(lista, termino){
                                                    var clave = class_av.pc_clave_subdisciplina(termino);
                                                    return lista.some(function(x){
                                                        return class_av.pc_clave_subdisciplina(
                                                            class_av.pc_termino_visible_de_almacenado(x)
                                                        ) === clave;
                                                    });
                                                };
                                                var faltantesEs = fusion.subdisciplinas.filter(function(sub){
                                                    return !contiene(listaEs, sub);
                                                });
                                                var faltantesEn = fusion.subdisciplinasEn.filter(function(sub){
                                                    return !contiene(listaEn, sub);
                                                });
                                                var firmaEsperada = class_av.pc_firma_palabras(
                                                    fusion.articulo.palabraClave, fusion.articulo.keyword
                                                );
                                                var firmaRecibida = class_av.pc_firma_palabras(
                                                    guardado && guardado.palabraClave,
                                                    guardado && guardado.keyword
                                                );
                                                var nuevas = fusion.subdisciplinas.map(function(v){
                                                    return class_av.pc_clave_subdisciplina(v);
                                                }).sort();
                                                var persistidas = actuales.map(function(v){
                                                    return class_av.pc_clave_subdisciplina(v);
                                                }).sort();
                                                if(!guardado || faltantesEs.length || faltantesEn.length ||
                                                   firmaEsperada !== firmaRecibida ||
                                                   JSON.stringify(nuevas) !== JSON.stringify(persistidas)){
                                                    class_av.mensaje('El servidor respondió, pero no se pudo ' +
                                                        'verificar el almacenamiento de las subdisciplinas ' +
                                                        'en español e inglés. Revise el registro antes de continuar.');
                                                    finalizarGuardado();
                                                    return;
                                                }
                                                if(class_av.var.sistema === sistema && class_av.var.documentoJSON[0]){
                                                    var doc = class_av.var.documentoJSON[0];
                                                    doc.palabraClave = guardado.palabraClave;
                                                    doc.keyword = guardado.keyword;
                                                    doc.estatus = 'R';
                                                    [1,2,3].forEach(function(n){
                                                        doc['disciplina'+n] = $('#disciplina'+n).val() || null;
                                                        doc['subdisciplina'+n] = $('#subdisciplina'+n).val() || null;
                                                    });
                                                    doc.disciplinas = fusion.articulo.disciplinas;
                                                    doc.subdisciplinas = JSON.stringify(actuales);
                                                    class_av.var.cambios_documento = false;
                                                    if(capturaManualLegacy){ class_av.var.cambios_pc = false; }
                                                }
                                                var fila = class_utils.find_prop(
                                                    class_av.var.articulosJSON, 'sistema', sistema
                                                );
                                                if(fila) fila.estatus = 'R';
                                                class_av.cambio_estatus(sistema, 'R');
                                                class_av.set_bitacora('Guarda Artículo');
                                                class_av.mensaje('Artículo guardado correctamente.');
                                                finalizarGuardado();
                                            }).fail(function(){
                                                class_av.mensaje('El artículo se envió, pero no fue posible ' +
                                                    'verificar las subdisciplinas guardadas en PostgreSQL.');
                                                finalizarGuardado();
                                            });
                                        }).fail(function(){
                                            class_av.mensaje('Ocurrió un error al intentar guardar el Artículo.');
                                            finalizarGuardado();
                                        });
                                    }).fail(function(){
                                        class_av.mensaje('No fue posible leer el estado actual del artículo ' +
                                            'en el servidor. No se guardó para evitar sobrescribir palabras clave.');
                                        finalizarGuardado();
                                    });
                                }
                            }
                    }
                }
            });
        });
        
        $('#save-full').off('click').on('click', function(){

            /*
             * Completar ejecuta SIEMPRE las validaciones de Artículo,
             * Instituciones y Autores, aunque el analista nunca haya pulsado
             * Guardar en esas secciones.
             */
            var validacion = class_av.valida_analisis_normal_completo();

            if(validacion.error){
                class_av.mensaje(validacion.error);
                class_av.muestra_seccion_validacion(validacion.seccion);
                return false;
            }

            var continuarCompletado = function(){
                /* Después de validar, comprobamos cambios pendientes de guardar. */
                if(class_av.cambios_sin_guardar(null, null, 'normal')){
                    return false;
                }

                var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
                var flujoPCActivo = (
                    cons.pal_cla.val === '1' &&
                    cons.rol.val !== 'Editor' &&
                    features.mostrar_flujo_palabras_clave === true
                );
                var pcCompleto = String(class_av.var.documentoJSON[0].estatusPC || '') === 'C';
                /*
                 * Mientras el switch maestro esté apagado para un perfil, conserva
                 * el comportamiento anterior: completar el análisis normal => C.
                 * Así ningún analista puede quedar en P con la sección PC oculta.
                 */
                var estatusFinal = (!flujoPCActivo || pcCompleto) ? 'C' : 'P';
                var texto = (estatusFinal === 'C')
                    ? 'Se marcará el registro como <b>Completado</b>.'
                    : 'Se completará el análisis de artículo, autores e instituciones. <br><b>Palabras clave seguirán pendientes</b>';
                var envio = true;

                $.confirm({
                    title: '',
                    content: texto,
                    buttons: {
                        cancelar: {
                            text: 'Cancelar',
                            action: function(){}
                        },
                        aceptar: {
                            text: 'Aceptar',
                            btnClass: 'btn-warning',
                            action: function(){
                                if(envio){
                                    envio = false;
                                    $(this).prop('disabled', true);
                                    loading.start();

                                    var data = {};
                                    var usuario = 'sesion';
                                    data['tabla'] = 'article';
                                    data['where'] = ['sistema'];

                                    if(cons.rol.val == 'Editor'){
                                        usuario = 'EDITOR';
                                    }

                                    data['data'] = [{
                                        estatus: estatusFinal,
                                        sistema: class_av.var.sistema,
                                        usuario: usuario
                                    }];

                                    $.ajax({
                                        type: 'POST',
                                        url: "<?=site_url('metametrics/ws_update_estatus');?>",
                                        data: data
                                    })
                                    .done(function(resp) {
                                        if(resp.resp == 'success'){
                                            class_av.cambio_estatus(class_av.var.sistema, estatusFinal);

                                            var articulo = class_utils.find_prop(
                                                class_av.var.articulosJSON,
                                                'sistema',
                                                class_av.var.sistema
                                            );

                                            articulo.estatus = estatusFinal;
                                            articulo.fecha = class_av.var.fechaActual;
                                            // Mantener sincronizado el documento aún abierto: si
                                            // a continuación se completa PC, debe reconocer P/C.
                                            if(class_av.var.documentoJSON && class_av.var.documentoJSON[0]){
                                                class_av.var.documentoJSON[0].estatus = estatusFinal;
                                                class_av.var.documentoJSON[0].fecha = class_av.var.fechaActual;
                                            }

                                            $('.'+class_av.var.sistema)
                                                .toggleClass('cerrado', estatusFinal === 'C').addClass('sistema')
                                                .css({
                                                    'cursor': (estatusFinal === 'C' ? 'default' : 'pointer'),
                                                    'color': (estatusFinal === 'C' ? '#777777' : '#ff8000')
                                                });

                                            $('#save-no-indizable').hide();
                                            $('#save-full').hide();
                                            $('#acciones-finales-bottom').hide();
                                            $('#save-article, #save-article-bottom').hide();
                                            $('#save-instituciones, #save-instituciones-bottom').hide();
                                            $('#save-autores, #save-autores-bottom').hide();

                                            // No se deben seguir editando metadatos normales
                                            // tras pasar a P/C, aunque PC continúe abierta.
                                            $('#articulo, #instituciones, #autores')
                                                .find('input, select, textarea').prop('disabled', true);

                                            class_av.set_bitacora('Completado');
                                            if(estatusFinal === 'C'){
                                                // PC ya estaba completa (o el flujo PC no aplica):
                                                // el registro terminó; regresar al listado.
                                                $('#accordion').hide();
                                                class_av.mensaje('Artículo completado correctamente.');
                                                window.location.href = '#div_tabla';
                                            }else{
                                                // Análisis normal completo, PC pendiente:
                                                // permanecer en la ficha y llevar a palabras clave.
                                                class_av.mensaje(
                                                    'Análisis normal completado. Queda pendiente completar palabras clave.',
                                                    function(){ class_av.enfocar_palabras_clave_pendientes(); }
                                                );
                                            }
                                        }else{
                                            class_av.mensaje('Ocurrió un error, intente completar nuevamente');
                                            envio = true;
                                        }
                                    })
                                    .fail(function(xhr, status, error){
                                        console.error('Error al completar artículo:', status, error, xhr.responseText);
                                        class_av.mensaje('Ocurrió un error, intente completar nuevamente');
                                        envio = true;
                                    })
                                    .always(function(){
                                        loading.end();
                                    });
                                }
                            }
                        }
                    }
                });
            };

            /*
             * Las validaciones de Guardar Instituciones/Autores también tienen
             * advertencias que requieren confirmación. Completar ya no las omite.
             */
            if(validacion.confirma){
                $.confirm({
                    title: 'Revisión antes de completar',
                    content: validacion.confirma +
                             '<br><br><b>¿Confirma estos datos y desea continuar?</b>',
                    buttons: {
                        revisar: {
                            text: 'Revisar',
                            action: function(){
                                var esInstitucion = /instituci[oó]n/i.test(validacion.confirma);
                                class_av.muestra_seccion_validacion(esInstitucion ? 'instituciones' : 'autores');
                            }
                        },
                        confirmar: {
                            text: 'Confirmar',
                            btnClass: 'btn-warning',
                            action: function(){
                                continuarCompletado();
                            }
                        }
                    }
                });
            }else{
                continuarCompletado();
            }
        });

        $('#save-instituciones').off('click').on('click', function(){
            
            var concluye = function(){
                if(class_av.var.selectedData == ''){
                    var texto = 'Se guardarán los cambios realizados a los metadatos de Instituciones';
                }else{
                    var texto = 'Se guardarán los cambios realizados a los metadatos de Instituciones (Documento original)';
                }
                var envio = true;

                $.confirm({
                    title: '',
                    content: texto,
                    buttons: {
                        cancelar: {
                                text: 'Cancelar',
                                //btnClass: 'btn-red',
                                action: function(){

                                }
                        },
                        aceptar: {
                                text: 'Aceptar',
                                btnClass: 'btn-warning',
                                action: function(){
                                    if(envio){
                                        envio = false;
                                        class_av.var.cambios_institucion = false;
                                        $.ajax({
                                                type: 'POST',
                                                url: "<?=site_url('metametrics/ws_insert_instituciones');?>",
                                                data: JSON.stringify(instituciones.data),
                                                contentType: 'application/json'
                                        }).done(function(res) {
                                                class_av.cambio_estatus(class_av.var.sistema, 'R');
                                                class_utils.find_prop(class_av.var.articulosJSON, 'sistema', class_av.var.sistema).estatus = 'R';
                                                class_av.data_update_autores();
                                                class_av.reset_autores();
                                                class_av.mensaje('Instituciones guardadas correctamente.');
                                                class_av.set_bitacora('Guarda Instituciones');
                                        }).fail(function(){
                                            class_av.mensaje('Ocurrió un error al intentar guardar Instituciones');
                                        });
                                    }
                                }
                        }
                    }
                });
            };
            
            var instituciones = class_av.data_update_instituciones();
            
            if( typeof(instituciones) == 'string' ){
                class_av.mensaje(instituciones);
                return false;
            }else{
                if(instituciones.confirma !== ''){
                    $.confirm({
                        title: '',
                        content: instituciones.confirma,
                        buttons: {
                            cancelar: {
                                    text: 'Revisar',
                                    //btnClass: 'btn-red',
                                    action: function(){

                                    }
                            },
                            aceptar: {
                                    text: 'Confirmar',
                                    btnClass: 'btn-warning',
                                    action: function(){
                                        concluye();
                                    }
                            }
                        }
                    });
                }else{
                    concluye();
                }
            }
            
        });
        
        $('#save-autores').off('click').on('click', function(){
            
            var concluye = function(){
                if(class_av.var.selectedData == ''){
                    var texto = 'Se guardaran los cambios realizados a los metadatos de Autores';
                }else{
                    var texto = 'Se guardaran los cambios realizados a los metadatos de Autores (Documento original)';
                }
                var envio = true;

                $.confirm({
                    title: '',
                    content: texto,
                    buttons: {
                        cancelar: {
                                text: 'Cancelar',
                                //btnClass: 'btn-red',
                                action: function(){

                                }
                        },
                        aceptar: {
                                text: 'Aceptar',
                                btnClass: 'btn-warning',
                                action: function(){
                                    if(envio){
                                        envio = false;
                                        class_av.var.cambios_autor = false;
                                        $.ajax({
                                                type: 'POST',
                                                url: "<?=site_url('metametrics/ws_insert_autores');?>",
                                                data: JSON.stringify(autores.data),
                                                contentType: 'application/json'
                                        }).done(function(res) {
                                                class_av.cambio_estatus(class_av.var.sistema, 'R');
                                                class_utils.find_prop(class_av.var.articulosJSON, 'sistema', class_av.var.sistema).estatus = 'R';
                                                class_av.mensaje('Autores guardados correctamente.');
                                                class_av.set_bitacora('Guarda Autores');
                                        }).fail(function(){
                                            class_av.mensaje('Ocurrió un error al intentar guardar Autores');
                                        });
                                    }
                                }
                        }
                    }
                });
            };
            
            var autores = class_av.data_update_autores(true);
            
            if( typeof(autores) == 'string' ){
                class_av.mensaje(autores);
                return false;
            }else{
                if(autores.confirma !== ''){
                    $.confirm({
                        title: '',
                        content: autores.confirma,
                        buttons: {
                            cancelar: {
                                    text: 'Revisar',
                                    //btnClass: 'btn-red',
                                    action: function(){

                                    }
                            },
                            aceptar: {
                                    text: 'Confirmar',
                                    btnClass: 'btn-warning',
                                    action: function(){
                                        concluye();
                                    }
                            }
                        }
                    });
                }else{
                    concluye();
                }
            }
            
        });
        
        $('#save-no-indizable').off('click').on('click', function(){
            
            if(class_av.cambios_sin_guardar()){
                return true;
            }else{
            
                var texto = 'Se marcará el registro como <b>No Indizable</b>';
                var envio = true;

                $.confirm({
                    title: '',
                    content: texto,
                    buttons: {
                        cancelar: {
                                text: 'Cancelar',
                                //btnClass: 'btn-red',
                                action: function(){

                                }
                        },
                        aceptar: {
                                text: 'Aceptar',
                                btnClass: 'btn-warning',
                                action: function(){
                                    if(envio){
                                        envio = false;
                                        var data = {};
                                        var usuario = 'sesion';
                                        data['tabla'] = 'article';
                                        data['where'] = ['sistema'];
                                        if(cons.rol.val == 'Editor'){
                                            usuario = 'EDITOR';
                                        }
                                        data['data'] = [{estatus: "B", sistema:class_av.var.sistema, usuario: usuario}];
                                        
                                        $.ajax({
                                                type: 'POST',
                                                url: "<?=site_url('metametrics/ws_update_estatus');?>",
                                                data: data,
                                        }).done(function(resp) {
                                                if(resp.resp == 'session'){
                                                    class_av.mensaje('Su sesión expiró, es necesario iniciar nuevamente.', function(){window.location.reload();});
                                                }else{
                                                    class_av.cambio_estatus(class_av.var.sistema, 'B');
													class_utils.find_prop(class_av.var.articulosJSON, 'sistema', class_av.var.sistema).estatus = 'B';
                                                    $('.'+class_av.var.sistema).addClass('sistema cerrado');
                                                    $('.'+class_av.var.sistema).css('cursor','default');
                                                    $('.'+class_av.var.sistema).css('color','#777777');
                                                    $('#accordion').hide();
                                                    window.location.href="#div_tabla";
                                                }
                                        });
                                    }
                                }
                        }
                    }
                });
            }
        });
        
        $('#save-pc').off('click').on('click', function(e){
            // Si el control es un enlace href="#", sin esto saltaría arriba.
            e.preventDefault();
            var featuresPC = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
            if(featuresPC.mostrar_flujo_palabras_clave !== true){
                return false;
            }
            if(class_av.var.pc_guardando){
                class_av.mensaje('Ya se está guardando la revisión de palabras clave.');
                return false;
            }

            $.confirm({
                title: '',
                content: 'Se guardarán los cambios realizados a las palabras clave.',
                buttons: {
                    cancelar: {text:'Cancelar', action:function(){}},
                    aceptar: {
                        text:'Aceptar', btnClass:'btn-warning',
                        action:function(){
                            if(class_av.var.pc_guardando) return false;
                            var sistema = String(class_av.var.sistema || '');
                            var datosGuardar = class_av.data_update_pc();
                            var registro = (datosGuardar.data && datosGuardar.data[0]) || {};
                            var firmaGuardada = class_av.pc_firma_palabras(registro.palabraClave, registro.keyword);
                            class_av.var.pc_guardando = true;
                            loading.start();

                            $.ajax({
                                type:'POST',
                                url:"<?=site_url('metametrics/ws_update_article');?>",
                                data:datosGuardar
                            }).done(function(res){
                                if(res && res.resp === 'session'){
                                    class_av.var.pc_guardando = false;
                                    loading.end();
                                    class_av.mensaje('Su sesión expiró. Inicie sesión nuevamente.', function(){window.location.reload();});
                                    return;
                                }
                                if(res && res.resp !== undefined && res.resp !== 'success'){
                                    class_av.var.pc_guardando = false;
                                    loading.end();
                                    class_av.mensaje('El servidor no confirmó el guardado de palabras clave. Intente nuevamente.');
                                    return;
                                }

                                class_av.pc_verifica_guardado(sistema, firmaGuardada, false)
                                .done(function(){
                                    var estadoPC = {
                                        tabla:'article',where:['sistema'],
                                        data:[{estatusPC:'R',sistema:sistema,usuario:'sesion'}]
                                    };
                                    $.ajax({
                                        type:'POST',
                                        url:"<?=site_url('metametrics/ws_update_estatus');?>",
                                        data:estadoPC
                                    }).done(function(respEstado){
                                        if(!respEstado || respEstado.resp !== 'success'){
                                            class_av.mensaje('Las palabras se almacenaron, pero no se pudo confirmar el estado PC. Intente guardar nuevamente.');
                                            return;
                                        }
                                        var art = class_utils.find_prop(class_av.var.articulosJSON, 'sistema', sistema);
                                        if(art) art.estatusPC = 'R';
                                        if(class_av.var.sistema === sistema && class_av.var.documentoJSON[0]){
                                            class_av.var.documentoJSON[0].estatusPC = 'R';
                                            class_av.var.documentoJSON[0].palabraClave = registro.palabraClave;
                                            class_av.var.documentoJSON[0].keyword = registro.keyword;
                                            // Si cambiaron términos durante la petición, aún faltan por guardar.
                                            class_av.var.cambios_pc = (class_av.pc_firma_actual() !== firmaGuardada);
                                        }
                                        class_av.cambio_estatus_pc(sistema, 'R');
                                        class_av.set_bitacora_sistema('Guarda PC', sistema, 0);
                                        class_av.mensaje(class_av.var.cambios_pc
                                            ? 'Se guardó la selección enviada, pero hay cambios posteriores pendientes. Vuelva a guardar antes de completar.'
                                            : 'Palabras clave guardadas y verificadas correctamente.');
                                    }).fail(function(){
                                        class_av.mensaje('Las palabras se guardaron, pero no fue posible registrar el estado PC.');
                                    }).always(function(){
                                        class_av.var.pc_guardando = false;
                                        loading.end();
                                    });
                                }).fail(function(error){
                                    class_av.mensaje(String(error || 'No fue posible verificar el guardado de palabras clave.'));
                                    class_av.var.pc_guardando = false;
                                    loading.end();
                                });
                            }).fail(function(){
                                class_av.var.pc_guardando = false;
                                loading.end();
                                class_av.mensaje('Ocurrió un error al intentar guardar las palabras clave.');
                            });
                        }
                    }
                }
            });
        });

        $('#save-full-pc').off('click').on('click', function(e){
            // Impide el salto al inicio de página por el href del botón/enlace.
            e.preventDefault();
            e.stopPropagation();
            // La ficha pudo abrirse desde una versión anterior que dejó #accordion
            // en la barra de direcciones. Retirarlo sin navegar ni modificar el scroll.
            if(window.location.hash === '#accordion' && window.history && window.history.replaceState){
                try{
                    window.history.replaceState(window.history.state, document.title,
                        window.location.pathname + window.location.search);
                }catch(error){
                    console.warn('No se pudo limpiar #accordion:', error);
                }
            }
            // Evitar que el navegador intente devolver el foco al botón después
            // de que el guardado lo oculte.
            if(document.activeElement && typeof document.activeElement.blur === 'function'){
                document.activeElement.blur();
            }
            // Capturamos la posición de la ficha ANTES de mostrar diálogos.
            // No es una orden para ir arriba: sólo se utilizará para impedir
            // que jquery-confirm altere el desplazamiento cuando PC termina
            // pero el análisis normal todavía está pendiente.
            var panelPCElemento = document.getElementById('panelPalabrasClave');
            var posicionInicialPC = {
                x: window.pageXOffset || document.documentElement.scrollLeft || 0,
                y: window.pageYOffset || document.documentElement.scrollTop || 0,
                // Distancia del panel al borde superior de la pantalla. Permite
                // conservar el punto de lectura aun si se ocultan controles.
                panelTop: panelPCElemento ? panelPCElemento.getBoundingClientRect().top : null
            };
            var featuresPC = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};
            if(featuresPC.mostrar_flujo_palabras_clave !== true) return false;
            var errorValidacion = class_av.pc_valida_para_completar();
            if(errorValidacion){
                class_av.mensaje(errorValidacion);
                return false;
            }
            var sistema = String(class_av.var.sistema || '');
            var firmaEsperada = class_av.pc_firma_actual();
            var estatusNormal = String(class_av.var.documentoJSON[0].estatus || '');
            var articuloEnLista = class_utils.find_prop(
                class_av.var.articulosJSON, 'sistema', sistema
            );
            // Respaldo para una ficha que quedó abierta con un estado antiguo.
            if(['P','C'].indexOf(estatusNormal) === -1 && articuloEnLista &&
               ['P','C'].indexOf(String(articuloEnLista.estatus || '')) !== -1){
                estatusNormal = String(articuloEnLista.estatus);
            }
            var promoverGlobal = (estatusNormal === 'P');
            var mantenerFichaPC = !promoverGlobal && estatusNormal !== 'C';
            // Los cuadros de diálogo pueden alterar el foco o el scroll.
            // Restauramos al terminar de cerrarse, sin hacer navegación por ancla.
            // Nunca se ejecuta esta restauración si Artículo ya está P/C.
            var restaurarVistaPC = function(){
                if(!mantenerFichaPC || class_av.var.sistema !== sistema ||
                   !$('#accordion').is(':visible')) return;

                var restaurar = function(){
                    if(class_av.var.sistema !== sistema || !$('#accordion').is(':visible')) return;
                    var destinoY = posicionInicialPC.y;
                    var $panelPC = $('#panelPalabrasClave');
                    if($panelPC.length && posicionInicialPC.panelTop !== null){
                        var actual = $panelPC.offset();
                        if(actual && Number.isFinite(actual.top)){
                            destinoY = actual.top - posicionInicialPC.panelTop;
                        }
                    }
                    $('html, body').stop(true);
                    window.scrollTo(posicionInicialPC.x, Math.max(0, Math.round(destinoY)));
                };

                if(typeof window.requestAnimationFrame === 'function'){
                    window.requestAnimationFrame(function(){
                        window.requestAnimationFrame(restaurar);
                    });
                }else{
                    setTimeout(restaurar, 0);
                }
                // JQuery Confirm puede devolver el foco y retirar el bloqueo de
                // desplazamiento DESPUÉS de onClose. Restauramos también tras
                // finalizar su animación. No actuamos sobre Artículo P/C.
                setTimeout(restaurar, 120);
                setTimeout(restaurar, 380);
            };
            var texto = promoverGlobal
                ? 'Se completarán <b>palabras clave</b>.'
                : 'Se marcará la revisión de <b>palabras clave como completada</b>.';
            var envio = true;

            $.confirm({
                title:'', content:texto,
                // También al cancelar o cerrarse el primer cuadro de confirmación
                // conservamos la posición si el artículo no estaba terminado.
                onClose: restaurarVistaPC,
                onDestroy: restaurarVistaPC,
                buttons:{
                    cancelar:{text:'Cancelar',action:function(){}},
                    aceptar:{
                        text:'Aceptar', btnClass:'btn-warning',
                        action:function(){
                            if(!envio) return false;
                            var errorActual = class_av.pc_valida_para_completar();
                            if(errorActual || class_av.pc_firma_actual() !== firmaEsperada || class_av.var.sistema !== sistema){
                                class_av.mensaje(errorActual || 'La selección cambió. Guarde nuevamente las palabras clave antes de completar.');
                                return false;
                            }
                            envio=false;
                            loading.start();
                            // Impide completar si los términos visibles no corresponden
                            // exactamente a los persistidos en el servidor.
                            class_av.pc_verifica_guardado(sistema, firmaEsperada, true)
                            .done(function(){
                                if(class_av.var.sistema !== sistema ||
                                   class_av.pc_firma_actual() !== firmaEsperada ||
                                   class_av.var.cambios_pc){
                                    envio=true;
                                    class_av.mensaje('La selección cambió durante la comprobación. Guarde nuevamente.');
                                    return;
                                }
                                var data={tabla:'article',where:['sistema']};
                                var usuario=(cons.rol.val == 'Editor')?'EDITOR':'sesion';
                                var cambio={estatusPC:'C',sistema:sistema,usuario:usuario};
                                if(promoverGlobal){ cambio.estatus='C'; }
                                data.data=[cambio];
                                $.ajax({type:'POST',url:"<?=site_url('metametrics/ws_update_estatus');?>",data:data})
                                .done(function(resp){
                                    if(!resp || resp.resp !== 'success'){
                                        envio=true;
                                        class_av.mensaje('Ocurrió un error, intente completar nuevamente');
                                        return;
                                    }
                                    var art=class_utils.find_prop(class_av.var.articulosJSON,'sistema',sistema);
                                    if(art) art.estatusPC='C';
                                    class_av.var.documentoJSON[0].estatusPC='C';
                                    class_av.var.cambios_pc=false;
                                    // La confirmación del servidor es el momento en que
                                    // termina la captura, incluso si Artículo sigue A/R.
                                    $('#add-palabra, #add-keyword').hide();
                                    // También retirar las tijeras: permiten añadir un
                                    // fragmento y tampoco deben quedar activas tras PC C.
                                    $('.pc-fragmento-tijeras').remove();

                                    if(promoverGlobal || estatusNormal === 'C'){
                                        // El análisis normal ya terminó (P o C): al
                                        // completar PC, las dos partes están completas.
                                        if(art) art.estatus='C';
                                        class_av.var.documentoJSON[0].estatus='C';
                                        class_av.cambio_estatus(sistema,'C');
                                        $('.'+sistema).addClass('sistema cerrado').css({'cursor':'default','color':'#777777'});
                                        $('#accordion').hide();
                                        window.location.href='#div_tabla';
                                    }else{
                                        // Sólo PC está completa: NO cerrar la ficha, NO
                                        // cambiar el hash ni subir al inicio de página.
                                        class_av.cambio_estatus_pc(sistema, 'C');
                                        // Desenfocar cualquier botón que vaya a
                                        // ocultarse; Chrome puede desplazar la ventana
                                        // cuando se destruye el elemento enfocado.
                                        if(document.activeElement && typeof document.activeElement.blur === 'function'){
                                            document.activeElement.blur();
                                        }
                                        $('#save-pc, #save-pc-bottom, #save-full-pc, #save-full-pc-bottom').hide();
                                    }
                                    if(promoverGlobal || estatusNormal === 'C'){
                                        class_av.mensaje('Palabras clave completadas. El registro está completamente terminado.');
                                    }else{
                                        // PC terminó, pero Artículo sigue A/R.
                                        // Mostrar el mismo mensaje sin navegar, y
                                        // restaurar la posición DESPUÉS de cerrar el
                                        // diálogo (no desde su botón Aceptar).
                                        $.confirm({
                                            title: '',
                                            content: 'Palabras clave completadas correctamente.',
                                            onClose: restaurarVistaPC,
                                            onDestroy: restaurarVistaPC,
                                            buttons: {
                                                aceptar: {
                                                    text: 'Aceptar',
                                                    btnClass: 'btn-warning',
                                                    action: function(){ return true; }
                                                }
                                            }
                                        });
                                    }
                                    class_av.set_bitacora_sistema('Completado PC', sistema, 0);
                                })
                                .fail(function(){ envio=true; class_av.mensaje('Ocurrió un error, intente completar nuevamente'); })
                                .always(function(){ loading.end(); });
                            }).fail(function(error){
                                envio=true;
                                loading.end();
                                class_av.mensaje(String(error || 'No fue posible comprobar el guardado.'));
                            });
                        }
                    }
                }
            });
        });
    },
    agrega_nuevo_articulo: function(){
        if($('#revista_sel').val() == ''){
            class_av.mensaje('Seleccione una <b>Revista</b>');
            return false;
        }
        else if(class_av.var.count_titulos == 0 && $('#titulo_na').val().trim() == ''){
            class_av.mensaje('Agregue por lo menos un <b>Artículo</b>');
            return false;
        }else if(class_av.var.count_titulos > 0){
            var texto = 'Se guardarán los datos para los nuevos artículos';
            var textoFin = 'Artículos nuevos guardados correctamente.';
        }else{
            var texto = 'Se guardarán los datos para el nuevo artículo';
            var textoFin = 'Artículo nuevo guardado correctamente.';
        }
        
        var envio = true;
            
        $.confirm({
            title: '',
            content: texto,
            buttons: {
                cancelar: {
                        text: 'Cancelar',
                        //btnClass: 'btn-red',
                        action: function(){

                        }
                },
                aceptar: {
                        text: 'Aceptar',
                        btnClass: 'btn-warning',
                        action: function(){
                            if(envio){
                                envio = false;
                                loading.start();
                                $.ajax({
                                        type: 'POST',
                                        url: "<?=site_url('metametrics/ws_insert_new_article');?>",
                                        data: class_av.data_inserta_article(),
                                }).done(function(res) {
                                        class_av.mensaje(textoFin, function(){
                                             window.location.reload();
                                        });
                                }).fail(function(){
                                    loading.end();
                                    class_av.mensaje('Ocurrió un error al intentar guardar.');
                                });
                            }
                        }
                }
            }
        });
    },
    filtro: function(){
        $('.li-filtro').off('click').on('click', function(){
            $('#btn-filtro').html($(this).html() + ' :');
            var id_filtro1 = this.id;
            var lis = '';
            var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};

            if((id_filtro1 === 'estatusPC' || id_filtro1 === 'palabrasIA') &&
               features.mostrar_flujo_palabras_clave !== true){
                return false;
            }

            /*
             * Filtro virtual: usa exactamente la misma condición de la insignia IA.
             * Permite localizar artículos cuyas palabras clave ya fueron generadas
             * por IA; no depende de asignadoPC ni de estatusPC.
             */
            if(id_filtro1 === 'palabrasIA'){
                lis += class_av.var.li.replace('<id>', '1').replace('<val>', 'Generadas');
                lis += class_av.var.li.replace('<id>', '0').replace('<val>', 'Sin generar');

            }else if(id_filtro1 === 'estatusPC'){
                lis += class_av.var.li.replace('<id>', 'C').replace('<val>', 'Completado PC');
                lis += class_av.var.li.replace('<id>', 'SC').replace('<val>', 'Sin completar');

            }else{
                var sel = class_utils.unique(class_av.var.articulosJSON, this.id).sort();
                $.each(sel, function(i,val){
                    if(val !== null){
                        var valor = val;
                        if(id_filtro1 == 'estatus'){
                            valor = class_av.cons.estatus[val];
                        }
                        if(id_filtro1 == 'estatusPC'){
                            valor = class_av.cons.estatusPC[val];
                        }
                        if(id_filtro1 == 'mes'){
                            valor = class_av.cons.meses[val];
                        }
                        lis += class_av.var.li.replace('<id>', val).replace('<val>', valor);
                    }
                });
            }

            $('#ul-filtro').html(lis);

            if(id_filtro1 == 'mes'){
                const ul = document.getElementById('ul-filtro');
                const items = Array.from(ul.querySelectorAll(':scope > li'));

                items.sort((a, b) => {
                  const ida = Number(a.firstElementChild.id);
                  const idb = Number(b.firstElementChild.id);
                  return ida - idb;
                });

                const frag = document.createDocumentFragment();
                items.forEach(li => frag.appendChild(li));
                ul.appendChild(frag);
            }

            $('#btn-filtro2').html('Seleccione');
            $('.li-filtro2').off('click').on('click', function(){
                $('#btn-filtro2').html($(this).html());
                var valorSeleccionado = String(this.id || '');
                var filtro;

                if(id_filtro1 === 'palabrasIA'){
                    loading.start();
                    class_av.carga_estados_ia_palabras()
                        .done(function(){
                            filtro = class_av.var.articulosJSON.filter(function(articulo){
                                var sistema = String((articulo || {}).sistema || '').trim();
                                var generado = (class_av.var.ia_status_cache[sistema] === true);
                                return valorSeleccionado === '1' ? generado : !generado;
                            });
                            class_av.setTabla(filtro);
                            $('#remove').show();
                        })
                        .fail(function(){
                            class_av.mensaje('No fue posible obtener el estado de generación de palabras clave. Intente nuevamente.');
                        })
                        .always(function(){
                            loading.end();
                        });
                    return;
                }else if(id_filtro1 === 'estatusPC'){

                    filtro = class_av.var.articulosJSON.filter(function(articulo){

                        var estatusPC = String(articulo.estatusPC || '').trim().toUpperCase();

                        if(valorSeleccionado === 'SC'){
                            return estatusPC !== 'C';
                        }

                        return estatusPC === valorSeleccionado;
                    });

                }else{
                    filtro = class_utils.filter_prop(class_av.var.articulosJSON, id_filtro1, this.id);
                }

                class_av.setTabla(filtro);
                $('#remove').show();
            });
        });
        $('#remove').off('click').on('click', function(){
            $('#remove').hide();
            $('#btn-filtro').html('Filtrar por :');
            $('#btn-filtro2').html('Seleccione');
            $('#ul-filtro').html('');
            class_av.setTabla(class_av.var.articulosJSON);
        });
    },
    /* ============================================================
     * Origen de las sugerencias de palabras clave generadas con IA.
     * genera_pc.fuente puede indicar "pdf" o "resumen".
     * ============================================================ */
    sufijo_fuente_ia: function(fuente){
        fuente = String(fuente || '').trim().toLowerCase();
        if(fuente === 'pdf'){
            return ' (A partir de PDF)';
        }
        if(fuente === 'resumen'){
            return ' (A partir de Resumen)';
        }
        return '';
    },
    actualiza_titulos_fuente_ia: function(fuente){
        var sufijo = class_av.sufijo_fuente_ia(fuente);
        $('#titulo_palabras_clave_ia').text(
            'Palabras clave' + sufijo
        );
        $('#titulo_keywords_ia').text(
            'Keywords' + sufijo
        );
    },
    /*
     * ============================================================
     * MODO CONSULTA (icono de ojo)
     * ============================================================
     * Aquí NO se consulta genera_pc, palabras_sustituye ni los catálogos
     * de palabras. Únicamente se muestran los valores que ya quedaron
     * almacenados en article.palabraClave / article.keyword.
     *
     * Las disciplinas y subdisciplinas no se tocan aquí: setArticulo()
     * ya las coloca directamente desde documentoJSON, es decir, desde
     * lo almacenado en article.
     */
    palabras_clave_almacenadas: function(){
        var documento = (
            class_av.var.documentoJSON &&
            class_av.var.documentoJSON.length > 0
        ) ? class_av.var.documentoJSON[0] : {};

        var listaAlmacenada = function(valor){
            if(valor === undefined || valor === null || valor === ''){
                return [];
            }

            var lista = valor;
            if(typeof valor === 'string'){
                var limpio = valor.trim();
                if(limpio === '' || limpio.toLowerCase() === 'null'){
                    return [];
                }
                try{
                    lista = JSON.parse(limpio);
                }catch(e){
                    lista = [limpio];
                }
            }

            if(!Array.isArray(lista)){
                lista = [lista];
            }

            var vistos = {};
            var salida = [];

            $.each(lista, function(i,val){
                if(val === undefined || val === null){
                    return;
                }

                var termino = String(val).trim();
                if(termino === ''){
                    return;
                }

                /*
                 * El almacenamiento histórico puede conservar:
                 *   termino-original-sustituye-termino-elegido
                 * Para consulta mostramos el término finalmente guardado.
                 */
                var marca = '-sustituye-';
                if(termino.indexOf(marca) !== -1){
                    var partes = termino.split(marca);
                    termino = String(partes[partes.length - 1] || '').trim();
                }

                var llave = class_av.pc_clave_literal(termino);
                if(termino !== '' && !vistos[llave]){
                    vistos[llave] = true;
                    salida.push(termino);
                }
            });

            return salida;
        };

        var escHtml = function(valor){
            return String(valor || '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        };

        var subdisciplinasOcultas = class_av.pc_subdisciplinas_de_registro(documento);
        var palabras = class_av.pc_ocultar_subdisciplinas(
            listaAlmacenada(documento.palabraClave), subdisciplinasOcultas
        );
        var subdisciplinasOcultasEn = class_av.pc_subdisciplinas_ingles_de_registro(documento);
        var keywords = class_av.pc_ocultar_subdisciplinas(
            listaAlmacenada(documento.keyword), subdisciplinasOcultasEn
        );

        /*
         * El ojo sigue mostrando únicamente lo almacenado en article, pero para
         * presentarlo correctamente resolvemos ESAS pocas palabras contra el
         * catálogo vigente. No descargamos el catálogo completo ni consultamos
         * genera_pc.
         */
        var pintaLista = function(lista, idioma, selectorExactas, selectorAprox){
            var exactas = [];
            var aproximadas = [];

            $.each(lista || [], function(i, termino){
                termino = String(termino || '').trim();
                var encontrado = class_av.catalogo_pc_buscar_estricto(termino, idioma) ||
                                 class_av.catalogo_pc_buscar(termino, idioma);
                var exacta = !!encontrado;
                // Este término YA fue guardado por el analista; mostrar su
                // superficie tal cual, no otra variante localizada en la caché.
                var terminoMostrar = termino;
                var num = exacta ? Number(encontrado.num || 0) : 0;
                var claseIdioma = (idioma === 'eng') ? 'keyword' : 'esp';
                var claseTipo = exacta ? 'pc-exacta' : 'pc-aprox';
                var id = 'stored-' + idioma + '-' + i + '-' + class_utils.slug(terminoMostrar);

                var html =
                    '<div class="pc-chip-item" data-pc-num="' + num + '">' +
                        '<button id="' + id + '" type="button" ' +
                                'class="btn badge-warning ' + claseIdioma + ' palabra_clave pc-chip ' + claseTipo + '" ' +
                                'data-pc-term="' + escHtml(terminoMostrar) + '" ' +
                                'data-pc-tipo="' + (exacta ? 'exacta' : 'aprox') + '" ' +
                                'data-pc-num="' + num + '" title="' + (exacta ? 'En catálogo Biblat' : 'Fuera del catálogo Biblat') + '">' +
                            '<span class="pc-chip-text">' + escHtml(terminoMostrar) + '</span>' +
                            '<span class="badge">' + num + '</span>' +
                        '</button>' +
                    '</div>';

                (exacta ? exactas : aproximadas).push({
                    html: html,
                    num: num,
                    texto: terminoMostrar.toLowerCase()
                });
            });

            var ordena = function(a,b){
                if(b.num !== a.num) return b.num - a.num;
                return a.texto.localeCompare(b.texto);
            };
            exactas.sort(ordena);
            aproximadas.sort(ordena);

            $(selectorExactas).html(exactas.map(function(x){ return x.html; }).join(''));
            $(selectorAprox).html(aproximadas.map(function(x){ return x.html; }).join(''));
        };

        var pintar = function(){
            class_av.actualiza_titulos_fuente_ia('');
            $('#clasificacion_ayuda_ia').hide();
            $('.ia-sugerencia, .evidencia-box, .clasificacion-origen').hide();
            $('#div_cargando_pc').hide();

            $('#titulo_palabras_clave_ia').text('Palabras clave almacenadas');
            $('#titulo_keywords_ia').text('Keywords almacenadas');
            $('#div_palabras_clave_texto .pc-ayuda-ia').hide();

            // En consulta reutilizamos la misma distribución verde/naranja del flujo editable.
            $('#div_palabras_clave_autor, #div_palabras_clave, #div_palabras_clave2, #div_palabras_clave_n').hide();
            $('#div_keywords_guardadas_interno, #div_keywords_n').hide();
            $('#add-palabra, #add-keyword').hide();
            $('#palabras_clave_n, #keywords_n, #palabras_clave_autores, #keywords_guardadas').empty();

            $('#palabras_catalogo, #otras_palabras, #keywords_catalogo, #otras_keywords').empty();

            pintaLista(palabras, 'esp', '#palabras_catalogo', '#otras_palabras');
            pintaLista(keywords, 'eng', '#keywords_catalogo', '#otras_keywords');

            $('#div_palabras_clave_texto').toggle(palabras.length > 0);
            $('#div_palabras').toggle(palabras.length > 0);

            $('#div_keywords_texto').toggle(keywords.length > 0);
            $('#div_keywords').toggle(keywords.length > 0);
            $('#div_keywords_catalogo_interno, #div_otras_keywords_interno').toggle(keywords.length > 0);

            class_av.var.count_palabras_clave = palabras.length;
            class_av.var.count_keywords = keywords.length;
            class_av.var.palabras_clave_n = [];
            class_av.var.keywords_n = [];

            // Los chips recién creados también deben quedar bloqueados.
            class_av.aplicar_modo_solo_lectura(true);
        };

        if((palabras.length > 0 || keywords.length > 0) && typeof class_av.catalogo_pc_resolver === 'function'){
            $('#div_cargando_pc').show();
            class_av.catalogo_pc_resolver(null).always(function(){
                pintar();
            });
        }else{
            pintar();
        }
    },

    palabras_clave: function(){
        /*
         * Restaura los textos del flujo editable por si anteriormente se
         * abrió un registro finalizado mediante el ojo.
         */
        $('#titulo_palabras_clave_ia').text('Palabras clave seleccionadas con IA');
        $('#titulo_keywords_ia').text('Keywords seleccionadas con IA');
        $('#div_palabras_clave_texto .pc-ayuda-ia').show();

        // Evita conservar temporalmente el origen del artículo anterior.
        class_av.actualiza_titulos_fuente_ia('');

        var features = (typeof cons !== 'undefined' && cons.features) ? cons.features : {};

        /*
         * El panel PC normal se libera con un interruptor independiente.
         * Excepción de compatibilidad: los artículos de captura manual completa
         * conservan la sección aunque el switch esté apagado, pero sin activar
         * asignadoPC/fechaAsignadoPC/estatusPC.
         */
        var capturaManualLegacyPC = class_av.es_captura_manual_pc_legacy(
            class_av.var.documentoJSON && class_av.var.documentoJSON.length ? class_av.var.documentoJSON[0] : {}
        );
        var presentacionPCLegacy = (
            capturaManualLegacyPC &&
            features.mostrar_flujo_palabras_clave !== true
        );
        $('#panelPalabrasClave').toggleClass('pc-presentacion-legacy', presentacionPCLegacy);

        if(features.mostrar_flujo_palabras_clave !== true && !capturaManualLegacyPC){
            $('#panelPalabrasClave, #div_palabras_clave_texto, #div_keywords_texto, #div_cargando_pc').hide();
            return;
        }

        /*
         * Los Editores no realizan la revisión de palabras clave. Aunque el
         * interruptor general se habilite, las propuestas IA de palabras se
         * reservan para los demás perfiles.
         */
        var mostrarIAPalabras =
            (features.mostrar_ia_palabras_clave === true) &&
            (cons.rol.val !== 'Editor');

        var mostrarIADisciplinas = (features.mostrar_ia_disciplinas === true);

        /*
         * La leyenda de clasificación no se muestra sólo por tener activo el
         * switch: se activará más abajo únicamente si ESTE artículo tiene una
         * sugerencia/evidencia real en genera_pc.
         */
        $('#clasificacion_ayuda_ia').hide();

        // Limpia la presentación de palabras del artículo anterior.
        $.each([
            '#div_palabras_clave_autor', '#div_palabras', '#div_palabras_clave',
            '#div_palabras_clave2', '#div_palabras_clave_n', '#div_keywords_texto', '#div_keywords',
            '#div_keywords_n', '#add-palabra', '#add-keyword'
        ], function(i,val){
            $(val).hide();
        });

        $('#palabras_clave_autores, #palabras_catalogo, #otras_palabras, #palabras_clave_n, #keywords_guardadas, #keywords_catalogo, #otras_keywords, #keywords_n').empty();
        $('#div_keywords_guardadas_interno, #div_keywords_catalogo_interno, #div_otras_keywords_interno').hide();
        $('#div_palabras_clave_texto, #div_keywords_texto').hide();
        $('#div_cargando_pc').toggle(mostrarIAPalabras || mostrarIADisciplinas);

        $.when(
            class_utils.getResource('/datos/tabla_by_campo_fdw/genera_pc_tmp/sistema/'+class_av.var.sistema, true),
            class_utils.getResource('/datos/palabras_sustituye', true)
        )
        .then(function(resp_pc, resp_sustituye){
            resp_sustituye = resp_sustituye[0] || [];
            class_av.var.palabras_sustituye = resp_sustituye;

            var registros_pc = resp_pc[0];
            var registro_pc = null;
            if(Array.isArray(registros_pc) && registros_pc.length > 0){
                registro_pc = registros_pc[0];
            }

            /* Resuelve una sola vez por artículo sólo los términos relevantes. */
            if(class_av.var.catalogo_pc_sistema !== class_av.var.sistema){
                class_av.var.catalogo_pc_sistema = class_av.var.sistema;
                class_av.var.palabras_clave0 = [];
                class_av.var.keywords0 = [];
                class_av.catalogo_pc_resolver(registro_pc).always(function(){
                    class_av.palabras_clave();
                });
                return;
            }

            /*
             * Muestra de qué insumo salió la generación de palabras IA.
             * Para registros antiguos sin fuente se conserva el título normal.
             */
            class_av.actualiza_titulos_fuente_ia(
                registro_pc !== null ? registro_pc.fuente : ''
            );

            /*
             * genera_pc ahora devuelve:
             *   biblat_exactas
             *   biblat_sugerencias
             *   biblat_exactas_en
             *   biblat_sugerencias_en
             *
             * Para la presentación se usan únicamente esos cuatro campos.
             * article.palabraClave y article.keyword no se muestran aquí.
             */
            var jsonSeguro = function(valor, defecto){
                if(valor === undefined || valor === null || valor === ''){
                    return defecto;
                }
                if(typeof valor !== 'string'){
                    return valor;
                }
                var limpio = valor.trim();
                if(limpio === '' || limpio.toLowerCase() === 'sin resultado'){
                    return defecto;
                }
                try{
                    return JSON.parse(limpio);
                }catch(e){
                    return defecto;
                }
            };

            var listaTerminos = function(valor){
                var lista = jsonSeguro(valor, []);
                if(!Array.isArray(lista)){
                    return [];
                }

                var vistos = {};
                var salida = [];
                $.each(lista, function(i,val){
                    if(val === undefined || val === null){
                        return;
                    }
                    var termino = String(val).trim();
                    if(termino === '' || termino.toLowerCase() === 'sin resultado'){
                        return;
                    }
                    var llave = termino.toLowerCase();
                    if(!vistos[llave]){
                        vistos[llave] = true;
                        salida.push(termino);
                    }
                });
                return salida;
            };

            var listaAproximaciones = function(valor){
                if(valor === undefined || valor === null || valor === ''){
                    return [];
                }

                var lista = valor;
                if(typeof valor === 'string'){
                    var limpio = valor.trim();
                    if(limpio === ''){
                        return [];
                    }
                    if(limpio.charAt(0) === '['){
                        lista = jsonSeguro(limpio, []);
                    }else{
                        lista = limpio.split(',');
                    }
                }

                if(!Array.isArray(lista)){
                    return [];
                }

                var vistos = {};
                var salida = [];
                $.each(lista, function(i,val){
                    if(val === undefined || val === null){
                        return;
                    }
                    var termino = String(val).trim();
                    if(termino === ''){
                        return;
                    }
                    var llave = termino.toLowerCase();
                    if(!vistos[llave]){
                        vistos[llave] = true;
                        salida.push(termino);
                    }
                });
                return salida;
            };

            var listaSugerencias = function(valor){
                var lista = jsonSeguro(valor, []);
                if(!Array.isArray(lista)){
                    return [];
                }

                var salida = [];
                $.each(lista, function(i,val){
                    if(val === undefined || val === null || typeof val !== 'object'){
                        return;
                    }
                    var palabra = (val.palabra === undefined || val.palabra === null) ? '' : String(val.palabra).trim();
                    var aproximaciones = listaAproximaciones(val.aproximaciones);
                    if(palabra !== '' || aproximaciones.length > 0){
                        salida.push({
                            palabra: palabra,
                            aproximaciones: aproximaciones
                        });
                    }
                });
                return salida;
            };

            var normaliza = function(valor){
                return String(valor || '').trim().toLowerCase();
            };

            var contiene = function(lista, termino){
                var buscado = normaliza(termino);
                var encontrado = false;
                $.each(lista, function(i,val){
                    if(normaliza(val) === buscado){
                        encontrado = true;
                        return false;
                    }
                });
                return encontrado;
            };

            var numeroCatalogo = function(termino, idioma){
                var encontrado = class_av.catalogo_pc_buscar(termino, idioma);
                return encontrado ? Number(encontrado.num || 0) : 0;
            };


            /*
             * Consulta el catálogo vigente, no la clasificación histórica de
             * genera_pc. Esto permite detectar una palabra que originalmente fue
             * aproximación pero que hoy ya existe exactamente en Biblat.
             */
            var infoCatalogoExactoActual = function(termino, idioma){
                termino = class_av.catalogo_pc_mayuscula_inicial(termino);
                var encontrado = class_av.catalogo_pc_buscar(termino, idioma);
                if(!encontrado){
                    return {
                        existe:false,
                        valor:class_av.catalogo_pc_mayuscula_inicial(termino),
                        num:0
                    };
                }
                return {
                    existe:true,
                    // El catálogo decide la grafía, no el texto devuelto por IA.
                    valor:String(encontrado.valor || termino).trim(),
                    num:Number(encontrado.num || 0)
                };
            };

            // Botón seleccionable. Los generados por IA no llevan lápiz.
            // tipo: exacta (verde) o aprox (naranja).
            // grupo identifica alternativas relacionadas; NO impone exclusividad.
            var botonCatalogo = function(termino, idioma, prefijo, indice, grupo, tipo){
                // Sólo las exactas mantienen la superficie literal del catálogo.
                // Las aproximaciones conservan la presentación existente.
                termino = (tipo === 'exacta') ? String(termino || '').trim() :
                    class_av.catalogo_pc_mayuscula_inicial(termino);
                var claseIdioma = (idioma === 'eng') ? 'keyword' : 'esp';
                var slug = class_utils.slug(termino);
                var id = prefijo + '-' + indice + '-' + slug;
                var num = numeroCatalogo(termino, idioma);
                var atributoGrupo = grupo ? ' data-pc-grupo="'+grupo+'"' : '';
                var claseGrupo = grupo ? ' pc-opcion-grupo' : '';
                tipo = (tipo === 'exacta') ? 'exacta' : 'aprox';
                var claseTipo = (tipo === 'exacta') ? ' pc-exacta' : ' pc-aprox';

                return '<div class="pc-chip-item" data-pc-num="'+num+'">' +
                       '<button id="'+id+'" class="btn badge-secondary '+claseIdioma+' palabra_clave pc-chip'+claseGrupo+claseTipo+'"' +
                       atributoGrupo + ' data-pc-term="'+String(termino).replace(/"/g, '&quot;')+'" data-pc-tipo="'+tipo+'" data-pc-num="'+num+'" type="button">' +
                       termino + ' <span class="badge">' + num + '</span>' +
                       '<div id="'+id+'-sustituye"></div>' +
                       '</button></div>';
            };

            /* ============================
             * CLASIFICACIÓN TEMÁTICA Y EVIDENCIAS
             * genera_pc.disciplinas y genera_pc.evidencias
             * ============================ */
            var disciplinas_pc = {};
            var evidencias_pc = {};

            if(registro_pc !== null){
                disciplinas_pc = jsonSeguro(registro_pc.disciplinas, {});
                evidencias_pc = jsonSeguro(registro_pc.evidencias, {});
            }

            if(!disciplinas_pc || typeof disciplinas_pc !== 'object' || Array.isArray(disciplinas_pc)){
                disciplinas_pc = {};
            }
            if(!evidencias_pc || typeof evidencias_pc !== 'object' || Array.isArray(evidencias_pc)){
                evidencias_pc = {};
            }

            var razonEvidencia = function(valor){
                if(valor === undefined || valor === null){
                    return '';
                }
                if(typeof valor === 'string'){
                    return valor.trim();
                }
                if(typeof valor === 'object'){
                    if(valor.razon !== undefined && valor.razon !== null){
                        return String(valor.razon).trim();
                    }
                    if(valor.evidencia !== undefined && valor.evidencia !== null){
                        return String(valor.evidencia).trim();
                    }
                }
                return '';
            };

            /*
             * La ayuda "Revise la sugerencia..." sólo tiene sentido cuando
             * existen datos IA para la clasificación de este artículo.
             *
             * Esto cubre, sin depender de cómo se insertó el registro:
             *   - artículos agregados por un Editor;
             *   - artículos agregados manualmente por un Analista;
             *   - cualquier otro registro que aún no tenga genera_pc.
             */
            var limpiaValorIA = function(valor){
                var texto = (valor === undefined || valor === null) ? '' : String(valor).trim();
                var mayus = texto.toUpperCase();
                if(texto === '' || mayus === 'SIN' || mayus === 'SIN RESULTADO' || mayus === 'NULL'){
                    return '';
                }
                return texto;
            };

            var tieneIADisciplinas = false;
            $.each([1,2,3], function(i,n){
                var discIA = limpiaValorIA(disciplinas_pc['disciplina'+n]);
                var subIA1 = limpiaValorIA(disciplinas_pc['subdisciplina'+n]);
                var subIA2 = limpiaValorIA(disciplinas_pc['subdisciplina'+n+'b']);
                var evDisc = razonEvidencia(evidencias_pc['disciplina'+n]);
                var evSub1 = razonEvidencia(evidencias_pc['subdisciplina'+n]);
                var evSub2 = razonEvidencia(evidencias_pc['subdisciplina'+n+'b']);

                if(discIA !== '' || subIA1 !== '' || subIA2 !== '' || evDisc !== '' || evSub1 !== '' || evSub2 !== ''){
                    tieneIADisciplinas = true;
                    return false;
                }
            });

            $('#clasificacion_ayuda_ia').toggle(
                mostrarIADisciplinas && tieneIADisciplinas
            );

            var creaTarjetaSugerenciaClasificacion = function(valor, evidencia, etiqueta, onUsar){
                var $card = $('<div>')
                    .addClass('clasificacion-sugerencia-card')
                    .attr('data-valor', valor);

                var $cabecera = $('<div>').addClass('clasificacion-sugerencia-cabecera');

                /*
                 * La etiqueta queda fija y sólo el valor sugerido es clicable.
                 * El espacio entre ambos se controla por CSS para que se vea
                 * como un tab después de los dos puntos.
                 */
                var textoEtiqueta = String(etiqueta || 'Sugerencia').trim().toUpperCase();
                var $seleccion = $('<div>').addClass('clasificacion-sugerencia-seleccion');
                $seleccion.append(
                    $('<span>')
                        .addClass('clasificacion-sugerencia-etiqueta')
                        .text(textoEtiqueta + ':')
                );

                var $seleccionar = $('<button>', {
                    type: 'button',
                    class: 'clasificacion-sugerencia-seleccionar-link',
                    title: 'Seleccionar ' + valor
                }).append(
                    $('<span>')
                        .addClass('clasificacion-sugerencia-valor')
                        .text(valor)
                );

                $seleccionar.on('click', function(e){
                    e.preventDefault();
                    e.stopPropagation();
                    if(typeof onUsar === 'function'){
                        onUsar();
                    }
                    return false;
                });

                $seleccion.append($seleccionar);
                $cabecera.append($seleccion);

                if(evidencia !== ''){
                    var $ayuda = $('<button>', {
                        type: 'button',
                        class: 'clasificacion-sugerencia-ayuda',
                        title: 'Ver sustento',
                        'aria-label': 'Ver sustento de la sugerencia',
                        'aria-expanded': 'false'
                    }).append($('<i>', {
                        class: 'fa fa-question-circle',
                        'aria-hidden': 'true'
                    }));

                    var $evidencia = $('<div>')
                        .addClass('clasificacion-sugerencia-evidencia')
                        .hide();
                    $evidencia.append(
                        $('<div>')
                            .addClass('clasificacion-sugerencia-evidencia-texto')
                            .text(evidencia)
                    );

                    $ayuda.on('click', function(e){
                        e.preventDefault();
                        e.stopPropagation();
                        var abierto = $(this).attr('aria-expanded') === 'true';
                        $(this)
                            .attr('aria-expanded', abierto ? 'false' : 'true')
                            .attr('title', abierto ? 'Ver sustento' : 'Ocultar sustento');
                        $evidencia.stop(true, true).slideToggle(140);
                        return false;
                    });

                    $cabecera.append($ayuda);
                    $card.append($cabecera).append($evidencia);
                }else{
                    $card.append($cabecera);
                }

                return $card;
            };

            var preparaSugerenciaDisciplina = function(n, valorIA, evidencia){
                var $campo = $('#disciplina'+n);
                var $contenedor = $('#sugerencias-disciplina'+n);

                valorIA = limpiaValorIA(valorIA);
                evidencia = String(evidencia || '').trim();

                $campo.data('ia-sugerida', valorIA);
                $campo.data('ia-evidencia', evidencia);
                $contenedor.empty().hide();

                if(valorIA === ''){
                    return;
                }

                var $card = creaTarjetaSugerenciaClasificacion(
                    valorIA,
                    evidencia,
                    'Sugerencia',
                    function(){
                        if(class_av.var.solo_lectura === true){
                            return false;
                        }

                        var existe = false;
                        $campo.find('option').each(function(){
                            if(String($(this).val() || '').trim() === valorIA){
                                existe = true;
                                return false;
                            }
                        });
                        if(!existe){
                            $campo.append(new Option(valorIA, valorIA));
                        }

                        $campo.val(valorIA).trigger('change');
                        class_av.var.cambios_documento = (true && !class_av.var.cambios_de_inicio);
                    }
                );

                $contenedor.append($card);
                class_av.actualiza_sugerencias_disciplina(n);
            };

            var preparaSugerenciasSubdisciplina = function(n, sugerencias){
                var $campo = $('#subdisciplina'+n);
                var $contenedor = $('#sugerencias-subdisciplina'+n);
                var vistas = {};
                var valores = [];

                $contenedor.empty().hide();

                $.each(sugerencias || [], function(i, item){
                    var valor = limpiaValorIA(item.valor);
                    var evidencia = String(item.evidencia || '').trim();
                    var clave = valor.toLowerCase();

                    if(valor === '' || vistas[clave]){
                        return;
                    }
                    vistas[clave] = true;
                    valores.push(valor);

                    var $card = creaTarjetaSugerenciaClasificacion(
                        valor,
                        evidencia,
                        'Sugerencia ' + valores.length,
                        function(){
                            if(class_av.var.solo_lectura === true){
                                return false;
                            }

                            var existe = false;
                            $campo.find('option').each(function(){
                                if(String($(this).val() || '').trim() === valor){
                                    existe = true;
                                    return false;
                                }
                            });
                            if(!existe){
                                $campo.append(new Option(valor, valor));
                            }

                            $campo.val(valor).trigger('change');
                            class_av.var.cambios_documento = (true && !class_av.var.cambios_de_inicio);
                        }
                    );

                    $contenedor.append($card);
                });

                $campo.data('ia-sugerencias', valores);
                class_av.actualiza_sugerencias_subdisciplina(n);
            };

            $.each([1,2,3], function(i,n){
                var discIA = limpiaValorIA(disciplinas_pc['disciplina'+n]);
                var subIA1 = limpiaValorIA(disciplinas_pc['subdisciplina'+n]);
                var subIA2 = limpiaValorIA(disciplinas_pc['subdisciplina'+n+'b']);
                var evDisc = razonEvidencia(evidencias_pc['disciplina'+n]);
                var evSub1 = razonEvidencia(evidencias_pc['subdisciplina'+n]);
                var evSub2 = razonEvidencia(evidencias_pc['subdisciplina'+n+'b']);

                if(mostrarIADisciplinas){
                    preparaSugerenciaDisciplina(n, discIA, evDisc);
                    preparaSugerenciasSubdisciplina(n, [
                        {valor: subIA1, evidencia: evSub1},
                        {valor: subIA2, evidencia: evSub2}
                    ]);

                    class_av.actualiza_evidencia_clasificacion('disciplina', n);
                    class_av.actualiza_evidencia_clasificacion('subdisciplina', n);
                }else{
                    $('#disciplina'+n)
                        .removeData('ia-sugerida')
                        .removeData('ia-evidencia');
                    $('#subdisciplina'+n).removeData('ia-sugerencias');

                    $('#sugerencias-disciplina'+n+', #sugerencias-subdisciplina'+n).empty().hide();
                    $('#clasificacion-origen-'+n).hide();
                }
            });

            $('.evidencia-toggle').off('click').on('click', function(){
                var target = $(this).data('target');
                var $texto = $('#'+target);
                if($texto.hasClass('expandida')){
                    $texto.removeClass('expandida').addClass('colapsada');
                    $(this).text('Ver más');
                }else{
                    $texto.removeClass('colapsada').addClass('expandida');
                    $(this).text('Ver menos');
                }
            });

            var exactas = listaTerminos(registro_pc !== null ? registro_pc.biblat_exactas : null);
            var sugerencias = listaSugerencias(registro_pc !== null ? registro_pc.biblat_sugerencias : null);
            var exactas_en = listaTerminos(registro_pc !== null ? registro_pc.biblat_exactas_en : null);
            var sugerencias_en = listaSugerencias(registro_pc !== null ? registro_pc.biblat_sugerencias_en : null);

            var tiene_ia_esp = (exactas.length > 0 || sugerencias.length > 0);
            var tiene_ia_en = (exactas_en.length > 0 || sugerencias_en.length > 0);

            /*
             * Las propuestas siempre vienen de genera_pc. Los términos cosechados
             * de article.palabraClave/keyword NO se preseleccionan automáticamente.
             * Solo con PC R/C se restauran decisiones guardadas por el analista,
             * incluso múltiples alternativas de un mismo grupo y términos manuales.
             */
            var estatus_pc_actual = '';
            if(class_av.var.documentoJSON && class_av.var.documentoJSON[0]){
                estatus_pc_actual = String(class_av.var.documentoJSON[0].estatusPC || '').toUpperCase();
            }
            // A/NULL: nunca marcar automáticamente términos cosechados.
            // R/C: recuperar sólo las decisiones ya guardadas por el analista.
            // Captura manual heredada: restaurar tras guardar Artículo (R/C/P).
            var estatus_normal_actual = String((class_av.var.documentoJSON[0] || {}).estatus || '').toUpperCase();
            var hay_guardado_analista = (['R','C'].indexOf(estatus_pc_actual) !== -1) ||
                (capturaManualLegacyPC && ['R','C','P'].indexOf(estatus_normal_actual) !== -1);

            var terminoGuardadoVisible = function(valor){
                var termino = String(valor || '').trim();
                var marca = '-sustituye-';
                if(termino.indexOf(marca) !== -1){
                    var partes = termino.split(marca);
                    termino = String(partes[partes.length - 1] || '').trim();
                }
                return termino;
            };

            var listaGuardada = function(valor){
                /*
                 * Los términos almacenados sólo se aplican como selección si ya
                 * existe un guardado de revisión PC (o guardado manual legado).
                 */
                // listaTerminos() agrupa ignorando mayúsculas; eso es válido
                // para propuestas IA, pero NO para decisiones humanas guardadas.
                var lista = class_av.pc_lista_almacenada(valor);
                var salida = [];
                var vistos = {};
                $.each(lista, function(i,val){
                    var termino = terminoGuardadoVisible(val);
                    var llave = class_av.pc_clave_literal(termino);
                    if(llave !== '' && !vistos[llave]){
                        vistos[llave] = true;
                        salida.push(termino);
                    }
                });
                return salida;
            };

            var subdisciplinasOcultas = class_av.pc_subdisciplinas_de_registro(
                (class_av.var.documentoJSON && class_av.var.documentoJSON[0]) || {}
            );
            var palabras_guardadas_analista = listaGuardada(
                class_av.pc_ocultar_subdisciplinas(
                    class_av.var.documentoJSON && class_av.var.documentoJSON[0]
                        ? class_av.var.documentoJSON[0].palabraClave
                        : null,
                    subdisciplinasOcultas
                )
            );
            var subdisciplinasOcultasEn = class_av.pc_subdisciplinas_ingles_de_registro(
                (class_av.var.documentoJSON && class_av.var.documentoJSON[0]) || {}
            );
            var keywords_guardadas_analista = listaGuardada(
                class_av.pc_ocultar_subdisciplinas(
                    class_av.var.documentoJSON && class_av.var.documentoJSON[0]
                        ? class_av.var.documentoJSON[0].keyword
                        : null,
                    subdisciplinasOcultasEn
                )
            );

            /*
             * Revalida únicamente las palabras que históricamente quedaron en
             * biblat_sugerencias. Si la palabra original ya existe exactamente en
             * el catálogo vigente, deja de ser un grupo de aproximaciones: se
             * incorpora a las exactas (verde) y ya no se muestran sugerencias.
             *
             * Excepción: si el analista ya había guardado otra alternativa del
             * mismo grupo, conservamos el grupo para no sustituir silenciosamente
             * una decisión previa. En ese caso la palabra original, si hoy ya está
             * en catálogo, se considera exacta cuando vuelva a elegirse.
             */
            var revalidaSugerenciasConCatalogoActual = function(lista, idioma, guardadas){
                var promovidas = [];
                var restantes = [];
                var vistasPromovidas = {};

                $.each(lista || [], function(i,item){
                    var original = String((item && item.palabra) || '').trim();
                    if(original === ''){
                        restantes.push(item);
                        return;
                    }

                    var info = infoCatalogoExactoActual(original, idioma);
                    if(!info.existe){
                        restantes.push(item);
                        return;
                    }

                    var miembros = [original].concat((item && item.aproximaciones) || []);
                    var guardadaDistinta = false;
                    $.each(guardadas || [], function(j,g){
                        var ng = normaliza(g);
                        var pertenece = false;
                        $.each(miembros, function(k,m){
                            if(normaliza(m) === ng){
                                pertenece = true;
                                return false;
                            }
                        });
                        if(pertenece && ng !== normaliza(original)){
                            guardadaDistinta = true;
                            return false;
                        }
                    });

                    if(guardadaDistinta){
                        restantes.push(item);
                        return;
                    }

                    var llave = normaliza(info.valor);
                    if(llave !== '' && !vistasPromovidas[llave]){
                        vistasPromovidas[llave] = true;
                        promovidas.push(info.valor);
                    }
                });

                return {promovidas:promovidas, restantes:restantes};
            };

            var mezclaTerminosUnicos = function(base, extras){
                var salida = [];
                var vistos = {};
                $.each((base || []).concat(extras || []), function(i,t){
                    var termino = String(t || '').trim();
                    var llave = normaliza(termino);
                    if(llave !== '' && !vistos[llave]){
                        vistos[llave] = true;
                        salida.push(termino);
                    }
                });
                return salida;
            };

            var revalidacion_esp = revalidaSugerenciasConCatalogoActual(
                sugerencias, 'esp', palabras_guardadas_analista
            );
            exactas = mezclaTerminosUnicos(exactas, revalidacion_esp.promovidas);
            sugerencias = revalidacion_esp.restantes;

            var revalidacion_eng = revalidaSugerenciasConCatalogoActual(
                sugerencias_en, 'eng', keywords_guardadas_analista
            );
            exactas_en = mezclaTerminosUnicos(exactas_en, revalidacion_eng.promovidas);
            sugerencias_en = revalidacion_eng.restantes;

            // Si no existe genera_pc o no hay palabras generadas en ningún idioma,
            // se conserva la captura manual desde cero.
            var modo_manual_pc = (
                registro_pc === null ||
                (!tiene_ia_esp && !tiene_ia_en)
            );
            // Los Select2 consultan al servidor bajo demanda; no construimos 300k <option>.
            class_av.var.palabras_clave = '';
            class_av.var.keywords = '';

            /* ============================
             * PRESENTACIÓN DE PALABRAS IA
             *
             * Verde: términos presentes en el catálogo Biblat.
             * Naranja: aproximaciones originales fuera del catálogo.
             *
             * Cada sugerencia elegida sale definitivamente del desplegable de
             * ese grupo durante la edición y se incorpora como óvalo verde,
             * seleccionable/deseleccionable por separado. Se permiten varias.
             * ============================ */
            class_av.var.count_palabras_clave = 0;
            class_av.var.count_keywords = 0;

            $('#div_palabras_clave_autor, #div_keywords_guardadas_interno').hide();
            $('#palabras_clave_autores, #keywords_guardadas').empty();

            var ordenaTerminosPorOcurrencias = function(lista, idioma){
                return (lista || []).slice().sort(function(a,b){
                    var nb = Number(numeroCatalogo(b, idioma) || 0);
                    var na = Number(numeroCatalogo(a, idioma) || 0);
                    if(nb !== na){
                        return nb - na;
                    }
                    return String(a || '').localeCompare(String(b || ''), 'es', {sensitivity:'base'});
                });
            };

            // Canonizar las EXACTAS heredadas de genera_pc con la grafía
            // recuperada de Biblat, SIN modificar los campos almacenados en genera_pc.
            exactas = mezclaTerminosUnicos(exactas.map(function(t){
                return infoCatalogoExactoActual(t, 'esp').valor;
            }), []);
            exactas_en = mezclaTerminosUnicos(exactas_en.map(function(t){
                return infoCatalogoExactoActual(t, 'eng').valor;
            }), []);
            exactas = ordenaTerminosPorOcurrencias(exactas, 'esp');
            exactas_en = ordenaTerminosPorOcurrencias(exactas_en, 'eng');

            var htmlOpcionSugerencia = function(termino, idioma, tipo){
                termino = class_av.catalogo_pc_mayuscula_inicial(termino);
                var num = numeroCatalogo(termino, idioma);
                return '<li>' +
                           '<button type="button" class="pc-sugerencia-opcion" ' +
                                   'data-pc-term="'+String(termino).replace(/"/g, '&quot;')+'" ' +
                                   'data-pc-tipo="'+tipo+'" data-pc-num="'+num+'">' +
                               termino + ' <span class="badge">'+num+'</span>' +
                           '</button>' +
                       '</li>';
            };

            var htmlGrupoSugerencia = function(item, idioma, indice, prefijo, grupo, usadas){
                var originales = [];
                var original = class_av.catalogo_pc_mayuscula_inicial(item.palabra);
                var aproximaciones = ordenaTerminosPorOcurrencias(item.aproximaciones || [], idioma);
                var vistasGrupo = {};

                if(original !== ''){
                    var infoOriginalActual = infoCatalogoExactoActual(original, idioma);
                    var terminoOriginal = infoOriginalActual.existe ? infoOriginalActual.valor : original;
                    vistasGrupo[normaliza(terminoOriginal)] = true;
                    originales.push({
                        termino: terminoOriginal,
                        tipo: infoOriginalActual.existe ? 'exacta' : 'aprox'
                    });
                }

                $.each(aproximaciones, function(j,aprox){
                    var llave = normaliza(aprox);
                    if(llave === '' || vistasGrupo[llave] || usadas[llave]){
                        return;
                    }
                    vistasGrupo[llave] = true;
                    usadas[llave] = true;
                    originales.push({
                        termino: class_av.catalogo_pc_mayuscula_inicial(aprox),
                        tipo: 'exacta'
                    });
                });

                if(originales.length === 0){
                    return '';
                }

                var lider = originales[0];
                var opciones = originales.slice(1);
                var tipoPrefijo = lider.tipo === 'exacta' ? prefijo+'e' : prefijo+'a';
                var htmlLider = botonCatalogo(lider.termino, idioma, tipoPrefijo, indice, grupo, lider.tipo);
                var numLider = numeroCatalogo(lider.termino, idioma);
                var idPanel = 'pc-aprox-' + grupo.replace(/[^a-zA-Z0-9_-]/g, '-');
                var html = '<div class="pc-sugerencia-item" data-pc-grupo-contenedor="'+grupo+'" ' +
                                  'data-pc-num="'+numLider+'" data-pc-lider-tipo="'+lider.tipo+'">' +
                               '<div class="pc-sugerencia-cabecera">' +
                                   '<div class="pc-principal-slot">'+htmlLider+'</div>';

                if(opciones.length){
                    html += '<button type="button" class="pc-sugerencia-toggle" data-target="'+idPanel+'" aria-expanded="false">' +
                                '<i class="fa fa-chevron-down" aria-hidden="true"></i>' +
                                '<span>Sugerencias en catálogo</span>' +
                            '</button>' +
                            '<div id="'+idPanel+'" class="pc-aproximaciones-panel">' +
                                '<ul class="pc-sugerencias-catalogo">';
                    $.each(opciones, function(i,op){
                        html += htmlOpcionSugerencia(op.termino, idioma, op.tipo);
                    });
                    html +=     '</ul>' +
                            '</div>';
                }

                html +=   '</div>' +
                        '</div>';
                return html;
            };

            if(mostrarIAPalabras && tiene_ia_esp){
                var html_exactas = '';
                var html_otras = '';
                var usadas_esp = {};
                var indice_esp = 0;

                $.each(exactas, function(i,val){
                    usadas_esp[normaliza(val)] = true;
                    html_exactas += botonCatalogo(val, 'esp', 'be', indice_esp++, '', 'exacta');
                });

                $.each(sugerencias, function(i,item){
                    var grupo = 'esp-sug-' + i;
                    html_otras += htmlGrupoSugerencia(item, 'esp', indice_esp++, 'bs', grupo, usadas_esp);
                });

                $('#palabras_catalogo').html(html_exactas);
                $('#otras_palabras').html(html_otras);

                if(html_exactas !== '' || html_otras !== ''){
                    $('#div_palabras, #div_palabras_clave_texto').show();
                }
            }else{
                $('#div_palabras').hide();
            }

            if(mostrarIAPalabras && tiene_ia_en){
                var html_exactas_en = '';
                var html_otras_en = '';
                var usadas_en = {};
                var indice_en = 0;

                $.each(exactas_en, function(i,val){
                    usadas_en[normaliza(val)] = true;
                    html_exactas_en += botonCatalogo(val, 'eng', 'ke', indice_en++, '', 'exacta');
                });

                $.each(sugerencias_en, function(i,item){
                    var grupo = 'eng-sug-' + i;
                    html_otras_en += htmlGrupoSugerencia(item, 'eng', indice_en++, 'ks', grupo, usadas_en);
                });

                $('#keywords_catalogo').html(html_exactas_en);
                $('#otras_keywords').html(html_otras_en);
                $('#div_keywords_catalogo_interno, #div_otras_keywords_interno').show();

                if(html_exactas_en !== '' || html_otras_en !== ''){
                    $('#div_keywords_texto, #div_keywords').show();
                }
            }else if(modo_manual_pc){
                $('#div_keywords_texto, #div_keywords').hide();
            }

            if(modo_manual_pc || !mostrarIAPalabras){
                $('#div_palabras_clave_texto, #div_keywords_texto, #div_keywords, #div_palabras').hide();
            }

            /*
             * Agregar palabras manualmente pertenece al flujo PC, no al switch
             * de sugerencias IA. Aunque la IA esté oculta/no disponible, el
             * analista debe poder capturar sus propias palabras cuando el flujo
             * PC esté liberado para su perfil.
             */
            var permitirAgregarPalabras = (
                cons.rol.val !== 'Editor' &&
                (features.mostrar_flujo_palabras_clave === true || capturaManualLegacyPC) &&
                !class_av.var.solo_lectura &&
                !class_av.pc_palabras_completadas()
            );

            if(permitirAgregarPalabras){
                $('#add-palabra, #add-keyword').show();
            }else{
                $('#add-palabra, #add-keyword').hide();
            }

            // Los contenedores antiguos de nuevas palabras ya no participan en la vista.
            $('#div_palabras_clave_n, #div_keywords_n').hide();

            if(class_av.var.solo_lectura){
                $('#add-palabra, #add-keyword').hide();
                class_av.aplicar_modo_solo_lectura(true);
            }

            /*
             * El original permanece en su óvalo naranja. Sólo se extraen las
             * sugerencias en catálogo cuando el analista las elige; cada una
             * pasa a las coincidencias exactas con una ficha propia.
             * La inicialización sigue reubicando grupos cuyo original ahora
             * ya existe en el catálogo.
             */
            $('.pc-sugerencia-item').each(function(){
                var $item = $(this);
                var $lider = $item.find('.pc-principal-slot .palabra_clave').first();
                // Compatibilidad: si un grupo no trae palabra original y su líder
                // inicial es una coincidencia de catálogo, se coloca desde el inicio
                // en el lado verde.
                if(String($item.attr('data-pc-lider-tipo') || '') === 'exacta'){
                    if($lider.hasClass('keyword')){
                        $('#keywords_catalogo').append($item);
                    }else{
                        $('#palabras_catalogo').append($item);
                    }
                }
            });

            /* ============================
             * CLASIFICACIÓN IA:
             * Disciplina y subdisciplina se presentan únicamente como
             * sugerencias. Ninguna se selecciona automáticamente.
             * Si el artículo ya tenía una selección almacenada, esa selección
             * se conserva porque fue cargada previamente desde article.
             * ============================ */
            if(mostrarIADisciplinas && registro_pc !== null){
                $.each([1,2,3], function(i,n){
                    setTimeout(function(){
                        class_av.actualiza_evidencia_clasificacion('disciplina', n);
                        class_av.actualiza_evidencia_clasificacion('subdisciplina', n);
                    }, 50);
                });
            }

            // Compatibilidad con respuestas antiguas que aún pudieran traer estos campos.
            if(registro_pc !== null && registro_pc.idioma !== undefined){
                $('#idioma').val(registro_pc.idioma).trigger('change');
            }
            if(registro_pc !== null && registro_pc.titulo !== undefined){
                $('#titulo').val(registro_pc.titulo);
            }

            /* ============================
             * EVENTOS DE SELECCIÓN
             * - borde verde: coincidencia exacta en catálogo
             * - borde naranja: aproximación / fuera de catálogo
             * - relleno del mismo color: se guardará
             * - sugerencias elegidas se trasladan al área verde, sin retorno
             * ============================ */
            var textoBoton = function(elemento){
                var $el = $(elemento);
                var terminoData = String($el.attr('data-pc-term') || '').trim();
                if(terminoData !== ''){
                    return terminoData;
                }
                var $copia = $el.clone();
                $copia.children().remove();
                return $copia.text().trim();
            };

            var seleccionadasUnicas = function(selector){
                var unicas = {};
                // Toda selección (incluidas las sugerencias que salieron del
                // conjunto) tiene ahora su propio botón .badge-warning.
                $(selector + '.badge-warning').each(function(){
                    var termino = class_av.pc_clave_literal(textoBoton(this));
                    if(termino !== '') unicas[termino] = true;
                });
                return Object.keys(unicas);
            };

            var pintaSeleccion = function($boton, seleccionada){
                $boton.css({'background-color':'','border-color':'','color':''});
                if(seleccionada){
                    $boton.removeClass('badge-secondary').addClass('badge-warning');
                }else{
                    $boton.removeClass('badge-warning').addClass('badge-secondary');
                }
            };

            /*
             * Orden estable de los óvalos.
             *
             * La primera vez que se ordena un contenedor se respeta el criterio
             * de ocurrencias (mayor a menor) y se fija la posición resultante en
             * data-pc-order. A partir de ese momento el orden ya no se recalcula
             * por el número del nuevo líder.
             *
             * Permite añadir términos manuales sin reordenar bruscamente las
             * propuestas ya visibles; sólo se incorpora el nuevo al final.
             */
            var ordenaContenedorPC = function($contenedor){
                if(!$contenedor || !$contenedor.length){
                    return;
                }

                var nodos = $contenedor.children().get();
                var tieneOrdenFijado = false;
                var maxOrden = -1;

                $.each(nodos, function(i,nodo){
                    var orden = $(nodo).attr('data-pc-order');
                    if(orden !== undefined && orden !== null && orden !== ''){
                        tieneOrdenFijado = true;
                        maxOrden = Math.max(maxOrden, Number(orden));
                    }
                });

                // Primera carga: ordenar por ocurrencias y fijar ese orden.
                if(!tieneOrdenFijado){
                    nodos.sort(function(a,b){
                        var na = Number($(a).attr('data-pc-num') || 0);
                        var nb = Number($(b).attr('data-pc-num') || 0);
                        if(nb !== na){
                            return nb - na;
                        }
                        return String($(a).text() || '').trim().localeCompare(String($(b).text() || '').trim(), 'es', {sensitivity:'base'});
                    });
                    $.each(nodos, function(i,nodo){
                        $(nodo).attr('data-pc-order', i);
                        $contenedor.append(nodo);
                    });
                    return;
                }

                // Cualquier elemento nuevo o que cambió de lado entra al final.
                $.each(nodos, function(i,nodo){
                    var $nodo = $(nodo);
                    var orden = $nodo.attr('data-pc-order');
                    if(orden === undefined || orden === null || orden === ''){
                        maxOrden += 1;
                        $nodo.attr('data-pc-order', maxOrden);
                    }
                });

                nodos.sort(function(a,b){
                    return Number($(a).attr('data-pc-order') || 0) - Number($(b).attr('data-pc-order') || 0);
                });
                $.each(nodos, function(i,nodo){
                    $contenedor.append(nodo);
                });
            };

            var clickPalabra = function(elemento, idioma){
                if(class_av.var.solo_lectura || class_av.pc_palabras_completadas()) return false;
                var $boton = $(elemento);
                var selector = (idioma === 'eng') ? '.keyword.palabra_clave' : '.esp.palabra_clave';
                var mensajeMax = (idioma === 'eng') ? 'El número máximo de keywords son 10' : 'El número máximo de palabras clave son 10';
                var termino = class_av.pc_clave_literal(textoBoton(elemento));
                var actuales = seleccionadasUnicas(selector);

                if($boton.hasClass('badge-warning')){
                    pintaSeleccion($boton, false);
                }else{
                    var yaSeleccionadaEnOtro = actuales.indexOf(termino) !== -1;
                    if(yaSeleccionadaEnOtro){
                        class_av.mensaje('La palabra ya está seleccionada en otra opción.');
                        return false;
                    }
                    if(actuales.length >= 10){
                        class_av.mensaje(mensajeMax);
                        return false;
                    }
                    pintaSeleccion($boton, true);
                }

                if(idioma === 'eng'){
                    class_av.var.count_keywords = seleccionadasUnicas(selector).length;
                }else{
                    class_av.var.count_palabras_clave = seleccionadasUnicas(selector).length;
                }
                class_av.var.cambios_pc = true;
                return true;
            };

            /* Abre/cierra la lista sencilla de sugerencias del grupo. */
            $(document)
                .off('click.pcSugerenciasCatalogo', '.pc-sugerencia-toggle')
                .on('click.pcSugerenciasCatalogo', '.pc-sugerencia-toggle', function(e){
                    e.preventDefault();
                    e.stopPropagation();

                    var target = $(this).data('target');
                    var $panel = $('#'+target);
                    var abierto = $panel.is(':visible');
                    $panel.stop(true, true).slideToggle(120);
                    $(this)
                        .toggleClass('abierto', !abierto)
                        .attr('aria-expanded', (!abierto) ? 'true' : 'false')
                        .find('i')
                        .toggleClass('fa-chevron-down', abierto)
                        .toggleClass('fa-chevron-up', !abierto);
                });

            /*
             * Extrae una sugerencia y la convierte en un óvalo verde NORMAL.
             * No sustituye al término principal ni regresa al desplegable si
             * luego se desmarca. Funciona para español e inglés y también
             * al restaurar selecciones efectivamente guardadas.
             */
            var promoverSugerenciaAVerde = function($opcion, idioma, restaurando, forzarVisible){
                if(!$opcion || !$opcion.length) return false;
                restaurando = (restaurando === true);
                // La restauración de palabras guardadas sigue permitida en PC C,
                // pero no la selección interactiva de nuevas sugerencias.
                if(!restaurando && (class_av.var.solo_lectura || class_av.pc_palabras_completadas())) return false;
                forzarVisible = (forzarVisible === true);
                var $grupo = $opcion.closest('.pc-sugerencia-item');
                if(!$grupo.length) return false;

                var $destino = (idioma === 'eng') ? $('#keywords_catalogo') : $('#palabras_catalogo');
                var selector = (idioma === 'eng') ? '.keyword.palabra_clave' : '.esp.palabra_clave';
                var texto = String($opcion.attr('data-pc-term') || '').trim();
                var llave = class_av.pc_clave_literal(texto);
                if(!llave) return false;
                var cantidad = seleccionadasUnicas(selector).length;
                var $existente = $();

                $(selector).each(function(){
                    if(class_av.pc_clave_literal(textoBoton(this)) === llave){
                        $existente = $(this);
                        return false;
                    }
                });

                if($existente.length && $existente.hasClass('badge-warning') && !restaurando){
                    class_av.mensaje('Esta palabra clave ya está seleccionada.');
                    return false;
                }
                var puedeSeleccionar = restaurando || cantidad < 10 || $existente.hasClass('badge-warning');
                if(!puedeSeleccionar && !forzarVisible){
                    class_av.mensaje(idioma === 'eng'
                        ? 'El número máximo de keywords son 10'
                        : 'El número máximo de palabras clave son 10');
                    return false;
                }

                if($existente.length){
                    // Ya existe como opción independiente: seleccionarla sin
                    // generar una segunda ficha con el mismo término.
                    if(puedeSeleccionar) pintaSeleccion($existente, true);
                }else{
                    var num = Number($opcion.attr('data-pc-num') || 0);
                    var grupo = String($grupo.attr('data-pc-grupo-contenedor') || 'sug');
                    var idPrefijo = 'pc-elegida-' + grupo.replace(/[^a-zA-Z0-9_-]/g, '-');
                    var html = botonCatalogo(texto, idioma, idPrefijo, class_utils.slug(texto), '', 'exacta');
                    var $nuevo = $(html).attr('data-pc-origen-sugerencia', grupo).attr('data-pc-num', num);
                    var $boton = $nuevo.find('button.palabra_clave').first();
                    $boton.attr('data-pc-num', num);
                    pintaSeleccion($boton, puedeSeleccionar);
                    $destino.append($nuevo);
                    ordenaContenedorPC($destino);
                }

                // Eliminamos SOLO la sugerencia elegida; todas las restantes
                // permanecen disponibles para otra selección posterior.
                $opcion.closest('li').remove();
                if(!$grupo.find('.pc-sugerencia-opcion').length){
                    $grupo.find('.pc-sugerencia-toggle, .pc-aproximaciones-panel').remove();
                }

                if(!restaurando){
                    class_av.var.cambios_pc = true;
                }
                if(idioma === 'eng'){
                    class_av.var.count_keywords = seleccionadasUnicas(selector).length;
                }else{
                    class_av.var.count_palabras_clave = seleccionadasUnicas(selector).length;
                }
                return true;
            };

            $(document)
                .off('click.pcSugerenciaOpcion', '.pc-sugerencia-opcion')
                .on('click.pcSugerenciaOpcion', '.pc-sugerencia-opcion', function(e){
                    e.preventDefault();
                    e.stopPropagation();
                    if(class_av.var.solo_lectura || class_av.pc_palabras_completadas()) return false;
                    var $opcion = $(this);
                    var $lider = $opcion.closest('.pc-sugerencia-item')
                        .find('.pc-principal-slot .palabra_clave').first();
                    var idioma = $lider.hasClass('keyword') ? 'eng' : 'esp';
                    var forzarVisible = ($opcion.attr('data-pc-forzar-visible') === '1');
                    $opcion.removeAttr('data-pc-forzar-visible');
                    promoverSugerenciaAVerde($opcion, idioma, false, forzarVisible);
                    return false;
                });

            /* Orden inicial por ocurrencias dentro de cada mitad. */
            ordenaContenedorPC($('#palabras_catalogo'));
            ordenaContenedorPC($('#otras_palabras'));
            ordenaContenedorPC($('#keywords_catalogo'));
            ordenaContenedorPC($('#otras_keywords'));

            /*
             * Sólo restaura las selecciones previamente GUARDADAS por el analista.
             * En primera revisión (PC A/NULL), TODAS comienzan sin marcar.
             * Las selecciones guardadas de un grupo salen otra vez al área verde.
             */
            var restauraGuardadas = function(idioma, guardadas){
                if(!Array.isArray(guardadas) || guardadas.length === 0){
                    return;
                }

                var selector = (idioma === 'eng') ? '.keyword.palabra_clave' : '.esp.palabra_clave';
                var catalogo = (idioma === 'eng') ? class_av.var.keywords0 : class_av.var.palabras_clave0;
                var variableNuevas = (idioma === 'eng') ? class_av.var.keywords_n : class_av.var.palabras_clave_n;
                variableNuevas.length = 0;

                var buscaCatalogoExacto = function(termino){
                    return class_av.catalogo_pc_buscar_estricto(termino, idioma);
                };

                $.each(guardadas, function(i,termino){
                    var buscado = class_av.pc_clave_literal(termino);
                    if(buscado === ''){
                        return;
                    }

                    var $coincidencia = $();
                    $(selector).each(function(){
                        if(class_av.pc_clave_literal(textoBoton(this)) === buscado){
                            $coincidencia = $(this);
                            return false;
                        }
                    });

                    if($coincidencia.length){
                        pintaSeleccion($coincidencia, true);
                        return;
                    }

                    // Restaurar cada sugerencia guardada: se vuelve a extraer
                    // de su grupo y a colocar como óvalo verde seleccionado.
                    var encontradaOpcion = false;
                    $('.pc-sugerencia-item').each(function(){
                        if(encontradaOpcion) return false;
                        var $grupo = $(this);
                        var $lider = $grupo.find('.pc-principal-slot .palabra_clave').first();
                        if(!$lider.is(selector)) return;
                        $grupo.find('.pc-sugerencia-opcion').each(function(){
                            if(class_av.pc_clave_literal($(this).attr('data-pc-term')) === buscado){
                                encontradaOpcion = promoverSugerenciaAVerde($(this), idioma, true);
                                return false;
                            }
                        });
                    });
                    if(encontradaOpcion) return;

                    /*
                     * En la primera entrada el término puede provenir de la cosecha.
                     * Si no coincide con ninguna propuesta visible no lo convertimos en
                     * selección manual. Esa reconstrucción sólo corresponde a algo que
                     * el analista ya guardó previamente desde esta interfaz.
                     */
                    if(!hay_guardado_analista){
                        return;
                    }

                    // Restaurar literalmente la selección que eligió el analista.
                    // No convertir "ciberseguridad" en "Ciberseguridad".
                    var encontrado = buscaCatalogoExacto(termino);
                    var exacta = (encontrado !== undefined);
                    var num = exacta ? Number(encontrado.num || 0) : 0;
                    var terminoMostrar = exacta ? String(encontrado.valor || termino).trim() : termino;
                    var tipoClase = exacta ? 'pc-exacta' : 'pc-aprox';
                    var claseNueva = (idioma === 'eng') ? 'new_k keyword' : 'new_p esp';
                    class_av.var.pc_manual_id_seq = Number(class_av.var.pc_manual_id_seq || 0) + 1;
                    var idChip = 'n-' + ((idioma === 'eng') ? 'en-' : 'es-') +
                        class_utils.slug(terminoMostrar) + '-' + class_av.var.pc_manual_id_seq;
                    var html = '<div class="pc-chip-item" data-pc-manual="1" data-pc-num="'+num+'">' +
                                   '<button id="'+idChip+'" class="btn '+claseNueva+' badge-warning palabra_clave pc-chip '+tipoClase+'" type="button" ' +
                                           'data-pc-term="'+String(terminoMostrar).replace(/"/g, '&quot;')+'" data-pc-tipo="'+(exacta?'exacta':'aprox')+'" data-pc-num="'+num+'">' +
                                       terminoMostrar + ' <span class="badge">'+num+'</span>' +
                                       '<div id="'+idChip+'-sustituye"></div>' +
                                   '</button></div>';

                    var $destino;
                    if(idioma === 'eng'){
                        $destino = exacta ? $('#keywords_catalogo') : $('#otras_keywords');
                        $('#div_keywords_texto, #div_keywords, #div_keywords_catalogo_interno, #div_otras_keywords_interno').show();
                    }else{
                        $destino = exacta ? $('#palabras_catalogo') : $('#otras_palabras');
                        $('#div_palabras_clave_texto, #div_palabras').show();
                    }
                    $destino.append(html);
                    ordenaContenedorPC($destino);
                    variableNuevas.push(terminoMostrar);
                });
            };

            if(hay_guardado_analista){
                restauraGuardadas('esp', palabras_guardadas_analista);
                restauraGuardadas('eng', keywords_guardadas_analista);
            }

            class_av.var.count_palabras_clave = seleccionadasUnicas('.esp.palabra_clave').length;
            class_av.var.count_keywords = seleccionadasUnicas('.keyword.palabra_clave').length;

            /* Delegado para que también funcione con palabras agregadas después. */
            $(document)
                .off('click.pcPalabrasEsp', '.esp.palabra_clave')
                .on('click.pcPalabrasEsp', '.esp.palabra_clave', function(){
                    return clickPalabra(this, 'esp');
                });

            $(document)
                .off('click.pcPalabrasEng', '.keyword.palabra_clave')
                .on('click.pcPalabrasEng', '.keyword.palabra_clave', function(){
                    return clickPalabra(this, 'eng');
                });

            // El lápiz/comentario se conserva sólo para palabras agregadas manualmente.
            $('.fa-pencil.edita_palabra, .fa-comments.edita_palabra').off('click').on('click', function(){
                class_av.prompt(this.id, 'esp', resp_sustituye);
            });
            $('.fa-pencil.edita_keyword, .fa-comments.edita_keyword').off('click').on('click', function(){
                class_av.prompt(this.id, 'eng', resp_sustituye);
            });
            $('#add-palabra').off('click').on('click', function(){
                if(class_av.var.solo_lectura || class_av.pc_palabras_completadas()) return false;
                class_av.prompt_n(this.id, 'esp', resp_sustituye);
            });
            $('#add-keyword').off('click').on('click', function(){
                if(class_av.var.solo_lectura || class_av.pc_palabras_completadas()) return false;
                class_av.prompt_n(this.id, 'eng', resp_sustituye);
            });

            $('#div_cargando_pc').hide();
        });
    },
    seleccion_sug_ciudad:function(){
        $('.sug-ciudad-clic').off('click').on('click', function(){
            var id_paste = $(this).parent().parent().attr('id').split('-').slice(1).join('-');
            $(this).parent().parent().find('.sug-ciudad-clic').css('color','#333333');
            $(this).css('color','#ff8000');
            var ciudad = $(this).html().split('<')[0].trim();
            if ($('#'+id_paste).find("option[value='" + ciudad.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                $('#'+id_paste).val(ciudad).trigger('change');
            }else{
                var newOption = new Option(ciudad, ciudad.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                $('#'+id_paste).append(newOption).trigger('change');
            }
            $('#div-'+id_paste).find('.select2-selection--single').css('border-color', '#ff8000');
            $('#'+id_paste).css('border-color', '#ff8000');
            var badge = $(this).parent().find('.despacio');
            badge.show();
            setTimeout(function() {
                window.location.href='#'+id_paste;
            }, 1000);
            setTimeout(function() {
                // Revierte el color del borde a azul
                $('#div-'+id_paste).find('.select2-selection--single').css('border-color', '');
                $('#'+id_paste).css('border-color', '');
                badge.hide();
            }, 3000);
        });
    },
    /* ============================================================
     * Orden global de catálogos institucionales.
     *
     * Un único selector controla Ciudad, Institución y Dependencia.
     * La preferencia se guarda en localStorage para conservarla al cambiar
     * de artículo y al volver a abrir Biblat Central en este navegador.
     * Cambiar esta opción NO representa un cambio del artículo.
     * ============================================================ */
    orden_catalogos_storage_key: function(){
        return 'biblat_orden_catalogos_institucionales';
    },

    carga_orden_catalogos_institucionales: function(){
        var modo = 'frecuencia';
        try{
            var guardado = window.localStorage.getItem(class_av.orden_catalogos_storage_key());
            if(guardado === 'frecuencia' || guardado === 'alfabetico'){
                modo = guardado;
            }
        }catch(e){}

        class_av.var.orden_catalogos_institucionales = modo;
        return modo;
    },

    pinta_orden_catalogos_institucionales: function(){
        var modo = class_av.var.orden_catalogos_institucionales || 'frecuencia';
        $('#orden_catalogos_institucionales .catalog-order-option').each(function(){
            var activo = String($(this).data('mode') || '') === modo;
            $(this)
                .toggleClass('active', activo)
                .attr('aria-pressed', activo ? 'true' : 'false');
        });
    },

    refresca_orden_catalogos_abiertos: function(){
        /*
         * Los Select2 ya creados usan class_av.ordenar_catalogo como sorter,
         * así que no necesitan reinicializarse. Si alguno está abierto,
         * cerrarlo y abrirlo nuevamente fuerza a Select2 a pedir el orden
         * actualizado sin tocar el valor seleccionado.
         */
        $('.ciudades, .instituciones, .dependencias').each(function(){
            var $select = $(this);
            try{
                if($select.data('select2') && $select.select2('isOpen')){
                    $select.select2('close');
                    setTimeout(function(){
                        try{$select.select2('open');}catch(e){}
                    }, 0);
                }
            }catch(e){}
        });
    },

    cambia_orden_catalogos_institucionales: function(modo){
        modo = (modo === 'alfabetico') ? 'alfabetico' : 'frecuencia';
        class_av.var.orden_catalogos_institucionales = modo;

        try{
            window.localStorage.setItem(class_av.orden_catalogos_storage_key(), modo);
        }catch(e){}

        class_av.pinta_orden_catalogos_institucionales();
        class_av.refresca_orden_catalogos_abiertos();
    },

    inicia_orden_catalogos_institucionales: function(){
        class_av.carga_orden_catalogos_institucionales();
        class_av.pinta_orden_catalogos_institucionales();

        $('#orden_catalogos_institucionales .catalog-order-option')
            .off('click.ordenCatalogos')
            .on('click.ordenCatalogos', function(e){
                e.preventDefault();
                e.stopPropagation();
                class_av.cambia_orden_catalogos_institucionales(String($(this).data('mode') || 'frecuencia'));
                return false;
            });
    },

    formato_badge: function(state){
        if (!state.id) {
            return state.text;
        }
        
        var $state = $(
            "<div>" + state.text + ' <span class="badge" style="font-size:11px">' + ((state.num == undefined)?0:state.num) + '</span></div>'
        );
        
        return $state;
    },
    /*
     * Orden inteligente de los catálogos institucionales en Select2.
     *
     * Con texto escrito:
     *   1) coincidencia exacta,
     *   2) comienza con lo escrito,
     *   3) contiene lo escrito en cualquier otra posición.
     * Dentro de cada grupo se ordena por número de ocurrencias (descendente)
     * y, en caso de empate, alfabéticamente.
     *
     * Sin texto escrito, el catálogo se muestra directamente de mayor a menor
     * número de ocurrencias. La normalización ignora mayúsculas y acentos.
     */
    normaliza_busqueda_catalogo: function(texto){
        texto = String(texto == null ? '' : texto).trim().toLowerCase();
        try{
            texto = texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        }catch(e){}
        return texto;
    },

    matcher_catalogo: function(params, data){
        if(!data){
            return null;
        }

        var termino = class_av.normaliza_busqueda_catalogo(params && params.term);
        class_av.var.termino_busqueda_catalogo = termino;

        // Conserva la opción vacía cuando todavía no se escribe nada.
        if(termino === ''){
            return data;
        }

        var texto = class_av.normaliza_busqueda_catalogo(data.text);
        if(texto.indexOf(termino) !== -1){
            return data;
        }

        return null;
    },

    prioridad_busqueda_catalogo: function(texto, termino){
        texto = class_av.normaliza_busqueda_catalogo(texto);
        termino = class_av.normaliza_busqueda_catalogo(termino);

        if(termino === ''){
            return 3;
        }
        if(texto === termino){
            return 0;
        }
        if(texto.indexOf(termino) === 0){
            return 1;
        }
        if(texto.indexOf(termino) !== -1){
            return 2;
        }
        return 9;
    },

    ordenar_catalogo: function(data){
        var termino = class_av.var.termino_busqueda_catalogo || '';
        var modo = class_av.var.orden_catalogos_institucionales || 'frecuencia';

        return data.sort(function(a, b){
            var prioridadA = class_av.prioridad_busqueda_catalogo(a && a.text, termino);
            var prioridadB = class_av.prioridad_busqueda_catalogo(b && b.text, termino);

            /*
             * En ambos modos se conserva la prioridad de búsqueda:
             * exacta -> comienza con lo escrito -> contiene lo escrito.
             */
            if(prioridadA !== prioridadB){
                return prioridadA - prioridadB;
            }

            /*
             * En modo alfabético, dentro de cada grupo de coincidencia sólo
             * manda el nombre. Por ejemplo, al escribir "gua", primero irán
             * todos los valores que comiencen con "gua", ordenados A-Z.
             */
            if(modo === 'alfabetico'){
                return String((a && a.text) || '').localeCompare(
                    String((b && b.text) || ''),
                    'es',
                    {sensitivity: 'base'}
                );
            }

            // Modo por frecuencia: ocurrencias descendentes y luego A-Z.
            var numA = parseInt(a && a.num, 10) || 0;
            var numB = parseInt(b && b.num, 10) || 0;

            if(numA !== numB){
                return numB - numA;
            }

            return String((a && a.text) || '').localeCompare(
                String((b && b.text) || ''),
                'es',
                {sensitivity: 'base'}
            );
        });
    },
    /*
     * Ordena listas de resultados que se muestran fuera de Select2
     * (por ejemplo, "Sugerencias de ciudad por institución").
     * Prioridad: mayor número de ocurrencias y, en empate, alfabético.
     * Se usa slice() para no modificar el arreglo original recibido.
     */
    ordenar_resultados_por_ocurrencias: function(data, campoTexto){
        return (data || []).slice().sort(function(a, b){
            var numA = parseInt(a && (a.count !== undefined ? a.count : a.num), 10) || 0;
            var numB = parseInt(b && (b.count !== undefined ? b.count : b.num), 10) || 0;

            if(numA !== numB){
                return numB - numA;
            }

            return String((a && a[campoTexto]) || '').localeCompare(
                String((b && b[campoTexto]) || ''),
                'es',
                {sensitivity: 'base'}
            );
        });
    },

    set_bitacora: function(movimiento, tiempo = null){
        if(tiempo == null){
            var tiemposet = Date.now() - class_av.var.tiempo_analisis;
        }else{
            var tiemposet = Date.now() - tiempo;
        }
        if(class_av.var.sistema !== ''){
            $.ajax({
                        type: 'POST',
                        url: "<?=site_url('metametrics/ws_bitacora');?>",
                        data: {'movimiento': movimiento, 'sistema': class_av.var.sistema, 'tiempo': tiemposet}
                }).done(function(res) {
                    console.log('Bit');
                });
        }
        class_av.var.tiempo_analisis = Date.now();
    },
    set_institucion_anterior: function(id){
        class_av.var.institucion_anterior = $(id).val();
    },
    set_institucion_change_all: function(id){
        class_av.var.institucion_cambio = $(id).val().trim();
        if( class_av.var.institucion_cambio !== undefined && class_av.var.institucion_cambio !== '' && class_av.var.institucion_anterior !== ''){
            class_av.var.institucion_diccionario[class_av.var.institucion_anterior] = class_av.var.institucion_cambio;
            $.ajax({
                    type: 'POST',
                    url: "<?=site_url('metametrics/ws_update_or_insert');?>",
                    data: class_av.data_update_institucion_diccionario(),
            }).done(function() {
            }).fail(function(){
            });
        }
    },
    data_update_institucion_diccionario: function(){
        var data = {};
        var columns = ['usuario'];
        var data_int = [];
        var obj = {};
        
        obj['usuario'] = 'sesion';
        obj['instituciones'] = JSON.stringify(class_av.var.institucion_diccionario);
        
        data_int.push(obj);
        
        data['tabla'] = 'usuario_institution_dic';
        data['where'] = columns;
        data['data'] = data_int;
        data['data_ant'] = [{'usuario': obj['usuario']}];
        return data;
    },
	prompt_articulo: function(){
        var agregar = 'Documento original:';
        
        $.confirm({
            title: '',
            content: '' +
            '<form action="" class="formName">' +
            '<div class="form-group">' +
            agregar +
            '<br><select class="name form-control" name="errata_sel" id="errata_sel" style="width:100%" width="100%" required>' +
            '</select>' +
            '</div>' +
            '</form>',
            buttons: {
                cancelar: {
                    text: 'Cancelar',
                    action: function(){
                    }
                },
                formSubmit: {
                    text: 'Seleccionar',
                    btnClass: 'btn-warning',
                    action: function () {
                        class_av.var.selectedData = $('#errata_sel').select2('data');
						$('#div_datos_original').show();
                        $('#sistema_original').text(class_av.var.selectedData[0].id);
                        $('#titulo_original').text(class_av.var.selectedData[0].text);
                        $('#nota_general').val("Para este documento se publicó una errata en el " + class_av.var.documentoJSON[0].descripcion);
                    }
                },
            },
            onContentReady: function () {
                
                $("#errata_sel").select2({
                tags: true,
                allowClear: true,
                placeholder: "Escribe parte del título del documento",
                ajax: {
                  url: function (params) {
                    return '/datos/titulos/'+class_av.var.sistema.substr(0,3)+'/'+class_utils.slug(params.term.trim());
                  },
                  dataType: 'json',
                  processResults: function (data) {
                    return {
                      results: data.map(function (item) {
                        return {
                          id: item.sistema,
                          text: item.articulo,
                          desc: item.descripcion,
                          url1: item.url1,
                          tipo1: item.tipo1,
                          url2: item.url2,
                          tipo2: item.tipo2,
                        };
                      })
                    };
                  }
                },
                language: {
                            inputTooShort: function () {
                            return "";
                            }
                        },
                minimumInputLength: 3,
                templateResult: formatRepo,
                });
                
                function formatRepo (repo) {
                    if (repo.loading) {
                      return repo.text;
                    }
                    
                    var $container = $(
                        "<div class='select2-result-repository__title'>" + repo.text +'</span></div>'
                    );

                    return $container;
                  };
                  $('.jconfirm').css('z-index',0);
                
                // bind to events
                var jc = this;
                this.$content.find('form').on('submit', function (e) {
                    // if the user submits the form by pressing enter in the field.
                    e.preventDefault();
                    jc.$$formSubmit.trigger('click'); // reference the button and click it
                });
            }
        });
    },
	autores_errata: function(){
        class_av.pdf_invalidar_revision();
        loading.start();
        $.when(
                    class_utils.getResource('/datos/documento/'+class_av.var.selectedData[0].id),
                    class_utils.getResource('/datos/autores/'+class_av.var.selectedData[0].id),
                    class_utils.getResource('/datos/instituciones/'+class_av.var.selectedData[0].id)
            ) 
            .then(function(resp_documento, resp_autores, resp_instituciones){
                window.location.href="#accordionInstituciones";
                loading.end();
                class_av.var.documentoJSONErr = resp_documento[0];               
                
                    class_av.var.autoresJSON = resp_autores[0].map(function(item){
                                                                        return {
                                                                                ...item, // Copiar todas las propiedades del elemento original
                                                                                id2: parseInt(item.id) // Agregar la nueva propiedad id2 con el valor numérico de id
                                                                        };
                                                                    });
                    class_av.var.institucionesJSON = resp_instituciones[0].map(function(item){
                                                                                return {
                                                                                    ...item, // Copiar todas las propiedades del elemento original
                                                                                    id2: parseInt(item.id) // Agregar la nueva propiedad id2 con el valor numérico de id
                                                                                };
                                                                            });
                    var corporativo = 0;
                    class_av.var.corporativo = 0;

                    if(class_av.var.institucionesJSON !== undefined){
                        class_av.var.institucionesJSON.sort(class_utils.order_by('id2'));
                        corporativo = class_utils.filter_prop(class_av.var.institucionesJSON, 'corporativo', '1').length;
                        if(corporativo > 0){
                            class_av.var.corporativo = 1;
                        }
                    }

                    if(class_av.var.autoresJSON !== undefined){
                        class_av.var.autoresJSON.sort(class_utils.order_by('id2'));
                    }

                /******************************************************************/
                    if(class_av.var.corporativo == 1){
                        $('#es-corporativo')[0].checked = true;
                    }else{
                        $('#es-corporativo')[0].checked = false;
                    }
                    class_av.autor_corporativo(true);

                    
                    var setArticulo = function(resp_pdf){
                        class_av.var.texto_pdf = '';

                        var tiempo;
                        var tiempo_tit;

                        /******************************************************************/
                        $('.disciplina').val(null).trigger('change');

                        $('#disciplina1').val(class_av.var.documentoJSONErr[0].disciplina1).trigger('change');
                        $('#disciplina2').val(class_av.var.documentoJSONErr[0].disciplina2).trigger('change');
                        $('#disciplina3').val(class_av.var.documentoJSONErr[0].disciplina3).trigger('change');

                        $('#subdisciplina1').val(class_av.var.documentoJSONErr[0].subdisciplina1).trigger('change');
                        $('#subdisciplina2').val(class_av.var.documentoJSONErr[0].subdisciplina2).trigger('change');
                        $('#subdisciplina3').val(class_av.var.documentoJSONErr[0].subdisciplina3).trigger('change');


                        /******************************************************************/
                        $('#es-corporativo').off('click').on('click', function(){
                            if(this.checked){
                                class_av.var.corporativo = 1;
                            }else{
                                class_av.var.corporativo = 0;
                            }
                            class_av.autor_corporativo();
                        });


                        $('#div-instituciones').html('');
                        opciones_ciudades = {};
                        var repetidas_ciudades = [];

                        opciones_instituciones = {};
                        var repetidas_instituciones = [];

                        opciones_dependencias = {};
                        var repetidas_dependencias = [];

                        opciones_sug_ciudades = {};
                        var repetidas_sug_ciudades = [];

                        // Al abrir un documento original, no mostrar el título de la ficha anterior.
                        class_av.titulo_flotante_ocultar();
                        $('#accordion').show();
                        // Antes: window.location.href="#accordion"; dejaba ancla activa.
                        class_av.navegar_acordeon_sin_hash();

                        $('#agrega-institucion').off('click').on('click', function(){
                            class_av.agrega_institucion();
                            class_av.var.cambios_institucion = true;
                        });

                        $('#agrega-autor').off('click').on('click', function(){
                            class_av.agrega_autor();
                            class_av.var.cambios_autor = (true && !class_av.var.cambios_de_inicio);
                        });

                        loading.end();

                        $('#accordionInstituciones').html('Cargando Instituciones (0/'+class_av.var.institucionesJSON.length+') ...');
                        $('#accordionInstituciones').prop('href', '');

                        if(class_av.var.institucionesJSON.length == 0){
                            $('#accordionInstituciones').html('Instituciones');
                            $('#accordionInstituciones').prop('href', '#instituciones');
                        }


                        var total = 0;
                        var revisaRepetidas = function(){
                            var es_inicio = true;
                            //$.each(class_av.var.institucionesJSON, function(i,val){

                                //if(val.pais !== null){
                                    //Revisa al final las repetidas para agregar el menu
                                    $.each(repetidas_ciudades, function(i2, val2){
                                        if(val2.pais !== null && val2.pais !== undefined && val2.pais !== '') {
                                            //$('#ciudad-'+val2.id).html(opciones_ciudades[val2.pais+'-'+class_av.var.corporativo]);
                                            $('#ciudad-'+val2.id).empty();
                                            $('#ciudad-'+val2.id).select2({ tags: true, placeholder: "Seleccione o escriba una ciudad", allowClear: true, data: opciones_ciudades[val2.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-ciudad-'+val2.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            class_av.tooltip_seguro('.select2-container:visible');
                                            $('#select2-ciudad-'+val2.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                                            if(val2.ciudad !== null){
                                               $('#ciudad-'+val2.id).val(val2.ciudad).trigger('change');
                                            }
                                            $('#ciudad-'+val2.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });
                                            if(class_av.var.corporativo == 1){
                                                $('.div-ciudad').hide();
                                            }
                                        }
                                    });


                                //if(val.institucion !== null){
                                    //Revisa al final las repetidas para agregar el menu
                                    $.each(repetidas_dependencias, function(i2, val2){
                                        if(val2.institucion !== null && val2.institucion !== undefined && val2.institucion !== '') {
                                            //$('#dependencia-'+val2.id).html(opciones_dependencias[val2.institucion+'-'+class_av.var.corporativo]);
                                            $('#dependencia-'+val2.id).empty();
                                            $('#dependencia-'+val2.id).select2({ tags: true, placeholder: "Seleccione o escriba una dependencia", allowClear: true,  width: 'resolve', data: opciones_dependencias[val2.institucion+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-dependencia-'+val2.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            class_av.tooltip_seguro('.select2-container:visible');
                                            $('#select2-dependencia-'+val2.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                                            if(val2.dependencia !== null){
                                                $('#dependencia-'+val2.id).val(val2.dependencia).trigger('change');
                                            }
                                            $('#dependencia-'+val2.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });
                                        }
                                    });

                                    //Revisa al final las repetidas para agregar el menu
                                    $.each(repetidas_sug_ciudades, function(i2, val2){
                                        if(val2.institucion !== null && val2.institucion !== undefined && val2.institucion !== '') {
                                            if(class_av.var.institucion_diccionario[val2.institucion] !== undefined){
                                                $('#valor-anterior-'+val2.id).html(class_av.var.institucion_diccionario[val2.institucion]);
                                                $('#div-valor-anterior-'+val2.id).show();
                                            }
                                            $('#sug-ciudad-'+val2.id).html(opciones_sug_ciudades[val2.institucion]);
                                            class_av.seleccion_sug_ciudad();
                                            //$('#sug-ciudad-'+val2.id).select2({ tags: true, placeholder: "Sugerencias encontradas", allowClear: true});
                                            $('#check-ins-bib-'+val2.id).show();
                                            $('#check-ins-bib-'+val2.id+'-load').hide();
                                            $('#check-ins-bib-'+val2.id+'-true').show();
                                                if( class_av.var.corporativo == 0 ){
                                                    $('#div-sug-ciudad-'+val2.id).show();
                                                }
                                                $('#check-ins-bib-'+val2.id+'-expand').show();
                                                $('#check-ins-bib-'+val2.id+'-expand').on('click', function(){
                                                   if($('#check-ins-bib-'+val2.id+'-expand').hasClass('fa fa-sort-desc')){
                                                        $('#check-ins-bib-'+val2.id+'-expand').removeClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val2.id+'-expand').addClass('fa-sort-asc');  
                                                     }else{
                                                        $('#check-ins-bib-'+val2.id+'-expand').addClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val2.id+'-expand').removeClass('fa-sort-asc');
                                                     }
                                                   if( $('#sug-ciudad-'+val2.id).css('display') == 'none' ){
                                                       $('#sug-ciudad-'+val2.id).show();
                                                   }else{
                                                       $('#sug-ciudad-'+val2.id).hide();
                                                   }
                                                });
                                        }
                                    });
                                //}

                            //});

                            var recorrido_inst = function(arr_inst){
                                var es_inicio = true;
                                if(arr_inst.length == 0){
                                    $('.select2-container').css('max-width','100%');
                                    /********* función para borrar *************/
                                    class_av.evento_borra_institucion();

                                    $('#accordionInstituciones').html('Instituciones (Documento original)');
                                    $('#accordionInstituciones').prop('href', '#instituciones');

                                    class_av.change_paises();
                                    class_av.change_institucion();
                                    return true;
                                }

                                total ++;
                                $('#accordionInstituciones').html('Cargando Instituciones ('+total+'/'+class_av.var.institucionesJSON.length+') ...');
                                var val2 = arr_inst.slice(0,1)[0];
                                var resto_val = arr_inst.slice(1);

                                    //$('#institucion-'+val2.id).html(opciones_instituciones[val2.pais+'-'+class_av.var.corporativo]);
                                    $('#institucion-'+val2.id).empty();
                                    $('#institucion-'+val2.id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true,  width: 'resolve', data: opciones_instituciones[val2.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                    $('#select2-institucion-'+val2.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                    class_av.tooltip_seguro('.select2-container:visible');
                                    $('#select2-institucion-'+val2.id+'-container').on('click', function(){
                                        var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                                        class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                                    });
                                    if(val2.institucion !== null && val2.institucion !== undefined && val2.institucion !== ''){
                                        //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                                        if ($('#institucion-'+val2.id).find("option[value='" + val2.institucion.replaceAll('"', "&quot;").replace(/'/g, "\\'").replaceAll("'", "&#39;") + "']").length) {
                                            $('#institucion-'+val2.id).val(val2.institucion).trigger('change');
                                        }else{
                                            var newOption = new Option(val2.institucion, val2.institucion.replaceAll('"', "&quot;").replace(/'/g, "\\'").replaceAll("'", "&#39;"), true, true);
                                            $('#institucion-'+val2.id).append(newOption).trigger('change');
                                        }

                                       //$('#institucion-'+val2.id).val(val2.institucion).trigger('change');
                                        class_av.busca_en_pdf(class_av.var.texto_pdf, val2.institucion, '#check-ins-'+val2.id, '#institucion-'+val2.id)
                                        .then(function(){
                                            $('#institucion-'+val2.id).on('change', function(){
                                                 class_av.var.cambios_institucion = (true && !es_inicio);
                                                 class_av.set_institucion_change_all('#institucion-'+val2.id);
                                             });
                                             recorrido_inst(resto_val);
                                       });
                                    }else{
                                        recorrido_inst(resto_val);
                                    }
                            }

                            recorrido_inst(repetidas_instituciones);

                            es_inicio = false;
                        };

                        //$.each(class_av.var.institucionesJSON, function(i,val){
                        var recorrido_instituciones = function(arr_instituciones){
                            var es_inicio = true;
                            if(arr_instituciones.length == 0){
                                revisaRepetidas();
                                return true;
                            }

                            var peticiones = 2;
                            var val = arr_instituciones.slice(0,1)[0];
                            var resto_val = arr_instituciones.slice(1);

                            var html_institucion = class_av.var.html_institucion.replaceAll('<id>', val.id);
                            $('#div-instituciones').append(html_institucion);
                            $('#pais-'+val.id).html(class_av.var.opciones_paises);
                            $('#pais-'+val.id).select2({ tags: false, placeholder: "Seleccione un país", allowClear: true});

                            if( val.pais == null && (val.institucion !== null && val.institucion !== undefined && val.institucion !== '') ){
                                //Si existe un país válido en el texto de institución, lo asigna a país
                                var res_pais = class_av.busca_pais(val.institucion);
                                if( res_pais ){
                                    val.pais = res_pais;
                                }
                            }

                            if(val.pais !== null && val.pais !== '' && val.pais !== undefined){
                                espera_cambios = false;
                                $('#pais-'+val.id).val(val.pais).trigger('change');
                                $('#pais-'+val.id).on('change', function(){
                                    class_av.var.cambios_institucion = (true && !es_inicio);
                                });
                                //Revisa si ya se trajo el catálogo para este país
                                if( !opciones_ciudades.hasOwnProperty(val.pais+'-'+class_av.var.corporativo) ){
                                    total ++;
                                    $('#accordionInstituciones').html('Cargando Instituciones ('+total+'/'+class_av.var.institucionesJSON.length+') ...');
                                    //peticiones ++;
                                    opciones_ciudades[val.pais+'-'+class_av.var.corporativo] = '';
                                    opciones_instituciones[val.pais+'-'+class_av.var.corporativo] = '';
                                    /*********** Ciudades e instituciones según país *******************/
                                    $.when(
                                        class_utils.getResource('/datos/ciudad_by_pais/'+val.pais.replaceAll(class_av.cons.char_i,''), true),
                                        class_utils.getResource('/datos/institucion_by_pais/'+val.pais.replaceAll(class_av.cons.char_i,'')+'/'+class_av.var.corporativo, true)
                                    ) 
                                    .then(function(resp_ciudad, resp_institucion){
                                        //setTimeout(function(){                
                                            peticiones --;
                                            /*********ciudad*******************/
                                            //var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            var options = [{id:'', text:'', num:0}];
                                            $.each(resp_ciudad[0], function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.ciudad).replace('<opcion>', val2.ciudad);
                                                var obj = {
                                                    id: val2.ciudad,
                                                    text: val2.ciudad,
                                                    num: val2.count
                                                }
                                                options.push(obj);
                                            });
                                            opciones_ciudades[val.pais+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                                            //$('#ciudad-'+val.id).html(opciones_ciudades[val.pais+'-'+class_av.var.corporativo]);
                                            $('#ciudad-'+val.id).empty();
                                            $('#ciudad-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una ciudad", allowClear: true, data: opciones_ciudades[val.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-ciudad-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            class_av.tooltip_seguro('.select2-container:visible');
                                            $('#select2-ciudad-'+val.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});

                                            //Si hay un valor de ciudad se preselecciona
                                            if(val.ciudad !== null && val.ciudad !== undefined && val.ciudad !== ''){
                                                $('#ciudad-'+val.id).val(val.ciudad).trigger('change');
                                            }
                                            $('#ciudad-'+val.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });
                                            if(class_av.var.corporativo == 1){
                                                $('.div-ciudad').hide();
                                            }

                                            /*********institucion*******************/
                                            //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            options = [{id:'', text:'', num:0}];
                                            $.each(resp_institucion[0], function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.institucion.replaceAll('"', "&quot;")).replace('<opcion>', val2.institucion);
                                                var obj = {
                                                    id: val2.institucion,
                                                    text: val2.institucion,
                                                    num: val2.count
                                                }
                                                options.push(obj);
                                            });
                                            opciones_instituciones[val.pais+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                                            //$('#institucion-'+val.id).html(opciones_instituciones[val.pais+'-'+class_av.var.corporativo]);
                                            $('#institucion-'+val.id).empty();
                                            $('#institucion-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true,  width: 'resolve', data: opciones_instituciones[val.pais+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-institucion-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            class_av.tooltip_seguro('.select2-container:visible');
                                            $('#select2-institucion-'+val.id+'-container').on('click', function(){
                                                var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                                                class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                                            });

                                            //Si hay un valor de institución se preselecciona
                                            if(val.institucion !== null && val.institucion !== undefined && val.institucion !== ''){
                                                //Primero realiza la búsqueda, si no la encuentra agrega la opción en el componente select2
                                                if ($('#institucion-'+val.id).find("option[value='" + val.institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;") + "']").length) {
                                                    $('#institucion-'+val.id).val(val.institucion).trigger('change');
                                                }else{
                                                    var newOption = new Option(val.institucion, val.institucion.replaceAll('"', "&quot;").replaceAll("'", "&#39;"), true, true);
                                                    $('#institucion-'+val.id).append(newOption).trigger('change');
                                                }

                                                //if(url_pdf !== ''){
                                                    //class_av.busca_en_pdf(url_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id);
                                                    class_av.busca_en_pdf(class_av.var.texto_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id)
                                                    .then(function(){
                                                        $('#institucion-'+val.id).on('change', function(){
                                                            class_av.var.cambios_institucion = (true && !es_inicio);
                                                            class_av.set_institucion_change_all('#institucion-'+val.id);
                                                        });

                                                        //Ya que se terminan las peticiones por país, se revisan instituciones del mismo país
                                                        if( peticiones == 0 ){
                                                            peticiones --;
                                                            //revisaRepetidas();
                                                            es_inicio = false;
                                                            recorrido_instituciones(resto_val);
                                                        }
                                                    });
                                                //}
                                            }else{
                                                $('#institucion-'+val.id).on('change', function(){
                                                    class_av.var.cambios_institucion = (true && !es_inicio);
                                                });

                                                //Ya que se terminan las peticiones por país, se revisan instituciones del mismo país
                                                if( peticiones == 0 ){
                                                    peticiones --;
                                                    //revisaRepetidas();
                                                    es_inicio = false;
                                                    recorrido_instituciones(resto_val);
                                                }
                                            }
                                        //}, 3000);
                                    });
                                }else{
                                    peticiones --;
                                    //Pone en pendientes las que sean del mismo país
                                    var obj_repetidas_ciudades = {};
                                    obj_repetidas_ciudades['id'] = val.id;
                                    obj_repetidas_ciudades['pais'] = val.pais;
                                    obj_repetidas_ciudades['ciudad'] = val.ciudad;
                                    repetidas_ciudades.push(obj_repetidas_ciudades);

                                    //Pone en pendientes las que sean del mismo país
                                    var obj_repetidas_instituciones = {};
                                    obj_repetidas_instituciones['id'] = val.id;
                                    obj_repetidas_instituciones['pais'] = val.pais;
                                    obj_repetidas_instituciones['institucion'] = val.institucion;
                                    repetidas_instituciones.push(obj_repetidas_instituciones);
                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    }
                                }
                            }else{
                                total ++;
                                $('#accordionInstituciones').html('Cargando Instituciones ('+total+'/'+class_av.var.institucionesJSON.length+') ...');
                                peticiones --;
                                //Generalmente no hay país puesto que no existe un campo de donde extraerlo,
                                //Si no se encontró tampoco dentro del texto de institución
                                /*********institucion*******************/
                                if(val.institucion !== null && val.institucion !== undefined && val.institucion !== ''){
                                    //var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                    //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                    //options += class_av.cons.option.replace('<valor>', val.institucion.replaceAll('"', "&quot;")).replace('<opcion>', val.institucion);
                                    var options = [{id:'', text:'', num:0}];
                                    var obj = {
                                                    id: val.institucion,
                                                    text: val.institucion,
                                                    num: val.count
                                                }
                                    options.push(obj);

                                    //$('#institucion-'+val.id).html(options);
                                    $('#institucion-'+val.id).empty();
                                    $('#institucion-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una institución", allowClear: true,  width: 'resolve', data: options, templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                    $('#select2-institucion-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                    class_av.tooltip_seguro('.select2-container:visible');
                                    $('#select2-institucion-'+val.id+'-container').on('click', function(){
                                        var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());
                                        class_av.set_institucion_anterior('#'+this.id.replace('select2-','').replace('-container',''));
                                    });
                                    $('#institucion-'+val.id).val(val.institucion).trigger('change');
                                    $('#institucion-'+val.id).on('change', function(){
                                        class_av.var.cambios_institucion = (true && !es_inicio);
                                        class_av.set_institucion_change_all('#institucion-'+val.id);
                                    });
                                    //if(url_pdf !== ''){
                                        //class_av.busca_en_pdf(url_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id);
                                        class_av.busca_en_pdf(class_av.var.texto_pdf, val.institucion, '#check-ins-'+val.id, '#institucion-'+val.id)
                                        .then(function(){
                                            if( peticiones == 0 ){
                                                peticiones --;
                                                //revisaRepetidas();
                                                es_inicio = false;
                                                recorrido_instituciones(resto_val);
                                            }
                                        });
                                    //}
                                }else{
                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    }
                                }
                            }

                            /************************Dependencias*****************/
                            if(val.institucion !== null && val.institucion !== '' && val.institucion !== undefined){
                                if(class_av.var.institucion_diccionario[val.institucion] !== undefined){
                                    $('#valor-anterior-'+val.id).html(class_av.var.institucion_diccionario[val.institucion]);
                                    $('#div-valor-anterior-'+val.id).show();
                                }

                                //Revisa si ya se trajo el catálogo para este país
                                if( !opciones_dependencias.hasOwnProperty(val.institucion+'-'+class_av.var.corporativo) ){
                                    //peticiones++;
                                    opciones_dependencias[val.institucion+'-'+class_av.var.corporativo] = '';
                                    /*********** dependencias según institucion *******************/
                                    $.when(
                                        class_utils.getResource('/datos/dependencia_by_institucion/'+val.institucion.replaceAll(class_av.cons.char_i,'')+'/'+class_av.var.corporativo, true),
                                        class_utils.getResource('/datos/ciudad_by_institucion/'+val.institucion.replaceAll(class_av.cons.char_i, ''), true)
                                    ) 
                                    .then(function(resp_dependencias, resp_ciudades){
                                        //setTimeout(function(){   
                                            peticiones--;
                                            /*var options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            $.each(resp_dependencias[0], function(i2, val2){
                                                options += class_av.cons.option.replace('<valor>', val2.dependencia.replace('"', "&quot;")).replace('<opcion>', val2.dependencia);
                                            });*/
                                            var options = [{id:'', text:'', num:0}];
                                            $.each(resp_dependencias[0], function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.ciudad).replace('<opcion>', val2.ciudad);
                                                var obj = {
                                                    id: val2.dependencia,
                                                    text: val2.dependencia,
                                                    num: val2.count
                                                }
                                                options.push(obj);
                                            });
                                            opciones_dependencias[val.institucion+'-'+class_av.var.corporativo] = JSON.parse(JSON.stringify(options));
                                            //$('#dependencia-'+val.id).html(opciones_dependencias[val.institucion+'-'+class_av.var.corporativo]);
                                            $('#dependencia-'+val.id).empty();
                                            $('#dependencia-'+val.id).select2({ tags: true, placeholder: "Seleccione o escriba una dependencia", allowClear: true,  width: 'resolve', data: opciones_dependencias[val.institucion+'-'+class_av.var.corporativo], templateResult: class_av.formato_badge, matcher: class_av.matcher_catalogo, sorter: class_av.ordenar_catalogo});
                                            $('#select2-dependencia-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                                            class_av.tooltip_seguro('.select2-container:visible');
                                            $('#select2-dependencia-'+val.id+'-container').on('click', function(){var id=this.id; if($('#'+id.replace('select2-','').replace('-container','')).val() !== '') $('[aria-controls="'+id.replace('container','results')+'"]').val($(this).text());});
                                            if(val.dependencia !== null){
                                                $('#dependencia-'+val.id).val(val.dependencia).trigger('change');
                                            }
                                            $('#dependencia-'+val.id).on('change', function(){
                                                class_av.var.cambios_institucion = (true && !es_inicio);
                                            });

                                            $('#check-ins-bib-'+val.id).show();
                                            $('#check-ins-bib-'+val.id+'-load').hide();
                                            if(resp_ciudades[0].length > 0){
                                                $('#check-ins-bib-'+val.id+'-true').show();
                                                if( class_av.var.corporativo == 0 ){
                                                    $('#div-sug-ciudad-'+val.id).show();
                                                }
                                                $('#check-ins-bib-'+val.id+'-expand').show();
                                                $('#check-ins-bib-'+val.id+'-expand').on('click', function(){
                                                   if($('#check-ins-bib-'+val.id+'-expand').hasClass('fa fa-sort-desc')){
                                                        $('#check-ins-bib-'+val.id+'-expand').removeClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val.id+'-expand').addClass('fa-sort-asc');  
                                                     }else{
                                                        $('#check-ins-bib-'+val.id+'-expand').addClass('fa-sort-desc');
                                                        $('#check-ins-bib-'+val.id+'-expand').removeClass('fa-sort-asc');
                                                     }
                                                   if( $('#sug-ciudad-'+val.id).css('display') == 'none' ){
                                                       $('#sug-ciudad-'+val.id).show();
                                                   }else{
                                                       $('#sug-ciudad-'+val.id).hide();
                                                   }
                                                });
                                            }else{
                                                $('#check-ins-bib-'+val.id+'-false').show();
                                                $('#div-sug-ciudad-'+val.id).hide();
                                            }
                                            //options = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                                            options = '';
                                            var ciudades_sugeridas_ordenadas = class_av.ordenar_resultados_por_ocurrencias(resp_ciudades[0], 'ciudad');
                                            $.each(ciudades_sugeridas_ordenadas, function(i2, val2){
                                                //options += class_av.cons.option.replace('<valor>', val2.ciudad.replace('"', "&quot;")).replace('<opcion>', val2.ciudad);
                                                options += '<li>' + '<span style="cursor:pointer" class="sug-ciudad-clic" data-toggle="tooltip" title="[Clic] para copiar en campo Ciudad" id="op-sug-ciudad-'+val.id+'">' + val2.ciudad + '</span>' +
                                                            '<span class="badge badge-secondary" style="font-size: 10px; margin-left: 10px;">'+val2.count+'</span>'+
                                                            '<span class="badge badge-secondary despacio" style="font-size: 10px;margin-left: 10px;background-color: #343a40;display:none">Copiado en campo Ciudad!</span></li>';
                                            });
                                            opciones_sug_ciudades[val.institucion] = options;
                                            $('#sug-ciudad-'+val.id).html(opciones_sug_ciudades[val.institucion]);
                                            class_av.seleccion_sug_ciudad();
                                            //$('#sug-ciudad-'+val.id).select2({ tags: true, placeholder: "Sugerencias encontradas", allowClear: true});

                                            if( peticiones == 0 ){
                                                peticiones --;
                                                //revisaRepetidas();
                                                es_inicio = false;
                                                recorrido_instituciones(resto_val);
                                            }
                                        //}, 1000);
                                    });
                                }else{
                                    peticiones --;
                                    //Pone en pendientes las que sean de la misma institución
                                    var obj_repetidas_dependencias = {};
                                    obj_repetidas_dependencias['id'] = val.id;
                                    obj_repetidas_dependencias['institucion'] = val.institucion;
                                    obj_repetidas_dependencias['dependencia'] = val.dependencia;
                                    repetidas_dependencias.push(obj_repetidas_dependencias);

                                    //Pone en pendientes las que sean de la misma institución
                                    var obj_repetidas_ciudades = {};
                                    obj_repetidas_ciudades['id'] = val.id;
                                    obj_repetidas_ciudades['institucion'] = val.institucion;
                                    obj_repetidas_ciudades['ciudad'] = val.ciudad;
                                    repetidas_sug_ciudades.push(obj_repetidas_ciudades);

                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    }
                                }
                            }else{
                                peticiones --;
                                setTimeout(function(){
                                    if( peticiones == 0 ){
                                        peticiones --;
                                        //revisaRepetidas();
                                        es_inicio = false;
                                        recorrido_instituciones(resto_val);
                                    } 
                                }, 2000);
                            }
                        };//);
                        

                            recorrido_instituciones(class_av.var.institucionesJSON);


                        /******************************************************************/
                        $('#div-autores').html('');

                        $('#accordionAutores').html('Cargando Autores (0/'+class_av.var.autoresJSON.length+') ...');
                        $('#accordionAutores').prop('href', '');

                        /*********institucion*******************/

                            class_av.var.a_opciones_instituciones = class_av.cons.option.replace('<valor>', '').replace('<opcion>', '');
                            $.each(class_av.var.institucionesJSON, function(i,val){
                                var op_institucion = val.institucion;
                                if(val.dependencia !== undefined && val.dependencia !== null && val.dependencia !== ''){
                                    op_institucion = op_institucion + ' - ' + val.dependencia;
                                }
                                class_av.var.a_opciones_instituciones += class_av.cons.option.replace('<valor>', val.id).replace('<opcion>', op_institucion);
                            });


                        var total2 = 0;
                        //$.each(class_av.var.autoresJSON, function(i,val){
                        var recorrido_autores = function(arr_autores){
                            var es_inicio = true;
                            if(arr_autores.length == 0){
                                $('#accordionAutores').html('Autores (Documento original)');
                                $('#accordionAutores').prop('href', '#autores');
                                class_av.evento_borra_autor();
                                class_av.change_nombre();
                                class_av.change_orcid();
                                return true;
                            }

                            total2 ++;
                            $('#accordionAutores').html('Cargando Autores ('+total2+'/'+class_av.var.autoresJSON.length+') ...');
                            var val = arr_autores.slice(0,1)[0];
                            var resto_val = arr_autores.slice(1);

                            var html_autor = class_av.var.html_autor.replaceAll('<id>', val.id);
                            var institucion = null;
                            $('#div-autores').append(html_autor);
                            $('#a-institucion-'+val.id).html(class_av.var.a_opciones_instituciones);
                            $('#a-institucion-'+val.id).select2({ tags: false, placeholder: "Seleccione una institución", allowClear: true});
                            $('#select2-a-institucion-'+val.id+'-container').prop('title', 'Escriba o desplace y seleccione dando [clic] en la opción');
                            class_av.tooltip_seguro('.select2-container:visible');
                            if(val['institucionId'] !== null){
                                institucion = class_utils.find_prop(class_av.var.institucionesJSON, 'id',val['institucionId'])['institucion'];
                                $('#a-institucion-'+val.id).val(val['institucionId']).trigger('change');
                            }
                            $('#a-institucion-'+val.id).on('change', function(){
                                    class_av.var.cambios_autor = (true && !es_inicio);
                                });
                            $('#nombre-'+val.id).val(val.nombre);
                            $('#orcid-'+val.id).val(val.orcid);
                            class_av.tooltip_seguro('#nombre-'+val.id);
                            class_av.tooltip_seguro('#orcid-'+val.id);

                            class_av.orcid_por_nombre(val.nombre, institucion, val.orcid, '#check-nombre-'+val.id, '#nombre-'+val.id)
                            .then(function(){
                                if(val.nombre !== null && val.nombre !== '' && val.nombre !== undefined){
                                    var nombre = val.nombre.split(',');
                                    if(nombre[1]){
                                        nombre = nombre[1] + ' ' + nombre[0];
                                    }
                                    class_av.busca_en_pdf(class_av.var.texto_pdf, nombre, '#check-nombre-pdf-'+val.id, '#nombre-'+val.id);
                                    class_av.busca_en_pdf(class_av.var.texto_pdf, val.orcid, '#check-orcid-pdf-'+val.id, '#orcid-'+val.id);
                                    class_av.nombre_por_orcid(val.orcid, val.nombre, institucion, '#check-orcid-'+val.id, '#orcid-'+val.id)
                                    .then(function(){
                                        class_av.biblat_por_nombre(val.nombre, institucion, '#check-nombre-bib-'+val.id, '#nombre-'+val.id)
                                        .then(function(){
                                            es_inicio = false;
                                            recorrido_autores(resto_val);
                                        });
                                    });
                                }else{
                                    es_inicio = false;
                                    recorrido_autores(resto_val);
                                }
                            });
                        };//});
                        

                            recorrido_autores(class_av.var.autoresJSON);


                        $('#save-instituciones, #save-instituciones-bottom').show();
                        $('#save-autores, #save-autores-bottom').show();
                        
                        class_av.var.cambios_de_inicio = false;
                    };
                    
                    
                    setArticulo('');

            });
    }
};

$(class_av.ready);

/*
 * BIBLAT CENTRAL - Seleccion libre de palabras para extraer una palabra clave IA
 * Compatible con la vista de palabras clave del 05/11/2026.
 * Cargar DESPUES del archivo Javascript principal de Biblat.
 * No modifica la BD ni el proceso de guardado.
 */
(function (window, $) {
    'use strict';

    if (!$ || window.__biblatFragmentosPCInstalado) return;
    window.__biblatFragmentosPCInstalado = true;

    var SELECTORES_CONTENEDOR = '#palabras_catalogo, #otras_palabras, #keywords_catalogo, #otras_keywords';
    var SELECTOR_BOTON_ORIGINAL = '.pc-chip-item > button.palabra_clave.pc-chip';
    var MODAL_ID = 'pc-fragmento-modal';
    var estado = null;
    var observadores = [];
    var redibujadoPendiente = false;

    function av() {
        return window.class_av;
    }

    function soloLectura() {
        return !!(av() && av().var && (
            av().var.solo_lectura === true ||
            (typeof av().pc_palabras_completadas === 'function' && av().pc_palabras_completadas())
        ));
    }

    function claveLiteral(valor) {
        if (av() && typeof av().pc_clave_literal === 'function') {
            return av().pc_clave_literal(valor);
        }
        return String(valor == null ? '' : valor).trim().normalize('NFC');
    }

    function capitalizaInicio(valor, idioma) {
        var texto = String(valor == null ? '' : valor).trim().replace(/\s+/g, ' ');
        if (!texto) return '';
        // Cambiar SOLAMENTE la primera letra, incluso tras un signo inicial.
        // No tocar acentos, siglas ni el resto de la frase.
        return texto.replace(/\p{L}/u, function (letra) {
            return letra.toLocaleUpperCase(idioma === 'eng' ? 'en' : 'es');
        });
    }

    function escapeSelectorId(texto) {
        return String(texto).replace(/[^a-zA-Z0-9_-]/g, '-');
    }

    function contenedorDeIdioma(idioma, exacta) {
        return $(idioma === 'eng'
            ? (exacta ? '#keywords_catalogo' : '#otras_keywords')
            : (exacta ? '#palabras_catalogo' : '#otras_palabras'));
    }

    function selectorBotonIdioma(idioma) {
        return idioma === 'eng' ? '.keyword.palabra_clave' : '.esp.palabra_clave';
    }

    function cuentaSeleccionadas(idioma) {
        var unicas = {};
        $(selectorBotonIdioma(idioma) + '.badge-warning').each(function () {
            var texto = $(this).attr('data-pc-term') || '';
            var clave = claveLiteral(texto);
            if (clave) unicas[clave] = true;
        });
        return Object.keys(unicas).length;
    }

    function buscaVisible(idioma, termino) {
        var clave = claveLiteral(termino);
        var $hallado = $();
        $(selectorBotonIdioma(idioma)).each(function () {
            if (claveLiteral($(this).attr('data-pc-term')) === clave) {
                $hallado = $(this);
                return false;
            }
        });
        return $hallado;
    }

    function buscaOpcionDeDesplegable(idioma, termino) {
        var clave = claveLiteral(termino);
        var $hallada = $();
        var lista = idioma === 'eng'
            ? '#keywords_catalogo .pc-sugerencia-opcion, #otras_keywords .pc-sugerencia-opcion'
            : '#palabras_catalogo .pc-sugerencia-opcion, #otras_palabras .pc-sugerencia-opcion';
        $(lista).each(function () {
            if (claveLiteral($(this).attr('data-pc-term')) === clave) {
                $hallada = $(this);
                return false;
            }
        });
        return $hallada;
    }

    function mensaje(texto) {
        if (av() && typeof av().mensaje === 'function') {
            av().mensaje(texto);
        } else {
            window.alert(texto);
        }
    }

    function mensajeMaximo(idioma) {
        return idioma === 'eng'
            ? 'El número máximo de keywords son 10'
            : 'El número máximo de palabras clave son 10';
    }

    function informarMaximo(idioma) {
        // Advertir dentro del mismo cuadro para evitar que otro modal quede
        // detrás de las tijeras (y sin desplazar la pantalla del artículo).
        $('#' + MODAL_ID + ' .pc-fragmento-error')
            .text(mensajeMaximo(idioma)).show();
    }

    function actualizaContadores(idioma) {
        if (!av() || !av().var) return;
        if (idioma === 'eng') av().var.count_keywords = cuentaSeleccionadas('eng');
        else av().var.count_palabras_clave = cuentaSeleccionadas('esp');
        av().var.cambios_pc = true;
    }

    function ordenNuevo($destino) {
        var max = -1;
        $destino.children().each(function () {
            var valor = Number($(this).attr('data-pc-order'));
            if (Number.isFinite(valor)) max = Math.max(max, valor);
        });
        return max + 1;
    }

    function guardaComoNueva(termino, idioma, exacta, num) {
        if (!av() || !av().var) return false;
        var destino = contenedorDeIdioma(idioma, exacta);
        if (!destino.length) return false;

        av().var.pc_manual_id_seq = Number(av().var.pc_manual_id_seq || 0) + 1;
        var id = 'pc-fragmento-' + (idioma === 'eng' ? 'en-' : 'es-') +
            escapeSelectorId(termino).slice(0, 45) + '-' + av().var.pc_manual_id_seq;
        var claseIdioma = idioma === 'eng' ? 'new_k keyword' : 'new_p esp';

        // Crear los nodos con .text() y .attr(), nunca inyectar el texto IA como HTML.
        var $envoltura = $('<div>', {
            'class': 'pc-chip-item',
            'data-pc-num': num,
            'data-pc-order': ordenNuevo(destino),
            'data-pc-fragmento': '1'
        });
        var $boton = $('<button>', {
            id: id,
            type: 'button',
            'class': 'btn ' + claseIdioma + ' badge-warning palabra_clave pc-chip ' +
                (exacta ? 'pc-exacta' : 'pc-aprox')
        }).attr({
            'data-pc-term': termino,
            'data-pc-tipo': exacta ? 'exacta' : 'aprox',
            'data-pc-num': num
        });
        $boton.append(document.createTextNode(termino + ' '));
        $boton.append($('<span>', {'class': 'badge'}).text(num));
        $boton.append($('<div>', {id: id + '-sustituye'}));
        $envoltura.append($boton);
        destino.append($envoltura);

        // Igual que el alta manual: conservar la lista auxiliar de términos nuevos.
        var nuevas = idioma === 'eng' ? av().var.keywords_n : av().var.palabras_clave_n;
        if (Array.isArray(nuevas) && nuevas.indexOf(termino) < 0) nuevas.push(termino);

        if (idioma === 'eng') {
            $('#div_keywords_texto, #div_keywords, #div_keywords_catalogo_interno, #div_otras_keywords_interno').show();
        } else {
            $('#div_palabras_clave_texto, #div_palabras').show();
        }
        actualizaContadores(idioma);
        return true;
    }

    // Crear/seleccionar el fragmento sólo DESPUÉS de resolver su existencia
    // en el catálogo actual de PostgreSQL. El catálogo ONLINE local es parcial.
    function aplicarFragmentoResuelto(contexto, nuevo) {
        if (!estado || estado !== contexto || soloLectura() ||
           String(av().var.sistema || '') !== contexto.sistema) return false;
        var idioma = contexto.idioma;
        var match = av().catalogo_pc_buscar(nuevo, idioma);
        var exacta = !!match;
        var termino = exacta ? capitalizaInicio(match.valor || nuevo, idioma) : nuevo;
        var num = exacta ? Number(match.num || 0) : 0;

        // Una opción visible ya seleccionada no se duplica y NO recibe aviso.
        var $existente = buscaVisible(idioma, termino);
        if ($existente.length) {
           if (!$existente.hasClass('badge-warning')) {
               if (cuentaSeleccionadas(idioma) >= 10) {
                  informarMaximo(idioma);
                  return false;
               }
               $existente.trigger('click'); // delegado existente
           }
           cerrar();
           return true;
        }

        // Conserva el flujo de las alternativas ya ofrecidas en el desplegable.
        var $opcion = buscaOpcionDeDesplegable(idioma, termino);
        if ($opcion.length) {
           if (cuentaSeleccionadas(idioma) >= 10) {
               informarMaximo(idioma);
               return false;
           }
           $opcion.trigger('click');
           var $convertida = buscaVisible(idioma, termino);
           if ($convertida.length && $convertida.hasClass('badge-warning')) {
               cerrar();
               return true;
           }
           return false;
        }

        if (cuentaSeleccionadas(idioma) >= 10) {
           informarMaximo(idioma);
           return false;
        }
        if (!guardaComoNueva(termino, idioma, exacta, num)) return false;
        cerrar();
        return true;
    }

    function aplicarFragmento() {
        if (!estado || soloLectura() || estado.enviando) return false;
        var contexto = estado;
        var idioma = contexto.idioma;
        // Las palabras pueden ser no contiguas: componer sólo las marcadas,
        // siempre en el orden en que aparecen en la propuesta de la IA.
        var nuevo = capitalizaInicio(
           contexto.palabras.filter(function (palabra, indice) {
               return contexto.seleccionadas[indice] === true;
           }).join(' '), idioma
        );
        if (!nuevo) return false;
        // Si ya no es el artículo original, no aplicar una selección de otra ficha.
        if (String(av().var.sistema || '') !== contexto.sistema) {
           cerrar();
           return false;
        }
        if (cuentaSeleccionadas(idioma) >= 10 && !buscaVisible(idioma, nuevo).length) {
           informarMaximo(idioma);
           return false;
        }

        contexto.enviando = true;
        $('#' + MODAL_ID + ' .pc-fragmento-usar')
           .prop('disabled', true).text('Revisando catálogo...');
        $('#' + MODAL_ID + ' .pc-fragmento-error').hide().empty();

        // La versión en línea NO descarga el catálogo completo. Consultar por
        // POST exactamente como catalogo_pc_resolver(), pero para este fragmento.
        var endpoint = idioma === 'eng'
           ? "<?=site_url('datos/keywords_resolver');?>"
           : "<?=site_url('datos/palabras_resolver');?>";

        $.ajax({
           type: 'POST',
           url: endpoint,
           data: {terminos: JSON.stringify([nuevo])},
           dataType: 'json',
           timeout: 20000
        }).done(function (filas) {
           if (estado !== contexto || String(av().var.sistema || '') !== contexto.sistema) return;
           if (!Array.isArray(filas)) {
               $('#' + MODAL_ID + ' .pc-fragmento-error')
                  .text('El catálogo devolvió una respuesta inválida. Intenta nuevamente.')
                  .show();
               return;
           }
           if (filas.length) av().catalogo_pc_agrega_cache(idioma, filas);
           aplicarFragmentoResuelto(contexto, nuevo);
        }).fail(function (xhr) {
           if (estado !== contexto) return;
           var aviso = 'No fue posible consultar el catálogo. No se agregó el fragmento.';
           if (xhr && (xhr.status === 401 || xhr.status === 403)) {
               aviso = 'La sesión pudo haber expirado. Recarga la página e inicia sesión nuevamente.';
           }
           $('#' + MODAL_ID + ' .pc-fragmento-error').text(aviso).show();
        }).always(function () {
           if (estado === contexto) {
               contexto.enviando = false;
               $('#' + MODAL_ID + ' .pc-fragmento-usar')
                  .prop('disabled', false).text('Usar palabra clave');
           }
        });
        return false;
    }

    function renderSeleccion() {
        if (!estado) return;
        $('#' + MODAL_ID + ' .pc-fragmento-error').hide().empty();
        var $lista = $('#' + MODAL_ID + ' .pc-fragmento-palabras');
        // Construir los botones una sola vez. Al alternar una selección sólo
        // cambia su aspecto y aria-pressed: el foco no se pierde con cada clic.
        if ($lista.children('.pc-fragmento-palabra').length !== estado.palabras.length) {
            $lista.empty();
            estado.palabras.forEach(function (palabra, indice) {
                $('<button>', {
                    type: 'button',
                    'class': 'pc-fragmento-palabra',
                    'aria-pressed': 'false',
                    'data-indice': indice
                }).text(palabra).appendTo($lista);
            });
        }
        $lista.children('.pc-fragmento-palabra').each(function (indice) {
            var activa = estado.seleccionadas[indice] === true;
            $(this).toggleClass('activa', activa)
                   .attr('aria-pressed', activa ? 'true' : 'false');
        });
        var elegidas = estado.palabras.filter(function (palabra, indice) {
            return estado.seleccionadas[indice] === true;
        });
        var resultado = capitalizaInicio(elegidas.join(' '), estado.idioma);
        $('#' + MODAL_ID + ' .pc-fragmento-resultado').text(resultado || 'Selecciona una o varias palabras');
        $('#' + MODAL_ID + ' .pc-fragmento-usar').prop('disabled', !resultado || estado.enviando);
        $('#' + MODAL_ID + ' .pc-fragmento-ayuda').text(
            'Selecciona las palabras que quieras, aunque no sean consecutivas. ' +
            'Puedes quitar cualquiera con otro clic. Se conservará el orden original.' +
            (elegidas.length ? ' Seleccionadas: ' + elegidas.length + '.' : '')
        );
    }

    function abrir(termino, idioma, $origen) {
        if (soloLectura()) return;
        var palabras = String(termino || '').trim().split(/\s+/).filter(Boolean);
        if (palabras.length < 2) return;
        estado = {
            idioma: idioma,
            sistema: String(av().var.sistema || ''),
            enviando: false,
            palabras: palabras,
            seleccionadas: palabras.map(function () { return false; }),
            $origen: $origen
        };
        $('#' + MODAL_ID + ' .pc-fragmento-origen').text(termino);
        $('#' + MODAL_ID + ' .pc-fragmento-palabras').empty();
        // El modal se reutiliza; su botón pudo quedarse mostrando el estado
        // de la consulta anterior, porque al cerrar estado pasa a null.
        $('#' + MODAL_ID + ' .pc-fragmento-usar')
            .text('Usar palabra clave').prop('disabled', true);
        renderSeleccion();
        $('#' + MODAL_ID).addClass('abierto').attr('aria-hidden', 'false');
        // No cambiar el hash, el scrollTop ni el foco de los campos del artículo.
        var cerrarBtn = $('#' + MODAL_ID + ' .pc-fragmento-cerrar')[0];
        try { cerrarBtn.focus({preventScroll: true}); } catch (e) { cerrarBtn.focus(); }
    }

    function cerrar() {
        var $origen = estado && estado.$origen;
        $('#' + MODAL_ID).removeClass('abierto').attr('aria-hidden', 'true');
        // El éxito de la petición llama a cerrar() ANTES de su .always().
        // Por ello, restaurar el texto aquí además de hacerlo al abrir.
        $('#' + MODAL_ID + ' .pc-fragmento-usar')
            .text('Usar palabra clave').prop('disabled', true);
        estado = null;
        if ($origen && $origen.length && document.contains($origen[0])) {
            try { $origen[0].focus({preventScroll: true}); } catch (e) { /* sin desplazamiento */ }
        }
    }

    function decorar() {
        redibujadoPendiente = false;
        if (soloLectura()) {
            $(SELECTORES_CONTENEDOR).find('.pc-fragmento-tijeras').remove();
            return;
        }
        $(SELECTORES_CONTENEDOR).find(SELECTOR_BOTON_ORIGINAL).each(function () {
            var $boton = $(this);
            var $item = $boton.parent('.pc-chip-item');
            if (!$item.length || $item.is('[data-pc-manual="1"], [data-pc-fragmento="1"]')) return;
            if ($item.children('.pc-fragmento-tijeras').length) return;
            var termino = $boton.attr('data-pc-term') || '';
            if (String(termino).trim().split(/\s+/).length < 2) return;
            var idioma = $boton.hasClass('keyword') ? 'eng' : 'esp';
            $item.addClass('pc-chip-con-tijeras');
            var $tijeras = $('<button>', {
                type: 'button',
                'class': 'pc-fragmento-tijeras',
                title: 'Extraer una parte de esta palabra clave',
                'aria-label': 'Extraer un fragmento de ' + termino
            }).attr('data-pc-idioma', idioma);
            $tijeras.append($('<i>', {'class': 'fa fa-scissors', 'aria-hidden': 'true'}));
            $item.append($tijeras);
        });
    }

    function solicitarDecorado() {
        if (redibujadoPendiente) return;
        redibujadoPendiente = true;
        window.requestAnimationFrame ? window.requestAnimationFrame(decorar) : window.setTimeout(decorar, 0);
    }

    function instalarInterfaz() {
        if (!$('#pc-fragmento-estilos').length) {
            $('<style>', {id: 'pc-fragmento-estilos'}).text('\
.pc-chip-con-tijeras{display:inline-flex;align-items:center;gap:5px;max-width:100%;vertical-align:top;}\
.pc-chip-con-tijeras>.pc-chip{min-width:0;white-space:normal;text-align:left;}\
.pc-fragmento-tijeras{flex:0 0 auto;border:1px solid #d6d8db;background:#fff;color:#6c757d;border-radius:7px;cursor:pointer;font-size:14px;width:30px;height:30px;display:inline-flex;align-items:center;justify-content:center;padding:0;}\
#accordion.modo-solo-lectura .pc-fragmento-tijeras,#palabras-clave.pc-solo-lectura .pc-fragmento-tijeras{display:none!important;}\
.pc-fragmento-tijeras:hover,.pc-fragmento-tijeras:focus{border-color:#e07c19;color:#bf5c05;background:#fff7ec;outline-offset:2px;}\
#pc-fragmento-modal{display:none;position:fixed;inset:0;z-index:100010;align-items:center;justify-content:center;padding:15px;}\
#pc-fragmento-modal.abierto{display:flex;}\
#pc-fragmento-modal .pc-fragmento-fondo{position:absolute;inset:0;background:rgba(24,30,38,.55);}\
#pc-fragmento-modal .pc-fragmento-cuadro{position:relative;z-index:1;background:white;width:min(600px,100%);max-height:90vh;overflow-y:auto;border-radius:12px;box-shadow:0 14px 50px rgba(0,0,0,.25);padding:22px;color:#252525;}\
#pc-fragmento-modal .pc-fragmento-encabezado{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:10px;}\
#pc-fragmento-modal h3{font-size:19px;font-weight:650;line-height:1.35;margin:0;}\
#pc-fragmento-modal .pc-fragmento-cerrar{border:0;background:transparent;color:#666;cursor:pointer;font-size:23px;line-height:1;padding:0 5px;}\
#pc-fragmento-modal .pc-fragmento-origen{font-weight:600;color:#444;overflow-wrap:anywhere;margin:10px 0 16px;}\
#pc-fragmento-modal .pc-fragmento-ayuda{font-size:13px;color:#666;margin:0 0 12px;}\
#pc-fragmento-modal .pc-fragmento-palabras{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 17px;}\
#pc-fragmento-modal .pc-fragmento-palabra{border:1px solid #c6cbd0;border-radius:7px;background:#fff;color:#333;padding:8px 11px;font-size:15px;cursor:pointer;}\
#pc-fragmento-modal .pc-fragmento-palabra:hover{border-color:#d97706;background:#fff8ed;}\
#pc-fragmento-modal .pc-fragmento-palabra.activa{border-color:#c76800;background:#ffeed8;color:#743900;font-weight:600;}\
#pc-fragmento-modal .pc-fragmento-previa{border:1px solid #e1e3e5;border-radius:8px;background:#f7f8f9;padding:13px;margin:0 0 18px;}\
#pc-fragmento-modal .pc-fragmento-etiqueta{font-size:12px;color:#61686f;margin-bottom:6px;font-weight:600;}\
#pc-fragmento-modal .pc-fragmento-resultado{font-size:17px;overflow-wrap:anywhere;}\
#pc-fragmento-modal .pc-fragmento-error{display:none;border:1px solid #f2bb86;background:#fff6eb;border-radius:6px;padding:9px 12px;margin-bottom:12px;color:#9a410a;font-size:13px;}\
#pc-fragmento-modal .pc-fragmento-acciones{display:flex;justify-content:flex-end;gap:9px;flex-wrap:wrap;}\
#pc-fragmento-modal .pc-fragmento-acciones button{border-radius:7px;padding:9px 14px;font-weight:600;cursor:pointer;}\
#pc-fragmento-modal .pc-fragmento-cancelar{border:1px solid #ccd1d6;background:#fff;color:#333;}\
#pc-fragmento-modal .pc-fragmento-usar{border:1px solid #c75b0a;background:#df7519;color:#fff;}\
#pc-fragmento-modal .pc-fragmento-usar:hover{background:#bf5b0b;}\
#pc-fragmento-modal .pc-fragmento-usar:disabled{opacity:.45;cursor:not-allowed;}\
@media(max-width:480px){#pc-fragmento-modal .pc-fragmento-cuadro{padding:16px;}#pc-fragmento-modal .pc-fragmento-palabra{padding:7px 9px;}}\
').appendTo('head');
        }
        if (!$('#' + MODAL_ID).length) {
            var $modal = $('<div>', {id: MODAL_ID, 'aria-hidden': 'true'});
            $modal.append('<div class="pc-fragmento-fondo"></div>');
            var $cuadro = $('<div>', {
                'class': 'pc-fragmento-cuadro', role: 'dialog',
                'aria-modal': 'true', 'aria-labelledby': 'pc-fragmento-titulo'
            });
            $cuadro.append('<div class="pc-fragmento-encabezado"><h3 id="pc-fragmento-titulo"><i class="fa fa-scissors" aria-hidden="true"></i> Extraer palabra clave</h3><button type="button" class="pc-fragmento-cerrar" aria-label="Cerrar">&times;</button></div>');
            $cuadro.append('<div class="pc-fragmento-origen"></div>');
            $cuadro.append('<p class="pc-fragmento-ayuda"></p>');
            $cuadro.append('<div class="pc-fragmento-palabras"></div>');
            $cuadro.append('<div class="pc-fragmento-previa"><div class="pc-fragmento-etiqueta">PALABRA CLAVE RESULTANTE</div><div class="pc-fragmento-resultado"></div></div>');
            $cuadro.append('<div class="pc-fragmento-error" role="alert"></div>');
            $cuadro.append('<div class="pc-fragmento-acciones"><button type="button" class="pc-fragmento-cancelar">Cancelar</button><button type="button" class="pc-fragmento-usar">Usar palabra clave</button></div>');
            $modal.append($cuadro).appendTo('body');
        }
    }

    $(function () {
        instalarInterfaz();
        decorar();

        // Los listados se reemplazan completamente al cambiar de artículo.
        // Observar sólo estos cuatro contenedores, nunca todo el documento.
        $(SELECTORES_CONTENEDOR).each(function () {
            if (typeof MutationObserver === 'undefined') return;
            var observador = new MutationObserver(solicitarDecorado);
            observador.observe(this, {childList: true, subtree: true});
            observadores.push(observador);
        });

        $(document)
            .off('click.biblatFragmentoTijeras', '.pc-fragmento-tijeras')
            .on('click.biblatFragmentoTijeras', '.pc-fragmento-tijeras', function (ev) {
                ev.preventDefault();
                ev.stopPropagation();
                var $boton = $(this);
                var $chip = $boton.siblings('button.palabra_clave').first();
                abrir($chip.attr('data-pc-term'), $boton.attr('data-pc-idioma'), $boton);
            })
            .off('click.biblatFragmentoPalabra', '#' + MODAL_ID + ' .pc-fragmento-palabra')
            .on('click.biblatFragmentoPalabra', '#' + MODAL_ID + ' .pc-fragmento-palabra', function () {
                if (!estado || estado.enviando) return;
                var indice = Number($(this).attr('data-indice'));
                if (!Number.isInteger(indice) || indice < 0 || indice >= estado.palabras.length) return;
                // Cada palabra se selecciona/deselecciona independientemente.
                // No hay inicio/fin ni requisito de contigüidad.
                estado.seleccionadas[indice] = !estado.seleccionadas[indice];
                renderSeleccion();
            })
            .off('click.biblatFragmentoUsar', '#' + MODAL_ID + ' .pc-fragmento-usar')
            .on('click.biblatFragmentoUsar', '#' + MODAL_ID + ' .pc-fragmento-usar', function () {
                aplicarFragmento();
            })
            .off('click.biblatFragmentoCerrar', '#' + MODAL_ID + ' .pc-fragmento-cerrar, #' + MODAL_ID + ' .pc-fragmento-cancelar, #' + MODAL_ID + ' .pc-fragmento-fondo')
            .on('click.biblatFragmentoCerrar', '#' + MODAL_ID + ' .pc-fragmento-cerrar, #' + MODAL_ID + ' .pc-fragmento-cancelar, #' + MODAL_ID + ' .pc-fragmento-fondo', cerrar)
            .off('keydown.biblatFragmento', '#' + MODAL_ID)
            .on('keydown.biblatFragmento', '#' + MODAL_ID, function (ev) {
                if (ev.key === 'Escape') { ev.preventDefault(); cerrar(); }
            });
    });
})(window, window.jQuery);