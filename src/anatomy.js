export const LAYERS = [
  { key: "skin", label: "پوست", tag: "پوشش بدن" },
  { key: "muscles", label: "عضلات", tag: "عضله" },
  { key: "skeleton", label: "استخوان‌ها", tag: "استخوان" },
  { key: "joints", label: "مفصل‌ها", tag: "مفصل" },
  { key: "organs", label: "اندام‌های داخلی", tag: "اندام داخلی" },
  { key: "vessels", label: "رگ‌های خونی", tag: "رگ خونی" },
  { key: "nerves", label: "دستگاه عصبی", tag: "بافت عصبی" },
];

export const CATEGORIES_FA = {
  Musculoskeletal: "عضلانی و اسکلتی",
  Respiratory: "تنفسی",
  "Renal / Urinary": "ادراری",
  Neurological: "عصبی",
  Endocrine: "غدد درون‌ریز",
  Digestive: "گوارشی",
  Reproductive: "تولیدمثل",
  "Eye / Sensory": "بینایی و حسی",
  Cardiovascular: "قلب و عروق",
  "Oral / ENT": "دهان، گوش و حلق",
  "Immune / Lymphatic": "ایمنی و لنفاوی",
  Skin: "پوست",
};

const NAMES = {
  ankle: "مفصل مچ پا",
  elbow: "مفصل آرنج",
  hip: "مفصل ران",
  knee: "مفصل زانو",
  shoulder: "مفصل شانه",
  wrist: "مفصل مچ دست",
  abdominal_muscles: "عضلات شکم",
  back_muscles: "عضلات پشت",
  calf: "عضلات ساق پا",
  chest_muscles: "عضلات سینه",
  deltoid: "عضله دلتوئید",
  diaphragm: "دیافراگم",
  foot_muscles: "عضلات کف پا",
  forearm_muscles: "عضلات ساعد",
  gluteal: "عضلات سرینی",
  hamstrings: "عضلات پشت ران",
  hand_muscles: "عضلات دست",
  iliopsoas: "عضله خاصره‌ای‌کمری",
  adductors: "عضلات نزدیک‌کننده ران",
  intercostals: "عضلات بین‌دنده‌ای",
  neck_muscles: "عضلات گردن",
  pelvic_floor: "عضلات کف لگن",
  quadriceps: "عضله چهارسر ران",
  rotator_cuff: "عضلات چرخاننده شانه",
  shin_muscles: "عضلات جلوی ساق",
  shoulder_muscles: "عضلات کمربند شانه",
  trapezius: "عضله ذوزنقه‌ای",
  upper_arm_muscles: "عضلات بازو",
  cranial_nerves: "اعصاب جمجمه‌ای",
  spinal_cord: "نخاع",
  adrenal: "غده فوق کلیوی",
  appendix: "آپاندیس",
  brain: "مغز",
  brainstem: "ساقه مغز",
  breast: "پستان",
  bronchi: "نایژه‌ها",
  cerebellum: "مخچه",
  esophagus: "مری",
  eye: "چشم",
  fallopian_tubes: "لوله‌های رحمی",
  gallbladder: "کیسه صفرا و مجاری صفراوی",
  heart: "قلب",
  kidney: "کلیه",
  colon: "روده بزرگ",
  larynx: "حنجره",
  liver: "کبد",
  lung: "ریه",
  reproductive: "اندام‌های تولیدمثل مرد",
  ovary: "تخمدان",
  pancreas: "لوزالمعده",
  pharynx: "حلق",
  pituitary: "غده هیپوفیز",
  prostate: "پروستات",
  salivary_glands: "غدد بزاقی",
  small_intestine: "روده باریک",
  spleen: "طحال",
  stomach: "معده",
  thymus: "تیموس",
  tongue: "زبان",
  trachea: "نای",
  ureter: "حالب",
  bladder: "مثانه",
  uterus: "رحم",
  vagina: "واژن",
  spine_cervical: "مهره‌های گردنی",
  clavicle: "استخوان ترقوه",
  foot: "استخوان‌های پا",
  forearm: "استخوان‌های ساعد",
  hand: "استخوان‌های دست",
  mandible: "استخوان فک پایین",
  patella: "کشکک زانو",
  spine_lumbar: "مهره‌های کمری",
  pelvis: "لگن و استخوان خاجی",
  ribs: "دنده‌ها",
  lower_leg: "استخوان‌های ساق پا",
  scapula: "استخوان کتف",
  skull: "جمجمه",
  sternum: "جناغ سینه",
  teeth: "دندان‌ها و لثه",
  femur: "استخوان ران",
  spine_thoracic: "مهره‌های سینه‌ای",
  humerus: "استخوان بازو",
  skin: "پوست",
  aorta: "آئورت",
  arteries_abdomen: "سرخرگ‌های شکم",
  arteries_thorax: "سرخرگ‌های سینه",
  arteries_head: "سرخرگ‌های سر و گردن",
  arteries_arm: "سرخرگ‌های بازو",
  arteries_leg: "سرخرگ‌های پا",
  arteries_pelvis: "سرخرگ‌های لگن",
  carotid: "سرخرگ کاروتید",
  coronary_arteries: "سرخرگ‌های کرونری",
  vena_cava_inferior: "بزرگ‌سیاهرگ زیرین",
  pulmonary_vessels: "رگ‌های ریوی",
  vena_cava_superior: "بزرگ‌سیاهرگ زبرین",
  veins_abdomen: "سیاهرگ‌های شکم",
  veins_thorax: "سیاهرگ‌های سینه",
  veins_arm: "سیاهرگ‌های بازو",
  veins_leg: "سیاهرگ‌های پا",
  veins_pelvis: "سیاهرگ‌های لگن",
};

export function nameFor(structure) {
  const base = structure.key.replace(/_[lr]$/, "");
  const side = structure.key.endsWith("_l")
    ? " چپ"
    : structure.key.endsWith("_r")
      ? " راست"
      : "";
  return `${NAMES[base] || structure.label}${side}`;
}

export function normalizeSearch(value) {
  return value
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/آ/g, "ا")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[\u200c\s_-]+/g, " ")
    .trim();
}

const DESCRIPTIONS = {
  heart:
    "قلب یکی از اندام‌های اصلی بدن است که وظیفه پمپاژ خون و گردش آن در سراسر بدن را بر عهده دارد.",
  brain:
    "مغز مرکز اصلی دستگاه عصبی است و در پردازش اطلاعات حسی، کنترل حرکت، حافظه و تفکر نقش دارد.",
  lung: "ریه‌ها اندام‌های اصلی تنفس هستند. اکسیژن هوای دمی در ریه‌ها وارد خون می‌شود و دی‌اکسید کربن از خون خارج می‌شود.",
  kidney:
    "کلیه‌ها خون را تصفیه می‌کنند و با تولید ادرار، مواد زائد و آب اضافی را از بدن دفع می‌کنند.",
  liver:
    "کبد در پردازش مواد غذایی، ذخیره انرژی و تولید صفرا برای کمک به گوارش چربی‌ها نقش دارد.",
  stomach:
    "معده بخشی از دستگاه گوارش است که غذا را با شیره گوارشی مخلوط می‌کند و به تجزیه آن کمک می‌کند.",
  small_intestine:
    "روده باریک محل اصلی جذب مواد مغذی است. غذا پس از خروج از معده وارد این بخش از دستگاه گوارش می‌شود.",
  colon: "روده بزرگ با جذب آب و الکترولیت‌ها به تشکیل و دفع مدفوع کمک می‌کند.",
  bladder:
    "مثانه اندامی عضلانی در لگن است که ادرار را تا زمان دفع، به طور موقت نگه می‌دارد.",
  pancreas:
    "لوزالمعده آنزیم‌های گوارشی تولید می‌کند و با ترشح هورمون‌هایی مانند انسولین، به تنظیم قند خون کمک می‌کند.",
  spleen:
    "طحال بخشی از دستگاه ایمنی است و در تصفیه خون و حذف گلبول‌های قرمز فرسوده نقش دارد.",
  diaphragm:
    "دیافراگم عضله‌ای گنبدی‌شکل میان قفسه سینه و شکم است. انقباض آن به ورود هوا به ریه‌ها کمک می‌کند.",
  trachea:
    "نای مجرای عبور هوا از حنجره به نایژه‌ها و ریه‌ها است. حلقه‌های غضروفی به باز ماندن آن کمک می‌کنند.",
  esophagus:
    "مری لوله‌ای عضلانی است که غذا و مایعات را با حرکات هماهنگ از حلق به معده می‌رساند.",
  spinal_cord:
    "نخاع درون ستون مهره‌ها قرار دارد و پیام‌های عصبی را میان مغز و بخش‌های مختلف بدن جابه‌جا می‌کند.",
  skin: "پوست پوشش بیرونی بدن است و به محافظت از بافت‌ها، دریافت حس و تنظیم دمای بدن کمک می‌کند.",
  skull:
    "جمجمه از مغز محافظت می‌کند و چارچوب استخوانی سر و صورت را تشکیل می‌دهد.",
  aorta:
    "آئورت بزرگ‌ترین سرخرگ بدن است و خون را از بطن چپ قلب به گردش خون عمومی می‌رساند.",
  eye: "چشم اندام بینایی است. نور را دریافت می‌کند و اطلاعات دیداری از راه عصب بینایی به مغز منتقل می‌شود.",
  cerebellum:
    "مخچه در بخش پشتی و پایینی مغز قرار دارد و به هماهنگی حرکات و حفظ تعادل کمک می‌کند.",
  gallbladder:
    "کیسه صفرا در زیر کبد قرار دارد و صفرای تولیدشده در کبد را ذخیره و غلیظ می‌کند.",
  uterus:
    "رحم اندامی عضلانی در لگن است که در دوران بارداری، جنین در آن رشد می‌کند.",
};

const SYSTEM_DESCRIPTIONS = {
  muscles:
    "این عضله بخشی از دستگاه حرکتی بدن است. عضلات با انقباض خود به حرکت، حفظ وضعیت بدن و پایداری مفصل‌ها کمک می‌کنند.",
  skeleton:
    "این ساختار بخشی از اسکلت بدن است. استخوان‌ها به بدن شکل و تکیه‌گاه می‌دهند و از اندام‌های داخلی محافظت می‌کنند.",
  joints:
    "مفصل محل ارتباط استخوان‌ها با یکدیگر است. مفصل‌ها در پایداری بدن و امکان حرکت نقش دارند.",
  vessels:
    "این رگ بخشی از شبکه گردش خون بدن است. رگ‌های خونی، خون را میان قلب و بافت‌های بدن جابه‌جا می‌کنند.",
  nerves:
    "این ساختار بخشی از دستگاه عصبی است و در انتقال و پردازش پیام‌های عصبی نقش دارد.",
};

export function descriptionFor(structure) {
  return (
    DESCRIPTIONS[structure.key.replace(/_[lr]$/, "")] ||
    SYSTEM_DESCRIPTIONS[structure.system] ||
    `${nameFor(structure)} از ساختارهای دستگاه ${CATEGORIES_FA[structure.category]} است. در نمای سه‌بعدی می‌توانید شکل این ساختار را از زاویه‌های مختلف بررسی کنید.`
  );
}
