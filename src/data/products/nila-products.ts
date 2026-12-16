import type { Locale } from "@/i18n/routing";

export type ProductId = "blue-nila-powder" | "blue-nila-stone";

export interface LocalizedText {
  en: string;
  fr: string;
  ar: string;
  es: string;
}

export interface ProductSpecRow {
  label: LocalizedText;
  value: LocalizedText;
  verificationStatus: "confirmed" | "verify-coa";
}

export interface ProductFaqItem {
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ProductGalleryItem {
  src?: string;
  placeholderType?: "stone-hero" | "stone-texture" | "packaging-bulk" | "packaging-retail" | "format-comparison";
  alt: LocalizedText;
  caption: LocalizedText;
  isAuthenticPhoto: boolean;
}

export interface NilaProductData {
  id: ProductId;
  slug: ProductId;
  category: LocalizedText;
  name: LocalizedText;
  h1: LocalizedText;
  seoTitle: LocalizedText;
  metaDescription: LocalizedText;
  shortDescription: LocalizedText;
  highlights: LocalizedText[];
  gradesOrFormats: LocalizedText[];
  packagingOptions: LocalizedText[];
  gallery: ProductGalleryItem[];
  overview: LocalizedText[];
  specs: ProductSpecRow[];
  compositionIdentity: {
    summary: LocalizedText;
    verifiedPoints: LocalizedText[];
    pendingVerificationPoints: LocalizedText[];
  };
  preparationProcess: LocalizedText[];
  traditionalContext: LocalizedText[];
  cosmeticApplications: {
    intro: LocalizedText;
    applications: Array<{ title: LocalizedText; detail: LocalizedText }>;
  };
  qualityAndAuthenticity: LocalizedText[];
  bulkPurchasing: LocalizedText[];
  privateLabel: LocalizedText[];
  storageAndPrecautions: LocalizedText[];
  faqs: ProductFaqItem[];
  relatedArticleSlugs: string[];
}

export const NILA_PRODUCTS: Record<ProductId, NilaProductData> = {
  "blue-nila-powder": {
    id: "blue-nila-powder",
    slug: "blue-nila-powder",
    category: {
      en: "Moroccan Blue Nila — Powder Format",
      fr: "Nila Bleue Marocaine — Format Poudre",
      ar: "النيلة الزرقاء المغربية — صيغة المسحوق",
      es: "Nila Azul Marroquí — Formato Polvo",
    },
    name: {
      en: "Moroccan Blue Nila Powder",
      fr: "Poudre de Nila bleue marocaine",
      ar: "مسحوق النيلة الزرقاء المغربية",
      es: "Polvo de Nila azul marroquí",
    },
    h1: {
      en: "Moroccan Blue Nila Powder — Traditional Cosmetic Powder",
      fr: "Poudre de Nila bleue marocaine — Poudre cosmétique traditionnelle",
      ar: "مسحوق النيلة الزرقاء المغربية — مسحوق تجميلي تقليدي",
      es: "Polvo de Nila azul marroquí — Polvo cosmético tradicional",
    },
    seoTitle: {
      en: "Moroccan Blue Nila Powder | Bulk and Private Label Supplier",
      fr: "Poudre de Nila bleue marocaine | Fournisseur Vrac et Marque Blanche",
      ar: "مسحوق النيلة الزرقاء المغربية | توريد بالجملة والعلامة الخاصة",
      es: "Polvo de Nila azul marroquí | Proveedor Mayorista y Marca Blanca",
    },
    metaDescription: {
      en: "Explore Moroccan Blue Nila Powder, its physical characteristics, traditional cosmetic context, verified specifications, packaging options and professional purchasing requirements.",
      fr: "Découvrez la poudre de Nila bleue marocaine, ses caractéristiques physiques, son contexte cosmétique traditionnel, ses spécifications et ses options d'achat professionnel.",
      ar: "استكشف مسحوق النيلة الزرقاء المغربية، وخصائصه الفيزيائية، وسياقه التجميلي التقليدي، ومواصفاته الموثقة، وخيارات التعبئة والشراء المهني.",
      es: "Explore el polvo de Nila azul marroquí, sus características físicas, contexto cosmético tradicional, especificaciones verificadas y opciones de compra profesional.",
    },
    shortDescription: {
      en: "Fine, vivid blue cosmetic powder sourced from Morocco for professional hammam formulations, spa masks, and private-label skincare lines, supplied with batch documentation on request.",
      fr: "Poudre cosmétique bleu vif d'origine marocaine destinée aux formulations de hammam, masques spa et gammes en marque blanche, fournie avec documentation de lot sur demande.",
      ar: "مسحوق تجميلي أزرق زاهٍ من المغرب مخصص لتركيبات الحمام المهنية وأقنعة المنتجعات وخطوط العلامة الخاصة، يُورَّد مع وثائق التشغيلة عند الطلب.",
      es: "Polvo cosmético azul intenso procedente de Marruecos para formulaciones de hammam, mascarillas spa y líneas de marca blanca, con documentación de lote bajo solicitud.",
    },
    highlights: [
      {
        en: "Ready-to-blend dry powder format for masks, scrubs, and cosmetic bases",
        fr: "Format poudre sèche prêt à mélanger pour masques, gommages et bases cosmétiques",
        ar: "صيغة مسحوق جاف جاهز للمزج في الأقنعة والمقشرات والقواعد التجميلية",
        es: "Formato en polvo seco listo para mezclar en mascarillas, exfoliantes y bases",
      },
      {
        en: "Batch-tracked supply from Industrial Zone, Morocco",
        fr: "Approvisionnement suivi par lot depuis la Zone Industrielle, Maroc",
        ar: "توريد متتبع برقم التشغيلة من المنطقة الصناعية بالمغرب",
        es: "Suministro con trazabilidad por lote desde Zona Industrial, Marruecos",
      },
      {
        en: "Available in bulk bags, HDPE pails, retail pouches, and Private Label jars",
        fr: "Disponible en sacs vrac, seaux PEHD, sachets et pots Marque Blanche",
        ar: "متوفر في أكياس جملة، دلاء HDPE، أكياس قائمة، وعبوات العلامة الخاصة",
        es: "Disponible en sacos a granel, cubos HDPE, bolsas y tarros Marca Blanca",
      },
      {
        en: "COA, SDS/MSDS, and INCI verification sheet available prior to order confirmation",
        fr: "COA, FDS/MSDS et fiche de vérification INCI disponibles avant confirmation de commande",
        ar: "شهادة التحليل COA وورقة السلامة SDS وبيان INCI متوفرة قبل تأكيد الطلب",
        es: "COA, FDS/MSDS y ficha de verificación INCI disponibles antes de confirmar pedido",
      },
    ],
    gradesOrFormats: [
      {
        en: "Standard Cosmetic Powder Grade",
        fr: "Grade Poudre Cosmétique Standard",
        ar: "درجة المسحوق التجميلي القياسي",
        es: "Grado Polvo Cosmético Estándar",
      },
      {
        en: "Fine-Sieved Spa and Formulation Grade (Particle spec confirmed per batch)",
        fr: "Grade Fin Tamisé Spa et Formulation (Granulométrie confirmée par lot)",
        ar: "درجة ناعمة منخولة للسبا والتركيبات (تُؤكد النعومة لكل تشغيلة)",
        es: "Grado Fino Tamizado Spa y Formulación (Granulometría confirmada por lote)",
      },
    ],
    packagingOptions: [
      { en: "100 g – 1 kg Barrier Pouch", fr: "Sachet Barrière 100 g – 1 kg", ar: "كيس عازل 100 جم – 1 كجم", es: "Bolsa Barrera 100 g – 1 kg" },
      { en: "5 kg / 10 kg / 25 kg Bulk Lined Bag", fr: "Sac Vrac Doublé 5 / 10 / 25 kg", ar: "كيس جملة مبطن 5 / 10 / 25 كجم", es: "Saco a Granel 5 / 10 / 25 kg" },
      { en: "Private Label Jar (50 g / 100 g / 250 g)", fr: "Pot Marque Blanche (50 / 100 / 250 g)", ar: "عبوة علامة خاصة (50 / 100 / 250 جم)", es: "Tarro Marca Blanca (50 / 100 / 250 g)" },
    ],
    gallery: [
      {
        src: "/images/products/raw-blue-nila-powder.webp",
        alt: {
          en: "Authentic Moroccan Blue Nila Powder natural granulation",
          fr: "Authentique poudre de Nila bleue marocaine à granulation naturelle",
          ar: "مسحوق النيلة الزرقاء المغربية الأصلي بحبيبات طبيعية",
          es: "Auténtico polvo de Nila azul marroquí de granulación natural",
        },
        caption: {
          en: "Moroccan Blue Nila Powder — authentic cosmetic powder granulation",
          fr: "Poudre de Nila bleue marocaine — granulation cosmétique authentique",
          ar: "مسحوق النيلة الزرقاء المغربية — درجة تجميلية أصيلة",
          es: "Polvo de Nila azul marroquí — granulación cosmética auténtica",
        },
        isAuthenticPhoto: true,
      },
    ],
    overview: [
      {
        en: "Moroccan Blue Nila Powder is a traditional vivid-blue cosmetic powder associated with southern Moroccan and Saharan beauty practices. In commercial B2B supply, the powder format is preferred by formulators, hammam operators, and skincare brands because it disperses rapidly into hydrosols, clays, black soap bases, and cream emulsions without mechanical crushing.",
        fr: "La poudre de Nila bleue marocaine est une poudre cosmétique bleu vif liée aux traditions de beauté du sud marocain et du Sahara. En approvisionnement B2B, le format poudre est privilégié par les formulateurs, spas hammam et marques de soins car il se disperse rapidement dans les hydrolats, argiles, savons noirs et émulsions sans broyage préalable.",
        ar: "مسحوق النيلة الزرقاء المغربية هو مسحوق تجميلي أزرق زاهٍ يرتبط بتقاليد العناية بالبشرة في جنوب المغرب والصحراء. في التوريد المهني B2B، يفضل المصنعون والحمامات والعلامات التجارية صيغة المسحوق لسرعة امتزاجه مع ماء الورد والغاسول والصابون البلدي والقواعد الكريمية دون الحاجة للطحن.",
        es: "El polvo de Nila azul marroquí es un polvo cosmético azul intenso vinculado a las tradiciones de belleza del sur de Marruecos y el Sáhara. En el suministro B2B, los formuladores, hammams y marcas prefieren el formato en polvo porque se dispersa fácilmente en hidrolatos, arcillas, jabón negro y emulsiones sin molienda previa.",
      },
      {
        en: "Because commercial Nila products in the marketplace vary widely in composition—ranging from botanical indigo preparations to mineral-carrier blends or formulated cosmetic pigments—we separate verified physical characteristics from batch-specific laboratory declarations, which are provided via COA and SDS upon quotation request.",
        fr: "Les produits commerciaux appelés Nila variant fortement sur le marché (préparations botaniques, supports minéraux ou mélanges pigmentaires formulés), nous distinguons clairement les caractéristiques physiques vérifiées des déclarations analytiques spécifiques à chaque lot (COA et FDS fournis sur demande).",
        ar: "نظراً لتفاوت تركيبات النيلة المتداولة في الأسواق بين محضرات نباتية أو حوامل معدنية أو تركيبات صبغية تجميلية، فإننا نميز بوضوح بين الخصائص الفيزيائية المؤكدة والبيانات المخبرية الخاصة بكل تشغيلة والتي تُسلَّم عبر شهادة التحليل COA وورقة السلامة SDS عند الطلب.",
        es: "Dado que los productos comerciales de Nila varían ampliamente en el mercado —desde preparaciones botánicas hasta mezclas minerales o pigmentos formulados—, separamos las características físicas verificadas de las declaraciones de laboratorio por lote (COA y FDS bajo solicitud).",
      },
    ],
    specs: [
      {
        label: { en: "Commercial Name", fr: "Nom commercial", ar: "الاسم التجاري", es: "Nombre comercial" },
        value: { en: "Moroccan Blue Nila Powder", fr: "Poudre de Nila bleue marocaine", ar: "مسحوق النيلة الزرقاء المغربية", es: "Polvo de Nila azul marroquí" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Physical Form", fr: "Forme physique", ar: "الشكل الفيزيائي", es: "Forma física" },
        value: { en: "Free-flowing dry powder", fr: "Poudre sèche fluide", ar: "مسحوق جاف ناعم", es: "Polvo seco fluido" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Color", fr: "Couleur", ar: "اللون", es: "Color" },
        value: { en: "Vivid royal / indigo blue", fr: "Bleu roi / indigo vif", ar: "أزرق نيلي زاهٍ", es: "Azul intenso / índigo vivo" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Origin / Dispatch", fr: "Origine / Expédition", ar: "المنشأ / الشحن", es: "Origen / Envío" },
        value: { en: "Morocco (Industrial Zone facility)", fr: "Maroc (Zone Industrielle)", ar: "المغرب (المنطقة الصناعية)", es: "Marruecos (Zona Industrial)" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "INCI et Ingredient Identity", fr: "INCI et identité des ingrédients", ar: "الاسم الدولي INCI وهوية المكونات", es: "INCI e identidad de ingredientes" },
        value: { en: "Verify via Batch COA / Formulation Sheet", fr: "Vérifié via COA de lot / Fiche formulation", ar: "يُؤكد عبر شهادة التحليل وورقة التركيبة", es: "Verificar vía COA de lote / Ficha técnica" },
        verificationStatus: "verify-coa",
      },
      {
        label: { en: "Particle / Mesh Size", fr: "Granulométrie / Mesh", ar: "حجم الجزيئات / النعومة", es: "Tamaño de partícula / Mesh" },
        value: { en: "Confirmed per batch specification", fr: "Confirmé selon spécification de lot", ar: "يُحدد حسب مواصفة التشغيلة", es: "Confirmado según especificación de lote" },
        verificationStatus: "verify-coa",
      },
      {
        label: { en: "Moisture et Contaminant Limits", fr: "Humidité et limites contaminants", ar: "الرطوبة وحدود الملوثات", es: "Humedad y límites de contaminantes" },
        value: { en: "Provided on Batch COA (Heavy metals / Micro)", fr: "Fourni sur COA de lot (Métaux lourds / Micro)", ar: "يُرفق في شهادة التحليل المخبرية", es: "Incluido en COA de lote (Metales pesados / Micro)" },
        verificationStatus: "verify-coa",
      },
      {
        label: { en: "Intended Use", fr: "Usage prévu", ar: "الاستخدام المخصص", es: "Uso previsto" },
        value: { en: "External cosmetic et hammam formulations", fr: "Formulations cosmétiques externes et hammam", ar: "تركيبات تجميلية خارجية واستخدامات الحمام", es: "Formulaciones cosméticas externas y hammam" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Storage et Shelf Life", fr: "Stockage et durée de conservation", ar: "التخزين وفترة الصلاحية", es: "Almacenamiento y vida útil" },
        value: { en: "Cool, dry, light-shielded; shelf life per batch label", fr: "Frais, sec, à l'abri de la lumière ; DLUO sur lot", ar: "مكان بارد وجاف وبعيد عن الضوء؛ الصلاحية على ملصق التشغيلة", es: "Fresco, seco y protegido de la luz; caducidad en lote" },
        verificationStatus: "verify-coa",
      },
    ],
    compositionIdentity: {
      summary: {
        en: "Responsible cosmetic sourcing requires verifying the exact chemical, mineral, or botanical identity of every Blue Nila batch before making regulatory filings (EU CPNP, US FDA MoCRA, GCC SFDA).",
        fr: "Un approvisionnement cosmétique responsable exige de vérifier l'identité chimique, minérale ou botanique exacte de chaque lot avant tout dépôt réglementaire (CPNP UE, FDA MoCRA, SFDA).",
        ar: "يتطلب التوريد التجميلي المسؤول التحقق الدقيق من الهوية الكيميائية أو المعدنية أو النباتية لكل تشغيلة قبل التسجيل التنظيمي في الأسواق المستهدفة.",
        es: "El abastecimiento cosmético responsable exige verificar la identidad química, mineral o botánica exacta de cada lote antes de realizar registros regulatorios.",
      },
      verifiedPoints: [
        {
          en: "Supplied exclusively for external cosmetic, spa, and formulation applications.",
          fr: "Fourni exclusivement pour des applications cosmétiques externes, spa et formulation.",
          ar: "يُورَّد حصرياً للاستخدامات التجميلية الخارجية والسبا والتركيبات.",
          es: "Suministrado exclusivamente para aplicaciones cosméticas externas, spa y formulación.",
        },
        {
          en: "Color stability and dispersion depend on carrier base (clay, hydrosol, soap, or oil/emulsion).",
          fr: "La stabilité de la couleur et la dispersion dépendent de la base porteuse (argile, hydrolat, savon ou émulsion).",
          ar: "يعتمد ثبات اللون والتشتت على القاعدة الحاملة (طين، ماء زهر، صابون، أو مستحلب).",
          es: "La estabilidad del color y la dispersión dependen de la base portadora.",
        },
      ],
      pendingVerificationPoints: [
        {
          en: "Exact INCI declaration and colorant CI index (provided in supplier technical dossier on request).",
          fr: "Déclaration INCI exacte et indice colorant CI (fournis dans le dossier technique sur demande).",
          ar: "بيان INCI الدقيق ورقم الصبغة CI (يُسلَّم في الملف الفني عند الطلب).",
          es: "Declaración INCI exacta e índice de colorante CI (entregados en dossier técnico bajo solicitud).",
        },
        {
          en: "Heavy metals, microbial count, and moisture % per lot via Certificate of Analysis (COA).",
          fr: "Métaux lourds, microbiologie et taux d'humidité par lot via Certificat d'Analyse (COA).",
          ar: "نسب المعادن الثقيلة والفحص الميكروبي والرطوبة لكل تشغيلة عبر شهادة التحليل.",
          es: "Metales pesados, recuento microbiológico y humedad por lote mediante COA.",
        },
      ],
    },
    preparationProcess: [
      {
        en: "Commercial Blue Nila Powder is prepared, sieved for uniform granulation, and packed in moisture-barrier liners to prevent clumping during international transit.",
        fr: "La poudre de Nila bleue commerciale est préparée, tamisée pour obtenir une granulométrie uniforme et conditionnée sous sachets barrière à l'humidité.",
        ar: "يُجهَّز مسحوق النيلة الزرقاء التجاري ويُنخل لضمان تجانس الحبيبات، ثم يُعبأ في بطانات عازلة للرطوبة لمنع التكتل أثناء الشحن الدولي.",
        es: "El polvo de Nila azul comercial se prepara, tamiza para lograr una granulación uniforme y se envasa con barrera antihumedad para el transporte internacional.",
      },
      {
        en: "Unlike unverified market claims, we do not automatically state that the powder is milled directly from our solid Nila Stone without batch-level production confirmation.",
        fr: "Contrairement aux affirmations non vérifiées du marché, nous n'affirmons pas automatiquement que la poudre provient du broyage direct de notre Pierre de Nila sans confirmation de production par lot.",
        ar: "على عكس الادعاءات غير الموثقة في السوق، لا نفترض تلقائياً أن المسحوق ناتج عن طحن حجر النيلة الصلب مباشرة دون توثيق مسار الإنتاج.",
        es: "A diferencia de afirmaciones no verificadas, no asumimos automáticamente que el polvo se obtenga moliendo directamente la Piedra de Nila sin confirmación de producción.",
      },
    ],
    traditionalContext: [
      {
        en: "In southern Morocco and Saharan regions, Nila has a long cultural history associated with traditional textiles (melhfa) and ceremonial beauty rituals, where small quantities were blended into local cleansing and softening body preparations.",
        fr: "Dans le sud du Maroc et les régions sahariennes, la Nila possède une longue histoire culturelle liée aux textiles traditionnels (melhfa) et aux rituels de beauté cérémoniels, où de petites quantités étaient intégrées aux soins corporels.",
        ar: "في جنوب المغرب والمناطق الصحراوية، ترتبط النيلة بتاريخ ثقافي عريق مع الملحفة الصحراوية وطقوس العناية التقليدية، حيث تُدمج كميات مدروسة في خلطات الحمام والعناية بالبشرة.",
        es: "En el sur de Marruecos y las regiones saharianas, la Nila tiene una larga historia cultural vinculada a los textiles tradicionales y rituales de belleza ceremonial.",
      },
    ],
    cosmeticApplications: {
      intro: {
        en: "Formulators and spa professionals integrate Blue Nila Powder into rinse-off and body-care products where vivid indigo coloration and traditional Moroccan positioning are desired.",
        fr: "Les formulateurs et professionnels du spa intègrent la poudre de Nila bleue dans des soins rincés et rituels corporels recherchant une teinte indigo et un positionnement marocain authentique.",
        ar: "يدمج مصنعو مستحضرات التجميل وخبراء السبا مسحوق النيلة الزرقاء في منتجات الشطف والعناية بالجسم لإضفاء اللون النيلي والهوية المغربية التقليدية.",
        es: "Los formuladores y spas integran el polvo de Nila azul en productos de aclarado y cuidado corporal.",
      },
      applications: [
        {
          title: { en: "Hammam Body et Face Masks", fr: "Masques Corps et Visage Hammam", ar: "أقنعة الوجه والجسم للحمام", es: "Mascarillas Corporales y Faciales" },
          detail: {
            en: "Blended in small ratios with rose water, botanical hydrosols, or cosmetic clays for rinse-off spa treatments.",
            fr: "Mélangée en faibles proportions avec de l'eau de rose, des hydrolats ou des argiles cosmétiques pour soins rincés.",
            ar: "يُمزج بنسب مدروسة مع ماء الورد أو الطين التجميلي لعلاجات السبا القابلة للشطف.",
            es: "Mezclado en bajas proporciones con agua de rosas o arcillas cosméticas para tratamientos de aclarado.",
          },
        },
        {
          title: { en: "Exfoliating Sugar et Salt Scrubs", fr: "Gommages Sucre et Sel", ar: "مقشرات السكر والملح", es: "Exfoliantes de Azúcar y Sal" },
          detail: {
            en: "Used as a colorant and traditional active-story ingredient in whipped body scrubs and black soap blends.",
            fr: "Utilisée comme ingrédient colorant et actif traditionnel dans les gommages fouettés et savons noirs.",
            ar: "يُستخدم كمكون لوني وتراثي في مقشرات الجسم والصابون المغربي.",
            es: "Utilizado como ingrediente colorante y tradicional en exfoliantes corporales y jabón negro.",
          },
        },
        {
          title: { en: "Private Label Skincare Lines", fr: "Gammes Soins Marque Blanche", ar: "خطوط العناية بالعلامة الخاصة", es: "Líneas de Cuidado Marca Blanca" },
          detail: {
            en: "Packaged as standalone cosmetic powder in UV-protected jars or pouches with compliant INCI labeling.",
            fr: "Conditionnée en poudre cosmétique pure dans des pots anti-UV ou sachets avec étiquetage INCI conforme.",
            ar: "يُعبأ كمسحوق تجميلي مستقل في عبوات محمية من الضوء مع ملصق INCI مطابق.",
            es: "Envasado como polvo cosmético en tarros con protección UV o bolsas con etiquetado INCI.",
          },
        },
      ],
    },
    qualityAndAuthenticity: [
      {
        en: "Every commercial shipment is assigned a batch identifier for traceability from our Industrial Zone facility in Morocco. Buyers should always evaluate color uniformity, absence of foreign particulates, moisture dryness, and request a batch COA before scaling.",
        fr: "Chaque expédition commerciale reçoit un numéro de lot assurant la traçabilité depuis notre site en Zone Industrielle au Maroc. Les acheteurs doivent vérifier l'uniformité de couleur, l'absence d'impuretés et demander un COA de lot.",
        ar: "تحصل كل شحنة تجارية على رمز تشغيلة للتتبع من منشأتنا في المنطقة الصناعية بالمغرب، مع التوصية بفحص تجانس اللون والجفاف وطلب شهادة التحليل قبل التوريد الكمي.",
        es: "Cada envío comercial recibe un identificador de lote para su trazabilidad desde nuestra instalación en Zona Industrial, Marruecos.",
      },
    ],
    bulkPurchasing: [
      {
        en: "Supplied in wholesale quantities (5 kg, 10 kg, 25 kg) with international courier and freight support via DHL, FedEx, Aramex, TNT, EMS, and Chronopost. Payment options include Attijariwafa Bank wire transfer, Wise, Western Union, MoneyGram, and card payments.",
        fr: "Fourni en quantités de gros (5 kg, 10 kg, 25 kg) avec expédition internationale via DHL, FedEx, Aramex, TNT, EMS et Chronopost. Paiements par virement Attijariwafa Bank, Wise, Western Union, MoneyGram ou carte.",
        ar: "يتوفر بكميات الجملة (5 كجم، 10 كجم، 25 كجم) مع الشحن الدولي عبر DHL وFedEx وAramex وTNT وEMS وChronopost، وخيارات دفع متعددة تشمل التحويل البنكي وWise وWestern Union.",
        es: "Suministrado al por mayor (5 kg, 10 kg, 25 kg) con envíos internacionales vía DHL, FedEx, Aramex, TNT, EMS y Chronopost.",
      },
    ],
    privateLabel: [
      {
        en: "We support OEM and Private Label programs for beauty brands and spa chains, offering custom jar/pouch filling, waterproof label application, and batch-code printing.",
        fr: "Nous accompagnons les programmes OEM et Marque Blanche avec remplissage sur mesure en pots ou sachets, étiquetage résistant à l'eau et impression de numéro de lot.",
        ar: "ندعم برامج العلامة الخاصة للعلامات التجارية والمنتجعات مع تعبئة مخصصة في عبوات أو أكياس وطباعة ملصقات مقاومة للماء ورمز التشغيلة.",
        es: "Apoyamos programas OEM y de Marca Blanca con envasado personalizado en tarros o bolsas y codificación de lote.",
      },
    ],
    storageAndPrecautions: [
      {
        en: "For external cosmetic use only. Store in a tightly sealed, opaque container away from moisture and direct sunlight. Conduct a patch test and regulatory colorant check for your target market before finished-product launch. Rinse-off use is recommended to avoid temporary blue staining on textiles or porous surfaces.",
        fr: "Usage cosmétique externe uniquement. Conserver dans un contenant opaque hermétique à l'abri de l'humidité et de la lumière. Effectuer un test cutané et vérifier la conformité réglementaire des colorants avant lancement. L'usage en soin rincé est recommandé pour éviter toute coloration temporaire des textiles.",
        ar: "للاستخدام التجميلي الخارجي فقط. يُحفظ في عبوة معتمة محكمة الإغلاق بعيداً عن الرطوبة وأشعة الشمس. يُنصح بإجراء اختبار تحسس ومراجعة اللوائح التنظيمية قبل الإطلاق التجاري، واستخدامه في مستحضرات الشطف لتفادي تلوين الأقمشة.",
        es: "Solo para uso cosmético externo. Almacenar en envase opaco hermético lejos de la humedad y la luz solar. Se recomienda uso en productos con aclarado para evitar manchas temporales en tejidos.",
      },
    ],
    faqs: [
      {
        question: {
          en: "Can you confirm the exact INCI name and COA before we place a bulk order?",
          fr: "Pouvez-vous confirmer le nom INCI exact et le COA avant une commande en gros ?",
          ar: "هل يمكنكم تأكيد الاسم الدولي INCI وشهادة التحليل COA قبل طلب الجملة؟",
          es: "¿Pueden confirmar el nombre INCI exacto y el COA antes de un pedido al por mayor?",
        },
        answer: {
          en: "Yes. Use our Request a Quote / Documentation form to specify your destination market (EU, US, GCC, UK) and we will provide the current batch documentation dossier.",
          fr: "Oui. Utilisez notre formulaire de demande de devis / documentation en précisant votre marché cible (UE, US, GCC, UK) pour recevoir le dossier documentaire du lot.",
          ar: "نعم. استخدم نموذج طلب عرض السعر والوثائق مع تحديد السوق المستهدف وسنزودك بملف وثائق التشغيلة الحالية.",
          es: "Sí. Utilice nuestro formulario de solicitud de presupuesto y documentación indicando su mercado de destino.",
        },
      },
      {
        question: {
          en: "Is Blue Nila Powder suitable for leave-on creams or only rinse-off products?",
          fr: "La poudre de Nila bleue convient-elle aux crèmes sans rinçage ou uniquement aux soins rincés ?",
          ar: "هل يناسب مسحوق النيلة الكريمات التي تبقى على البشرة أم منتجات الشطف فقط؟",
          es: "¿El polvo de Nila azul es apto para cremas sin aclarado o solo para productos con aclarado?",
        },
        answer: {
          en: "Because Blue Nila is an intense blue colorant powder, rinse-off masks, scrubs, and hammam cleansers are the most common commercial applications. Leave-on use requires very low inclusion rates and stability/staining validation by your formulator.",
          fr: "En raison de son pouvoir colorant bleu intense, les masques rincés, gommages et soins hammam sont les applications les plus courantes. L'usage sans rinçage exige des dosages très faibles et des tests de stabilité.",
          ar: "نظراً لشدة لونه الأزرق، تُعد أقنعة الشطف والمقشرات ومنتجات الحمام الاستخدام الأكثر شيوعاً، بينما تتطلب الكريمات غير المشطوفة نسباً ضئيلة جداً واختبارات ثبات.",
          es: "Debido a su intenso poder colorante azul, las mascarillas con aclarado y exfoliantes son las aplicaciones más habituales.",
        },
      },
    ],
    relatedArticleSlugs: [
      "blue-nila-powder-vs-stone-guide",
      "understanding-blue-nila-composition-inci",
      "private-label-blue-nila-sourcing-guide",
    ],
  },

  "blue-nila-stone": {
    id: "blue-nila-stone",
    slug: "blue-nila-stone",
    category: {
      en: "Moroccan Blue Nila — Solid Stone Format",
      fr: "Nila Bleue Marocaine — Format Pierre Solide",
      ar: "النيلة الزرقاء المغربية — صيغة الحجر الصلب",
      es: "Nila Azul Marroquí — Formato Piedra Sólida",
    },
    name: {
      en: "Moroccan Blue Nila Stone",
      fr: "Pierre de Nila bleue marocaine",
      ar: "حجر النيلة الزرقاء المغربية",
      es: "Piedra de Nila azul marroquí",
    },
    h1: {
      en: "Moroccan Blue Nila Stone — Traditional Solid Format",
      fr: "Pierre de Nila bleue marocaine — Format solide traditionnel",
      ar: "حجر النيلة الزرقاء المغربية — الصيغة الصلبة التقليدية",
      es: "Piedra de Nila azul marroquí — Formato sólido tradicional",
    },
    seoTitle: {
      en: "Moroccan Blue Nila Stone | Wholesale and Private Label",
      fr: "Pierre de Nila bleue marocaine | Vente en Gros et Marque Blanche",
      ar: "حجر النيلة الزرقاء المغربية | توريد بالجملة والعلامة الخاصة",
      es: "Piedra de Nila azul marroquí | Venta al por Mayor y Marca Blanca",
    },
    metaDescription: {
      en: "Discover Moroccan Blue Nila Stone, its traditional solid presentation, physical characteristics, verified composition, packaging and professional sourcing options.",
      fr: "Découvrez la Pierre de Nila bleue marocaine, sa présentation solide traditionnelle, ses caractéristiques physiques, sa composition et ses options d'approvisionnement.",
      ar: "تعرّف على حجر النيلة الزرقاء المغربية، وتقديمه الصلب التقليدي، وخصائصه الفيزيائية، وخيارات التعبئة والتوريد المهني.",
      es: "Descubra la Piedra de Nila azul marroquí, su presentación sólida tradicional, características físicas, composición y opciones de suministro profesional.",
    },
    shortDescription: {
      en: "Traditional solid block / stone presentation of Moroccan Blue Nila supplied in cushioned export pails and custom retail boxes for apothecary brands, hammams, and specialty distributors.",
      fr: "Présentation solide traditionnelle de Nila bleue marocaine fournie en seaux d'exportation protégés et coffrets sur mesure pour herboristeries, hammams et distributeurs spécialisés.",
      ar: "التقديم الصلب التقليدي للنيلة الزرقاء المغربية، يُورَّد في عبوات محمية للتصدير وعلب مخصصة لمتاجر العطارة التجميلية والحمامات والموزعين.",
      es: "Presentación sólida tradicional de Nila azul marroquí suministrada en envases protegidos de exportación y cajas personalizadas para spas y distribuidores.",
    },
    highlights: [
      {
        en: "Traditional solid block format valued in authentic Moroccan apothecary retail",
        fr: "Format bloc solide traditionnel prisé en herboristerie et vente au détail marocaine",
        ar: "صيغة حجرية صلبة تقليدية مطلوبة في متاجر التجميل المغربية الأصيلة",
        es: "Formato sólido tradicional valorado en tiendas de cosmética marroquí",
      },
      {
        en: "Requires rigid shock-protective packaging (HDPE pails / compartmentalized boxes)",
        fr: "Nécessite un emballage rigide antichoc (seaux PEHD / boîtes compartimentées)",
        ar: "يتطلب تغليفاً صلباً مقاوماً للصدمات (دلاء HDPE أو علب مقسمة)",
        es: "Requiere envase rígido antigolpes (cubos HDPE / cajas compartimentadas)",
      },
      {
        en: "Composition and preparation method (natural vs. compressed solid) verified per batch",
        fr: "Composition et méthode de préparation (solide naturel vs compressé) vérifiées par lot",
        ar: "تُوثَّق التركيبة وطريقة التحضير (صلب طبيعي أم مضغوط) لكل تشغيلة",
        es: "Composición y método de preparación verificados por lote",
      },
      {
        en: "Available for wholesale bulk export and Private Label gift/apothecary sets",
        fr: "Disponible pour l'exportation en gros et les coffrets Marque Blanche",
        ar: "متوفر للتصدير بالجملة ومجموعات العلامة الخاصة",
        es: "Disponible para exportación al por mayor y sets de Marca Blanca",
      },
    ],
    gradesOrFormats: [
      {
        en: "Irregular / Raw-Cut Solid Pieces",
        fr: "Morceaux Solides Bruts / Irréguliers",
        ar: "قطع صلبة غير منتظمة / تقليدية",
        es: "Piezas Sólidas Irregulares / Tradicionales",
      },
      {
        en: "Portioned Retail Blocks (Weight confirmed per order)",
        fr: "Blocs Portionnés Détail (Poids confirmé par commande)",
        ar: "كتل مقسمة للتجزئة (يُؤكد الوزن حسب الطلب)",
        es: "Bloques Porcionados para Venta (Peso confirmado por pedido)",
      },
    ],
    packagingOptions: [
      { en: "1 kg / 5 kg / 10 kg Cushioned HDPE Pail", fr: "Seau PEHD Protégé 1 / 5 / 10 kg", ar: "دلو HDPE محمي 1 / 5 / 10 كجم", es: "Cubo HDPE Protegido 1 / 5 / 10 kg" },
      { en: "Private Label Rigid Apothecary Box", fr: "Coffret Rigide Marque Blanche", ar: "علبة صلبة للعلامة الخاصة", es: "Caja Rígida Marca Blanca" },
    ],
    gallery: [
      {
        src: "/images/products/blue-nila-stone-hero.webp",
        alt: {
          en: "Authentic Moroccan Blue Nila Stone solid pieces on traditional white cloth",
          fr: "Authentiques pierres solides de Nila bleue marocaine sur tissu blanc",
          ar: "قطع حجر النيلة الزرقاء المغربية الأصيلة على قماش أبيض تقليدي",
          es: "Auténticas piezas sólidas de Piedra de Nila azul marroquí sobre tela blanca",
        },
        caption: {
          en: "Moroccan Blue Nila Stone — authentic solid block presentation",
          fr: "Pierre de Nila bleue marocaine — présentation solide authentique",
          ar: "حجر النيلة الزرقاء المغربية — التقديم الصلب الأصيل",
          es: "Piedra de Nila azul marroquí — presentación sólida auténtica",
        },
        isAuthenticPhoto: true,
      },
    ],
    overview: [
      {
        en: "Moroccan Blue Nila Stone is the traditional solid presentation of Blue Nila, widely recognized in Moroccan herbalist and hammam retail. Rather than being poured as a loose powder, the solid block allows end-users and spa practitioners to shave, crush, or rub a small amount directly with water or rose water prior to application.",
        fr: "La Pierre de Nila bleue marocaine est la présentation solide traditionnelle de la Nila, largement reconnue dans les herboristeries et hammams au Maroc. Le bloc solide permet aux utilisateurs et praticiens spa de gratter ou dissoudre une petite quantité au moment de l'usage.",
        ar: "حجر النيلة الزرقاء المغربية هو التقديم الصلب التقليدي للنيلة، والمعروف في متاجر العطارة والحمامات المغربية، حيث يتيح للمستخدم أو مختص السبا كشط أو تذويب كمية صغيرة بالماء أو ماء الورد عند التحضير مباشرة.",
        es: "La Piedra de Nila azul marroquí es la presentación sólida tradicional de la Nila. El bloque sólido permite raspar o disolver una pequeña cantidad con agua o agua de rosas justo antes de su aplicación.",
      },
      {
        en: "Important technical note: in the wider cosmetic trade, 'Nila Stone' may refer to a compressed indigo/mineral block, a natural mineral piece, or a formulated solid preparation. We do not describe Nila Stone as an unprocessed natural mineral without batch verification, and we confirm the exact preparation method in writing prior to bulk purchase.",
        fr: "Note technique importante : sur le marché, le terme « Pierre de Nila » peut désigner un bloc compressé, une matière minérale ou une préparation solide formulée. Nous ne qualifions pas le produit de minéral brut non transformé sans vérification de lot.",
        ar: "ملاحظة فنية مهمة: قد يُطلق مسمى «حجر النيلة» في السوق على كتل مضغوطة أو مواد معدنية أو محضرات صلبة مركبة. لذلك لا نصف المنتج كمعدن خام غير معالج دون توثيق، ونؤكد طريقة التحضير كتابياً قبل الشراء.",
        es: "Nota técnica importante: en el comercio, 'Piedra de Nila' puede referirse a un bloque comprimido, una pieza mineral o una preparación sólida formulada. Confirmamos el método exacto por escrito antes de la compra.",
      },
    ],
    specs: [
      {
        label: { en: "Commercial Name", fr: "Nom commercial", ar: "الاسم التجاري", es: "Nombre comercial" },
        value: { en: "Moroccan Blue Nila Stone", fr: "Pierre de Nila bleue marocaine", ar: "حجر النيلة الزرقاء المغربية", es: "Piedra de Nila azul marroquí" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Physical Form", fr: "Forme physique", ar: "الشكل الفيزيائي", es: "Forma física" },
        value: { en: "Solid block / piece", fr: "Bloc / morceau solide", ar: "حجر / كتلة صلبة", es: "Bloque / pieza sólida" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Color et Surface", fr: "Couleur et surface", ar: "اللون والسطح", es: "Color y superficie" },
        value: { en: "Deep blue matte / chalky-friable surface", fr: "Bleu profond mat / surface légèrement friable", ar: "أزرق داكن مطفي / سطح قابل للكشط", es: "Azul profundo mate / superficie ligeramente friable" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Preparation Method", fr: "Méthode de préparation", ar: "طريقة التحضير", es: "Método de preparación" },
        value: { en: "Verify via Supplier Spec (Natural vs. Compressed)", fr: "Vérifié via fiche fournisseur (Naturel vs Compressé)", ar: "يُؤكد عبر ورقة المورد (طبيعي أم مضغوط)", es: "Verificar vía ficha técnica (Natural vs. Comprimido)" },
        verificationStatus: "verify-coa",
      },
      {
        label: { en: "Unit Weight et Dimensions", fr: "Poids unitaire et dimensions", ar: "الوزن والأبعاد", es: "Peso unitario y dimensiones" },
        value: { en: "Variable / custom-portioned per order", fr: "Variable / portionné selon commande", ar: "متغير / مقسم حسب الطلب", es: "Variable / porcionado según pedido" },
        verificationStatus: "verify-coa",
      },
      {
        label: { en: "INCI et Composition", fr: "INCI et composition", ar: "الاسم الدولي INCI والتركيبة", es: "INCI y composición" },
        value: { en: "Verify via Batch COA / Formulation Sheet", fr: "Vérifié via COA de lot / Fiche formulation", ar: "يُؤكد عبر شهادة التحليل وورقة التركيبة", es: "Verificar vía COA de lote / Ficha técnica" },
        verificationStatus: "verify-coa",
      },
      {
        label: { en: "Protective Packaging", fr: "Emballage protecteur", ar: "التغليف الواقي", es: "Envase protector" },
        value: { en: "Shock-cushioned HDPE pails or rigid boxes", fr: "Seaux PEHD amortis ou boîtes rigides", ar: "دلاء HDPE مبطنة أو علب صلبة", es: "Cubos HDPE acolchados o cajas rígidas" },
        verificationStatus: "confirmed",
      },
      {
        label: { en: "Intended Use", fr: "Usage prévu", ar: "الاستخدام المخصص", es: "Uso previsto" },
        value: { en: "External cosmetic et traditional hammam rituals", fr: "Usage cosmétique externe et rituels hammam", ar: "الاستخدام التجميلي الخارجي وطقوس الحمام", es: "Uso cosmético externo y rituales de hammam" },
        verificationStatus: "confirmed",
      },
    ],
    compositionIdentity: {
      summary: {
        en: "Buyers importing Blue Nila Stone for retail or spa use must confirm whether the solid piece is a compressed cosmetic block or a natural/mineral-bound material, along with its full INCI declaration.",
        fr: "Les acheteurs important la Pierre de Nila doivent confirmer s'il s'agit d'un bloc cosmétique compressé ou d'une matière minérale liée, ainsi que sa déclaration INCI complète.",
        ar: "يجب على مستوردي حجر النيلة التأكد من كون القطعة الصلبة كتلة تجميلية مضغوطة أم مادة معدنية، مع الحصول على بيان INCI الكامل.",
        es: "Los compradores deben confirmar si la pieza sólida es un bloque cosmético comprimido o un material mineral, junto con su declaración INCI completa.",
      },
      verifiedPoints: [
        {
          en: "Solid presentation reduces airborne dust during retail display and traditional hand-rubbing.",
          fr: "La présentation solide réduit la poussière en rayon et lors de l'usage traditionnel.",
          ar: "يقلل الشكل الصلب من تطاير الغبار أثناء العرض التجاري والاستخدام اليدوي.",
          es: "La presentación sólida reduce el polvo en suspensión durante la exhibición y el uso.",
        },
      ],
      pendingVerificationPoints: [
        {
          en: "Relationship to Blue Nila Powder (whether produced via separate molding/compression or shared base).",
          fr: "Lien avec la Poudre de Nila (moulage/compression séparé ou base commune).",
          ar: "العلاقة مع مسحوق النيلة (هل يُنتجان من قاعدة مشتركة أم بمسارين منفصلين).",
          es: "Relación con el Polvo de Nila (compresión separada o base común).",
        },
        {
          en: "Exact piece weight tolerance, moisture limit, and COA contaminant limits.",
          fr: "Tolérance de poids par pièce, taux d'humidité et limites de contaminants COA.",
          ar: "هامش وزن القطعة ونسبة الرطوبة وحدود الملوثات في شهادة التحليل.",
          es: "Tolerancia de peso por pieza, límite de humedad y límites de contaminantes COA.",
        },
      ],
    },
    preparationProcess: [
      {
        en: "Solid Nila pieces are inspected for color consistency, dried under controlled conditions, and packed with internal cushioning to minimize powdering or chipping during export.",
        fr: "Les morceaux solides sont contrôlés pour l'homogénéité de teinte, séchés sous conditions maîtrisées et emballés avec calage antichoc pour limiter l'effritement.",
        ar: "تُفحص قطع النيلة الصلبة لضمان تجانس اللون، وتُجفف في ظروف مضبوطة، ثم تُعبأ مع حشوات واقية لتقليل التكسر أثناء التصدير.",
        es: "Las piezas sólidas se inspeccionan en uniformidad de color, se secan de forma controlada y se embalan con amortiguación para evitar roturas.",
      },
    ],
    traditionalContext: [
      {
        en: "In Moroccan souks and traditional hammam kits, Nila has historically been sold in solid chunks alongside ghassoul and black soap, allowing households to crush only the portion needed for each ritual.",
        fr: "Dans les souks marocains et coffrets hammam traditionnels, la Nila est historiquement vendue en morceaux solides permettant de ne prélever que la quantité nécessaire à chaque rituel.",
        ar: "في الأسواق المغربية ومجموعات الحمام التقليدية، عُرفت النيلة تاريخياً على شكل قطع صلبة تتيح تحضير الكمية المطلوبة لكل جلسة فقط.",
        es: "En los zocos marroquíes y sets tradicionales de hammam, la Nila se ha vendido históricamente en trozos sólidos para preparar solo la porción necesaria.",
      },
    ],
    cosmeticApplications: {
      intro: {
        en: "Blue Nila Stone is primarily positioned for tactile retail merchandising, traditional hammam kits, and artisanal spa preparation.",
        fr: "La Pierre de Nila bleue est principalement destinée au commerce de détail expérientiel, aux coffrets hammam et aux préparations artisanales en spa.",
        ar: "يُخصص حجر النيلة الزرقاء أساساً لمتاجر التجزئة التقليدية ومجموعات الحمام الفاخرة والتحضير الحرفي في المنتجعات.",
        es: "La Piedra de Nila azul se orienta principalmente a la venta minorista especializada, sets de hammam y preparación artesanal en spas.",
      },
      applications: [
        {
          title: { en: "Traditional Hammam et Spa Kits", fr: "Coffrets Hammam et Spa", ar: "مجموعات الحمام والسبا", es: "Sets de Hammam y Spa" },
          detail: {
            en: "Included as a heritage solid piece for guests or practitioners to grate into warm water or rose hydrosol.",
            fr: "Incluse comme pièce solide traditionnelle à râper dans de l'eau tiède ou de l'hydrolat de rose.",
            ar: "تُرفق كقطعة تقليدية تُبشر أو تُذوَّب في الماء الدافئ أو ماء الورد.",
            es: "Incluida como pieza sólida tradicional para rallar en agua tibia o hidrolato de rosas.",
          },
        },
        {
          title: { en: "Apothecary et Boutique Retail", fr: "Herboristerie et Boutique", ar: "متاجر العطارة والبوتيكات", es: "Botica y Tiendas Especializadas" },
          detail: {
            en: "Strong visual shelf appeal in glass jars or compartmentalized gift boxes.",
            fr: "Forte attractivité visuelle en bocaux verre ou coffrets compartimentés.",
            ar: "جاذبية بصرية عالية عند العرض في عبوات زجاجية أو علب هدايا مقسمة.",
            es: "Gran atractivo visual en tarros de cristal o cajas de regalo compartimentadas.",
          },
        },
      ],
    },
    qualityAndAuthenticity: [
      {
        en: "Evaluate Blue Nila Stone by structural integrity (minimal excess dust in the container), consistent deep indigo hue throughout the cross-section, and verified batch documentation.",
        fr: "Évaluez la Pierre de Nila selon sa tenue mécanique (peu de poussière libre), l'homogénéité de la teinte bleu indigo dans la masse et la documentation de lot.",
        ar: "يُقيَّم حجر النيلة بتماسك القطعة وقلة الفتات، وتجانس اللون الأزرق النيلي في العمق، وتوفر وثائق التشغيلة.",
        es: "Evalúe la Piedra de Nila por su integridad estructural, uniformidad del tono azul en todo el bloque y documentación de lote.",
      },
    ],
    bulkPurchasing: [
      {
        en: "Exported in cushioned HDPE pails (1 kg, 5 kg, 10 kg) to protect solid blocks during air or sea transit via DHL, FedEx, Aramex, TNT, EMS, or Chronopost.",
        fr: "Exportée en seaux PEHD amortis (1 kg, 5 kg, 10 kg) pour protéger les blocs solides durant le transport aérien ou maritime.",
        ar: "يُصدَّر في دلاء HDPE مبطنة (1، 5، 10 كجم) لحماية الكتل الصلبة أثناء الشحن الجوي أو البحري.",
        es: "Exportado en cubos HDPE acolchados (1 kg, 5 kg, 10 kg) para proteger los bloques sólidos durante el transporte.",
      },
    ],
    privateLabel: [
      {
        en: "Custom portioned blocks packed in branded rigid boxes or apothecary jars with full regulatory label support.",
        fr: "Blocs portionnés sur mesure en boîtes rigides ou bocaux à votre marque avec support d'étiquetage réglementaire.",
        ar: "قطع مقسمة حسب الطلب في علب صلبة أو عبوات زجاجية تحمل علامتك التجارية.",
        es: "Bloques porcionados a medida en cajas rígidas o tarros con su marca y soporte de etiquetado.",
      },
    ],
    storageAndPrecautions: [
      {
        en: "Keep dry and sealed; humidity can soften solid Nila blocks. For external cosmetic use only. Handle over washable surfaces to prevent temporary pigment transfer.",
        fr: "Conserver au sec et fermé hermétiquement ; l'humidité peut ramollir les blocs. Usage externe uniquement. Manipuler sur surface lavable.",
        ar: "يُحفظ في مكان جاف ومحكم الإغلاق؛ فالرطوبة قد تليّن الكتل الصلبة. للاستخدام التجميلي الخارجي فقط.",
        es: "Mantener seco y cerrado; la humedad puede reblandecer los bloques. Solo uso cosmético externo.",
      },
    ],
    faqs: [
      {
        question: {
          en: "Is Blue Nila Stone always 100% raw mineral, or can it be a compressed block?",
          fr: "La Pierre de Nila est-elle toujours un minéral brut ou peut-elle être un bloc compressé ?",
          ar: "هل حجر النيلة معدن خام دائماً أم قد يكون كتلة مضغوطة؟",
          es: "¿La Piedra de Nila es siempre mineral puro o puede ser un bloque comprimido?",
        },
        answer: {
          en: "Commercial Blue Nila Stone varies across suppliers. We never assume or mislabel it as an unprocessed natural mineral; we confirm the exact preparation method and INCI composition in the technical dossier for each batch.",
          fr: "La présentation varie selon les producteurs. Nous ne l'étiquetons jamais comme minéral brut sans preuve et confirmons la méthode exacte et l'INCI dans le dossier technique de chaque lot.",
          ar: "يختلف التصنيع بين الموردين؛ لذلك لا نصفه كمعدن خام دون إثبات، ونؤكد طريقة التحضير وتركيبة INCI في الملف الفني لكل تشغيلة.",
          es: "Varía según el productor. No lo etiquetamos como mineral sin procesar sin respaldo y confirmamos el método exacto e INCI en el dossier técnico de cada lote.",
        },
      },
      {
        question: {
          en: "Should a cosmetic manufacturer buy Powder or Stone?",
          fr: "Un fabricant cosmétique doit-il acheter la Poudre ou la Pierre ?",
          ar: "هل الأفضل لمصنّع مستحضرات التجميل شراء المسحوق أم الحجر؟",
          es: "¿Un fabricante cosmético debe comprar Polvo o Piedra?",
        },
        answer: {
          en: "Manufacturers formulating creams, masks, or scrubs typically choose Blue Nila Powder for direct dosing and dispersion, while apothecary retailers and traditional hammam kit brands often choose Blue Nila Stone for its tactile heritage presentation.",
          fr: "Les fabricants choisissent généralement la Poudre pour le dosage direct, tandis que les boutiques et coffrets hammam apprécient la Pierre pour sa présentation traditionnelle.",
          ar: "يفضل المصنعون المسحوق لسهولة الوزن والمزج المباشر، بينما تختار متاجر التجزئة ومجموعات الحمام الحجر لشكله التراثي المميز.",
          es: "Los fabricantes suelen elegir el Polvo para dosificación directa, mientras que las tiendas y sets de hammam eligen la Piedra por su presentación tradicional.",
        },
      },
    ],
    relatedArticleSlugs: [
      "blue-nila-powder-vs-stone-guide",
      "quality-evaluation-blue-nila-authenticity",
      "traditional-moroccan-blue-nila-origin",
    ],
  },
};
