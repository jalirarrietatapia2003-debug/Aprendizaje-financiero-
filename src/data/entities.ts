import { EntityCategory, FinancialEntity } from "../types/finance";

export const CATEGORY_LABELS: Record<EntityCategory, string> = {
  regulacion: "Control, Regulación y Vigilancia",
  valores: "Mercado de Valores y Fiduciarias",
  credito: "Establecimientos de Crédito y Pagos",
  prevision: "AFP, Pensiones y Cesantías",
};

export const ENTITIES: FinancialEntity[] = [
  {
    id: "banrep",
    acronym: "BanRep",
    name: "Banco de la República",
    category: "regulacion",
    shortDesc:
      "Banca central de Colombia. Controla la inflación, emite los pesos colombianos y fija la tasa de política monetaria.",
    supervisor:
      "Autónomo (Constitución de 1991). Su Junta Directiva incluye al Ministro de Hacienda.",
    whatItDoes: [
      "Mantiene el poder adquisitivo del peso colombiano buscando una inflación baja y estable (meta de 3% anual).",
      "Fija la Tasa de Política Monetaria (tasa de intervención), que sirve de señal para todas las tasas de interés de los bancos.",
      "Emite billetes y monedas legales, administra las reservas internacionales del país y actúa como banquero de los bancos.",
    ],
    example:
      "Si los precios del mercado, el transporte y los arriendos suben muy rápido (inflación alta), el BanRep puede subir su tasa de interés. Eso encarece un poco los créditos nuevos para enfriar el consumo excesivo y ayudar a que los precios dejen de dispararse.",
    whatItDoesNot: [
      "No abre cuentas de ahorro ni otorga créditos de consumo o vivienda a ciudadanos comunes.",
      "No resuelve quejas ni disputas entre tú y un banco comercial (eso le corresponde al Defensor del Consumidor Financiero o a la SFC).",
    ],
    checks: [
      {
        q: "¿Cuál es la herramienta principal del Banco de la República para ayudar a controlar la inflación?",
        options: [
          "Subir o bajar la tasa de política monetaria (tasa de intervención)",
          "Devolver hasta $50 millones si un banco comercial entra en liquidación",
          "Aprobar o rechazar créditos hipotecarios de vivienda VIS",
        ],
        answer: 0,
        explanation:
          "El BanRep ajusta la tasa de política monetaria para influir en el costo del crédito, el ahorro y la demanda en la economía, buscando controlar la inflación.",
      },
      {
        q: "Si tienes un problema porque un banco comercial te cobró una comisión que no autorizaste, ¿debes ir al Banco de la República?",
        options: [
          "Sí, porque el BanRep vigila la atención al cliente de los bancos",
          "No, el BanRep es banca central; las quejas de consumidores financieros se tramitan ante la entidad, su Defensor o la SFC",
        ],
        answer: 1,
        explanation:
          "El BanRep no supervisa quejas de clientes bancarios. La vigilancia y protección al consumidor financiero la ejerce la Superintendencia Financiera (SFC).",
      },
    ],
  },
  {
    id: "sfc",
    acronym: "SFC",
    name: "Superintendencia Financiera de Colombia",
    category: "regulacion",
    shortDesc:
      "Supervisa bancos, aseguradoras, AFP, fiduciarias y bolsa para cuidar la estabilidad del sistema y proteger al consumidor financiero.",
    supervisor:
      "Organismo técnico adscrito al Ministerio de Hacienda y Crédito Público.",
    whatItDoes: [
      "Inspecciona, vigila y controla bancos, corporaciones financieras, compañías de financiamiento, cooperativas financieras, fiduciarias, AFP, aseguradoras, SEDPEs y comisionistas de bolsa.",
      "Protege a ahorradores, inversionistas y asegurados frente a abusos, cobros indebidos o falta de información.",
      "Autoriza nuevas entidades vigiladas, verifica su solvencia y puede ordenar la toma de posesión o liquidación de una entidad en crisis.",
    ],
    example:
      "Si tu banco te incluyó un seguro de vida o tarjeta que jamás firmaste y no te responde después de reclamar ante su Defensor del Consumidor Financiero, puedes presentar una queja formal ante la SFC (y también usar sus funciones jurisdiccionales).",
    whatItDoesNot: [
      "No vigila a las cooperativas de ahorro y crédito cerradas ni a los fondos de empleados (esos los vigila la Supersolidaria).",
      "No fija las tasas de interés de la economía (aunque certifica el Interés Bancario Corriente para calcular la tasa de usura).",
    ],
    checks: [
      {
        q: "¿Qué hace la Superintendencia Financiera (SFC) cuando detecta cobros indebidos o abuso contra clientes de un banco?",
        options: [
          "Vigila, protege al consumidor financiero y puede sancionar a la entidad vigilada",
          "Le presta dinero al banco para que pague la deuda sin investigar",
          "Emite billetes nuevos para compensar al cliente",
        ],
        answer: 0,
        explanation:
          "La SFC supervisa la estabilidad de las entidades y protege los derechos de los consumidores financieros.",
      },
      {
        q: "¿Qué tasa certifica la SFC que sirve de límite legal para evitar intereses abusivos (usura) en créditos?",
        options: [
          "La TRM diaria del dólar",
          "El Interés Bancario Corriente (base para la tasa máxima de usura)",
          "La cuota de administración de las AFP",
        ],
        answer: 1,
        explanation:
          "La SFC certifica periódicamente el Interés Bancario Corriente; 1,5 veces ese valor define el límite legal de usura.",
      },
    ],
  },
  {
    id: "minhacienda",
    acronym: "MinHacienda",
    name: "Ministerio de Hacienda y Crédito Público",
    category: "regulacion",
    shortDesc:
      "Define la política fiscal, el presupuesto nacional y emite regulación normativa macroeconómica del sistema financiero.",
    supervisor:
      "Rama Ejecutiva (Gobierno Nacional), apoyado técnicamente por la URF en regulación financiera.",
    whatItDoes: [
      "Dirige las finanzas públicas del país: presupuesto nacional, impuestos, gasto público y emisión de deuda del Estado (títulos TES).",
      "Expide decretos reglamentarios del sector financiero, asegurador y bursátil (a través de la Unidad de Regulación Financiera - URF).",
      "Tiene asiento en la Junta Directiva del Banco de la República y coordina políticas de estabilidad macroeconómica.",
    ],
    example:
      "Cuando se diseñan normas para que las billeteras digitales funcionen con topes simplificados, o cuando el Gobierno emite bonos TES para financiar carreteras y educación, allí interviene MinHacienda.",
    whatItDoesNot: [
      "No atiende reclamos individuales de clientes por tarjetas de crédito ni administra cuentas de ahorro personales.",
      "No decide de forma unilateral la tasa de política monetaria (eso es decisión autónoma de la Junta del BanRep).",
    ],
    checks: [
      {
        q: "¿Cuál es una función clave del Ministerio de Hacienda frente al sistema financiero?",
        options: [
          "Expedir decretos de regulación financiera y gestionar la política fiscal y deuda pública (TES)",
          "Administrar directamente las cesantías de los trabajadores del sector privado",
          "Custodiar los depósitos de hasta $50 millones en cada banco",
        ],
        answer: 0,
        explanation:
          "MinHacienda lidera la política fiscal y la regulación normativa financiera del Gobierno Nacional (apoyado por la URF).",
      },
    ],
  },
  {
    id: "amv",
    acronym: "AMV",
    name: "Autorregulador del Mercado de Valores",
    category: "regulacion",
    shortDesc:
      "Entidad privada sin ánimo de lucro que autorregula, certifica profesionales y vigila la conducta ética en el mercado de valores.",
    supervisor: "Supervisada por la Superintendencia Financiera de Colombia.",
    whatItDoes: [
      "Evalúa y certifica a los profesionales que asesoran u operan en el mercado de valores (comisionistas, asesores en fondos, operadores).",
      "Crea reglas de conducta profesional y disciplina a intermediarios o asesores que manipulen precios o engañen inversionistas.",
      "Complementa la supervisión estatal de la SFC enfocándose en las buenas prácticas del mercado bursátil.",
    ],
    example:
      "Antes de entregar tu dinero a alguien que dice ser asesor de inversiones en bolsa o fondos en Colombia, puedes consultar en el registro de la AMV si esa persona tiene certificación vigente y sin sanciones.",
    whatItDoesNot: [
      "No reemplaza a la SFC (autoridad estatal) ni garantiza que una inversión en acciones nunca pierda valor.",
      "No administra cuentas bancarias ni seguros de depósitos.",
    ],
    checks: [
      {
        q: "Si una persona dice ser asesora certificada para invertir en acciones en Colombia, ¿en qué entidad verificas su certificación profesional?",
        options: [
          "En el AMV (Autorregulador del Mercado de Valores)",
          "En Fogafín",
          "En una Sociedad Fiduciaria",
        ],
        answer: 0,
        explanation:
          "El AMV certifica a los profesionales del mercado de valores y ejerce funciones disciplinarias sobre su conducta.",
      },
    ],
  },
  {
    id: "fogafin",
    acronym: "Fogafín",
    name: "Fondo de Garantías de Instituciones Financieras",
    category: "regulacion",
    shortDesc:
      "Administra el Seguro de Depósitos que protege gratuitamente tus ahorros hasta $50 millones por persona y entidad inscrita.",
    supervisor:
      "Entidad adscrita al Ministerio de Hacienda y vigilada en su marco legal.",
    whatItDoes: [
      "Protege el ahorro de los ciudadanos mediante el Seguro de Depósitos hasta por $50.000.000 por depositante y por cada entidad financiera inscrita.",
      "Cubre automáticamente y sin costo para el ahorrador cuentas de ahorro, cuentas corrientes, CDT y depósitos electrónicos/de bajo monto en bancos, CF, CFC y SEDPES inscritos.",
      "Si tienes plata en dos bancos distintos inscritos, tienes hasta $50 millones cubiertos en cada uno.",
    ],
    example:
      "Si tienes $20 millones en un CDT y $15 millones en cuenta de ahorros en el mismo banco (total $35 millones) y la SFC ordena liquidar ese banco, Fogafín te devuelve los $35 millones completos porque no superan el tope de $50 millones en esa entidad.",
    whatItDoesNot: [
      "NO cubre productos fiduciarios (FICs), acciones, bonos ordinarios, seguros, criptoactivos ni entidades no inscritas o ilegales ('pirámides').",
      "NO cubre cooperativas de ahorro y crédito vigiladas por Supersolidaria (esas se protegen con Fogacoop).",
    ],
    checks: [
      {
        q: "Tienes $40 millones en un CDT y $25 millones en una cuenta de ahorros en el MISMO banco inscrito en Fogafín. Si el banco se liquida, ¿cuánto cubre Fogafín?",
        options: [
          "Hasta $50 millones en total (porque suma tus saldos por persona y por entidad)",
          "$65 millones porque son dos productos diferentes",
          "$0 porque los CDT no tienen seguro",
        ],
        answer: 0,
        explanation:
          "El tope de $50 millones aplica por depositante y por institución inscrita: se suman tus productos amparados dentro del mismo banco.",
      },
      {
        q: "¿Cuál de estos productos NO está cubierto por el Seguro de Depósitos de Fogafín?",
        options: [
          "Un Fondo de Inversión Colectiva (producto fiduciario) o acciones en bolsa",
          "Un depósito de bajo monto en una SEDPE o CFC inscrita",
          "Una cuenta de ahorros tradicional en un banco",
        ],
        answer: 0,
        explanation:
          "Fogafín protege depósitos (ahorro, corriente, CDT, depósitos electrónicos). Los productos fiduciarios, acciones, bonos ordinarios y seguros no están cubiertos.",
      },
    ],
  },
  {
    id: "bvc",
    acronym: "BVC / nuam",
    name: "Bolsa de Colombia (BVC) e Integración Regional nuam",
    category: "valores",
    shortDesc:
      "Infraestructura del mercado de capitales donde empresas y Gobierno consiguen financiación y los ciudadanos invierten vía comisionistas.",
    supervisor: "Vigilada por la Superintendencia Financiera de Colombia (SFC).",
    whatItDoes: [
      "Conecta a quienes necesitan dinero para crecer (empresas que emiten acciones o bonos, o el Estado con TES) con quienes quieren invertir.",
      "Opera mercados de renta variable (acciones), renta fija (bonos, TES, CDT negociables) y derivados.",
      "Hace parte de nuam, el holding regional que integra las bolsas de Colombia (Bolsa de Colombia / BVC), Chile (Santiago) y Perú (Lima) para dar mayor liquidez y alcance regional.",
    ],
    example:
      "Si quieres comprar acciones de Ecopetrol, Bancolombia o ETFs listados en Colombia, no vas físicamente a la bolsa: abres cuenta en una Sociedad Comisionista de Bolsa (o app aliada regulada como trii/e-trading) que ejecuta tu orden dentro de la Bolsa de Colombia.",
    whatItDoesNot: [
      "La Bolsa NO recibe dinero en efectivo directo de personas naturales ni garantiza ganancias en acciones (los precios suben y bajan).",
      "No es una app de trading extranjero no regulado: toda operación local pasa por intermediarios vigilados.",
    ],
    checks: [
      {
        q: "¿Cómo invierte una persona del común en acciones dentro de la Bolsa de Colombia (BVC / nuam)?",
        options: [
          "A través de una Sociedad Comisionista de Bolsa (SCB) o plataforma autorizada conectada a una SCB",
          "Consignando directamente en una ventanilla del Banco de la República",
          "Comprándolas dentro de una cuenta de cesantías obligatorias",
        ],
        answer: 0,
        explanation:
          "Los inversionistas participan en la bolsa por medio de intermediarios autorizados y vigilados, principalmente las Sociedades Comisionistas de Bolsa.",
      },
    ],
  },
  {
    id: "fiduciarias",
    acronym: "Fiduciarias",
    name: "Sociedades Fiduciarias",
    category: "valores",
    shortDesc:
      "Administran bienes o dinero con un fin específico mediante patrimonios autónomos o encargos, separando los recursos del riesgo de terceros.",
    supervisor: "Vigiladas por la Superintendencia Financiera de Colombia (SFC).",
    whatItDoes: [
      "Reciben dinero o bienes para administrarlos e invertirlos profesionalmente según un contrato estricto (fiducia inmobiliaria, de inversión, administración y pagos, o garantía).",
      "Crean 'Patrimonios Autónomos': la plata queda aislada jurídicamente tanto de quien la entrega como de la propia fiduciaria.",
      "Administran Fondos de Inversión Colectiva (FICs) donde muchos ahorradores juntan capital para invertir de forma diversificada.",
    ],
    example:
      "Al comprar un apartamento sobre planos, pagas la cuota inicial a una Fiducia Inmobiliaria (no a la cuenta personal del constructor). La fiduciaria solo libera el dinero para la obra si el proyecto cumple el punto de equilibrio y licencias; si no se alcanza, te devuelve tu dinero según el contrato.",
    whatItDoesNot: [
      "No son bancos: no te dan tarjeta débito tradicional ni crédito de libre inversión, y sus productos NO tienen seguro Fogafín.",
      "No garantizan rentabilidad fija en FICs variables (es obligación de medio, no de resultado).",
    ],
    checks: [
      {
        q: "Vas a separar un apartamento sobre planos. ¿Por qué es clave que tu cuota inicial entre a una fiducia inmobiliaria y no a la cuenta corriente de la constructora?",
        options: [
          "Porque la fiducia resguarda el dinero separado (patrimonio autónomo) y solo lo entrega a la obra si se cumplen las condiciones del proyecto",
          "Porque la fiducia regala intereses del 12% anual por ley",
          "Porque la fiducia está cubierta por Fogafín hasta $50 millones",
        ],
        answer: 0,
        explanation:
          "El patrimonio autónomo protege el dinero de los compradores frente a un uso indebido o quiebra de la constructora mientras no se cumplan las condiciones pactadas.",
      },
    ],
  },
  {
    id: "bancos",
    acronym: "Bancos",
    name: "Establecimientos Bancarios (Bancos Comerciales)",
    category: "credito",
    shortDesc:
      "Captan depósitos a la vista y a término del público para otorgar créditos y ofrecer medios de pago diarios.",
    supervisor: "Superintendencia Financiera (SFC) e inscritos en Fogafín.",
    whatItDoes: [
      "Captan dinero del público mediante cuentas de ahorro, cuentas corrientes (con chequera) y CDT.",
      "Prestan dinero a personas y empresas en forma de créditos de consumo, libranza, tarjetas de crédito, créditos hipotecarios y comerciales.",
      "Operan transferencias, débitos automáticos, pagos internacionales y nóminas.",
    ],
    example:
      "Recibes tu sueldo en una cuenta de ahorros bancaria, usas PSE o tarjeta débito para pagar servicios y, si necesitas comprar vivienda, solicitas allí mismo un crédito hipotecario.",
    whatItDoesNot: [
      "No pueden administrar pensiones obligatorias ni cesantías (eso es exclusivo de las AFP / Colpensiones según el caso).",
      "No pueden cobrar tasas por encima del límite legal de usura certificado con base en la SFC.",
    ],
    checks: [
      {
        q: "¿Qué diferencia a un Banco comercial tradicional de una SEDPE?",
        options: [
          "El banco puede captar depósitos (incluida cuenta corriente) Y otorgar créditos; la SEDPE no puede otorgar créditos",
          "El banco no está vigilado por la SFC",
          "El banco no tiene cobertura de Fogafín",
        ],
        answer: 0,
        explanation:
          "Los bancos realizan intermediación completa (captan depósitos y otorgan préstamos). Las SEDPE solo gestionan depósitos y pagos electrónicos.",
      },
    ],
  },
  {
    id: "cf_cfc",
    acronym: "CF y CFC",
    name: "Corporaciones Financieras (CF) y Compañías de Financiamiento (CFC)",
    category: "credito",
    shortDesc:
      "Establecimientos de crédito especializados: las CF impulsan empresas e industria; las CFC financian consumo, comercio, leasing y billeteras.",
    supervisor: "Superintendencia Financiera (SFC) e inscritas en Fogafín.",
    whatItDoes: [
      "Corporaciones Financieras (CF): Su foco es la banca de inversión, financiamiento de mediano/largo plazo para empresas, industria y proyectos de infraestructura (captan principalmente vía CDT o bonos, no cuentas de ahorro masivas).",
      "Compañías de Financiamiento (CFC): Captan ahorro (CDT, cuentas o depósitos) y prestan dinero para consumo, bienes, vehículos, leasing y microcrédito. Varias plataformas digitales y neobancos operan hoy como CFC.",
    ],
    example:
      "Una empresa de energía busca financiación a largo plazo y asesoría para emitir bonos: acude a una Corporación Financiera (CF). Un ciudadano saca una tarjeta, crédito de vehículo o usa una billetera que ya ofrece préstamos (como Nequi S.A. CFC): ahí opera una Compañía de Financiamiento (CFC).",
    whatItDoesNot: [
      "Las CF no suelen ofrecer cuentas de nómina o tarjetas débito masivas al público general.",
      "Ninguna entidad no autorizada puede llamarse Compañía de Financiamiento sin licencia de la SFC.",
    ],
    checks: [
      {
        q: "¿Cuál es la diferencia práctica entre una Corporación Financiera (CF) y una Compañía de Financiamiento (CFC)?",
        options: [
          "La CF se enfoca en financiar empresas e industria a mediano/largo plazo; la CFC se orienta a crédito de consumo, bienes, leasing y depósitos del público",
          "La CF es vigilada por Supersolidaria y la CFC por el BanRep",
          "Ninguna de las dos cuenta con respaldo de Fogafín",
        ],
        answer: 0,
        explanation:
          "Ambas son establecimientos de crédito vigilados por la SFC e inscritos en Fogafín, pero la CF es banca corporativa/inversión y la CFC atiende consumo, bienes y servicios financieros.",
      },
    ],
  },
  {
    id: "cooperativas",
    acronym: "CF vs CAC",
    name: "Cooperativas Financieras vs. Cooperativas de Ahorro y Crédito",
    category: "credito",
    shortDesc:
      "No todas las cooperativas son iguales: cambia quién las vigila, si atienden a no asociados y qué seguro protege tus ahorros.",
    supervisor:
      "CF: vigiladas por SFC (Fogafín). CAC: vigiladas por Supersolidaria (Fogacoop).",
    whatItDoes: [
      "Cooperativas Financieras (CF): Son establecimientos de crédito vigilados por la SFC, pueden captar ahorros y prestar incluso a personas NO asociadas, y están inscritas en Fogafín.",
      "Cooperativas de Ahorro y Crédito (CAC): Son entidades de economía solidaria vigiladas por la Supersolidaria. Solo pueden captar ahorros y dar créditos a sus ASOCIADOS, y su seguro de depósitos es Fogacoop (hasta $50 millones en depósitos de ahorro/CDAT en cooperativas inscritas; ojo: no cubre los aportes sociales).",
    ],
    example:
      "Si abres un CDT en una cooperativa abierta al público sin afiliarte como socio, suele ser una Cooperativa Financiera (SFC). Si te afilias pagando aportes mensuales en una cooperativa de tu gremio o región para pedir un crédito solidario, suele ser una Cooperativa de Ahorro y Crédito (Supersolidaria + Fogacoop).",
    whatItDoesNot: [
      "Los 'aportes sociales' que pagas para ser asociado de una cooperativa NO son un depósito de ahorro y no están cubiertos por el seguro de depósitos.",
      "No confundir una cooperativa legal vigilada con 'cooperativas de papel' o captadoras ilegales.",
    ],
    checks: [
      {
        q: "Si eres asociado de una Cooperativa de Ahorro y Crédito (CAC) vigilada por Supersolidaria, ¿qué entidad protege tus depósitos de ahorro si la cooperativa entra en liquidación?",
        options: [
          "Fogacoop (Fondo de Garantías de Entidades Cooperativas)",
          "La Bolsa de Valores de Colombia",
          "El Ministerio del Trabajo",
        ],
        answer: 0,
        explanation:
          "Las CAC vigiladas por Supersolidaria están cubiertas por Fogacoop (para depósitos de ahorro/CDAT en entidades inscritas, no para aportes sociales).",
      },
    ],
  },
  {
    id: "sedpe",
    acronym: "SEDPE",
    name: "Sociedades Especializadas en Depósitos y Pagos Electrónicos",
    category: "credito",
    shortDesc:
      "Entidades enfocadas en billeteras digitales, giros y pagos electrónicos sencillos, sin otorgar préstamos.",
    supervisor: "Superintendencia Financiera (SFC) e inscritas en Fogafín.",
    whatItDoes: [
      "Reciben depósitos electrónicos y depósitos de bajo monto (como billeteras desde el celular con pocos trámites).",
      "Permiten hacer pagos, recargas, transferencias, recibir giros y pagar servicios públicos.",
      "Sus depósitos están cubiertos por el seguro de Fogafín hasta $50 millones.",
    ],
    example:
      "Usas una billetera electrónica tipo SEDPE para recibir pagos de tu negocio pequeño, pagar el recibo del agua y enviar plata al instante sin cuota de manejo.",
    whatItDoesNot: [
      "NO pueden otorgar créditos ni tarjetas de crédito con cupo rotativo (si una app digital ya te ofrece créditos propios, es porque evolucionó a CFC o banco).",
      "Los depósitos de bajo monto tienen topes mensuales de saldo y movimiento definidos por la norma.",
    ],
    checks: [
      {
        q: "¿Qué actividad tiene PROHIBIDA una SEDPE por ley?",
        options: [
          "Otorgar créditos o préstamos con los recursos captados",
          "Recibir pagos y hacer transferencias electrónicas",
          "Estar inscrita en el Seguro de Depósitos de Fogafín",
        ],
        answer: 0,
        explanation:
          "Las SEDPE existen para facilitar depósitos y pagos electrónicos (inclusión financiera), pero no son establecimientos de crédito y no pueden prestar dinero.",
      },
    ],
  },
  {
    id: "afp",
    acronym: "AFP",
    name: "Administradoras de Fondos de Pensiones (y Sistema Pensional)",
    category: "prevision",
    shortDesc:
      "Administran el ahorro individual pensional (obligatorio y voluntario) junto con el esquema público de Colpensiones.",
    supervisor: "Superintendencia Financiera de Colombia (SFC).",
    whatItDoes: [
      "En el régimen actual (Ley 100 de 1993), los trabajadores cotizan el 16% del salario (12% empleador, 4% trabajador) eligiendo entre una AFP privada (ahorro individual en cuenta propia + rendimientos) o Colpensiones (fondo público común que exige semanas y edad).",
      "Cubre tres riesgos: Pensión de Vejez, Invalidez (pérdida de capacidad laboral >50%) y Sobrevivencia (para familia beneficiaria).",
      "También ofrecen Fondos de Pensiones Voluntarias para complementar la mesada o ahorrar con beneficios tributarios.",
      "Panorama de transición: La Reforma Pensional (Ley 2381 de 2024, con entrada en vigencia prevista para abril de 2027 tras revisión de la Corte Constitucional) crea un sistema de pilares donde hasta 2,3 SMMLV se cotiza en Colpensiones y el excedente va a una AFP/ACCAI, respetando régimen de transición (750+ semanas mujeres / 900+ semanas hombres).",
    ],
    example:
      "Si ganas $3.000.000 como empleado, te descuentan el 4% ($120.000) para pensión y tu empresa aporta el 12% ($360.000). Revisa siempre tu historia laboral para verificar que las semanas y aportes estén completos.",
    whatItDoesNot: [
      "No puedes retirar libremente tus aportes obligatorios de pensión para comprar carro o pagar vacaciones.",
      "Las AFP privadas no son bancos: el dinero de tu fondo pensional es patrimonio autónomo separado de las finanzas de la administradora.",
    ],
    checks: [
      {
        q: "Además de la pensión por vejez, ¿qué otras dos situaciones cubre la cotización obligatoria a pensión en Colombia?",
        options: [
          "Invalidez y sobrevivencia (fallecimiento del afiliado)",
          "Compra de vivienda sobre planos y pago de impuesto predial",
          "Seguro de accidentes de vehículo y deudas de tarjeta de crédito",
        ],
        answer: 0,
        explanation:
          "El Sistema General de Pensiones ampara vejez, invalidez (de origen común) y sobrevivencia para los beneficiarios legales.",
      },
      {
        q: "En el sistema de pilares de la Reforma Pensional (Ley 2381), ¿qué papel juegan las AFP (como ACCAI)?",
        options: [
          "Administran la cotización del salario que exceda el umbral de 2,3 SMMLV y el ahorro pensional voluntario",
          "Reemplazan por completo a la SFC en la vigilancia de los bancos",
          "Eliminan la obligación de cotizar semanas para pensionarse",
        ],
        answer: 0,
        explanation:
          "Con el sistema de pilares, hasta 2,3 SMMLV va al componente público (Colpensiones) y el excedente se administra en cuentas individuales (ACCAI/AFP), manteniendo los fondos voluntarios.",
      },
    ],
  },
  {
    id: "cesantias",
    acronym: "Cesantías",
    name: "Fondos de Cesantías e Intereses",
    category: "prevision",
    shortDesc:
      "Prestación social obligatoria (1 mes de salario por año trabajado) que sirve de seguro de desempleo y apoyo para vivienda o educación.",
    supervisor:
      "Administradas por las AFP (o Fondo Nacional del Ahorro) bajo vigilancia de la SFC.",
    whatItDoes: [
      "Todo trabajador con contrato laboral tiene derecho a 1 mes de salario por cada año trabajado (proporcional al tiempo laborado, incluyendo auxilio de transporte si aplica).",
      "Fecha clave 1 — 31 de enero: El empleador debe pagar DIRECTAMENTE al trabajador los intereses a las cesantías (12% anual sobre el saldo al 31 de diciembre).",
      "Fecha clave 2 — 14 de febrero: El empleador debe consignar las cesantías en el fondo que el trabajador elija (si no lo hace a tiempo, aplica sanción moratoria de 1 día de salario por cada día de retardo).",
      "Multiportafolios: Puedes dejarlas en portafolio de Corto Plazo (si las retirarás pronto) o Largo Plazo (para mayor rendimiento potencial a más de un año).",
    ],
    example:
      "Si trabajaste todo el año con un salario de $2.000.000, tu empleador te paga $240.000 de intereses en enero en tu nómina y consigna $2.000.000 en tu fondo de cesantías antes del 15 de febrero. Luego puedes retirarlas si te quedas sin empleo, o parcialmente para pagar la matrícula de tu universidad o la cuota inicial de tu casa.",
    whatItDoesNot: [
      "NO se pueden retirar libremente para viajes, celulares o pagar deudas de consumo mientras el contrato siga vigente.",
      "El empleador NO debe entregarte las cesantías en efectivo durante el contrato (salvo al terminarse el contrato o autorizaciones legales estrictas de vivienda/educación).",
    ],
    checks: [
      {
        q: "¿Cuáles son los usos legales permitidos para retirar cesantías mientras estás trabajando o al finalizar tu contrato?",
        options: [
          "Terminación de contrato/desempleo, vivienda (compra, mejora, construcción, hipoteca/predial) y educación superior",
          "Vacaciones familiares, compra de vehículo particular y pago de tarjetas de crédito",
          "Únicamente cuando cumplas la edad de pensión",
        ],
        answer: 0,
        explanation:
          "Por ley en Colombia las cesantías protegen el desempleo y permiten retiros parciales solo para vivienda y educación superior (propia, cónyuge o hijos).",
      },
      {
        q: "¿Cuál es la fecha límite legal para que el empleador consigne las cesantías del año anterior en tu fondo?",
        options: [
          "A más tardar el 14 de febrero (antes del 15 de febrero); el 31 de enero vencen los intereses del 12%",
          "El 31 de diciembre del mismo año",
          "El 30 de abril junto con la prima de servicios",
        ],
        answer: 0,
        explanation:
          "Los intereses (12%) se pagan directo al trabajador hasta el 31 de enero, y las cesantías se consignan al fondo elegido hasta el 14 de febrero.",
      },
    ],
  },
];
