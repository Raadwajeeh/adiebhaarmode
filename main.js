/* =====================================================
   ADIEB HAARMODE — main.js v3.0
   ===================================================== */

/* ===== REVIEWS DATA — per language ===== */
const reviewsData = {
  nl: [
    { stars:'★★★★★', text:'"Altijd een topkapper! Adieb luistert goed naar wat je wilt en het resultaat is elke keer perfect."', init:'A', name:'Ahmed K.', color:'#00897B', date:'3 weken geleden' },
    { stars:'★★★★★', text:'"Geweldige sfeer en een heerlijke behandeling. Mijn baard ziet er na elk bezoek geweldig uit!"', init:'M', name:'Mohammed R.', color:'#1E88E5', date:'1 maand geleden' },
    { stars:'★★★★★', text:'"Super vriendelijk personeel en heel netjes werk. Ik kom hier al jaren en ben altijd tevreden."', init:'S', name:'Sara V.', color:'#8E24AA', date:'2 maanden geleden' },
    { stars:'★★★★☆', text:'"Mijn kind was meteen op zijn gemak. Echt een fijne salon voor het hele gezin!"', init:'L', name:'Laura B.', color:'#E53935', date:'6 weken geleden' },
    { stars:'★★★★★', text:'"Prachtig interieur, premium producten en ongelooflijk vakmanschap. Echt een aanrader!"', init:'Y', name:'Yusuf Al.', color:'#F4511E', date:'2 weken geleden' },
    { stars:'★★★★★', text:'"De beste kapper in Assen, zonder twijfel. Stijlvol, snel en betaalbaar."', init:'J', name:'Jan D.', color:'#43A047', date:'4 weken geleden' },
  ],
  en: [
    { stars:'★★★★★', text:'"Best barber I\'ve ever been to! Adieb listens carefully and the result is always perfect."', init:'A', name:'Ahmed K.', color:'#00897B', date:'3 weeks ago' },
    { stars:'★★★★★', text:'"Amazing atmosphere and a wonderful treatment. My beard looks great after every visit!"', init:'M', name:'Mohammed R.', color:'#1E88E5', date:'1 month ago' },
    { stars:'★★★★★', text:'"Super friendly staff and very clean work. I\'ve been coming here for years and always satisfied."', init:'S', name:'Sara V.', color:'#8E24AA', date:'2 months ago' },
    { stars:'★★★★☆', text:'"My child felt comfortable right away. Truly a great salon for the whole family!"', init:'L', name:'Laura B.', color:'#E53935', date:'6 weeks ago' },
    { stars:'★★★★★', text:'"Beautiful interior, premium products and incredible craftsmanship. Highly recommended!"', init:'Y', name:'Yusuf Al.', color:'#F4511E', date:'2 weeks ago' },
    { stars:'★★★★★', text:'"The best barber in Assen, without a doubt. Stylish, fast and affordable."', init:'J', name:'Jan D.', color:'#43A047', date:'4 weeks ago' },
  ],
  ar: [
    { stars:'★★★★★', text:'"أفضل حلاق جربته في حياتي! أديب يستمع بعناية والنتيجة دائماً مثالية."', init:'أ', name:'أحمد ك.', color:'#00897B', date:'منذ 3 أسابيع' },
    { stars:'★★★★★', text:'"أجواء رائعة وخدمة ممتازة. لحيتي تبدو رائعة بعد كل زيارة!"', init:'م', name:'محمد ر.', color:'#1E88E5', date:'منذ شهر' },
    { stars:'★★★★★', text:'"طاقم عمل ودود جداً وعمل نظيف للغاية. أتردد هنا منذ سنوات وأنا دائماً راضٍ."', init:'س', name:'سارة ف.', color:'#8E24AA', date:'منذ شهرين' },
    { stars:'★★★★☆', text:'"ابني شعر بالارتياح فوراً. صالون رائع حقاً لكل العائلة!"', init:'ل', name:'لورا ب.', color:'#E53935', date:'منذ 6 أسابيع' },
    { stars:'★★★★★', text:'"ديكور فاخر، منتجات راقية، وإتقان لا يُصدق. أنصح به بشدة!"', init:'ي', name:'يوسف أ.', color:'#F4511E', date:'منذ أسبوعين' },
    { stars:'★★★★★', text:'"أفضل حلاق في أسن بلا شك. أنيق، سريع، وبأسعار معقولة."', init:'ي', name:'يان د.', color:'#43A047', date:'منذ 4 أسابيع' },
  ]
};

/* ===== TRANSLATIONS ===== */
const translations = {
  nl: {
    nav_home:"Home", nav_about:"Over Ons", nav_services:"Diensten",
    nav_gallery:"Galerij", nav_hours:"Openingstijden", nav_contact:"Contact", nav_book:"Afspraken",
    hero_eyebrow:"✦ Professionele Kapper · Assen ✦",
    hero_title_main:"Adieb", hero_title_sub:"Haarmode",
    hero_tagline:"Jouw Stijl. Ons Vakmanschap.",
    hero_sub:"Professionele kapper voor heren, dames en kinderen in het hart van Assen.",
    hero_call:"Bel Nu", hero_book:"Afspraak Maken", hero_services:"Bekijk Diensten",
    about_label:"Ons Verhaal", about_title:"Vakmanschap", about_title_em:"met Passie",
    about_p1:"Welkom bij Adieb Haarmode – een gerenommeerde kapsalon gevestigd in het hart van Assen. Met een diepe passie voor haarstyling en een onwankelbare toewijding aan kwaliteit, bieden wij elke klant een unieke en luxueuze ervaring.",
    about_p2:"Eigenaar Adieb is meer dan een kapper – hij is een vakman met visie. Met meer dan 23 jaar professionele ervaring combineert hij klassieke technieken met moderne trends. Zijn warme aanpak, oog voor detail en persoonlijke service maken elke behandeling onvergetelijk.",
    about_years:"Jaar Ervaring", about_cta:"Maak een Afspraak",
    owner_title:"Eigenaar & Hoofdkapper",
    feat_1:"Professionele specialisten", feat_2:"Premium producten",
    feat_3:"Heren, dames & kinderen", feat_4:"Luxe sfeer & comfort",
    services_label:"Wat Wij Bieden", services_title:"Onze Diensten",
    services_sub:"Stijlvol genieten voor elk lid van het gezin",
    svc_women:"Dames", svc_men:"Heren", svc_kids:"Kinderen",
    svc_women_desc:"Knippen, kleuren, stylen en verzorgen. Laat u verwennen door onze experts.",
    svc_men_desc:"Knippen, scheren, baard trimmen & meer. Klassiek vakmanschap voor de moderne man.",
    svc_kids_desc:"Zorgzame behandelingen in een kindvriendelijke sfeer. Plezier én een top kapsel.",
    svc_discover:"Ontdekken →",
    gallery_label:"Ons Werk", gallery_title:"Galerij",
    filter_all:"Alles", filter_women:"Dames", filter_men:"Heren",
    filter_kids:"Kinderen", filter_salon:"Salon",
    hours_label:"Wij Staan Voor U Klaar", hours_title:"Openingstijden", hours_title_short:"Openingstijden",
    footer_hours_compact:"Di–Do 09:00–18:00 · Vr 09:00–20:00 · Za 09:00–17:00",
    hours_note:"Iedereen is welkom en afspraken hebben de voorkeur.",
    hours_cta:"Plan Uw Bezoek",
    day_mon:"Maandag", day_tue:"Dinsdag", day_tue_fri:"Di – Vr",
    day_wed:"Woensdag", day_thu:"Donderdag", day_fri:"Vrijdag",
    day_sat:"Zaterdag", day_sun:"Zondag", closed:"Gesloten",
    reviews_label:"Wat Klanten Zeggen", reviews_title:"Beoordelingen", reviews_count:"op Google",
    map_label:"Kom Langs", map_title:"Onze Locatie",
    address_label:"Adres", phone_label:"Telefoon",
    map_cta:"Maak een Afspraak", map_open:"Open in Google Maps",
    footer_tagline:"Stijl en vakmanschap in Assen.",
    footer_nav:"Navigatie", footer_rights:"Alle rechten voorbehouden.",
    page_services_eye:"Adieb Haarmode", page_services_title:"Onze Diensten",
    svc_women_h:"Dames Behandelingen", svc_men_h:"Heren Behandelingen", svc_kids_h:"Kinderen Behandelingen",
    svc_women_desc_full:"Knippen, kleuren, stylen en verzorgen. Laat u verwennen door onze experts.",
    svc_men_desc_full:"Knippen, scheren, baard trimmen & meer. Klassiek vakmanschap voor de moderne man.",
    svc_kids_desc_full:"Zorgzame behandelingen in een kindvriendelijke sfeer.",
    w_haircut:"Knippen", w_haircut_d:"Professioneel damesknippen op maat – lang, midden of kort.",
    w_blow:"Wassen & Föhnen", w_blow_d:"Wassen, verzorgen en stijlvol föhnen voor een geweldige look.",
    w_color:"Verven", w_color_d:"Haar kleuren met premium producten – van highlights tot volledig verven.",
    w_treat:"Haarbehandeling", w_treat_d:"Intensieve haarmaskers en voedende behandelingen voor stralend haar.",
    m_haircut:"Knippen", m_haircut_d:"Klassiek of modern herenknippen met precisie en stijl.",
    m_beard:"Baard Scheren", m_beard_d:"Professioneel baard scheren en contouren voor een perfecte look.",
    m_combo:"Knippen + Baard", m_combo_d:"Compleet verzorgde look: haarknip én baard in één behandeling.",
    m_wash:"Wassen & Stylen", m_wash_d:"Shampoowassen, conditioner en professioneel föhnen & stylen.",
    k_haircut:"Kinderknippen Boys (tot 10 jaar)", k_haircut_d:"Zorgvuldig knippen voor jongens tot 10 jaar in een rustige sfeer.",
    k_baby:"Kinderstyling Girls", k_baby_d:"Styling voor meisjes met aandacht voor uitstraling en gemak.",
    k_girls_cut:"Kinderknippen Girls (tot 10 jaar)", k_girls_cut_d:"Zorgvuldig knippen voor meisjes tot 10 jaar met een mooi resultaat.",
    w_cut2:"Knippen", w_cut2_d:"Professioneel knippen afgestemd op uw stijl en haarlengte.",
    w_washcutblow:"Wassen, knippen & föhnen", w_washcutblow_d:"Complete behandeling voor een verzorgde coupe en mooi gestyled resultaat.",
    w_style2:"Haar Styling", w_style2_d:"Styling op maat voor dagelijks draagcomfort of een speciale gelegenheid.",
    w_color2:"Haar verven", w_color2_d:"Kleuring met een passende tint en professionele afwerking.",
    w_highlights2:"Highlights / Kleuren", w_highlights2_d:"Accentkleuren, highlights en kleurwerk voor extra dimensie en glans.",
    w_treatment2:"Haarbehandeling (verzorging)", w_treatment2_d:"Intensieve verzorging voor herstel, voeding en langdurige haarconditie.",
    m_cut2:"Knippen", m_cut2_d:"Strak en professioneel herenknippen met oog voor detail.",
    m_beard2:"Baard scheren", m_beard2_d:"Nauwkeurig scheren en modelleren voor een verzorgde baardlijn.",
    m_combo2:"Haar + Baard", m_combo2_d:"Complete combinatiebehandeling voor haar en baard in één afspraak.",
    m_clip2:"Tondeuse knippen", m_clip2_d:"Efficiënt en strak tondeusewerk voor een nette, frisse look.",
    m_color2:"Haar verven", m_color2_d:"Professionele kleuring voor heren met een natuurlijke of opvallende finish.",
    m_face2:"Gezicht behandeling", m_face2_d:"Verzorgende gezichtsbehandeling voor een frisse en nette uitstraling.",
    m_wax2:"Gezicht harsen", m_wax2_d:"Verwijderen van ongewenste gezichtshaartjes met een verzorgde afwerking.",
    from_25:"vanaf €25", from_45:"vanaf €45", from_80:"vanaf €80", from_150:"vanaf €150", from_10:"vanaf €10",
        book_now:"Boeken",
    cta_title:"Klaar voor een Nieuwe Look?", cta_sub:"Maak vandaag nog een afspraak bij Adieb Haarmode",
    contact_eye:"Adieb Haarmode", contact_title:"Maak een Afspraak",
    contact_direct:"Direct Contact", contact_reach:"Neem Contact Op",
    contact_intro:"Wij staan voor u klaar. Bel ons, stuur een WhatsApp of gebruik het formulier.",
    wa_msg:"Stuur een bericht",
    form_title:"Afspraak Formulier",
    form_note:"Vul het formulier in – wij sturen u automatisch een WhatsApp bericht.",
    form_name:"Uw Naam", form_cat:"Categorie", form_cat_ph:"Kies een categorie",
    form_svc:"Dienst", form_svc_ph:"Kies een dienst", form_msg:"Opmerking (optioneel)",
    form_send:"Stuur via WhatsApp",
    form_disc:"U wordt doorgestuurd naar WhatsApp met een kant-en-klaar bericht.",
  },
  en: {
    nav_home:"Home", nav_about:"About Us", nav_services:"Services",
    nav_gallery:"Gallery", nav_hours:"Opening Hours", nav_contact:"Contact Us", nav_book:"Book Now",
    hero_eyebrow:"✦ Professional Barber · Assen ✦",
    hero_title_main:"Adieb", hero_title_sub:"Haarmode",
    hero_tagline:"Your Style. Our Craft.",
    hero_sub:"Professional hairdresser for men, women and children in the heart of Assen.",
    hero_call:"Call Now", hero_book:"Book Appointment", hero_services:"View Services",
    about_label:"Our Story", about_title:"Craftsmanship", about_title_em:"with Passion",
    about_p1:"Welcome to Adieb Haarmode – a renowned hair salon in the heart of Assen. With a deep passion for hairstyling and an unwavering commitment to quality, we offer every client a unique and luxurious experience.",
    about_p2:"Owner Adieb is more than a barber – he is a craftsman with vision. With over 23 years of professional experience, he combines classic techniques with modern trends. His warm approach, eye for detail and personal service make every treatment unforgettable.",
    about_years:"Years Experience", about_cta:"Make an Appointment",
    owner_title:"Owner & Head Barber",
    feat_1:"Professional specialists", feat_2:"Premium products",
    feat_3:"Men, women & children", feat_4:"Luxury atmosphere & comfort",
    services_label:"What We Offer", services_title:"Our Services",
    services_sub:"Stylish experiences for every family member",
    svc_women:"Women", svc_men:"Men", svc_kids:"Children",
    svc_women_desc:"Cutting, coloring, styling and care. Let our experts pamper you.",
    svc_men_desc:"Haircuts, shaving, beard trimming & more. Classic craftsmanship for the modern man.",
    svc_kids_desc:"Caring treatments in a child-friendly atmosphere. Fun and a great haircut.",
    svc_discover:"Discover →",
    gallery_label:"Our Work", gallery_title:"Gallery",
    filter_all:"All", filter_women:"Women", filter_men:"Men",
    filter_kids:"Children", filter_salon:"Salon",
    hours_label:"We Are Here For You", hours_title:"Opening Hours", hours_title_short:"Opening Hours",
    footer_hours_compact:"Tue–Thu 09:00–18:00 · Fri 09:00–20:00 · Sat 09:00–17:00",
    hours_note:"Everyone is welcome, and appointments are preferred.",
    hours_cta:"Plan Your Visit",
    day_mon:"Monday", day_tue:"Tuesday", day_tue_fri:"Tue – Fri",
    day_wed:"Wednesday", day_thu:"Thursday", day_fri:"Friday",
    day_sat:"Saturday", day_sun:"Sunday", closed:"Closed",
    reviews_label:"What Clients Say", reviews_title:"Reviews", reviews_count:"on Google",
    map_label:"Visit Us", map_title:"Our Location",
    address_label:"Address", phone_label:"Phone",
    map_cta:"Make an Appointment", map_open:"Open in Google Maps",
    footer_tagline:"Style and craft in Assen.",
    footer_nav:"Navigation", footer_rights:"All rights reserved.",
    page_services_eye:"Adieb Haarmode", page_services_title:"Our Services",
    svc_women_h:"Women's Treatments", svc_men_h:"Men's Treatments", svc_kids_h:"Children's Treatments",
    svc_women_desc_full:"Cutting, coloring, styling and care. Let our experts pamper you.",
    svc_men_desc_full:"Haircuts, shaving, beard trimming & more. Classic craftsmanship for the modern man.",
    svc_kids_desc_full:"Caring treatments in a child-friendly atmosphere.",
    w_haircut:"Haircut", w_haircut_d:"Professional women's haircut to measure – long, medium or short.",
    w_blow:"Wash & Blowdry", w_blow_d:"Wash, condition and stylish blowdry for a wonderful look.",
    w_color:"Coloring", w_color_d:"Hair coloring with premium products – from highlights to full color.",
    w_treat:"Hair Treatment", w_treat_d:"Intensive hair masks and nourishing treatments for radiant hair.",
    m_haircut:"Haircut", m_haircut_d:"Classic or modern men's haircut with precision and style.",
    m_beard:"Beard Shave", m_beard_d:"Professional beard shaving and contouring for a perfect look.",
    m_combo:"Haircut + Beard", m_combo_d:"Complete look: haircut and beard in one treatment.",
    m_wash:"Wash & Style", m_wash_d:"Shampoo wash, conditioner and professional blowdry & styling.",
    k_haircut:"Boys Haircut (up to 10 years)", k_haircut_d:"Careful haircut for boys up to 10 years old in a calm atmosphere.",
    k_baby:"Girls Styling", k_baby_d:"Styling for girls with attention to appearance and everyday comfort.",
    k_girls_cut:"Girls Haircut (up to 10 years)", k_girls_cut_d:"Careful haircut for girls up to 10 years old with a beautiful result.",
    w_cut2:"Haircut", w_cut2_d:"Professional haircut tailored to your style and hair length.",
    w_washcutblow:"Wash, haircut & blow-dry", w_washcutblow_d:"Complete treatment for a polished haircut and beautifully styled result.",
    w_style2:"Hair Styling", w_style2_d:"Tailored styling for daily wear or a special occasion.",
    w_color2:"Hair coloring", w_color2_d:"Hair coloring with a suitable shade and professional finishing.",
    w_highlights2:"Highlights / Coloring", w_highlights2_d:"Accent colors, highlights and color work for extra dimension and shine.",
    w_treatment2:"Hair treatment (care)", w_treatment2_d:"Intensive care for repair, nourishment and long-lasting hair condition.",
    m_cut2:"Haircut", m_cut2_d:"Sharp and professional men's haircut with attention to detail.",
    m_beard2:"Beard shave", m_beard2_d:"Precise shaving and shaping for a clean beard line.",
    m_combo2:"Hair + Beard", m_combo2_d:"Complete combined treatment for hair and beard in one appointment.",
    m_clip2:"Clipper haircut", m_clip2_d:"Efficient and precise clipper work for a neat, fresh look.",
    m_color2:"Hair coloring", m_color2_d:"Professional men's coloring with a natural or striking finish.",
    m_face2:"Facial treatment", m_face2_d:"Refreshing facial treatment for a clean and well-groomed appearance.",
    m_wax2:"Face waxing", m_wax2_d:"Removal of unwanted facial hair with a well-groomed finish.",
    from_25:"from €25", from_45:"from €45", from_80:"from €80", from_150:"from €150", from_10:"from €10",
    book_now:"Book",
    cta_title:"Ready for a New Look?", cta_sub:"Make an appointment at Adieb Haarmode today",
    contact_eye:"Adieb Haarmode", contact_title:"Make an Appointment",
    contact_direct:"Direct Contact", contact_reach:"Get In Touch",
    contact_intro:"We are here for you. Call us, send a WhatsApp or use the form.",
    wa_msg:"Send a message",
    form_title:"Appointment Form",
    form_note:"Fill in the form – we will send you a WhatsApp message automatically.",
    form_name:"Your Name", form_cat:"Category", form_cat_ph:"Choose a category",
    form_svc:"Service", form_svc_ph:"Choose a service", form_msg:"Comment (optional)",
    form_send:"Send via WhatsApp",
    form_disc:"You will be redirected to WhatsApp with a ready-made message.",
  },
  ar: {
    nav_home:"الرئيسية", nav_about:"من نحن", nav_services:"الخدمات",
    nav_gallery:"معرض الصور", nav_hours:"أوقات العمل", nav_contact:"تواصل معنا", nav_book:"احجز موعداً",
    hero_eyebrow:"✦ صالون شعر احترافي · أسن ✦",
    hero_title_main:"أديب", hero_title_sub:"هارمود",
    hero_tagline:"أسلوبك. إتقاننا.",
    hero_sub:"صالون شعر احترافي للرجال والسيدات والأطفال في قلب مدينة أسن.",
    hero_call:"اتصل الآن", hero_book:"احجز موعداً", hero_services:"استعرض الخدمات",
    about_label:"قصتنا", about_title:"الإتقان", about_title_em:"بشغف حقيقي",
    about_p1:"مرحباً بكم في أديب هارمود — صالون شعر راقٍ يقع في قلب مدينة أسن. أسسناه بشغف حقيقي للتصفيف وتفانٍ راسخ في تقديم أفضل جودة، لنمنح كل عميل تجربة فريدة وفاخرة.",
    about_p2:"صاحب الصالون أديب أكثر من مجرد حلاق — إنه حرفي بصير بخبرة تتجاوز 23 سنة. يجمع بين الأساليب الكلاسيكية والاتجاهات العصرية. أسلوبه الدافئ وعينه الدقيقة وخدمته الشخصية تجعل كل زيارة لا تُنسى.",
    about_years:"سنوات خبرة", about_cta:"احجز موعداً",
    owner_title:"المالك والحلاق الرئيسي",
    feat_1:"متخصصون محترفون", feat_2:"منتجات فاخرة",
    feat_3:"رجال، سيدات وأطفال", feat_4:"أجواء فاخرة ومريحة",
    services_label:"ما نقدمه", services_title:"خدماتنا",
    services_sub:"تجربة أنيقة لكل فرد من العائلة",
    svc_women:"سيدات", svc_men:"رجال", svc_kids:"أطفال",
    svc_women_desc:"قص، صبغ، تصفيف وعناية. دعينا خبراءنا يدللونك.",
    svc_men_desc:"قص الشعر، الحلاقة، تشكيل اللحية والمزيد. إتقان كلاسيكي للرجل العصري.",
    svc_kids_desc:"خدمات لطيفة في أجواء محببة للأطفال.",
    svc_discover:"اكتشف ←",
    gallery_label:"أعمالنا", gallery_title:"معرض الصور",
    filter_all:"الكل", filter_women:"سيدات", filter_men:"رجال",
    filter_kids:"أطفال", filter_salon:"الصالون",
    hours_label:"نحن هنا من أجلك", hours_title:"أوقات العمل", hours_title_short:"أوقات العمل",
    footer_hours_compact:"الثلاثاء–الخميس 09:00–18:00 · الجمعة 09:00–20:00 · السبت 09:00–17:00",
    hours_note:"الجميع مرحب بهم، ويُفضَّل حجز موعد مسبقاً.",
    hours_cta:"خطط لزيارتك",
    day_mon:"الإثنين", day_tue:"الثلاثاء", day_tue_fri:"الث – الجمعة",
    day_wed:"الأربعاء", day_thu:"الخميس", day_fri:"الجمعة",
    day_sat:"السبت", day_sun:"الأحد", closed:"مغلق",
    reviews_label:"ماذا يقول عملاؤنا", reviews_title:"التقييمات", reviews_count:"على Google",
    map_label:"قم بزيارتنا", map_title:"موقعنا",
    address_label:"العنوان", phone_label:"الهاتف",
    map_cta:"احجز موعداً", map_open:"افتح في خرائط Google",
    footer_tagline:"أناقة وإتقان في أسن.",
    footer_nav:"التنقل", footer_rights:"جميع الحقوق محفوظة.",
    page_services_eye:"أديب هارمود", page_services_title:"خدماتنا",
    svc_women_h:"خدمات السيدات", svc_men_h:"خدمات الرجال", svc_kids_h:"خدمات الأطفال",
    svc_women_desc_full:"قص، صبغ، تصفيف وعناية. دعينا خبراءنا يدللونك.",
    svc_men_desc_full:"قص الشعر، الحلاقة، تشكيل اللحية والمزيد.",
    svc_kids_desc_full:"خدمات لطيفة في أجواء محببة للأطفال.",
    w_haircut:"قص الشعر", w_haircut_d:"قص شعر السيدات الاحترافي حسب الطلب — طويل أو متوسط أو قصير.",
    w_blow:"غسيل وتجفيف", w_blow_d:"غسيل وعناية وتجفيف أنيق للحصول على مظهر رائع.",
    w_color:"صبغ الشعر", w_color_d:"صبغ الشعر بمنتجات فاخرة — من الهايلايت إلى الصبغ الكامل.",
    w_treat:"علاج الشعر", w_treat_d:"أقنعة مكثفة وعلاجات مغذية لشعر متألق.",
    m_haircut:"قص الشعر", m_haircut_d:"قص شعر الرجال الكلاسيكي أو العصري بدقة وأناقة.",
    m_beard:"حلاقة اللحية", m_beard_d:"حلاقة اللحية احترافية وتشكيلها للحصول على إطلالة مثالية.",
    m_combo:"قص + لحية", m_combo_d:"إطلالة متكاملة: قص الشعر واللحية في جلسة واحدة.",
    m_wash:"غسيل وتصفيف", m_wash_d:"غسيل الشعر مع البلسم وتجفيف وتصفيف احترافي.",
    k_haircut:"قص أطفال (حتى 12 سنة)", k_haircut_d:"قص شعر لطيف للأطفال في أجواء آمنة ومحببة.",
    k_baby:"تصفيف البنات", k_baby_d:"تصفيف للبنات مع الاهتمام بالمظهر والراحة في التصفيف.",
    k_girls_cut:"قص البنات (حتى 10 سنوات)", k_girls_cut_d:"قص دقيق للبنات حتى 10 سنوات مع نتيجة جميلة.",
    w_cut2:"قص الشعر", w_cut2_d:"قص احترافي يناسب أسلوبك وطول شعرك.",
    w_washcutblow:"غسل، قص وتجفيف", w_washcutblow_d:"خدمة متكاملة للحصول على قصة مرتبة ونتيجة مصففة بشكل جميل.",
    w_style2:"تصفيف الشعر", w_style2_d:"تصفيف مخصص للاستخدام اليومي أو للمناسبات الخاصة.",
    w_color2:"صبغ الشعر", w_color2_d:"تلوين الشعر بدرجة مناسبة ولمسة نهائية احترافية.",
    w_highlights2:"هايلايت / ألوان", w_highlights2_d:"ألوان مميزة وهايلايت ولمسات لونية لإضافة بُعد ولمعان.",
    w_treatment2:"عناية بالشعر", w_treatment2_d:"عناية مكثفة لإصلاح الشعر وتغذيته والحفاظ على حالته لفترة أطول.",
    m_cut2:"قص الشعر", m_cut2_d:"قص رجالي أنيق واحترافي مع اهتمام بالتفاصيل.",
    m_beard2:"حلاقة اللحية", m_beard2_d:"حلاقة وتحديد دقيقان للحصول على خط لحية مرتب.",
    m_combo2:"شعر + لحية", m_combo2_d:"خدمة متكاملة للشعر واللحية في موعد واحد.",
    m_clip2:"قص بالماكينة", m_clip2_d:"قص سريع ودقيق بالماكينة للحصول على مظهر مرتب ومنعش.",
    m_color2:"صبغ الشعر", m_color2_d:"صبغ احترافي للرجال بلمسة طبيعية أو بارزة.",
    m_face2:"عناية بالوجه", m_face2_d:"جلسة عناية بالوجه لإطلالة نظيفة ومرتبة.",
    m_wax2:"إزالة شعر الوجه بالشمع", m_wax2_d:"إزالة شعر الوجه غير المرغوب فيه مع لمسة نهائية مرتبة.",
    from_25:"ابتداءً من €25", from_45:"ابتداءً من €45", from_80:"ابتداءً من €80", from_150:"ابتداءً من €150", from_10:"ابتداءً من €10",
    book_now:"احجز",
    cta_title:"هل أنت جاهز لإطلالة جديدة؟", cta_sub:"احجز موعدك في أديب هارمود اليوم",
    contact_eye:"أديب هارمود", contact_title:"احجز موعداً",
    contact_direct:"تواصل مباشر", contact_reach:"تواصل معنا",
    contact_intro:"نحن هنا من أجلك. اتصل بنا، أرسل واتساب أو استخدم النموذج.",
    wa_msg:"أرسل رسالة",
    form_title:"نموذج الحجز",
    form_note:"أكمل النموذج — سنرسل لك رسالة واتساب جاهزة تلقائياً.",
    form_name:"اسمك الكريم", form_cat:"الفئة", form_cat_ph:"اختر الفئة",
    form_svc:"الخدمة", form_svc_ph:"اختر الخدمة", form_msg:"ملاحظة (اختياري)",
    form_send:"أرسل عبر واتساب",
    form_disc:"ستُحوَّل إلى واتساب مع رسالة جاهزة.",
  }
};

/* ===== STATE ===== */
const urlLang = new URLSearchParams(window.location.search).get('lang');
let currentLang = ['nl','en','ar'].includes(urlLang) ? urlLang : (localStorage.getItem('adieb_lang') || 'nl');



const seoConfig = {
  index: {
    nl: {
      title: 'Kapper in Assen | Adieb Haarmode',
      description: 'Adieb Haarmode is een professionele kapper in Assen voor heren, dames en kinderen. Knippen, scheren, stylen en persoonlijke service.',
      locale: 'nl_NL'
    },
    en: {
      title: 'Hair Salon in Assen | Adieb Haarmode',
      description: 'Adieb Haarmode is a professional hair salon in Assen for men, women and children. Haircuts, shaving, styling and personal service.',
      locale: 'en_US'
    },
    ar: {
      title: 'صالون شعر في أسن | أديب هارمود',
      description: 'أديب هارمود صالون شعر احترافي في أسن للرجال والسيدات والأطفال. قص شعر، حلاقة، تصفيف وخدمة شخصية.',
      locale: 'ar_AR'
    }
  },
  services: {
    nl: {
      title: 'Diensten | Adieb Haarmode Assen',
      description: 'Bekijk de diensten van Adieb Haarmode in Assen voor heren, dames en kinderen, inclusief knippen, baard, styling en haarverzorging.',
      locale: 'nl_NL'
    },
    en: {
      title: 'Services | Adieb Haarmode Assen',
      description: 'Explore Adieb Haarmode services in Assen for men, women and children, including haircuts, beard care, styling and hair treatments.',
      locale: 'en_US'
    },
    ar: {
      title: 'الخدمات | أديب هارمود أسن',
      description: 'تعرّف على خدمات أديب هارمود في أسن للرجال والسيدات والأطفال، بما في ذلك قص الشعر، العناية باللحية، التصفيف وعلاجات الشعر.',
      locale: 'ar_AR'
    }
  },
  contact: {
    nl: {
      title: 'Afspraak Maken | Adieb Haarmode Assen',
      description: 'Neem contact op met Adieb Haarmode in Assen voor een afspraak via telefoon of WhatsApp. Bekijk openingstijden en locatie.',
      locale: 'nl_NL'
    },
    en: {
      title: 'Book an Appointment | Adieb Haarmode Assen',
      description: 'Contact Adieb Haarmode in Assen to book an appointment by phone or WhatsApp. View opening hours and location.',
      locale: 'en_US'
    },
    ar: {
      title: 'احجز موعداً | أديب هارمود أسن',
      description: 'تواصل مع أديب هارمود في أسن لحجز موعد عبر الهاتف أو واتساب. اعرض أوقات العمل والموقع.',
      locale: 'ar_AR'
    }
  }
};

function getPageKey() {
  const path = window.location.pathname;
  if (path.endsWith('/services.html') || path.endsWith('services.html')) return 'services';
  if (path.endsWith('/contact.html') || path.endsWith('contact.html')) return 'contact';
  return 'index';
}

function updateSeoForLanguage(lang) {
  const pageKey = getPageKey();
  const pageSeo = (seoConfig[pageKey] && seoConfig[pageKey][lang]) || seoConfig[pageKey].nl;
  document.title = pageSeo.title;

  const setMeta = (selector, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute('content', value);
  };

  setMeta('meta[name="description"]', pageSeo.description);
  setMeta('meta[property="og:title"]', pageSeo.title);
  setMeta('meta[property="og:description"]', pageSeo.description);
  setMeta('meta[name="twitter:title"]', pageSeo.title);
  setMeta('meta[name="twitter:description"]', pageSeo.description);
  setMeta('meta[property="og:locale"]', pageSeo.locale);

  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  const canonical = document.getElementById('canonical-link');
  if (canonical) canonical.href = `${url.origin}${url.pathname}`;
}

function syncLangInUrl(lang) {
  const url = new URL(window.location.href);
  url.searchParams.set('lang', lang);
  window.history.replaceState({}, '', `${url.pathname}?${url.searchParams.toString()}`);
}


/* ===== LANGUAGE ===== */
function buildReviewsCarousel(lang) {
  const track = document.getElementById('reviewsTrack');
  if (!track) return;
  const reviews = reviewsData[lang] || reviewsData.nl;
  const isRTL = lang === 'ar';

  const gLogo = `<svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>`;
  const mapsUrl = 'https://maps.app.goo.gl/7BCKEvmiAVFijXrB6';

  track.innerHTML = reviews.map(r => `
    <article class="review-card gmr-card"${isRTL ? ' dir="rtl"' : ''}>
      <div class="gmr-card-top">
        <div class="gmr-reviewer">
          <div class="gmr-avatar" style="background:${r.color}">${r.init}</div>
          <div class="gmr-reviewer-info">
            <strong class="gmr-name">${r.name}</strong>
            <span class="gmr-time">${r.date}</span>
          </div>
        </div>
        ${gLogo}
      </div>
      <div class="gmr-stars-card">${r.stars}</div>
      <p class="gmr-text">${r.text}</p>
      <a class="gmr-footer-link" href="${mapsUrl}" rel="noopener noreferrer" target="_blank">Google Maps</a>
    </article>
  `).join('');

  const viewport = document.getElementById('reviewsViewport');
  if (viewport) {
    viewport.scrollLeft = isRTL ? viewport.scrollWidth : 0;
  }
}

function applyLang(lang, options = {}) {
  currentLang = lang;
  localStorage.setItem('adieb_lang', lang);
  const t = translations[lang] || translations.nl;
  const isRTL = lang === 'ar';

  /* Set document direction & language */
  document.documentElement.lang = lang;
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.body.dir = isRTL ? 'rtl' : 'ltr';

  /* Add/remove arabic class for CSS targeting */
  document.documentElement.classList.toggle('lang-ar', isRTL);
  document.body.classList.toggle('is-rtl', isRTL);

  /* Translate all data-i18n elements */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.textContent = t[key];
  });

  /* Update lang button label */
  const labels = { nl: 'NL', en: 'EN', ar: 'AR' };
  document.querySelectorAll('#currentLang').forEach(el => {
    el.textContent = labels[lang] || 'NL';
  });

  /* Active state on lang options */
  document.querySelectorAll('.lang-opt[data-lang]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
  });

  /* Fix form selects direction */
  document.querySelectorAll('select, input, textarea').forEach(el => {
    el.dir = isRTL ? 'rtl' : 'ltr';
  });

  /* Update category select options text */
  const catSel = document.getElementById('f_cat');
  if (catSel) {
    if (catSel.options[0]) catSel.options[0].textContent = t.form_cat_ph || '';
    const catMap = { dames: 'svc_women', heren: 'svc_men', kinderen: 'svc_kids' };
    for (let i = 1; i < catSel.options.length; i++) {
      const v = catSel.options[i].value;
      if (catMap[v] && t[catMap[v]]) catSel.options[i].textContent = t[catMap[v]];
    }

    /* Rebuild service select text on language switch */
    if (typeof updateServices === 'function') {
      updateServices();
    }
  }

  /* Rebuild reviews carousel with correct language */
  buildReviewsCarousel(lang);
  updateSeoForLanguage(lang);
  if (options.syncUrl) syncLangInUrl(lang);
  initSeoHelpers();
}

function switchLang(lang) {
  applyLang(lang, { syncUrl: true });
  const dd = document.getElementById('langDropdown');
  if (dd) dd.classList.remove('open');
}

/* ===== NAVBAR + BURGER MENU ===== */
(function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const burger   = document.getElementById('burger');
  const navLinks = document.getElementById('navLinks');
  const mobileMenu = document.getElementById('mobileMenu');
  const overlay  = document.getElementById('navOverlay');
  const langToggle   = document.getElementById('langToggle');
  const langDropdown = document.getElementById('langDropdown');

  if (!navbar) return;

  /* Scroll: add .scrolled class */
  const handleScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ── Burger / Mobile Menu ── */
  if (burger && mobileMenu) {
    const openMenu = () => {
      burger.classList.add('open');
      mobileMenu.classList.add('open');
      mobileMenu.setAttribute('aria-hidden', 'false');
      if (overlay) overlay.classList.add('show');
      document.body.style.overflow = 'hidden';
      burger.setAttribute('aria-expanded', 'true');
    };
    const closeMenu = () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
      if (overlay) overlay.classList.remove('show');
      document.body.style.overflow = '';
      burger.setAttribute('aria-expanded', 'false');
    };
    const toggleMenu = () => {
      mobileMenu.classList.contains('open') ? closeMenu() : openMenu();
    };

    burger.addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
    if (overlay) overlay.addEventListener('click', closeMenu);

    mobileMenu.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => setTimeout(closeMenu, 40));
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 1024) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });
  }

  /* ── Language Dropdown ── */
  if (langToggle && langDropdown) {
    langToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('open');
    });
    document.addEventListener('click', () => langDropdown.classList.remove('open'));
    langDropdown.addEventListener('click', (e) => e.stopPropagation());
  }
})();

/* ===== GALLERY FILTER + LIGHTBOX ===== */
(function initGallery() {
  const filters = document.querySelectorAll('.filter-btn');
  const grid = document.getElementById('galleryGrid');
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const getMaxVisibleItems = () => window.matchMedia('(max-width: 768px)').matches ? 8 : 9;

  if (!filters.length || !grid || !items.length) return;

  const shuffle = (array) => {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  };

  const getVisibleItems = (filter) => {
    const maxVisibleItems = getMaxVisibleItems();

    if (filter === 'all') {
      return shuffle(items).slice(0, maxVisibleItems);
    }

    return items
      .filter((item) => (item.dataset.category || item.dataset.cat || '') === filter)
      .slice(0, maxVisibleItems);
  };

  const applyFilter = (filter) => {
    const visibleItems = getVisibleItems(filter);
    const visibleSet = new Set(visibleItems);

    filters.forEach((button) => {
      const active = button.getAttribute('data-filter') === filter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    visibleItems.forEach((item) => grid.appendChild(item));

    items.forEach((item) => {
      item.classList.toggle('hidden', !visibleSet.has(item));
    });
  };

  filters.forEach((btn) => {
    btn.setAttribute('aria-pressed', btn.classList.contains('active') ? 'true' : 'false');
    btn.addEventListener('click', () => applyFilter(btn.getAttribute('data-filter') || 'all'));
  });

  const getActiveFilter = () => document.querySelector('.filter-btn.active')?.getAttribute('data-filter') || 'all';

  applyFilter(getActiveFilter());

  window.addEventListener('resize', () => {
    applyFilter(getActiveFilter());
  });

  items.forEach((item) => {
    item.addEventListener('click', () => {
      if (!lightbox || !lbImg || item.classList.contains('hidden')) return;

      const img = item.querySelector('img');
      if (!img) return;

      lbImg.src = img.src;
      lbImg.alt = img.alt;
      if (lbCaption) lbCaption.textContent = item.getAttribute('data-title') || img.alt || '';
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLb = () => {
    if (lightbox) lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };
  if (lbClose) lbClose.addEventListener('click', closeLb);
  if (lightbox) lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLb(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });
})();


/* ===== REVIEWS — MANUAL ONLY ===== */
(function initReviewsManual() {
  const viewport = document.getElementById('reviewsViewport');
  const track = document.getElementById('reviewsTrack');
  const prev = document.getElementById('reviewsPrev');
  const next = document.getElementById('reviewsNext');
  if (!viewport || !track) return;

  const getStep = () => {
    const card = track.querySelector('.review-card');
    if (!card) return Math.max(280, viewport.clientWidth * 0.85);
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0);
    return card.getBoundingClientRect().width + gap;
  };

  const scrollReviews = (direction) => {
    const isRTL = document.documentElement.dir === 'rtl';
    const amount = getStep() * (isRTL ? -direction : direction);
    viewport.scrollBy({ left: amount, behavior: 'smooth' });
  };

  prev?.addEventListener('click', () => scrollReviews(-1));
  next?.addEventListener('click', () => scrollReviews(1));

  let isDown = false;
  let startX = 0;
  let startScroll = 0;

  viewport.addEventListener('pointerdown', (e) => {
    isDown = true;
    startX = e.clientX;
    startScroll = viewport.scrollLeft;
    viewport.classList.add('is-dragging');
  });

  const stopDrag = () => {
    isDown = false;
    viewport.classList.remove('is-dragging');
  };

  viewport.addEventListener('pointermove', (e) => {
    if (!isDown) return;
    const delta = e.clientX - startX;
    viewport.scrollLeft = startScroll - delta;
  });

  viewport.addEventListener('pointerup', stopDrag);
  viewport.addEventListener('pointercancel', stopDrag);
  viewport.addEventListener('mouseleave', stopDrag);
})();

/* ===== SERVICES SUBNAV ===== */
(function initSubnav() {
  const btns = document.querySelectorAll('.subnav-btn');
  if (!btns.length) return;
  const pairs = [];
  btns.forEach(btn => {
    const id = (btn.getAttribute('href') || '').replace('#','');
    const el = id ? document.getElementById(id) : null;
    if (el) pairs.push({ btn, el });
  });
  window.addEventListener('scroll', () => {
    const pos = window.scrollY + 160;
    pairs.forEach(({ btn, el }) => {
      btn.classList.toggle('active', pos >= el.offsetTop && pos < el.offsetTop + el.offsetHeight);
    });
  }, { passive:true });
})();

/* ===== HIGHLIGHT TODAY ===== */
(function highlightToday() {
  const dayMap = {2:'day_tue', 3:'day_wed', 4:'day_thu', 5:'day_fri', 6:'day_sat'};
  const d = new Date().getDay();
  if (dayMap[d]) {
    const dayLabel = document.querySelector(`.hours-row span[data-i18n="${dayMap[d]}"]`);
    const row = dayLabel ? dayLabel.closest('.hours-row') : null;
    if (row) row.classList.add('hours-row--today');
  }
})();

/* ===== FORM — Dynamic Services ===== */
const servicesByCategory = {
  dames: {
    nl:['Knippen – €27','Wassen, knippen & föhnen – €45','Haar Styling – vanaf €25','Haar verven – vanaf €45','Highlights / Kleuren – vanaf €80','Haarbehandeling (verzorging) – vanaf €150'],
    en:['Haircut – €27','Wash, Cut & Blow-Dry – €45','Hair Styling – from €25','Hair Coloring – from €45','Highlights / Coloring – from €80','Hair Treatment (care) – from €150'],
    ar:['قص الشعر – €27','غسل وقص وتجفيف – €45','تصفيف الشعر – من €25','صبغ الشعر – من €45','هايلايت / ألوان – من €80','علاج الشعر (عناية) – من €150'],
  },
  heren: {
    nl:['Knippen – €24','Baard scheren – €15','Haar + Baard – €29','Tondeuse knippen – €15','Haar verven – vanaf €25','Gezicht behandeling – €25','Gezicht harsen – vanaf €10'],
    en:['Haircut – €24','Beard Shave – €15','Hair + Beard – €29','Clipper Cut – €15','Hair Coloring – from €25','Facial Treatment – €25','Face Waxing – from €10'],
    ar:['قص الشعر – €24','حلاقة اللحية – €15','الشعر + اللحية – €29','قص بالماكينة – €15','صبغ الشعر – من €25','عناية بالوجه – €25','إزالة شعر الوجه بالشمع – من €10'],
  },
  kinderen: {
    nl:['Kinderknippen Boys (tot 10 jaar) – €17','Kinderstyling Girls – €20','Kinderknippen Girls (tot 10 jaar) – €20'],
    en:["Boys Haircut (up to 10 years) – €17",'Girls Styling – €20',"Girls Haircut (up to 10 years) – €20"],
    ar:['قص أولاد (حتى 10 سنوات) – €17','تصفيف بنات – €20','قص بنات (حتى 10 سنوات) – €20'],
  }
};

function updateServices() {
  const cat = document.getElementById('f_cat')?.value;
  const group = document.getElementById('serviceGroup');
  const svc = document.getElementById('f_svc');
  if (!group || !svc) return;
  if (!cat) {
    group.style.display = 'none';
    svc.innerHTML = '';
    return;
  }

  group.style.display = 'block';
  const t = translations[currentLang] || translations.nl;
  const list = servicesByCategory[cat]?.[currentLang] || servicesByCategory[cat]?.nl || [];
  const previousIndex = svc.selectedIndex > 0 ? svc.selectedIndex : 0;

  svc.innerHTML = `<option value="">${t.form_svc_ph}</option>`;
  list.forEach((serviceText) => {
    const option = document.createElement('option');
    option.value = serviceText;
    option.textContent = serviceText;
    svc.appendChild(option);
  });

  if (previousIndex > 0 && previousIndex < svc.options.length) {
    svc.selectedIndex = previousIndex;
  }
}

function sendWhatsApp() {
  const name = document.getElementById('f_name')?.value?.trim();
  const catEl = document.getElementById('f_cat');
  const svcEl = document.getElementById('f_svc');
  const msg = document.getElementById('f_msg')?.value?.trim();
  const t = translations[currentLang] || translations.nl;

  if (!name) {
    document.getElementById('f_name')?.focus();
    return;
  }

  const catTxt = catEl?.options[catEl?.selectedIndex]?.text || '-';
  const svcTxt = svcEl?.options[svcEl?.selectedIndex]?.text || '-';

  const msgs = {
    nl:`Hallo, mijn naam is ${name}.\nIk wil graag een afspraak maken.\nCategorie: ${catTxt}\nDienst: ${svcTxt}${msg ? '\nOpmerking: ' + msg : ''}`,
    en:`Hello, my name is ${name}.\nI would like to make an appointment.\nCategory: ${catTxt}\nService: ${svcTxt}${msg ? '\nNote: ' + msg : ''}`,
    ar:`مرحباً، اسمي ${name}.\nأرغب في حجز موعد.\nالفئة: ${catTxt}\nالخدمة: ${svcTxt}${msg ? '\nملاحظة: ' + msg : ''}`
  };

  // REPLACE: update WhatsApp number (digits only, no +)
  const waNumber = '31624692203';
  window.open(`https://wa.me/${waNumber}?text=${encodeURIComponent(msgs[currentLang] || msgs.nl)}`, '_blank');
}

/* ===== SCROLL ANIMATIONS ===== */
(function initAnimations() {
  if (!('IntersectionObserver' in window)) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll(
    '.service-card, .svc-item-card, .about-grid, .hours-card, .gallery-item, .quick-btn'
  ).forEach(el => obs.observe(el));
})();

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  applyLang(currentLang);
});

/* Rebuild reviews on resize (mobile/desktop switch) */
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => { buildReviewsCarousel(currentLang); }, 250);
});


/* ===== DYNAMIC YEAR ===== */
(function setDynamicYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

/* ===== RUNTIME SEO HELPERS ===== */
function initSeoHelpers() {
  const SITE_URL = 'https://adiebhaarmode.nl';
  const canonical = document.getElementById('canonical-link');
  const ogUrl = document.getElementById('og-url');
  const ogImage = document.getElementById('og-image');
  const twitterImage = document.getElementById('twitter-image');
  const pathName = window.location.pathname;
  const isHome = /(^\/$)|(^\/index\.html$)/.test(pathName);
  const pageUrl = isHome ? `${SITE_URL}/` : `${SITE_URL}${pathName}`;
  const imageUrl = `${SITE_URL}/images/hero/adieb-haarmode-kapper-assen-hero.webp`;

  if (canonical) canonical.href = pageUrl;
  if (ogUrl) ogUrl.setAttribute('content', pageUrl);
  if (ogImage) ogImage.setAttribute('content', imageUrl);
  if (twitterImage) twitterImage.setAttribute('content', imageUrl);

  let schema = document.getElementById('local-business-schema');
  if (!schema) {
    schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.id = 'local-business-schema';
    document.head.appendChild(schema);
  }

  const pageKey = getPageKey();
  const pageNameByLang = {
    nl: { index: 'Home', services: 'Diensten', contact: 'Contact' },
    en: { index: 'Home', services: 'Services', contact: 'Contact' },
    ar: { index: 'الرئيسية', services: 'الخدمات', contact: 'التواصل' }
  };
  const currentSeo = (seoConfig[pageKey] && seoConfig[pageKey][currentLang]) || seoConfig[pageKey].nl;
  schema.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'HairSalon',
        '@id': `${SITE_URL}/#organization`,
        name: 'Adieb Haarmode',
        image: [imageUrl, `${SITE_URL}/Logo.png`],
        logo: `${SITE_URL}/Logo.png`,
        url: `${SITE_URL}/`,
        telephone: '+31 6 24692203',
        priceRange: '€€',
        description: currentSeo.description,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Markt 14',
          postalCode: '9401 GT',
          addressLocality: 'Assen',
          addressCountry: 'NL'
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 52.9926,
          longitude: 6.5623
        },
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Tuesday',
            opens: '09:00',
            closes: '18:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Wednesday',
            opens: '09:00',
            closes: '18:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Thursday',
            opens: '09:00',
            closes: '18:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Friday',
            opens: '09:00',
            closes: '20:00'
          },
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: 'Saturday',
            opens: '09:00',
            closes: '17:00'
          }
        ],
        sameAs: [
          'https://www.instagram.com/adiebhaarmode/',
          'https://wa.me/31624692203',
          'https://maps.app.goo.gl/7BCKEvmiAVFijXrB6'
        ],
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+31 6 24692203',
          contactType: 'customer service',
          areaServed: 'NL',
          availableLanguage: ['nl', 'en', 'ar']
        }
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: 'Adieb Haarmode',
        inLanguage: ['nl', 'en', 'ar'],
        publisher: { '@id': `${SITE_URL}/#organization` }
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: currentSeo.title,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        primaryImageOfPage: imageUrl,
        inLanguage: currentLang,
        description: currentSeo.description,
        breadcrumb: {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Adieb Haarmode', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: pageNameByLang[currentLang][pageKey], item: pageUrl }
          ]
        }
      }
    ]
  });
}

initSeoHelpers();
