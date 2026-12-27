/* Doctor's question sheet - Lecture 1 (Homeostasis & Body Fluids)
   Source: BUA platform, "1. Homeostasis and Body Fluids.pdf" + "1. Answer-Homeostasis and Body Fluids.pdf"
   Questions and options are verbatim, in the sheet's own order. Arabic appears in AR mode.
   Her answer file keys ONLY the matching part (1-A ... 17-Q). It gives no key for the
   multiple-choice or short-answer parts, so every MCQ answer here is derived from the
   lecture and the page that supports it is written in the hint. */
(function () {
    const lec = allLectures.find(l => l.id === 'lec1');
    if (!lec) return;

    const D = ' <br><b>p.';
    const DER = '</b> · derived from the lecture (her file gives no MCQ key).';

    lec.sheetQuiz = [
        {
            "q": { "en": "Which statement about positive feedback is correct?", "ar": "أي العبارات التالية عن التغذية الراجعة الإيجابية صحيحة؟" },
            "opts": {
                "en": ["It is the only way the body maintains homeostasis.", "The response opposes the stimulus.", "The response maintains a dynamic state of equilibrium.", "The response amplifies the stimulus."],
                "ar": ["هي الطريقة الوحيدة التي يحافظ بها الجسم على الاتزان.", "الاستجابة تعارض المؤثر.", "الاستجابة تحافظ على حالة اتزان ديناميكي.", "الاستجابة تضاعف المؤثر."]
            },
            "correct": 3,
            "hint": { "en": "*Why:* positive feedback *amplifies* the original change and pushes the variable further from its starting point; it is not the way the body keeps stability." + D + "12" + DER, "ar": "*السبب:* التغذية الراجعة الإيجابية *تضاعف* التغير وتبعد المتغير عن نقطة البداية، وليست وسيلة الجسم في حفظ الاستقرار." + D + "12" + DER }
        },
        {
            "q": { "en": "What is the ability of the body to maintain a relatively constant internal temperature called?", "ar": "ماذا نسمي قدرة الجسم على حفظ درجة حرارة داخلية ثابتة نسبياً؟" },
            "opts": {
                "en": ["Respiratory heat loss.", "Homeostasis.", "Vasodilation and evaporative heat loss.", "Positive feedback."],
                "ar": ["فقد الحرارة بالتنفس.", "الاتزان الداخلي.", "توسع الأوعية وفقد الحرارة بالتبخر.", "التغذية الراجعة الإيجابية."]
            },
            "correct": 1,
            "hint": { "en": "*Why:* homeostasis is the maintenance of a relatively stable internal environment, and body temperature (about 37 °C) is one of the controlled variables." + D + "6" + DER, "ar": "*السبب:* الاتزان الداخلي هو الحفاظ على بيئة داخلية مستقرة نسبياً، ودرجة الحرارة (حوالي 37 °م) أحد المتغيرات المتحكم فيها." + D + "6" + DER }
        },
        {
            "q": { "en": "What does the term \"homeostasis\" refer to?", "ar": "إلى ماذا يشير مصطلح «الاتزان الداخلي»؟" },
            "opts": {
                "en": ["Blood coagulation.", "Maintenance of internal body conditions within narrow limits.", "A response that opposes the stimulus that caused it.", "Production of blood cells in the bone marrow."],
                "ar": ["تجلط الدم.", "حفظ الظروف الداخلية للجسم داخل حدود ضيقة.", "استجابة تعارض المؤثر الذي سببها.", "إنتاج خلايا الدم في نخاع العظم."]
            },
            "correct": 1,
            "hint": { "en": "*Why:* the lecture defines it as a relatively stable internal environment, and adds that skin, kidney, liver, endocrine and nervous systems all keep it within narrow limits." + D + "6, p.9" + DER, "ar": "*السبب:* التعريف هو بيئة داخلية مستقرة نسبياً، والمحاضرة تضيف أن الجلد والكلى والكبد والجهازين الإندوكريني والعصبي يحفظونها داخل حدود ضيقة." + D + "6، ص.9" + DER }
        },
        {
            "q": { "en": "The term \"homeostasis\" describes the ability of the body to:", "ar": "مصطلح «الاتزان الداخلي» يصف قدرة الجسم على:" },
            "opts": {
                "en": ["Increase its response to stress.", "Maintain a relatively constant internal temperature.", "Decrease its response to stress.", "Maintain a relatively constant internal environment."],
                "ar": ["زيادة استجابته للضغط.", "حفظ درجة حرارة داخلية ثابتة نسبياً.", "تقليل استجابته للضغط.", "حفظ بيئة داخلية ثابتة نسبياً."]
            },
            "correct": 3,
            "hint": { "en": "*Why:* the controlled variable is the whole internal environment, not temperature alone; temperature is only one example of it." + D + "6" + DER, "ar": "*السبب:* المتغير المتحكم فيه هو البيئة الداخلية كلها وليس الحرارة فقط؛ الحرارة مجرد مثال." + D + "6" + DER }
        },
        {
            "q": { "en": "How does homeostasis return the body to a healthy state after a stressful stimulus? It does so by producing:", "ar": "كيف يعيد الاتزان الجسم إلى حالة صحية بعد مؤثر مرهق؟ يحدث ذلك بإنتاج:" },
            "opts": {
                "en": ["Responses that oppose the stress.", "Learned behavior.", "A reflex action.", "A buffering mechanism."],
                "ar": ["استجابات تعارض المؤثر.", "سلوك مكتسب.", "فعل منعكس.", "آلية منظمة للحموضة."]
            },
            "correct": 0,
            "hint": { "en": "*Why:* the common mechanism is negative feedback, in which the response *opposes* the original change and brings the variable back toward the set point." + D + "11" + DER, "ar": "*السبب:* الآلية الشائعة هي التغذية الراجعة السلبية، وفيها *تعارض* الاستجابة التغير الأصلي وتعيد المتغير إلى نقطة الضبط." + D + "11" + DER }
        },
        {
            "q": { "en": "What does \"negative feedback\" mean?", "ar": "ماذا تعني «التغذية الراجعة السلبية»؟" },
            "opts": {
                "en": ["The only process that maintains homeostasis.", "A mechanism in which the body's response opposes the stimulus.", "A mechanism in which the body's response enhances the stimulus.", "The center that maintains dynamic equilibrium."],
                "ar": ["العملية الوحيدة التي تحفظ الاتزان.", "آلية تعارض فيها استجابة الجسم المؤثر.", "آلية تعزز فيها استجابة الجسم المؤثر.", "المركز الذي يحفظ الاتزان الديناميكي."]
            },
            "correct": 1,
            "hint": { "en": "*Why:* the response reverses the original change and brings the variable back toward the set point, so it opposes the stimulus rather than enhancing it." + D + "11" + DER, "ar": "*السبب:* الاستجابة تعكس التغير الأصلي وتعيد المتغير إلى نقطة الضبط، أي أنها تعارض المؤثر ولا تعززه." + D + "11" + DER }
        },
        {
            "q": { "en": "Which statement about negative feedback is incorrect?", "ar": "أي العبارات التالية عن التغذية الراجعة السلبية غير صحيحة؟" },
            "opts": {
                "en": ["It tends to decrease the effect of a process.", "It allows internal conditions to change and oscillate within narrow limits.", "It amplifies the body's response to a stimulus.", "It moves the value back toward the set point."],
                "ar": ["تميل إلى تقليل أثر العملية.", "تسمح للظروف الداخلية بالتغير والتذبذب داخل حدود ضيقة.", "تضاعف استجابة الجسم للمؤثر.", "تعيد القيمة إلى نقطة الضبط."]
            },
            "correct": 2,
            "hint": { "en": "*Why:* amplification is the job of *positive* feedback; negative feedback opposes the change and returns the variable to the set point." + D + "11-12" + DER, "ar": "*السبب:* المضاعفة وظيفة التغذية الراجعة *الإيجابية*؛ أما السلبية فتعارض التغير وتعيد المتغير إلى نقطة الضبط." + D + "11-12" + DER }
        },
        {
            "q": { "en": "Extracellular fluid differs from intracellular fluid because it:", "ar": "السائل خارج الخلايا يختلف عن السائل داخلها لأنه:" },
            "opts": {
                "en": ["Has a greater volume.", "Has a lower tonicity.", "Has a higher sodium-to-potassium molar ratio.", "Has a lower pH."],
                "ar": ["حجمه أكبر.", "أسموزيته أقل.", "نسبة الصوديوم إلى البوتاسيوم فيه أعلى.", "درجة حموضته أقل."]
            },
            "correct": 2,
            "hint": { "en": "*Why:* ECF has Na⁺ 145 and K⁺ 4 mmol/L, while ICF has Na⁺ 10 and K⁺ 145, so the Na/K ratio is far higher outside. Its volume is smaller (1/3 vs 2/3)." + D + "14, p.16" + DER, "ar": "*السبب:* خارج الخلية صوديوم 145 وبوتاسيوم 4، وداخلها صوديوم 10 وبوتاسيوم 145، فنسبة الصوديوم/البوتاسيوم أعلى بالخارج. وحجمه أصغر (الثلث مقابل الثلثين)." + D + "14، ص.16" + DER }
        },
        {
            "q": { "en": "Which statement about total body water is incorrect?", "ar": "أي العبارات التالية عن إجمالي ماء الجسم غير صحيحة؟" },
            "opts": {
                "en": ["It forms a smaller percentage of body weight in fat people than in thin people.", "It makes up one half to two thirds of body weight in young adults.", "It is a smaller proportion of body weight in women than in men.", "It decreases during the metabolism of fat stores."],
                "ar": ["نسبته من وزن الجسم أقل في البدينين منها في النحيفين.", "يمثل نصف إلى ثلثي وزن الجسم في الشباب.", "نسبته من الوزن أقل في النساء منها في الرجال.", "يقل عند تمثيل مخزون الدهون."]
            },
            "correct": 3,
            "hint": { "en": "*Why:* the first three are the lecture's own statements (fat, gender, and 60% of body weight). The lecture never says body water falls when fat is metabolised; the rule is that fat tissue holds less water." + D + "14, p.18" + DER, "ar": "*السبب:* الثلاث عبارات الأولى موجودة في المحاضرة (الدهون، النوع، و60% من الوزن). المحاضرة لا تقول إن الماء يقل عند حرق الدهون؛ القاعدة أن نسيج الدهن يحتوي ماءً أقل." + D + "14، ص.18" + DER }
        },
        {
            "q": { "en": "Why do infants have the greatest body water content?", "ar": "لماذا يكون محتوى الماء أعلى ما يكون في الأطفال الرضع؟" },
            "opts": {
                "en": ["They have high body fat.", "They have few skeletal muscles.", "They have low body fat.", "They have high bone mass."],
                "ar": ["لديهم دهون جسم عالية.", "عضلاتهم الهيكلية قليلة.", "دهون جسمهم قليلة.", "كتلتهم العظمية عالية."]
            },
            "correct": 2,
            "hint": { "en": "*Why:* body water follows *lean tissue*: fluids decrease with aging because lean tissue falls and fat rises. Infants therefore have the highest water content because their fat content is the lowest." + D + "18" + DER, "ar": "*السبب:* ماء الجسم يتبع *الأنسجة الخالية من الدهن*: السوائل تقل مع العمر لأن العضلات تقل والدهون تزيد. فالرضيع أعلى نسبة ماء لأن دهونه أقل." + D + "18" + DER }
        },
        {
            "q": { "en": "Which fluid compartment makes up about two thirds of total body water?", "ar": "أي قسم من سوائل الجسم يمثل حوالي ثلثي ماء الجسم؟" },
            "opts": {
                "en": ["Intracellular fluid.", "Extracellular fluid.", "Interstitial fluid.", "Transcellular fluid."],
                "ar": ["السائل داخل الخلايا.", "السائل خارج الخلايا.", "السائل البيني.", "السائل العابر للخلايا."]
            },
            "correct": 0,
            "hint": { "en": "*Why:* ICF is 2/3 of body fluid (28 L) and ECF is 1/3 (14 L). The 60-40-20 rule: total body water 60% of weight, ICF 40%, ECF 20%." + D + "14" + DER, "ar": "*السبب:* السائل الداخلي ثلثا السوائل (28 لتر) والخارجي الثلث (14 لتر). قاعدة 60-40-20: الماء الكلي 60% من الوزن، الداخلي 40%، الخارجي 20%." + D + "14" + DER }
        },
        {
            "q": { "en": "What is the main electrolyte (cation) in extracellular fluid?", "ar": "ما هو الإلكتروليت (الكايون) الرئيسي في السائل خارج الخلايا؟" },
            "opts": {
                "en": ["Phosphate.", "Potassium.", "Sodium.", "Magnesium."],
                "ar": ["الفوسفات.", "البوتاسيوم.", "الصوديوم.", "الماغنسيوم."]
            },
            "correct": 2,
            "hint": { "en": "*Why:* ECF sodium is 145 mmol/L against 10 mmol/L inside, so sodium is the main extracellular cation. Potassium (145 inside, 4 outside) is the main intracellular cation." + D + "16" + DER, "ar": "*السبب:* صوديوم الخارج 145 مقابل 10 بالداخل، فهو الكايون الرئيسي بالخارج. والبوتاسيوم (145 داخل و4 خارج) هو الكايون الرئيسي بالداخل." + D + "16" + DER }
        },
        {
            "q": { "en": "What is the major anion in extracellular fluid?", "ar": "ما هو الأنيون الرئيسي في السائل خارج الخلايا؟" },
            "opts": {
                "en": ["Sodium.", "Chloride.", "Potassium.", "Phosphate."],
                "ar": ["الصوديوم.", "الكلوريد.", "البوتاسيوم.", "الفوسفات."]
            },
            "correct": 1,
            "hint": { "en": "*Why:* the lecture compares the two compartments as \"more phosphate inside\" and \"more chloride outside\", so chloride is the major extracellular anion. Sodium and potassium are cations." + D + "16" + DER, "ar": "*السبب:* المحاضرة تقارن: فوسفات أكثر بالداخل وكلوريد أكثر بالخارج، فالكلوريد هو الأنيون الرئيسي بالخارج. والصوديوم والبوتاسيوم كايونات." + D + "16" + DER }
        },
        {
            "q": { "en": "Synovial fluid is an example of:", "ar": "السائل الزلالي (synovial) مثال على:" },
            "opts": {
                "en": ["Intracellular fluid.", "Extracellular fluid.", "Interstitial fluid.", "Transcellular fluid."],
                "ar": ["سائل داخل الخلايا.", "سائل خارج الخلايا.", "السائل البيني.", "السائل العابر للخلايا."]
            },
            "correct": 3,
            "hint": { "en": "*Why:* the lecture lists synovial fluid with cerebrospinal, pleural, pericardial and peritoneal fluid as *transcellular* fluid, the fluid inside body spaces (0.5 L)." + D + "14" + DER, "ar": "*السبب:* المحاضرة تذكر السائل الزلالي مع المخي الشوكي والبلوري والتاموري والبريتوني كسائل *عابر للخلايا*، وهو السائل داخل تجاويف الجسم (0.5 لتر)." + D + "14" + DER }
        },
        {
            "q": { "en": "What is the response to increased blood osmolarity?", "ar": "ما هي الاستجابة لزيادة أسموزية الدم؟" },
            "opts": {
                "en": ["Increased urine formation.", "Increased sensation of thirst.", "Decreased secretion of antidiuretic hormone.", "Increased feeling of satiety, so less fluid is taken in."],
                "ar": ["زيادة تكوين البول.", "زيادة الإحساس بالعطش.", "نقص إفراز الهرمون المضاد لإدرار البول.", "زيادة الإحساس بالشبع فيقل شرب السوائل."]
            },
            "correct": 1,
            "hint": { "en": "*Why:* higher osmolarity stimulates hypothalamic osmoreceptors, so thirst and water intake rise, and ADH rises too (so urine falls, not rises)." + D + "20" + DER, "ar": "*السبب:* ارتفاع الأسموزية ينبه مستقبلات الهيبوثالامس فيزيد العطش وشرب الماء، ويزيد ADH أيضاً (فيقل البول لا يزيد)." + D + "20" + DER }
        },
        {
            "q": { "en": "What is the largest route of water loss from the body?", "ar": "ما هو أكبر طريق لفقد الماء من الجسم؟" },
            "opts": {
                "en": ["Urine.", "Sweat.", "Feces.", "Metabolism."],
                "ar": ["البول.", "العرق.", "البراز.", "التمثيل الغذائي."]
            },
            "correct": 0,
            "hint": { "en": "*Why:* the loss side is dominated by urine - about 1.5 L of the 180 L filtered each day leaves as urine - which is larger than sweat, feces or insensible loss. The input/output figure on p.19 is a picture, so this one is reasoned from p.21." + D + "21" + DER, "ar": "*السبب:* جانب الفقد يغلب عليه البول — حوالي 1.5 لتر من 180 لتر مرشحة يومياً تخرج بولاً — وهو أكبر من العرق والبراز والفقد غير المحسوس. شكل الدخل/الخرج في ص.19 صورة، فالإجابة مستنتجة من ص.21." + D + "21" + DER }
        },
        {
            "q": { "en": "What is meant by fluid balance in the body?", "ar": "ما المقصود بتوازن السوائل في الجسم؟" },
            "opts": {
                "en": ["Avoiding dehydration.", "Avoiding over-hydration.", "Replacing fluid lost during exercise with balanced electrolyte drinks.", "Ensuring that water intake equals water loss."],
                "ar": ["تجنب الجفاف.", "تجنب زيادة الماء.", "تعويض الفقد بالتمرين بمشروبات إلكتروليت متوازنة.", "ضمان أن الماء الداخل يساوي الماء المفقود."]
            },
            "correct": 3,
            "hint": { "en": "*Why:* the lecture states the rule as water input = water output; avoiding dehydration or over-hydration are consequences of that equality, not its definition." + D + "19" + DER, "ar": "*السبب:* القاعدة في المحاضرة: الماء الداخل = الماء الخارج؛ وتجنب الجفاف أو زيادته نتيجة لهذه المساواة وليست تعريفها." + D + "19" + DER }
        }
    ];

    lec.sheetMatch = [
        {
            "title": { "en": "Part C — Key terms (her own key: 1-A, 2-B ... 17-Q)", "ar": "الجزء ج — المصطلحات (مفتاح الدكتورة: 1-A، 2-B ... 17-Q)" },
            "colA": {
                "en": ["Homeostasis", "Negative feedback", "Positive feedback", "Set point", "Receptor (sensor)", "Control center", "Effector", "Thermoregulation", "Hypothalamus", "Osmoregulation", "Blood glucose regulation", "Fever", "Labor contractions", "Blood clotting cascade", "Insulin", "Glucagon", "Dynamic equilibrium"],
                "ar": ["الاتزان الداخلي", "التغذية الراجعة السلبية", "التغذية الراجعة الإيجابية", "نقطة الضبط", "المستقبل (الحساس)", "مركز التحكم", "العضو المنفذ", "تنظيم الحرارة", "الهيبوثالامس", "تنظيم الأسموزية", "تنظيم جلوكوز الدم", "الحمى", "انقباضات الولادة", "سلسلة تجلط الدم", "الإنسولين", "الجلوكاجون", "الاتزان الديناميكي"]
            },
            "colB": {
                "en": ["Maintenance of a relatively stable internal environment despite external changes.", "A response that reverses a change and returns a variable toward its set point. It is the most common regulatory mechanism.", "A response that amplifies a change and moves a variable further from its starting value.", "The normal value around which a physiological variable is regulated.", "A structure that detects a stimulus or a change in the environment.", "A structure that compares the sensed information with the set point and decides on a response, often the brain.", "A muscle or gland that carries out the response to restore balance.", "Regulation of body temperature within a narrow range.", "A brain region often called the body's thermostat; it coordinates many homeostatic responses.", "Regulation of water and solute balance in body fluids.", "An example of negative feedback that keeps blood sugar within a narrow range using insulin and glucagon.", "An example of the temperature set point being temporarily raised in response to infection.", "An example of positive feedback: stretching of the cervix stimulates stronger contractions.", "An example of positive feedback: clot formation activates more clotting factors.", "A pancreatic hormone that lowers blood glucose by promoting cellular uptake and storage.", "A pancreatic hormone that raises blood glucose by stimulating glycogen breakdown.", "A state of internal balance that is stable but not fixed, because it is constantly adjusted by regulation."],
                "ar": ["حفظ بيئة داخلية مستقرة نسبياً رغم التغيرات الخارجية.", "استجابة تعكس التغير وتعيد المتغير إلى نقطة الضبط، وهي الآلية الأكثر شيوعاً.", "استجابة تضاعف التغير وتبعد المتغير عن قيمته الابتدائية.", "القيمة الطبيعية التي يُنظَّم حولها المتغير الفسيولوجي.", "تركيب يكتشف المؤثر أو التغير في البيئة.", "تركيب يقارن المعلومة الحسية بنقطة الضبط ويقرر الاستجابة، وغالباً المخ.", "عضلة أو غدة تنفذ الاستجابة لإعادة التوازن.", "تنظيم درجة حرارة الجسم داخل مدى ضيق.", "منطقة بالمخ تسمى الثرموستات، تنسق كثيراً من استجابات الاتزان.", "تنظيم توازن الماء والمواد المذابة في سوائل الجسم.", "مثال سلبي يحفظ سكر الدم داخل مدى ضيق بالإنسولين والجلوكاجون.", "مثال على رفع نقطة ضبط الحرارة مؤقتاً استجابةً للعدوى.", "مثال إيجابي: شد عنق الرحم يحفز انقباضات أقوى.", "مثال إيجابي: تكون الجلطة ينشط عوامل تجلط أكثر.", "هرمون بنكرياسي يخفض الجلوكوز بزيادة دخوله وتخزينه.", "هرمون بنكرياسي يرفع الجلوكوز بتكسير الجليكوجين.", "حالة اتزان داخلي مستقرة لكنها غير ثابتة لأنها تُعدَّل باستمرار."]
            },
            "answer": "1-A, 2-B, 3-C, 4-D, 5-E, 6-F, 7-G, 8-H, 9-I, 10-J, 11-K, 12-L, 13-M, 14-N, 15-O, 16-P, 17-Q"
        }
    ];
})();
