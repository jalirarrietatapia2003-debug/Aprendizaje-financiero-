import { GameModeConfig, GameQuestion } from "../types/finance";

export const GAME_ACRONYMS: GameQuestion[] = [
  {
    acronym: "SFC",
    prompt: "¿Qué significa SFC y cuál es su función principal en Colombia?",
    options: [
      "Superintendencia Financiera de Colombia: vigila entidades financieras/bursátiles y protege al consumidor",
      "Sociedad Fiduciaria Central: construye proyectos de vivienda de interés social",
      "Sistema Federal de Crédito: fija el salario mínimo anual",
    ],
    answer: 0,
    explain:
      "La SFC ejerce inspección, vigilancia y control sobre bancos, aseguradoras, AFP, fiduciarias y bolsa.",
  },
  {
    acronym: "BanRep",
    prompt: "¿Qué hace el BanRep (Banco de la República)?",
    options: [
      "Es la banca central: emite el peso, cuida la inflación y define la tasa de política monetaria",
      "Administra el Seguro de Depósitos de hasta $50 millones",
      "Recauda los impuestos nacionales de renta e IVA",
    ],
    answer: 0,
    explain:
      "El BanRep es la autoridad monetaria, cambiaria y crediticia del país.",
  },
  {
    acronym: "Fogafín",
    prompt: "¿Qué es Fogafín y qué protege?",
    options: [
      "Fondo de Garantías de Instituciones Financieras: protege depósitos hasta $50 millones por persona y entidad inscrita",
      "Fondo de Pensiones de Empleados Públicos",
      "Autoridad que certifica a los corredores de bolsa",
    ],
    answer: 0,
    explain:
      "Fogafín respalda gratuitamente cuentas de ahorro, corrientes, CDT y depósitos electrónicos en entidades inscritas.",
  },
  {
    acronym: "Fogacoop",
    prompt: "¿En qué se diferencia Fogacoop de Fogafín?",
    options: [
      "Fogacoop protege los depósitos de ahorro en Cooperativas de Ahorro y Crédito inscritas (vigiladas por Supersolidaria)",
      "Fogacoop asegura exclusivamente inversiones en acciones de la BVC",
      "Fogacoop es el fondo que paga los intereses de cesantías",
    ],
    answer: 0,
    explain:
      "Fogacoop cubre los depósitos (no aportes sociales) en cooperativas de ahorro y crédito inscritas.",
  },
  {
    acronym: "BVC / nuam",
    prompt: "¿Qué representan la BVC (Bolsa de Colombia) y nuam?",
    options: [
      "El mercado bursátil colombiano integrado regionalmente con Chile y Perú para negociar acciones y renta fija",
      "El organismo encargado de vigilar las cooperativas de ahorro",
      "Un impuesto que cobran los bancos por transferencias",
    ],
    answer: 0,
    explain:
      "La Bolsa de Colombia (BVC) hace parte del holding regional nuam junto a las bolsas de Santiago y Lima.",
  },
  {
    acronym: "AMV",
    prompt: "¿Qué significa AMV?",
    options: [
      "Autorregulador del Mercado de Valores: certifica profesionales y vigila su conducta ética",
      "Asociación Monetaria de Vivienda: entrega subsidios Mi Casa Ya",
      "Administradora de Microcréditos Voluntarios",
    ],
    answer: 0,
    explain:
      "El AMV certifica a operadores y asesores del mercado de valores y sanciona malas prácticas.",
  },
  {
    acronym: "AFP",
    prompt: "¿Qué son las AFP en Colombia?",
    options: [
      "Administradoras de Fondos de Pensiones y de Cesantías (gestionan ahorro pensional y cesantías)",
      "Agencias Fiscales de Presupuesto del Ministerio de Hacienda",
      "Asociaciones de Fiduciarias Privadas de Vivienda",
    ],
    answer: 0,
    explain:
      "Las AFP administran fondos de pensiones obligatorias, voluntarias y fondos de cesantías.",
  },
  {
    acronym: "SEDPE",
    prompt: "¿Qué significa SEDPE y qué la distingue?",
    options: [
      "Sociedad Especializada en Depósitos y Pagos Electrónicos: maneja billeteras y pagos, pero NO puede prestar dinero",
      "Superintendencia Especial de Deuda Pública Externa",
      "Sistema de Entidades de Descuento de Pensión Especial",
    ],
    answer: 0,
    explain:
      "Las SEDPE impulsan pagos y depósitos digitales bajo vigilancia de la SFC, pero no otorgan crédito.",
  },
  {
    acronym: "CFC",
    prompt: "¿Qué es una CFC (Compañía de Financiamiento)?",
    options: [
      "Establecimiento de crédito vigilado por SFC enfocado en consumo, bienes, leasing y hoy varios neobancos",
      "Cooperativa que no puede operar con tecnología",
      "Comisión de Fiscalización Cambiaria",
    ],
    answer: 0,
    explain:
      "Las CFC captan recursos y otorgan créditos de consumo, leasing y microcrédito bajo vigilancia de SFC.",
  },
  {
    acronym: "IPC",
    prompt: "¿Qué mide el IPC (Índice de Precios al Consumidor)?",
    options: [
      "La variación de precios de la canasta de bienes y servicios de los hogares (es decir, la inflación)",
      "El valor diario del dólar frente al peso colombiano",
      "El límite de retiro de cesantías en enero",
    ],
    answer: 0,
    explain:
      "El DANE calcula el IPC mensualmente; su variación porcentual es la inflación oficial.",
  },
  {
    acronym: "TRM",
    prompt: "¿Qué indica la TRM?",
    options: [
      "Tasa Representativa del Mercado: cantidad de pesos colombianos por 1 dólar estadounidense",
      "Tasa de Regulación Monetaria para cuentas de ahorro",
      "Tarifa de Retiro Mensual en cajeros automáticos",
    ],
    answer: 0,
    explain:
      "La TRM es la tasa de cambio oficial de referencia del dólar estadounidense en Colombia, certificada por la SFC.",
  },
  {
    acronym: "UVR",
    prompt: "¿Qué es la UVR?",
    options: [
      "Unidad de Valor Real: unidad que refleja el poder adquisitivo según el IPC, usada en créditos de vivienda",
      "Unidad de Vigilancia Regional de Cooperativas",
      "Utilidad Variable de Renta en acciones",
    ],
    answer: 0,
    explain:
      "El BanRep calcula la UVR diariamente con base en la inflación (IPC).",
  },
  {
    acronym: "IBR",
    prompt: "¿Qué es el IBR y por qué es clave hoy?",
    options: [
      "Indicador Bancario de Referencia: tasa interbancaria diaria de corto plazo que reemplaza a la DTF",
      "Impuesto Bancario de Retiro en efectivo",
      "Índice Bursátil de Rentabilidad de Cesantías",
    ],
    answer: 0,
    explain:
      "El IBR refleja el costo real del dinero entre bancos y sustituye legalmente a la DTF como referencia.",
  },
  {
    acronym: "CDT",
    prompt: "¿Qué es un CDT?",
    options: [
      "Certificado de Depósito a Término: inversión a plazo fijo en entidad financiera cubierta por Fogafín",
      "Crédito Directo de Tesorería para empleados públicos",
      "Cuenta de Desempleo Temporal en una AFP",
    ],
    answer: 0,
    explain:
      "En un CDT dejas tu dinero por un plazo pactado (ej. 90, 180 o 360 días) a cambio de una tasa acordada.",
  },
];

export const GAME_CASES: GameQuestion[] = [
  {
    prompt:
      "Caso 1: Sofía quiere comprar un apartamento sobre planos y la constructora le pide consignar $35 millones de cuota inicial en la cuenta personal del gerente. ¿Qué figura debería exigir?",
    options: [
      "Una Fiducia Inmobiliaria (Sociedad Fiduciaria) con patrimonio autónomo",
      "Que el dinero entre a una SEDPE sin contrato",
      "Consignarlo en la Bolsa de Valores de Colombia",
    ],
    answer: 0,
    explain:
      "La fiducia inmobiliaria resguarda los recursos en un patrimonio autónomo y solo los libera si se cumplen las condiciones del proyecto.",
  },
  {
    prompt:
      "Caso 2: A Mateo le descontaron $42.000 mensuales durante 4 meses por un supuesto 'seguro de vida' en su tarjeta que jamás autorizó. El banco le negó la devolución. ¿A quién debe acudir?",
    options: [
      "Al Defensor del Consumidor Financiero del banco y, si no resuelve, a la Superintendencia Financiera (SFC)",
      "Al Banco de la República para que cambie la tasa de interés",
      "Al AMV porque se trata de una tarjeta de crédito",
    ],
    answer: 0,
    explain:
      "La SFC y el Defensor del Consumidor Financiero protegen a los clientes ante cobros no autorizados en entidades vigiladas.",
  },
  {
    prompt:
      "Caso 3: Llegó el 20 de febrero y la empresa donde trabaja Laura aún no le ha consignado las cesantías del año pasado en su fondo. ¿Qué ocurrió?",
    options: [
      "La empresa venció el plazo legal (14 de febrero) y se expone a sanción moratoria de 1 día de salario por día de retraso",
      "No hay problema porque el plazo vence el 31 de marzo",
      "Las cesantías se pagan únicamente cuando la persona cumpla 57 años",
    ],
    answer: 0,
    explain:
      "Según la Ley 50 de 1990, las cesantías deben consignarse a más tardar el 14 de febrero del año siguiente.",
  },
  {
    prompt:
      "Caso 4: Un familiar quiere invertir $5 millones comprando acciones de empresas colombianas desde su celular, y un desconocido por WhatsApp le ofrece manejarle la cuenta prometiendo 20% mensual. ¿Qué debe hacer?",
    options: [
      "Rechazar la oferta sospechosa; verificar intermediarios vigilados por la SFC y asesores certificados en el AMV para operar en la Bolsa (BVC/nuam)",
      "Transferir el dinero rápido porque el WhatsApp dijo que estaba garantizado",
      "Pedirle a Fogafín que asegure la ganancia de las acciones",
    ],
    answer: 0,
    explain:
      "El mercado de valores se accede mediante Comisionistas de Bolsa vigiladas por SFC y profesionales certificados por AMV. Rentabilidades absurdas garantizadas son alerta de estafa.",
  },
  {
    prompt:
      "Caso 5: La SFC ordenó la liquidación forzosa de un banco donde Carlos tenía $30 millones en cuenta de ahorros y $15 millones en un CDT. ¿Quién le devuelve su dinero?",
    options: [
      "Fogafín, porque el total ($45 millones) está dentro del tope de $50 millones en esa entidad inscrita",
      "Nadie, porque los CDT nunca tienen respaldo",
      "El Ministerio del Trabajo mediante fondo de cesantías",
    ],
    answer: 0,
    explain:
      "Fogafín protege automáticamente hasta $50 millones por depositante en cada banco, CF, CFC o SEDPE inscrita.",
  },
  {
    prompt:
      "Caso 6: Una empresa industrial necesita estructurar financiamiento a 10 años y emitir bonos para construir una planta solar. ¿Qué tipo de establecimiento de crédito está especializado en esto?",
    options: [
      "Una Corporación Financiera (CF)",
      "Una SEDPE de pagos de bajo monto",
      "Una Cooperativa de Ahorro y Crédito para empleados",
    ],
    answer: 0,
    explain:
      "Las Corporaciones Financieras (CF) se especializan en banca de inversión y financiación empresarial de mediano y largo plazo.",
  },
  {
    prompt:
      "Caso 7: Andrés se afilió como asociado a la cooperativa de ahorro y crédito de su departamento (vigilada por Supersolidaria). ¿Quién respalda sus depósitos de ahorro (no sus aportes sociales)?",
    options: [
      "Fogacoop (si la cooperativa está inscrita)",
      "La Bolsa de Valores de Colombia",
      "El Banco de la República directamente",
    ],
    answer: 0,
    explain:
      "Las cooperativas de ahorro y crédito vigiladas por Supersolidaria cuentan con el seguro de depósitos de Fogacoop.",
  },
  {
    prompt:
      "Caso 8: La inflación en Colombia subió mucho durante varios meses seguidos y los alimentos están muy caros. ¿Qué entidad toma decisiones sobre la tasa de política monetaria para enfriar la inflación?",
    options: [
      "La Junta Directiva del Banco de la República (BanRep)",
      "Las Sociedades Fiduciarias",
      "El Autorregulador del Mercado de Valores (AMV)",
    ],
    answer: 0,
    explain:
      "El Banco de la República es la autoridad monetaria encargada de controlar la inflación mediante su tasa de intervención.",
  },
  {
    prompt:
      "Caso 9: Una aplicación móvil registrada como SEDPE anuncia que permite enviar giros y pagar servicios, pero un amigo cree que allí puede pedir un crédito hipotecario. ¿Tiene razón?",
    options: [
      "No, las SEDPE tienen prohibido otorgar créditos; solo captan depósitos y procesan pagos electrónicos",
      "Sí, cualquier app puede dar créditos hipotecarios sin licencia",
      "Sí, porque todas las SEDPE son bancos comerciales",
    ],
    answer: 0,
    explain:
      "Las SEDPE solo gestionan depósitos y pagos; para prestar dinero la entidad debe ser Banco, CF, CFC o Cooperativa autorizada.",
  },
  {
    prompt:
      "Caso 10: Valentina quiere saber cuántas semanas cotizadas lleva en su historia laboral y si sus aportes pensionales obligatorios están al día. ¿Dónde debe consultar?",
    options: [
      "En su AFP o en Colpensiones (según donde esté afiliada)",
      "En Fogafín",
      "En una Sociedad Fiduciaria inmobiliaria",
    ],
    answer: 0,
    explain:
      "La historia laboral y el saldo de pensión obligatoria se consultan directamente en tu AFP o en Colpensiones.",
  },
];

export const GAME_INDICATORS: GameQuestion[] = [
  {
    prompt:
      "La inflación anual (IPC) fue de 6,0% y abriste un CDT que pagó 5,0% efectivo anual. ¿Qué pasó con el poder de compra real de tu dinero?",
    options: [
      "Perdió poder adquisitivo, porque la inflación superó la rentabilidad del CDT",
      "Ganó 11% en términos reales",
      "Quedó exactamente igual porque la tasa era positiva",
    ],
    answer: 0,
    explain:
      "Si los precios suben 6% y tu dinero solo crece 5%, al final del año compras menos bienes que al inicio.",
  },
  {
    prompt:
      "Un importador colombiano debe pagar mercancía en dólares en 30 días y la TRM sube de $3.800 a $4.150. ¿Cómo lo impacta?",
    options: [
      "Su deuda en pesos colombianos se vuelve más cara, porque necesita más pesos por cada dólar",
      "Paga menos pesos por la misma mercancía",
      "La TRM solo aplica para créditos de vivienda VIS",
    ],
    answer: 0,
    explain:
      "Cuando la TRM sube, el peso se deprecia frente al dólar y comprar dólares cuesta más pesos.",
  },
  {
    prompt:
      "Si tienes un crédito hipotecario en UVR y la inflación anual sube fuerte, ¿qué sucede con tu cuota mensual en pesos?",
    options: [
      "Aumenta, porque el valor de la UVR está ligado a la inflación (IPC)",
      "Disminuye automáticamente cada mes",
      "Se mantiene fija en pesos para siempre",
    ],
    answer: 0,
    explain:
      "La UVR se actualiza diariamente con el IPC; si la inflación sube, tanto la cuota como el saldo en pesos suben.",
  },
  {
    prompt:
      "El Banco de la República decide BAJAR su tasa de política monetaria varios trimestres seguidos. ¿Qué efecto tiende a verse meses después?",
    options: [
      "Los créditos nuevos suelen abaratarse y las tasas de los CDT tienden a bajar",
      "Los créditos de consumo se duplican en costo",
      "La TRM se congela por decreto",
    ],
    answer: 0,
    explain:
      "Bajar la tasa de política monetaria reduce el costo del fondeo, estimulando el crédito más barato y moderando tasas de captación.",
  },
  {
    prompt:
      "Tu contrato tenía una tasa variable de 'DTF + 3%' y tu banco te informa el cambio hacia 'IBR + margen'. ¿Por qué ocurre esta transición?",
    options: [
      "Porque por ley la DTF se reemplaza por el IBR, un indicador más transparente y diario del mercado interbancario",
      "Porque la DTF era el impuesto de las pensiones",
      "Para eliminar la vigilancia de la SFC",
    ],
    answer: 0,
    explain:
      "La Ley 2294 de 2023 estableció la transición de la DTF al IBR como tasa de referencia en Colombia.",
  },
  {
    prompt:
      "Un trabajador ganó $2.500.000 mensuales todo el año. ¿Cuánto le corresponde por intereses a las cesantías (12% anual) a más tardar el 31 de enero?",
    options: [
      "$300.000 pagados directamente al trabajador",
      "$300.000 que se quedan retenidos hasta los 62 años",
      "$25.000 únicamente si renuncia",
    ],
    answer: 0,
    explain:
      "Las cesantías de 1 año completo equivalen a 1 salario ($2.500.000) y sus intereses legales son el 12% ($300.000), pagados directo al trabajador en enero.",
  },
  {
    prompt:
      "¿Qué mide exactamente la Tasa de Usura (basada en el Interés Bancario Corriente que certifica la SFC)?",
    options: [
      "El interés máximo legal que una entidad o persona puede cobrar por un crédito en Colombia",
      "La rentabilidad mínima obligatoria de la Bolsa de Colombia",
      "El porcentaje máximo que se puede retirar de cesantías",
    ],
    answer: 0,
    explain:
      "Cobrar intereses por encima de la tasa de usura (1,5 veces el Interés Bancario Corriente) es ilegal en Colombia.",
  },
  {
    prompt:
      "Tienes $40 millones en un Fondo de Inversión Colectiva (FIC) de acciones administrado por una fiduciaria. Si el mercado cae 10%, ¿Fogafín te devuelve la pérdida?",
    options: [
      "No. Los FICs son productos de inversión con riesgo de mercado y no están cubiertos por Fogafín",
      "Sí, Fogafín cubre cualquier pérdida bursátil hasta $50 millones",
      "Sí, siempre que reclames antes del 14 de febrero",
    ],
    answer: 0,
    explain:
      "Fogafín protege depósitos ante liquidación de la entidad, no pérdidas por fluctuación de precios en inversiones o fiducias.",
  },
  {
    prompt:
      "Si sabes que necesitarás tus cesantías en 4 meses para pagar tu matrícula universitaria, ¿qué portafolio de cesantías suele convenir más?",
    options: [
      "El portafolio de Corto Plazo, diseñado para menor volatilidad y disponibilidad próxima",
      "El portafolio de Largo Plazo de alto riesgo",
      "Pasarlas a una cuenta corriente en dólares",
    ],
    answer: 0,
    explain:
      "Los multiportafolios permiten elegir Corto Plazo cuando planeas usar las cesantías pronto, protegiéndote de oscilaciones de mercado.",
  },
  {
    prompt:
      "¿Por qué el DANE y el BanRep vigilan tan de cerca el IPC (inflación)?",
    options: [
      "Porque una inflación alta y descontrolada destruye el poder de compra de los salarios y ahorros",
      "Porque el IPC define qué bancos pueden emitir tarjetas de crédito",
      "Porque el IPC reemplaza a las AFP",
    ],
    answer: 0,
    explain:
      "Controlar la inflación protege el poder adquisitivo de los hogares, especialmente de quienes tienen ingresos fijos.",
  },
];

export const GAME_MODES: GameModeConfig[] = [
  {
    id: "acronyms",
    title: "1. Maestro de Siglas y Abreviaturas",
    desc: "Domina siglas reales de Colombia: SFC, BanRep, BVC/nuam, AFP, Fogafín, Fogacoop, AMV, IPC, TRM, UVR, IBR, CDT y SEDPE.",
    roundSize: 10,
    bank: GAME_ACRONYMS,
  },
  {
    id: "cases",
    title: "2. Reto: ¿A qué entidad acudo o qué hace?",
    desc: "Casos prácticos de la vida real: compra de vivienda sobre planos, cobro raro en tarjeta, mora en cesantías, inversiones y cooperativas.",
    roundSize: 8,
    bank: GAME_CASES,
  },
  {
    id: "indicators",
    title: "3. Radar de Indicadores y Decisiones",
    desc: "Aplica inflación (IPC), tasa de intervención, TRM, UVR, IBR vs. DTF, usura y rentabilidad real a decisiones del bolsillo.",
    roundSize: 8,
    bank: GAME_INDICATORS,
  },
];
