/*
 * Trésors de la Sunnah — Bibliothèque des hadiths
 * ------------------------------------------------
 * Numérotation : Sahih al-Boukhari selon la numérotation de Muhammad Fu'âd
 * 'Abd al-Bâqî (reprise dans l'édition de Fath al-Bârî et sur sunnah.com).
 * Sahih Muslim : même numérotation de 'Abd al-Bâqî.
 *
 * Les textes arabes reproduisent la partie prophétique (matn) — souvent un
 * extrait — sans la chaîne de transmission (isnâd).
 *
 * type :
 *   "parole"      → parole du Prophète ﷺ
 *   "qudsi"       → hadith qudsi (le Prophète ﷺ rapporte une parole d'Allah)
 *   "description" → description faite par un compagnon
 *
 * Le champ "commentaire" est une explication pédagogique (commentaire
 * savant / vulgarisation) et NE fait PAS partie du hadith.
 *
 * ⚠️ Toute modification doit être vérifiée dans une édition de référence.
 */
(function (TS) {
  "use strict";

  var B = "Sahih al-Boukhari";
  var M = "Sahih Muslim";

  TS.HADITHS = {
    "bukhari-1": {
      source: B, num: 1, livre: "Le début de la Révélation (Bad' al-Wahy)",
      rapporteur: "'Umar ibn al-Khattâb", type: "parole",
      ar: "إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى",
      fr: "Les actions ne valent que par les intentions, et chacun n'obtiendra que ce qu'il a eu l'intention de faire.",
      commentaire: "Premier hadith du Sahih. Les savants le considèrent comme l'un des fondements de la religion : la valeur d'un acte dépend de la sincérité de l'intention qui l'anime.",
      theme: "Intention"
    },
    "bukhari-3": {
      source: B, num: 3, livre: "Le début de la Révélation (Bad' al-Wahy)",
      rapporteur: "'Âïcha, mère des croyants", type: "description",
      ar: "فَجَاءَهُ الْمَلَكُ فَقَالَ: اقْرَأْ. قَالَ: «مَا أَنَا بِقَارِئٍ»",
      fr: "L'ange vint à lui et dit : « Lis ! » Il répondit : « Je ne suis pas de ceux qui lisent. »",
      commentaire: "Récit de la première révélation dans la grotte de Hirâ' : l'ange Jibrîl transmet les premiers versets de la sourate Al-'Alaq (96 : 1-5).",
      theme: "Révélation"
    },
    "bukhari-6": {
      source: B, num: 6, livre: "Le début de la Révélation (Bad' al-Wahy)",
      rapporteur: "Ibn 'Abbâs", type: "description",
      ar: "كَانَ رَسُولُ اللَّهِ ﷺ أَجْوَدَ النَّاسِ، وَكَانَ أَجْوَدُ مَا يَكُونُ فِي رَمَضَانَ حِينَ يَلْقَاهُ جِبْرِيلُ",
      fr: "Le Messager d'Allah ﷺ était le plus généreux des hommes, et il l'était plus encore durant le Ramadan, lorsque Jibrîl venait à sa rencontre.",
      commentaire: "Description faite par le compagnon Ibn 'Abbâs. Elle invite à multiplier la générosité pendant le mois de Ramadan.",
      theme: "Générosité"
    },
    "bukhari-8": {
      source: B, num: 8, livre: "La Foi (Al-Îmân)",
      rapporteur: "Ibn 'Umar", type: "parole",
      ar: "بُنِيَ الإِسْلاَمُ عَلَى خَمْسٍ: شَهَادَةِ أَنْ لاَ إِلَهَ إِلاَّ اللَّهُ وَأَنَّ مُحَمَّدًا رَسُولُ اللَّهِ، وَإِقَامِ الصَّلاَةِ، وَإِيتَاءِ الزَّكَاةِ، وَالْحَجِّ، وَصَوْمِ رَمَضَانَ",
      fr: "L'islam est bâti sur cinq piliers : l'attestation qu'il n'y a de divinité qu'Allah et que Muhammad est le Messager d'Allah, l'accomplissement de la prière, l'acquittement de l'aumône (zakât), le pèlerinage et le jeûne du Ramadan.",
      commentaire: "Hadith de référence pour les cinq piliers de l'islam.",
      theme: "Piliers de l'islam"
    },
    "bukhari-10": {
      source: B, num: 10, livre: "La Foi (Al-Îmân)",
      rapporteur: "'Abdullâh ibn 'Amr", type: "parole",
      ar: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
      fr: "Le musulman est celui dont les musulmans sont à l'abri de la langue et de la main.",
      commentaire: "Le comportement envers autrui fait partie intégrante de la foi : ne nuire à personne, ni par la parole ni par les actes.",
      theme: "Comportement"
    },
    "bukhari-13": {
      source: B, num: 13, livre: "La Foi (Al-Îmân)",
      rapporteur: "Anas ibn Mâlik", type: "parole",
      ar: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
      fr: "Aucun de vous n'est (véritablement) croyant tant qu'il n'aime pas pour son frère ce qu'il aime pour lui-même.",
      commentaire: "Les savants expliquent qu'il s'agit ici de la perfection de la foi : vouloir le bien pour les autres comme pour soi-même.",
      theme: "Fraternité"
    },
    "bukhari-15": {
      source: B, num: 15, livre: "La Foi (Al-Îmân)",
      rapporteur: "Anas ibn Mâlik", type: "parole",
      ar: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى أَكُونَ أَحَبَّ إِلَيْهِ مِنْ وَالِدِهِ وَوَلَدِهِ وَالنَّاسِ أَجْمَعِينَ",
      fr: "Aucun de vous n'est (véritablement) croyant tant que je ne lui suis pas plus cher que son père, son enfant et l'ensemble des gens.",
      commentaire: "L'amour du Prophète ﷺ se traduit, selon les savants, par le suivi de sa Sunnah et le respect de ses enseignements.",
      theme: "Amour du Prophète ﷺ"
    },
    "bukhari-33": {
      source: B, num: 33, livre: "La Foi (Al-Îmân)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "آيَةُ الْمُنَافِقِ ثَلاَثٌ: إِذَا حَدَّثَ كَذَبَ، وَإِذَا وَعَدَ أَخْلَفَ، وَإِذَا اؤْتُمِنَ خَانَ",
      fr: "Les signes de l'hypocrite sont au nombre de trois : quand il parle, il ment ; quand il promet, il ne tient pas sa promesse ; quand on lui confie un dépôt, il trahit.",
      commentaire: "Un avertissement contre le mensonge, la trahison et le non-respect des engagements.",
      theme: "Comportement"
    },
    "bukhari-38": {
      source: B, num: 38, livre: "La Foi (Al-Îmân)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "مَنْ صَامَ رَمَضَانَ إِيمَانًا وَاحْتِسَابًا غُفِرَ لَهُ مَا تَقَدَّمَ مِنْ ذَنْبِهِ",
      fr: "Celui qui jeûne le Ramadan avec foi et en espérant la récompense d'Allah, ses péchés passés lui seront pardonnés.",
      commentaire: "« Avec foi et en espérant la récompense » : par conviction et avec sincérité, non par habitude ou pour être vu.",
      theme: "Jeûne"
    },
    "bukhari-39": {
      source: B, num: 39, livre: "La Foi (Al-Îmân)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "إِنَّ الدِّينَ يُسْرٌ، وَلَنْ يُشَادَّ الدِّينَ أَحَدٌ إِلاَّ غَلَبَهُ",
      fr: "Certes, la religion est facilité, et nul ne se montre excessif dans la religion sans qu'elle ne finisse par le vaincre.",
      commentaire: "La pratique doit être constante et équilibrée, sans excès ni négligence.",
      theme: "Équilibre"
    },
    "bukhari-50": {
      source: B, num: 50, livre: "La Foi (Al-Îmân)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "الإِحْسَانُ أَنْ تَعْبُدَ اللَّهَ كَأَنَّكَ تَرَاهُ، فَإِنْ لَمْ تَكُنْ تَرَاهُ فَإِنَّهُ يَرَاكَ",
      fr: "L'excellence (al-ihsân), c'est que tu adores Allah comme si tu Le voyais ; car si tu ne Le vois pas, Lui te voit.",
      commentaire: "Extrait du célèbre « hadith de Jibrîl », où l'ange interroge le Prophète ﷺ sur l'islam, la foi et l'excellence.",
      theme: "Excellence"
    },
    "bukhari-52": {
      source: B, num: 52, livre: "La Foi (Al-Îmân)",
      rapporteur: "An-Nu'mân ibn Bachîr", type: "parole",
      ar: "الْحَلاَلُ بَيِّنٌ، وَالْحَرَامُ بَيِّنٌ، وَبَيْنَهُمَا مُشَبَّهَاتٌ لاَ يَعْلَمُهَا كَثِيرٌ مِنَ النَّاسِ",
      fr: "Le licite est clair et l'illicite est clair ; entre les deux se trouvent des choses ambiguës que beaucoup de gens ne connaissent pas.",
      commentaire: "Le hadith encourage la prudence face aux choses douteuses afin de préserver sa religion et son honneur.",
      theme: "Licite et illicite"
    },
    "bukhari-71": {
      source: B, num: 71, livre: "La Science (Al-'Ilm)",
      rapporteur: "Mu'âwiya", type: "parole",
      ar: "مَنْ يُرِدِ اللَّهُ بِهِ خَيْرًا يُفَقِّهْهُ فِي الدِّينِ",
      fr: "Celui à qui Allah veut du bien, Il lui accorde la compréhension de la religion.",
      commentaire: "Un encouragement à rechercher la science religieuse.",
      theme: "Science"
    },
    "bukhari-142": {
      source: B, num: 142, livre: "Les Ablutions (Al-Wudû')",
      rapporteur: "Anas ibn Mâlik", type: "description",
      ar: "كَانَ النَّبِيُّ ﷺ إِذَا دَخَلَ الْخَلاَءَ قَالَ: «اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ»",
      fr: "Lorsque le Prophète ﷺ entrait aux toilettes, il disait : « Ô Allah, je cherche refuge auprès de Toi contre les démons mâles et femelles. »",
      commentaire: "Invocation à prononcer avant d'entrer aux toilettes.",
      theme: "Invocations"
    },
    "bukhari-645": {
      source: B, num: 645, livre: "L'Appel à la prière (Al-Adhân)",
      rapporteur: "Ibn 'Umar", type: "parole",
      ar: "صَلاَةُ الْجَمَاعَةِ تَفْضُلُ صَلاَةَ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً",
      fr: "La prière en groupe surpasse de vingt-sept degrés la prière accomplie seul.",
      commentaire: "Le hadith souligne le mérite de la prière en commun.",
      theme: "Prière"
    },
    "bukhari-1189": {
      source: B, num: 1189, livre: "Le mérite de la prière dans les mosquées de La Mecque et de Médine",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "لاَ تُشَدُّ الرِّحَالُ إِلاَّ إِلَى ثَلاَثَةِ مَسَاجِدَ: الْمَسْجِدِ الْحَرَامِ، وَمَسْجِدِ الرَّسُولِ ﷺ، وَمَسْجِدِ الأَقْصَى",
      fr: "On n'entreprend de voyage (pour un lieu de culte) que vers trois mosquées : la Mosquée sacrée, la mosquée du Messager ﷺ et la mosquée Al-Aqsâ.",
      commentaire: "Ces trois mosquées ont un mérite particulier en islam.",
      theme: "Lieux saints"
    },
    "bukhari-1521": {
      source: B, num: 1521, livre: "Le Pèlerinage (Al-Hajj)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "مَنْ حَجَّ لِلَّهِ فَلَمْ يَرْفُثْ وَلَمْ يَفْسُقْ رَجَعَ كَيَوْمِ وَلَدَتْهُ أُمُّهُ",
      fr: "Celui qui accomplit le pèlerinage pour Allah, sans propos indécents ni désobéissance, revient (pur de ses péchés) comme au jour où sa mère l'a mis au monde.",
      commentaire: "Le mérite d'un pèlerinage accompli avec sincérité et bonne conduite.",
      theme: "Pèlerinage"
    },
    "bukhari-2442": {
      source: B, num: 2442, livre: "Les Injustices (Al-Mazâlim)",
      rapporteur: "Ibn 'Umar", type: "parole",
      ar: "الْمُسْلِمُ أَخُو الْمُسْلِمِ، لاَ يَظْلِمُهُ وَلاَ يُسْلِمُهُ",
      fr: "Le musulman est le frère du musulman : il ne lui fait pas de tort et ne l'abandonne pas.",
      commentaire: "La fraternité implique de ne pas nuire à son frère et de ne pas le laisser seul face à l'épreuve.",
      theme: "Fraternité"
    },
    "bukhari-2697": {
      source: B, num: 2697, livre: "La Réconciliation (As-Sulh)",
      rapporteur: "'Âïcha, mère des croyants", type: "parole",
      ar: "مَنْ أَحْدَثَ فِي أَمْرِنَا هَذَا مَا لَيْسَ فِيهِ فَهُوَ رَدٌّ",
      fr: "Quiconque introduit dans notre affaire (notre religion) ce qui n'en fait pas partie, cela sera rejeté.",
      commentaire: "Les savants en déduisent que les actes d'adoration doivent être conformes à la Sunnah.",
      theme: "Sunnah"
    },
    "bukhari-2989": {
      source: B, num: 2989, livre: "Le Jihâd et les expéditions",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "وَالْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ",
      fr: "… et la bonne parole est une aumône.",
      commentaire: "Extrait d'un hadith énumérant de nombreuses formes d'aumône accessibles à tous.",
      theme: "Aumône"
    },
    "bukhari-3461": {
      source: B, num: 3461, livre: "Les Récits des prophètes (Ahâdîth al-Anbiyâ')",
      rapporteur: "'Abdullâh ibn 'Amr", type: "parole",
      ar: "بَلِّغُوا عَنِّي وَلَوْ آيَةً",
      fr: "Transmettez de ma part, ne serait-ce qu'un verset.",
      commentaire: "Une invitation à transmettre la science, même en petite quantité, avec exactitude.",
      theme: "Transmission"
    },
    "bukhari-5013": {
      source: B, num: 5013, livre: "Les Mérites du Coran (Fadâ'il al-Qur'ân)",
      rapporteur: "Abû Sa'îd al-Khudrî", type: "parole",
      ar: "وَالَّذِي نَفْسِي بِيَدِهِ، إِنَّهَا لَتَعْدِلُ ثُلُثَ الْقُرْآنِ",
      fr: "Par Celui qui tient mon âme dans Sa main, elle équivaut certes au tiers du Coran.",
      commentaire: "Il s'agit de la sourate Al-Ikhlâs (« Dis : Il est Allah, Unique »).",
      theme: "Coran"
    },
    "bukhari-5027": {
      source: B, num: 5027, livre: "Les Mérites du Coran (Fadâ'il al-Qur'ân)",
      rapporteur: "'Uthmân ibn 'Affân", type: "parole",
      ar: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
      fr: "Le meilleur d'entre vous est celui qui apprend le Coran et l'enseigne.",
      commentaire: "Le mérite de l'apprentissage et de l'enseignement du Coran.",
      theme: "Coran"
    },
    "bukhari-5063": {
      source: B, num: 5063, livre: "Le Mariage (An-Nikâh)",
      rapporteur: "Anas ibn Mâlik", type: "parole",
      ar: "فَمَنْ رَغِبَ عَنْ سُنَّتِي فَلَيْسَ مِنِّي",
      fr: "Celui qui se détourne de ma Sunnah ne fait pas partie des miens.",
      commentaire: "Conclusion d'un hadith où le Prophète ﷺ rappelle l'équilibre : prier et dormir, jeûner et rompre le jeûne, se marier.",
      theme: "Sunnah"
    },
    "bukhari-5376": {
      source: B, num: 5376, livre: "Les Aliments (Al-At'ima)",
      rapporteur: "'Umar ibn Abî Salama", type: "parole",
      ar: "يَا غُلاَمُ، سَمِّ اللَّهَ، وَكُلْ بِيَمِينِكَ، وَكُلْ مِمَّا يَلِيكَ",
      fr: "Ô jeune garçon, mentionne le nom d'Allah, mange de ta main droite et mange de ce qui est devant toi.",
      commentaire: "Trois règles de politesse à table enseignées par le Prophète ﷺ à un enfant.",
      theme: "Bonnes manières"
    },
    "bukhari-5971": {
      source: B, num: 5971, livre: "Les Bonnes manières (Al-Adab)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "قَالَ: مَنْ أَحَقُّ النَّاسِ بِحُسْنِ صَحَابَتِي؟ قَالَ: «أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أُمُّكَ». قَالَ: ثُمَّ مَنْ؟ قَالَ: «ثُمَّ أَبُوكَ»",
      fr: "Un homme demanda : « Qui mérite le plus ma bonne compagnie ? » — « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ta mère. » — « Puis qui ? » — « Ton père. »",
      commentaire: "La mère est citée trois fois, ce qui souligne l'immensité de ses droits.",
      theme: "Parents"
    },
    "bukhari-6011": {
      source: B, num: 6011, livre: "Les Bonnes manières (Al-Adab)",
      rapporteur: "An-Nu'mân ibn Bachîr", type: "parole",
      ar: "تَرَى الْمُؤْمِنِينَ فِي تَرَاحُمِهِمْ وَتَوَادِّهِمْ وَتَعَاطُفِهِمْ كَمَثَلِ الْجَسَدِ، إِذَا اشْتَكَى عُضْوًا تَدَاعَى لَهُ سَائِرُ جَسَدِهِ بِالسَّهَرِ وَالْحُمَّى",
      fr: "Tu vois les croyants, dans leur miséricorde, leur amour et leur compassion mutuels, semblables à un seul corps : lorsqu'un membre souffre, le reste du corps partage son insomnie et sa fièvre.",
      commentaire: "Image de la solidarité qui doit unir les croyants.",
      theme: "Fraternité"
    },
    "bukhari-6018": {
      source: B, num: 6018, livre: "Les Bonnes manières (Al-Adab)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
      fr: "Que celui qui croit en Allah et au Jour dernier dise du bien ou qu'il se taise.",
      commentaire: "Maîtriser sa langue est un signe de foi.",
      theme: "Parole"
    },
    "bukhari-6021": {
      source: B, num: 6021, livre: "Les Bonnes manières (Al-Adab)",
      rapporteur: "Jâbir ibn 'Abdillâh", type: "parole",
      ar: "كُلُّ مَعْرُوفٍ صَدَقَةٌ",
      fr: "Tout acte de bien est une aumône.",
      commentaire: "L'aumône ne se limite pas à l'argent : tout bienfait envers autrui en est une.",
      theme: "Aumône"
    },
    "bukhari-6094": {
      source: B, num: 6094, livre: "Les Bonnes manières (Al-Adab)",
      rapporteur: "'Abdullâh ibn Mas'ûd", type: "parole",
      ar: "إِنَّ الصِّدْقَ يَهْدِي إِلَى الْبِرِّ، وَإِنَّ الْبِرَّ يَهْدِي إِلَى الْجَنَّةِ",
      fr: "La véracité mène à la piété, et la piété mène au Paradis.",
      commentaire: "Le hadith poursuit en avertissant que le mensonge mène à la perversité, qui mène au Feu.",
      theme: "Véracité"
    },
    "bukhari-6114": {
      source: B, num: 6114, livre: "Les Bonnes manières (Al-Adab)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
      fr: "Le fort n'est pas celui qui terrasse les autres à la lutte ; le fort est celui qui se maîtrise lors de la colère.",
      commentaire: "La vraie force est la maîtrise de soi.",
      theme: "Colère"
    },
    "bukhari-6116": {
      source: B, num: 6116, livre: "Les Bonnes manières (Al-Adab)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "أَنَّ رَجُلاً قَالَ لِلنَّبِيِّ ﷺ: أَوْصِنِي. قَالَ: «لاَ تَغْضَبْ». فَرَدَّدَ مِرَارًا، قَالَ: «لاَ تَغْضَبْ»",
      fr: "Un homme dit au Prophète ﷺ : « Conseille-moi. » Il répondit : « Ne te mets pas en colère. » L'homme répéta sa demande plusieurs fois, et il répondit : « Ne te mets pas en colère. »",
      commentaire: "Un conseil bref mais complet : la colère est à l'origine de nombreux maux.",
      theme: "Colère"
    },
    "bukhari-6306": {
      source: B, num: 6306, livre: "Les Invocations (Ad-Da'awât)",
      rapporteur: "Chaddâd ibn Aws", type: "parole",
      ar: "سَيِّدُ الاِسْتِغْفَارِ أَنْ تَقُولَ: اللَّهُمَّ أَنْتَ رَبِّي، لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ…",
      fr: "La meilleure formule de demande de pardon (sayyid al-istighfâr) est de dire : « Ô Allah, Tu es mon Seigneur, il n'y a de divinité que Toi. Tu m'as créé et je suis Ton serviteur… »",
      commentaire: "Le hadith précise que celui qui la dit avec conviction, le matin ou le soir, et meurt ce jour-là ou cette nuit-là, fait partie des gens du Paradis.",
      theme: "Invocations"
    },
    "bukhari-6312": {
      source: B, num: 6312, livre: "Les Invocations (Ad-Da'awât)",
      rapporteur: "Hudhayfa ibn al-Yamân", type: "description",
      ar: "«بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا» … «الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ»",
      fr: "En se couchant : « C'est en Ton nom, ô Allah, que je meurs et que je vis. » Au réveil : « Louange à Allah qui nous a rendu la vie après nous avoir fait mourir, et c'est vers Lui la résurrection. »",
      commentaire: "Le sommeil est comparé à une « petite mort » ; le réveil est une occasion de remercier Allah.",
      theme: "Invocations"
    },
    "bukhari-6407": {
      source: B, num: 6407, livre: "Les Invocations (Ad-Da'awât)",
      rapporteur: "Abû Mûsâ al-Ach'arî", type: "parole",
      ar: "مَثَلُ الَّذِي يَذْكُرُ رَبَّهُ وَالَّذِي لاَ يَذْكُرُ رَبَّهُ مَثَلُ الْحَيِّ وَالْمَيِّتِ",
      fr: "L'exemple de celui qui mentionne son Seigneur et de celui qui ne Le mentionne pas est celui du vivant et du mort.",
      commentaire: "Le rappel d'Allah (dhikr) donne vie au cœur.",
      theme: "Dhikr"
    },
    "bukhari-6412": {
      source: B, num: 6412, livre: "Les Choses qui attendrissent les cœurs (Ar-Riqâq)",
      rapporteur: "Ibn 'Abbâs", type: "parole",
      ar: "نِعْمَتَانِ مَغْبُونٌ فِيهِمَا كَثِيرٌ مِنَ النَّاسِ: الصِّحَّةُ وَالْفَرَاغُ",
      fr: "Il est deux bienfaits dont beaucoup de gens sont lésés : la santé et le temps libre.",
      commentaire: "Une invitation à profiter de sa santé et de son temps pour accomplir le bien.",
      theme: "Temps"
    },
    "bukhari-6416": {
      source: B, num: 6416, livre: "Les Choses qui attendrissent les cœurs (Ar-Riqâq)",
      rapporteur: "Ibn 'Umar", type: "parole",
      ar: "كُنْ فِي الدُّنْيَا كَأَنَّكَ غَرِيبٌ أَوْ عَابِرُ سَبِيلٍ",
      fr: "Sois dans ce bas monde comme un étranger ou un voyageur de passage.",
      commentaire: "Ne pas s'attacher excessivement à la vie d'ici-bas et se préparer à l'au-delà.",
      theme: "Détachement"
    },
    "bukhari-6502": {
      source: B, num: 6502, livre: "Les Choses qui attendrissent les cœurs (Ar-Riqâq)",
      rapporteur: "Abû Hurayra", type: "qudsi",
      ar: "إِنَّ اللَّهَ قَالَ: مَنْ عَادَى لِي وَلِيًّا فَقَدْ آذَنْتُهُ بِالْحَرْبِ",
      fr: "Allah a dit : « Quiconque se montre hostile envers un de Mes alliés, Je lui déclare la guerre. »",
      commentaire: "Hadith qudsi. Il se poursuit en expliquant que le serviteur se rapproche d'Allah par les obligations puis par les actes surérogatoires.",
      theme: "Proximité d'Allah"
    },
    "bukhari-7405": {
      source: B, num: 7405, livre: "L'Unicité (At-Tawhîd)",
      rapporteur: "Abû Hurayra", type: "qudsi",
      ar: "يَقُولُ اللَّهُ تَعَالَى: أَنَا عِنْدَ ظَنِّ عَبْدِي بِي، وَأَنَا مَعَهُ إِذَا ذَكَرَنِي",
      fr: "Allah le Très-Haut dit : « Je suis conforme à l'opinion que Mon serviteur a de Moi, et Je suis avec lui lorsqu'il se souvient de Moi. »",
      commentaire: "Hadith qudsi invitant à avoir une bonne opinion d'Allah et à L'évoquer souvent.",
      theme: "Dhikr"
    },
    "bukhari-7563": {
      source: B, num: 7563, livre: "L'Unicité (At-Tawhîd)",
      rapporteur: "Abû Hurayra", type: "parole",
      ar: "كَلِمَتَانِ حَبِيبَتَانِ إِلَى الرَّحْمَنِ، خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ: سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
      fr: "Deux paroles aimées du Tout-Miséricordieux, légères sur la langue et lourdes dans la balance : « Gloire et louange à Allah, gloire à Allah l'Immense. »",
      commentaire: "C'est le dernier hadith du Sahih al-Boukhari.",
      theme: "Dhikr"
    },
    "muslim-8": {
      source: M, num: 8, livre: "La Foi (Al-Îmân)",
      rapporteur: "'Umar ibn al-Khattâb", type: "parole",
      ar: "أَنْ تُؤْمِنَ بِاللَّهِ وَمَلاَئِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ وَالْيَوْمِ الآخِرِ، وَتُؤْمِنَ بِالْقَدَرِ خَيْرِهِ وَشَرِّهِ",
      fr: "(La foi), c'est que tu croies en Allah, en Ses anges, en Ses livres, en Ses messagers, au Jour dernier, et que tu croies au destin, dans son bien comme dans son mal.",
      commentaire: "Version du hadith de Jibrîl rapportée par 'Umar : elle énumère les six piliers de la foi.",
      theme: "Piliers de la foi"
    },
    "muslim-2996": {
      source: M, num: 2996, livre: "L'Ascétisme et les choses qui attendrissent les cœurs",
      rapporteur: "'Âïcha, mère des croyants", type: "parole",
      ar: "خُلِقَتِ الْمَلاَئِكَةُ مِنْ نُورٍ، وَخُلِقَ الْجَانُّ مِنْ مَارِجٍ مِنْ نَارٍ، وَخُلِقَ آدَمُ مِمَّا وُصِفَ لَكُمْ",
      fr: "Les anges ont été créés de lumière, les djinns d'une flamme de feu, et Adam de ce qui vous a été décrit (l'argile).",
      commentaire: "Le hadith renseigne sur la nature des différentes créations.",
      theme: "Anges"
    }
  };

  TS.HADITH_TYPES = {
    parole: "Parole prophétique",
    qudsi: "Hadith qudsi",
    description: "Récit d'un compagnon"
  };

  TS.formatRef = function (h) {
    return h.source + ", n° " + h.num;
  };
})(window.TS = window.TS || {});
