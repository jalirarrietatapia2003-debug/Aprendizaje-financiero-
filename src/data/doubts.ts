import { DoubtCategory, FinancialDoubt } from "../types/finance";

export const DOUBT_CATEGORY_LABELS: Record<DoubtCategory, string> = {
  proteccion: "Protección y Quejas",
  productos: "Bancos, Fiducia y Bolsa",
  laboral: "AFP y Cesantías",
  economia: "Tasas e Indicadores",
};

export const DOUBTS: FinancialDoubt[] = [
  {
    id: "d_banco_fiducia",
    cat: "productos",
    title: "¿Qué diferencia hay entre un banco y una fiduciaria?",
    keywords: [
      "banco",
      "fiduciaria",
      "fiducia",
      "diferencia",
      "patrimonio autonomo",
      "fogafin",
      "sobre planos",
      "fic",
    ],
    directAnswer:
      "El banco capta tu dinero para prestarlo a terceros y responde como deudor con cobertura Fogafín. La fiduciaria NO mezcla tu dinero con el suyo: administra tus recursos por separado (patrimonio autónomo o FIC) según un encargo específico, pero sin seguro Fogafín.",
    example:
      "En un banco metes $10 millones en un CDT y el banco se compromete a devolvértelos con un interés pactado. En una fiduciaria, entregas tu cuota inicial para un apartamento sobre planos o inviertes en un FIC: la fiduciaria solo invierte o entrega esa plata si se cumplen las reglas del contrato.",
    entity:
      "Bancos comerciales vs. Sociedades Fiduciarias (ambas vigiladas por la SFC).",
    microCheck: {
      q: "Si una constructora quiebra antes de empezar la obra pero tu cuota inicial estaba en una fiducia inmobiliaria, ¿qué protege tu dinero?",
      options: [
        "Que estaba en un patrimonio autónomo separado de las deudas de la constructora",
        "Que todas las fiduciarias tienen seguro de Fogafín por $50 millones",
        "Que el BanRep imprime el dinero perdido",
      ],
      answer: 0,
      explanation:
        "El patrimonio autónomo aísla el dinero del proyecto respecto al patrimonio y acreedores de la constructora.",
    },
  },
  {
    id: "d_sfc_queja",
    cat: "proteccion",
    title:
      "¿Para qué sirve la Superintendencia Financiera si un banco me cobra algo raro?",
    keywords: [
      "queja",
      "reclamo",
      "cobro",
      "raro",
      "indebido",
      "seguro",
      "superintendencia",
      "sfc",
      "defensor",
      "abuso",
    ],
    directAnswer:
      "La SFC vigila a las entidades financieras y protege tus derechos como consumidor. Si te cobran comisiones, cuotas o seguros que no autorizaste, primero reclamas en la entidad o ante su Defensor del Consumidor Financiero; si no resuelven bien, escalas la queja o demanda ante la SFC.",
    example:
      "Notas un descuento mensual de $28.000 por un 'seguro de asistencia' que jamás contrataste. Radicas queja escrita en el banco y ante su Defensor del Consumidor Financiero (es gratuito); si insisten sin soporte de tu autorización, presentas queja ante la SFC.",
    entity:
      "Defensor del Consumidor Financiero de la entidad y Superintendencia Financiera de Colombia (SFC).",
    microCheck: {
      q: "¿Tiene algún costo acudir al Defensor del Consumidor Financiero o presentar una queja administrativa ante la SFC?",
      options: [
        "No, es un mecanismo gratuito de protección al ciudadano",
        "Sí, cuesta el 10% del valor reclamado",
        "Solo aplica si tienes más de $50 millones en el banco",
      ],
      answer: 0,
      explanation:
        "Tanto el trámite ante el Defensor del Consumidor Financiero como las quejas ante la SFC son totalmente gratuitos.",
    },
  },
  {
    id: "d_cesantias_uso",
    cat: "laboral",
    title:
      "¿En qué puedo usar mis cesantías y qué pasa si mi jefe no las consigna?",
    keywords: [
      "cesantias",
      "usar",
      "retirar",
      "vivienda",
      "educacion",
      "desempleo",
      "jefe",
      "no consigna",
      "14 de febrero",
      "sancion",
      "intereses",
    ],
    directAnswer:
      "Las cesantías solo pueden retirarse por terminación de contrato (desempleo), vivienda (compra, mejora, construcción, liberación de hipoteca o predial) o educación superior. El empleador debe consignarlas máximo el 14 de febrero; si incumple, corre una sanción moratoria de 1 día de salario por cada día de retraso.",
    example:
      "Si terminas tu contrato laboral, presentas la carta de terminación al fondo y te entregan el saldo. Si sigues trabajando y quieres estudiar un pregrado o posgrado, el fondo gira el valor directamente a la universidad.",
    entity:
      "AFP / Fondo Nacional del Ahorro (y Ministerio del Trabajo / Juez Laboral si hay incumplimiento del empleador).",
    microCheck: {
      q: "¿Qué ocurre si un empleador olvida pagar los intereses de las cesantías (12%) hasta el 31 de enero o no consigna las cesantías el 14 de febrero?",
      options: [
        "Incumple la ley laboral y se expone a sanciones (como 1 día de salario por día de mora por no consignar cesantías)",
        "El trabajador pierde automáticamente sus cesantías de ese año",
        "El Fondo de Cesantías paga el salario del trabajador",
      ],
      answer: 0,
      explanation:
        "El artículo 99 de la Ley 50 de 1990 contempla sanción de 1 día de salario por cada día de retardo en la consignación oportuna al fondo.",
    },
  },
  {
    id: "d_banrep_tasas",
    cat: "economia",
    title:
      "¿Qué hace el Banco de la República cuando sube o baja las tasas de interés?",
    keywords: [
      "banrep",
      "banco de la republica",
      "tasas",
      "sube",
      "baja",
      "inflacion",
      "credito",
      "cdt",
      "politica monetaria",
    ],
    directAnswer:
      "Cuando la inflación está alta, el BanRep suele SUBIR su tasa de intervención para encarecer los préstamos, incentivar el ahorro y frenar el alza de precios. Cuando la inflación baja y la economía necesita impulso, suele BAJAR la tasa para abaratar el crédito y estimular el consumo e inversión.",
    example:
      "Si el BanRep sube tasas, meses después los créditos de consumo y tarjetas se vuelven más costosos, pero los CDT suelen pagar mejor rendimiento. Si las baja, refinanciar o pedir crédito se vuelve más barato.",
    entity: "Banco de la República (Junta Directiva).",
    microCheck: {
      q: "Si la inflación está desbordada y los precios suben rápido, ¿qué suele hacer el Banco de la República con su tasa de interés?",
      options: [
        "Subirla para moderar el gasto y ayudar a controlar la inflación",
        "Bajarla a cero para que la gente pida más créditos",
        "Prohibir que los bancos ofrezcan CDT",
      ],
      answer: 0,
      explanation:
        "Subir la tasa de política monetaria encarece el dinero prestado, modera la demanda y ayuda a anclar la inflación.",
    },
  },
  {
    id: "d_bvc_funciona",
    cat: "productos",
    title:
      "¿Cómo funciona la Bolsa de Valores de Colombia (BVC / nuam) para una persona común?",
    keywords: [
      "bvc",
      "bolsa",
      "nuam",
      "acciones",
      "invertir",
      "comisionista",
      "bonos",
      "dividendos",
    ],
    directAnswer:
      "La Bolsa es el mercado organizado donde se compran y venden acciones, bonos y TES. Una persona del común invierte abriendo cuenta en una Sociedad Comisionista de Bolsa (SCB) o aplicación digital aliada a una SCB vigilada por la SFC. Hoy la BVC forma parte de la integración regional nuam (Colombia, Chile y Perú).",
    example:
      "Con montos accesibles desde una app conectada a una SCB vigilada, puedes comprar acciones de empresas colombianas o internacionales listadas en el Mercado Global Colombiano (MGC) y recibir dividendos o venderlas si suben.",
    entity:
      "Bolsa de Colombia (BVC / nuam), Sociedades Comisionistas de Bolsa (SCB), SFC y AMV.",
    microCheck: {
      q: "Antes de invertir en bolsa en Colombia a través de una plataforma o asesor, ¿qué debes verificar siempre?",
      options: [
        "Que opere a través de una entidad vigilada por la SFC y asesores certificados ante el AMV",
        "Que garantice por escrito duplicar tu dinero en 30 días sin riesgo",
        "Que tenga sello de Fogafín para acciones",
      ],
      answer: 0,
      explanation:
        "Las acciones tienen riesgo de mercado (no tienen garantía fija ni Fogafín), por eso lo fundamental es usar intermediarios vigilados por la SFC y certificados por AMV.",
    },
  },
  {
    id: "d_fogafin_quiebra",
    cat: "proteccion",
    title: "¿Qué pasa con mi plata si quiebra o se liquida un banco o billetera?",
    keywords: [
      "quiebra",
      "liquidacion",
      "fogafin",
      "50 millones",
      "billetera",
      "nequi",
      "daviplata",
      "ahorros",
    ],
    directAnswer:
      "Si la entidad está inscrita en Fogafín (bancos, CF, CFC, SEDPES) y la SFC ordena su liquidación forzosa, el Seguro de Depósitos de Fogafín te devuelve automáticamente tus ahorros protegidos hasta por $50 millones por persona y por entidad.",
    example:
      "Tienes $18 millones en una billetera CFC inscrita en Fogafín y $45 millones en un banco tradicional. Si ambas entidades entraran en liquidación, Fogafín te cubre los $18 millones en la primera y los $45 millones en la segunda, porque el tope de $50M aplica por separado en cada entidad.",
    entity:
      "Fogafín (o Fogacoop si es una Cooperativa de Ahorro y Crédito inscrita).",
    microCheck: {
      q: "¿Debes pagar una mensualidad o llenar un formulario especial al abrir tu cuenta para tener el seguro de Fogafín?",
      options: [
        "No, es gratuito para el ahorrador y se activa automáticamente en entidades inscritas",
        "Sí, cuesta el 1% anual sobre tu saldo",
        "Solo aplica si lo solicitas por correo a MinHacienda",
      ],
      answer: 0,
      explanation:
        "Las entidades inscritas pagan la prima a Fogafín; para el usuario es automático y gratuito en productos amparados.",
    },
  },
  {
    id: "d_ibr_dtf",
    cat: "economia",
    title:
      "¿Qué son la DTF y el IBR en mis créditos o CDT, y por qué está cambiando?",
    keywords: [
      "ibr",
      "dtf",
      "tasa variable",
      "credito",
      "cdt",
      "referencia",
      "indicador",
    ],
    directAnswer:
      "Son tasas de referencia para créditos o inversiones variables. La DTF reflejaba el promedio de lo que pagaban los bancos por CDT a 90 días. El IBR (Indicador Bancario de Referencia) refleja diariamente el costo real del dinero en el mercado interbancario y está reemplazando legalmente a la DTF (desde 2027 según la Ley 2294).",
    example:
      "Si tenías un crédito empresarial o CDT atado a 'DTF + 4%', esa referencia migra a 'IBR + margen' para reflejar de manera más transparente y rápida la liquidez del mercado.",
    entity:
      "Banco de la República (calcula y publica el IBR junto al sector financiero).",
    microCheck: {
      q: "¿Qué refleja el Indicador Bancario de Referencia (IBR)?",
      options: [
        "El costo de corto plazo del dinero en el mercado interbancario colombiano",
        "El precio diario del dólar en casas de cambio",
        "El valor del salario mínimo legal mensual",
      ],
      answer: 0,
      explanation:
        "El IBR muestra la tasa a la que los bancos están dispuestos a captar o prestar pesos en el mercado monetario.",
    },
  },
  {
    id: "d_uvr_pesos",
    cat: "economia",
    title: "Crédito hipotecario en Pesos vs. en UVR: ¿qué es la UVR?",
    keywords: [
      "uvr",
      "hipotecario",
      "vivienda",
      "casa",
      "cuota fija",
      "pesos",
      "inflacion",
    ],
    directAnswer:
      "La UVR (Unidad de Valor Real) es una unidad de cuenta que cambia todos los días según la inflación (IPC). En un crédito en UVR tu cuota inicial es más baja, pero tanto la cuota como el saldo de la deuda en pesos suben cuando sube la inflación; en cuota fija en pesos sabes exactamente cuánto pagarás cada mes.",
    example:
      "Si sacas un crédito en UVR y la inflación del año es 8%, el valor de cada UVR sube aproximadamente 8%, lo que hace que tu cuota mensual en pesos aumente, aunque sigas debiendo 'las mismas UVR'.",
    entity:
      "Banco de la República (calcula la UVR según el IPC del DANE) y Bancos.",
    microCheck: {
      q: "Si la inflación del país sube con fuerza, ¿qué ocurre con la cuota en pesos de un crédito hipotecario pactado en UVR?",
      options: [
        "Sube, porque la UVR se ajusta con la inflación (IPC)",
        "Baja automáticamente a la mitad",
        "Permanece congelada para siempre igual que un crédito en cuota fija en pesos",
      ],
      answer: 0,
      explanation:
        "La UVR refleja el poder adquisitivo según el IPC; cuando hay inflación alta, el valor de la UVR y la cuota en pesos suben.",
    },
  },
  {
    id: "d_cooperativas_estafa",
    cat: "proteccion",
    title:
      "¿Cómo sé si una cooperativa o app financiera es legal y no una 'pirámide'?",
    keywords: [
      "piramide",
      "estafa",
      "legal",
      "cooperativa",
      "app",
      "captacion",
      "vigilada",
      "rentabilidad alta",
    ],
    directAnswer:
      "Ninguna entidad legal puede captar dinero del público sin autorización del Estado. Verifica siempre si aparece vigilada en la web de la SFC (bancos, CF, CFC, cooperativas financieras, SEDPE) o en Supersolidaria (cooperativas de ahorro y crédito) y si tiene respaldo Fogafín o Fogacoop. Desconfía de rendimientos fijos exagerados.",
    example:
      "Si una app o supuesta 'cooperativa' en redes sociales te promete 15% mensual garantizado por meter gente o depositar dinero y no aparece ni en SFC ni en Supersolidaria, es captación ilegal (pirámide).",
    entity:
      "Superintendencia Financiera (SFC), Supersolidaria, Fogafín y Fogacoop.",
    microCheck: {
      q: "¿Qué señal alerta casi de inmediato una posible captación ilegal o pirámide?",
      options: [
        "Prometer rentabilidades altísimas 'garantizadas' sin vigilancia de SFC ni Supersolidaria",
        "Mostrar el sello de Seguro de Depósitos de Fogafín en sus extractos",
        "Ofrecer un CDT al 9% efectivo anual en un banco tradicional",
      ],
      answer: 0,
      explanation:
        "Las entidades vigiladas nunca prometen ganancias extraordinarias garantizadas sin riesgo ni operan por fuera de la supervisión estatal.",
    },
  },
  {
    id: "d_pension_afp_colpensiones",
    cat: "laboral",
    title: "¿Cuál es la diferencia básica entre una AFP y Colpensiones?",
    keywords: [
      "pension",
      "afp",
      "colpensiones",
      "semanas",
      "ahorro individual",
      "reforma",
      "pilares",
      "vejez",
    ],
    directAnswer:
      "En Colpensiones (Prima Media) todos los aportes van a un fondo común público y tu pensión depende de cumplir edad (57 mujeres / 62 hombres) y semanas cotizadas (1.300 base, con reducción gradual para mujeres por sentencia constitucional) más el promedio salarial de los últimos 10 años. En una AFP (Ahorro Individual) tienes una cuenta propia con tus aportes y sus rendimientos.",
    example:
      "Con la Reforma Pensional (Ley 2381 de 2024, prevista para iniciar en abril de 2027), ambos sistemas pasan a complementarse en pilares: hasta 2,3 SMMLV se cotiza en Colpensiones y lo que exceda ese salario va a una AFP/ACCAI (salvo quienes queden en régimen de transición).",
    entity: "AFP (Porvenir, Protección, Colfondos, Skandia), Colpensiones y SFC.",
    microCheck: {
      q: "En el Régimen de Ahorro Individual de una AFP, ¿de qué depende principalmente el monto de tu pensión de vejez?",
      options: [
        "Del capital acumulado en tu cuenta individual (tus aportes más los rendimientos financieros)",
        "Únicamente del sueldo del último mes antes de retirarte",
        "De lo que decida Fogafín cada año",
      ],
      answer: 0,
      explanation:
        "En una AFP cada afiliado construye su propia bolsa de ahorro con aportes y rendimientos.",
    },
  },
  {
    id: "d_rentabilidad_real",
    cat: "economia",
    title:
      "Si un CDT paga 6% anual y la inflación fue 5,5%, ¿gané realmente 6%?",
    keywords: [
      "inflacion",
      "ipc",
      "cdt",
      "rentabilidad real",
      "nominal",
      "poder adquisitivo",
      "ganancia",
    ],
    directAnswer:
      "En dinero nominal sí recibes 6% más, pero en términos REALES (poder de compra) apenas ganaste alrededor de 0,5% antes de retención en la fuente, porque los precios subieron 5,5%. Si la inflación supera la tasa de tu ahorro, tu plata pierde poder adquisitivo.",
    example:
      "Metiste $1.000.000 a una cuenta que dio 3% ($1.030.000 al año), pero la canasta familiar subió 5,5% (lo que valía $1.000.000 ahora cuesta $1.055.000). Aunque ves más pesos, compras menos cosas.",
    entity:
      "DANE (calcula el IPC/inflación) y entidades financieras (tasas de captación).",
    microCheck: {
      q: "Tienes tus ahorros bajo el colchón (0% de rendimiento) en un año donde la inflación (IPC) fue del 6%. ¿Qué pasó con tu dinero?",
      options: [
        "Perdió aproximadamente 6% de su capacidad real de compra",
        "Ganó valor porque no pagó impuestos",
        "Mantuvo exactamente el mismo poder de compra",
      ],
      answer: 0,
      explanation:
        "El dinero quieto a 0% pierde poder adquisitivo al ritmo de la inflación.",
    },
  },
  {
    id: "d_sedpe_credito",
    cat: "productos",
    title: "¿Por qué algunas billeteras digitales no prestan plata y otras sí?",
    keywords: [
      "billetera",
      "sedpe",
      "prestamo",
      "credito",
      "nequi",
      "daviplata",
      "dale",
      "powwi",
    ],
    directAnswer:
      "Depende de su licencia ante la SFC. Si la billetera opera como SEDPE, la ley solo le permite recibir depósitos y hacer pagos electrónicos, NO otorgar créditos. Si la entidad tiene licencia de Banco o Compañía de Financiamiento (CFC), sí puede ofrecer préstamos y tarjetas.",
    example:
      "Varias plataformas iniciaron como SEDPE o producto bancario simplificado y algunas se transformaron en Compañías de Financiamiento (CFC) precisamente para poder ofrecer créditos digitales además de pagos.",
    entity:
      "SEDPE vs. Compañías de Financiamiento (CFC) y Bancos (vigilados por SFC).",
    microCheck: {
      q: "Si una aplicación de pagos digitales está registrada únicamente como SEDPE ante la SFC, ¿qué NO puede hacer?",
      options: [
        "Otorgar préstamos de libre inversión",
        "Permitir enviar giros o pagar servicios públicos",
        "Estar cubierta por Fogafín hasta $50 millones",
      ],
      answer: 0,
      explanation:
        "Las SEDPE tienen prohibido otorgar crédito; están limitadas a captar depósitos y procesar pagos/giros.",
    },
  },
];
