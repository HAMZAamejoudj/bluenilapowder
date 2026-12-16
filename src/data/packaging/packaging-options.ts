import type { Locale } from "@/i18n/routing";

export interface PackagingTier {
  id: string;
  format: "powder" | "stone" | "both";
  category: "bulk" | "retail";
  code: string;
  title: Record<Locale, string>;
  capacity: string;
  material: Record<Locale, string>;
  closure: Record<Locale, string>;
  moqNote: Record<Locale, string>;
  useCase: Record<Locale, string>;
}

export const PACKAGING_TIERS: PackagingTier[] = [
  {
    id: "bulk-liner-bag",
    format: "powder",
    category: "bulk",
    code: "PKG-B01",
    title: {
      en: "Double-Lined Kraft / Woven Bulk Bag",
      fr: "Sac Vrac Kraft / Tissé Double Doublure",
      ar: "كيس جملة مزدوج البطانة (كرافت / منسوج)",
      es: "Saco a Granel Kraft / Tejido Doble Capa",
    },
    capacity: "5 kg / 10 kg / 25 kg (Confirm on quote)",
    material: {
      en: "Food and cosmetic-grade inner PE liner inside moisture-barrier outer bag",
      fr: "Doublure PE de grade cosmétique dans un sac extérieur barrière à l'humidité",
      ar: "بطانة داخلية من البولي إيثيلين بدرجة تجميلية داخل كيس خارجي عازل للرطوبة",
      es: "Revestimiento interior de PE grado cosmético en saco exterior antihumedad",
    },
    closure: {
      en: "Heat-sealed inner liner with stitched or zip-sealed outer closure and batch label",
      fr: "Doublure thermoscellée avec fermeture extérieure cousue et étiquette de lot",
      ar: "بطانة داخلية محكمة الإغلاق بالحرارة مع إغلاق خارجي وملصق رقم التشغيلة",
      es: "Revestimiento termosellado con cierre exterior cosido y etiqueta de lote",
    },
    moqNote: {
      en: "Wholesale and industrial manufacturing orders (MOQ confirmed per destination)",
      fr: "Commandes grossistes et industrielles (MOQ confirmé selon destination)",
      ar: "طلبات الجملة والتصنيع الصناعي (يُؤكد الحد الأدنى حسب الوجهة)",
      es: "Pedidos mayoristas e industriales (MOQ confirmado según destino)",
    },
    useCase: {
      en: "Cosmetic formulators, hammam supply chains, and regional repacking",
      fr: "Formulateurs cosmétiques, spas hammam et reconditionnement régional",
      ar: "مصنعو مستحضرات التجميل، الحمامات المغربية، وإعادة التعبئة الإقليمية",
      es: "Formuladores cosméticos, cadenas de hammam y reenvasado regional",
    },
  },
  {
    id: "bulk-hdpe-pail",
    format: "both",
    category: "bulk",
    code: "PKG-B02",
    title: {
      en: "Tamper-Evident HDPE Drum / Pail",
      fr: "Fût / Seau PEHD Inviolable",
      ar: "برميل / دلو HDPE محكم الإغلاق",
      es: "Bidón / Cubo HDPE con Precinto",
    },
    capacity: "1 kg / 5 kg / 10 kg / 20 kg (Confirm on quote)",
    material: {
      en: "Opaque UV-protective high-density polyethylene container with inner liner",
      fr: "Contenant PEHD opaque anti-UV avec doublure intérieure",
      ar: "عبوة بولي إيثيلين عالي الكثافة معتمة واقية من الأشعة فوق البنفسجية",
      es: "Envase HDPE opaco con protección UV y bolsa interior",
    },
    closure: {
      en: "Tamper-evident gasketed lid suitable for air and sea freight",
      fr: "Couvercle à joint inviolable adapté au fret aérien et maritime",
      ar: "غطاء محكم مع حلقة أمان مناسب للشحن الجوي والبحري",
      es: "Tapa con junta y precinto de seguridad apta para envío aéreo y marítimo",
    },
    moqNote: {
      en: "Recommended for Blue Nila Stone to prevent breakage during transit",
      fr: "Recommandé pour la Pierre de Nila afin d'éviter la casse en transit",
      ar: "موصى به لحجر النيلة الزرقاء لحمايته من الكسر أثناء الشحن",
      es: "Recomendado para Piedra de Nila para evitar roturas en tránsito",
    },
    useCase: {
      en: "International export of solid Nila Stone and moisture-sensitive Powder",
      fr: "Export international de Pierre de Nila solide et de Poudre sensible à l'humidité",
      ar: "التصدير الدولي لحجر النيلة الصلب والمسحوق الحساس للرطوبة",
      es: "Exportación internacional de Piedra de Nila sólida y Polvo sensible a la humedad",
    },
  },
  {
    id: "retail-amber-jar",
    format: "both",
    category: "retail",
    code: "PKG-R01",
    title: {
      en: "Private Label Glass / Matte Jar",
      fr: "Pot Verre / Mat Marque Blanche",
      ar: "عبوة زجاجية / مطفية للعلامة الخاصة",
      es: "Tarro de Vidrio / Mate Marca Blanca",
    },
    capacity: "50 g / 100 g / 250 g (Custom sizes on request)",
    material: {
      en: "UV-shielded glass or cosmetic-grade PP jar with induction inner seal",
      fr: "Verre anti-UV ou pot PP cosmétique avec opercule d'étanchéité",
      ar: "زجاج واقٍ من الأشعة أو عبوة تجميلية مع ختم حراري داخلي",
      es: "Vidrio con protección UV o tarro PP cosmético con sello de inducción",
    },
    closure: {
      en: "Screw cap with custom printed waterproof label and batch code",
      fr: "Bouchon à vis avec étiquette personnalisée résistante à l'eau et numéro de lot",
      ar: "غطاء لولبي مع ملصق مخصص مقاوم للماء ورمز التشغيلة",
      es: "Tapa de rosca con etiqueta personalizada resistente al agua y código de lote",
    },
    moqNote: {
      en: "Private Label program — custom artwork and compliance label review",
      fr: "Programme Marque Blanche — revue graphique et conformité d'étiquetage",
      ar: "برنامج العلامة الخاصة — مراجعة التصميم وبيانات الملصق التنظيمي",
      es: "Programa Marca Blanca — diseño personalizado y revisión de etiquetado",
    },
    useCase: {
      en: "Beauty brands, boutique spas, and e-commerce retail launches",
      fr: "Marques de beauté, spas boutiques et lancements e-commerce",
      ar: "علامات التجميل، المنتجعات الفاخرة، وإطلاق المتاجر الإلكترونية",
      es: "Marcas de belleza, spas boutique y lanzamientos de comercio electrónico",
    },
  },
  {
    id: "retail-standup-pouch",
    format: "powder",
    category: "retail",
    code: "PKG-R02",
    title: {
      en: "Resealable Barrier Stand-Up Pouch",
      fr: "Sachet Doypack Barrière Refermable",
      ar: "كيس قائم قابل لإعادة الإغلاق عازل للرطوبة",
      es: "Bolsa Doypack Barrera con Cierre Zip",
    },
    capacity: "100 g / 250 g / 500 g / 1 kg",
    material: {
      en: "Multi-layer kraft/aluminum or recyclable mono-material barrier film",
      fr: "Film barrière multicouche kraft/aluminium ou mono-matériau recyclable",
      ar: "غلاف متعدد الطبقات عازل للضوء والرطوبة",
      es: "Película barrera multicapa kraft/aluminio o monomaterial reciclable",
    },
    closure: {
      en: "Heat-sealed tear notch with press-to-close zipper",
      fr: "Soudure supérieure avec encoche d'ouverture et zip refermable",
      ar: "إغلاق حراري علوي مع سحاب داخلي لإعادة الإغلاق",
      es: "Sellado térmico con muesca de apertura y cierre zip",
    },
    moqNote: {
      en: "Available unbranded for salons or custom-printed for Private Label",
      fr: "Disponible neutre pour salons ou imprimé sur mesure en Marque Blanche",
      ar: "متوفر بدون علامة للصالونات أو مطبوع حسب الطلب للعلامة الخاصة",
      es: "Disponible neutro para salones o impreso a medida para Marca Blanca",
    },
    useCase: {
      en: "Lightweight international shipping, spa refills, and retail shelves",
      fr: "Expédition internationale légère, recharges spa et vente au détail",
      ar: "الشحن الدولي الخفيف، إعادة تعبئة المنتجعات، ورفوف التجزئة",
      es: "Envío internacional ligero, recargas de spa y venta minorista",
    },
  },
];
