/* SHOP — السلة والبحث. بيشتغل على الصفحات العربية والإنجليزية. */
(function () {
    'use strict';
    var doc = document;
    var lang = (doc.documentElement.getAttribute('lang') || 'ar').toLowerCase().indexOf('en') === 0 ? 'en' : 'ar';
    var base = location.pathname.indexOf('/en/') > -1 ? '../' : '';
    var WA = 'https://wa.me/201144302173';
    /* مسار جذر الموقع من أي صفحة (المنتجات في مجلد، والإنجليزي في مجلدين) */
    var ROOT = (function (pth) {
        if (pth.indexOf('/en/product/') > -1) { return '../../'; }
        if (pth.indexOf('/en/') > -1) { return '../'; }
        if (pth.indexOf('/product/') > -1) { return '../'; }
        return '';
    })(location.pathname);
    function privacyHref() { return ROOT + (lang === 'en' ? 'en/privacy.html' : 'privacy.html'); }
    /* محافظات مصر ومدنها/مراكزها — المصدر: ويكيبيديا (قائمة مراكز مصر + صفحات المحافظات) */
    var GOVS = {"القاهرة":["مدينة نصر","مصر الجديدة","النزهة","عين شمس","المطرية","المرج","السلام","الشروق","بدر","القاهرة الجديدة","حلوان","المعادي","المقطم","دار السلام","السيدة زينب","مصر القديمة","الخليفة","البساتين","طرة","التبين","15 مايو","المعصرة","وسط البلد","الأزبكية","عابدين","بولاق","الموسكي","الوايلي","باب الشعرية","منشأة ناصر","الزيتون","حدائق القبة","الزاوية الحمراء","الشرابية","الساحل","شبرا","روض الفرج","الأميرية"],"الجيزة":["الجيزة","الدقي","المهندسين","العجوزة","الهرم","فيصل","إمبابة","الوراق","بولاق الدكرور","الشيخ زايد","6 أكتوبر","حدائق أكتوبر","الحوامدية","البدرشين","الصف","أطفيح","العياط","منشأة القناطر","أوسيم","كرداسة","أبو النمرس"],"القليوبية":["بنها","قليوب","القناطر الخيرية","الخانكة","كفر شكر","طوخ","شبين القناطر","شبرا الخيمة","الخصوص","العبور"],"الإسكندرية":["الإسكندرية","العجمي","المنتزه","سيدي جابر","الرمل","محرم بك","الجمرك","العطارين","كرموز","الدخيلة","المكس","العامرية","برج العرب","أبو قير"],"الدقهلية":["المنصورة","طلخا","ميت غمر","دكرنس","أجا","منية النصر","السنبلاوين","بني عبيد","المنزلة","تمي الأمديد","الجمالية","شربين","المطرية","بلقاس","ميت سلسيل","محلة دمنة","نبروه","جمصة"],"البحيرة":["دمنهور","كفر الدوار","رشيد","إدكو","أبو المطامير","أبو حمص","الدلنجات","المحمودية","الرحمانية","إيتاي البارود","حوش عيسى","شبراخيت","كوم حمادة","بدر","وادي النطرون"],"كفر الشيخ":["كفر الشيخ","دسوق","فوه","مطوبس","البرلس","الحامول","بيلا","الرياض","سيدي سالم","قلين"],"الغربية":["طنطا","المحلة الكبرى","كفر الزيات","زفتى","السنطة","قطور","بسيون","سمنود"],"المنوفية":["شبين الكوم","السادات","منوف","أشمون","الباجور","قويسنا","بركة السبع","تلا","الشهداء"],"الشرقية":["الزقازيق","العاشر من رمضان","بلبيس","منيا القمح","فاقوس","أبو حماد","أبو كبير","ههيا","ديرب نجم","الإبراهيمية","كفر صقر","أولاد صقر","الحسينية","مشتول السوق","صان الحجر","منشأة أبو عمر","القرين"],"دمياط":["دمياط","فارسكور","كفر سعد","الزرقا","كفر البطيخ","رأس البر","عزبة البرج"],"بورسعيد":["بورسعيد","بورفؤاد","حي الشرق","حي العرب","حي المناخ","حي الزهور","حي الضواحي","حي الجنوب","حي غرب"],"الإسماعيلية":["الإسماعيلية","فايد","القنطرة شرق","القنطرة غرب","التل الكبير","أبو صوير","القصاصين"],"السويس":["السويس","الأربعين","عتاقة","الجناين","فيصل"],"شمال سيناء":["العريش","الشيخ زويد","رفح","بئر العبد","نخل","الحسنة"],"جنوب سيناء":["الطور","شرم الشيخ","دهب","نويبع","سانت كاترين","أبو رديس","أبو زنيمة","رأس سدر"],"البحر الأحمر":["الغردقة","سفاجا","القصير","مرسى علم","رأس غارب","الشلاتين"],"الوادي الجديد":["الخارجة","الداخلة","الفرافرة","باريس","بلاط"],"مطروح":["مرسى مطروح","الحمام","العلمين","الضبعة","سيدي براني","السلوم","سيوة","النجيلة"],"الفيوم":["الفيوم","طامية","سنورس","إطسا","إبشواي","يوسف الصديق"],"بني سويف":["بني سويف","الواسطى","ناصر","إهناسيا","ببا","سمسطا","الفشن"],"المنيا":["المنيا","العدوة","مغاغة","بني مزار","مطاي","سمالوط","أبو قرقاص","ملوي","دير مواس"],"أسيوط":["أسيوط","ديروط","القوصية","منفلوط","أبو تيج","صدفا","أبنوب","الغنايم","ساحل سليم","البداري","الفتح"],"سوهاج":["سوهاج","أخميم","دار السلام","ساقلتة","المراغة","طهطا","طما","جهينة","المنشاة","جرجا","البلينا","العسيرات"],"قنا":["قنا","أبو تشت","فرشوط","نجع حمادي","الوقف","دشنا","قفط","قوص","نقادة"],"الأقصر":["الأقصر","إسنا","أرمنت","الطود","البياضية","القرنة","الزينية"],"أسوان":["أسوان","إدفو","دراو","كوم أمبو","نصر النوبة","أبو سمبل"]};
    var GOV_KEYS = Object.keys(GOVS);
    var ORDER_URL = 'https://script.google.com/macros/s/AKfycbx-ZcWF5QW_hZfsTJRxzntl33XkpkuOQeP6UWPIctZZBmqCYtbiztJ_OpZSQ3yGlfkn/exec';
    var ORDER_TOKEN = '1lq0xyneq04d4gj10u5ymh0gjewop2kc';
    /* أسماء المنتجات بالعربي لكل كارت — عشان الطلب في الجدول يفضل عربي حتى لو اتطلب من صفحة إنجليزي */
    var AR_NAMES = {"p-1":{"n":"سجاد سادة","c":{"Burgundy":"نبيتي","Black":"أسود","Rose":"روز","Green":"أخضر","Beige":"بيج","Brown":"بني"}},"p-2":{"n":"سجاد المحراب","c":{"Mihrab prayer rug":"سجاد المحراب","Fajr prayer rug":"سجاد الفجر","Nile prayer rug":"سجاد النيل","Jami prayer rug":"سجاد الجامع","Noor prayer rug":"سجاد النور","Yasmin prayer rug":"سجاد الياسمين","Andalus prayer rug":"سجاد الأندلس","Salam prayer rug":"سجاد السلام","Ward prayer rug":"سجاد الورد"},"d":{"Mihrab":"المحراب","Fajr":"الفجر","Nile":"النيل","Jami":"الجامع","Noor":"النور","Yasmin":"الياسمين","Andalus":"الأندلس","Salam":"السلام","Ward":"الورد"}},"p-55":{"n":"سجاد كابلز","c":{"Grey & rose":"رمادي وروز","Navy & cream":"كحلي وكريمي","Tan & cream":"بني فاتح وكريمي","Green & cream":"أخضر وكريمي","Black & cream":"أسود وكريمي"}},"p-11":{"n":"سجاد اللؤلؤ","c":{"Cream / navy":"كريمي / كحلي","Cream / light blue":"كريمي / أزرق فاتح","Cream / rose":"كريمي / روز","Cream / red":"كريمي / أحمر","Cream / green":"كريمي / أخضر","Cream / purple":"كريمي / بنفسجي","Cream / grey":"كريمي / رمادي","Cream / yellow (gold)":"كريمي / أصفر (ذهبي)"}},"p-12":{"n":"سجاد التاج","c":{"Burgundy":"نبيتي","Green":"أخضر","Blue":"أزرق","Brown":"بني","Rose":"روز","Grey":"رمادي"}},"p-13":{"n":"سجاد البستان","c":{"Rose":"روز","Yellow":"أصفر","Turquoise":"تركواز","Light green":"أخضر فاتح","Purple":"بنفسجي","Navy":"كحلي","Olive":"زيتي"}},"p-14":{"n":"سجاد القصر","c":{"Turquoise":"تركواز","Burgundy":"نبيتي","Purple":"بنفسجي","Olive":"زيتي","Light green":"أخضر فاتح","Grey":"رمادي","Navy":"كحلي","Rose":"روز","Yellow":"أصفر"}},"p-15":{"n":"سجاد الربيع","c":{"Yellow":"أصفر","Navy":"كحلي","Burgundy":"نبيتي","Black":"أسود","Olive":"زيتي","Purple":"بنفسجي"}},"p-16":{"n":"سجاد الفردوس","c":{"Light blue":"أزرق فاتح","Purple":"بنفسجي","Light green":"أخضر فاتح","Pink":"وردي","Navy":"كحلي","Blue":"أزرق","Mauve":"موڤ","Cream":"كريمي"}},"p-17":{"n":"سجاد قرطبة","c":{"Royal blue":"أزرق ملكي","Purple":"بنفسجي","Pink":"وردي","Burgundy":"نبيتي"}},"p-18":{"n":"سجاد الأصيل","c":{"Navy":"كحلي","Dark green":"أخضر غامق","Red":"أحمر","Black":"أسود"}},"p-19":{"n":"سجاد القبلة","c":{"Cream":"كريمي","Navy":"كحلي","Burgundy":"نبيتي","Dark green":"أخضر غامق","Pink":"وردي","Grey":"رمادي","Purple":"بنفسجي","Beige":"بيج","Dark brown":"بني غامق"}},"p-20":{"n":"سجاد الهدى","c":{"Grey":"رمادي","Black":"أسود","Light grey":"رمادي فاتح","Pink":"وردي","Light yellow":"أصفر فاتح","Turquoise":"تركواز","Burgundy":"نبيتي","Mustard":"خردلي","Dark purple":"بنفسجي غامق","Olive green":"أخضر زيتي","Gold":"ذهبي"}},"p-21":{"n":"سجاد سمرقند","c":{"Off-white":"أوف وايت","Burgundy":"نبيتي","Navy":"كحلي","Sky blue":"سماوي","Beige":"بيج","White":"أبيض","Mint green":"أخضر نعناعي","Blue grey":"أزرق رمادي","Pink":"وردي","Mustard":"خردلي"}},"p-22":{"n":"كفر أنتريه موديل حلزون","c":{"Maroon":"نبيتي","Grey":"رمادي","Beige":"بيج","Brown":"بني","Camel":"جملي"},"s":{"Regular":"عادي","Jumbo":"جامبو","Super jumbo":"سوبر جامبو","Bagir":"باجير"}},"p-23":{"n":"كفر أنتريه موديل الموجة","c":{"Maroon":"نبيتي","Rose":"روز","White":"أبيض","Dark grey":"رمادي غامق","Light grey":"رمادي فاتح","Brown":"بني"},"s":{"Regular":"عادي","Jumbo":"جامبو","Super jumbo":"سوبر جامبو","Bagir":"باجير"}},"p-24":{"n":"كفر أنتريه موديل مشجر","c":{"Teal":"تيل","Rose":"روز","Light brown":"بني فاتح","Light grey":"رمادي فاتح","Dark grey":"رمادي غامق","Maroon":"نبيتي"},"s":{"Regular":"عادي","Jumbo":"جامبو","Super jumbo":"سوبر جامبو","Bagir":"باجير"}},"p-25":{"n":"كفر أنتريه موديل الريشة","c":{"Dark silver":"فضي غامق","Café":"كافيه","Light silver":"فضي فاتح","Maroon":"نبيتي","Cashmere":"كشمير","Ganzari":"جنزاري","Blue":"أزرق"},"s":{"Regular":"عادي","Jumbo":"جامبو","Super jumbo":"سوبر جامبو","Bagir":"باجير"}},"p-26":{"n":"كفر أنتريه موديل السنبلة الجديدة","c":{"Brown":"بني","Blue":"أزرق","Beige":"بيج","Silver":"فضي","Maroon":"نبيتي","Café":"كافيه","Light silver":"فضي فاتح"},"s":{"Regular":"عادي","Jumbo":"جامبو","Super jumbo":"سوبر جامبو","Bagir":"باجير"}},"p-27":{"n":"كفر انتريه موديل الجاكار الاسباني","c":{"Grey":"رمادي","Brown":"بني","Red":"أحمر","Maroon":"نبيتي","Beige":"بيج","Dark beige":"بيج غامق","Teal":"تيل"},"s":{"Regular":"عادي","Jumbo":"جامبو","Super jumbo":"سوبر جامبو","Bagir":"باجير"}},"p-28":{"n":"كفر انتريه موديل فرعوني","c":{"Beige":"بيج","Light grey":"رمادي فاتح","White":"أبيض","Pink":"وردي","Brown":"بني","Teal":"تيل"},"s":{"Regular":"عادي","Jumbo":"جامبو","Super jumbo":"سوبر جامبو","Bagir":"باجير"}},"p-29":{"n":"كوفرتا موديل لوتس","s":{"6 pieces":"٦ قطع","Kids 8 pieces":"أطفال ٨ قطع"},"p":{"6 pieces":"٦ قطع"},"c":{"6 pieces":"٦ قطع","Kids 8 pieces":"أطفال ٨ قطع"}},"p-30":{"n":"كوفرتا هند ميد","s":{"6 pieces":"٦ قطع","Kids 8 pieces":"أطفال ٨ قطع"},"p":{"6 pieces":"٦ قطع"},"c":{"6 pieces":"٦ قطع","Kids 8 pieces":"أطفال ٨ قطع"}},"p-31":{"n":"كوفرتا موديل فيونكه","s":{"Large 3 pieces":"الكبير ٣ قطع","Kids 4 pieces":"الأطفال ٤ قطع"},"p":{"Large 3 pieces":"الكبير ٣ قطع"},"c":{"Large 3 pieces":"الكبير ٣ قطع","Kids 4 pieces":"الأطفال ٤ قطع"}},"p-32":{"n":"كوفرتا موديل فيونكه دبل","s":{"Large 3 pieces":"الكبير ٣ قطع","Kids 4 pieces":"الأطفال ٤ قطع"},"p":{"Large 3 pieces":"الكبير ٣ قطع"},"c":{"Large 3 pieces":"الكبير ٣ قطع","Kids 4 pieces":"الأطفال ٤ قطع"}},"p-33":{"n":"كوفرتا موديل سادة","s":{"Large 3 pieces":"الكبير ٣ قطع","Kids 4 pieces":"الأطفال ٤ قطع"},"p":{"Large 3 pieces":"الكبير ٣ قطع"},"c":{"Large 3 pieces":"الكبير ٣ قطع","Kids 4 pieces":"الأطفال ٤ قطع"}},"p-34":{"n":"بطانية القطب الجنوبي","s":{"Grey":"رمادي","Pink":"وردي","Beige":"بيج","Café":"كافيه","Light brown":"بني فاتح","Dark brown":"بني غامق"},"p":{"Grey":"رمادي"},"c":{"Grey":"رمادي","Pink":"وردي","Beige":"بيج","Café":"كافيه","Light brown":"بني فاتح","Dark brown":"بني غامق"}},"p-35":{"n":"حافظات 7D","c":{"Design 1":"تصميم ١","Design 2":"تصميم ٢","Design 3":"تصميم ٣","Design 4":"تصميم ٤","Design 5":"تصميم ٥","Design 6":"تصميم ٦","Design 7":"تصميم ٧","Design 8":"تصميم ٨","Design 9":"تصميم ٩","Design 10":"تصميم ١٠","Design 11":"تصميم ١١","Design 12":"تصميم ١٢","Design 13":"تصميم ١٣","Design 14":"تصميم ١٤","Design 15":"تصميم ١٥","Design 16":"تصميم ١٦","Design 17":"تصميم ١٧","Design 18":"تصميم ١٨","Design 19":"تصميم ١٩","Design 20":"تصميم ٢٠","Design 21":"تصميم ٢١","Design 22":"تصميم ٢٢","Design 23":"تصميم ٢٣","Design 24":"تصميم ٢٤","Design 25":"تصميم ٢٥","Design 26":"تصميم ٢٦","Design 27":"تصميم ٢٧","Design 28":"تصميم ٢٨","Design 29":"تصميم ٢٩","Design 30":"تصميم ٣٠","Design 31":"تصميم ٣١","Design 32":"تصميم ٣٢","Design 33":"تصميم ٣٣","Design 34":"تصميم ٣٤","Design 35":"تصميم ٣٥","Design 36":"تصميم ٣٦","Design 37":"تصميم ٣٧","Design 38":"تصميم ٣٨","Design 39":"تصميم ٣٩","Design 40":"تصميم ٤٠","Design 41":"تصميم ٤١","Design 42":"تصميم ٤٢","Design 43":"تصميم ٤٣","Design 44":"تصميم ٤٤","Design 45":"تصميم ٤٥","Design 46":"تصميم ٤٦","Design 47":"تصميم ٤٧","Design 48":"تصميم ٤٨","Design 49":"تصميم ٤٩","Design 50":"تصميم ٥٠","Design 51":"تصميم ٥١","Design 52":"تصميم ٥٢","Design 53":"تصميم ٥٣","Design 54":"تصميم ٥٤","2 × 4 m":"٢ × ٤ متر","2 × 3 m":"٢ × ٣ متر","160 × 220 cm":"١٦٠ × ٢٢٠ سم","1 × 4 m":"١ × ٤ متر","1 × 3 m":"١ × ٣ متر","1 × 2 m":"١ × ٢ متر"},"d":{"Design 1":"تصميم ١"},"s":{"2 × 4 m":"٢ × ٤ متر","2 × 3 m":"٢ × ٣ متر","160 × 220 cm":"١٦٠ × ٢٢٠ سم","1 × 4 m":"١ × ٤ متر","1 × 3 m":"١ × ٣ متر","1 × 2 m":"١ × ٢ متر"}},"p-36":{"n":"حافظات 3D","c":{"Design 1":"تصميم ١","Design 2":"تصميم ٢","Design 3":"تصميم ٣","Design 4":"تصميم ٤","Design 5":"تصميم ٥","Design 6":"تصميم ٦","Design 7":"تصميم ٧","Design 8":"تصميم ٨","Design 9":"تصميم ٩","Design 10":"تصميم ١٠","Design 11":"تصميم ١١","Design 12":"تصميم ١٢","Design 13":"تصميم ١٣","Design 14":"تصميم ١٤","Design 15":"تصميم ١٥","Design 16":"تصميم ١٦","Design 17":"تصميم ١٧","Design 18":"تصميم ١٨","Design 19":"تصميم ١٩","Design 20":"تصميم ٢٠","Design 21":"تصميم ٢١","Design 22":"تصميم ٢٢","Design 23":"تصميم ٢٣","Design 24":"تصميم ٢٤","Design 25":"تصميم ٢٥","Design 26":"تصميم ٢٦","Design 27":"تصميم ٢٧","Design 28":"تصميم ٢٨","Design 29":"تصميم ٢٩","Design 30":"تصميم ٣٠","Design 31":"تصميم ٣١","Design 32":"تصميم ٣٢","Design 33":"تصميم ٣٣","Design 34":"تصميم ٣٤","Design 35":"تصميم ٣٥","Design 36":"تصميم ٣٦","Design 37":"تصميم ٣٧","Design 38":"تصميم ٣٨","Design 39":"تصميم ٣٩","Design 40":"تصميم ٤٠","Design 41":"تصميم ٤١","Design 42":"تصميم ٤٢","Design 43":"تصميم ٤٣","Design 44":"تصميم ٤٤","Design 45":"تصميم ٤٥","Design 46":"تصميم ٤٦","Design 47":"تصميم ٤٧","Design 48":"تصميم ٤٨","2 × 4 m":"٢ × ٤ متر","2 × 3 m":"٢ × ٣ متر","160 × 220 cm":"١٦٠ × ٢٢٠ سم","1 × 4 m":"١ × ٤ متر","1 × 3 m":"١ × ٣ متر","1 × 2 m":"١ × ٢ متر"},"d":{"Design 1":"تصميم ١"},"s":{"2 × 4 m":"٢ × ٤ متر","2 × 3 m":"٢ × ٣ متر","160 × 220 cm":"١٦٠ × ٢٢٠ سم","1 × 4 m":"١ × ٤ متر","1 × 3 m":"١ × ٣ متر","1 × 2 m":"١ × ٢ متر"}},"p-37":{"n":"حافظات مطابخ","c":{"Design 1":"تصميم ١","Design 2":"تصميم ٢","Design 3":"تصميم ٣","Design 4":"تصميم ٤","Design 5":"تصميم ٥","Design 6":"تصميم ٦","Design 7":"تصميم ٧","Design 8":"تصميم ٨","Design 9":"تصميم ٩","Design 10":"تصميم ١٠","Design 11":"تصميم ١١","Design 12":"تصميم ١٢","Design 13":"تصميم ١٣","Design 14":"تصميم ١٤","Design 15":"تصميم ١٥","Design 16":"تصميم ١٦","Design 17":"تصميم ١٧","Design 18":"تصميم ١٨","Design 19":"تصميم ١٩","Design 20":"تصميم ٢٠","Design 21":"تصميم ٢١","Design 22":"تصميم ٢٢","Design 23":"تصميم ٢٣","Design 24":"تصميم ٢٤","Design 25":"تصميم ٢٥","Design 26":"تصميم ٢٦","Design 27":"تصميم ٢٧","Design 28":"تصميم ٢٨","Design 29":"تصميم ٢٩","Design 30":"تصميم ٣٠","Design 31":"تصميم ٣١","Design 32":"تصميم ٣٢","2 × 4 m":"٢ × ٤ متر","2 × 3 m":"٢ × ٣ متر","160 × 220 cm":"١٦٠ × ٢٢٠ سم","1 × 4 m":"١ × ٤ متر","1 × 3 m":"١ × ٣ متر","1 × 2 m":"١ × ٢ متر"},"d":{"Design 1":"تصميم ١"},"s":{"2 × 4 m":"٢ × ٤ متر","2 × 3 m":"٢ × ٣ متر","160 × 220 cm":"١٦٠ × ٢٢٠ سم","1 × 4 m":"١ × ٤ متر","1 × 3 m":"١ × ٣ متر","1 × 2 m":"١ × ٢ متر"}},"p-38":{"n":"أروال","c":{"Design 1":"تصميم ١","Design 2":"تصميم ٢","Design 3":"تصميم ٣","Design 4":"تصميم ٤","Design 5":"تصميم ٥","Design 6":"تصميم ٦","Design 7":"تصميم ٧","Design 8":"تصميم ٨","Design 9":"تصميم ٩","Design 10":"تصميم ١٠","Design 11":"تصميم ١١","Design 12":"تصميم ١٢","Design 13":"تصميم ١٣","Design 14":"تصميم ١٤","Design 15":"تصميم ١٥","Design 16":"تصميم ١٦","Design 17":"تصميم ١٧","Design 18":"تصميم ١٨","Design 19":"تصميم ١٩","Design 20":"تصميم ٢٠","Design 21":"تصميم ٢١","Design 22":"تصميم ٢٢","Design 23":"تصميم ٢٣","Design 24":"تصميم ٢٤","Design 25":"تصميم ٢٥","Design 26":"تصميم ٢٦","Design 27":"تصميم ٢٧","Design 28":"تصميم ٢٨","Design 29":"تصميم ٢٩","Design 30":"تصميم ٣٠","Design 31":"تصميم ٣١","Design 32":"تصميم ٣٢","Design 33":"تصميم ٣٣","Design 34":"تصميم ٣٤","Design 35":"تصميم ٣٥","Design 36":"تصميم ٣٦","Design 37":"تصميم ٣٧","Design 38":"تصميم ٣٨","Design 39":"تصميم ٣٩","Design 40":"تصميم ٤٠","Design 41":"تصميم ٤١","Design 42":"تصميم ٤٢","Design 43":"تصميم ٤٣","Design 44":"تصميم ٤٤","Design 45":"تصميم ٤٥","Design 46":"تصميم ٤٦","Design 47":"تصميم ٤٧","Design 48":"تصميم ٤٨","Design 49":"تصميم ٤٩","Design 50":"تصميم ٥٠","Design 51":"تصميم ٥١","Design 52":"تصميم ٥٢","Design 53":"تصميم ٥٣","Design 54":"تصميم ٥٤","Design 55":"تصميم ٥٥","Design 56":"تصميم ٥٦","Design 57":"تصميم ٥٧","Design 58":"تصميم ٥٨","Design 59":"تصميم ٥٩","Design 60":"تصميم ٦٠","Design 61":"تصميم ٦١","Design 62":"تصميم ٦٢","Design 63":"تصميم ٦٣","Design 64":"تصميم ٦٤","Design 65":"تصميم ٦٥","Design 66":"تصميم ٦٦","Design 67":"تصميم ٦٧","Design 68":"تصميم ٦٨"},"d":{"Design 1":"تصميم ١"},"s":{"60":"٦٠","80":"٨٠","100":"١٠٠","120":"١٢٠","160":"١٦٠","180":"١٨٠"}},"p-39":{"n":"طقم روز","c":{"Mauve":"موف","Burgundy":"نبيتي","Blue":"أزرق","Olive":"زيتي","Black":"أسود"}},"p-40":{"n":"طقم تالا","c":{"Mauve":"موف","Burgundy":"نبيتي","Blue":"أزرق","Olive":"زيتي","Black":"أسود"}},"p-41":{"n":"طقم أسيل","c":{"Mauve":"موف","Burgundy":"نبيتي","Blue":"أزرق","Olive":"زيتي","Black":"أسود"}},"p-42":{"n":"طقم مقالي سكاي","c":{"Blue":"أزرق","Mauve":"موف","Black":"أسود","Burgundy":"نبيتي"}},"p-43":{"n":"طقم الصواني","c":{"Navy":"كحلي","Olive":"زيتي","Mauve":"موف","Dark green":"أخضر غامق"}},"p-44":{"n":"حلة","c":{"Mauve":"موف","Burgundy":"نبيتي","Blue":"أزرق","Olive":"زيتي","Black":"أسود"},"s":{"18 cm":"18 سم","20 cm":"20 سم","24 cm":"24 سم","28 cm":"28 سم","32 cm":"32 سم"}},"p-49":{"n":"مقلاة","c":{"Purple":"بنفسجي","Olive":"زيتي","Black":"أسود"},"s":{"20 cm":"20 سم","24 cm":"24 سم","28 cm":"28 سم"}},"p-52":{"n":"هوك 28 سم"},"p-53":{"n":"مقلاة جريل 28 سم"},"p-54":{"n":"لبّانة 16 سم"}};
    var KEY = 'larose_cart_v1';
    var OKEY = 'larose_orders_v1';
    var OMAX = 20;
    var S = {
        ar: {
            cart: 'السلة', add: 'أضف إلى السلة', added: 'تمت الإضافة ✓',
            empty: 'سلتك فارغة', total: 'الإجمالي', checkout: 'إتمام الشراء',
            remove: 'حذف', cur: 'جنيه', search: 'ابحث', ph: 'ابحث عن منتج…',
            none: 'لا توجد نتائج', close: 'إغلاق', less: 'تقليل الكمية', more: 'زيادة الكمية',
            qty: 'الكمية', pieces: 'قطع', price: 'السعر',
            order: 'السلام عليكم، حابب أطلب من لاروز:',
            shipTitle: 'بيانات التوصيل', shipHint: 'اكتب بياناتك مرة واحدة، وبعدها الطلب يروح لنا على واتساب.',
            name: 'الاسم', namePh: 'الاسم بالكامل', phone: 'رقم الهاتف', phonePh: '01xxxxxxxxx',
            address: 'العنوان بالتفصيل', addressPh: 'الشارع، رقم العمارة، الدور، الشقة',
            notes: 'ملاحظات (اختياري)', notesPh: 'أي تفاصيل تخص التوصيل',
            send: 'إرسال الطلب على واتساب', back: 'رجوع',
            gov: 'المحافظة', city: 'المدينة / المنطقة', govPh: 'اختر المحافظة', cityPh: 'اختر المدينة', other: 'أخرى',
            cityWait: 'اختر المحافظة الأول', errGov: 'من فضلك اختر المحافظة', errCity: 'من فضلك اختر المدينة',
            errName: 'من فضلك اكتب الاسم', errPhone: 'من فضلك اكتب رقم الهاتف',
            errPhoneBad: 'رقم الهاتف غير صحيح', errAddress: 'من فضلك اكتب العنوان',
            errPhoneStart: 'لازم يبدأ بـ 01', errPhoneLen: 'لازم يكون ١١ رقم',
            errPhoneBoth: 'لازم يبدأ بـ 01 ويكون ١١ رقم',
            shipHead: 'بيانات التوصيل', msgName: 'الاسم', msgPhone: 'الهاتف', msgAddress: 'العنوان', msgNotes: 'ملاحظات',
            orders: 'طلباتي', ordersEmpty: 'لا توجد طلبات سابقة', orderNo: 'طلب',
            orderNoLabel: 'رقم الأوردر', okTitle: 'تم تسجيل طلبك ✓',
            okHint: 'احتفظ برقم الأوردر، وهنكلمك على واتساب.',
            okBtn: 'ابعت الطلب على واتساب',
            errFast: 'استنى لحظة وحاول تاني.',
            errDup: 'وصلنا طلبك خلاص، مش محتاج تبعته تاني.',
            browse: 'تصفّح المنتجات',
            step1: 'بيانات التوصيل', step2: 'تأكيد', step3: 'إرسال',
            next: 'التالي: تأكيد الطلب', edit: 'تعديل البيانات', sending: 'بيتم الإرسال…',
            confirmHint: 'راجع طلبك وبياناتك، وبعدها الطلب يروح لنا على واتساب.',
            itemsHead: 'المنتجات',
            addedToast: 'تمت الإضافة للسلة', viewCart: 'عرض السلة',
            sendingHint: 'بنجهّز الطلب، وهنفتح واتساب عليه دلوقتي…',
            consent: 'بإرسال الطلب، أنت موافق إننا نستخدم اسمك ورقمك وعنوانك لتوصيل الطلب.',
            consentLink: 'سياسة الخصوصية', errConsent: 'لازم توافق على سياسة الخصوصية الأول'
        },
        en: {
            cart: 'Cart', add: 'Add to cart', added: 'Added ✓',
            empty: 'Your cart is empty', total: 'Total', checkout: 'Checkout',
            remove: 'Remove', cur: 'EGP', search: 'Search', ph: 'Search for a product…',
            none: 'No results', close: 'Close', less: 'Decrease quantity', more: 'Increase quantity',
            qty: 'Qty', pieces: 'pcs', price: 'Price',
            order: "Hello, I'd like to order from Larose:",
            shipTitle: 'Delivery details', shipHint: 'Fill this in once, then your order goes to us on WhatsApp.',
            name: 'Name', namePh: 'Full name', phone: 'Phone number', phonePh: '01xxxxxxxxx',
            address: 'Address details', addressPh: 'Street, building number, floor, apartment',
            notes: 'Notes (optional)', notesPh: 'Anything about the delivery',
            send: 'Send order on WhatsApp', back: 'Back',
            gov: 'Governorate', city: 'City / area', govPh: 'Choose governorate', cityPh: 'Choose city', other: 'Other',
            cityWait: 'Choose a governorate first', errGov: 'Please choose your governorate', errCity: 'Please choose your city',
            errName: 'Please enter your name', errPhone: 'Please enter your phone number',
            errPhoneBad: 'That phone number looks wrong', errAddress: 'Please enter your address',
            errPhoneStart: 'It has to start with 01', errPhoneLen: 'It has to be 11 digits',
            errPhoneBoth: 'It has to start with 01 and be 11 digits',
            shipHead: 'Delivery details', msgName: 'Name', msgPhone: 'Phone', msgAddress: 'Address', msgNotes: 'Notes',
            orders: 'My orders', ordersEmpty: 'No past orders yet', orderNo: 'Order',
            orderNoLabel: 'Order number', okTitle: 'Order received ✓',
            okHint: 'Keep your order number. We will contact you on WhatsApp.',
            okBtn: 'Send the order on WhatsApp',
            errFast: 'Please wait a moment and try again.',
            errDup: 'We already received your order, no need to send it again.',
            browse: 'Browse products',
            step1: 'Delivery', step2: 'Confirm', step3: 'Send',
            next: 'Next: confirm order', edit: 'Edit details', sending: 'Sending…',
            confirmHint: 'Check your order and details, then it goes to us on WhatsApp.',
            itemsHead: 'Items',
            addedToast: 'Added to cart', viewCart: 'View cart',
            sendingHint: 'Preparing your order and opening WhatsApp…',
            consent: 'By sending the order you agree that we use your name, phone and address to deliver it.',
            consentLink: 'Privacy policy', errConsent: 'Please agree to the privacy policy first'
        }
    }[lang];

    function el(tag, cls, txt) {
        var n = doc.createElement(tag);
        if (cls) { n.className = cls; }
        if (txt != null) { n.textContent = txt; }
        return n;
    }
    function icon(path, size) {
        var s = '<svg viewBox="0 0 24 24" width="' + (size || 20) + '" height="' + (size || 20) + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
        var d = doc.createElement('span');
        d.className = 'ico';
        d.innerHTML = s;
        return d.firstChild;
    }
    var ICON_CART = '<path d="M6 7h12l-1.2 11.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 7V5.6A3 3 0 0 1 12 3a3 3 0 0 1 3 2.6V7"/>';
    var ICON_SEARCH = '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>';

    /* ---------- مستطيل التحميل: مكان الصورة فاضي بلون رمادي بيلف، وبعدين الصورة تظهر ---------- */
    var fxIO = ('IntersectionObserver' in window) ? new IntersectionObserver(function (rows) {
        rows.forEach(function (r) {
            if (r.target.classList.contains('is-loaded')) { return; }
            r.target.classList.toggle('is-loading', r.isIntersecting);
        });
    }, { rootMargin: '250px' }) : null;

    function fxMedia() {
        var imgs = doc.querySelectorAll('.pgal-slide img, .pcard > img');
        [].slice.call(imgs).forEach(function (im) {
            if (im.getAttribute('data-fx') === '1') { return; }
            im.setAttribute('data-fx', '1');
            var box = im.parentNode && im.parentNode.classList && im.parentNode.classList.contains('pgal-slide') ? im.parentNode : im;
            function done() {
                im.classList.remove('is-pending');
                box.classList.remove('is-loading');
                box.classList.add('is-loaded');
                if (fxIO) { fxIO.unobserve(box); }
            }
            if (im.complete && im.naturalWidth) { done(); return; }
            im.classList.add('is-pending');
            /* اللمعة بتشتغل على اللي في الشاشة بس — مش ٤٠٠ صورة مرة واحدة */
            if (fxIO) { fxIO.observe(box); } else { box.classList.add('is-loading'); }
            im.addEventListener('load', done);
            im.addEventListener('error', done);
        });
    }
    fxMedia();

    /* ---------- التخزين ---------- */
    var items = [];
    try {
        var raw = localStorage.getItem(KEY);
        if (raw) {
            var p = JSON.parse(raw);
            if (p && p.items && p.items.length) { items = p.items; }
        }
    } catch (err) { items = []; }

    function save() {
        try { localStorage.setItem(KEY, JSON.stringify({ v: 1, items: items })); } catch (err) {}
    }
    function count() {
        var n = 0;
        items.forEach(function (i) { n += i.qty; });
        return n;
    }
    /* أقسام الموقع */
    function total() {
        var t = 0;
        items.forEach(function (i) { t += i.price * i.qty; });
        return t;
    }

    /* ---------- زراير الهيدر (موجودة في الـ HTML) ---------- */
    var header = doc.querySelector('header.top');
    var cartBtn = doc.querySelector('.hbtn--cart');
    var badge = cartBtn ? cartBtn.querySelector('.hbtn-badge') : null;
    var srchBtn = doc.querySelector('.hbtn--srch');

    function paintCount() {
        if (!badge) { return; }
        var n = count();
        badge.textContent = n;
        badge.hidden = n === 0;
        if (cartBtn) { cartBtn.classList.toggle('has', n > 0); }
    }

    /* ---------- قراءة الكارت ---------- */
    function txt(node) { return node ? node.textContent.replace(/\s+/g, ' ').trim() : ''; }
    function num(s) { return parseInt(String(s).replace(/[^\d]/g, ''), 10) || 0; }

    function readCard(card) {
        var name = txt(card.querySelector('h3'));
        var design = txt(card.querySelector('[data-design]'));
        var colour = txt(card.querySelector('[data-colour-name]'));
        var size = '';
        var on = card.querySelector('.hsz-b.is-on');
        if (on) { size = txt(on); }
        /* كارت عايز وحدة بعد الرقم في سطر السلة (أروال: العرض بالسنتيمتر) */
        var suffix = card.getAttribute('data-size-suffix');
        if (suffix && size && size.indexOf(suffix.replace(/\s/g, '')) === -1) { size += suffix; }
        var sel = card.querySelector('[data-size]');
        if (!size && sel) { size = sel.value; }
        var setName = txt(card.querySelector('[data-set-name]'));
        if (!size && setName) { size = setName; }
        /* كارت المقاس جزء من اسمه: المقاس بيفضل في مفتاح السلة بس، ومش بيتكرر في سطر التاني */
        var sizeKey = size;
        if (card.hasAttribute('data-size-in-name')) { size = ''; }
        /* لو اللي في data-set-name هو نفسه اسم لون من ألوان الكارت، يبقى ده لون مش مقاس
           (بس مش لو القيمة عدد قطع أو مقاس — زي كروت الكوفرتات) */
        var shade = colour;
        if (!shade && sizeKey && !/قطع|قطعة|pieces|\d/i.test(sizeKey)) {
            try {
                var nm = JSON.parse(card.getAttribute('data-names') || '{}');
                Object.keys(nm).forEach(function (k) { if (nm[k] === sizeKey) { shade = sizeKey; } });
            } catch (err) { shade = colour; }
        }
        var pcs = card.querySelector('[data-pieces]');
        var pieces = pcs ? (pcs.value + ' ' + S.pieces) : '';
        var priceEl = card.querySelector('[data-price]');
        var price = priceEl ? num(priceEl.textContent) : 0;
        if (!price) { price = num(txt(card.querySelector('.price'))); }
        /* صورة السلة تتبع اللون المختار لو الكارت فيه سواتش ألوان */
        var img = null;
        var checked = card.querySelector('.colour-input:checked');
        if (checked) {
            var idx = (checked.id.split('-').pop() || '');
            img = card.querySelector('.shot--' + idx + ' img');
        }
        if (!img) { var cur = card.querySelector('.pgal-slide.is-current img'); if (cur) { img = cur; } }
        if (!img) { img = card.querySelector('img'); }
        return {
            id: card.id || '',
            name: name,
            design: design,
            size: size,
            sizeKey: sizeKey,
            colour: colour,
            shade: shade,
            pieces: pieces,
            price: price,
            img: img ? img.getAttribute('src') : ''
        };
    }

    function variantOf(d) {
        /* لو التصميم أو اللون جزء من اسم المنتج نفسه مايتكررش في السطر */
        return [d.design, d.size, d.colour, d.pieces].filter(function (x) {
            return !!x && (d.name || '').indexOf(x) === -1;
        }).join(' · ');
    }
    function keyOf(d) {
        return [d.id, d.name, d.design, d.sizeKey || d.size, d.colour, d.pieces].join('|');
    }

    function addItem(card, btn, qty) {
        var d = readCard(card);
        if (!d.name || !d.price) { return; }
        var q = (typeof qty === 'number' && qty > 0) ? Math.min(MAXQ, Math.round(qty)) : 1;
        var k = keyOf(d);
        var found = null;
        items.forEach(function (i) { if (i.key === k) { found = i; } });
        if (found) {
            found.qty += q;
            found.price = d.price;
        } else {
            items.push({
                key: k, id: d.id, name: d.name, variant: variantOf(d),
                colour: d.colour || d.shade, design: d.design, size: d.size, sizeFull: d.sizeKey || d.size, pieces: d.pieces,
                price: d.price, qty: q, img: d.img
            });
        }
        save();
        paintCount();
        render();
        if (btn) {
            var old = btn.textContent;
            btn.textContent = S.added;
            btn.classList.add('is-added');
            window.setTimeout(function () {
                btn.textContent = old;
                btn.classList.remove('is-added');
            }, 1200);
        }
        if (cartBtn) {
            cartBtn.classList.remove('bump');
            void cartBtn.offsetWidth;
            cartBtn.classList.add('bump');
        }

    }

    /* ---------- عدّاد الكمية جوه زرار «أضف إلى السلة» ---------- */
    var MAXQ = 20;
    var openStep = null;

    function cancelStep() {
        if (!openStep) { return; }
        openStep.box.hidden = true;
        openStep.btn.hidden = false;
        openStep.btn.textContent = S.add;
        openStep.btn.classList.remove('is-added');
        openStep = null;
    }

    function startStep(card, btn) {
        if (openStep && openStep.card === card) { return; }
        cancelStep();
        var box = btn.nextElementSibling;
        if (!box || !box.classList.contains('qstep')) { addItem(card, btn, 1); return; }
        var num = box.querySelector('.qstep-n');
        var minus = box.querySelector('[data-q="-1"]');
        var plus = box.querySelector('[data-q="1"]');
        var ok = box.querySelector('.qstep-ok');
        var n = 1;
        function paint() {
            num.textContent = n;
            minus.disabled = n <= 1;
            plus.disabled = n >= MAXQ;
            ok.setAttribute('aria-label', S.add + ' ' + n);
        }
        box.onclick = function (e) {
            var b = e.target.closest ? e.target.closest('button') : null;
            if (!b || !box.contains(b)) { return; }
            e.preventDefault();
            e.stopPropagation();
            if (b === ok) {
                var q = n;
                var c = card;
                cancelStep();
                addItem(c, null, q);
                btn.classList.add('is-added');
                btn.setAttribute('data-cart', '1');
                btn.textContent = S.added;
                window.clearTimeout(btn._t);
                btn._t = window.setTimeout(function () {
                    btn.classList.remove('is-added');
                    btn.removeAttribute('data-cart');
                    btn.textContent = S.add;
                }, 4000);
                return;
            }
            var d = parseInt(b.getAttribute('data-q'), 10) || 0;
            n = Math.max(1, Math.min(MAXQ, n + d));
            paint();
        };
        paint();
        btn.hidden = true;
        box.hidden = false;
        openStep = { card: card, btn: btn, box: box };
        if (ok.focus) { try { ok.focus({ preventScroll: true }); } catch (err) { } }
    }

    doc.addEventListener('click', function (e) {
        if (!openStep) { return; }
        if (openStep.box.contains(e.target) || openStep.btn.contains(e.target)) { return; }
        cancelStep();
    });
    doc.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { cancelStep(); }
    });
    var lastY = window.pageYOffset || 0;
    window.addEventListener('scroll', function () {
        var y = window.pageYOffset || 0;
        if (openStep && Math.abs(y - lastY) > 24) { cancelStep(); }
        lastY = y;
    }, { passive: true });

    /* ---------- أزرار «أضف إلى السلة» ---------- */
    function buildAddButtons() {
        [].slice.call(doc.querySelectorAll('.pcard')).forEach(function (card) {
            if (card.querySelector('.btn--add')) { return; }
            var body = card.querySelector('.pcard-body');
            if (!body) { return; }
            var wa = body.querySelector('[data-wa-msg]') || body.querySelector('a.btn[href*="wa.me"]');
            var btn = el('button', 'btn btn--add', S.add);
            btn.type = 'button';
            btn.addEventListener('click', function () {
                if (btn.getAttribute('data-cart') === '1') {
                    btn.removeAttribute('data-cart');
                    btn.classList.remove('is-added');
                    btn.textContent = S.add;
                    openCart();
                    return;
                }
                startStep(card, btn);
            });
            if (wa) {
                wa.parentNode.insertBefore(btn, wa);
                wa.hidden = true;
                wa.setAttribute('aria-hidden', 'true');
                wa.setAttribute('tabindex', '-1');
                wa.style.display = 'none';
            } else {
                body.appendChild(btn);
            }
            /* العدّاد بيتحط جنب الزرار في نفس المكان */
            var box = el('div', 'qstep');
            box.hidden = true;
            var minus = el('button', 'qstep-b', '−');
            minus.type = 'button';
            minus.setAttribute('data-q', '-1');
            minus.setAttribute('aria-label', S.less);
            var num = el('span', 'qstep-n', '1');
            num.setAttribute('aria-live', 'polite');
            var plus = el('button', 'qstep-b', '+');
            plus.type = 'button';
            plus.setAttribute('data-q', '1');
            plus.setAttribute('aria-label', S.more);
            var ok = el('button', 'qstep-ok', '✓');
            ok.type = 'button';
            ok.setAttribute('aria-label', S.add);
            box.appendChild(minus);
            box.appendChild(num);
            box.appendChild(plus);
            box.appendChild(ok);
            btn.parentNode.insertBefore(box, btn.nextSibling);
        });
    }

    /* ---------- درج السلة ---------- */
    var ov = el('div', 'cart-ov');
    ov.hidden = true;
    var cart = el('aside', 'cart');
    cart.setAttribute('role', 'dialog');
    cart.setAttribute('aria-modal', 'true');
    cart.setAttribute('aria-label', S.cart);
    cart.innerHTML =
        '<div class="cart-h"><h2 class="cart-t">' + S.cart + '</h2>' +
        '<button class="cart-x" type="button" aria-label="' + S.close + '">×</button></div>' +
        '<div class="cart-tabs" role="tablist">' +
        '<button class="cart-tab is-on" type="button" role="tab" data-tab="cart">' + S.cart + '</button>' +
        '<button class="cart-tab" type="button" role="tab" data-tab="orders">' + S.orders + '</button></div>' +
        '<div class="cart-body">' +
        '<div class="cart-pane"><ul class="cart-list"></ul><p class="cart-empty">' + S.empty + '</p>' +
        '<a class="btn cart-empty-btn" href="/products.html" data-empty-cta="cart">' + S.browse + '</a></div>' +
        '<div class="ord-pane" hidden><ul class="ord-list"></ul><p class="ord-empty">' + S.ordersEmpty + '</p>' +
        '<a class="btn cart-empty-btn" href="/products.html" data-empty-cta="orders">' + S.browse + '</a></div>' +
        '</div>' +
        '<div class="cart-foot"><p class="cart-total">' + S.total + ': <b>0</b> ' + S.cur + '</p>' +
        '<a class="btn cart-go" href="#" target="_blank" rel="noopener">' + S.checkout + '</a></div>';
    doc.body.appendChild(ov);
    doc.body.appendChild(cart);
    var listEl = cart.querySelector('.cart-list');
    var emptyEl = cart.querySelector('.cart-empty');
    var cartCta = cart.querySelector('[data-empty-cta="cart"]');
    var ordCta = cart.querySelector('[data-empty-cta="orders"]');
    var totalEl = cart.querySelector('.cart-total b');
    var goEl = cart.querySelector('.cart-go');
    var tabsEl = [].slice.call(cart.querySelectorAll('.cart-tab'));
    var cartPane = cart.querySelector('.cart-pane');
    var ordPane = cart.querySelector('.ord-pane');
    var ordListEl = cart.querySelector('.ord-list');
    var ordEmptyEl = cart.querySelector('.ord-empty');
    var footEl = cart.querySelector('.cart-foot');

    /* ---------- طلباتي: سجل الطلبات على الجهاز ---------- */
    function loadOrders() {
        try {
            var raw = localStorage.getItem(OKEY);
            var a = raw ? JSON.parse(raw) : [];
            return Object.prototype.toString.call(a) === '[object Array]' ? a : [];
        } catch (err) { return []; }
    }
    function saveOrders(a) {
        try { localStorage.setItem(OKEY, JSON.stringify(a.slice(0, OMAX))); } catch (err) {}
    }
    function saveOrder(no, tt) {
        if (!items.length) { return; }
        var a = loadOrders();
        a.unshift({
            t: Date.now(),
            no: no || '',
            total: tt ? tt.total : total(),
            items: items.map(function (it) {
                return { name: it.name, variant: it.variant, qty: it.qty, price: it.price };
            })
        });
        saveOrders(a);
    }
    function pad2(n) { return (n < 10 ? '0' : '') + n; }
    function stamp(t) {
        var d = new Date(t);
        var h = d.getHours();
        var ap = h < 12 ? (lang === 'ar' ? 'ص' : 'AM') : (lang === 'ar' ? 'م' : 'PM');
        h = h % 12; if (!h) { h = 12; }
        return pad2(d.getDate()) + '/' + pad2(d.getMonth() + 1) + '/' + d.getFullYear() +
            ' — ' + h + ':' + pad2(d.getMinutes()) + ' ' + ap;
    }
    function renderOrders() {
        var a = loadOrders();
        ordListEl.innerHTML = '';
        a.forEach(function (o) {
            var li = el('li', 'ord');
            li.appendChild(el('p', 'ord-d', stamp(o.t)));
            if (o.no) { li.appendChild(el('p', 'ord-no', S.orderNoLabel + ': ' + o.no)); }
            var ul = el('ul', 'ord-i');
            (o.items || []).forEach(function (it) {
                var row = el('li', '');
                row.appendChild(el('span', 'ord-n', it.variant ? it.name + ' — ' + it.variant : it.name));
                row.appendChild(el('span', 'ord-q', '×' + it.qty));
                row.appendChild(el('b', '', it.price + ' ' + S.cur));
                ul.appendChild(row);
            });
            li.appendChild(ul);
            var tt = el('p', 'ord-t', S.total + ': ');
            tt.appendChild(el('b', '', o.total + ' ' + S.cur));
            li.appendChild(tt);
            ordListEl.appendChild(li);
        });
        ordEmptyEl.hidden = a.length > 0;
        if (ordCta) { ordCta.hidden = a.length > 0; }
        ordListEl.hidden = a.length === 0;
    }
    var cartTitleEl = cart.querySelector('.cart-t');
    function setTab(name) {
        tabsEl.forEach(function (b) { b.classList.toggle('is-on', b.getAttribute('data-tab') === name); });
        if (cartTitleEl) { cartTitleEl.textContent = name === 'orders' ? S.orders : S.cart; }
        var isCart = name !== 'orders';
        cartPane.hidden = !isCart;
        ordPane.hidden = isCart;
        footEl.hidden = !isCart;
        if (!isCart) { renderOrders(); }
    }
    tabsEl.forEach(function (b) {
        b.addEventListener('click', function () { setTab(b.getAttribute('data-tab')); });
    });

    function render() {
        listEl.innerHTML = '';
        items.forEach(function (it, idx) {
            var li = el('li', 'ci');
            var im = doc.createElement('img');
            im.src = base + it.img;
            im.alt = '';
            im.width = 56; im.height = 56; im.loading = 'lazy';
            var mid = el('div', 'ci-mid');
            mid.appendChild(el('p', 'ci-n', it.name));
            if (it.variant) { mid.appendChild(el('p', 'ci-v', it.variant)); }
            mid.appendChild(el('p', 'ci-p', it.price + ' ' + S.cur));
            var q = el('div', 'ci-q');
            var minus = el('button', 'ci-b', '−');
            minus.type = 'button';
            minus.setAttribute('data-act', 'minus');
            minus.setAttribute('data-i', idx);
            minus.setAttribute('aria-label', S.less);
            var n = el('span', 'ci-num', String(it.qty));
            var plus = el('button', 'ci-b', '+');
            plus.type = 'button';
            plus.setAttribute('data-act', 'plus');
            plus.setAttribute('data-i', idx);
            plus.setAttribute('aria-label', S.more);
            q.appendChild(minus); q.appendChild(n); q.appendChild(plus);
            var x = el('button', 'ci-x', '×');
            x.type = 'button';
            x.setAttribute('data-act', 'del');
            x.setAttribute('data-i', idx);
            x.setAttribute('aria-label', S.remove);
            li.appendChild(im);
            li.appendChild(mid);
            li.appendChild(q);
            li.appendChild(x);
            listEl.appendChild(li);
        });
        emptyEl.hidden = items.length > 0;
        if (cartCta) { cartCta.hidden = items.length > 0; }
        listEl.hidden = items.length === 0;
        totalEl.textContent = total();
        goEl.setAttribute('href', waHref());
        goEl.classList.toggle('is-off', items.length === 0);
        goEl.setAttribute('aria-disabled', items.length === 0 ? 'true' : 'false');
    }

    /* بيانات الطلب في الجدول: اسم عربي، ولون لوحده، ومقاس/تصميم لوحده */
    function arWord(m, cat, v) {
        if (!v) { return ''; }
        var d = (m && m[cat]) || {};
        if (d[v]) { return d[v]; }
        return v.replace(/\bpcs\b/gi, 'قطع').replace(/\bcm\b/gi, 'سم').replace(/\bEGP\b/g, 'جنيه');
    }
    /* سلة قديمة اتخزنت قبل ما نفصل اللون عن المقاس: بنقسّم النص ونعرف كل جزء من الخريطة */
    function oldParts(it, m) {
        var out = { colour: '', design: '', size: '', pieces: '' };
        (it.variant || '').split(' · ').forEach(function (tok) {
            if (!tok) { return; }
            var hit = '';
            ['c', 'd', 's', 'p'].some(function (cat) {
                if (((m && m[cat]) || {})[tok]) {
                    hit = cat;
                    out[{ c: 'colour', d: 'design', s: 'size', p: 'pieces' }[cat]] = tok;
                    return true;
                }
                return false;
            });
            if (!hit) { out.size = out.size ? out.size + ' · ' + tok : tok; }
        });
        return out;
    }
    function sheetParts(it) {
        var m = AR_NAMES[it.id] || null;
        var colour = it.colour, design = it.design, size = it.size, pieces = it.pieces;
        if (colour == null && design == null && size == null && pieces == null) {
            var o = oldParts(it, m);
            colour = o.colour; design = o.design; size = o.size; pieces = o.pieces;
        }
        /* لو المقاس هو نفسه اللون (كروت الألوان) مايتكررش في خانة المقاس */
        if (!size) { size = it.sizeFull || ''; }
        var sizeOnly = (size && colour && size === colour) ? '' : size;
        var bits = [arWord(m, 'd', design), arWord(m, 's', sizeOnly), arWord(m, 'p', pieces)]
            .filter(function (x) { return !!x; });
        return { name: (m && m.n) || it.name, color: arWord(m, 'c', colour), size: bits.join('، ') };
    }

    function message(ship, orderNo) {
        var lines = [];
        if (orderNo) { lines.push(S.orderNoLabel + ': ' + orderNo); }
        lines.push(S.order);
        items.forEach(function (it, i) {
            lines.push('');
            lines.push((i + 1) + ') ' + (it.variant ? it.name + ' — ' + it.variant : it.name));
            lines.push(S.qty + ': ' + it.qty);
            lines.push(S.price + ': ' + it.price + ' ' + S.cur);
        });
        lines.push('');
        lines.push(S.total + ': ' + total() + ' ' + S.cur);
        if (ship) {
            lines.push('');
            lines.push(S.shipHead + ':');
            lines.push(S.msgName + ': ' + ship.name);
            lines.push(S.msgPhone + ': ' + ship.phone);
            lines.push(S.msgAddress + ': ' + ship.address);
            if (ship.notes) { lines.push(S.msgNotes + ': ' + ship.notes); }
        }
        return lines.join('\n');
    }
    function waHref() {
        if (!items.length) { return WA; }
        return WA + '?text=' + encodeURIComponent(message());
    }

    listEl.addEventListener('click', function (e) {
        var b = e.target.closest('[data-act]');
        if (!b) { return; }
        var i = parseInt(b.getAttribute('data-i'), 10);
        if (!items[i]) { return; }
        var act = b.getAttribute('data-act');
        if (act === 'plus') { items[i].qty += 1; }
        if (act === 'minus') { items[i].qty -= 1; if (items[i].qty < 1) { items.splice(i, 1); } }
        if (act === 'del') { items.splice(i, 1); }
        save();
        paintCount();
        render();
    });

    var lastFocus = null;
    function openCart() {
        if (!cart) { return; }
        lastFocus = doc.activeElement;
        render();
        setTab('cart');
        ov.hidden = false;
        cart.classList.add('is-open');
        doc.body.classList.add('no-scroll');
        var x = cart.querySelector('.cart-x');
        if (x) { x.focus({ preventScroll: true }); }
    }
    function closeCart() {
        ov.hidden = true;
        cart.classList.remove('is-open');
        doc.body.classList.remove('no-scroll');
        if (lastFocus && lastFocus.focus) { lastFocus.focus({ preventScroll: true }); }
    }
    if (cartBtn) { cartBtn.addEventListener('click', openCart); }
    ov.addEventListener('click', closeCart);
    cart.querySelector('.cart-x').addEventListener('click', closeCart);
    /* ---------- بيانات التوصيل قبل ما الطلب يروح واتساب ---------- */
    var shipOv = el('div', 'ship-ov');
    shipOv.hidden = true;
    var ship = el('div', 'ship');
    ship.setAttribute('role', 'dialog');
    ship.setAttribute('aria-modal', 'true');
    ship.setAttribute('aria-label', S.shipTitle);
    ship.innerHTML =
        '<div class="ship-h"><h2 class="ship-t">' + S.shipTitle + '</h2>' +
        '<button class="cart-x ship-x" type="button" aria-label="' + S.close + '">×</button></div>' +
        '<div class="ship-steps">' +
        '<div class="ship-steps-t">' +
        '<span data-step="1" data-n="1">' + S.step1 + '</span>' +
        '<span data-step="2" data-n="2">' + S.step2 + '</span>' +
        '<span data-step="3" data-n="3">' + S.step3 + '</span>' +
        '</div>' +
        '<div class="ship-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>' +
        '</div>' +
        '<p class="ship-hint">' + S.shipHint + '</p>' +
        '<p class="ship-warn" hidden></p>' +
        '<label class="ship-hp" aria-hidden="true"><span>Company</span>' +
        '<input class="ship-in" name="ship-hp" type="text" tabindex="-1" autocomplete="off"></label>' +
        '<div class="ship-body ship-step" data-step-body="1">' +
        '<label class="ship-f"><span class="ship-l">' + S.name + '</span>' +
        '<input class="ship-in" name="ship-name" type="text" autocomplete="name" placeholder="' + S.namePh + '">' +
        '<span class="ship-err" data-err="name"></span></label>' +
        '<label class="ship-f"><span class="ship-l">' + S.phone + '</span>' +
        '<input class="ship-in" name="ship-phone" type="tel" inputmode="tel" autocomplete="tel" dir="ltr" placeholder="' + S.phonePh + '">' +
        '<span class="ship-err" data-err="phone"></span></label>' +
        '<label class="ship-f"><span class="ship-l">' + S.gov + '</span>' +
        '<select class="ship-in ship-sel" name="ship-gov" autocomplete="address-level1">' +
        '<option value="">' + S.govPh + '</option>' + GOV_KEYS.map(function (g) {
            return '<option value="' + g + '">' + g + '</option>';
        }).join('') + '</select>' +
        '<span class="ship-err" data-err="gov"></span></label>' +
        '<label class="ship-f"><span class="ship-l">' + S.city + '</span>' +
        '<select class="ship-in ship-sel" name="ship-city" autocomplete="address-level2" disabled>' +
        '<option value="">' + S.cityWait + '</option></select>' +
        '<span class="ship-err" data-err="city"></span></label>' +
        '<label class="ship-f"><span class="ship-l">' + S.address + '</span>' +
        '<textarea class="ship-in ship-ta" name="ship-address" rows="2" autocomplete="street-address" placeholder="' + S.addressPh + '"></textarea>' +
        '<span class="ship-err" data-err="address"></span></label>' +
        '<label class="ship-f"><span class="ship-l">' + S.notes + '</span>' +
        '<textarea class="ship-in ship-ta" name="ship-notes" rows="2" placeholder="' + S.notesPh + '"></textarea></label>' +
        '<label class="ship-consent"><input class="ship-ok" type="checkbox" name="ship-consent">' +
        '<span>' + S.consent + ' <a href="' + privacyHref() + '" target="_blank" rel="noopener">' + S.consentLink + '</a></span></label>' +
        '<span class="ship-err" data-err="consent"></span>' +
        '</div>' +
        '<div class="ship-confirm ship-step" data-step-body="2" hidden></div>' +
        '<div class="ship-sending ship-step" data-step-body="3" hidden>' +
        '<span class="fx-spin" aria-hidden="true"></span>' +
        '<p class="ship-sending-t">' + S.sendingHint + '</p></div>' +
        '<div class="ship-foot">' +
        '<p class="ship-total">' + S.total + ': <b>' + total() + ' ' + S.cur + '</b></p>' +
        '<button class="btn ship-send" type="button">' + S.send + '</button>' +
        '<button class="btn ghost ship-back" type="button">' + S.back + '</button>' +
        '</div>';
    doc.body.appendChild(shipOv);
    doc.body.appendChild(ship);

    var fGov = ship.querySelector('[name="ship-gov"]');
    var fCity = ship.querySelector('[name="ship-city"]');
    var fName = ship.querySelector('[name="ship-name"]');
    var fPhone = ship.querySelector('[name="ship-phone"]');
    var fAddr = ship.querySelector('[name="ship-address"]');
    var fNotes = ship.querySelector('[name="ship-notes"]');
    var errBoxes = ship.querySelectorAll('.ship-err');
    var stepEls = [].slice.call(ship.querySelectorAll('[data-step-body]'));
    var stepTabs = [].slice.call(ship.querySelectorAll('.ship-steps-t span'));
    var barEl = ship.querySelector('.ship-bar');
    var barFill = ship.querySelector('.ship-bar i');
    var hintEl = ship.querySelector('.ship-hint');
    var warnEl = ship.querySelector('.ship-warn');
    var footBox = ship.querySelector('.ship-foot');
    var hpEl = ship.querySelector('[name="ship-hp"]');
    var confirmEl = ship.querySelector('.ship-confirm');
    var sendBtn = ship.querySelector('.ship-send');
    var backBtn = ship.querySelector('.ship-back');
    var curStep = 1;
    var shipData = null;

    /* ---------- شريط الخطوات: بيانات التوصيل ← تأكيد ← إرسال ---------- */
    function setStep(n) {
        curStep = n;
        stepEls.forEach(function (b) {
            b.hidden = (parseInt(b.getAttribute('data-step-body'), 10) !== n);
        });
        stepTabs.forEach(function (t) {
            var k = parseInt(t.getAttribute('data-step'), 10);
            t.classList.toggle('is-on', k === n);
            t.classList.toggle('is-done', k < n);
        });
        var pct = n === 1 ? 34 : (n === 2 ? 67 : 100);
        barFill.style.width = pct + '%';
        barEl.setAttribute('aria-valuenow', pct);
        sendBtn.textContent = n === 2 ? S.send : S.next;
        sendBtn.disabled = n === 3;
        backBtn.textContent = n === 2 ? S.edit : S.back;
        backBtn.hidden = (n === 1 || n === 3);
        hintEl.textContent = n === 2 ? S.confirmHint : S.shipHint;
        hintEl.hidden = (n === 3);
    }

    function renderConfirm(d) {
        confirmEl.innerHTML = '';
        confirmEl.appendChild(el('p', 'ship-cf-h', S.itemsHead));
        var ul = el('ul', 'ship-cf-list');
        items.forEach(function (it) {
            var li = el('li');
            var im = doc.createElement('img');
            if (it.img) { im.src = it.img; }
            im.alt = ''; im.width = 44; im.height = 44;
            var nm = el('span', 'nm');
            nm.appendChild(el('span', '', it.name));
            if (it.variant) { nm.appendChild(el('small', '', it.variant)); }
            nm.appendChild(el('small', '', S.qty + ': ' + it.qty));
            li.appendChild(im);
            li.appendChild(nm);
            li.appendChild(el('b', '', (it.price * it.qty) + ' ' + S.cur));
            ul.appendChild(li);
        });
        confirmEl.appendChild(ul);
        confirmEl.appendChild(el('p', 'ship-cf-h', S.shipHead));
        var box = el('div', 'ship-cf-box');
        [[S.msgName, d.name], [S.msgPhone, d.phone], [S.msgAddress, d.address]].forEach(function (r) {
            var p = el('p');
            p.appendChild(el('span', 'k', r[0] + ': '));
            p.appendChild(doc.createTextNode(r[1] || ''));
            box.appendChild(p);
        });
        if (d.notes) {
            var pn = el('p');
            pn.appendChild(el('span', 'k', S.msgNotes + ': '));
            pn.appendChild(doc.createTextNode(d.notes));
            box.appendChild(pn);
        }
        confirmEl.appendChild(box);
    }

    /* المدينة بتتبني من المحافظة، وأول ما المحافظة تتغير المدينة بتترجع من الأول */
    function fillCities() {
        var g = fGov.value;
        fCity.innerHTML = '';
        var first = doc.createElement('option');
        first.value = '';
        first.textContent = g ? S.cityPh : S.cityWait;
        fCity.appendChild(first);
        (GOVS[g] || []).forEach(function (c) {
            var o = doc.createElement('option');
            o.value = c;
            o.textContent = c;
            fCity.appendChild(o);
        });
        if (g) {
            var oth = doc.createElement('option');
            oth.value = S.other;
            oth.textContent = S.other;
            fCity.appendChild(oth);
        }
        fCity.disabled = !g;
        fCity.classList.remove('is-bad');
        setErr('city', '');
    }
    fGov.addEventListener('change', fillCities);

    /* SHIP-PERSIST — بيانات التوصيل بتتحفظ زي السلة، وبترجع لوحدها لو رجع لورا أو قفل الصفحة */
    var SHIPKEY = 'larose_ship_v1';
    function saveShip() {
        try {
            localStorage.setItem(SHIPKEY, JSON.stringify({
                name: fName.value, phone: fPhone.value, gov: fGov.value,
                city: fCity.value, addr: fAddr.value, notes: fNotes.value
            }));
        } catch (err) {}
    }
    function clearShip() { try { localStorage.removeItem(SHIPKEY); } catch (err) {} }
    function loadShip() {
        var d = null;
        try { d = JSON.parse(localStorage.getItem(SHIPKEY) || 'null'); } catch (err) { d = null; }
        if (!d || typeof d !== 'object') { return; }
        if (d.name) { fName.value = d.name; }
        if (d.phone) { fPhone.value = d.phone; }
        if (d.gov) { fGov.value = d.gov; fillCities(); }
        if (d.city) { fCity.value = d.city; }
        if (d.addr) { fAddr.value = d.addr; }
        if (d.notes) { fNotes.value = d.notes; }
    }
    [fName, fPhone, fAddr, fNotes].forEach(function (f) { f.addEventListener('input', saveShip); });
    fGov.addEventListener('change', saveShip);
    fCity.addEventListener('change', saveShip);
    loadShip();
    /* SHIP-PERSIST-END */

    function setErr(key, msg) {
        var box = ship.querySelector('.ship-err[data-err="' + key + '"]');
        if (!box) { return; }
        box.textContent = msg || '';
        box.hidden = !msg;
        var field = ship.querySelector('[name="ship-' + key + '"]');
        if (field) { field.classList.toggle('is-bad', !!msg); }
    }
    function clearErrs() {
        [].slice.call(errBoxes).forEach(function (b) { b.textContent = ''; b.hidden = true; });
        [fName, fPhone, fAddr, fGov, fCity].forEach(function (f) { if (f) { f.classList.remove('is-bad'); } });
    }
    function digits(s) { return (s || '').replace(/[^0-9]/g, ''); }

    function openShip() {
        closeCart();
        clearErrs();
        shipOpenedAt = Date.now();
        if (warnEl) { warnEl.hidden = true; warnEl.textContent = ''; }
        if (hpEl) { hpEl.value = ''; }
        if (footBox) { footBox.style.display = ''; }
        shipData = null;
        ship.querySelector('.ship-total').innerHTML = S.total + ': <b>' + total() + ' ' + S.cur + '</b>';
        setStep(1);
        barFill.style.width = '0%';            /* الشريط بيبدأ من الصفر وبيمشي بسرعة في أول لحظة */
        shipOv.hidden = false;
        ship.classList.add('is-open');
        doc.body.classList.add('no-scroll');
        window.setTimeout(function () {
            var pct = 34;
            barFill.style.width = pct + '%';
            barEl.setAttribute('aria-valuenow', pct);
            fName.focus({ preventScroll: true });
        }, 40);
    }
    function closeShip() {
        shipOv.hidden = true;
        ship.classList.remove('is-open');
        doc.body.classList.remove('no-scroll');
        if (curStep !== 1) { setStep(1); }
    }

    /* التحقق من البيانات: بيرجع البيانات لو تمام، ولو فيه غلط بيرجع null وبيورّي الرسالة */
    function collectShip() {
        clearErrs();
        var okBox = ship.querySelector('[name="ship-consent"]');
        if (okBox && !okBox.checked) {
            setErr('consent', S.errConsent);
            okBox.focus({ preventScroll: false });
            return null;
        }
        var gov = fGov.value;
        var city = fCity.value;
        var details = fAddr.value.replace(/\s+/g, ' ').trim();
        var d = {
            name: fName.value.replace(/\s+/g, ' ').trim(),
            phone: fPhone.value.replace(/\s+/g, ' ').trim(),
            address: [gov, city, details].filter(function (x) { return !!x; }).join('، '),
            notes: fNotes.value.replace(/\s+/g, ' ').trim()
        };
        var bad = null;
        if (!d.name) { setErr('name', S.errName); bad = bad || fName; }
        if (!d.phone) { setErr('phone', S.errPhone); bad = bad || fPhone; }
        else {
            var pd = digits(d.phone);
            var pStart = !/^01/.test(pd);
            var pLen = pd.length !== 11;
            if (pStart && pLen) { setErr('phone', S.errPhoneBoth); bad = bad || fPhone; }
            else if (pStart) { setErr('phone', S.errPhoneStart); bad = bad || fPhone; }
            else if (pLen) { setErr('phone', S.errPhoneLen); bad = bad || fPhone; }
            else if (!/^01[0125]\d{8}$/.test(pd)) { setErr('phone', S.errPhoneBad); bad = bad || fPhone; }
        }
        if (!gov) { setErr('gov', S.errGov); bad = bad || fGov; }
        if (!city) { setErr('city', S.errCity); bad = bad || fCity; }
        if (!details) { setErr('address', S.errAddress); bad = bad || fAddr; }
        if (bad) {
            bad.focus({ preventScroll: false });
            return null;
        }
        return d;
    }

    /* ---------- حماية من الأوردرات الوهمية ---------- */
    var shipOpenedAt = 0;
    var LASTKEY = 'larose_last_send_v1';
    var HP_MIN_MS = 3000;              /* أقل من ٣ ثواني في الفورم = بوت */
    var DUP_MS = 10 * 60 * 1000;       /* نفس الرقم خلال ١٠ دقايق = بنتجاهله */

    function lastSend() {
        try { return JSON.parse(localStorage.getItem(LASTKEY) || 'null'); } catch (e) { return null; }
    }
    function markSent(phone) {
        try { localStorage.setItem(LASTKEY, JSON.stringify({ p: phone, t: Date.now() })); } catch (e) {}
    }
    function makeOrderNo() {
        var d = new Date();
        return 'LR-' + String(d.getFullYear()).slice(2) + pad2(d.getMonth() + 1) + pad2(d.getDate()) +
            '-' + String(Math.floor(1000 + Math.random() * 9000));
    }
    function warn(msg) {
        if (!warnEl) { return; }
        warnEl.textContent = msg;
        warnEl.hidden = false;
    }

    /* شاشة التأكيد بعد ما الطلب يتسجل */
    function showDone(orderNo, href, tt) {
        var box = ship.querySelector('.ship-sending');
        if (box) {
            box.innerHTML =
                '<p class="ship-done-h">' + S.okTitle + '</p>' +
                '<p class="ship-done-no">' + S.orderNoLabel + ': <b>' + orderNo + '</b></p>' +
                '<p class="ship-done-t">' + S.total + ': <b>' + tt.total + ' ' + S.cur + '</b></p>' +
                '<p class="ship-done-hint">' + S.okHint + '</p>' +
                '<a class="btn ship-done-go" href="' + href + '" target="_blank" rel="noopener">' + S.okBtn + '</a>';
        }
        if (warnEl) { warnEl.hidden = true; warnEl.textContent = ''; }
        setStep(3);
        if (footBox) { footBox.style.display = 'none'; }
    }

    function doSend(d) {
        /* ١) فخ البوتات: خانة مخفية، لو اتملت يبقى ده بوت — بنسكت خالص */
        if (hpEl && String(hpEl.value).trim()) { return; }

        /* ٢) الفورم اتملى في أقل من ٣ ثواني */
        if (Date.now() - shipOpenedAt < HP_MIN_MS) {
            warn(S.errFast);
            setStep(1);
            return;
        }

        /* ٣) نفس رقم الموبايل بعت تاني في أقل من ١٠ دقايق */
        var ph = digits(d.phone);
        var last = lastSend();
        if (last && last.p === ph && (Date.now() - last.t) < DUP_MS) {
            warn(S.errDup);
            setStep(1);
            return;
        }

        setStep(3);
        sendBtn.textContent = S.sending;
        var tt = { total: total() };
        var orderNo = makeOrderNo();
        var href = WA + '?text=' + encodeURIComponent(message(d, orderNo));
        goEl.setAttribute('href', href);

        /* تسجيل الطلب في الجدول — لو فشل ما بنقولّش للعميل إن الطلب فشل، وواتساب بيفضل شغّال */
        var moved = false;
        function go() {
            if (moved) { return; }
            moved = true;
            /* الطلب اتبعت: بيتحفظ في «طلباتي» والسلة بتفضى، وبنعرض رقم الأوردر */
            try { saveOrder(orderNo, tt); } catch (err) {}
            clearShip();
            items = [];
            save();
            try { paintCount(); render(); } catch (err) {}
            markSent(ph);
            showDone(orderNo, href, tt);
        }
        function settled() {
            sendBtn.disabled = false;
            go();
        }
        sendBtn.disabled = true;
        var timer = window.setTimeout(settled, 1500);
        try {
            fetch(ORDER_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    token: ORDER_TOKEN,
                    order: orderNo,
                    name: d.name,
                    phone: ph,
                    address: d.address,
                    notes: d.notes,
                    products: items.map(function (it) {
                        var p = sheetParts(it);
                        return { name: p.name, color: p.color, size: p.size, qty: it.qty, price: it.price };
                    }),
                    qty: count(),
                    total: tt.total,
                    lang: lang
                }),
                keepalive: true,
                mode: 'cors',
                credentials: 'omit'
            }).then(function () { window.clearTimeout(timer); settled(); },
                    function () { window.clearTimeout(timer); settled(); });
        } catch (e) {
            window.clearTimeout(timer);
            settled();
        }
    }

    /* الزرار الكبير: في الخطوة الأولى بيراجع البيانات ويفتح التأكيد، وفي التانية بيبعت */
    function onPrimary() {
        if (curStep === 2) { doSend(shipData); return; }
        if (curStep === 3) { return; }
        var d = collectShip();
        if (!d) { return; }
        shipData = d;
        renderConfirm(d);
        setStep(2);
        if (confirmEl.scrollTop) { confirmEl.scrollTop = 0; }
    }

    sendBtn.addEventListener('click', onPrimary);
    backBtn.addEventListener('click', function () {
        if (curStep === 2) { setStep(1); } else { closeShip(); }
    });
    ship.querySelector('.ship-x').addEventListener('click', closeShip);
    shipOv.addEventListener('click', closeShip);
    doc.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && ship.classList.contains('is-open')) { closeShip(); }
    });
    [fName, fPhone, fAddr, fGov, fCity].forEach(function (f) {
        function clear() {
            f.classList.remove('is-bad');
            setErr(f.name.replace('ship-', ''), '');
        }
        f.addEventListener('input', clear);
        f.addEventListener('change', clear);
    });

    goEl.addEventListener('click', function (e) {
        if (!items.length) { e.preventDefault(); return; }
        e.preventDefault();
        openShip();
    });

    /* ---------- البحث ---------- */
    var sov = el('div', 'srch-ov');
    sov.hidden = true;
    var panel = el('div', 'srch');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.setAttribute('aria-label', S.search);
    panel.innerHTML =
        '<div class="srch-top"><span class="srch-ico"></span>' +
        '<input class="srch-in" type="search" autocomplete="off" placeholder="' + S.ph + '" aria-label="' + S.search + '">' +
        '<button class="srch-x" type="button" aria-label="' + S.close + '">×</button></div>' +
        '<ul class="srch-res"></ul>';
    doc.body.appendChild(sov);
    doc.body.appendChild(panel);
    panel.querySelector('.srch-ico').appendChild(icon(ICON_SEARCH, 18));
    var input = panel.querySelector('.srch-in');
    var resEl = panel.querySelector('.srch-res');

    function norm(s) {
        return (s || '').toLowerCase()
            .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
            .replace(/[\u0623\u0625\u0622\u0671]/g, '\u0627')
            .replace(/\u0649/g, '\u064A')
            .replace(/\u0629/g, '\u0647')
            .replace(/\u0624/g, '\u0648')
            .replace(/\u0626/g, '\u064A')
            .replace(/[^\u0621-\u064Aa-z0-9]+/g, ' ')
            .replace(/^\s+|\s+$/g, '');
    }

    var CAT = (window.LAROSE_CATALOG || []).map(function (c) {
        var hay = norm(c.ar) + ' ' + norm(c.en);
        return { c: c, hay: hay, flat: hay.replace(/ /g, ''), words: hay.split(' ') };
    });

    function words(s) { return norm(s).split(' ').filter(function (w) { return !!w; }); }
    function stripAl(w) { return w.replace(/^\u0627\u0644/, ''); }
    function wordHit(hw, t) {
        var T = stripAl(t);
        if (T.length < 2) { return false; }
        for (var i = 0; i < hw.length; i++) {
            var W = stripAl(hw[i]);
            if (W === T) { return true; }
            if (W.indexOf(T) === 0) { return true; }
            if (T.length >= 3 && W.length >= 3 && T.indexOf(W) === 0) { return true; }
        }
        return false;
    }
    function search(q) {
        var n = norm(q);
        if (!n) { return []; }
        var flat = n.replace(/ /g, '');
        var toks = words(q);
        return CAT.filter(function (e) {
            if (e.flat.indexOf(flat) > -1) { return true; }
            return toks.every(function (t) { return wordHit(e.words, t); });
        }).slice(0, 12);
    }

    function paintResults(q) {
        resEl.innerHTML = '';
        var rows = search(q);
        if (!q.trim()) { resEl.hidden = true; return; }
        if (!rows.length) {
            resEl.hidden = false;
            resEl.appendChild(el('li', 'sr-empty', S.none));
            return;
        }
        resEl.hidden = false;
        rows.forEach(function (e) {
            var li = el('li', 'sr');
            var a = doc.createElement('a');
            a.className = 'sr-a';
            a.href = 'products.html' + (e.c.size ? '?size=' + e.c.size : (e.c.design ? '?design=' + e.c.design : '')) + '#' + e.c.id;
            var im = doc.createElement('img');
            im.src = base + e.c.img;
            im.alt = ''; im.width = 46; im.height = 46; im.loading = 'lazy';
            var mid = el('div', 'sr-mid');
            mid.appendChild(el('span', 'sr-n', lang === 'en' ? e.c.en : e.c.ar));
            mid.appendChild(el('span', 'sr-p', e.c.price + ' ' + S.cur));
            a.appendChild(im);
            a.appendChild(mid);
            a.addEventListener('click', function (ev) {
                var target = doc.getElementById(e.c.id);
                if (target) {
                    ev.preventDefault();
                    closeSearch();
                    if (e.c.size) {
                        var sb = target.querySelector('.hsz-b[data-val="' + e.c.size + '"]');
                        if (sb) { sb.click(); }
                    }
                    if (e.c.design) {
                        var g = target.querySelector('[data-gallery]');
                        if (g && window.CustomEvent) {
                            g.dispatchEvent(new CustomEvent('gal:go', { detail: { index: parseInt(e.c.design, 10) - 1 } }));
                        }
                    }
                    var top = target.getBoundingClientRect().top + window.pageYOffset - (header ? header.offsetHeight + 14 : 14);
                    window.scrollTo({ top: top, behavior: 'smooth' });
                    target.classList.add('is-hit');
                    window.setTimeout(function () { target.classList.remove('is-hit'); }, 1800);
                }
            });
            li.appendChild(a);
            resEl.appendChild(li);
        });
    }

    function openSearch() {
        sov.hidden = false;
        panel.classList.add('is-open');
        doc.body.classList.add('no-scroll');
        input.value = '';
        paintResults('');
        window.setTimeout(function () { input.focus(); }, 40);
    }
    function closeSearch() {
        sov.hidden = true;
        panel.classList.remove('is-open');
        doc.body.classList.remove('no-scroll');
    }
    if (srchBtn) { srchBtn.addEventListener('click', openSearch); }
    sov.addEventListener('click', closeSearch);
    panel.querySelector('.srch-x').addEventListener('click', closeSearch);
    input.addEventListener('input', function () { paintResults(input.value); });

    doc.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            if (!sov.hidden) { closeSearch(); }
            if (!ov.hidden) { closeCart(); }
        }
    });

    /* ---------- تشغيل ---------- */
    buildAddButtons();
    paintCount();
    render();
})();
