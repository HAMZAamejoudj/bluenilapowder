import type { LocalizedText } from "@/data/products/nila-products";

export interface BlogArticle {
  slug: string;
  publishedAt: string;
  readTimeMinutes: number;
  category: LocalizedText;
  title: LocalizedText;
  excerpt: LocalizedText;
  sections: Array<{
    heading: LocalizedText;
    paragraphs: LocalizedText[];
  }>;
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "blue-nila-powder-vs-stone-guide",
    publishedAt: "2026-11-18",
    readTimeMinutes: 9,
    category: {
      en: "Format Selection",
      fr: "Choix du Format",
      ar: "اختيار الصيغة",
      es: "Selección de Formato",
    },
    title: {
      en: "Blue Nila Powder vs. Blue Nila Stone: A Practical B2B Buying Guide",
      fr: "Poudre de Nila vs Pierre de Nila : Guide Pratique d'Achat B2B",
      ar: "مسحوق النيلة مقابل حجر النيلة: دليل عملي للمشترين والشركات",
      es: "Polvo de Nila vs. Piedra de Nila: Guía Práctica de Compra B2B",
    },
    excerpt: {
      en: "How cosmetic formulators, hammam spas, and retail brands decide between dry free-flowing Blue Nila Powder and traditional solid Blue Nila Stone across production, packaging, and export.",
      fr: "Comment les formulateurs, spas hammam et marques retail choisissent entre la Poudre de Nila fluide et la Pierre solide traditionnelle pour la production, l'emballage et l'export.",
      ar: "كيف يختار مصنعو التجميل ومنتجعات السبا والعلامات التجارية بين مسحوق النيلة الجاف وحجر النيلة الصلب التقليدي من حيث التصنيع والتغليف والتصدير.",
      es: "Cómo deciden los formuladores cosméticos, spas y marcas minoristas entre el Polvo de Nila fluido y la Piedra sólida tradicional en producción, envase y exportación.",
    },
    sections: [
      {
        heading: {
          en: "1. Workflow and Formulation Differences",
          fr: "1. Différences de mise en œuvre et formulation",
          ar: "1. الفروقات في التحضير والتصنيع",
          es: "1. Diferencias de flujo de trabajo y formulación",
        },
        paragraphs: [
          {
            en: "Blue Nila Powder is ready for direct gravimetric dosing into masks, scrubs, and soap bases. For laboratory and industrial filling lines, powder eliminates pre-grinding steps, reduces batch preparation time, and ensures predictable dispersion across clays, hydrosols, and surfactant systems.",
            fr: "La Poudre de Nila est prête pour un dosage gravimétrique direct dans les masques, gommages et savons. Pour les lignes de production, elle supprime l'étape de broyage, réduit le temps de préparation et assure une dispersion prévisible dans les argiles et hydrolats.",
            ar: "مسحوق النيلة جاهز للوزن والمزج المباشر في الأقنعة والمقشرات وقواعد الصابون، مما يلغي خطوة الطحن المسبق في خطوط الإنتاج الصناعية ويضمن تجانساً ثابتاً بين التشغيلات.",
            es: "El Polvo de Nila está listo para dosificación gravimétrica directa en mascarillas, exfoliantes y jabones, eliminando la molienda previa en líneas industriales.",
          },
          {
            en: "Blue Nila Stone appeals to apothecary retail, gift sets, and traditional hammam rituals where the user grates, shaves, or rubs a solid block with warm water or rose hydrosol at the moment of use. That tactile ritual creates strong visual differentiation on boutique shelves.",
            fr: "La Pierre de Nila séduit la vente apothicaire, les coffrets cadeaux et les rituels hammam traditionnels où l'utilisateur prélève la dose souhaitée au contact de l'eau tiède ou de l'eau de rose.",
            ar: "أما حجر النيلة فيجذب متاجر العطارة ومجموعات الهدايا وطقوس الحمام التقليدي حيث يُكشط أو يُذوَّب بالماء الدافئ أو ماء الورد عند الاستعمال مباشرة.",
            es: "La Piedra de Nila atrae al comercio especializado y rituales de hammam donde el usuario disuelve una pequeña porción con agua tibia o hidrolato de rosas.",
          },
        ],
      },
      {
        heading: {
          en: "2. Logistics, Moisture Protection, and Breakage",
          fr: "2. Logistique, protection contre l'humidité et casse",
          ar: "2. الشحن والحماية من الرطوبة والتكسر",
          es: "2. Logística, protección antihumedad y rotura",
        },
        paragraphs: [
          {
            en: "Powder ships compactly in double-lined moisture-barrier bags or HDPE pails, maximizing volumetric efficiency for air couriers and sea pallets. Because fine cosmetic powder can absorb ambient humidity if left unsealed, inner heat-sealed liners are essential.",
            fr: "La poudre s'expédie de manière compacte en sacs doublés barrière à l'humidité ou seaux PEHD, optimisant le volume en fret aérien et maritime grâce aux doublures thermoscellées.",
            ar: "يُشحن المسحوق بكفاءة عالية في أكياس مبطنة عازلة للرطوبة أو دلاء HDPE، مع بطانات داخلية محكمة الإغلاق لحمايته من رطوبة الجو أثناء النقل.",
            es: "El polvo se envía de forma compacta en sacos con barrera antihumedad o cubos HDPE, optimizando el volumen en transporte aéreo y marítimo.",
          },
          {
            en: "Stone requires shock-cushioned rigid containers (such as gasketed HDPE pails or compartmentalized retail boxes) to avoid chipping or excess dust generation during international transit.",
            fr: "La pierre requiert des contenants rigides amortis (seaux PEHD à joint ou coffrets compartimentés) pour éviter l'effritement et la poussière durant le transport international.",
            ar: "بينما يتطلب الحجر عبوات صلبة مبطنة مثل دلاء HDPE أو علب مقسمة لتفادي التكسر وتكوّن الفتات أثناء الشحن الدولي.",
            es: "La piedra requiere envases rígidos acolchados para evitar roturas o exceso de polvo durante el transporte internacional.",
          },
        ],
      },
      {
        heading: {
          en: "3. Retail Merchandising and Private Label Positioning",
          fr: "3. Merchandising retail et positionnement Marque Blanche",
          ar: "3. العرض التجاري وموقعة العلامة الخاصة",
          es: "3. Merchandising y posicionamiento Marca Blanca",
        },
        paragraphs: [
          {
            en: "E-commerce and skincare brands launching ready-to-mix facial masks typically favor Blue Nila Powder in 50 g to 250 g UV-protected jars or resealable barrier pouches. Heritage spa brands and Moroccan hammam curators frequently pair portioned Blue Nila Stone with black soap and kessa gloves in rigid gift boxes.",
            fr: "Les marques e-commerce privilégient la Poudre de Nila en pots anti-UV ou sachets refermables de 50 g à 250 g, tandis que les coffrets hammam associent volontiers la Pierre de Nila portionnée au savon noir.",
            ar: "تفضل علامات التجارة الإلكترونية مسحوق النيلة في عبوات 50 إلى 250 جم، بينما تدمج مجموعات الحمام التراثية قطع حجر النيلة مع الصابون البلدي.",
            es: "Las marcas de e-commerce prefieren el Polvo en tarros anti-UV o bolsas de 50 g a 250 g, mientras que los sets de hammam destacan la Piedra porcionada.",
          },
        ],
      },
      {
        heading: {
          en: "4. Avoiding Unverified Claims Across Both Formats",
          fr: "4. Éviter les allégations non vérifiées sur les deux formats",
          ar: "4. تجنب الادعاءات غير الموثقة لكلا الصيغتين",
          es: "4. Evitar afirmaciones no verificadas en ambos formatos",
        },
        paragraphs: [
          {
            en: "Neither format should be marketed as inherently purer or more concentrated than the other without batch-level analytical data. Always request the Certificate of Analysis (COA), Safety Data Sheet (SDS), and INCI declaration for your chosen format before finalizing product labels.",
            fr: "Aucun format ne doit être présenté comme intrinsèquement plus pur sans données analytiques de lot. Demandez toujours le COA, la FDS et la déclaration INCI avant d'imprimer vos étiquettes.",
            ar: "لا ينبغي تسويق أي صيغة على أنها أنقى من الأخرى دون بيانات مخبرية موثقة؛ اطلب دائماً شهادة التحليل COA وورقة السلامة SDS وبيان INCI قبل اعتماد الملصقات.",
            es: "Ningún formato debe presentarse como más puro sin respaldo analítico de lote. Solicite siempre COA, FDS y declaración INCI antes de etiquetar.",
          },
        ],
      },
    ],
  },
  {
    slug: "understanding-blue-nila-composition-inci",
    publishedAt: "2026-11-24",
    readTimeMinutes: 10,
    category: {
      en: "Regulatory and Science",
      fr: "Réglementation et Science",
      ar: "التنظيم والتركيب",
      es: "Regulación y Ciencia",
    },
    title: {
      en: "Understanding Blue Nila Composition: INCI, Botanical vs. Mineral Claims, and COA Verification",
      fr: "Comprendre la composition de la Nila bleue : INCI, origine botanique vs minérale et vérification COA",
      ar: "فهم تركيبة النيلة الزرقاء: التسمية الدولية INCI والتحقق من شهادة التحليل COA",
      es: "Comprender la composición de la Nila azul: INCI, origen botánico vs. mineral y verificación COA",
    },
    excerpt: {
      en: "Why serious cosmetic importers never rely on generic '100% pure' marketing slogans and instead verify exact INCI declarations, colorant indices, and batch COAs before import.",
      fr: "Pourquoi les importateurs sérieux ne se fient pas aux slogans génériques « 100 % pur » et vérifient la déclaration INCI exacte, l'indice colorant et le COA par lot.",
      ar: "لماذا يعتمد المستوردون المحترفون على بيان INCI ورقم الصبغة وشهادة التحليل المخبرية بدلاً من الشعارات التسويقية العامة قبل الاستيراد.",
      es: "Por qué los importadores responsables verifican la declaración INCI exacta, el índice de colorante y el COA por lote en lugar de eslóganes genéricos.",
    },
    sections: [
      {
        heading: {
          en: "1. Why Competitor Descriptions Conflict",
          fr: "1. Pourquoi les descriptions du marché divergent",
          ar: "1. لماذا تختلف توصيفات السوق حول النيلة",
          es: "1. Por qué divergen las descripciones en el mercado",
        },
        paragraphs: [
          {
            en: "Across international wholesale websites, Moroccan Blue Nila is variously described as a botanical indigo flower powder, a natural Saharan mineral, or a formulated cosmetic clay and pigment blend. These labels are often used interchangeably in traditional trade, even though they carry completely different regulatory obligations.",
            fr: "Sur le marché international, la Nila est tantôt décrite comme une poudre de fleur d'indigo, un minéral saharien ou un mélange formulé. Ces termes ne répondent pourtant pas aux mêmes obligations réglementaires.",
            ar: "تتباين الأوصاف المتداولة للنيلة الزرقاء بين من يصفها بمسحوق نباتي أو معدن صحراوي أو خليط تجميلي. غير أن التصدير التجميلي يتطلب توصيفاً دقيقاً وموثقاً.",
            es: "En el mercado, la Nila se describe indistintamente como polvo botánico, mineral o mezcla formulada, aunque cada categoría tiene requisitos regulatorios distintos.",
          },
          {
            en: "Assuming a product is pure Indigofera tinctoria or an unprocessed clay without laboratory confirmation can cause customs holds, rejected CPNP dossiers, or mislabeled retail packaging.",
            fr: "Supposer qu'un produit est uniquement issu d'Indigofera tinctoria ou d'argile brute sans confirmation analytique expose à des blocages douaniers ou des refus CPNP.",
            ar: "افتراض هوية نباتية أو معدنية محددة دون تأكيد مخبري قد يؤدي إلى رفض الملفات التنظيمية أو تأخير التخليص الجمركي.",
            es: "Asumir una identidad botánica o mineral sin confirmación de laboratorio puede provocar bloqueos aduaneros o rechazos regulatorios.",
          },
        ],
      },
      {
        heading: {
          en: "2. Key Compliance Markets: EU CPNP, US MoCRA, and GCC SFDA",
          fr: "2. Marchés réglementés : CPNP UE, MoCRA US et SFDA",
          ar: "2. متطلبات الأسواق التنظيمية: أوروبا وأمريكا والخليج",
          es: "2. Mercados regulados: CPNP UE, MoCRA EE. UU. y SFDA",
        },
        paragraphs: [
          {
            en: "Cosmetic colorants are among the most strictly audited ingredients globally. European Annex IV (Regulation EC 1223/2009), US FDA color additive rules under MoCRA, and GCC SFDA standards each require verified CI numbers and approved external-use restrictions.",
            fr: "Les colorants cosmétiques figurent parmi les ingrédients les plus contrôlés : l'Annexe IV UE (1223/2009), la FDA américaine (MoCRA) et la SFDA exigent des numéros CI vérifiés.",
            ar: "تخضع الملونات التجميلية لرقابة صارمة في لوائح الاتحاد الأوروبي وهيئة الغذاء والدواء الأمريكية والخليجية، مما يستلزم توثيق أرقام CI وحدود الاستخدام الخارجي.",
            es: "Los colorantes cosméticos están estrictamente regulados en la UE (Anexo IV), EE. UU. (FDA/MoCRA) y el Golfo (SFDA), requiriendo índices CI verificados.",
          },
        ],
      },
      {
        heading: {
          en: "3. What to Request in Every Technical Dossier",
          fr: "3. Contenu indispensable du dossier technique",
          ar: "3. ما الذي يجب طلبه في كل ملف فني",
          es: "3. Qué solicitar en cada dossier técnico",
        },
        paragraphs: [
          {
            en: "At Blue Nila Powder, we provide batch-level transparency: before you finalize any commercial import, our export desk supplies the matching Certificate of Analysis (COA), Safety Data Sheet (SDS/MSDS), and confirmed INCI breakdown upon request.",
            fr: "Chez Blue Nila Powder, notre bureau export fournit sur demande le Certificat d'Analyse (COA), la Fiche de Données de Sécurité (FDS) et la décomposition INCI confirmée pour votre lot.",
            ar: "في Blue Nila Powder، نزودكم عند الطلب بشهادة التحليل COA وورقة السلامة SDS وبيان INCI المؤكد المطابق لتشغيلتكم قبل الاستيراد.",
            es: "En Blue Nila Powder entregamos bajo solicitud el Certificado de Análisis (COA), la Ficha de Seguridad (FDS) y el desglose INCI confirmado del lote.",
          },
        ],
      },
    ],
  },
  {
    slug: "traditional-moroccan-blue-nila-origin",
    publishedAt: "2026-12-01",
    readTimeMinutes: 8,
    category: {
      en: "Heritage and Origin",
      fr: "Patrimoine et Origine",
      ar: "التراث والأصل",
      es: "Patrimonio y Origen",
    },
    title: {
      en: "Traditional Moroccan Blue Nila: Southern Heritage and Modern Hammam Context",
      fr: "La Nila bleue marocaine traditionnelle : héritage du Sud et contexte du hammam moderne",
      ar: "النيلة الزرقاء المغربية: التراث الصحراوي وسياق الحمام المغربي الحديث",
      es: "Nila azul marroquí tradicional: herencia del sur y contexto del hammam moderno",
    },
    excerpt: {
      en: "Tracing how Blue Nila evolved from Saharan textile and ceremonial traditions into a signature ingredient of contemporary Moroccan spa rituals and export-ready cosmetics.",
      fr: "Retour sur l'évolution de la Nila bleue, des traditions sahariennes aux rituels spa contemporains et aux cosmétiques prêts à l'export.",
      ar: "كيف انتقلت النيلة الزرقاء من التقاليد الصحراوية والملحفة إلى عنصر أساسي في طقوس السبا المغربي المعاصر ومستحضرات التصدير.",
      es: "Cómo evolucionó la Nila azul desde las tradiciones saharianas hasta los rituales de spa contemporáneos y la cosmética de exportación.",
    },
    sections: [
      {
        heading: {
          en: "1. Cultural Roots in Southern Morocco",
          fr: "1. Racines culturelles dans le Sud marocain",
          ar: "1. الجذور الثقافية في جنوب المغرب",
          es: "1. Raíces culturales en el sur de Marruecos",
        },
        paragraphs: [
          {
            en: "In Saharan and southern Moroccan communities, deep indigo-dyed garments (melhfa) transferred a subtle blue hue onto the skin—giving rise to centuries-old beauty rituals celebrating clean, luminous, well-cared-for skin.",
            fr: "Dans les communautés sahariennes, les étoffes teintes à l'indigo (melhfa) ont inspiré des rituels de soin traditionnels associés à l'éclat et à la douceur de la peau.",
            ar: "في المجتمعات الصحراوية بجنوب المغرب، ارتبطت الملحفة المصبوغة بالنيلة بطقوس العناية بالبشرة التي تحتفي بنضارة الجلد ونعومته.",
            es: "En las comunidades saharianas, las telas teñidas de índigo (melhfa) inspiraron rituales tradicionales de cuidado corporal.",
          },
        ],
      },
      {
        heading: {
          en: "2. Integration into the Moroccan Hammam Ritual",
          fr: "2. Intégration dans le rituel du hammam marocain",
          ar: "2. الاندماج في طقوس الحمام المغربي",
          es: "2. Integración en el ritual del hammam marroquí",
        },
        paragraphs: [
          {
            en: "Within modern hammam menus, practitioners blend small measured amounts of Blue Nila with rose water, orange blossom hydrosol, or mineral clays for short-contact rinse-off body wraps following steam and exfoliation.",
            fr: "Dans les hammams modernes, les praticiens mélangent de faibles doses de Nila bleue avec de l'eau de rose, de la fleur d'oranger ou des argiles pour des enveloppements rincés après la vapeur.",
            ar: "في الحمامات المغربية الحديثة، تُدمج كميات مدروسة من النيلة مع ماء الورد أو ماء الزهر أو الطين في أقنعة شطف قصيرة المدة بعد البخار والتقشير.",
            es: "En los hammams modernos, se mezcla en pequeñas dosis con agua de rosas, azahar o arcillas para envolturas cortas con aclarado.",
          },
        ],
      },
      {
        heading: {
          en: "3. Bridging Heritage with Modern Quality Control",
          fr: "3. Allier patrimoine et contrôle qualité moderne",
          ar: "3. الربط بين التراث ومراقبة الجودة الحديثة",
          es: "3. Unir herencia cultural y control de calidad moderno",
        },
        paragraphs: [
          {
            en: "While traditional souks sold Nila informally without lot numbers or moisture barriers, international spa chains and beauty brands require consistent granulation, hygienic packaging, and verifiable export documentation.",
            fr: "Alors que les souks traditionnels vendaient la Nila sans numéro de lot, les chaînes de spas et marques internationales exigent une granulométrie régulière et une traçabilité complète.",
            ar: "بينما كانت الأسواق التقليدية تبيع النيلة دون أرقام تشغيلة، تشترط العلامات الحديثة تجانس الحبيبات والتغليف الصحي ووثائق التتبع.",
            es: "Mientras los zocos tradicionales vendían sin códigos de lote, las marcas modernas exigen granulación uniforme, envase higiénico y trazabilidad.",
          },
        ],
      },
    ],
  },
  {
    slug: "quality-evaluation-blue-nila-authenticity",
    publishedAt: "2026-12-06",
    readTimeMinutes: 8,
    category: {
      en: "Quality Control",
      fr: "Contrôle Qualité",
      ar: "مراقبة الجودة",
      es: "Control de Calidad",
    },
    title: {
      en: "Quality Evaluation for Blue Nila Buyers: Color, Texture, Moisture, and Batch Traceability",
      fr: "Évaluation qualité de la Nila bleue : couleur, texture, humidité et traçabilité",
      ar: "تقييم جودة النيلة الزرقاء للمشترين: اللون والقوام والرطوبة وتتبع التشغيلة",
      es: "Evaluación de calidad de la Nila azul: color, textura, humedad y trazabilidad",
    },
    excerpt: {
      en: "A practical incoming-inspection checklist for cosmetic importers receiving bulk Blue Nila Powder or Blue Nila Stone shipments.",
      fr: "Une grille de contrôle à réception pour les importateurs de Poudre ou Pierre de Nila en vrac.",
      ar: "قائمة فحص عملية للمستوردين عند استلام شحنات مسحوق أو حجر النيلة بالجملة.",
      es: "Lista de verificación de calidad al recibir envíos a granel de Polvo o Piedra de Nila azul.",
    },
    sections: [
      {
        heading: {
          en: "1. Chromatic Uniformity and Physical Appearance",
          fr: "1. Uniformité chromatique et aspect physique",
          ar: "1. تجانس اللون والمظهر الفيزيائي",
          es: "1. Uniformidad cromática y aspecto físico",
        },
        paragraphs: [
          {
            en: "Upon receiving a sample or bulk lot, inspect powder flowability under neutral daylight. High-quality batches show uniform royal-indigo coloration without unmixed white carrier streaks, grey clumping, or foreign particulates.",
            fr: "À réception d'un échantillon ou lot, examinez la fluidité sous lumière neutre. Un lot maîtrisé présente une teinte bleu indigo uniforme sans stries blanches ni agglomérats grisâtres.",
            ar: "عند استلام العينة أو الشحنة، يُفحص انسياب المسحوق تحت إضاءة محايدة للتأكد من تجانس اللون الأزرق النيلي وخلوه من الخطوط البيضاء أو الشوائب.",
            es: "Al recibir una muestra o lote, inspeccione la fluidez bajo luz neutra para verificar un color azul uniforme sin vetas blancas ni grumos.",
          },
        ],
      },
      {
        heading: {
          en: "2. Moisture, Odor, and Rinse Behavior",
          fr: "2. Humidité, odeur et comportement au rinçage",
          ar: "2. الرطوبة والرائحة وسهولة الشطف",
          es: "2. Humedad, olor y comportamiento al aclarado",
        },
        paragraphs: [
          {
            en: "Check that the material is dry and free of damp or musty odors, and perform a small-scale dispersion test in warm water or hydrosol to observe how evenly the pigment suspends and rinses off skin.",
            fr: "Vérifiez que la matière est sèche et sans odeur d'humidité, puis réalisez un test de dispersion dans l'eau tiède pour observer l'homogénéité et la facilité de rinçage.",
            ar: "تأكد من جفاف المادة وخلوها من روائح الرطوبة، وأجرِ اختبار تشتت سريع في الماء الدافئ لملاحظة سهولة الامتزاج والشطف.",
            es: "Verifique que el material esté seco y sin olores a humedad, y realice una prueba de dispersión en agua tibia.",
          },
        ],
      },
      {
        heading: {
          en: "3. Batch Traceability and COA Matching",
          fr: "3. Traçabilité des lots et concordance COA",
          ar: "3. تتبع التشغيلة ومطابقة شهادة التحليل",
          es: "3. Trazabilidad de lote y coincidencia con COA",
        },
        paragraphs: [
          {
            en: "Confirm that every outer bag, HDPE pail, or retail carton carries a printed batch identifier matching the Certificate of Analysis and Safety Data Sheet supplied by our Marrakech export desk.",
            fr: "Vérifiez que chaque sac, seau PEHD ou carton porte un numéro de lot imprimé correspondant au COA et à la FDS fournis par notre bureau export à Marrakech.",
            ar: "تحقق من وجود رمز التشغيلة المطبوع على كل عبوة أو دلو ومطابقته لشهادة التحليل وورقة السلامة الصادرة عن مكتبنا في مراكش.",
            es: "Confirme que cada saco, cubo o caja lleve un código de lote impreso coincidente con el COA y FDS.",
          },
        ],
      },
    ],
  },
  {
    slug: "private-label-blue-nila-sourcing-guide",
    publishedAt: "2026-12-11",
    readTimeMinutes: 8,
    category: {
      en: "Private Label and Export",
      fr: "Marque Blanche et Export",
      ar: "العلامة الخاصة والتصدير",
      es: "Marca Blanca y Exportación",
    },
    title: {
      en: "Launching a Private Label Blue Nila Line: Packaging, Labeling, and International Shipping",
      fr: "Lancer une gamme Nila bleue en Marque Blanche : emballage, étiquetage et logistique",
      ar: "إطلاق خط علامة خاصة للنيلة الزرقاء: التغليف والملصقات والشحن الدولي",
      es: "Lanzar una línea Marca Blanca de Nila azul: envase, etiquetado y envío internacional",
    },
    excerpt: {
      en: "Everything beauty brands need to plan when sourcing Private Label Blue Nila Powder or Stone from Morocco, from UV-shielded vessels to courier dispatch.",
      fr: "Tout ce que les marques beauté doivent planifier pour sourcer de la Nila bleue en Marque Blanche depuis le Maroc, des contenants anti-UV à l'expédition.",
      ar: "كل ما تحتاج العلامات التجارية لتخطيطه عند استيراد النيلة الزرقاء بالعلامة الخاصة من المغرب، من العبوات الواقية إلى الشحن الدولي.",
      es: "Todo lo que las marcas deben planificar al abastecerse de Nila azul en Marca Blanca desde Marruecos.",
    },
    sections: [
      {
        heading: {
          en: "1. Selecting UV-Protected and Moisture-Tight Vessels",
          fr: "1. Choisir des contenants anti-UV et étanches à l'humidité",
          ar: "1. اختيار عبوات واقية من الضوء والرطوبة",
          es: "1. Elegir envases con protección UV y barrera antihumedad",
        },
        paragraphs: [
          {
            en: "Select UV-opaque glass jars, matte cosmetic PP jars with induction seals, or multi-layer barrier stand-up pouches to protect pigment stability and prevent clumping across humid retail environments.",
            fr: "Optez pour des pots en verre anti-UV, pots PP mats avec opercule d'étanchéité ou sachets doypack barrière multicouches pour préserver la stabilité et éviter l'agglomération.",
            ar: "اختر عبوات زجاجية أو مطفية مع ختم حراري داخلي أو أكياساً عازلة متعددة الطبقات لحماية استقرار اللون ومنع التكتل.",
            es: "Elija tarros opacos con sello de inducción o bolsas doypack barrera para proteger la estabilidad del color y evitar grumos.",
          },
        ],
      },
      {
        heading: {
          en: "2. Waterproof Labeling and Mandatory Buyer Disclosures",
          fr: "2. Étiquetage résistant à l'eau et mentions réglementaires",
          ar: "2. الملصقات المقاومة للماء والبيانات الإلزامية",
          es: "2. Etiquetado resistente al agua y menciones obligatorias",
        },
        paragraphs: [
          {
            en: "Because Blue Nila is frequently used in wet bathroom and hammam settings, waterproof matte or BOPP labels keep branding crisp. Include net weight, batch code, external-use rinse-off instructions, and your destination-verified INCI list.",
            fr: "Utilisée en salle de bain et hammam, la Nila requiert des étiquettes BOPP résistantes à l'eau mentionnant poids net, lot, consignes de rinçage et liste INCI vérifiée.",
            ar: "نظراً لاستخدام النيلة في الحمامات، تحافظ الملصقات المقاومة للماء على وضوح العلامة التجارية مع إدراج الوزن الصافي ورمز التشغيلة وتعليمات الشطف وINCI.",
            es: "Dado su uso en baños y hammams, las etiquetas impermeables con peso neto, lote, instrucciones de aclarado e INCI son esenciales.",
          },
        ],
      },
      {
        heading: {
          en: "3. Global Courier and Freight Execution",
          fr: "3. Expédition internationale par express et fret",
          ar: "3. الشحن السريع والدولي الموثوق",
          es: "3. Ejecución logística internacional",
        },
        paragraphs: [
          {
            en: "From our Marrakech facility, Private Label runs ship globally via DHL Express, FedEx, Aramex, TNT, EMS, and Chronopost, with B2B payment options including Attijariwafa Bank wire transfer, Wise, Western Union, MoneyGram, and card checkout.",
            fr: "Depuis Marrakech, vos productions Marque Blanche sont expédiées via DHL Express, FedEx, Aramex, TNT, EMS et Chronopost, avec règlement par virement Attijariwafa Bank, Wise, Western Union ou carte.",
            ar: "من منشأتنا في مراكش، تُشحن طلبات العلامة الخاصة عالمياً عبر DHL وFedEx وAramex وTNT وEMS وChronopost مع خيارات دفع مرنة.",
            es: "Desde Marrakech, las producciones Marca Blanca se envían vía DHL, FedEx, Aramex, TNT, EMS y Chronopost.",
          },
        ],
      },
    ],
  },
  {
    slug: "how-to-formulate-with-blue-nila-powder",
    publishedAt: "2026-12-12",
    readTimeMinutes: 7,
    category: {
      en: "Formulation Guide",
      fr: "Guide Formulation",
      ar: "دليل التركيبات",
      es: "Guía de Formulación",
    },
    title: {
      en: "Formulating Rinse-Off Masks, Scrubs, and Soaps with Moroccan Blue Nila Powder",
      fr: "Formuler des masques, gommages et savons rincés avec la poudre de Nila bleue",
      ar: "تصنيع الأقنعة والمقشرات والصابون باستخدام مسحوق النيلة الزرقاء المغربية",
      es: "Formular mascarillas, exfoliantes y jabones con polvo de Nila azul marroquí",
    },
    excerpt: {
      en: "Technical considerations for cosmetic chemists integrating Blue Nila Powder into clay masks, sugar scrubs, and traditional black soap bases.",
      fr: "Considérations techniques pour les formulateurs intégrant la poudre de Nila bleue dans les masques à l'argile, gommages au sucre et savons noirs.",
      ar: "اعتبارات فنية لمصنعي مستحضرات التجميل عند دمج مسحوق النيلة الزرقاء في أقنعة الطين والمقشرات والصابون البلدي.",
      es: "Consideraciones técnicas para químicos cosméticos al integrar polvo de Nila azul en mascarillas, exfoliantes y jabones.",
    },
    sections: [
      {
        heading: {
          en: "1. Carrier Compatibility and Dispersion",
          fr: "1. Compatibilité des bases et dispersion",
          ar: "1. التوافق مع القواعد الحاملة والتشتت",
          es: "1. Compatibilidad de bases y dispersión",
        },
        paragraphs: [
          {
            en: "Dry Blue Nila Powder blends smoothly into dry clay powders (such as kaolin or rhassoul) via geometric dilution before liquid addition, or into glycerin and botanical hydrosols to create a lump-free pigment slurry prior to homogenizing.",
            fr: "La poudre sèche s'incorpore aisément aux argiles sèches par dilution géométrique ou dans la glycérine et les hydrolats avant homogénéisation.",
            ar: "يمتزج مسحوق النيلة بسلاسة مع أنواع الطين الجافة قبل إضافة السوائل، أو يُشتت في الغليسرين أو ماء الورد لتفادي التكتل قبل الخلط.",
            es: "El polvo seco se mezcla fácilmente con arcillas secas antes de añadir líquidos o se dispersa previamente en glicerina o hidrolatos.",
          },
        ],
      },
      {
        heading: {
          en: "2. Inclusion Ratios and Non-Staining Rinse Tests",
          fr: "2. Taux d'incorporation et tests de rinçage sans tache",
          ar: "2. نسب الإضافة واختبارات الشطف دون تصبغ",
          es: "2. Porcentajes de uso y pruebas de aclarado sin manchas",
        },
        paragraphs: [
          {
            en: "Because Blue Nila exhibits high tinting strength, lab trials should calibrate the lowest percentage that delivers your target shade while rinsing cleanly from skin and spa linens without leaving persistent blue residue.",
            fr: "En raison de son fort pouvoir colorant, calibrez en laboratoire le pourcentage optimal offrant la teinte souhaitée tout en se rinçant proprement sans tacher le linge.",
            ar: "نظراً لقوة التلوين العالية للنيلة، يُنصح بمعايرة أقل نسبة تحقق اللون المطلوب مع شطف نظيف لا يترك أثراً على الجلد أو المناشف.",
            es: "Debido a su alto poder colorante, calibre en laboratorio el porcentaje óptimo que logre el tono deseado y se aclare limpiamente.",
          },
        ],
      },
    ],
  },
  {
    slug: "blue-nila-for-hammam-and-spa-programs",
    publishedAt: "2026-12-13",
    readTimeMinutes: 7,
    category: {
      en: "Spa and Hammam",
      fr: "Spa et Hammam",
      ar: "السبا والحمام",
      es: "Spa y Hammam",
    },
    title: {
      en: "Blue Nila in Professional Hammam and Spa Programs: Backbar Sizing and Client Protocols",
      fr: "La Nila bleue en spa et hammam professionnel : formats cabine et protocoles",
      ar: "النيلة الزرقاء في برامج السبا والحمام الاحترافية: أحجام الاستعمال وبروتوكولات الجلسات",
      es: "Nila azul en programas profesionales de hammam y spa: formatos y protocolos",
    },
    excerpt: {
      en: "How luxury spas and hammam operators structure backbar bulk supply alongside retail take-home Blue Nila formats.",
      fr: "Comment les spas et hammams structurent l'approvisionnement cabine en vrac et les formats retail à emporter.",
      ar: "كيف تنظم المنتجعات والحمامات التوريد الكمي لغرف العلاج بالتوازي مع عبوات البيع للعملاء.",
      es: "Cómo estructuran los spas y hammams el suministro profesional de cabina junto con formatos de venta al cliente.",
    },
    sections: [
      {
        heading: {
          en: "1. Backbar Efficiency vs. Retail Storytelling",
          fr: "1. Efficacité cabine vs expérience boutique",
          ar: "1. كفاءة غرف العلاج مقابل جاذبية البيع بالتجزئة",
          es: "1. Eficiencia en cabina vs. venta en recepción",
        },
        paragraphs: [
          {
            en: "In high-throughput treatment rooms, 5 kg or 10 kg resealable HDPE pails of Blue Nila Powder allow therapists to prepare standardized single-session bowls rapidly. At the spa reception boutique, portioned Blue Nila Stone boxes or 100 g glass jars capture strong retail margins.",
            fr: "En cabine, les seaux PEHD de 5 kg ou 10 kg de Poudre permettent de préparer rapidement les soins, tandis qu'à la réception les coffrets de Pierre ou pots de 100 g valorisent l'offre boutique.",
            ar: "في غرف العلاج، تتيح دلاء مسحوق النيلة (5 أو 10 كجم) تحضيراً سريعاً ومضبوطاً لكل جلسة، بينما تجذب عبوات الحجر أو الجرار الزجاجية العملاء في متجر الاستقبال.",
            es: "En cabina, los cubos de 5 o 10 kg de Polvo agilizan la preparación, mientras que en recepción los tarros o cajas de Piedra impulsan la venta minorista.",
          },
        ],
      },
      {
        heading: {
          en: "2. Hygiene and Session Standardization",
          fr: "2. Hygiène et standardisation des séances",
          ar: "2. النظافة وتوحيد معايير الجلسات",
          es: "2. Higiene y estandarización de sesiones",
        },
        paragraphs: [
          {
            en: "Always scoop dry Blue Nila Powder with a dry stainless or wooden spatula—never introduce wet hands into bulk pails—to preserve dryness and prevent microbial contamination across months of spa service.",
            fr: "Prélevez toujours la poudre avec une spatule sèche sans jamais introduire les mains humides dans les seaux vrac afin de préserver la conservation.",
            ar: "استخدم دائماً ملعقة جافة عند أخذ مسحوق النيلة من عبوات الجملة وتجنب ملامسة الرطوبة للحفاظ على جودة التشغيلة.",
            es: "Utilice siempre una espátula seca al extraer polvo de envases a granel para evitar la contaminación por humedad.",
          },
        ],
      },
    ],
  },
  {
    slug: "packaging-and-moisture-protection-blue-nila",
    publishedAt: "2026-12-14",
    readTimeMinutes: 6,
    category: {
      en: "Packaging Engineering",
      fr: "Ingénierie Emballage",
      ar: "هندسة التغليف",
      es: "Ingeniería de Envase",
    },
    title: {
      en: "Packaging Engineering for Blue Nila Powder and Stone: Preventing Clumping, UV Fade, and Transit Breakage",
      fr: "Emballage de la Nila bleue : prévenir l'humidité, les UV et la casse en transit",
      ar: "تغليف مسحوق وحجر النيلة الزرقاء: منع التكتل وتأثير الضوء والتكسر أثناء الشحن",
      es: "Envase para Polvo y Piedra de Nila azul: evitar grumos, luz UV y roturas en tránsito",
    },
    excerpt: {
      en: "Comparing kraft-PE bulk bags, gasketed HDPE pails, UV-shielded glass jars, and barrier stand-up pouches for Blue Nila export.",
      fr: "Comparaison des sacs kraft doublés, seaux PEHD à joint, pots verre anti-UV et sachets doypack pour l'export de Nila.",
      ar: "مقارنة بين أكياس الكرافت المبطنة، ودلاء HDPE، والعبوات الزجاجية الواقية من الأشعة، والأكياس القائمة لتصدير النيلة.",
      es: "Comparativa de sacos kraft con barrera, cubos HDPE, tarros anti-UV y bolsas doypack para exportar Nila azul.",
    },
    sections: [
      {
        heading: {
          en: "1. Why Moisture and UV Barriers Matter",
          fr: "1. Importance des barrières anti-humidité et anti-UV",
          ar: "1. أهمية العزل ضد الرطوبة والأشعة فوق البنفسجية",
          es: "1. Por qué importan las barreras antihumedad y anti-UV",
        },
        paragraphs: [
          {
            en: "Fine powders clump when exposed to sea-freight humidity, while solid Blue Nila Stone softens if stored in unsealed cartons. Opaque HDPE pails with gasketed lids and heat-sealed inner PE liners provide dual protection across long transit routes.",
            fr: "Les poudres s'agglomèrent sous l'humidité maritime et les pierres ramollissent en cartons non scellés. Les seaux PEHD opaques à joint avec doublure thermoscellée offrent une double protection.",
            ar: "تتكتل المساحيق عند تعرضها لرطوبة الشحن البحري، بينما تلين أحجار النيلة في الكراتين غير المحكمة. توفر دلاء HDPE المعتمة مع البطانات الحرارية حماية مزدوجة.",
            es: "Los polvos se apelmazan con la humedad marítima y la piedra se reblandece sin sellado. Los cubos HDPE opacos con bolsa interior termosellada ofrecen doble protección.",
          },
        ],
      },
      {
        heading: {
          en: "2. Cushioning Solid Blue Nila Stone",
          fr: "2. Calage protecteur de la Pierre de Nila solide",
          ar: "2. التبطين الواقي لحجر النيلة الصلب",
          es: "2. Amortiguación para la Piedra de Nila sólida",
        },
        paragraphs: [
          {
            en: "For export of solid Blue Nila Stone, internal cushioning and rigid walls prevent piece-on-piece abrasion during air courier sorting, ensuring retail blocks arrive intact and ready for shelf display.",
            fr: "Pour l'export de Pierre de Nila solide, un calage interne et des parois rigides évitent l'abrasion des morceaux lors du tri express.",
            ar: "لضمان وصول قطع حجر النيلة سليمة للعرض التجاري، تحمي الحشوات الداخلية والجدران الصلبة القطع من الاحتكاك والتكسر.",
            es: "Para exportar Piedra de Nila sólida, el acolchado interno y las paredes rígidas evitan la abrasión durante el transporte.",
          },
        ],
      },
    ],
  },
  {
    slug: "importing-moroccan-blue-nila-wholesale-guide",
    publishedAt: "2026-12-15",
    readTimeMinutes: 8,
    category: {
      en: "Wholesale and Import",
      fr: "Import et Vente en Gros",
      ar: "الاستيراد والجملة",
      es: "Importación y Mayorista",
    },
    title: {
      en: "Importing Moroccan Blue Nila in Bulk: MOQs, Courier vs. Freight, and Customs Readiness",
      fr: "Importer la Nila bleue du Maroc en gros : MOQ, express vs fret et douane",
      ar: "استيراد النيلة الزرقاء المغربية بالجملة: الكميات والشحن السريع والجاهزية الجمركية",
      es: "Importar Nila azul marroquí al por mayor: MOQ, mensajería vs. carga y aduanas",
    },
    excerpt: {
      en: "A step-by-step roadmap for international buyers ordering samples, 5 kg–25 kg bulk lots, or Private Label runs from Marrakech, Morocco.",
      fr: "Feuille de route étape par étape pour commander des échantillons, lots de 5 à 25 kg ou productions Marque Blanche depuis Marrakech.",
      ar: "خارطة طريق عملية للمشترين الدوليين لطلب العينات أو كميات 5 إلى 25 كجم أو خطوط العلامة الخاصة من مراكش بالمغرب.",
      es: "Hoja de ruta paso a paso para compradores internacionales que solicitan muestras, lotes de 5 a 25 kg o Marca Blanca desde Marrakech.",
    },
    sections: [
      {
        heading: {
          en: "1. Sample Evaluation to Commercial Scaling",
          fr: "1. De l'échantillon à la commande commerciale",
          ar: "1. من تقييم العينة إلى الطلب التجاري",
          es: "1. De la muestra al pedido comercial",
        },
        paragraphs: [
          {
            en: "Most importers begin with a sample evaluation and technical dossier check (COA, SDS, INCI), then scale into 5 kg, 10 kg, or 25 kg bulk tiers via air courier (DHL Express, FedEx, Aramex, TNT, EMS, Chronopost) before moving to palletized freight.",
            fr: "La plupart des importateurs débutent par un échantillon et la vérification du dossier technique (COA, FDS, INCI), puis passent aux formats 5 kg, 10 kg ou 25 kg par express aérien.",
            ar: "يبدأ معظم المستوردين بطلب عينة ومراجعة الملف الفني (COA وSDS وINCI)، ثم ينتقلون إلى شحنات 5 أو 10 أو 25 كجم عبر الشحن الجوي السريع.",
            es: "La mayoría de importadores comienza con una muestra y revisión del dossier técnico (COA, FDS, INCI) antes de escalar a 5, 10 o 25 kg.",
          },
        ],
      },
      {
        heading: {
          en: "2. Transparent B2B Payments and Proforma Workflow",
          fr: "2. Paiements B2B transparents et facture proforma",
          ar: "2. خيارات الدفع المهنية والفاتورة الأولية",
          es: "2. Pagos B2B transparentes y factura proforma",
        },
        paragraphs: [
          {
            en: "Every wholesale inquiry receives a formal proforma invoice specifying product format, net weight, packaging code, HS/customs description, and payment options (Attijariwafa Bank wire transfer, Wise, Western Union, MoneyGram, or card).",
            fr: "Chaque demande reçoit une facture proforma détaillant le format, le poids net, l'emballage, la désignation douanière et les modalités de règlement (Attijariwafa Bank, Wise, Western Union, MoneyGram ou carte).",
            ar: "يحصل كل طلب جملة على فاتورة أولية تحدد الصيغة والوزن الصافي ورمز التغليف والبيان الجمركي وخيارات الدفع المعتمدة.",
            es: "Cada solicitud recibe una factura proforma con formato, peso neto, envase, descripción aduanera y opciones de pago B2B.",
          },
        ],
      },
    ],
  },
];
