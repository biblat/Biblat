<?php if ( ! defined('BASEPATH')) exit('No direct script access allowed');

require(APPPATH.'libraries/REST_Controller.php');

class Datos extends REST_Controller {
	public function __construct()
	{
		parent::__construct();
		header('Content-Type: application/json');
	}
	
	 /*
	 * Catálogos públicos usados por la versión portátil.
	 * El HTML portátil se abre desde file:// (origen null), por lo que
	 * el navegador necesita CORS para poder leer estas respuestas.
	 * No se envían credenciales y estos endpoints son sólo de lectura.
	 */
	private function cors_portatil_catalogo(){
		header('Access-Control-Allow-Origin: *');
		header('Access-Control-Allow-Methods: GET, OPTIONS');
		header('Access-Control-Allow-Headers: Content-Type');
		header('Access-Control-Max-Age: 86400');

		if(isset($_SERVER['REQUEST_METHOD']) && $_SERVER['REQUEST_METHOD'] === 'OPTIONS'){
			header('HTTP/1.1 204 No Content');
			exit;
		}
	}

	public function datosPais_get(){
		$data = array();
		$this->load->database();
		$query = "select \"paisRevistaSlug\" pais, count(distinct slug(\"revista\")) revistas, sum(art) articulos from(" .
                            "select ve.\"paisRevistaSlug\", ve.\"revista\", count(1) art from \"mvPaisRevistaArticulo\" ve group by 1,2".
                            ") a group by \"paisRevistaSlug\"";
		
		$query = $this->db->query($query);
		
		$this->response($query->result_array(), 200);
	}
        
        public function datosRevistas_get(){
            $data = array();
            $this->load->database();
            $query = "select ve.\"revista\", ve.\"revistaSlug\", ve.\"paisRevistaSlug\" pais, count(1) art from \"mvPaisRevistaArticulo\" ve group by 1,2,3";

            $query = $this->db->query($query);

            $this->response($query->result_array(), 200);
        }
        
        public function disciplinaPais_get(){
            $data = array();
            $this->load->database();
            $query = "select ve.\"paisRevistaSlug\" pais, ve.\"disciplinaRevista\" disciplina, count(1) art from \"mvPaisRevistaArticulo\" ve group by 1,2";

            $query = $this->db->query($query);

            $this->response($query->result_array(), 200);
        }
        
        public function anioPais_get(){
            $data = array();
            $this->load->database();
            $query = "select ve.\"paisRevistaSlug\" pais, ve.\"anioRevista\" anio, count(1) art from \"mvPaisRevistaArticulo\" ve group by 1,2";

            $query = $this->db->query($query);

            $this->response($query->result_array(), 200);
        }
        
        public function frec_institucion_get($institucion='',$limit=''){
            $data = array();
            $this->load->database();
            $query = "SELECT * FROM \"mvFrecuenciaInstitucionDARP\"";
            if($institucion != '' && $institucion != 'sin')
                $query .= ' where "institucionSlug"=\''.$institucion.'\'';
            if($institucion == 'sin' && $limit != '')
                $query .= ' order by documentos desc limit ' . $limit;
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function frec_institucion_pais_get($institucion=''){
            $data = array();
            $this->load->database();
            $query = 'SELECT * FROM "mvFrecuenciaInstitucionPais"';
            if($institucion !== '')
                $query .= ' where "institucionSlug"=\''.$institucion.'\'';
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function frec_institucion_disc_get($institucion=''){
            $data = array();
            $this->load->database();
            $query = 'SELECT * FROM "mvFrecuenciaInstitucionDisciplina"';
            if($institucion !== '')
                $query .= ' where "institucionSlug"=\''.$institucion.'\'';
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function frec_institucion_autor_get($institucion='',$limit=''){
            $data = array();
            $this->load->database();
            $query = 'SELECT * FROM "mvFrecuenciaInstitucionAutor"';
            if($institucion != '' && $institucion != 'sin')
                $query .= ' where "institucionSlug"=\''.$institucion.'\'';
            if($limit != '')
                $query .= ' order by documentos desc limit ' . $limit;
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function frec_institucion_coautoria_get($institucion='',$limit=''){
            $data = array();
            $this->load->database();
            $query = 'SELECT * FROM "mvFrecuenciaInstitucionCoautoria"';
            if($institucion != '' && $institucion != 'sin')
                $query .= ' where "institucionSlug"=\''.$institucion.'\'';
            if($limit != '')
                $query .= ' order by documentos desc limit ' . $limit;
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function frec_ipdr_get($institucion){
            $data = array();
            $this->load->database();
            $query = 'SELECT t."institucionSlug", t."revistaSlug", t."paisRevistaSlug", t."disciplinaSlug", (array_agg(t."disciplinaRevista"))[1] AS "disciplinaRevista", (array_agg(t."paisRevista"))[1] AS "paisRevista", (array_agg(t.revista))[1] AS revista, (array_agg(t.institucion))[1] AS institucion, sum(t.documentos) AS documentos
                FROM ( SELECT i.slug AS "institucionSlug", (array_agg(i.institucion))[1] AS institucion, s."paisRevistaSlug", s."paisRevista", s."disciplinaRevista", s."disciplinaSlug", s."revistaSlug", s.revista, count(DISTINCT s.sistema) AS documentos
                        FROM institution i
                        JOIN "mvSearch" s ON i.sistema::text = s.sistema::text
                        GROUP BY i.slug, s."revistaSlug", s.revista, s."paisRevistaSlug", s."paisRevista", s."disciplinaSlug", s."disciplinaRevista"
                        ORDER BY i.slug, s."revistaSlug", (count(DISTINCT s.sistema)) DESC) t
                where t."institucionSlug"=\'' . $institucion .'\'
                GROUP BY t."institucionSlug", t."revistaSlug", t."paisRevistaSlug", t."disciplinaSlug", t."disciplinaRevista"
                order by "paisRevista" asc';
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function tabla_get($tabla){
            if($tabla){
		$data = array();
		$biblatDB = $this->load->database('biblat', TRUE);
                $query = $biblatDB->get($tabla); 
		$this->response($query->result_array(), 200);
            }
            
            $this->response(NULL, 200);
	}
        
        public function revista_num_get($revista='',$anio=''){
            $data = array();
            $this->load->database();
            $query = 'WITH numeros AS (
                        SELECT max(article.revista::text) AS revista,
                        slug(article.revista) AS "revistaSlug",
                        article."anioRevista",
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'a\'::text) IS NULL THEN \'s/v\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'a\'::text) = \'\'::text THEN \'s/v\'::text
                            ELSE replace(replace(upper(article."descripcionBibliografica" ->> \'a\'::text), \'V\'::text, \'\'::text), \'"\'::text, \'\'::text)
                        END AS volumen,
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'b\'::text) IS NULL THEN \'\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'b\'::text) = \'\'::text THEN \'\'::text
                        ELSE replace(replace(upper(article."descripcionBibliografica" ->> \'b\'::text), \'N\'::text, \'\'::text), \'"\'::text, \'\'::text)
                        END AS numero,
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'d\'::text) IS NULL THEN \'\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'d\'::text) = \'\'::text THEN \'\'::text
                            WHEN upper(article."descripcionBibliografica" ->> \'d\'::text) ~ \'P.*-\'::text THEN \'\'::text
                        ELSE replace(replace(article."descripcionBibliografica" ->> \'d\'::text, \'"\'::text, \'\'::text), \' \'::text, \'\'::text)
                        END AS parte
                        FROM article
                        WHERE article."anioRevista" IS NOT NULL and slug(article.revista) = \''.$revista.'\' and article."anioRevista" = \''.$anio.'\'
                        GROUP BY (slug(article.revista)), article."anioRevista", (
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'a\'::text) IS NULL THEN \'s/v\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'a\'::text) = \'\'::text THEN \'s/v\'::text
                            ELSE replace(replace(upper(article."descripcionBibliografica" ->> \'a\'::text), \'V\'::text, \'\'::text), \'"\'::text, \'\'::text)
                        END), (
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'b\'::text) IS NULL THEN \'\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'b\'::text) = \'\'::text THEN \'\'::text
                            ELSE replace(replace(upper(article."descripcionBibliografica" ->> \'b\'::text), \'N\'::text, \'\'::text), \'"\'::text, \'\'::text)
                        END), (
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'d\'::text) IS NULL THEN \'\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'d\'::text) = \'\'::text THEN \'\'::text
                            WHEN upper(article."descripcionBibliografica" ->> \'d\'::text) ~ \'P.*-\'::text THEN \'\'::text
                            ELSE replace(replace(article."descripcionBibliografica" ->> \'d\'::text, \'"\'::text, \'\'::text), \' \'::text, \'\'::text)
                        END)
                    ORDER BY (slug(article.revista)), article."anioRevista", (
                          CASE
                              WHEN (article."descripcionBibliografica" ->> \'a\'::text) IS NULL THEN \'s/v\'::text
                              WHEN btrim(article."descripcionBibliografica" ->> \'a\'::text) = \'\'::text THEN \'s/v\'::text
                              ELSE replace(replace(upper(article."descripcionBibliografica" ->> \'a\'::text), \'V\'::text, \'\'::text), \'"\'::text, \'\'::text)
                          END), (NULLIF(regexp_replace(
                          CASE
                              WHEN (article."descripcionBibliografica" ->> \'b\'::text) IS NULL THEN \'\'::text
                              WHEN btrim(article."descripcionBibliografica" ->> \'b\'::text) = \'\'::text THEN \'\'::text
                              ELSE replace(replace(upper(article."descripcionBibliografica" ->> \'b\'::text), \'N\'::text, \'\'::text), \'"\'::text, \'\'::text)
                          END, \'\D\'::text, \'\'::text, \'g\'::text), \'\'::text)::numeric), (
                          CASE
                              WHEN (article."descripcionBibliografica" ->> \'d\'::text) IS NULL THEN \'\'::text
                              WHEN btrim(article."descripcionBibliografica" ->> \'d\'::text) = \'\'::text THEN \'\'::text
                              WHEN upper(article."descripcionBibliografica" ->> \'d\'::text) ~ \'P.*-\'::text THEN \'\'::text
                              ELSE replace(replace(article."descripcionBibliografica" ->> \'d\'::text, \'"\'::text, \'\'::text), \' \'::text, \'\'::text)
                          END)
                            )
                     SELECT 
                        numeros."anioRevista",
                        ARRAY_AGG(
                            CASE WHEN numeros.parte <> \'\' THEN
                                \'V\' || numeros.volumen || \'N\' || numeros.numero || \' \' || numeros.parte
                            ELSE
                                \'V\' || numeros.volumen || \'N\' || numeros.numero || numeros.parte
                            END
                        ) as numero
                       FROM numeros
                       group by numeros."anioRevista"';
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
		public function revista_estatus_get(){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            //and (estatus is null or (estatus <> \'C\' and estatus <> \'B\'))
            $query = 'SELECT max(article.revista::text) AS revista, max("paisRevista") pais, max(substr(article.sistema,1,3)) as base, 
                        CASE
                            WHEN bool_or(scieloid IS NOT NULL) AND bool_or(scieloid IS NULL) THEN \'OJS-SciELO\'
                            WHEN bool_or(scieloid IS NOT NULL) THEN \'SciELO\'
                            ELSE \'OJS\'
                        END AS cosecha,
                        max(asignado) as asignado, max("fechaIngreso") as fecha, max("fechaAsignado") as fecha_asignado,
                        max(extract( year from "fechaIngreso" )) as anio, max(extract( month from "fechaIngreso" )) as mes, 
                        max(article.estatus) as estatus,
                        max("asignadoPC") as asignado_pc, max("fechaAsignadoPC") as fecha_asignado_pc, max("estatusPC") as estatus_pc,
                        slug(article.revista) AS "revistaSlug",
                        article."anioRevista",
                        max(g.estatus) palabras_clave,
                        count(g.palabrasclaveia) analizados,
                        count(case when ((url->0->>\'y\' like \'%PDF%\') or (url->1->>\'y\' like \'%PDF%\')) then 1 end) conpdf,
                        count(case when ((url->0->>\'y\' like \'%HTML%\') or (url->1->>\'y\' like \'%HTML%\')) then 1 end) conhtml,
                        MAX(repetidos.repetido) AS repetidos,
                        string_agg(DISTINCT repetidos.titulos_repetidos, \' || \') AS titulos,
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'a\'::text) IS NULL THEN \'s/v\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'a\'::text) = \'\'::text THEN \'s/v\'::text
                            ELSE regexp_replace(replace(upper(btrim(article."descripcionBibliografica" ->> \'a\'::text)), \'"\'::text, \'\'::text), \'^V\'::text, \'\'::text)
                        END AS volumen,
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'b\'::text) IS NULL THEN \'s/n\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'b\'::text) = \'\'::text THEN \'\'::text
                        ELSE lower(replace(regexp_replace(article."descripcionBibliografica" ->> \'b\'::text, \'^N\'::text, \'\', \'\'::text), \'"\'::text, \'\'::text))
                        END AS numero,
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'d\'::text) IS NULL THEN \'\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'d\'::text) = \'\'::text THEN \'\'::text
                            WHEN upper(article."descripcionBibliografica" ->> \'d\'::text) ~ \'P.*-\'::text THEN \'\'::text
                        ELSE replace(replace(article."descripcionBibliografica" ->> \'d\'::text, \'"\'::text, \'\'::text), \' \'::text, \'\'::text)
                        END AS parte, count(1) articulos
                        FROM article
                        LEFT JOIN genera_pc g on article.sistema = g.sistema
                        
                        LEFT JOIN LATERAL (
                        SELECT 
                           COUNT(1) AS repetido,
                           string_agg(a2.articulo, \' || \') AS titulos_repetidos
                        FROM article a2
                        WHERE slug(a2.revista) = slug(article.revista)
                          AND slug(a2.articulo) = slug(article.articulo)
                          AND a2."anioRevista" = article."anioRevista"
                             AND (
                                 CASE
                                     WHEN (a2."descripcionBibliografica" ->> \'a\') IS NULL 
                                          OR btrim(a2."descripcionBibliografica" ->> \'a\') = \'\' THEN \'s/v\'
                                     ELSE regexp_replace(replace(upper(btrim(a2."descripcionBibliografica" ->> \'a\')), \'"\', \'\'), \'^V\', \'\')
                                 END
                             ) = (
                                 CASE
                                     WHEN (article."descripcionBibliografica" ->> \'a\') IS NULL 
                                          OR btrim(article."descripcionBibliografica" ->> \'a\') = \'\' THEN \'s/v\'
                                     ELSE regexp_replace(replace(upper(btrim(article."descripcionBibliografica" ->> \'a\')), \'"\', \'\'), \'^V\', \'\')
                                 END
                             )
                             AND (
                                 CASE
                                     WHEN (a2."descripcionBibliografica" ->> \'b\') IS NULL 
                                          OR btrim(a2."descripcionBibliografica" ->> \'b\') = \'\' THEN \'s/n\'
                                     ELSE lower(replace(regexp_replace(a2."descripcionBibliografica" ->> \'b\'::text, \'^N\'::text, \'\', \'\'::text), \'"\'::text, \'\'::text))
                                 END
                             ) = (
                                 CASE
                                     WHEN (article."descripcionBibliografica" ->> \'b\') IS NULL 
                                          OR btrim(article."descripcionBibliografica" ->> \'b\') = \'\' THEN \'\'
                                     ELSE lower(replace(regexp_replace(article."descripcionBibliografica" ->> \'b\'::text, \'^N\'::text, \'\', \'\'::text), \'"\'::text, \'\'::text))
                                 END
                             )
                             AND (
                                 CASE
                                     WHEN (a2."descripcionBibliografica" ->> \'e\') IS NULL 
                                          OR btrim(a2."descripcionBibliografica" ->> \'e\') = \'\' THEN \'\'
                                     ELSE replace(upper(a2."descripcionBibliografica" ->> \'e\'), \'"\', \'\')
                                 END
                             ) = (
                                 CASE
                                     WHEN (article."descripcionBibliografica" ->> \'e\') IS NULL 
                                          OR btrim(article."descripcionBibliografica" ->> \'e\') = \'\' THEN \'\'
                                     ELSE replace(upper(article."descripcionBibliografica" ->> \'e\'), \'"\', \'\')
                                 END
                             )
                            AND a2.sistema <> article.sistema
                       ) repetidos ON true


                        WHERE article."anioRevista" IS NOT NULL and article.sistema ~ \'^(CLA|PER)99.*\'
						
                        GROUP BY (slug(article.revista)), article."anioRevista", (
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'a\'::text) IS NULL THEN \'s/v\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'a\'::text) = \'\'::text THEN \'s/v\'::text
                            ELSE regexp_replace(replace(upper(btrim(article."descripcionBibliografica" ->> \'a\'::text)), \'"\'::text, \'\'::text), \'^V\'::text, \'\'::text)
                        END), (
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'b\'::text) IS NULL THEN \'s/n\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'b\'::text) = \'\'::text THEN \'\'::text
                            ELSE lower(replace(regexp_replace(article."descripcionBibliografica" ->> \'b\'::text, \'^N\'::text, \'\', \'\'::text), \'"\'::text, \'\'::text))
                        END), (
                        CASE
                            WHEN (article."descripcionBibliografica" ->> \'d\'::text) IS NULL THEN \'\'::text
                            WHEN btrim(article."descripcionBibliografica" ->> \'d\'::text) = \'\'::text THEN \'\'::text
                            WHEN upper(article."descripcionBibliografica" ->> \'d\'::text) ~ \'P.*-\'::text THEN \'\'::text
                            ELSE replace(replace(article."descripcionBibliografica" ->> \'d\'::text, \'"\'::text, \'\'::text), \' \'::text, \'\'::text)
                        END),
                        repetidos.repetido
                    ORDER BY  repetidos.repetido desc, (slug(article.revista)), article."anioRevista", (
                          CASE
                              WHEN (article."descripcionBibliografica" ->> \'a\'::text) IS NULL THEN \'s/v\'::text
                              WHEN btrim(article."descripcionBibliografica" ->> \'a\'::text) = \'\'::text THEN \'s/v\'::text
                              ELSE regexp_replace(replace(upper(btrim(article."descripcionBibliografica" ->> \'a\'::text)), \'"\'::text, \'\'::text), \'^V\'::text, \'\'::text)
                          END), (NULLIF(regexp_replace(
                          CASE
                              WHEN (article."descripcionBibliografica" ->> \'b\'::text) IS NULL THEN \'s/n\'::text
                              WHEN btrim(article."descripcionBibliografica" ->> \'b\'::text) = \'\'::text THEN \'\'::text
                              ELSE lower(replace(regexp_replace(article."descripcionBibliografica" ->> \'b\'::text, \'^N\'::text, \'\', \'\'::text), \'"\'::text, \'\'::text))
                          END, \'\D\'::text, \'\'::text, \'g\'::text), \'\'::text)::numeric), (
                          CASE
                              WHEN (article."descripcionBibliografica" ->> \'d\'::text) IS NULL THEN \'\'::text
                              WHEN btrim(article."descripcionBibliografica" ->> \'d\'::text) = \'\'::text THEN \'\'::text
                              WHEN upper(article."descripcionBibliografica" ->> \'d\'::text) ~ \'P.*-\'::text THEN \'\'::text
                              ELSE replace(replace(article."descripcionBibliografica" ->> \'d\'::text, \'"\'::text, \'\'::text), \' \'::text, \'\'::text)
                          END)';
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function avance_get_old($anio=null){
            $data = array();
            $this->load->database();
            
            if($anio == null){
                $txtAnio = 'extract(year from c.fecha) = extract(year from CURRENT_DATE)';
            }else{
                $txtAnio = 'extract(year from c.fecha) = ' . $anio;
            }
			
			$txtAnioC  = $txtAnio;
            $txtAnioPH = str_replace('c.fecha', 'ph.fecha', $txtAnio);
            $txtAnioR  = str_replace('c.fecha', 'r.fecha', $txtAnio);
            
            $query = "
                    with registros as (
                        select 
                        distinct a.sistema,
                        case when asignado is null then nombre else asignado end asignado, estatus, nombre, \"fechaAsignado\"
                        from article a
                        inner join
                        catalogador c
                        on a.sistema = c.sistema
						left join
                        bitacora b
                        on a.sistema = b.sistema and b.movimiento='Para corrección'
                        where 
                        (
                            c.nombre in ('OJS', 'SciELO', 'EDITOR')
                            and
                            estatus in ('A', 'R')
							and
                            "
                            .$txtAnio.
                            "
                        )
                        or
                        (
                            c.nombre <> 'OJS' and c.nombre <> 'SciELO' and c.nombre <> 'EDITOR'
                            and
                            estatus in ('C', 'B')
                            and
                            "
                            .$txtAnio.
                            "
							and
                            b.movimiento is null
                        )
                        or
                        (
                            estatus is null
                            and
                            c.nombre is not null
                            and
                            c.id = 1
                            and
                            c.nombre <> 'OJS' and c.nombre <> 'SciELO' and c.nombre <> 'EDITOR'
                            and
                            "
                            .$txtAnio.
                            "
                        )
                    )
                    select 
                        r.asignado analista, max(r.nombre) nombre,
                        (select count(1) from registros where asignado = r.asignado) total,
                        (select count(1) from registros where asignado = r.asignado and estatus ='R') revision,
                        (select count(1) from registros where asignado = r.asignado and estatus ='C' and \"fechaAsignado\" is not null) + (select count(1) from registros where asignado = r.asignado and estatus is null and \"fechaAsignado\" is not null)completados,
                        (select count(1) from registros where asignado = r.asignado and estatus ='C' and \"fechaAsignado\" is null) + (select count(1) from registros where asignado = r.asignado and estatus is null and \"fechaAsignado\" is null)completados_manual,
                        (select count(1) from registros where asignado = r.asignado and estatus ='B') borrados
                    from registros r
                    group by r.asignado
                    ";
					
			$query='

            WITH base AS (

                SELECT
                    a.sistema,
                    a.asignado,
                    a.estatus,
                    a."estatusPC",
                    a."fechaAsignado",
                    a."fechaAsignadoPC",

                    ph.nombre AS primer_humano,
                    ph.fecha AS fecha_produccion,

                    /* Identificar procedencia de cosecha */
                    EXISTS (
                        SELECT 1
                        FROM catalogador c
                        WHERE c.sistema = a.sistema
                          AND c.nombre IN (
                              \'OJS\', \'SciELO\', \'EDITOR\'
                          )
                    ) AS tiene_origen_cosecha,

                    /* Identificar completados posteriormente
                       devueltos a revisión */
                    EXISTS (
                        SELECT 1
                        FROM bitacora bt
                        WHERE bt.sistema = a.sistema
                          AND bt.movimiento = \'Completado\'
                    ) AS tuvo_completado

                FROM article a

                /* ============================================
                 * PRIMER CATALOGADOR HUMANO
                 *
                 * Responsable y fecha de producción original.
                 * ============================================ */
                INNER JOIN LATERAL (
                    SELECT
                        c.nombre,
                        c.fecha
                    FROM catalogador c
                    WHERE c.sistema = a.sistema
                      AND c.nombre NOT IN (
                          \'OJS\', \'SciELO\', \'EDITOR\'
                      )
                    ORDER BY c.fecha, c.id
                    LIMIT 1
                ) ph ON TRUE

                WHERE
                    (
                        a.sistema LIKE \'CLA%\'
                        OR a.sistema LIKE \'PER%\'
                    )
                    AND '.$txtAnioPH.'
            ),

            /* ================================================
             * PRODUCCIÓN ORIGINAL
             *
             * Siempre se atribuye al primer catalogador humano.
             *
             * No importa si actualmente otro analista
             * tiene asignado el artículo para corrección.
             *
             * P y B se conservan para sus indicadores,
             * pero NO cuentan como completados.
             * ================================================ */
            normal_original AS (

                SELECT
                    b.sistema,

                    b.primer_humano AS analista,
                    b.primer_humano AS nombre,

                    b.estatus,
                    b."estatusPC",
                    b."fechaAsignado",
                    b."fechaAsignadoPC",

                    TRUE AS es_normal,
                    FALSE AS es_pc,

                    (b.estatus IS NOT NULL AND b.asignado IS NOT NULL) AS manual_valido,

                    (
                        b.estatus = \'C\'

                        OR (
                            b.estatus IS NULL
                            AND b.asignado IS NULL
                        )

                        OR (
                            b.estatus IN (\'A\', \'R\')
                            AND b.tuvo_completado
                        )
                    ) AS es_produccion,

                    (b.estatus = \'P\') AS es_pendiente_normal,
                    (b.estatus = \'B\') AS es_borrado,

                    FALSE AS es_revision

                FROM base b

                WHERE
                    b.estatus IN (\'P\', \'C\', \'B\')

                    OR (
                        b.estatus IS NULL
                        AND b.asignado IS NULL
                    )

                    OR (
                        b.estatus IN (\'A\', \'R\')
                        AND b.tuvo_completado
                    )
            ),

            /* ================================================
             * ASIGNACIONES ACTUALES / REVISIÓN
             *
             * Se atribuyen al analista asignado.
             *
             * No generan crédito de producción original.
             * ================================================ */
            normal_revision AS (

                SELECT
                    b.sistema,

                    b.asignado AS analista,
                    b.asignado AS nombre,

                    b.estatus,
                    b."estatusPC",
                    b."fechaAsignado",
                    b."fechaAsignadoPC",

                    TRUE AS es_normal,
                    FALSE AS es_pc,

                    FALSE AS manual_valido,

                    FALSE AS es_produccion,
                    FALSE AS es_pendiente_normal,
                    FALSE AS es_borrado,

                    (b.estatus = \'R\') AS es_revision

                FROM base b

                WHERE
                    b.estatus IN (\'A\', \'R\')
                    AND b.asignado IS NOT NULL
                    AND b.tiene_origen_cosecha
            ),

            /* ================================================
             * PALABRAS CLAVE
             *
             * Conserva el comportamiento anterior.
             * No requiere movimientos de catalogador.
             * ================================================ */
            pc AS (

                SELECT
                    a.sistema,

                    a."asignadoPC" AS analista,
                    a."asignadoPC" AS nombre,

                    a.estatus,
                    a."estatusPC",
                    a."fechaAsignado",
                    a."fechaAsignadoPC",

                    FALSE AS es_normal,
                    TRUE AS es_pc,

                    FALSE AS manual_valido,

                    FALSE AS es_produccion,
                    FALSE AS es_pendiente_normal,
                    FALSE AS es_borrado,
                    FALSE AS es_revision

                FROM article a

                WHERE
                    a."asignadoPC" IS NOT NULL

                    AND a."estatusPC" IN (\'A\', \'R\', \'C\')
            ),

            /* ================================================
             * REUNIR PRODUCCIÓN Y ASIGNACIONES
             * ================================================ */
            asignaciones AS (

                SELECT * FROM normal_original

                UNION ALL

                SELECT * FROM normal_revision

                UNION ALL

                SELECT * FROM pc
            ),

            /* ================================================
             * AGRUPAR POR SISTEMA Y ANALISTA
             *
             * El mismo artículo cuenta una sola vez
             * en TOTAL para cada analista.
             *
             * Las banderas permiten distinguir producción,
             * revisión, pendientes y palabras clave.
             * ================================================ */
            registros AS (

                SELECT
                    sistema,
                    analista,

                    MAX(nombre) AS nombre,
                    MAX(estatus) AS estatus,
                    MAX("estatusPC") AS "estatusPC",

                    MAX("fechaAsignado") AS "fechaAsignado",
                    MAX("fechaAsignadoPC") AS "fechaAsignadoPC",

                    BOOL_OR(es_normal) AS es_normal,
                    BOOL_OR(es_pc) AS es_pc,
                    BOOL_OR(manual_valido) AS manual_valido,

                    BOOL_OR(es_produccion) AS es_produccion,

                    BOOL_OR(es_pendiente_normal)
                        AS es_pendiente_normal,

                    BOOL_OR(es_borrado) AS es_borrado,
                    BOOL_OR(es_revision) AS es_revision

                FROM asignaciones

                WHERE analista IS NOT NULL

                GROUP BY
                    sistema,
                    analista
            )

            SELECT
                r.analista,

                MAX(r.nombre) AS nombre,

                /* ============================================
                 * TOTAL DE REGISTROS
                 * ============================================ */
                COUNT(*) AS total,

                /* ============================================
                 * EN REVISIÓN
                 *
                 * Se atribuye al responsable actual.
                 * ============================================ */
                COUNT(*) FILTER (
                    WHERE r.es_revision
                ) AS revision,

                /* ============================================
                 * PENDIENTES DE PALABRAS CLAVE
                 * ============================================ */
                COUNT(*) FILTER (
                    WHERE
                        r.es_pendiente_normal

                        OR (
                            r.es_pc
                            AND r."estatusPC" IN (\'A\', \'R\')
                        )
                ) AS pendiente_pc,

                /* ============================================
                 * COMPLETADOS CON FECHA DE ASIGNACIÓN
                 *
                 * Producción del primer humano.
                 * ============================================ */
                COUNT(*) FILTER (
                    WHERE
                        r.es_produccion
                        AND r."fechaAsignado" IS NOT NULL
                ) AS completados,

                /* ============================================
                 * COMPLETADOS SIN FECHA DE ASIGNACIÓN
                 *
                 * Producción del primer humano.
                 * ============================================ */
                COUNT(*) FILTER (
                    WHERE
                        r.es_produccion
                        AND r."fechaAsignado" IS NULL
                        AND r.manual_valido
                ) AS completados_manual,

                /* ============================================
                 * NO INDIZABLES
                 * ============================================ */
                COUNT(*) FILTER (
                    WHERE r.es_borrado
                ) AS borrados,

                /* ============================================
                 * PALABRAS CLAVE COMPLETADAS
                 * ============================================ */
                COUNT(*) FILTER (
                    WHERE
                        r.es_pc
                        AND r."estatusPC" = \'C\'
                ) AS completados_pc

            FROM registros r

            GROUP BY r.analista

                    ';
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        
		public function avance_get($anio=null){

			$data = array();
			$this->load->database();

			if($anio == null){
				$txtAnioPH = 'extract(year from ph.fecha) = extract(year from CURRENT_DATE)';
			}else{
				$txtAnioPH = 'extract(year from ph.fecha) = ' . (int)$anio;
			}

			$query = '

				WITH base AS (

					SELECT
						a.sistema,
						a.asignado,
						a.estatus,
						a."fechaAsignado",

						ph.nombre AS primer_humano,
						ph.fecha AS fecha_produccion,

						/* Identificar artículos completados
						   que posteriormente fueron reabiertos */
						EXISTS (
							SELECT 1
							FROM bitacora bt
							WHERE bt.sistema = a.sistema
							  AND bt.movimiento = \'Completado\'
						) AS tuvo_completado

					FROM article a

					/* ============================================
					 * PRIMER CATALOGADOR HUMANO
					 *
					 * Responsable y fecha de producción original.
					 * ============================================ */
					INNER JOIN LATERAL (
						SELECT
							c.nombre,
							c.fecha
						FROM catalogador c
						WHERE c.sistema = a.sistema
						  AND c.nombre NOT IN (
							  \'OJS\', \'SciELO\', \'EDITOR\'
						  )
						ORDER BY c.fecha, c.id
						LIMIT 1
					) ph ON TRUE

					WHERE
						(
							a.sistema LIKE \'CLA%\'
							OR a.sistema LIKE \'PER%\'
						)
						AND '.$txtAnioPH.'
				),

				/* ================================================
				 * PRODUCCIÓN ORIGINAL
				 *
				 * Se atribuye al primer catalogador humano,
				 * independientemente del analista asignado
				 * actualmente.
				 * ================================================ */
				normal_original AS (

					SELECT
						b.sistema,

						b.primer_humano AS analista,
						b.primer_humano AS nombre,

						b."fechaAsignado",

						(
							b.estatus IS NOT NULL
							AND b.asignado IS NOT NULL
						) AS manual_valido,

						(
							b.estatus = \'C\'

							OR (
								b.estatus IS NULL
								AND b.asignado IS NULL
							)

							OR (
								b.estatus IN (\'A\', \'R\')
								AND b.tuvo_completado
							)
						) AS es_produccion,

						(b.estatus = \'P\') AS es_pendiente_normal,

						(b.estatus = \'B\') AS es_borrado,

						FALSE AS es_revision,
						FALSE AS sin_analizar

					FROM base b

					WHERE
						b.estatus IN (\'P\', \'C\', \'B\')

						OR (
							b.estatus IS NULL
							AND b.asignado IS NULL
						)

						OR (
							b.estatus IN (\'A\', \'R\')
							AND b.tuvo_completado
						)
				),

				/* ================================================
				 * ASIGNACIONES ACTUALES / REVISIÓN
				 *
				 * Se consulta directamente article.
				 *
				 * NO requiere movimiento humano en catalogador.
				 * NO requiere verificar el origen de cosecha.
				 * NO incluye asignaciones exclusivas de PC.
				 * ================================================ */
				normal_revision AS (

					SELECT
						a.sistema,

						a.asignado AS analista,
						a.asignado AS nombre,

						a."fechaAsignado",

						FALSE AS manual_valido,

						FALSE AS es_produccion,

						FALSE AS es_pendiente_normal,

						FALSE AS es_borrado,

						(a.estatus = \'R\') AS es_revision,

						NOT EXISTS (
							SELECT 1
							FROM catalogador c
							WHERE c.sistema = a.sistema
							  AND c.nombre NOT IN (\'OJS\', \'SciELO\', \'EDITOR\')
						) AS sin_analizar

					FROM article a

					WHERE
						a.estatus IN (\'A\', \'R\')

						AND a.asignado IS NOT NULL

						AND (
							a.sistema LIKE \'CLA%\'
							OR a.sistema LIKE \'PER%\'
						)
				),

				/* ================================================
				 * REUNIR PRODUCCIÓN Y ASIGNACIONES NORMALES
				 *
				 * No se incluyen asignaciones de palabras clave.
				 * ================================================ */
				asignaciones AS (

					SELECT * FROM normal_original

					UNION ALL

					SELECT * FROM normal_revision
				),

				/* ================================================
				 * AGRUPAR POR SISTEMA Y ANALISTA
				 *
				 * Un mismo artículo cuenta una sola vez
				 * para cada analista.
				 * ================================================ */
				registros AS (

					SELECT
						sistema,
						analista,

						MAX(nombre) AS nombre,

						MAX("fechaAsignado") AS "fechaAsignado",

						BOOL_OR(manual_valido) AS manual_valido,

						BOOL_OR(es_produccion) AS es_produccion,

						BOOL_OR(es_pendiente_normal)
							AS es_pendiente_normal,

						BOOL_OR(es_borrado) AS es_borrado,

						BOOL_OR(es_revision) AS es_revision,
						
						BOOL_OR(sin_analizar) AS sin_analizar

					FROM asignaciones

					WHERE analista IS NOT NULL

					GROUP BY
						sistema,
						analista
				)

				SELECT
					r.analista,

					MAX(r.nombre) AS nombre,

					/* ============================================
					 * TOTAL DE REGISTROS ASIGNADOS
					 * ============================================ */
					COUNT(*) AS total,

					/* ============================================
					 * EN REVISIÓN
					 * ============================================ */
					COUNT(*) FILTER (
						WHERE r.es_revision
					) AS revision,

					/* ============================================
					 * ANÁLISIS NORMAL TERMINADO,
					 * PENDIENTE DE PALABRAS CLAVE
					 * ============================================ */
					COUNT(*) FILTER (
						WHERE r.es_pendiente_normal
					) AS pendiente_pc,

					/* ============================================
					 * COMPLETADOS DE COSECHA
					 * ============================================ */
					COUNT(*) FILTER (
						WHERE
							r.es_produccion
							AND r."fechaAsignado" IS NOT NULL
					) AS completados,

					/* ============================================
					 * COMPLETADOS MANUALES
					 * ============================================ */
					COUNT(*) FILTER (
						WHERE
							r.es_produccion
							AND r."fechaAsignado" IS NULL
							AND r.manual_valido
					) AS completados_manual,

					/* ============================================
					 * BORRADOS / NO INDIZABLES
					 * ============================================ */
					COUNT(*) FILTER (
						WHERE r.es_borrado
					) AS borrados,
					
					/* Registros sin movimientos humanos */
					COUNT(*) FILTER (
						WHERE r.sin_analizar
					) AS sin_analizar

				FROM registros r

				GROUP BY r.analista

			';

			$query = $this->db->query($query);
			$this->response($query->result_array(), 200);
		}
		
		
		public function avancepc_get($anio=null){
            $data = array();
            $this->load->database();
            
            if($anio == null){
                $txtAnio = 'extract(year from c.fecha) = extract(year from CURRENT_DATE)';
            }else{
                $txtAnio = 'extract(year from c.fecha) = ' . $anio;
            }
            
            $query = "
                    with registros as (
                        select 
                        distinct a.sistema,
                        \"asignadoPC\" asignado, \"estatusPC\" estatus, nombre
                        from article a
                        inner join
                        catalogador c
                        on a.sistema = c.sistema
                        where 
                        (
                            \"estatusPC\" in ('A', 'R')
                        )
                        or
                        (
                            \"estatusPC\" in ('C', 'B')
                            and
                            "
                            .$txtAnio.
                            "
                        )
                    )
                    select 
                        r.asignado analista, max(r.nombre) nombre,
                        (select count(1) from registros where asignado = r.asignado) total,
                        (select count(1) from registros where asignado = r.asignado and estatus ='R') revision,
                        (select count(1) from registros where asignado = r.asignado and estatus ='C') completados,
                        (select count(1) from registros where asignado = r.asignado and estatus ='B') borrados
                    from registros r
                    group by r.asignado
                    ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function avance_total_get($anio=null) {
            $data = array();
            $this->load->database();
            
            if($anio == null){
                $txtAnio = 'extract(year from c.fecha) = extract(year from CURRENT_DATE)';
            }else{
                $txtAnio = 'extract(year from c.fecha) = ' . $anio;
            }
			
			$txtAnioC  = $txtAnio;
            $txtAnioPH = str_replace('c.fecha', 'ph.fecha', $txtAnio);
            $txtAnioR  = str_replace('c.fecha', 'r.fecha', $txtAnio);
            
            $query = "
                    with primer_registro as (
                        select
                            c.sistema,
                            min(c.fecha) as primera_fecha
                        from catalogador c
                        where "
                            .$txtAnio.
                            "
                          and c.nombre not in ('OJS', 'SciELO', 'EDITOR')
                        group by c.sistema
                    )
                    select
                        extract(month from p.primera_fecha) as mes,
                        count(*) as total
                    from article a
                    inner join primer_registro p
                        on a.sistema = p.sistema
                    where a.estatus = 'C'
					and a.sistema not in (select distinct c.sistema from bitacora c where c.movimiento='Para corrección' and " .$txtAnio. ")
                    group by extract(month from p.primera_fecha)
                    order by mes
                ";
				
			$query = "
                WITH catalogador_humano AS (
                    SELECT
                        c.sistema,
                        c.nombre,
                        c.fecha,
                        c.id,
                        ROW_NUMBER() OVER (
                            PARTITION BY c.sistema
                            ORDER BY c.fecha, c.id
                        ) AS orden
                    FROM catalogador c
                    WHERE c.nombre NOT IN ('OJS', 'SciELO', 'EDITOR')
                ),

                responsable AS (
                    SELECT
                        sistema,
                        nombre,
                        fecha
                    FROM catalogador_humano
                    WHERE orden = 1
                ),

                registros_validos AS (
                    SELECT
                        r.sistema,
                        r.nombre,
                        r.fecha
                    FROM responsable r

                    INNER JOIN article a
                        ON a.sistema = r.sistema

                    WHERE ".$txtAnioR."

                      AND (
                          a.sistema LIKE 'CLA%'
                          OR a.sistema LIKE 'PER%'
                      )

                      /* Producción original: mismo criterio que avance por usuario */
                      AND (
                          a.estatus = 'C'

                          OR (
                              a.estatus IS NULL
                              AND a.asignado IS NULL
                          )

                          OR (
                              a.estatus IN ('A', 'R')
                              AND EXISTS (
                                  SELECT 1
                                  FROM bitacora b
                                  WHERE b.sistema = r.sistema
                                    AND b.movimiento = 'Completado'
                              )
                          )
                      )

                      /* Solo los completados manuales exigen
                         que el artículo tenga estatus y asignado. */
                      AND (
                          a.\"fechaAsignado\" IS NOT NULL
                          OR (
                              a.\"fechaAsignado\" IS NULL
                              AND a.estatus IS NOT NULL
                              AND a.asignado IS NOT NULL
                          )
                      )
                )

                SELECT
                    EXTRACT(MONTH FROM fecha) AS mes,
                    COUNT(*) AS total
                FROM registros_validos
                GROUP BY EXTRACT(MONTH FROM fecha)
                ORDER BY mes
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function articulos_get(){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
			
            $usuario = $this->session->userdata('usu_base');
            $query = '
                        select
                            distinct
                            a.sistema,
                            revista,
                            "anioRevista" 
                            || coalesce("descripcionBibliografica"->>\'a\', \'\') 
                            || coalesce("descripcionBibliografica"->>\'b\', \'\')
                            || coalesce(\' - \' || ("descripcionBibliografica"->>\'d\')::text, \'\') numero,
                            issn,
                            coalesce(articulo, \'SIN TÍTULO\') as articulo,
                            url->0->>\'u\' url1,
                            url->1->>\'u\' url2,
                            estatus,
                            case when "asignadoPC" <> \''.$usuario.'\' then null else "estatusPC" end as "estatusPC",
                            "fechaAsignado",
                            case when "asignadoPC" <> \''.$usuario.'\' then null else "fechaAsignadoPC" end as "fechaAsignadoPC",
                            case when estatus = \'C\' then extract(month from fecha) end as mes,
                            case when "estatusPC" = \'C\' and "asignadoPC" = \''.$usuario.'\' then extract(month from fecha) else null end as "mesPC",
                            fecha
                        from article a
                        inner join
                        catalogador c
                        on a.sistema = c.sistema
                        where
                        (
                        (
                            estatus in (\'A\', \'R\')
                            and 
                            c.nombre in (\'OJS\', \'SciELO\', \'EDITOR\')
                        )
                        or
                        (
                            (
                            estatus in (\'A\', \'R\', \'C\', \'B\')
                            or
                            "estatusPC" in (\'A\', \'C\')
                            )
                            and
                            c.nombre <> \'OJS\' and c.nombre <> \'SciELO\' and c.nombre <> \'EDITOR\'
                            and
                            extract(year from c.fecha) = extract(year from CURRENT_DATE)
                        )
						or
                        (
                            estatus in (\'D\', \'R\')
                        )
                        )
                        and c.id = (select max(id) from catalogador where sistema = a.sistema)
                        and ( asignado = \''.$usuario.'\' or "asignadoPC" = \''.$usuario.'\' )
                        order by 1
                    ';
			$query = '
                select
                    distinct
                    a.sistema,
                    revista,
                    "anioRevista"
                    || coalesce("descripcionBibliografica"->>\'a\', \'\')
                    || coalesce("descripcionBibliografica"->>\'b\', \'\')
                    || coalesce(\' - \' || ("descripcionBibliografica"->>\'d\')::text, \'\') numero,
                    issn,
                    coalesce(articulo, \'SIN TÍTULO\') as articulo,
                    url->0->>\'u\' url1,
                    url->1->>\'u\' url2,
                    estatus,

                    case
                        when "asignadoPC" <> \''.$usuario.'\' then null
                        else "estatusPC"
                    end as "estatusPC",

                    "fechaAsignado",

                    case
                        when "asignadoPC" <> \''.$usuario.'\' then null
                        else "fechaAsignadoPC"
                    end as "fechaAsignadoPC",

                    case
                        --when estatus in (\'P\', \'C\', \'B\')
						when estatus in (\'C\')
                        then extract(month from c.fecha)
                    end as mes,

                    case
                        when "estatusPC" = \'C\'
                         and "asignadoPC" = \''.$usuario.'\'
                        then extract(month from c.fecha)
                        else null
                    end as "mesPC",

                    c.fecha

                from article a

                inner join catalogador c
                    on a.sistema = c.sistema

                where
                    c.id = (
                        select max(c2.id)
                        from catalogador c2
                        where c2.sistema = a.sistema
                    )

                    and
                    (
                        /* =====================================================
                         * TRABAJO NORMAL DEL ANALISTA
                         * ===================================================== */
                        (
                            a.asignado = \''.$usuario.'\'

                            and
                            (
                                /* =============================================
                                 * PENDIENTES / EN PROCESO
                                 *
                                 * Se muestran sin importar en qué año
                                 * fueron asignados.
                                 * ============================================= */
                                (
                                    a.estatus in (\'A\', \'R\', \'D\')
                                )

                                or

                                /* =============================================
                                 * TRABAJO NORMAL YA FINALIZADO
                                 *
                                 * P = terminó análisis normal / pendiente PC
                                 * C = completado
                                 * B = no indizable / bloqueado
                                 *
                                 * Sólo se muestran si finalizaron
                                 * durante el año actual.
                                 * ============================================= */
                                (
                                    a.estatus in (\'P\', \'C\', \'B\')

                                    and c.nombre not in (
                                        \'OJS\',
                                        \'SciELO\',
                                        \'EDITOR\'
                                    )

                                    and extract(year from c.fecha) =
                                        extract(year from CURRENT_DATE)
                                )
                            )
                        )

                        or

                        /* =====================================================
                         * TRABAJO DE PALABRAS CLAVE
                         *
                         * Puede tratarse de un artículo histórico, así que NO
                         * dependemos del año de catalogador.
                         * ===================================================== */
                        (
                            a."asignadoPC" = \''.$usuario.'\'
                            and a."estatusPC" in (\'A\', \'R\', \'C\')
                        )
                    )

                order by 1
            ';
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function autores_get($sistema){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            $query = "
                        select
                            sistema,
                            id,
                            nombre,
                            orcid,
                            \"institucionId\",
                            email
                        from author
                        where sistema = '".$sistema."'
                        order by 1
                    ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function instituciones_get($sistema){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            $query = "
                        select
                            sistema,
                            id,
                            institucion,
                            dependencia,
                            ciudad,
                            pais,
                            0 as corporativo
                        from institution
                        where sistema = '".$sistema."'
                        union
                        select
                            sistema,
                            id,
                            institucion,
                            dependencia,
                            '' as ciudad,
                            pais,
                            1 as corporativo
                        from author_coorp
                        where sistema = '".$sistema."'
                        order by 1
                    ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function documento_get($sistema){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
			
            $query = '
                        select 
                            coalesce(articulo, \'SIN TÍTULO\') as articulo,
                            doi,
                            idioma,
                            estatus,
                            "estatusPC",
                            documento->>\'a\' tipo_documento,
                            case when "articuloIdiomas"->>0 is not null then
                                    case when "articuloIdiomas"->0->>\'y\' = \'spa\' then
                                            \'Español\'
                                    when "articuloIdiomas"->0->>\'y\' = \'esp\' then
                                            \'Español\'
                                    when "articuloIdiomas"->0->>\'y\' = \'eng\' then
                                            \'Inglés\'
                                    when "articuloIdiomas"->0->>\'y\' = \'por\' then
                                            \'Portugués\'
                                    else
                                            \'Otro\'
                                    end
                            else
                                    null
                            end idioma2,
                            case when "articuloIdiomas"->>0 is not null then
                                    "articuloIdiomas"->0->>\'a\'
                            else
                                    null
                            end titulo2,
                            case when "articuloIdiomas"->>1 is not null then
                                    case when "articuloIdiomas"->1->>\'y\' = \'spa\' then
                                            \'Español\'
                                    when "articuloIdiomas"->1->>\'y\' = \'esp\' then
                                            \'Español\'
                                    when "articuloIdiomas"->1->>\'y\' = \'eng\' then
                                            \'Inglés\'
                                    when "articuloIdiomas"->1->>\'y\' = \'por\' then
                                            \'Portugués\'
                                    else
                                            \'Otro\'
                                    end
                            else
                                    null
                            end idioma3,
                            case when "articuloIdiomas"->>1 is not null then
                                    "articuloIdiomas"->1->>\'a\'
                            else
                                    null
                            end titulo3,
                            case when resumen->>\'a\' is not null then
                                    resumen->>\'a\'
                            else
                                    null
                            end "Resumen español",
                            case when resumen->>\'i\' is not null then
                                    resumen->>\'i\'
                            else
                                    null
                            end "Resumen inglés",
                            case when resumen->>\'p\' is not null then
                                    resumen->>\'p\'
                            else
                                    null
                            end "Resumen portugués",
							case when resumen->>\'o\' is not null then
                                    resumen->>\'o\'
                            else
                                    null
                            end "Resumen otro",

                            case when disciplinas->>0 is not null then
                                    disciplinas->>0
                            else
                                    null
                            end disciplina1,
                            case when disciplinas->>1 is not null then
                                    disciplinas->>1
                            else
                                    null
                            end disciplina2,
                            case when disciplinas->>2 is not null then
                                    disciplinas->>2
                            else
                                    null
                            end disciplina3,

                            case when "subdisciplinas"->>0 is not null then
                                    "subdisciplinas"->>0
                            else
                                    null
                            end subdisciplina1,
                            case when "subdisciplinas"->>1 is not null then
                                    "subdisciplinas"->>1
                            else
                                    null
                            end subdisciplina2,
                            case when "subdisciplinas"->>2 is not null then
                                    "subdisciplinas"->>2
                            else
                                    null
                            end subdisciplina3,
                            "palabraClave",
                            "keyword",
                            case when url->0 is not null then
                                    case when url->0->>\'y\' like \'%PDF%\' then
                                            \'pdf\'
                                    else
                                            \'html\'
                                    end
                            else
                                    null
                            end tipourl1,

                            case when url->0 is not null then
                                    url->0->>\'u\'
                            else
                                    null
                            end url1,

                            case when url->1 is not null then
                                    case when url->1->>\'y\' like \'%PDF%\' then
                                            \'pdf\'
                                    else
                                            \'html\'
                                    end
                            else
                                    null
                            end tipourl2,

                            case when url->1 is not null then
                                    url->1->>\'u\'
                            else
                                    null
                            end url2,
                            
                            "notaGeneral",
                            "sistemaErrata",
							"fechaAsignado",
                            (Select a2.articulo from article a2 where a2.sistema = a1."sistemaErrata") original,
                            (Select a2."notaGeneral" from article a2 where a2.sistema = a1."sistemaErrata") nota_original,
                            
                            case when "descripcionBibliografica"->>\'a\' is not null then "descripcionBibliografica"->>\'a\' else \'\' end ||
                            case when "descripcionBibliografica"->>\'b\' is not null then "descripcionBibliografica"->>\'b\' else \'\' end ||
                            case when "descripcionBibliografica"->>\'c\' is not null then "descripcionBibliografica"->>\'c\' else \'\' end ||
                            case when "descripcionBibliografica"->>\'e\' is not null then \', \' || ("descripcionBibliografica"->>\'e\')::text else \'\' end as descripcion

                            from article a1 where sistema = \''.$sistema.'\'
                        ';
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function ciudad_by_pais_get($pais){
			$this->cors_portatil_catalogo();
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            /*
            $query = "
                    select 
                        slug(ciudad) slug,
                        max(ciudad) ciudad
                    from institution 
                    where 
                        \"paisInstitucionSlug\" = slug('".$pais."') and ciudad is not null group by 1 order by 1
            ";*/
            
            $query = "
                    select 
                        ciudad, count(1)
                    from institution 
                    where 
                        \"paisInstitucionSlug\" = slug('".urldecode($pais)."') and ciudad is not null group by ciudad order by 1
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function ciudad_by_institucion_get($institucion){
			$this->cors_portatil_catalogo();
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            $query = "
                    select 
                        ciudad, count(1)
                    from institution 
                    where 
                        slug = slug('".urldecode($institucion)."') and ciudad is not null group by ciudad order by 1
            ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function institucion_by_pais_get($pais, $corporativo){
			$this->cors_portatil_catalogo();
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();

            if($corporativo == 0){
                $query = "
                        select 
                            institucion, count(1)
                        from institution 
                        where 
                            \"paisInstitucionSlug\" = slug('".urldecode($pais)."') and institucion is not null group by institucion order by 1
                ";
            }else{
                $query = "
                        select 
                            institucion, count(1)
                        from author_coorp 
                        where 
                            \"paisSlug\" = slug('".urldecode($pais)."') and institucion is not null group by institucion order by 1
                ";
            }
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function dependencia_by_institucion_get($institucion, $corporativo){
			$this->cors_portatil_catalogo();
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            if($corporativo == 0){
                $query = "
                        select 
                            dependencia, count(1)
                        from institution 
                        where 
                            slug = slug('".urldecode($institucion)."') and dependencia is not null group by dependencia order by 1
                ";
            }else{
                $query = "
                        select 
                            dependencia, count(1)
                        from author_coorp 
                        where 
                            slug = slug('".urldecode($institucion)."') and dependencia is not null group by dependencia order by 1
                ";
            }
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function autor_by_nombre_get($nombre, $sistema){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            $query = "
                        select 
                        a.nombre,
                        coalesce(a.orcid, 'Sin ORCID') orcid,
                        coalesce(i.institucion, '') || coalesce( ' - ' || i.dependencia, '') || ': ' || coalesce(i.pais || '; ', '') || coalesce(i.ciudad, '') institucion,
                        count(1)
                        from author a 
                        inner join 
                        institution i
                        on a.sistema = i.sistema and a.\"institucionId\" = i.id
                        where 
                        a.sistema <> '".$sistema."' 
                        and a.slug like replace(slug('".urldecode($nombre)."'),'-','%')
                        group by 1,2,3
            ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }									  
		public function allrevistas_get(){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            //select max(revista) revista from article where revista is not null group by slug(revista) order by 1
            
            $query = "          
                        select max(revista) revista from \"mvNumerosRevista\" where revista is not null group by slug(revista) order by 1
            ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
        
        public function revistas_articulo_by_nombre_get($nombre=null){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            if(!isset($nombre)){
                $nombre = $this->session->userdata('usu_base');
            }
            
            $query = "
                with asignadas as(					
                    select * from article where asignado is not null
                )
                select 
                    json_agg(distinct revista) revistas 
                from 
                    asignadas 
                where
                    asignado = '".$nombre."'
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
        
        public function revistas_by_nombre_get($nombre=null){
            $data = array();
            //$this->load->database('prueba');
			$this->load->database();
            
            if(!isset($nombre)){
                $nombre = $this->session->userdata('usu_base');
            }
            
            //array_to_json(revistas) revistas
            $query = "
                select 
                    revistas
                from 
                    usuario_revista
                where 
                    usuario = '".$nombre."'
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
		
		public function palabras_get(){
            $data = array();
            $this->load->database();
            $query = "
                        select valor, num from vpalabrasclave
            ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
        
        public function keywords_get(){
            $data = array();
            $this->load->database();
            $query = "
                        select valor, num from vkeywords
            ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
        
        public function palabras_sustituye_get(){
            $data = array();
            $this->load->database();
            $query = '
                        SELECT palabra, palabra_adecuada
                        FROM palabras_clave
            ';
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
        
        public function vacio_get(){
            $data = array();
            $this->load->database();
            $query = "select 'biblat'";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
		
		public function produccion_get($mes, $anio){
            $data = array();
            $this->load->database();
            $query = "
                        with agrupado as( 
                            with reg as(
                                    select distinct c.sistema, id, case when c.id=1 then nombre||',ALEPH' else nombre end nombre, nivel, max(fecha) fecha, 1 num from catalogador c 
                                    inner join article a on a.sistema = c.sistema
                                    where
                                    c.nombre not in ('OJS', 'SciELO', 'EDITOR')
                                    and
                                        (
                                                (
                                                        a.estatus in ('C')
                                                        and 
                                                        c.id=(select max(id) from catalogador where sistema = a.sistema)
                                                        and
                                                        c.nombre <> 'OJS' and c.nombre <> 'SciELO' and c.nombre <> 'EDITOR'
                                                )
                                        )
                                    and
                                    extract(month from c.fecha) in (".$mes.") 
                                    and 
                                    extract(year from c.fecha) = ".$anio."
                                    group by 1,2,3,4,6

                                    union

                                    select distinct c.sistema, id, nombre, nivel, max(fecha) fecha, 2 num from catalogador c 
                                    inner join article a on a.sistema = c.sistema
                                    where
                                    c.nombre in ('OJS', 'SciELO', 'EDITOR')
                                    and
                                        (
                                                (
                                                        a.estatus in ('C')
                                                        and 
                                                        c.id=(select max(id) from catalogador where sistema = a.sistema)
                                                        and
                                                        c.nombre <> 'OJS' and c.nombre <> 'SciELO' and c.nombre <> 'EDITOR'
                                                )
                                        )
                                    and
                                    extract(month from c.fecha) in (".$mes.") 
                                    and 
                                    extract(year from c.fecha) = ".$anio."
                                    group by 1,2,3,4,6

                                    union
                                    
                                    select distinct sistema, id, nombre, nivel, max(fecha) fecha, 2 num from catalogador 
                                    where id=1 
                                    and nombre in ('OJS', 'SciELO', 'EDITOR')
                                    and
                                    sistema not in (select sistema from article where estatus in ('B','R','A'))
                                    and sistema in (select sistema from catalogador c where id=(select max(id) from catalogador where sistema = c.sistema) and nombre not in ('OJS', 'SciELO', 'EDITOR')  and extract(month from fecha) in (".$mes.") and extract(year from fecha) = ".$anio.")
                                    group by 1,2,3,4,6
                                    order by num
                            )
                            select 
                             replace(replace(replace(ARRAY_AGG(nombre)::text,'{',''),'}',''),'\"','') nombre,
                             COUNT(reg.sistema) filter (where reg.sistema like 'CLA%') clase,
                             COUNT(reg.sistema) filter (where reg.sistema like 'PER%') periodica 
                             from reg
                             group by sistema
                            )
                            select 
                                    nombre,
                                    COUNT(clase) filter (where a.clase > 0) clase,
                                    COUNT(periodica) filter (where a.periodica > 0) periodica
                            from agrupado a
                            group by nombre
                            order by nombre
            ";
			
			$query = "
                        WITH produccion AS (

                            /* =====================================================
                             * PROCESO ACTUAL
                             * ===================================================== */
                            SELECT
                                a.sistema,

                                CASE
                                    WHEN origen.nombre IN ('OJS', 'SciELO', 'EDITOR')
                                        THEN a.asignado || ',' || origen.nombre
                                    ELSE a.asignado
                                END AS nombre,

                                fin.fecha

                            FROM article a

                            /*
                             * Buscar únicamente el último registro del usuario
                             * que tiene actualmente asignado el artículo.
                             *
                             * No recorremos todo catalogador.
                             */
                            INNER JOIN LATERAL (
                                SELECT
                                    c.fecha
                                FROM catalogador c
                                WHERE c.sistema = a.sistema
                                  AND c.nombre = a.asignado
                                  AND c.nombre NOT IN ('OJS', 'SciELO', 'EDITOR')
                                ORDER BY
                                    c.fecha DESC,
                                    c.id DESC
                                LIMIT 1
                            ) fin ON TRUE

                            /*
                             * Primer registro de catalogador:
                             * solamente para saber si vino de
                             * OJS / SciELO / EDITOR.
                             */
                            INNER JOIN LATERAL (
                                SELECT
                                    c.nombre
                                FROM catalogador c
                                WHERE c.sistema = a.sistema
                                ORDER BY
                                    c.fecha,
                                    c.id
                                LIMIT 1
                            ) origen ON TRUE

                            WHERE
                                a.estatus = 'C'
                                AND a.asignado IS NOT NULL

                                /*
                                 * No procesar sistemas que no terminarán
                                 * contabilizándose en CLASE/PERIÓDICA.
                                 */
                                AND (
                                    a.sistema LIKE 'CLA%'
                                    OR a.sistema LIKE 'PER%'
                                )

                                /*
                                 * La fecha corresponde al completado:
                                 * último catalogador del usuario asignado.
                                 */
                                AND EXTRACT(MONTH FROM fin.fecha) IN (".$mes.")
                                AND EXTRACT(YEAR FROM fin.fecha) = ".$anio."

                                /*
                                 * No acreditar registros que alguna vez
                                 * fueron enviados Para corrección.
                                 */
                                AND NOT EXISTS (
                                    SELECT 1
                                    FROM bitacora b
                                    WHERE b.sistema = a.sistema
                                      AND b.movimiento = 'Para corrección'
                                )


                            UNION ALL


                            /* =====================================================
                             * PROCESO HISTÓRICO / ALEPH
                             * ===================================================== */
                            SELECT
                                a.sistema,

                                CASE
                                    WHEN origen.nombre IN ('OJS', 'SciELO', 'EDITOR')
                                        THEN humano.nombre || ',' || origen.nombre
                                    ELSE humano.nombre || ',ALEPH'
                                END AS nombre,

                                humano.fecha

                            FROM article a

                            /*
                             * Primer catalogador humano del registro histórico.
                             */
                            INNER JOIN LATERAL (
                                SELECT
                                    c.nombre,
                                    c.fecha
                                FROM catalogador c
                                WHERE c.sistema = a.sistema
                                  AND c.nombre NOT IN ('OJS', 'SciELO', 'EDITOR')
                                ORDER BY
                                    c.fecha,
                                    c.id
                                LIMIT 1
                            ) humano ON TRUE

                            /*
                             * Primer registro general para determinar origen.
                             */
                            INNER JOIN LATERAL (
                                SELECT
                                    c.nombre
                                FROM catalogador c
                                WHERE c.sistema = a.sistema
                                ORDER BY
                                    c.fecha,
                                    c.id
                                LIMIT 1
                            ) origen ON TRUE

                            WHERE
                                a.estatus IS NULL
                                AND a.asignado IS NULL

                                AND (
                                    a.sistema LIKE 'CLA%'
                                    OR a.sistema LIKE 'PER%'
                                )

                                AND EXTRACT(MONTH FROM humano.fecha) IN (".$mes.")
                                AND EXTRACT(YEAR FROM humano.fecha) = ".$anio."

                                AND NOT EXISTS (
                                    SELECT 1
                                    FROM bitacora b
                                    WHERE b.sistema = a.sistema
                                      AND b.movimiento = 'Para corrección'
                                )
                        )

                        SELECT
                            nombre,

                            COUNT(*) FILTER (
                                WHERE sistema LIKE 'CLA%'
                            ) AS clase,

                            COUNT(*) FILTER (
                                WHERE sistema LIKE 'PER%'
                            ) AS periodica

                        FROM produccion

                        GROUP BY nombre

                        ORDER BY nombre
                    ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
		
		public function produccion_analista_get($mes, $anio){
            $data = array();
            $this->load->database();
            $query = "
                        with agrupado as( 
                            with reg as(
                                    select distinct c.sistema, id, case when c.id=1 then nombre ||' - ALEPH' else nombre ||' - BIBLAT CENTRAL' end nombre, nivel, max(fecha) fecha, 1 num from catalogador c 
                                    inner join article a on a.sistema = c.sistema
                                    where
                                    c.nombre not in ('OJS', 'SciELO')
                                    and
                                        (
                                                (
                                                        a.estatus in ('C')
                                                        and 
                                                        c.id=2
                                                        and
                                                        c.nombre <> 'OJS' and c.nombre <> 'SciELO'
                                                )
                                                or
                                                (
                                                        a.estatus is null
                                                        and
                                                        c.nombre is not null
                                                        and
                                                        c.id = 1
                                                )
                                        )
                                    and
                                    extract(month from c.fecha) in (".$mes.") 
                                    and 
                                    extract(year from c.fecha) = ".$anio."
                                    group by 1,2,3,4,6
                            )
                            select 
                             replace(replace(replace(ARRAY_AGG(nombre)::text,'{',''),'}',''),'\"','') nombre,
                             COUNT(reg.sistema) filter (where reg.sistema like 'CLA%') clase,
                             COUNT(reg.sistema) filter (where reg.sistema like 'PER%') periodica 
                             from reg
                             group by sistema
                            )
                            select 
                                    nombre,
                                    COUNT(clase) filter (where a.clase > 0) clase,
                                    COUNT(periodica) filter (where a.periodica > 0) periodica,
									COUNT(clase) filter (where a.clase > 0) + COUNT(periodica) filter (where a.periodica > 0) total
                            from agrupado a
                            group by nombre
                            order by nombre
            ";
			
			$query = "
                        WITH produccion AS (

                            /* =====================================================
                             * PROCESO ACTUAL - BIBLAT CENTRAL
                             * ===================================================== */
                            SELECT
                                a.sistema,

                                a.asignado || ' - BIBLAT CENTRAL' AS nombre,

                                fin.fecha

                            FROM article a

                            /*
                             * Buscar el registro correspondiente al completado
                             * del usuario que tenía asignado el artículo.
                             */
                            INNER JOIN LATERAL (
                                SELECT
                                    c.fecha
                                FROM catalogador c
                                WHERE c.sistema = a.sistema
                                  AND c.nombre = a.asignado
                                  AND c.nombre NOT IN ('OJS', 'SciELO', 'EDITOR')
                                ORDER BY
                                    c.fecha DESC,
                                    c.id DESC
                                LIMIT 1
                            ) fin ON TRUE

                            WHERE
                                a.estatus = 'C'
                                AND a.asignado IS NOT NULL

                                /*
                                 * El mes/año corresponde al COMPLETADO.
                                 */
                                AND EXTRACT(MONTH FROM fin.fecha) IN (".$mes.")
                                AND EXTRACT(YEAR FROM fin.fecha) = ".$anio."

                                /*
                                 * No contabilizar producción normal
                                 * si el registro alguna vez fue Para corrección.
                                 */
                                AND NOT EXISTS (
                                    SELECT 1
                                    FROM bitacora b
                                    WHERE b.sistema = a.sistema
                                      AND b.movimiento = 'Para corrección'
                                )


                            UNION ALL


                            /* =====================================================
                             * PROCESO HISTÓRICO - ALEPH
                             * ===================================================== */
                            SELECT
                                a.sistema,

                                humano.nombre || ' - ALEPH' AS nombre,

                                humano.fecha

                            FROM article a

                            /*
                             * Primer catalogador humano.
                             * Ya no dependemos de que sea id = 1.
                             */
                            INNER JOIN LATERAL (
                                SELECT
                                    c.nombre,
                                    c.fecha
                                FROM catalogador c
                                WHERE c.sistema = a.sistema
                                  AND c.nombre NOT IN ('OJS', 'SciELO', 'EDITOR')
                                ORDER BY
                                    c.fecha,
                                    c.id
                                LIMIT 1
                            ) humano ON TRUE

                            WHERE
                                a.estatus IS NULL
                                AND a.asignado IS NULL

                                AND EXTRACT(MONTH FROM humano.fecha) IN (".$mes.")
                                AND EXTRACT(YEAR FROM humano.fecha) = ".$anio."

                                AND NOT EXISTS (
                                    SELECT 1
                                    FROM bitacora b
                                    WHERE b.sistema = a.sistema
                                      AND b.movimiento = 'Para corrección'
                                )
                        )

                        SELECT
                            nombre,

                            COUNT(*) FILTER (
                                WHERE sistema LIKE 'CLA%'
                            ) AS clase,

                            COUNT(*) FILTER (
                                WHERE sistema LIKE 'PER%'
                            ) AS periodica,

                            COUNT(*) FILTER (
                                WHERE sistema LIKE 'CLA%'
                            )
                            +
                            COUNT(*) FILTER (
                                WHERE sistema LIKE 'PER%'
                            ) AS total

                        FROM produccion

                        GROUP BY nombre

                        ORDER BY nombre
                    ";
			
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
		
		public function produccionpc_get($mes, $anio){
            $data = array();
            $this->load->database();
            $query = "
                        with agrupado as( 
                            with reg as(
                                    select distinct c.sistema, nombre, max(fecha) fecha, 1 num from catalogador c  
                                    inner join article a on a.sistema = c.sistema and c.nombre = a.\"asignadoPC\"
                                    where
                                    a.\"estatusPC\" in ('C')
                                    and
                                    extract(month from c.fecha) in (".$mes.") 
                                    and 
                                    extract(year from c.fecha) = ".$anio."
                                    group by 1,2
                            )
                            select 
                             replace(replace(ARRAY_AGG(nombre)::text,'{',''),'}','') nombre,
                             COUNT(reg.sistema) filter (where reg.sistema like 'CLA%') clase,
                             COUNT(reg.sistema) filter (where reg.sistema like 'PER%') periodica 
                             from reg
                             group by sistema
                            )
                            select 
                                    nombre,
                                    COUNT(clase) filter (where a.clase > 0) clase,
                                    COUNT(periodica) filter (where a.periodica > 0) periodica
                            from agrupado a
                            group by nombre
                            order by nombre
            ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
        
        public function tiempo_produccion_get($mes, $anio){
            $data = array();
            $this->load->database();
            $query = "
                        select sistema, max(usuario) usuario, max(fecha) fecha, sum(tiempo) tiempo
                        from bitacora where (movimiento <> 'Recarga' and movimiento !~ 'PC$')
                        and extract(month from fecha) = ".$mes." and extract(year from fecha) = ".$anio."
                        group by sistema

                        union
                        
                        select c.sistema, max(c.nombre) usuario, max(c.fecha) fecha, sum(300000) tiempo
                        from catalogador c inner join article a on c.sistema=a.sistema
                        where extract(month from c.fecha) = ".$mes." and extract(year from c.fecha) = ".$anio." and c.id=1
                        and c.nombre not in ('SciELO','OJS','EDITOR') and c.sistema ~ '^(CLA|PER)01.*' and a.estatus is null
                        group by c.sistema, nombre
                        
                        order by 3,2,4
                    ";
					
			$query = "
                        WITH catalogador_humano AS (
                            SELECT
                                c.sistema,
                                c.nombre,
                                c.fecha,
                                c.id,
                                ROW_NUMBER() OVER (
                                    PARTITION BY c.sistema
                                    ORDER BY c.fecha, c.id
                                ) AS orden
                            FROM catalogador c
                            WHERE c.nombre NOT IN ('OJS', 'SciELO', 'EDITOR')
                        ),

                        primer_humano AS (
                            SELECT
                                sistema,
                                nombre,
                                fecha
                            FROM catalogador_humano
                            WHERE orden = 1
                        )

                        /* =====================================================
                         * REGISTROS CON BITÁCORA DE TIEMPOS
                         * ===================================================== */
                        SELECT
                            b.sistema,
                            MAX(b.usuario) AS usuario,
                            MAX(b.fecha) AS fecha,
                            SUM(b.tiempo) AS tiempo

                        FROM bitacora b

                        WHERE
                            b.movimiento <> 'Recarga'
                            AND b.movimiento !~ 'PC$'

                            AND EXTRACT(MONTH FROM b.fecha) = ".$mes."
                            AND EXTRACT(YEAR FROM b.fecha) = ".$anio."

                        GROUP BY b.sistema

                        UNION

                        /* =====================================================
                         * REGISTROS HISTÓRICOS SIN BITÁCORA DE TIEMPOS
                         * ===================================================== */
                        SELECT
                            ph.sistema,
                            ph.nombre AS usuario,
                            ph.fecha AS fecha,
                            300000 AS tiempo

                        FROM primer_humano ph

                        INNER JOIN article a
                            ON a.sistema = ph.sistema

                        WHERE
                            EXTRACT(MONTH FROM ph.fecha) = ".$mes."
                            AND EXTRACT(YEAR FROM ph.fecha) = ".$anio."

                            AND ph.sistema ~ '^(CLA|PER)01.*'

                            AND a.estatus IS NULL
                            AND a.asignado IS NULL

                        ORDER BY 3, 2, 4
                    ";
			
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
		
		public function tiempo_produccionpc_get($mes, $anio){
            $data = array();
            $this->load->database();
            $query = "
                        select sistema, max(usuario) usuario, max(fecha) fecha, sum(tiempo) tiempo
                        from bitacora where (movimiento <> 'Recarga' and movimiento ~ 'PC$')
                        and extract(month from fecha) = ".$mes." and extract(year from fecha) = ".$anio."
                        group by sistema order by 3,2,4
                    ";
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
		
		public function tabla_by_user_get($tabla){
            $data = array();
            $this->load->database();
            $usuario = $this->session->userdata('usu_base');
            $query = "
                select * from ".$tabla." where usuario = '".$usuario."'
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
		}
		
		public function estatus_palabras_get($id){
            $data = array();
            $this->load->database();
            $query = "
                select count(1) analizados, max(estatus) estatus from genera_pc where id= '".$id."'
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
		}
        
        public function tabla_by_campo_get($tabla, $campo, $valor){
            $data = array();
            $this->load->database();
            if( $this->session->userdata('usu_base') ){
                $query = '
                    select * from "'.$tabla.'" where "'.$campo.'" = \''.$valor.'\'
                ';

                $query = $this->db->query($query);
                $this->response($query->result_array(), 200);  
            }
		}
		
		public function tabla_by_campo_fdw_get($tabla, $campo, $valor){
            $data = array();
            $this->load->database();
            if( $this->session->userdata('usu_base') ){
                $query = '
                    select * from claper_kw_fdw."'.$tabla.'" where "'.$campo.'" = \''.$valor.'\'
                ';

                $query = $this->db->query($query);
                $this->response($query->result_array(), 200);  
            }
	}
			
		public function hevila_get(){
            if (in_array($_SERVER['REMOTE_ADDR'], unserialize(IPS)) || in_array($_SERVER['HTTP_X_REAL_IP'], unserialize(IPS))){
                // Inicializamos un array para la salida
				$output = [];

				// Ejecutar el comando 'find' con exec() y almacenar la salida en $output
				exec('find /var/www/html/hevila -type f', $output, $return_var);

				// Si $output no está vacío y el comando se ejecutó correctamente
				if ($return_var === 0 && !empty($output)) {
					// Procesar manualmente la salida: eliminar valores vacíos, si los hubiera
					$output_cleaned = array_filter($output, function($value) {
						return !empty($value); // Remover entradas vacías
					});

					// Construir manualmente la cadena JSON
					$json_output = '[';
					foreach ($output_cleaned as $index => $file) {
						// Escapar caracteres especiales y agregar comillas
						$json_output .= '"' . addslashes($file) . '"';
						// Si no es el último elemento, añadir una coma
						if ($index < count($output_cleaned) - 1) {
							$json_output .= ',';
						}
					}
					$json_output .= ']';

					// Establecer el tipo de contenido como JSON
					header('Content-Type: application/json');

					// Imprimir la salida en formato JSON
					echo $json_output;
				} else {
					// Si hubo algún error o no se encontró ningún archivo
					echo '{"error": "No se encontraron archivos o hubo un error en la ejecución."}';
				}
            }
        }

		public function cierraconecciones_get(){
            $this->load->database();
            $query = "
                SELECT pg_terminate_backend(pid)
                FROM pg_stat_activity
                WHERE datname = 'claper'
                AND pid <> pg_backend_pid()
                AND 
				(
					state = 'idle' or 
					now() - backend_start > interval '5 minutes'
				)
            ";
            
            $this->db->query($query);
            
            $this->db->close();
        }
		
		public function titulos_get($base, $titulo){
            $this->load->database();
            $query = "
                select 
                    sistema, 
                    articulo,
                    case when url->0->>'u' is not null then url->0->>'u' else '' end url1,
                    case when url->0->>'y' is not null then url->0->>'y' else '' end tipo1,
                    case when url->1->>'u' is not null then url->1->>'u' else '' end url2,
                    case when url->1->>'y' is not null then url->1->>'y' else '' end tipo2
                    from article where slug(articulo) like '%'||'".$titulo."'||'%' and sistema ~ '^".$base."' order by articulo
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
		
		public function solicitudes_get($anio){
            $this->load->database();
            
            $query = "
                with solicitudes as(
                select * from
                dblink('dbname=biblat user=postgres'::text, 'select database, sistema, nombre, email, instituto, telefono, datetime from \"logSolicitudDocumento\" where extract(year from datetime) = ".$anio."'::text)
                a(
                  database integer,
                  sistema character varying,
                  nombre character varying,
                  email character varying,
                  instituto character varying,
                  telefono character varying,
                  datetime timestamp
                )
                )
                select
                case when sol.database = 0 then 'CLASE' else 'PERIODICA' end as base,
                sol.sistema,
                sol.nombre,
                sol.email as correo,
                sol.instituto as institucion,
                sol.telefono,
                sol.datetime::date as fecha,
                a.articulo,
                a.revista,
                a.\"anioRevista\" as anio,
                a.\"descripcionBibliografica\"->>'a' as vol,
                a.\"descripcionBibliografica\"->>'b' as num,
                a.\"descripcionBibliografica\"->>'e' as pags,
                string_agg(DISTINCT au.nombre, '; ' ORDER BY au.nombre) AS autores

                from solicitudes sol
                inner join
                article a
                on a.sistema = (case when sol.database = 0 then 'CLA' else 'PER' end) || '01' || sol.sistema
                left join
                author au
                on a.sistema = au.sistema

                GROUP BY
                sol.database,
                sol.sistema,
                sol.nombre,
                sol.email,
                sol.instituto,
                sol.telefono,
                sol.datetime,
                a.articulo,
                a.revista,
                a.\"anioRevista\",
                a.\"descripcionBibliografica\"->>'a',
                a.\"descripcionBibliografica\"->>'b',
                a.\"descripcionBibliografica\"->>'e'

                order by sol.datetime desc
            ";
            
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);
        }
		
		public function urloai_review_get(){
            $data = array();
            $this->load->database();
            
            $url = $_GET['url'];
            if (isset($_GET['anio'])){
                $anio = $_GET['anio'];
            }else{
                $anio = 'sin';
            }
            
            if ($anio == 'sin'){
                $query = "
                     select metadatos, hash
                     from metametrics 
                     where url = '".$url."'
                     and anio = ''
                 ";
            }else{
                $query = "
                            select metadatos, hash
                            from metametrics 
                            where url = '".$url."'
                            and anio = '".$anio."'
                        ";
            }
            $query = $this->db->query($query);
            $this->response($query->result_array(), 200);  
        }
		
		/*** AJUSTES PALABRAS CLAVE ***/
        
        private function catalogo_pc_buscar($vista){
            $this->load->database();

            $q = trim((string)$this->get('q'));
            $limit = (int)$this->get('limit');
            if($limit <= 0) $limit = 30;
            $limit = max(1, min($limit, 50));

            if(mb_strlen($q, 'UTF-8') < 2){
                $this->response(array(), 200);
                return;
            }

            /*
             * Prioridad:
             *   0 = coincidencia exacta
             *   1 = comienza con lo escrito
             *   2 = contiene lo escrito
             * Dentro de cada grupo: mayor frecuencia primero.
             *
             * LOWER se mantiene indexable mediante pg_trgm/lower(valor). Si más
             * adelante necesita búsqueda sin acentos, conviene una columna normalizada
             * indexada en lugar de envolver la columna con unaccent() en cada consulta.
             */
            $sql = "
                SELECT valor, num
                FROM {$vista}
                WHERE lower(valor) LIKE '%' || lower(?) || '%'
                ORDER BY
                    CASE
                        WHEN lower(valor) = lower(?) THEN 0
                        WHEN lower(valor) LIKE lower(?) || '%' THEN 1
                        ELSE 2
                    END,
                    num DESC NULLS LAST,
                    valor ASC
                LIMIT {$limit}
            ";

            $query = $this->db->query($sql, array($q, $q, $q));
            $this->response($query->result_array(), 200);
        }

        private function catalogo_pc_resolver($vista){
            $this->load->database();

            $raw = $this->input->post('terminos');
            $terminos = is_array($raw) ? $raw : json_decode((string)$raw, true);
            if(!is_array($terminos)) $terminos = array();

            $limpios = array();
            $vistos = array();
            foreach($terminos as $t){
                if(!is_scalar($t)) continue;
                $t = trim((string)$t);
                if($t === '') continue;
                $k = mb_strtolower($t, 'UTF-8');
                if(isset($vistos[$k])) continue;
                $vistos[$k] = true;
                $limpios[] = $t;
                if(count($limpios) >= 250) break;
            }

            if(count($limpios) === 0){
                $this->response(array(), 200);
                return;
            }

            $placeholders = implode(',', array_fill(0, count($limpios), 'lower(?)'));
            $sql = "
                SELECT valor, num
                FROM {$vista}
                WHERE lower(valor) IN ({$placeholders})
                ORDER BY num DESC NULLS LAST, valor ASC
            ";
            $query = $this->db->query($sql, $limpios);
            $this->response($query->result_array(), 200);
        }

        private function catalogo_pc_pagina($vista){
            $this->load->database();

            $offset = max(0, (int)$this->get('offset'));
            $limit = (int)$this->get('limit');
            if($limit <= 0) $limit = 10000;
            $limit = max(1000, min($limit, 20000));

            $sql = "
                SELECT valor, num
                FROM {$vista}
                ORDER BY valor ASC
                LIMIT {$limit} OFFSET {$offset}
            ";
            $query = $this->db->query($sql);
            $this->response($query->result_array(), 200);
        }

        public function palabras_buscar_get(){
            $this->catalogo_pc_buscar('vpalabrasclave');
        }

        public function keywords_buscar_get(){
            $this->catalogo_pc_buscar('vkeywords');
        }

        public function palabras_resolver_post(){
            $this->catalogo_pc_resolver('vpalabrasclave');
        }

        public function keywords_resolver_post(){
            $this->catalogo_pc_resolver('vkeywords');
        }

        public function palabras_pagina_get(){
            $this->catalogo_pc_pagina('vpalabrasclave');
        }

        public function keywords_pagina_get(){
            $this->catalogo_pc_pagina('vkeywords');
        }
        
        public function palabras_ia_sistemas_post(){
            $this->load->database();

            if(!$this->session->userdata('usu_base')){
                $this->response(array(), 401);
                return;
            }

            $raw = $this->input->post('sistemas');
            $sistemas = is_array($raw) ? $raw : json_decode((string)$raw, true);
            if(!is_array($sistemas)) $sistemas = array();

            $limpios = array();
            $vistos = array();
            foreach($sistemas as $sistema){
                if(!is_scalar($sistema)) continue;
                $sistema = trim((string)$sistema);
                if($sistema === '' || isset($vistos[$sistema])) continue;
                $vistos[$sistema] = true;
                $limpios[] = $sistema;
                if(count($limpios) >= 20000) break;
            }

            if(count($limpios) === 0){
                $this->response(array(), 200);
                return;
            }

            $salida = array();
            $salida_vista = array();

            /*
             * Se consulta por bloques para no construir una sentencia gigantesca si
             * un Administrador tiene miles de artículos en su listado.
             *
             * [] cuenta como "generado": el proceso pudo terminar sin encontrar una
             * coincidencia utilizable. Sólo se excluyen NULL/vacío/SIN RESULTADO.
             */
            foreach(array_chunk($limpios, 1500) as $bloque){
                $placeholders = implode(',', array_fill(0, count($bloque), '?'));
                $sql = '
                    SELECT DISTINCT sistema
                    FROM claper_kw_fdw."genera_pc_tmp"
                    WHERE sistema IN ('.$placeholders.')
                      AND (
                            ("biblat_exactas" IS NOT NULL
                             AND lower(btrim("biblat_exactas"::text)) NOT IN (\'\', \'null\', \'"sin resultado"\', \'sin resultado\'))
                         OR ("biblat_sugerencias" IS NOT NULL
                             AND lower(btrim("biblat_sugerencias"::text)) NOT IN (\'\', \'null\', \'"sin resultado"\', \'sin resultado\'))
                         OR ("biblat_exactas_en" IS NOT NULL
                             AND lower(btrim("biblat_exactas_en"::text)) NOT IN (\'\', \'null\', \'"sin resultado"\', \'sin resultado\'))
                         OR ("biblat_sugerencias_en" IS NOT NULL
                             AND lower(btrim("biblat_sugerencias_en"::text)) NOT IN (\'\', \'null\', \'"sin resultado"\', \'sin resultado\'))
                      )
                ';

                $query = $this->db->query($sql, $bloque);
                foreach($query->result_array() as $row){
                    $sistema = isset($row['sistema']) ? (string)$row['sistema'] : '';
                    if($sistema !== '' && !isset($salida_vista[$sistema])){
                        $salida_vista[$sistema] = true;
                        $salida[] = array('sistema' => $sistema);
                    }
                }
            }

            $this->response($salida, 200);
        }
		
		/*
        * ============================================================
        * CORRECCIONES - Métodos para Datos.php
        * ============================================================
        */

       private function correccion_json_decode($valor, $defecto = array()){
           if(is_array($valor)){
               return $valor;
           }

           if($valor === null || $valor === ''){
               return $defecto;
           }

           $r = json_decode($valor, true);
           return (json_last_error() === JSON_ERROR_NONE && is_array($r))
               ? $r
               : $defecto;
       }

       private function correccion_idioma_nombre($codigo){
           $mapa = array(
               'spa' => 'Español',
               'eng' => 'Inglés',
               'por' => 'Portugués',
               'fre' => 'Francés',
               'fra' => 'Francés',
               'ita' => 'Italiano',
               'ger' => 'Alemán',
               'deu' => 'Alemán',
               'rus' => 'Ruso'
           );

           $codigo = strtolower(trim((string)$codigo));
           return isset($mapa[$codigo]) ? $mapa[$codigo] : $codigo;
       }

       public function correcciones_buscar_get(){
           $usuario = trim((string)$this->session->userdata('usu_base'));
           if($usuario === ''){
               $this->response(array('resp'=>'session'), 401);
               return;
           }

           $tipo = strtolower(trim((string)$this->get('tipo')));
           $q = trim((string)$this->get('q'));

           if(!in_array($tipo, array('sistema','titulo'), true)){
               $this->response(array(
                   'resp'=>'error',
                   'mensaje'=>'Tipo de búsqueda no válido.'
               ), 400);
               return;
           }

           if($q === '' || mb_strlen($q, 'UTF-8') < 2){
               $this->response(array(), 200);
               return;
           }

           $db = $this->load->database('prueba', TRUE);

           $select = '
               SELECT
                   a.sistema,
                   a.articulo,
                   a.revista,
                   a.issn,
                   a.doi,
                   a."anioRevista",
                   COALESCE(a."descripcionBibliografica"->>\'a\', \'\') AS volumen,
                   COALESCE(a."descripcionBibliografica"->>\'b\', \'\') AS numero,
                   COALESCE(a."descripcionBibliografica"->>\'e\', \'\') AS paginas,
                   a.estatus,
                   a."estatusPC"
               FROM article a
           ';

           if($tipo === 'sistema'){
               $sql = $select . '
                   WHERE UPPER(a.sistema) = UPPER(?)
                      OR UPPER(a.sistema) LIKE UPPER(?)
                   ORDER BY
                       CASE WHEN UPPER(a.sistema) = UPPER(?) THEN 0 ELSE 1 END,
                       a.sistema
                   LIMIT 100
               ';

               $query = $db->query($sql, array($q, $q.'%', $q));
           }else{
               $sql = $select . '
                   WHERE slug(COALESCE(a.articulo, \'\'))
                         LIKE \'%\' || slug(?) || \'%\'
                   ORDER BY
                       CASE
                           WHEN LOWER(COALESCE(a.articulo, \'\')) = LOWER(?)
                           THEN 0 ELSE 1
                       END,
                       a.articulo,
                       a.sistema
                   LIMIT 100
               ';

               $query = $db->query($sql, array($q, $q));
           }

           $this->response($query->result_array(), 200);
       }

       public function correccion_get($sistema){
           $usuario = trim((string)$this->session->userdata('usu_base'));
           if($usuario === ''){
               $this->response(array('resp'=>'session'), 401);
               return;
           }

           $sistema = trim((string)$sistema);
           if($sistema === ''){
               $this->response(array(
                   'resp'=>'error',
                   'mensaje'=>'Falta el número de sistema.'
               ), 400);
               return;
           }

           $db = $this->load->database('prueba', TRUE);

           $q = $db->query(
               'SELECT * FROM article WHERE sistema = ? LIMIT 1',
               array($sistema)
           );

           if(!$q || $q->num_rows() === 0){
               $this->response(array(
                   'resp'=>'error',
                   'mensaje'=>'No se encontró el artículo.'
               ), 404);
               return;
           }

           $a = $q->row_array();

           /*
            * Desarmamos TODOS los JSON conocidos de article.
            * El navegador recibe campos entendibles, nunca JSON.
            */
           $desc = $this->correccion_json_decode(
               isset($a['descripcionBibliografica'])
                   ? $a['descripcionBibliografica']
                   : null,
               array()
           );

           $titulos = $this->correccion_json_decode(
               isset($a['articuloIdiomas']) ? $a['articuloIdiomas'] : null,
               array()
           );

           $resumen = $this->correccion_json_decode(
               isset($a['resumen']) ? $a['resumen'] : null,
               array()
           );

           $documento = $this->correccion_json_decode(
               isset($a['documento']) ? $a['documento'] : null,
               array()
           );

           $disciplinas = $this->correccion_json_decode(
               isset($a['disciplinas']) ? $a['disciplinas'] : null,
               array()
           );

           $subdisciplinas = $this->correccion_json_decode(
               isset($a['subdisciplinas']) ? $a['subdisciplinas'] : null,
               array()
           );

           $palabras = $this->correccion_json_decode(
               isset($a['palabraClave']) ? $a['palabraClave'] : null,
               array()
           );

           $keywords = $this->correccion_json_decode(
               isset($a['keyword']) ? $a['keyword'] : null,
               array()
           );

           $urlsRaw = $this->correccion_json_decode(
               isset($a['url']) ? $a['url'] : null,
               array()
           );

           $titulosOut = array();
           foreach($titulos as $r){
               if(!is_array($r)) continue;

               $titulosOut[] = array(
                   'titulo' => isset($r['a']) ? $r['a'] : '',
                   'idioma' => isset($r['y'])
                       ? $this->correccion_idioma_nombre($r['y'])
                       : ''
               );
           }

           $urls = array();
           foreach($urlsRaw as $r){
               if(!is_array($r)) continue;

               $urls[] = array(
                   'url' => isset($r['u']) ? $r['u'] : '',
                   'tipo' => isset($r['y']) ? $r['y'] : ''
               );
           }

           /*
            * Los escalares de control se devuelven para consulta, pero el endpoint
            * de guardado NO permitirá modificarlos.
            */
           $article = array(
               'sistema' => $a['sistema'],
               'revista' => $a['revista'],
               'articulo' => $a['articulo'],
               'issn' => $a['issn'],
               'doi' => $a['doi'],
               'paisRevista' => $a['paisRevista'],
               'fechaIngreso' => $a['fechaIngreso'],
               'idioma' => $a['idioma'],
               'ciudadEditora' => $a['ciudadEditora'],
               'institucionEditora' => $a['institucionEditora'],
               'anioRevista' => $a['anioRevista'],
               'notaGeneral' => $a['notaGeneral'],
               'idiomaResumen' => $a['idiomaResumen'],
               'disciplinaRevista' => $a['disciplinaRevista'],
               'sistemaErrata' => $a['sistemaErrata'],
               'scieloid' => $a['scieloid'],
               'DSpace' => $a['DSpace'],

               'estatus' => $a['estatus'],
               'asignado' => $a['asignado'],
               'fechaAsignado' => $a['fechaAsignado'],
               'estatusPC' => $a['estatusPC'],
               'asignadoPC' => $a['asignadoPC'],
               'fechaAsignadoPC' => $a['fechaAsignadoPC'],
               'fechaActualizado' => $a['fechaActualizado'],

               /*
                * descripcionBibliografica
                * a = volumen
                * b = número
                * c = mes
                * d = parte
                * e = páginas
                */
               'volumen' => isset($desc['a']) ? $desc['a'] : '',
               'numero' => isset($desc['b']) ? $desc['b'] : '',
               'mes' => isset($desc['c']) ? $desc['c'] : '',
               'parte' => isset($desc['d']) ? $desc['d'] : '',
               'paginas' => isset($desc['e']) ? $desc['e'] : '',

               /* documento->a */
               'tipoDocumento' => isset($documento['a'])
                   ? $documento['a']
                   : '',

               /* resumen */
               'resumenEspanol' => isset($resumen['a'])
                   ? $resumen['a']
                   : '',
               'resumenIngles' => isset($resumen['i'])
                   ? $resumen['i']
                   : '',
               'resumenPortugues' => isset($resumen['p'])
                   ? $resumen['p']
                   : '',
               'resumenOtro' => isset($resumen['o'])
                   ? $resumen['o']
                   : '',

               'titulosTraducidos' => $titulosOut,
               'disciplinas' => array_values($disciplinas),
               'subdisciplinas' => array_values($subdisciplinas),
               'palabrasClave' => array_values($palabras),
               'keywords' => array_values($keywords),
               'urls' => $urls
           );

           $qIns = $db->query(
               'SELECT sistema,id,institucion,dependencia,ciudad,pais,0 AS corporativo
                FROM institution
                WHERE sistema = ?
                ORDER BY id',
               array($sistema)
           );

           $qCorp = $db->query(
               'SELECT sistema,id,institucion,dependencia,\'\' AS ciudad,pais,1 AS corporativo
                FROM author_coorp
                WHERE sistema = ?
                ORDER BY id',
               array($sistema)
           );

           $qAut = $db->query(
               'SELECT sistema,id,nombre,email,"institucionId",orcid
                FROM author
                WHERE sistema = ?
                ORDER BY id',
               array($sistema)
           );

           $corporativos = $qCorp ? $qCorp->result_array() : array();
           $esCorporativo = count($corporativos) > 0;

           $this->response(array(
               'resp'=>'success',
               'article'=>$article,
               'instituciones'=>$esCorporativo
                   ? $corporativos
                   : ($qIns ? $qIns->result_array() : array()),
               'autores'=>$qAut ? $qAut->result_array() : array(),
               'corporativo'=>$esCorporativo ? 1 : 0
           ), 200);
       }

		public function totales_biblat_get(){
            $this->cors_portatil_catalogo();

            $this->load->database();

            $query = "
                WITH
                revistas_clase AS (
                    SELECT DISTINCT slug(revista) AS revista
                    FROM article
                    WHERE
                        (estatus <> 'B' OR estatus IS NULL)
                        AND sistema LIKE 'CLA%'
                ),

                revistas_periodica AS (
                    SELECT DISTINCT slug(revista) AS revista
                    FROM article
                    WHERE
                        (estatus <> 'B' OR estatus IS NULL)
                        AND sistema LIKE 'PER%'
                ),

                articulos AS (
                    SELECT
                        COUNT(*) FILTER (
                            WHERE sistema LIKE 'CLA%'
                        ) AS articulos_clase,

                        COUNT(*) FILTER (
                            WHERE sistema LIKE 'PER%'
                        ) AS articulos_periodica,

                        COUNT(*) FILTER (
                            WHERE
                                sistema LIKE 'CLA%'
                                AND url IS NOT NULL
                                AND url::text <> '[]'
                        ) AS texto_completo_clase,

                        COUNT(*) FILTER (
                            WHERE
                                sistema LIKE 'PER%'
                                AND url IS NOT NULL
                                AND url::text <> '[]'
                        ) AS texto_completo_periodica

                    FROM article

                    WHERE
                        (estatus <> 'B' OR estatus IS NULL)
                        AND (
                            sistema LIKE 'CLA%'
                            OR sistema LIKE 'PER%'
                        )
                )

                SELECT
                    (
                        SELECT COUNT(*)
                        FROM revistas_clase
                    ) AS revistas_clase,

                    (
                        SELECT COUNT(*)
                        FROM revistas_periodica
                    ) AS revistas_periodica,

                    (
                        SELECT COUNT(*)
                        FROM (
                            SELECT revista
                            FROM revistas_clase

                            UNION

                            SELECT revista
                            FROM revistas_periodica
                        ) revistas
                    ) AS revistas_total,

                    articulos_clase,

                    articulos_periodica,

                    articulos_clase + articulos_periodica
                        AS articulos_total,

                    texto_completo_clase,

                    texto_completo_periodica,

                    texto_completo_clase + texto_completo_periodica
                        AS texto_completo_total

                FROM articulos
            ";

            $query = $this->db->query($query);

            $this->response($query->result_array(), 200);
        }
		
		/* ============================================================
         * AVANCE DE PALABRAS CLAVE RETROACTIVAS
         *
         * /datos/avance_pc_retro/2026      -> resumen anual por analista
         * /datos/avance_pc_retro/2026/11   -> noviembre de 2026
         *
         * Fecha original: primer "Completado" normal registrado;
         * en ausencia de este movimiento, primer catalogador humano
         * de registros históricos o terminados (estimación).
         * Fecha de producción PC: primer "Completado PC" en bitácora.
         * Un sistema aparece sólo una vez, aunque se reabra después.
         * ============================================================ */
        public function avance_pc_retro_get($anio=null, $mes=null){
            $this->load->database();

            $anio = ($anio === null) ? (int)date('Y') : (int)$anio;
            $mes = ($mes === null || $mes === '') ? null : (int)$mes;

            if ($anio < 2019 || $anio > 2100 || ($mes !== null && ($mes < 1 || $mes > 12))) {
                $this->response(array('mensaje'=>'Periodo no válido'), 400);
                return;
            }

            if ($mes === null) {
                $inicio = sprintf('%04d-01-01', $anio);
                $fin = sprintf('%04d-01-01', $anio + 1);
            } else {
                $inicio = sprintf('%04d-%02d-01', $anio, $mes);
                $fin = date('Y-m-d', strtotime($inicio . ' +1 month'));
            }

            $sql = <<<'SQL'
                WITH primer_cierre_pc AS (
                    SELECT DISTINCT ON (b.sistema)
                        b.sistema,
                        CASE
                            WHEN UPPER(BTRIM(b.usuario)) = 'JAVIER' THEN 'VJAVIER'
                            ELSE UPPER(BTRIM(b.usuario))
                        END AS analista,
                        b.fecha AS fecha_pc
                    FROM bitacora b
                    WHERE b.movimiento = 'Completado PC'
                      AND b.usuario IS NOT NULL
                      AND BTRIM(b.usuario) <> ''
                    ORDER BY b.sistema, b.fecha ASC, b.usuario ASC
                ),
                pc_periodo AS (
                    SELECT sistema, analista, fecha_pc
                    FROM primer_cierre_pc
                    WHERE fecha_pc >= ?::date
                      AND fecha_pc < ?::date
                ),
                candidatos AS (
                    SELECT
                        p.sistema,
                        p.analista,
                        p.fecha_pc,
                        original.fecha AS fecha_original,
                        humano.fecha AS fecha_primera_humana,
                        a.estatus,
                        a.asignado
                    FROM pc_periodo p
                    INNER JOIN article a ON a.sistema = p.sistema
                    LEFT JOIN LATERAL (
                        SELECT MIN(b.fecha) AS fecha
                        FROM bitacora b
                        WHERE b.sistema = p.sistema
                          AND b.movimiento = 'Completado'
                    ) original ON TRUE
                    LEFT JOIN LATERAL (
                        SELECT c.fecha
                        FROM catalogador c
                        WHERE c.sistema = p.sistema
                          AND c.nombre NOT IN ('OJS', 'SciELO', 'EDITOR')
                        ORDER BY c.id ASC
                        LIMIT 1
                    ) humano ON TRUE
                    WHERE (a.sistema LIKE 'CLA%' OR a.sistema LIKE 'PER%')
                ),
                retroactivos AS (
                    SELECT *
                    FROM candidatos
                    WHERE analista NOT IN ('OJS', 'SciELO', 'EDITOR')
                      AND (
                          /* Cierre original documentado antes del corte. */
                          fecha_original < DATE '2026-11-01'
                          OR (
                              /* Registros antiguos sin evento explícito:
                                 fecha del primer humano como estimación. */
                              fecha_original IS NULL
                              AND fecha_primera_humana < DATE '2026-11-01'
                              AND (
                                  (estatus IS NULL AND asignado IS NULL)
                                  OR estatus = 'C'
                              )
                          )
                      )
                )
                SELECT
                    analista,
                    COUNT(*) FILTER (WHERE sistema LIKE 'CLA%') AS clase,
                    COUNT(*) FILTER (WHERE sistema LIKE 'PER%') AS periodica,
                    COUNT(*) AS total,
                    COUNT(*) FILTER (WHERE fecha_original IS NULL) AS aproximados
                FROM retroactivos
                GROUP BY analista
                ORDER BY analista
SQL;

            $query = $this->db->query($sql, array($inicio, $fin));
            $this->response($query->result_array(), 200);
        }
		
		public function totales_analizados_get($anio = null, $mes = null)
        {
            $this->cors_portatil_catalogo();

            $this->load->database();

            /* =================================================
               VALIDAR PERIODO
               ================================================= */

            if (
                !ctype_digit((string) $anio) ||
                !ctype_digit((string) $mes)
            ) {
                $this->response(
                    array('error' => 'Periodo incorrecto'),
                    400
                );
                return;
            }

            $anio = (int) $anio;
            $mes  = (int) $mes;

            if (
                $anio < 1900 ||
                $anio > (int) date('Y') ||
                $mes < 1 ||
                $mes > 12
            ) {
                $this->response(
                    array('error' => 'Periodo incorrecto'),
                    400
                );
                return;
            }

            /* =================================================
               DETERMINAR FECHA LIMITE EXCLUSIVA
               ================================================= */

            $fecha = new DateTime(
                sprintf('%04d-%02d-01', $anio, $mes)
            );

            $mesActual = new DateTime(
                'first day of this month midnight'
            );

            if ($fecha > $mesActual) {
                $this->response(
                    array('error' => 'No se permiten meses futuros'),
                    400
                );
                return;
            }

            $fecha->modify('+1 month');

            $fechaLimite = $fecha->format('Y-m-d');

            /* =================================================
               CONSULTA DE ESTADISTICAS
               ================================================= */

            $query = <<<'SQL'

                WITH parametros AS (
                    SELECT CAST(? AS date) AS fecha_limite
                ),

                /* =============================================
                   1. PRIMER COMPLETADO EN BITACORA
                   ============================================= */

                completados AS MATERIALIZED (
                    SELECT
                        sistema,
                        MIN(fecha) AS fecha_completado
                    FROM bitacora
                    WHERE movimiento = 'Completado'
                    GROUP BY sistema
                ),

                /* =============================================
                   2. IDENTIFICAR REGISTROS COSECHADOS
                   ============================================= */

                cosechados AS MATERIALIZED (
                    SELECT sistema
                    FROM catalogador
                    WHERE id = 1
                      AND nombre IN (
                          'OJS',
                          'SciELO',
                          'EDITOR'
                      )
                ),

                /* =============================================
                   3. PRIMEROS MOVIMIENTOS HUMANOS

                   Utiliza idx_catalogador_humano_inicial
                   ============================================= */

                primeros AS MATERIALIZED (
                    SELECT DISTINCT ON (c.sistema)
                        c.sistema,
                        c.fecha

                    FROM catalogador c

                    WHERE c.id <= 1
                      AND c.nombre NOT IN (
                          'OJS',
                          'SciELO',
                          'EDITOR'
                      )

                    ORDER BY
                        c.sistema,
                        c.id
                ),

                /* =============================================
                   4. ARTICULOS CANDIDATOS

                   - Historicos reales de ALEPH
                   - Completados
                   - Completados anteriormente y reabiertos
                   ============================================= */

                candidatos AS MATERIALIZED (
                    SELECT
                        a.sistema,
                        a.revista,
                        LEFT(a.sistema, 3) AS base,
                        a.estatus,
                        a.asignado,
                        a."fechaIngreso",

                        (
                            a.url IS NOT NULL
                            AND a.url::text <> '[]'
                        ) AS texto_completo,

                        b.fecha_completado,

                        /* Identificar historicos de ALEPH */

                        (
                            a.estatus IS NULL
                            AND a.asignado IS NULL
                            AND o.sistema IS NULL
                        ) AS es_historico

                    FROM article a

                    LEFT JOIN completados b
                        ON b.sistema = a.sistema

                    LEFT JOIN cosechados o
                        ON o.sistema = a.sistema

                    WHERE a.estatus IS DISTINCT FROM 'B'

                      /* Unicamente CLASE y PERIODICA */

                      AND (
                          a.sistema LIKE 'CLA%'
                          OR a.sistema LIKE 'PER%'
                      )

                      /* Excluir historicos con DSpace FALSE */

                      AND NOT (
                          a.estatus IS NULL
                          AND a.asignado IS NULL
                          AND o.sistema IS NULL
                          AND a."DSpace" IS FALSE
                      )

                      /* Incluir exclusivamente registros analizados */

                      AND (

                          /* Historicos que no provienen de cosecha */

                          (
                              a.estatus IS NULL
                              AND a.asignado IS NULL
                              AND o.sistema IS NULL
                          )

                          OR

                          /* Registros actualmente completados */

                          a.estatus = 'C'

                          OR

                          /* Registros completados anteriormente */

                          b.fecha_completado IS NOT NULL
                      )
                ),

                /* =============================================
                   5. HISTORICOS DE ALEPH
                   ============================================= */

                historicos AS MATERIALIZED (
                    SELECT
                        a.sistema,
                        a.revista,
                        a.base,
                        a.texto_completo,
                        a."fechaIngreso",

                        p.sistema AS sistema_inicial,
                        p.fecha AS fecha_inicial

                    FROM candidatos a

                    LEFT JOIN primeros p
                        ON p.sistema = a.sistema

                    WHERE a.es_historico
                ),

                /* =============================================
                   6. HISTORICOS SIN MOVIMIENTO HUMANO INICIAL

                   Se conservan aunque no exista catalogador
                   ============================================= */

                historicos_faltantes AS MATERIALIZED (
                    SELECT *
                    FROM historicos
                    WHERE sistema_inicial IS NULL
                ),

                /* =============================================
                   7. COMPLETADOS SIN MOVIMIENTO EN BITACORA
                   ============================================= */

                completados_faltantes AS MATERIALIZED (
                    SELECT
                        sistema,
                        revista,
                        base,
                        asignado,
                        texto_completo

                    FROM candidatos

                    WHERE estatus = 'C'
                      AND fecha_completado IS NULL
                ),

                /* =============================================
                   8. UNIFICAR TODOS LOS REGISTROS ANALIZADOS
                   ============================================= */

                registros AS (

                    /* -----------------------------------------
                       8.1 Historicos con movimiento humano inicial
                       ----------------------------------------- */

                    SELECT
                        h.sistema,
                        h.revista,
                        h.base,
                        h.texto_completo,

                        COALESCE(
                            h.fecha_inicial,
                            h."fechaIngreso"
                        ) AS fecha_analizado,

                        TRUE AS historico

                    FROM historicos h

                    WHERE h.sistema_inicial IS NOT NULL

                    UNION ALL

                    /* -----------------------------------------
                       8.2 Historicos sin movimiento humano inicial

                       Si no existe otro movimiento humano,
                       utilizar fechaIngreso.

                       Si tampoco existe fechaIngreso,
                       conservar como historico sin fecha.
                       ----------------------------------------- */

                    SELECT
                        h.sistema,
                        h.revista,
                        h.base,
                        h.texto_completo,

                        COALESCE(
                            c.fecha,
                            h."fechaIngreso"
                        ) AS fecha_analizado,

                        TRUE AS historico

                    FROM historicos_faltantes h

                    LEFT JOIN LATERAL (
                        SELECT c.fecha

                        FROM catalogador c

                        WHERE c.sistema = h.sistema

                          AND c.nombre NOT IN (
                              'OJS',
                              'SciELO',
                              'EDITOR'
                          )

                        ORDER BY c.id

                        LIMIT 1
                    ) c ON TRUE

                    UNION ALL

                    /* -----------------------------------------
                       8.3 Completados con movimiento en bitacora

                       Incluye registros que actualmente
                       puedan encontrarse reabiertos.
                       ----------------------------------------- */

                    SELECT
                        a.sistema,
                        a.revista,
                        a.base,
                        a.texto_completo,

                        a.fecha_completado AS fecha_analizado,

                        FALSE AS historico

                    FROM candidatos a

                    WHERE a.fecha_completado IS NOT NULL
                      AND NOT a.es_historico

                    UNION ALL

                    /* -----------------------------------------
                       8.4 Completados sin movimiento en bitacora

                       Utilizar el ultimo movimiento del
                       analista asignado.
                       ----------------------------------------- */

                    SELECT
                        a.sistema,
                        a.revista,
                        a.base,
                        a.texto_completo,

                        c.fecha AS fecha_analizado,

                        FALSE AS historico

                    FROM completados_faltantes a

                    INNER JOIN LATERAL (
                        SELECT c.fecha

                        FROM catalogador c

                        WHERE c.sistema = a.sistema
                          AND c.nombre = a.asignado

                          AND c.nombre NOT IN (
                              'OJS',
                              'SciELO',
                              'EDITOR'
                          )

                        ORDER BY
                            c.fecha DESC,
                            c.id DESC

                        LIMIT 1
                    ) c ON TRUE
                ),

                /* =============================================
                   9. APLICAR FECHA DE CORTE

                   Agrupar por revista antes de ejecutar slug()
                   ============================================= */

                por_revista AS (
                    SELECT
                        r.base,
                        r.revista,

                        COUNT(*) AS articulos,

                        COUNT(*) FILTER (
                            WHERE r.texto_completo
                        ) AS texto_completo,

                        COUNT(*) FILTER (
                            WHERE r.historico
                              AND r.fecha_analizado IS NULL
                        ) AS historicos_sin_fecha

                    FROM registros r

                    CROSS JOIN parametros p

                    WHERE (

                        /* Registros anteriores a la fecha limite */

                        r.fecha_analizado < p.fecha_limite

                        OR

                        /* Conservar historicos sin fecha */

                        (
                            r.historico
                            AND r.fecha_analizado IS NULL
                        )
                    )

                    GROUP BY
                        r.base,
                        r.revista
                ),

                /* =============================================
                   10. NORMALIZAR TITULOS DE REVISTAS
                   ============================================= */

                revistas_normalizadas AS MATERIALIZED (
                    SELECT
                        base,
                        slug(revista) AS revista,
                        articulos,
                        texto_completo,
                        historicos_sin_fecha

                    FROM por_revista
                )

                /* =============================================
                   11. TOTALES GENERALES
                   ============================================= */

                SELECT

                    /* REVISTAS */

                    COUNT(DISTINCT revista)
                        FILTER (
                            WHERE base = 'CLA'
                        ) AS revistas_clase,

                    COUNT(DISTINCT revista)
                        FILTER (
                            WHERE base = 'PER'
                        ) AS revistas_periodica,

                    COUNT(DISTINCT revista)
                        AS revistas_total,


                    /* ARTICULOS */

                    COALESCE(
                        SUM(articulos)
                        FILTER (
                            WHERE base = 'CLA'
                        ),
                        0
                    ) AS articulos_clase,

                    COALESCE(
                        SUM(articulos)
                        FILTER (
                            WHERE base = 'PER'
                        ),
                        0
                    ) AS articulos_periodica,

                    COALESCE(
                        SUM(articulos),
                        0
                    ) AS articulos_total,


                    /* ARTICULOS CON ENLACE A TEXTO COMPLETO */

                    COALESCE(
                        SUM(texto_completo)
                        FILTER (
                            WHERE base = 'CLA'
                        ),
                        0
                    ) AS texto_completo_clase,

                    COALESCE(
                        SUM(texto_completo)
                        FILTER (
                            WHERE base = 'PER'
                        ),
                        0
                    ) AS texto_completo_periodica,

                    COALESCE(
                        SUM(texto_completo),
                        0
                    ) AS texto_completo_total,


                    /* CONTROL DE HISTORICOS SIN FECHA */

                    COALESCE(
                        SUM(historicos_sin_fecha),
                        0
                    ) AS historicos_sin_fecha

                FROM revistas_normalizadas

        SQL;

            /* =================================================
               EJECUTAR CONSULTA
               ================================================= */

            $resultado = $this->db->query(
                $query,
                array($fechaLimite)
            );

            if (!$resultado) {

                $this->response(
                    array(
                        'error' => 'No fue posible obtener las estadísticas'
                    ),
                    500
                );

                return;
            }

            $this->response(
                $resultado->result_array(),
                200
            );
        }
}