/* ============================================================
   Born Again Mental Health Rehab — Bilingual support (አማርኛ / English)
   Default language: Amharic. Choice is saved in localStorage.
   ============================================================ */
(function () {
  'use strict';

  var STORAGE_KEY = 'bamhrhc-lang';

  // Amharic translations, keyed by the original English text.
  var T = {
    /* ---- Brand & navigation ---- */
    'Born Again': 'እንደገና የተወለዱ',
    'Mental Health Rehab': 'የአእምሮ ጤና መልሶ ማቋቋም',
    'About': 'ስለ እኛ',
    'Our Programs': 'ፕሮግራሞቻችን',
    'Our Impact': 'የእኛ ተጽዕኖ',
    'Gallery': 'የፎቶ ማዕከል',
    'Get Involved': 'ተሳተፍ',
    'Contact': 'አድራሻ',
    'Donate': 'ድጋፍ ያድርጉ',

    /* ---- Hero (home) ---- */
    'Non-profit • Non-religious • Indigenous': 'ለትርፍ ያልተቋቋመ · ሃይማኖታዊ ያልሆነ · አገር በቀል',
    'Restoring Dignity.': 'ክብርን መመለስ።',
    'Rebuilding Lives.': 'ሕይወትን መልሶ መገንባት።',
    'Born Again Mental Health Rehabilitation & Healing Charity Association rescues, treats, and reintegrates homeless individuals living with severe mental illness in Addis Ababa — with care that is entirely pro-bono and rooted in compassion.': 'እንደገና የተወለዱ የአእምሮ ጤና መልሶ ማቋቋምና ፈውስ የበጎ አድራጎት ማህበር በአዲስ አበባ ከባድ የአእምሮ በሽታ ያለባቸውን ጎዳና ላይ የሚኖሩ ሰዎችን ያድናል፣ ያክማል፣ እንደገናም ወደ ማህበረሰብ ይመልሳል — እንክብካቤው ሙሉ በሙሉ ነፃና በርህሎት የተመሰረተ ነው።',
    'Learn Our Story': 'ታሪካችንን ይወቁ',
    'Support Our Work': 'ስራችንን ይደግፉ',

    /* ---- Stats ---- */
    'Founded in Addis Ababa': 'በአዲስ አበባ የተመሰረተ',
    'Lives reintegrated': 'ወደ ማህበረሰብ የተመለሱ ሕይወቶች',
    'People in residential care': 'በመኖሪያ እንክብካቤ ውስጥ ያሉ ሰዎች',
    'Languages of care': 'የእንክብካቤ ቋንቋዎች',
    'Impact figures as published on the organization’s LinkedIn profile.': 'የተጽዕኖ አሃዞች የማህበሩ በሊንክድኢን መገለጫ ላይ እንደተገለጹት ናቸው።',

    /* ---- About ---- */
    'No one should sleep on the street because of an untreated illness.': 'በማይታከም በሽታ ምክንያት ማንም ሰው በጎዳና ላይ መተኛ የለበትም።',
    'Who We Are': 'እኛ ማን ነን',
    'Compassion in action,': 'ርህሎት በተግባር፣',
    'dignity for all.': 'ክብር ለሁሉም።',
    'Founded around 2015–2016 by': 'በ2015–2016 አካባቢ የተመሰረተው',
    'Kiya Sebhat': 'ኪያ ሰብሃት',
    ', Born Again Mental Health Rehabilitation & Healing Charity Association is a non-profit, non-religious, indigenous humanitarian organization based in Addis Ababa, Ethiopia.': '፣ እንደገና የተወለዱ የአእምሮ ጤና መልሶ ማቋቋምና ፈውስ የበጎ አድራጎት ማህበር በኢትዮጵያ፣ አዲስ አበባ የሚገኝ ለትርፍ ያልተቋቋመ፣ ሃይማኖታዊ ያልሆነ፣ አገር በቀል የሰብአዊ ድጋፍ ድርጅት ነው።',
    'We bridge a critical gap in specialized mental health care through a community-based, structured and supportive residential program. Residents receive medical, psychiatric, social, vocational, and educational support while working to rebuild daily functioning and return to society in meaningful, self-determined roles.': 'በማህበረሰብ ላይ የተመሰረተ፣ መዋቅር ያለውና ደጋፊ በሆነ የመኖሪያ ፕሮግራም አማካኝነት በልዩ የአእምሮ ጤና እንክብካቤ ውስጥ ያለውን ወሳኝ ክፍተት እንሞላለን። ነዋሪዎች የህክምና፣ የሥነ-አእምሮ፣ ማህበራዊ፣ የሙያና የትምህርት ድጋፍ የሚያገኙ ሲሆን ዕለታዊ ተግባራቸውን መልሶ ለመገንባትና በትርጉምና በራስ ውሳኔ ወደ ማህበረሰብ ለመመለስ ይሰራሉ።',
    'Rescue & safe shelter': 'ማዳንና ደህንነቱ የተጠበቀ መጠለያ',
    'Free psychiatric & medical care': 'ነፃ የሥነ-አእምሮና የህክምና እንክብካቤ',
    'Family reunification': 'ከቤተሰብ ጋር መቀላቀል',
    'Discover our programs': 'ፕሮግራሞቻችንን ይወቁ',

    /* ---- Why it matters ---- */
    'Why It Matters': 'ለምን አስፈላጊ ነው',
    'A wide gap between': 'በፍላጎትና በእንክብካቤ መካከል',
    'need and care.': 'ሰፊ ክፍተት።',
    'Mental health challenges are widespread in Ethiopia, yet specialized treatment reaches only a small fraction of those who need it. Born Again exists to close that gap — especially for people living on the streets with nowhere else to turn.': 'የአእምሮ ጤና ችግሮች በኢትዮጵያ ተስፋፍተው ይገኛሉ፣ ሆኖም ግን ልዩ ህክምና ለሚፈልጉት አነስተኛ ድርሻ ብቻ ነው የሚደርሰው። እንደገና የተወለዱ ይህን ክፍተት ለመሙላት የተቋቋመ ነው — በተለይም በጎዳና ላይ ሌላ መጠጊያ ለሌላቸው ሰዎች።',
    'Estimates highlighted by our founder, Kiya Sebhat.': 'ግምቶቹ የመስራቻችን የኪያ ሰብሃት ገለጻዎች ናቸው።',
    'Read his profile →': 'መገለጫውን ይመልከቱ →',
    'of Ethiopians estimated to live with some form of mental disorder': 'በኢትዮጵያውያን መካከል የተወሰነ የአእምሮ ችግር እንዳለባቸው የሚገመተው',
    'receive any form of treatment': 'ማንኛውንም ዓይነት ህክምና የሚያገኙ',
    'receive proper specialty care': 'ትክክለኛ ልዩ እንክብካቤ የሚያገኙ',

    /* ---- Programs ---- */
    'What We Do': 'የምናደርገው',
    'Our Core Programs': 'ዋና ፕሮግራሞቻችን',
    'Holistic, residential care designed to stabilize residents and help them return to independent living.': 'ነዋሪዎችን ለማረጋጋትና ወደ ነጻ ኑሮ ለመመለስ የተነደፈ አጠቃላይ የመኖሪያ እንክብካቤ።',
    'Basic Needs & Shelter': 'መሰረታዊ ፍላጎቶችና መጠለያ',
    'Rescuing individuals from the streets and providing safe housing, nutritious daily meals, clothing, and personal hygiene support.': 'ጎዳና ላይ ያሉ ሰዎችን ማዳን፣ ደህንነቱ የተጠበቀ መኖሪያ፣ አልሚ ምግብ፣ ልብስና የግል ንፅህና ድጋፍ መስጠት።',
    'Medical & Psychiatric Care': 'የህክምናና የሥነ-አእምሮ እንክብካቤ',
    'Clinical psychiatric evaluations, medication management, and general medical checkups to stabilize mental and physical health.': 'ክሊኒካዊ የሥነ-አእምሮ ግምገማ፣ የመድሃኒት አስተዳደርና አጠቃላይ የህክምና ምርመራዎች።',
    'Psychosocial Support & Therapy': 'ሥነ-ልቦናዊ ድጋፍና ህክምና',
    'Trained staff provide psychotherapy and counseling in Amharic, Oromo, and English, addressing trauma and emotional distress.': 'የሰለጠኑ ሰራተኞች በአማርኛ፣ በኦሮምኛና በእንግሊዝኛ የሥነ-ልቦና ህክምናና ምክር ይሰጣሉ።',
    'Vocational & Life-Skills Training': 'የሙያና የሕይወት ክህሎት ስልጠና',
    'Educational programs and practical skill development that prepare residents for life and work after recovery.': 'ነዋሪዎችን ከማገገሚያ በኋላ ለሕይወትና ለሥራ የሚያዘጋጁ የትምህርት ፕሮግራሞችና ተግባራዊ ክህሎት ማዳበር።',
    'Family & Community Reintegration': 'ከቤተሰብና ከማህበረሰብ ጋር መቀላቀል',
    'Once individuals recover and regain daily functioning, we trace their families and facilitate a safe return into their home communities — having successfully reintegrated hundreds of residents.': 'ሰዎች ጥሩ ጤንነት እንደገና ካገኙና ዕለታዊ ተግባራቸውን መፈጸም ከቻሉ በኋላ ቤተሰቦቻቸውን ፈልገን ወደ መኖሪያ ማህበረሰባቸው ደህንነቱ በተጠበቀ ሁኔታ እናመልሳለን — በመቶዎች የሚቆጠሩ ነዋሪዎችን በስኬት መልሰን አስቀምጠናል።',

    /* ---- Who we serve ---- */
    'Who We Serve': 'የምናገለግለው',
    'Care for those': 'ለበለጠ ችሎት ላለቸው',
    'most in need.': 'እንክብካቤ።',
    'Our residential program reaches people who often have nowhere else to turn, while our outpatient support extends care into the wider community.': 'የመኖሪያ ፕሮግራማችን ሌላ መጠጊያ ለሌላቸው ሰዎች ይደርሳል፣ የውጪ ምክር አገልግሎታችን ደግሞ እንክብካቤን ወደ ሰፊው ማህበረሰብ ያስፋፋል።',
    'Refer someone or inquire': 'ሰው ለመመለስ ወይም ለመጠየቅ',
    'Residential Program': 'የመኖሪያ ፕሮግራም',
    'Unhoused adults, teens, and mothers with young children experiencing untreated mental health conditions.': 'ያለ መኖሪያ የሚኖሩ አዋቂዎች፣ ጎረምሶችና ከልጆቻቸው ጋር እናቶች፣ ህክምና ያልተደረገላቸው የአእምሮ ጤና ሁኔታዎች ያለባቸው።',
    'Community Counseling': 'የማህበረሰብ ምክር',
    'Outpatient-style psychosocial support and psychotherapy for adults and teens on a pro-bono or sliding-scale basis.': 'ለአዋቂዎችና ጎረምሶች ነፃ ወይም ተመጣጣኝ ክፍያ ያለው የሥነ-ልቦና ድጋፍና ህክምና።',
    'Services': 'አገልግሎቶች',
    'Psychosocial support · Rehabilitation · Psychotherapy': 'ሥነ-ልቦናዊ ድጋፍ · መልሶ ማቋቋም · የሥነ-ልቦና ህክምና',
    'Serving': 'የምናገለግለው',
    'Adults & teens': 'አዋቂዎችና ጎረምሶች',
    'Languages': 'ቋንቋዎች',
    'Amharic · Oromo · English': 'አማርኛ · ኦሮምኛ · እንግሊዝኛ',
    'Fees': 'ክፍያ',
    'Charity / pro-bono · Sliding scale': 'የበጎ አድራጎት / ነፃ · ተመጣጣኝ ክፍያ',
    'Service details from our': 'የአገልግሎት ዝርዝሮች በእኛ',
    'OpenCounseling listing': 'የኦፕንካውንስሊንግ ዝርዝር',
    ', where the center is listed as accepting new clients.': ' ላይ ሲሆን፣ ማእከሉ አዲስ ደንበኞችን እንደሚቀበል ይገለጻል።',

    /* ---- Impact ---- */
    'Real people. Real recovery.': 'እውነተኛ ሰዎች። እውነተኛ ማገገሚያ።',
    'Since its founding, Born Again has helped hundreds of people rebuild their health and return to the communities they came from.': 'ከተመሰረተች በኋላ እንደገና የተወለዱ በመቶዎች የሚቆጠሩ ሰዎች ጤናቸውን መልሰው ወደ መጡበት ማህበረሰብ እንዲመለሱ ረድታለች።',
    'homeless individuals living with mental illness were supported back into their communities of origin with restored mental health and the capacity to function in society.': 'ጎዳና ላይ የሚኖሩ፣ ከባድ የአእምሮ በሽታ ያለባቸው 374 ሰዎች ጤናቸው እንደገና ተመልሶ በማህበረሰብ ውስጥ የመስራት አቅም አግኝተው ወደ መኖሪያ ማህበረሰባቸው ተመልሰዋል።',
    'women, ages 15–70': 'ሴቶች፣ ከ15–70 ዓመት',
    'men, ages 22–60': 'ወንዶች፣ ከ22–60 ዓመት',
    'children, 9 months–14 years': 'ልጆች፣ ከ9 ወር–14 ዓመት',
    'Reintegration total and current resident figures as published on the organization’s LinkedIn page.': 'የመመለሻ አጠቃላይ ቁጥርና የአሁን ነዋሪዎች ቁጥር የማህበሩ በሊንክድኢን ገጽ ላይ እንደተገለጹት ናቸው።',
    'One of our biggest joys is to help individuals find their light ones again and pass through the bridge back to society with a full recovery from mental illness.': 'ከታላላቅ ደስታችን አንዱ ሰዎች እንደገና ብርሃናቸውን አግኝተው ሙሉ በሙሉ ከአእምሮ በሽታ ነጻ ሆነው ወደ ማህበረሰብ ድልድይ ማለፍን ማየት ነው።',
    'Founder': 'መስራች',
    'View the original post →': 'ዋናውን ጽሑፍ ይመልከቱ →',

    /* ---- Community ---- */
    'In the Community': 'በማህበረሰብ ውስጥ',
    'Together, the story changes.': 'አብረን፣ ታሪኩ ይለወጣል።',
    'Our work is made possible by people and institutions who choose to stand with our residents.': 'ስራችን የሚቻለው ከነዋሪዎቻችን ጎን ለመቆም በሚመርጡ ሰዎችና ተቋማት ነው።',
    'Sporting solidarity': 'የስፖርት አብሮነት',
    'The Ethiopian national team visited the center in collaboration with Wadase Diagnostics and the Ethiopian Football Federation, spending time with our patients.': 'የኢትዮጵያ ብሔራዊ ቡድን ከዋዳሴ ዳይግኖስቲክስና ከኢትዮጵያ እግር ኳስ ፌዴሬሽን ጋር በመተባበር ማእከሉን ጎብኝቶ ከህመምተኞቻችን ጋር ጊዜ አሳልፏል።',
    'Read the story': 'ታሪኩን ይነብቡ',
    'City support': 'የከተማ ድጋፍ',
    'The Addis Ababa City Administration Mayor’s Office joined our Ethiopian New Year celebration and kindly donated holiday items for our residents.': 'የአዲስ አበባ ከተማ አስተዳደር ከንቲባ ጽሕፈት ቤት የኢትዮጵያ አዲስ ዓመት በዓል ላይ ተገኝቶ ለነዋሪዎቻችን የበዓል እቃዎችን ለግሷል።',

    /* ---- Support ---- */
    'Help us keep hope alive.': 'ተስፋን ህያው ለማድረግ ይርዱን።',
    'We rely on community generosity to fund shelter, food, and medication. Every contribution — big or small — changes a life.': 'መጠለያ፣ ምግብና መድሃኒት ለማስተዳደር በማህበረሰብ ልገሳ ላይ እንመሰረታለን። እያንዳንዱ አስተዋጽኦ — ትልቅም ሆነ ትንሽ — አንድን ሕይወት ይለውጣል።',
    'Financial Giving': 'የገንዘብ ድጋፍ',
    'Support our work through major Ethiopian banks or mobile money. Account details are listed in the footer below.': 'በዋና የኢትዮጵያ ባንኮች ወይም በሞባይል ገንዘብ ስራችንን ይደግፉ። የሂሳብ ዝርዝሮች ከታች ባለው ግርጌ ላይ ተዘርዝረዋል።',
    'In-Kind Donations': 'የእቃ ድጋፍ',
    'Food, clothing, and medical supplies are warmly welcomed at our center in Yeka Sub-city.': 'ምግብ፣ ልብስና የህክምና እቃዎች በዬካ ንዑስ ከተማ የሚገኘው ማእከላችን በደስታ ይቀበላል።',
    'Volunteer': 'በፈቃደኝነት መስራት',
    'Share your time and skills with our residents and staff. Reach out to learn about current opportunities.': 'ጊዜዎትንና ክህሎቶትን ከነዋሪዎቻችንና ሰራተኞቻችን ጋር ያካፍሉ። ስለአሁኑ ዕድሎች ለማወቅ ያነጋግሩን።',
    'Ready to make a difference?': 'ለውጥ ለማምጣት ዝግጁ ነዎት?',
    'Contact Us Today': 'ዛሬውኑ ያነጋግሩን',

    /* ---- Footer ---- */
    'A non-profit, non-religious humanitarian association in Addis Ababa, dedicated to rescuing, treating, and reintegrating people living with severe mental illness.': 'በአዲስ አበባ የሚገኝ ለትርፍ ያልተቋቋመ፣ ሃይማኖታዊ ያልሆነ የሰብአዊ ድጋፍ ማህበር ሲሆን፣ ከባድ የአእምሮ በሽታ ያለባቸውን ሰዎች ማዳን፣ ማከምና ወደ ማህበረሰብ መመለስን በሚስተምር ጥረት ይሰራል።',
    'Contact Us': 'እኛን ያነጋግሩ',
    'Kara / Wesen area, Yeka Sub-city (Woreda 12), Addis Ababa, Ethiopia': 'ካራ / ወሰን አካባቢ፣ ዬካ ንዑስ ከተማ (ዋርዳ 12)፣ አዲስ አበባ፣ ኢትዮጵያ',
    'Follow & Support': 'ይከተሉንና ይደግፉ',
    'telebirr / Tel:': 'ቴሌብር / ስልክ፡',
    'Bank Accounts & Support': 'የባንክ ሂሳቦችና ድጋፍ',
    'CBE': 'የኢትዮጵያ ንግድ ባንክ',
    'Awash': 'አዋሽ ባንክ',
    'Abyssinia Bank': 'የአቢሲኒያ ባንክ',
    'Dashen': 'ዳሽን ባንክ',
    'Berhan': 'በርሃን ባንክ',
    'Oromia Bank': 'የኦሮሚያ ባንክ',
    'Sources & further reading:': 'ምንጮችና ተጨማሪ ንባብ፡',
    'Impact figures reflect information published by the organization and may change over time.': 'የተጽዕኖ አሃዞች ድርጅቱ ባተመዘገበው መረጃ ላይ የተመሰረቱ ሲሆን ከጊዜ ወደ ጊዜ ሊለወጡ ይችላሉ።',
    'Born Again Mental Health Rehabilitation & Healing Charity Association. All rights reserved.': 'እንደገና የተወለዱ የአእምሮ ጤና መልሶ ማቋቋምና ፈውስ የበጎ አድራጎት ማህበር። ሁሉም መብቶች የተጠበቁ ናቸው።',
    'Made with care in Addis Ababa, Ethiopia.': 'በፍቅርና በእንክብካቤ በአዲስ አበባ፣ ኢትዮጵያ የተሰራ።',

    /* ---- Gallery page ---- */
    'Photo Gallery': 'የፎቶ ማዕከል',
    'Life at': 'ሕይወት',
    'Born Again.': 'በእንደገና የተወለዱ።',
    'A glimpse into the people, places, and small everyday victories behind our work in Addis Ababa — moments of care, learning, and community.': 'አዲስ አበባ በሚገኘው ስራችን ውስጥ ያሉትን ሰዎች፣ ቦታዎችና ትናንሽ ዕለታዊ ድልዎችን የሚያሳይ እይታ — የእንክብካቤ፣ የመማርና የማህበረሰብ ጊዜያት።',
    '📷 14 photographs': '📷 14 ፎቶግራፎች',
    '❤ Residents & staff': '❤ ነዋሪዎችና ሰራተኞች',
    '✍ Vocational training': '✍ የሙያ ስልጠና',
    'Our Story in Pictures': 'ታሪካችን በስዕሎች',
    'Moments of hope, recovery & community.': 'የተስፋ፣ የማገገሚያና የማህበረሰብ ጊዜያት።',
    'Every photo tells part of a larger story: dignity restored, skills learned, and lives rebuilt together.': 'እያንዳንዱ ፎቶ ክብር ወደነበረበት የሚመለስበት፣ ክህሎት የሚማርበትና ሕይወት አብረው የሚገነቡበትን ታሪክ አንድ ክፍል ይነግራል።',
    'All photos': 'ሁሉም ፎቶዎች',
    'Vocational training': 'የሙያ ስልጠና',
    'Life at the center': 'በማእከሉ ውስጥ ሕይወት',
    'Life at the Center': 'በማእከሉ ውስጥ ሕይወት',
    'Community': 'ማህበረሰብ',
    'Children': 'ልጆች',
    'Vocational Training': 'የሙያ ስልጠና',
    'Residents gathered outside the center': 'ነዋሪዎች ከማእከሉ ውጪ ተሰብስበዋል',
    'Residents, staff and families celebrating together': 'ነዋሪዎች፣ ሰራተኞችና ቤተሰቦች አብረው ያከብራሉ',
    'Learning a craft: sewing training': 'ክህሎት መማር፡ የልብስ መስፋት ስልጠና',
    'Residents outside the center': 'ነዋሪዎች ከማእከሉ ውጪ',
    'A holiday celebration with residents': 'ከነዋሪዎች ጋር የበዓል ደስታ',
    'A moment of togetherness': 'የአብሮነት ጊዜ',
    'The children of Born Again': 'የእንደገና የተወለዱ ልጆች',
    'Inside the tailoring workshop': 'በልብስ መስፋት አውደ ርዕይ ውስጥ',
    'Practicing with the sewing machine': 'በልብስ መስፋት ማሽን መለማመድ',
    'Focused on the craft': 'በክህሎቱ ላይ ትኩረት',
    'Building skills for independent living': 'ለነጻ ኑሮ ክህሎት መገንባት',
    "Learning together in the children's room": 'አብረን መማር በልጆች ክፍል ውስጥ',
    'Story time with the children': 'ከልጆች ጋር የታሪክ ጊዜ',
    'Two young friends in the nursery': 'ሁለት ወጣት ጓደኞች በሕጻናት ክፍል ውስጥ',
    'Photographs courtesy of Born Again Mental Health Rehabilitation & Healing Charity Association. Click any photo to view it full size.': 'ፎቶግራፎች የተወሰዱት ከእንደገና የተወለዱ የአእምሮ ጤና መልሶ ማቋቋምና ፈውስ የበጎ አድራጎት ማህበር ነው። ሙሉ መጠኑን ለማየት ማንኛውንም ፎቶ ጫኑ።',
    'Be Part of the Story': 'የታሪኩ አካል ይሁኑ',
    'Help us create more moments like these.': 'እንደነዚህ ያሉ ብዙ ጊዜያትን ለመፍጠር ይርዱን።',
    'Every meal, every class, and every reunion is made possible by people who choose to stand with our residents.': 'እያንዳንዱ ምግብ፣ እያንዳንዱ ትምህርትና እያንዳንዱ ቤተሰብ መቀላቀል የሚቻለው ከነዋሪዎቻችን ጎን በሚቆሙ ሰዎች ነው።',

    /* ---- Attributes ---- */
    'Born Again Mental Health Rehab logo': 'የእንደገና የተወለዱ የአእምሮ ጤና ማህበር አርማ',
    'Logo symbol of a mind in recovery': 'የማገገሚያ አእምሮ ምልክት',
    'Born Again Mental Health Rehab home': 'የእንደገና የተወለዱ የአእምሮ ጤና መነሻ ገጽ',
    'Main navigation': 'ዋና ዳሰሳ',
    'Toggle navigation': 'ዳሰሳን ክፈት / ዝጋ',
    'Filter photos by category': 'ፎቶዎችን በምድብ አጣር',
    'Photo viewer': 'የፎቶ መመልከቻ',
    'Close photo viewer': 'የፎቶ መመልከቻውን ዝጋ',
    'Previous photo': 'ቀዳሚ ፎቶ',
    'Next photo': 'ቀጣይ ፎቶ',
    'A group of women residents posing together outside the center': 'የሴት ነዋሪዎች ቡድን ከማእከሉ ውጪ አብረው ፎቶ ሲነሱ',
    'A large group of residents, staff and children raising their hands in celebration': 'ነዋሪዎች፣ ሰራተኞችና ልጆች እጃቸውን ከፍ አድርገው ሲያከብሩ',
    'A young woman learning to sew at a sewing machine': 'ወጣት ሴት በልብስ መስፋት ማሽን መስፋትን ስትማር',
    'A group of male residents standing and seated outside a building': 'የወንድ ነዋሪዎች ቡድን ከህንፃ ውጪ ቆመውና ተቀምጠው',
    'A group of women residents holding white paper crosses during a celebration': 'የሴት ነዋሪዎች ቡድን በበዓል ወቅት ነጭ የወረቀት መስቀሎች ይዘው',
    'Residents seated together at an outdoor community gathering': 'ነዋሪዎች ከቤት ውጪ በሚደረግ ማህበረሰብ ስብሰባ ላይ አብረው ተቀምጠው',
    'A group of young children standing together and smiling': 'ወጣት ልጆች ቡድን አብረው ቆመው ፈገግታ',
    'Women working at sewing machines in a bright blue tailoring workshop': 'ሴቶች በሰማያዊ በተቀባው የልብስ መስፋት አውደ ርዕይ ውስጥ እየሰሩ',
    'A woman sewing bright red fabric on a sewing machine': 'ሴት በማሽን ቀይ ጨርቅ እየሰፈች',
    'A woman carefully guiding fabric through a sewing machine': 'ሴት ጨርቅን በጥንቃቄ በማሽን ውስጥ እያስተላለፈች',
    'A woman sewing at a machine with other trainees working behind her': 'ሴት በማሽን እየሰፈች፣ ሌሎች ሰልጣኞች ከኋላዋ እየሰሩ',
    'A caregiver and young children learning together on a colorful mat': 'አስተናጋጅና ወጣት ልጆች በቀለማት ያሸበረቀ ምንጣፍ ላይ አብረው እየማሩ',
    'A group of children gathered with books in the nursery room': 'የልጆች ቡድን በሕጻናት ክፍል ውስጥ መጻሕፍት ይዘው ተሰብስበው',
    'Two young boys looking at the camera while learning together': 'ሁለት ወጣት ወንድ ልጆች አብረው እየተማሩ ካሜራውን እየተመለከቱ',
    'View larger image: Residents gathered outside the center': 'ትልቅ ምስል ይመልከቱ፡ ነዋሪዎች ከማእከሉ ውጪ ተሰብስበዋል',
    'View larger image: Residents, staff and families celebrating together': 'ትልቅ ምስል ይመልከቱ፡ ነዋሪዎች፣ ሰራተኞችና ቤተሰቦች አብረው ያከብራሉ',
    'View larger image: Learning a craft, sewing training': 'ትልቅ ምስል ይመልከቱ፡ ክህሎት መማር፣ የልብስ መስፋት ስልጠና',
    'View larger image: Residents outside the center': 'ትልቅ ምስል ይመልከቱ፡ ነዋሪዎች ከማእከሉ ውጪ',
    'View larger image: A holiday celebration with residents': 'ትልቅ ምስል ይመልከቱ፡ ከነዋሪዎች ጋር የበዓል ደስታ',
    'View larger image: A moment of togetherness': 'ትልቅ ምስል ይመልከቱ፡ የአብሮነት ጊዜ',
    'View larger image: The children of Born Again': 'ትልቅ ምስል ይመልከቱ፡ የእንደገና የተወለዱ ልጆች',
    'View larger image: Inside the tailoring workshop': 'ትልቅ ምስል ይመልከቱ፡ በልብስ መስፋት አውደ ርዕይ ውስጥ',
    'View larger image: Practicing with the sewing machine': 'ትልቅ ምስል ይመልከቱ፡ በልብስ መስፋት ማሽን መለማመድ',
    'View larger image: Focused on the craft': 'ትልቅ ምስል ይመልከቱ፡ በክህሎቱ ላይ ትኩረት',
    'View larger image: Building skills for independent living': 'ትልቅ ምስል ይመልከቱ፡ ለነጻ ኑሮ ክህሎት መገንባት',
    "View larger image: Learning together in the children's room": 'ትልቅ ምስል ይመልከቱ፡ አብረን መማር በልጆች ክፍል ውስጥ',
    'View larger image: Story time with the children': 'ትልቅ ምስል ይመልከቱ፡ ከልጆች ጋር የታሪክ ጊዜ',
    'View larger image: Two young friends in the nursery': 'ትልቅ ምስል ይመልከቱ፡ ሁለት ወጣት ጓደኞች በሕጻናት ክፍል ውስጥ'
  };

  var TITLES = {
    en: {
      index: 'Born Again Mental Health Rehabilitation & Healing Charity Association',
      gallery: 'Gallery — Life at Born Again | Born Again Mental Health Rehab'
    },
    am: {
      index: 'እንደገና የተወለዱ የአእምሮ ጤና መልሶ ማቋቋምና ፈውስ የበጎ አድራጎት ማህበር',
      gallery: 'የፎቶ ማዕከል — እንደገና የተወለዱበት ሕይወት | እንደገና የተወለዱ የአእምሮ ጤና መልሶ ማቋቋም'
    }
  };

  var DESCRIPTIONS = {
    index: 'A non-profit, non-religious indigenous humanitarian organization in Addis Ababa rescuing, treating, and reintegrating homeless individuals living with severe mental illness.',
    indexAm: 'በአዲስ አበባ የሚገኝ ለትርፍ ያልተቋቋመ፣ ሃይማኖታዊ ያልሆነ፣ አገር በቀል የሰብአዊ ድጋፍ ድርጅት ከባድ የአእምሮ በሽታ ያለባቸውን ጎዳና ላይ የሚኖሩ ሰዎችን ያድናል፣ ያክማል፣ ወደ ማህበረሰብም ይመልሳል።',
    gallery: 'Photos of life at Born Again Mental Health Rehabilitation & Healing Charity Association: residents, community gatherings, children, and vocational training in Addis Ababa.',
    galleryAm: 'እንደገና የተወለዱ የአእምሮ ጤና መልሶ ማቋቋምና ፈውስ የበጎ አድራጎት ማህበር ዕለታዊ ሕይወት፡ ነዋሪዎች፣ የማህበረሰብ ስብሰባዎች፣ ልጆችና በአዲስ አበባ የሚሰጥ የሙያ ስልጠና።'
  };

  function normalize(value) {
    return value.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
  }

  // Collect every text node and attribute value we may translate.
  var textNodes = [];
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: function (node) {
      if (!node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
      if (node.parentElement && node.parentElement.closest('script, style')) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  var textOriginals = textNodes.map(function (node) { return node.nodeValue; });
  var textKeys = textOriginals.map(function (value) { return normalize(value); });

  var attrNames = ['alt', 'aria-label', 'title', 'data-caption'];
  var attrRecords = [];
  attrNames.forEach(function (name) {
    document.querySelectorAll('[' + name + ']').forEach(function (el) {
      var original = el.getAttribute(name);
      if (!original) return;
      attrRecords.push({ el: el, name: name, original: original, key: normalize(original) });
    });
  });

  var isGallery = /gallery\.html/i.test(location.pathname);
  var pageKey = isGallery ? 'gallery' : 'index';
  var meta = document.querySelector('meta[name="description"]');
  var originalTitle = document.title;
  var originalDescription = meta ? meta.getAttribute('content') : '';

  function apply(lang) {
    var useAm = lang === 'am';

    textNodes.forEach(function (node, i) {
      var translation = useAm ? T[textKeys[i]] : null;
      if (translation) {
        var original = textOriginals[i];
        var leading = original.match(/^\s*/)[0];
        var trailing = original.match(/\s*$/)[0];
        node.nodeValue = leading + translation + trailing;
      } else {
        node.nodeValue = textOriginals[i];
      }
    });

    attrRecords.forEach(function (record) {
      var translation = useAm ? T[record.key] : null;
      record.el.setAttribute(record.name, translation || record.original);
    });

    document.documentElement.lang = useAm ? 'am' : 'en';
    document.title = useAm ? TITLES.am[pageKey] : (originalTitle || TITLES.en[pageKey]);
    if (meta) {
      meta.setAttribute('content', useAm
        ? (pageKey === 'gallery' ? DESCRIPTIONS.galleryAm : DESCRIPTIONS.indexAm)
        : (originalDescription || (pageKey === 'gallery' ? DESCRIPTIONS.gallery : DESCRIPTIONS.index)));
    }

    document.querySelectorAll('[data-lang]').forEach(function (button) {
      var active = button.dataset.lang === lang;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage unavailable */ }

    // Let the gallery refresh an open lightbox caption after a language change.
    document.dispatchEvent(new CustomEvent('bamhrhc:languagechange', { detail: { lang: lang } }));
  }

  var saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* storage unavailable */ }
  apply(saved === 'en' ? 'en' : 'am'); // Amharic by default

  document.querySelectorAll('[data-lang]').forEach(function (button) {
    button.addEventListener('click', function () {
      apply(button.dataset.lang);
    });
  });
})();
