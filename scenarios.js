/* Merchant Call scenario bank: 60 daily dilemmas (ar/en). simulatedPercent = illustrative sample, NOT real user data. */
var MERCHANT_SCENARIOS = [
 {
  "id": 1,
  "category": "pricing",
  "title": {
   "ar": "زبون بيقارن بالجيران",
   "en": "Compared to the neighbor"
  },
  "situation": {
   "ar": "زبون قالك: «المحل اللي جنبك أرخص منك بـ10%». هتعمل إيه؟",
   "en": "A customer says: “The shop next door is 10% cheaper than you.” What do you do?"
  },
  "choices": [
   {
    "ar": "أنزّل السعر فورًا عشان ما يمشيش",
    "en": "Drop the price immediately so he stays",
    "points": 4,
    "simulatedPercent": 52
   },
   {
    "ar": "أسأله عن المنتج بالظبط وأشرح فرق الجودة والضمان",
    "en": "Ask which product exactly and explain the quality/warranty difference",
    "points": 10,
    "simulatedPercent": 31
   },
   {
    "ar": "أقوله روح اشتري من عنده",
    "en": "Tell him to go buy from them",
    "points": 2,
    "simulatedPercent": 17
   }
  ],
  "explanation": {
   "ar": "المقارنة ساعات بتكون على منتج مختلف. اسأل ووضّح القيمة قبل ما تحرق هامشك.",
   "en": "The comparison is often a different product. Ask and show value before burning your margin."
  }
 },
 {
  "id": 2,
  "category": "pricing",
  "title": {
   "ar": "تكلفة الشحن زادت",
   "en": "Shipping costs rose"
  },
  "situation": {
   "ar": "المورد رفع تكلفة الشحن 15% فجأة. تسعيرك هيتغير إزاي؟",
   "en": "Your supplier suddenly raised shipping costs by 15%. How do you reprice?"
  },
  "choices": [
   {
    "ar": "أرفع كل الأسعار 15% مرة واحدة",
    "en": "Raise every price 15% at once",
    "points": 4,
    "simulatedPercent": 44
   },
   {
    "ar": "أحسب تأثيرها على كل صنف وأرفع الأصناف المتأثرة بس تدريجيًا",
    "en": "Calculate the impact per item and raise only affected items gradually",
    "points": 10,
    "simulatedPercent": 18
   },
   {
    "ar": "أستحمل الخسارة لحد ما الشحن يرخص",
    "en": "Absorb the loss until shipping gets cheaper",
    "points": 2,
    "simulatedPercent": 38
   }
  ],
  "explanation": {
   "ar": "الرفع الشامل بيطرد زبائن أصناف ما اتأثرتش. احسب صنف صنف وحرّك بهدوء.",
   "en": "A blanket raise scares buyers of unaffected items. Calculate item by item and move gently."
  }
 },
 {
  "id": 3,
  "category": "pricing",
  "title": {
   "ar": "خصم كبير لعميل واحد",
   "en": "A big discount for one client"
  },
  "situation": {
   "ar": "عميل عايز خصم 30% على طلبية كبيرة، وهامشك أصلًا 25%.",
   "en": "A client wants 30% off a large order, but your margin is only 25%."
  },
  "choices": [
   {
    "ar": "أوافق عشان الطلبية كبيرة",
    "en": "Accept because the order is large",
    "points": 2,
    "simulatedPercent": 15
   },
   {
    "ar": "أرفض بأدب وأعرض خصمًا أصغر أو إضافة مجانية قليلة التكلفة",
    "en": "Decline politely and offer a smaller discount or a low-cost free add-on",
    "points": 10,
    "simulatedPercent": 61
   },
   {
    "ar": "أوافق وأرفع السعر على باقي الزبائن",
    "en": "Accept and raise prices for everyone else",
    "points": 4,
    "simulatedPercent": 24
   }
  ],
  "explanation": {
   "ar": "طلبية كبيرة بخسارة اسمها خسارة كبيرة. ادّي قيمة محسوبة مش خصم يحرقك.",
   "en": "A large order at a loss is just a large loss. Give calculated value, not a burning discount."
  }
 },
 {
  "id": 4,
  "category": "pricing",
  "title": {
   "ar": "منتج بيتباع بسرعة",
   "en": "A fast-selling product"
  },
  "situation": {
   "ar": "منتج بيخلص من الرف في يومين كل مرة. سعره ثابت من سنة.",
   "en": "A product sells out in two days every time. Its price hasn't changed in a year."
  },
  "choices": [
   {
    "ar": "أسيبه زي ما هو، البيع حلو",
    "en": "Leave it, sales are great",
    "points": 4,
    "simulatedPercent": 29
   },
   {
    "ar": "أجرّب رفعًا صغيرًا وأتابع سرعة البيع",
    "en": "Test a small increase and watch sell-through",
    "points": 10,
    "simulatedPercent": 47
   },
   {
    "ar": "أضاعف السعر فورًا",
    "en": "Double the price immediately",
    "points": 2,
    "simulatedPercent": 24
   }
  ],
  "explanation": {
   "ar": "النفاد السريع علامة إن السعر أقل من قيمته. ارفع بالتجربة الصغيرة وقِس.",
   "en": "Selling out fast signals underpricing. Raise in small tests and measure."
  }
 },
 {
  "id": 5,
  "category": "pricing",
  "title": {
   "ar": "منافس بيحرق الأسعار",
   "en": "A competitor is dumping prices"
  },
  "situation": {
   "ar": "منافس جديد بيبيع تحت التكلفة من أسبوعين والزبائن بتقل عندك.",
   "en": "A new competitor has been selling below cost for two weeks and your traffic is dropping."
  },
  "choices": [
   {
    "ar": "أنزل تحته مهما حصل",
    "en": "Go below him no matter what",
    "points": 2,
    "simulatedPercent": 35
   },
   {
    "ar": "أثبّت سعري وأركّز على الخدمة والتوفر والثقة لحد ما يهدى",
    "en": "Hold price and focus on service, availability and trust until he cools down",
    "points": 10,
    "simulatedPercent": 20
   },
   {
    "ar": "أقفل المحل أسبوع",
    "en": "Close the shop for a week",
    "points": 4,
    "simulatedPercent": 45
   }
  ],
  "explanation": {
   "ar": "حرق الأسعار سباق للخسارة. اللي بيبيع تحت التكلفة بيوقف لوحده، خليك واقف بثقة.",
   "en": "Price wars are a race to lose. Below-cost sellers stop on their own; stand firm with trust."
  }
 },
 {
  "id": 6,
  "category": "pricing",
  "title": {
   "ar": "تسعير منتج جديد",
   "en": "Pricing a new product"
  },
  "situation": {
   "ar": "جبت منتج جديد ما تعرفش الطلب عليه. تبدأ بسعر كام؟",
   "en": "You stocked a new product with unknown demand. Where do you start pricing?"
  },
  "choices": [
   {
    "ar": "أعلى سعر ممكن",
    "en": "The highest possible price",
    "points": 4,
    "simulatedPercent": 14
   },
   {
    "ar": "سعر متوسط بهامش صحي وأعدّل حسب أول أسبوعين بيع",
    "en": "A mid price with healthy margin, adjusted after two weeks of sales",
    "points": 10,
    "simulatedPercent": 34
   },
   {
    "ar": "أرخص سعر عشان ينتشر",
    "en": "The cheapest price so it spreads",
    "points": 2,
    "simulatedPercent": 52
   }
  ],
  "explanation": {
   "ar": "السعر الأول تجربة. ابدأ بهامش يحميك وخلّي البيانات تحركك.",
   "en": "The first price is an experiment. Start with margin protection and let data move you."
  }
 },
 {
  "id": 7,
  "category": "pricing",
  "title": {
   "ar": "زبون بيفاصل في كل حاجة",
   "en": "The customer who haggles everything"
  },
  "situation": {
   "ar": "زبون دائم بيفاصل في كل صنف وبياخد وقت طويل، بس بيشتري كل أسبوع.",
   "en": "A regular haggles on every item and takes long, but buys every week."
  },
  "choices": [
   {
    "ar": "أمنعه من الفصال نهائيًا",
    "en": "Ban haggling with him completely",
    "points": 4,
    "simulatedPercent": 57
   },
   {
    "ar": "أديله خصم ولاء ثابت صغير بدل فصال كل مرة",
    "en": "Give him a fixed small loyalty discount instead of haggling each time",
    "points": 10,
    "simulatedPercent": 28
   },
   {
    "ar": "أزوّد السعر قبل ما يفاصل",
    "en": "Inflate the price before he haggles",
    "points": 2,
    "simulatedPercent": 15
   }
  ],
  "explanation": {
   "ar": "حوّل الفصال المتكرر لقاعدة واضحة: خصم ولاء ثابت يوفّر وقتك ويحفظ العلاقة.",
   "en": "Turn repeated haggling into a clear rule: a fixed loyalty discount saves time and keeps the relationship."
  }
 },
 {
  "id": 8,
  "category": "pricing",
  "title": {
   "ar": "عملة بتتحرك",
   "en": "Currency is moving"
  },
  "situation": {
   "ar": "سعر الصرف بيتحرك بسرعة وبضاعتك مستوردة. تحمي هامشك إزاي؟",
   "en": "Exchange rates are moving fast and your goods are imported. How do you protect margin?"
  },
  "choices": [
   {
    "ar": "أغيّر الأسعار كل يوم حسب السوق",
    "en": "Change prices daily with the market",
    "points": 4,
    "simulatedPercent": 39
   },
   {
    "ar": "أسعّر على تكلفة الاستبدال مش تكلفة الشراء القديمة",
    "en": "Price on replacement cost, not the old purchase cost",
    "points": 10,
    "simulatedPercent": 20
   },
   {
    "ar": "أبيع بالسعر القديم لحد ما البضاعة تخلص",
    "en": "Sell at the old price until stock runs out",
    "points": 2,
    "simulatedPercent": 41
   }
  ],
  "explanation": {
   "ar": "لو بعت بتكلفة قديمة مش هتعرف تجيب بضاعة جديدة. سعّر على تكلفة ما هتشتريه بكرة.",
   "en": "Selling at old cost leaves you unable to restock. Price on tomorrow's replacement cost."
  }
 },
 {
  "id": 9,
  "category": "pricing",
  "title": {
   "ar": "عرض اشتري واحد وخد التاني",
   "en": "Buy one get one free"
  },
  "situation": {
   "ar": "بتفكر تعمل عرض «اشتري واحد وخد التاني مجانًا» على منتج هامشه 40%.",
   "en": "You're considering “buy one get one free” on a product with 40% margin."
  },
  "choices": [
   {
    "ar": "أعمله، العرض بيشد الناس",
    "en": "Do it, offers attract people",
    "points": 2,
    "simulatedPercent": 17
   },
   {
    "ar": "أحسب: العرض ده خصم 50% فعليًا، فأعمل خصم 25% على القطعتين بدلًا منه",
    "en": "Calculate: BOGO is a 50% discount, so offer 25% off two instead",
    "points": 10,
    "simulatedPercent": 52
   },
   {
    "ar": "أعمله بس أرفع السعر قبله",
    "en": "Do it but raise the price first",
    "points": 4,
    "simulatedPercent": 31
   }
  ],
  "explanation": {
   "ar": "«واحد والتاني مجانًا» خصم نص السعر. لو هامشك 40% فأنت بتخسر وانت مبسوط.",
   "en": "BOGO free is half price. With 40% margin you're losing money while smiling."
  }
 },
 {
  "id": 10,
  "category": "pricing",
  "title": {
   "ar": "سعر نفسي ولا سعر صريح؟",
   "en": "Charm price or round price?"
  },
  "situation": {
   "ar": "منتج تكلفته تسمح بسعر 100. تكتبه 99.99 ولا 100؟",
   "en": "A product can be priced at 100. Write 99.99 or 100?"
  },
  "choices": [
   {
    "ar": "99.99 دايمًا أذكى",
    "en": "99.99 is always smarter",
    "points": 4,
    "simulatedPercent": 38
   },
   {
    "ar": "حسب الزبون: 99.99 للعروض، و100 الصريحة لمنتج الجودة والثقة",
    "en": "Depends: 99.99 for deals, a clean 100 for quality/trust products",
    "points": 10,
    "simulatedPercent": 44
   },
   {
    "ar": "110 عشان يبان فخم",
    "en": "110 to look premium",
    "points": 2,
    "simulatedPercent": 18
   }
  ],
  "explanation": {
   "ar": "السعر النفسي بيشتغل في العروض، والسعر الصريح بيبني ثقة. اختار حسب الرسالة.",
   "en": "Charm pricing works for deals; round pricing builds trust. Choose by the message."
  }
 },
 {
  "id": 11,
  "category": "inventory",
  "title": {
   "ar": "صنف راكد من 6 شهور",
   "en": "Dead stock for 6 months"
  },
  "situation": {
   "ar": "صنف قاعد على الرف من 6 شهور وما اتباعش منه غير قطعتين.",
   "en": "An item has sat on the shelf for 6 months and sold only two pieces."
  },
  "choices": [
   {
    "ar": "أسيبه، يمكن يتباع يومًا ما",
    "en": "Leave it, it might sell someday",
    "points": 2,
    "simulatedPercent": 24
   },
   {
    "ar": "أعمل عليه عرض تصفية وأحرّر مكانه وفلوسه لصنف بيتحرك",
    "en": "Clearance-offer it and free its space and cash for a moving item",
    "points": 10,
    "simulatedPercent": 15
   },
   {
    "ar": "أطلب منه كمية أكبر عشان السعر يقل",
    "en": "Order more of it to get a lower unit price",
    "points": 4,
    "simulatedPercent": 61
   }
  ],
  "explanation": {
   "ar": "الراكد بيجمّد فلوسك ومكانك. صفّيه حتى بهامش صغير وحرّك رأس المال.",
   "en": "Dead stock freezes your cash and space. Clear it even at small margin and move capital."
  }
 },
 {
  "id": 12,
  "category": "inventory",
  "title": {
   "ar": "أفضل صنف هيخلص",
   "en": "Your best seller is running out"
  },
  "situation": {
   "ar": "أكتر صنف بيتباع فاضل منه 5 قطع والمورد بياخد أسبوعين توصيل.",
   "en": "Your best seller has 5 pieces left and the supplier takes two weeks to deliver."
  },
  "choices": [
   {
    "ar": "أستنى لما يخلص وبعدين أطلب",
    "en": "Wait until it runs out, then order",
    "points": 2,
    "simulatedPercent": 24
   },
   {
    "ar": "أطلب فورًا وأدور على مورد بديل أسرع للطوارئ",
    "en": "Order now and find a faster backup supplier for emergencies",
    "points": 10,
    "simulatedPercent": 29
   },
   {
    "ar": "أخفي الخمس قطع للزبائن المهمين بس",
    "en": "Hide the five pieces for important customers only",
    "points": 4,
    "simulatedPercent": 47
   }
  ],
  "explanation": {
   "ar": "نفاد الأفضل خسارة بيع وثقة. اطلب بدري وخلي عندك بديل جاهز.",
   "en": "Running out of your best seller loses sales and trust. Order early and keep a backup."
  }
 },
 {
  "id": 13,
  "category": "inventory",
  "title": {
   "ar": "جرد بيطلع ناقص",
   "en": "Stock count comes up short"
  },
  "situation": {
   "ar": "الجرد الشهري طلع ناقص 3% عن الدفاتر للمرة التانية.",
   "en": "The monthly count is 3% short of the books for the second time."
  },
  "choices": [
   {
    "ar": "أعدّل الدفاتر وأكمل عادي",
    "en": "Adjust the books and move on",
    "points": 2,
    "simulatedPercent": 45
   },
   {
    "ar": "أراجع الاستلام والمرتجعات وصلاحيات الخصم وأعمل جرد مفاجئ لصنف واحد",
    "en": "Audit receiving, returns and discount permissions, and spot-count one item",
    "points": 10,
    "simulatedPercent": 35
   },
   {
    "ar": "أخصم النقص من مرتبات الكل",
    "en": "Deduct the shortage from everyone's salary",
    "points": 4,
    "simulatedPercent": 20
   }
  ],
  "explanation": {
   "ar": "النقص المتكرر له سبب: استلام، مرتجع، أو خصم غير مسجل. دوّر على السبب قبل العقاب.",
   "en": "Repeated shortage has a cause: receiving, returns, or unrecorded discounts. Find it before punishing."
  }
 },
 {
  "id": 14,
  "category": "inventory",
  "title": {
   "ar": "موسم قرب",
   "en": "Season is coming"
  },
  "situation": {
   "ar": "موسم الذروة بعد شهر. تجهّز مخزونك إزاي؟",
   "en": "Peak season is a month away. How do you prepare stock?"
  },
  "choices": [
   {
    "ar": "أطلب ضعف الكمية من كل حاجة",
    "en": "Order double of everything",
    "points": 4,
    "simulatedPercent": 52
   },
   {
    "ar": "أراجع مبيعات نفس الموسم اللي فات وأزوّد الأصناف اللي خلصت بدري بس",
    "en": "Review last season's sales and increase only items that sold out early",
    "points": 10,
    "simulatedPercent": 14
   },
   {
    "ar": "أستنى أشوف الطلب الأول",
    "en": "Wait and see demand first",
    "points": 2,
    "simulatedPercent": 34
   }
  ],
  "explanation": {
   "ar": "الموسم اللي فات هو خريطتك. زوّد اللي نفد، ومتغرّقش في اللي ركد.",
   "en": "Last season is your map. Increase what sold out; don't drown in what sat."
  }
 },
 {
  "id": 15,
  "category": "inventory",
  "title": {
   "ar": "بضاعة قربت تنتهي صلاحيتها",
   "en": "Near-expiry goods"
  },
  "situation": {
   "ar": "عندك كمية صلاحيتها تنتهي بعد 20 يوم والبيع بطيء.",
   "en": "You have stock expiring in 20 days and sales are slow."
  },
  "choices": [
   {
    "ar": "أسيبها بسعرها لحد آخر يوم",
    "en": "Leave it at full price until the last day",
    "points": 2,
    "simulatedPercent": 15
   },
   {
    "ar": "أعمل عرضًا واضحًا دلوقتي وأبرزها في مكان ظاهر",
    "en": "Run a clear offer now and display it prominently",
    "points": 10,
    "simulatedPercent": 57
   },
   {
    "ar": "أخلطها مع بضاعة جديدة",
    "en": "Mix it with fresh stock",
    "points": 4,
    "simulatedPercent": 28
   }
  ],
  "explanation": {
   "ar": "العرض بدري بيبيع، والانتظار بيحوّلها لخسارة كاملة. والخلط بيضرب الثقة.",
   "en": "An early offer sells; waiting turns it into total loss. Mixing destroys trust."
  }
 },
 {
  "id": 16,
  "category": "inventory",
  "title": {
   "ar": "مورد عارض كمية ضخمة بسعر مغري",
   "en": "Huge quantity, tempting price"
  },
  "situation": {
   "ar": "مورد عارض كمية تكفي سنة بسعر أقل 20%. تشتري؟",
   "en": "A supplier offers a year's worth at 20% less. Buy?"
  },
  "choices": [
   {
    "ar": "أشتري فورًا، فرصة",
    "en": "Buy now, it's a chance",
    "points": 4,
    "simulatedPercent": 41
   },
   {
    "ar": "أحسب سرعة البيع وتكلفة التخزين وربط الفلوس قبل القرار",
    "en": "Calculate sell-through, storage cost and tied-up cash first",
    "points": 10,
    "simulatedPercent": 39
   },
   {
    "ar": "أشتري النص من غير حساب",
    "en": "Buy half without calculating",
    "points": 6,
    "simulatedPercent": 20
   }
  ],
  "explanation": {
   "ar": "خصم الكمية حلو لو البيع سريع والفلوس مش محتاجها. احسب قبل ما تتحمس.",
   "en": "Bulk discount is great if sales are fast and cash is free. Calculate before excitement."
  }
 },
 {
  "id": 17,
  "category": "inventory",
  "title": {
   "ar": "صنف بيتباع بس هامشه ضعيف",
   "en": "Sells well, weak margin"
  },
  "situation": {
   "ar": "صنف بيتحرك بسرعة بس هامشه 5% وبياخد مكان صنف هامشه 30%.",
   "en": "An item moves fast but at 5% margin, taking space from a 30% margin item."
  },
  "choices": [
   {
    "ar": "أشيله فورًا",
    "en": "Remove it immediately",
    "points": 4,
    "simulatedPercent": 31
   },
   {
    "ar": "أشوف هل بيجيب زبائن بيشتروا حاجات تانية، ولو لا أقلل مكانه",
    "en": "Check if it brings customers who buy other things; if not, shrink its space",
    "points": 10,
    "simulatedPercent": 17
   },
   {
    "ar": "أزوّد كميته عشان بيتباع",
    "en": "Increase its quantity because it sells",
    "points": 2,
    "simulatedPercent": 52
   }
  ],
  "explanation": {
   "ar": "فيه أصناف «طُعم» بتجيب زبون يشتري غيرها. قِس دوره قبل ما تحكم عليه.",
   "en": "Some items are bait that bring buyers of other things. Measure its role before judging."
  }
 },
 {
  "id": 18,
  "category": "inventory",
  "title": {
   "ar": "طلبية وصلت ناقصة",
   "en": "Delivery arrived short"
  },
  "situation": {
   "ar": "استلمت طلبية واكتشفت بعد يومين إنها ناقصة 10 قطع.",
   "en": "You received a delivery and discovered two days later it's 10 pieces short."
  },
  "choices": [
   {
    "ar": "أسكت عشان العلاقة مع المورد",
    "en": "Stay silent to protect the supplier relationship",
    "points": 2,
    "simulatedPercent": 18
   },
   {
    "ar": "أبلغ المورد فورًا بالصور والمستندات وأثبّت قاعدة عدّ عند الاستلام",
    "en": "Report to the supplier now with photos/documents and set a count-on-receipt rule",
    "points": 10,
    "simulatedPercent": 38
   },
   {
    "ar": "أخصم النقص من الطلبية الجاية من غير ما أقول",
    "en": "Deduct it from the next order without telling",
    "points": 4,
    "simulatedPercent": 44
   }
  ],
  "explanation": {
   "ar": "الإبلاغ الموثق بيحفظ حقك وعلاقتك. والعدّ عند الاستلام بيمنع تكرارها.",
   "en": "Documented reporting protects your right and the relationship. Counting on receipt prevents repeats."
  }
 },
 {
  "id": 19,
  "category": "inventory",
  "title": {
   "ar": "تنوع كبير ولا تركيز؟",
   "en": "Wide variety or focus?"
  },
  "situation": {
   "ar": "رفوفك مليانة أصناف كتير وكل صنف كميته قليلة وبيخلص بسرعة.",
   "en": "Your shelves have many items, each in small quantity that runs out fast."
  },
  "choices": [
   {
    "ar": "أزوّد التنوع أكتر",
    "en": "Add even more variety",
    "points": 2,
    "simulatedPercent": 61
   },
   {
    "ar": "أقلل الأصناف الضعيفة وأعمّق كمية الأصناف اللي بتتباع فعلًا",
    "en": "Cut weak items and deepen stock of proven sellers",
    "points": 10,
    "simulatedPercent": 24
   },
   {
    "ar": "أسيب الوضع زي ما هو",
    "en": "Leave it as is",
    "points": 4,
    "simulatedPercent": 15
   }
  ],
  "explanation": {
   "ar": "تنوع بلا عمق يعني نفاد دائم. ركّز على اللي بيتباع وخليه دايمًا موجود.",
   "en": "Variety without depth means constant stockouts. Focus on sellers and keep them available."
  }
 },
 {
  "id": 20,
  "category": "inventory",
  "title": {
   "ar": "بضاعة تالفة في المخزن",
   "en": "Damaged goods in storage"
  },
  "situation": {
   "ar": "اكتشفت بضاعة تالفة بسبب رطوبة في ركن المخزن.",
   "en": "You found goods damaged by humidity in a storage corner."
  },
  "choices": [
   {
    "ar": "أبيعها بسعر أقل من غير ما أقول",
    "en": "Sell it cheaper without saying",
    "points": 2,
    "simulatedPercent": 47
   },
   {
    "ar": "أعزل التالف، أصلّح سبب الرطوبة، وأعيد ترتيب التخزين بالأقدم أولًا",
    "en": "Isolate damaged goods, fix the humidity cause, and reorganize oldest-first",
    "points": 10,
    "simulatedPercent": 24
   },
   {
    "ar": "أرمي التالف وأنسى الموضوع",
    "en": "Throw it away and forget it",
    "points": 4,
    "simulatedPercent": 29
   }
  ],
  "explanation": {
   "ar": "بيع التالف سرًا بيقتل السمعة. عالج السبب ورتّب بالأقدم أولًا.",
   "en": "Secretly selling damaged goods kills reputation. Fix the cause and rotate oldest-first."
  }
 },
 {
  "id": 21,
  "category": "customer",
  "title": {
   "ar": "زبون غاضب على الملأ",
   "en": "Angry customer in public"
  },
  "situation": {
   "ar": "زبون بيزعق في المحل قدام الناس عشان منتج طلع فيه عيب.",
   "en": "A customer is shouting in the shop in front of everyone about a defective product."
  },
  "choices": [
   {
    "ar": "أزعق له بالمثل عشان ما يتماداش",
    "en": "Shout back so he doesn't escalate",
    "points": 2,
    "simulatedPercent": 20
   },
   {
    "ar": "أهدّيه، أبعده عن الزحمة، وأحل المشكلة فورًا باستبدال أو رد",
    "en": "Calm him, move him aside, and fix it now with replacement or refund",
    "points": 10,
    "simulatedPercent": 45
   },
   {
    "ar": "أتجاهله لحد ما يهدى لوحده",
    "en": "Ignore him until he calms down",
    "points": 4,
    "simulatedPercent": 35
   }
  ],
  "explanation": {
   "ar": "الناس بتفتكر طريقة الحل مش المشكلة. اهدى، اعزل، وحل فورًا.",
   "en": "People remember how you solved it, not the problem. Calm, separate, fix now."
  }
 },
 {
  "id": 22,
  "category": "customer",
  "title": {
   "ar": "طلب استرجاع بعد شهر",
   "en": "Return request after a month"
  },
  "situation": {
   "ar": "زبون عايز يرجّع منتج بعد شهر، وسياستك المعلنة 14 يوم.",
   "en": "A customer wants to return an item after a month; your posted policy is 14 days."
  },
  "choices": [
   {
    "ar": "أرفض فورًا، السياسة واضحة",
    "en": "Refuse immediately, policy is clear",
    "points": 4,
    "simulatedPercent": 34
   },
   {
    "ar": "أسمع السبب، ولو المنتج سليم أعرض استبدالًا أو رصيد محل كحل وسط",
    "en": "Listen to the reason; if the item is fine, offer exchange or store credit",
    "points": 10,
    "simulatedPercent": 52
   },
   {
    "ar": "أرجّع الفلوس كاملة دايمًا",
    "en": "Always refund in full",
    "points": 6,
    "simulatedPercent": 14
   }
  ],
  "explanation": {
   "ar": "السياسة تحميك، والمرونة المحسوبة بتحفظ الزبون. الحل الوسط بيكسب الاتنين.",
   "en": "Policy protects you; calculated flexibility keeps the customer. The middle path wins both."
  }
 },
 {
  "id": 23,
  "category": "customer",
  "title": {
   "ar": "تقييم سلبي على الإنترنت",
   "en": "A negative online review"
  },
  "situation": {
   "ar": "تقييم نجمة واحدة بيقول إن الخدمة بطيئة، وده حصل فعلًا في يوم زحمة.",
   "en": "A one-star review says service was slow, and it truly happened on a busy day."
  },
  "choices": [
   {
    "ar": "أرد بعصبية وأكذّبه",
    "en": "Reply angrily and call him a liar",
    "points": 2,
    "simulatedPercent": 28
   },
   {
    "ar": "أعتذر بصدق، أشرح اللي اتصلح، وأدعوه يجرب تاني",
    "en": "Apologize honestly, explain what was fixed, and invite him back",
    "points": 10,
    "simulatedPercent": 15
   },
   {
    "ar": "أتجاهل التقييم",
    "en": "Ignore the review",
    "points": 4,
    "simulatedPercent": 57
   }
  ],
  "explanation": {
   "ar": "الرد الهادي الصادق بيقنع اللي بيقرأ أكتر من التقييم نفسه.",
   "en": "A calm honest reply convinces readers more than the review itself."
  }
 },
 {
  "id": 24,
  "category": "customer",
  "title": {
   "ar": "زبون بيطلب آجل",
   "en": "Customer asks for credit"
  },
  "situation": {
   "ar": "زبون جديد عايز ياخد بضاعة ويدفع آخر الشهر.",
   "en": "A new customer wants goods now and to pay at month-end."
  },
  "choices": [
   {
    "ar": "أوافق عشان أكسبه",
    "en": "Agree to win him",
    "points": 2,
    "simulatedPercent": 20
   },
   {
    "ar": "أبدأ بحد صغير موثق أو دفع جزئي لحد ما تبني ثقة",
    "en": "Start with a small documented limit or partial payment until trust builds",
    "points": 10,
    "simulatedPercent": 41
   },
   {
    "ar": "أرفض أي آجل نهائيًا لأي حد",
    "en": "Refuse credit to everyone forever",
    "points": 4,
    "simulatedPercent": 39
   }
  ],
  "explanation": {
   "ar": "الآجل بلا حدود بيحوّل المحل لبنك. ابدأ صغير ووثّق وكبّر مع الثقة.",
   "en": "Unlimited credit turns your shop into a bank. Start small, document, grow with trust."
  }
 },
 {
  "id": 25,
  "category": "customer",
  "title": {
   "ar": "زبون دائم اختفى",
   "en": "A regular disappeared"
  },
  "situation": {
   "ar": "زبون كان بييجي كل أسبوع واختفى من شهرين.",
   "en": "A customer who came weekly has vanished for two months."
  },
  "choices": [
   {
    "ar": "عادي، الزبائن بتروح وتيجي",
    "en": "Normal, customers come and go",
    "points": 4,
    "simulatedPercent": 52
   },
   {
    "ar": "أبعت له رسالة ودودة أسأل عنه وأعرض خدمة جديدة من غير ضغط",
    "en": "Send a friendly message asking about him and mention a new service, no pressure",
    "points": 10,
    "simulatedPercent": 31
   },
   {
    "ar": "أبعت له خصم 50% فورًا",
    "en": "Send him 50% off immediately",
    "points": 2,
    "simulatedPercent": 17
   }
  ],
  "explanation": {
   "ar": "رسالة اهتمام صادقة بترجع زبائن أكتر من خصم كبير. اسأل قبل ما تعرض.",
   "en": "A sincere check-in brings back more customers than a big discount. Ask before offering."
  }
 },
 {
  "id": 26,
  "category": "customer",
  "title": {
   "ar": "شكوى من موظف",
   "en": "Complaint about an employee"
  },
  "situation": {
   "ar": "زبون اشتكى إن موظف كان قليل الذوق معاه امبارح.",
   "en": "A customer complained an employee was rude to him yesterday."
  },
  "choices": [
   {
    "ar": "أعاقب الموظف قدام الزبون",
    "en": "Punish the employee in front of the customer",
    "points": 2,
    "simulatedPercent": 44
   },
   {
    "ar": "أعتذر للزبون وأحقق مع الموظف على انفراد وأدربه",
    "en": "Apologize to the customer, investigate privately with the employee, and coach him",
    "points": 10,
    "simulatedPercent": 18
   },
   {
    "ar": "أقول للزبون أكيد أنت الغلطان",
    "en": "Tell the customer he must be wrong",
    "points": 4,
    "simulatedPercent": 38
   }
  ],
  "explanation": {
   "ar": "احفظ كرامة فريقك قدام الناس وحاسب على انفراد. والاعتذار للزبون أولًا.",
   "en": "Protect your team's dignity in public and hold them accountable in private. Apologize first."
  }
 },
 {
  "id": 27,
  "category": "customer",
  "title": {
   "ar": "زبون بيطلب منتج مش عندك",
   "en": "Customer asks for something you don't stock"
  },
  "situation": {
   "ar": "زبائن بتطلب منتج معين مش موجود عندك، للمرة الخامسة الشهر ده.",
   "en": "Customers keep asking for a product you don't stock — fifth time this month."
  },
  "choices": [
   {
    "ar": "أقول مش موجود وخلاص",
    "en": "Just say we don't have it",
    "points": 4,
    "simulatedPercent": 15
   },
   {
    "ar": "أسجل الطلبات وأجرّب كمية صغيرة أو أوفره بالطلب المسبق",
    "en": "Log the requests and trial a small quantity or offer pre-order",
    "points": 10,
    "simulatedPercent": 61
   },
   {
    "ar": "أطلب كمية ضخمة فورًا",
    "en": "Order a huge quantity immediately",
    "points": 2,
    "simulatedPercent": 24
   }
  ],
  "explanation": {
   "ar": "الطلب المتكرر إشارة سوق مجانية. سجّل وجرّب صغير قبل ما تكبّر.",
   "en": "Repeated requests are a free market signal. Log them and trial small before scaling."
  }
 },
 {
  "id": 28,
  "category": "customer",
  "title": {
   "ar": "وعد اتأخر",
   "en": "A promise ran late"
  },
  "situation": {
   "ar": "وعدت زبون بطلبية يوم الخميس، والمورد أخّرها للأحد.",
   "en": "You promised a customer delivery Thursday; the supplier delayed to Sunday."
  },
  "choices": [
   {
    "ar": "أستنى لحد الخميس وأشوف",
    "en": "Wait until Thursday and see",
    "points": 2,
    "simulatedPercent": 29
   },
   {
    "ar": "أكلمه بدري، أعتذر، وأديله موعدًا جديدًا أكيد أو بديلًا",
    "en": "Call early, apologize, and give a firm new date or an alternative",
    "points": 10,
    "simulatedPercent": 47
   },
   {
    "ar": "ألوم المورد قدام الزبون وأخلي مسؤوليتي",
    "en": "Blame the supplier and wash my hands",
    "points": 4,
    "simulatedPercent": 24
   }
  ],
  "explanation": {
   "ar": "الخبر الوحش بدري أهون من مفاجأة متأخرة. بلّغ قبل الموعد مش بعده.",
   "en": "Bad news early beats a late surprise. Inform before the deadline, not after."
  }
 },
 {
  "id": 29,
  "category": "customer",
  "title": {
   "ar": "زبون بيصور في المحل",
   "en": "Customer filming in the shop"
  },
  "situation": {
   "ar": "زبون بيصور فيديو في محلك وبيتكلم عن الأسعار.",
   "en": "A customer is filming a video in your shop talking about prices."
  },
  "choices": [
   {
    "ar": "أمنعه بحدة وأطلب حذف الفيديو",
    "en": "Stop him harshly and demand deletion",
    "points": 2,
    "simulatedPercent": 35
   },
   {
    "ar": "أرحب بيه وأعرض أساعده، وأتأكد إن الأسعار معروضة بوضوح أصلًا",
    "en": "Welcome him, offer help, and make sure prices are clearly displayed anyway",
    "points": 10,
    "simulatedPercent": 20
   },
   {
    "ar": "أخبي بطاقات الأسعار",
    "en": "Hide the price tags",
    "points": 4,
    "simulatedPercent": 45
   }
  ],
  "explanation": {
   "ar": "الشفافية بتحوّل الكاميرا لدعاية. لو أسعارك واضحة وعادلة، خليه يصور.",
   "en": "Transparency turns the camera into advertising. If prices are clear and fair, let him film."
  }
 },
 {
  "id": 30,
  "category": "customer",
  "title": {
   "ar": "أول زبون في اليوم",
   "en": "First customer of the day"
  },
  "situation": {
   "ar": "أول زبون دخل ولسه بترتب المحل. تتعامل إزاي؟",
   "en": "The first customer walks in while you're still arranging the shop. How do you handle it?"
  },
  "choices": [
   {
    "ar": "أقوله استنى لما أخلص ترتيب",
    "en": "Tell him to wait until I finish arranging",
    "points": 2,
    "simulatedPercent": 14
   },
   {
    "ar": "أوقف الترتيب وأرحب بيه وأخدمه، الترتيب يستنى",
    "en": "Pause arranging, welcome and serve him; arranging can wait",
    "points": 10,
    "simulatedPercent": 34
   },
   {
    "ar": "أخدمه بسرعة من غير كلام",
    "en": "Serve him fast without a word",
    "points": 4,
    "simulatedPercent": 52
   }
  ],
  "explanation": {
   "ar": "الزبون اللي قدامك أهم من الرف اللي وراك. الاستقبال الأول بيحدد اليوم.",
   "en": "The customer in front of you beats the shelf behind you. The first welcome sets the day."
  }
 },
 {
  "id": 31,
  "category": "staff",
  "title": {
   "ar": "موظف بيتأخر دايمًا",
   "en": "Employee always late"
  },
  "situation": {
   "ar": "موظف شاطر بس بيتأخر ربع ساعة كل يوم.",
   "en": "A good employee is 15 minutes late every day."
  },
  "choices": [
   {
    "ar": "أخصم من مرتبه من غير كلام",
    "en": "Deduct from his pay without a word",
    "points": 4,
    "simulatedPercent": 57
   },
   {
    "ar": "أتكلم معاه على انفراد، أفهم السبب، وأتفق على حل وموعد واضح",
    "en": "Talk privately, understand the reason, agree a solution and clear time",
    "points": 10,
    "simulatedPercent": 28
   },
   {
    "ar": "أتجاهل عشان شاطر",
    "en": "Ignore it because he's good",
    "points": 2,
    "simulatedPercent": 15
   }
  ],
  "explanation": {
   "ar": "التأخير المتكرر له سبب أو عادة. افهم الأول، وبعدين حط قاعدة واضحة للكل.",
   "en": "Repeated lateness has a cause or a habit. Understand first, then set a clear rule for all."
  }
 },
 {
  "id": 32,
  "category": "staff",
  "title": {
   "ar": "توظيف أول مساعد",
   "en": "Hiring your first helper"
  },
  "situation": {
   "ar": "الشغل كبر ومحتاج أول موظف. تختار على أساس إيه؟",
   "en": "Business grew and you need your first employee. What do you hire on?"
  },
  "choices": [
   {
    "ar": "أرخص مرتب متاح",
    "en": "The cheapest salary available",
    "points": 2,
    "simulatedPercent": 39
   },
   {
    "ar": "الأمانة وقابلية التعلم، وأجرّبه فترة قصيرة بمهام واضحة",
    "en": "Honesty and learnability, with a short trial on clear tasks",
    "points": 10,
    "simulatedPercent": 20
   },
   {
    "ar": "قريب أو معرفة عشان الثقة",
    "en": "A relative or acquaintance for trust",
    "points": 4,
    "simulatedPercent": 41
   }
  ],
  "explanation": {
   "ar": "أول موظف بيحدد ثقافة المحل. الأمانة والتعلم أهم من الرخص، والتجربة بتحسم.",
   "en": "Your first hire sets the shop culture. Honesty and learning beat cheapness; a trial decides."
  }
 },
 {
  "id": 33,
  "category": "staff",
  "title": {
   "ar": "موظف بيطلب زيادة",
   "en": "Employee asks for a raise"
  },
  "situation": {
   "ar": "موظف كويس طلب زيادة مرتب والمبيعات ثابتة من 3 شهور.",
   "en": "A good employee asked for a raise while sales have been flat for 3 months."
  },
  "choices": [
   {
    "ar": "أرفض فورًا عشان المبيعات ثابتة",
    "en": "Refuse immediately because sales are flat",
    "points": 4,
    "simulatedPercent": 17
   },
   {
    "ar": "أراجع قيمته وتكلفة استبداله وأربط الزيادة بهدف مبيعات واضح",
    "en": "Review his value and replacement cost, and tie the raise to a clear sales target",
    "points": 10,
    "simulatedPercent": 52
   },
   {
    "ar": "أوافق على أي رقم يطلبه",
    "en": "Agree to whatever he asks",
    "points": 2,
    "simulatedPercent": 31
   }
  ],
  "explanation": {
   "ar": "خسارة موظف كويس أغلى من زيادة محسوبة. اربطها بهدف يكسب الطرفين.",
   "en": "Losing a good employee costs more than a calculated raise. Tie it to a win-win target."
  }
 },
 {
  "id": 34,
  "category": "staff",
  "title": {
   "ar": "غلطة موظف كلفتك فلوس",
   "en": "Employee mistake cost you money"
  },
  "situation": {
   "ar": "موظف غلط في فاتورة وخسرت مبلغًا محترمًا.",
   "en": "An employee made an invoice error and you lost a decent amount."
  },
  "choices": [
   {
    "ar": "أخصم الخسارة كلها من مرتبه",
    "en": "Deduct the whole loss from his pay",
    "points": 2,
    "simulatedPercent": 38
   },
   {
    "ar": "أراجع إزاي الغلطة عدّت وأعمل خطوة مراجعة تمنع تكرارها",
    "en": "Review how the error slipped through and add a check step to prevent repeats",
    "points": 10,
    "simulatedPercent": 44
   },
   {
    "ar": "أطرده فورًا",
    "en": "Fire him immediately",
    "points": 4,
    "simulatedPercent": 18
   }
  ],
  "explanation": {
   "ar": "الغلطة اللي عدّت معناها النظام ناقص خطوة. صلّح النظام قبل ما تعاقب الشخص.",
   "en": "An error that slipped through means the system lacks a step. Fix the system before punishing."
  }
 },
 {
  "id": 35,
  "category": "staff",
  "title": {
   "ar": "موظفين بيتخانقوا",
   "en": "Two employees fighting"
  },
  "situation": {
   "ar": "اتنين من الفريق بيتخانقوا قدام الزبائن على توزيع الشغل.",
   "en": "Two team members are arguing in front of customers over task distribution."
  },
  "choices": [
   {
    "ar": "أسيبهم يحلوها بنفسهم",
    "en": "Let them solve it themselves",
    "points": 2,
    "simulatedPercent": 24
   },
   {
    "ar": "أوقف النقاش قدام الزبائن وأحسم التوزيع بجدول واضح بعدها",
    "en": "Stop it in front of customers and settle distribution with a clear schedule after",
    "points": 10,
    "simulatedPercent": 15
   },
   {
    "ar": "أعاقب الاتنين فورًا قدام الناس",
    "en": "Punish both immediately in public",
    "points": 4,
    "simulatedPercent": 61
   }
  ],
  "explanation": {
   "ar": "الخناقة قدام الزبون بتخسرك الاتنين. اهدي الموقف واحسم القاعدة بعدين.",
   "en": "Fighting in front of customers loses both. Calm the scene, then settle the rule."
  }
 },
 {
  "id": 36,
  "category": "staff",
  "title": {
   "ar": "تفويض الكاشير",
   "en": "Delegating the cash register"
  },
  "situation": {
   "ar": "عايز تسيب الكاشير لموظف وتتفرغ للإدارة. تبدأ إزاي؟",
   "en": "You want to hand the register to an employee and focus on management. How to start?"
  },
  "choices": [
   {
    "ar": "أسيبهاله مرة واحدة وأثق",
    "en": "Hand it over at once and trust",
    "points": 2,
    "simulatedPercent": 24
   },
   {
    "ar": "صلاحيات محدودة، جرد يومي، وتقرير نهاية اليوم لفترة تجربة",
    "en": "Limited permissions, daily count, end-of-day report during a trial period",
    "points": 10,
    "simulatedPercent": 29
   },
   {
    "ar": "ما أسيبش الكاشير لحد أبدًا",
    "en": "Never delegate the register to anyone",
    "points": 4,
    "simulatedPercent": 47
   }
  ],
  "explanation": {
   "ar": "الثقة بتتبني بنظام: صلاحيات محدودة ومراجعة يومية لحد ما تثبت.",
   "en": "Trust is built with a system: limited permissions and daily review until proven."
  }
 },
 {
  "id": 37,
  "category": "staff",
  "title": {
   "ar": "تدريب موظف جديد",
   "en": "Training a new employee"
  },
  "situation": {
   "ar": "موظف جديد بدأ النهاردة والمحل زحمة.",
   "en": "A new employee started today and the shop is busy."
  },
  "choices": [
   {
    "ar": "أسيبه يتعلم من الزحمة لوحده",
    "en": "Let him learn from the rush alone",
    "points": 2,
    "simulatedPercent": 45
   },
   {
    "ar": "أديله مهمة واحدة واضحة ومرافقًا يراجع شغله أول أسبوع",
    "en": "Give him one clear task and a buddy reviewing his work the first week",
    "points": 10,
    "simulatedPercent": 35
   },
   {
    "ar": "أخليه يتفرج بس أسبوع كامل",
    "en": "Let him only watch for a full week",
    "points": 4,
    "simulatedPercent": 20
   }
  ],
  "explanation": {
   "ar": "مهمة واحدة واضحة ومراجعة قريبة بيبنوا ثقة أسرع من الغرق أو الفرجة.",
   "en": "One clear task with close review builds confidence faster than drowning or watching."
  }
 },
 {
  "id": 38,
  "category": "staff",
  "title": {
   "ar": "موظف بيبيع لحسابه؟",
   "en": "Employee selling on the side?"
  },
  "situation": {
   "ar": "شاكك إن موظف بيبيع بضاعة من بره لزبائن محلك.",
   "en": "You suspect an employee is selling outside goods to your customers."
  },
  "choices": [
   {
    "ar": "أتهمه قدام الكل",
    "en": "Accuse him in front of everyone",
    "points": 2,
    "simulatedPercent": 52
   },
   {
    "ar": "أجمع دليلًا هاديًا الأول وبعدين أواجهه على انفراد بالحقائق",
    "en": "Gather evidence calmly first, then confront him privately with facts",
    "points": 10,
    "simulatedPercent": 14
   },
   {
    "ar": "أتجاهل الشك",
    "en": "Ignore the suspicion",
    "points": 4,
    "simulatedPercent": 34
   }
  ],
  "explanation": {
   "ar": "الاتهام بلا دليل بيهد الفريق، والتجاهل بيهد المحل. دليل هادي ثم مواجهة عادلة.",
   "en": "Accusation without evidence breaks the team; ignoring breaks the shop. Quiet evidence, fair confrontation."
  }
 },
 {
  "id": 39,
  "category": "staff",
  "title": {
   "ar": "إجازات في الموسم",
   "en": "Vacations in peak season"
  },
  "situation": {
   "ar": "موظف عايز إجازة أسبوع في عز الموسم.",
   "en": "An employee wants a week's vacation at peak season."
  },
  "choices": [
   {
    "ar": "أرفض نهائيًا من غير نقاش",
    "en": "Refuse flatly without discussion",
    "points": 4,
    "simulatedPercent": 15
   },
   {
    "ar": "أتفاوض على توقيت بديل أو إجازة أقصر مع تعويض واضح",
    "en": "Negotiate alternative timing or shorter leave with clear compensation",
    "points": 10,
    "simulatedPercent": 57
   },
   {
    "ar": "أوافق وأتحمل النقص",
    "en": "Agree and absorb the shortage",
    "points": 2,
    "simulatedPercent": 28
   }
  ],
  "explanation": {
   "ar": "الموسم محتاج الكل، بس الرفض الجاف بيخسر الولاء. تفاوض على حل وسط معلن.",
   "en": "Peak needs everyone, but a dry refusal loses loyalty. Negotiate an open middle solution."
  }
 },
 {
  "id": 40,
  "category": "staff",
  "title": {
   "ar": "أفضل موظف جاله عرض تاني",
   "en": "Your best employee got another offer"
  },
  "situation": {
   "ar": "أفضل موظف عندك جاله عرض بمرتب أعلى 20% وبلغك.",
   "en": "Your best employee got an offer 20% higher and told you."
  },
  "choices": [
   {
    "ar": "أزعل وأعتبرها خيانة",
    "en": "Get upset and call it betrayal",
    "points": 2,
    "simulatedPercent": 41
   },
   {
    "ar": "أشكره على الصراحة وأراجع هل أقدر أقرب العرض أو أطور دوره",
    "en": "Thank him for honesty and see if I can approach the offer or grow his role",
    "points": 10,
    "simulatedPercent": 39
   },
   {
    "ar": "أمنعه من الكلام مع المنافسين",
    "en": "Forbid him from talking to competitors",
    "points": 4,
    "simulatedPercent": 20
   }
  ],
  "explanation": {
   "ar": "الصراحة دي فرصة مش خيانة. قرّب العرض أو كبّر الدور قبل ما تخسره.",
   "en": "That honesty is an opportunity, not betrayal. Approach the offer or grow the role before losing him."
  }
 },
 {
  "id": 41,
  "category": "supplier",
  "title": {
   "ar": "مورد وحيد بيتحكم فيك",
   "en": "A sole supplier controls you"
  },
  "situation": {
   "ar": "كل بضاعتك من مورد واحد وبدأ يرفع الأسعار كل شهر.",
   "en": "All your goods come from one supplier who keeps raising prices monthly."
  },
  "choices": [
   {
    "ar": "أستحمل، ما فيش بديل",
    "en": "Endure it, there's no alternative",
    "points": 2,
    "simulatedPercent": 31
   },
   {
    "ar": "أبني علاقة مع مورد تاني ولو بكمية صغيرة لحد ما يبقى بديلًا حقيقيًا",
    "en": "Build a second supplier relationship, even small, until it's a real alternative",
    "points": 10,
    "simulatedPercent": 17
   },
   {
    "ar": "أهدده بقطع العلاقة فورًا",
    "en": "Threaten to cut ties immediately",
    "points": 4,
    "simulatedPercent": 52
   }
  ],
  "explanation": {
   "ar": "المورد الوحيد نقطة ضعف. بديل صغير جاهز بيغير قوتك في التفاوض.",
   "en": "A sole supplier is a weak point. A small ready alternative changes your negotiating power."
  }
 },
 {
  "id": 42,
  "category": "supplier",
  "title": {
   "ar": "جودة بتقل",
   "en": "Quality is slipping"
  },
  "situation": {
   "ar": "آخر شحنتين من المورد جودتهما أقل من المتفق عليه.",
   "en": "The last two shipments are below the agreed quality."
  },
  "choices": [
   {
    "ar": "أبيعها عادي، الزبون مش هيلاحظ",
    "en": "Sell it normally, customers won't notice",
    "points": 2,
    "simulatedPercent": 18
   },
   {
    "ar": "أوثق العيوب بالصور وأطالب بتعويض أو استبدال وأوقف الطلب لحد ما تتصلح",
    "en": "Document defects with photos, demand compensation/replacement, pause orders until fixed",
    "points": 10,
    "simulatedPercent": 38
   },
   {
    "ar": "أغيّر المورد فورًا من غير كلام",
    "en": "Switch supplier immediately without a word",
    "points": 4,
    "simulatedPercent": 44
   }
  ],
  "explanation": {
   "ar": "الجودة اللي بتعدي مرة بتبقى عادة. وثّق وطالب وعلّق الطلب لحد الإصلاح.",
   "en": "Quality that passes once becomes habit. Document, claim, and pause until fixed."
  }
 },
 {
  "id": 43,
  "category": "supplier",
  "title": {
   "ar": "شروط دفع أحسن",
   "en": "Better payment terms"
  },
  "situation": {
   "ar": "مبيعاتك كبرت وعايز من المورد أجل دفع أطول.",
   "en": "Your sales grew and you want longer payment terms from the supplier."
  },
  "choices": [
   {
    "ar": "أطلب أجل سنة مرة واحدة",
    "en": "Ask for a full year of credit at once",
    "points": 2,
    "simulatedPercent": 61
   },
   {
    "ar": "أعرض سجل دفعي المنتظم وأطلب زيادة تدريجية مقابل حجم أكبر",
    "en": "Show my regular payment record and ask gradual extension for larger volume",
    "points": 10,
    "simulatedPercent": 24
   },
   {
    "ar": "أتأخر في الدفع من نفسي",
    "en": "Just pay late on my own",
    "points": 4,
    "simulatedPercent": 15
   }
  ],
  "explanation": {
   "ar": "الأجل بيتبني بسجل دفع نضيف وحجم بيكبر. اطلب بالتدريج وبالأرقام.",
   "en": "Terms are built on a clean payment record and growing volume. Ask gradually, with numbers."
  }
 },
 {
  "id": 44,
  "category": "supplier",
  "title": {
   "ar": "عرض حصري مغري",
   "en": "A tempting exclusivity offer"
  },
  "situation": {
   "ar": "مورد عارض سعرًا خاصًا مقابل ما تشتريش من غيره سنة كاملة.",
   "en": "A supplier offers a special price if you buy only from him for a full year."
  },
  "choices": [
   {
    "ar": "أوافق فورًا عشان السعر",
    "en": "Agree immediately for the price",
    "points": 4,
    "simulatedPercent": 47
   },
   {
    "ar": "أحسب قيمة الخصم مقابل خسارة البدائل وأطلب بند خروج لو الجودة أو السعر اتغير",
    "en": "Value the discount vs losing alternatives and demand an exit clause if quality/price changes",
    "points": 10,
    "simulatedPercent": 24
   },
   {
    "ar": "أرفض أي حصرية دايمًا",
    "en": "Always refuse exclusivity",
    "points": 6,
    "simulatedPercent": 29
   }
  ],
  "explanation": {
   "ar": "الحصرية عقد قوة. ما توقعش من غير بند خروج يحميك لو الشروط اتغيرت.",
   "en": "Exclusivity is a power contract. Never sign without an exit clause if terms change."
  }
 },
 {
  "id": 45,
  "category": "supplier",
  "title": {
   "ar": "تأخير متكرر في التوصيل",
   "en": "Repeated delivery delays"
  },
  "situation": {
   "ar": "المورد اتأخر 3 مرات الشهر ده وسبب لك نفاد أصناف.",
   "en": "The supplier was late 3 times this month causing stockouts."
  },
  "choices": [
   {
    "ar": "أزود الطلب بدري وأسكت",
    "en": "Order earlier and stay silent",
    "points": 4,
    "simulatedPercent": 20
   },
   {
    "ar": "أواجهه بالأرقام وأتفق على مواعيد ملزمة وبديل احتياطي عندي",
    "en": "Confront with numbers, agree binding dates, and keep a backup ready",
    "points": 10,
    "simulatedPercent": 45
   },
   {
    "ar": "ألغي التعامل فورًا",
    "en": "Cancel the relationship immediately",
    "points": 6,
    "simulatedPercent": 35
   }
  ],
  "explanation": {
   "ar": "التأخير المتكرر تكلفة خفية. واجه بالأرقام وخلي بديلك جاهز قبل ما تحتاجه.",
   "en": "Repeated delay is a hidden cost. Confront with numbers and keep your backup ready."
  }
 },
 {
  "id": 46,
  "category": "supplier",
  "title": {
   "ar": "بضاعة مقلدة؟",
   "en": "Counterfeit goods?"
  },
  "situation": {
   "ar": "شحنه جديدة شكلها مختلف شوية عن الأصلية اللي متعود عليها.",
   "en": "A new shipment looks slightly different from the original you're used to."
  },
  "choices": [
   {
    "ar": "أبيعها، الشكل قريب",
    "en": "Sell it, it looks close enough",
    "points": 2,
    "simulatedPercent": 34
   },
   {
    "ar": "أوقف بيعها وأتحقق من المصدر والعلامات قبل أي تصرف",
    "en": "Stop selling it and verify source and marks before any action",
    "points": 10,
    "simulatedPercent": 52
   },
   {
    "ar": "أبيعها بسعر أقل وأقول للزبون",
    "en": "Sell cheaper and tell the customer",
    "points": 4,
    "simulatedPercent": 14
   }
  ],
  "explanation": {
   "ar": "المقلد بيضرب سمعتك وقانونيًا خطر. وقّف وتحقّق قبل ما تبيع قطعة واحدة.",
   "en": "Counterfeits destroy reputation and carry legal risk. Stop and verify before selling one piece."
  }
 },
 {
  "id": 47,
  "category": "supplier",
  "title": {
   "ar": "تفاوض على السعر",
   "en": "Negotiating price"
  },
  "situation": {
   "ar": "بتجدد عقد توريد سنوي وعايز سعرًا أحسن.",
   "en": "You're renewing an annual supply contract and want a better price."
  },
  "choices": [
   {
    "ar": "أطلب خصمًا كبيرًا من غير مبرر",
    "en": "Ask a big discount with no justification",
    "points": 4,
    "simulatedPercent": 28
   },
   {
    "ar": "أجهز أرقام حجم الشراء والدفع المنتظم وأعرض التزامًا أكبر مقابل سعر أحسن",
    "en": "Prepare volume and payment-record numbers and offer bigger commitment for better price",
    "points": 10,
    "simulatedPercent": 15
   },
   {
    "ar": "أهدد بالمشي من أول جملة",
    "en": "Threaten to walk away in the first sentence",
    "points": 2,
    "simulatedPercent": 57
   }
  ],
  "explanation": {
   "ar": "التفاوض القوي أرقام والتزام، مش تهديد. ادّي المورد سببًا يكسب بيه معاك.",
   "en": "Strong negotiation is numbers and commitment, not threats. Give the supplier a reason to win with you."
  }
 },
 {
  "id": 48,
  "category": "supplier",
  "title": {
   "ar": "مورد صغير أرخص",
   "en": "A cheaper small supplier"
  },
  "situation": {
   "ar": "مورد صغير جديد أسعاره أقل 10% بس ما تعرفش استمراريته.",
   "en": "A new small supplier is 10% cheaper but reliability is unknown."
  },
  "choices": [
   {
    "ar": "أنقل كل مشترياتي ليه فورًا",
    "en": "Move all purchases to him immediately",
    "points": 2,
    "simulatedPercent": 20
   },
   {
    "ar": "أجرّبه في صنف أو اتنين وأقيس الالتزام والجودة قبل التوسع",
    "en": "Trial him on one or two items and measure commitment and quality before expanding",
    "points": 10,
    "simulatedPercent": 41
   },
   {
    "ar": "أتجاهله، الصغير خطر",
    "en": "Ignore him, small is risky",
    "points": 4,
    "simulatedPercent": 39
   }
  ],
  "explanation": {
   "ar": "التجربة الصغيرة بتكشف الاستمرارية من غير ما تراهن بالمحل كله.",
   "en": "A small trial reveals reliability without betting the whole shop."
  }
 },
 {
  "id": 49,
  "category": "supplier",
  "title": {
   "ar": "فاتورة فيها بند غامض",
   "en": "A vague invoice line"
  },
  "situation": {
   "ar": "فاتورة المورد فيها بند «مصاريف إضافية» مش متفق عليه.",
   "en": "The supplier invoice has an “additional expenses” line you never agreed to."
  },
  "choices": [
   {
    "ar": "أدفع عشان ما أعطلش الشغل",
    "en": "Pay it to avoid delaying work",
    "points": 2,
    "simulatedPercent": 52
   },
   {
    "ar": "أطلب تفصيل البند كتابة وأدفع المتفق عليه بس لحد ما يتوضح",
    "en": "Ask for written breakdown and pay only the agreed part until clarified",
    "points": 10,
    "simulatedPercent": 31
   },
   {
    "ar": "أرفض دفع الفاتورة كلها",
    "en": "Refuse to pay the whole invoice",
    "points": 4,
    "simulatedPercent": 17
   }
  ],
  "explanation": {
   "ar": "البند الغامض اللي بيعدي مرة بيبقى بندًا ثابتًا. اطلب التفصيل وادفع المتفق عليه.",
   "en": "A vague line that passes once becomes permanent. Ask for detail and pay the agreed part."
  }
 },
 {
  "id": 50,
  "category": "supplier",
  "title": {
   "ar": "علاقة طويلة وسعر بيزيد",
   "en": "Long relationship, rising price"
  },
  "situation": {
   "ar": "موردك من 5 سنين وسعره بقى أعلى من السوق بـ8%.",
   "en": "Your supplier of 5 years is now 8% above market."
  },
  "choices": [
   {
    "ar": "أكمل عشان العِشرة",
    "en": "Stay for the history",
    "points": 4,
    "simulatedPercent": 44
   },
   {
    "ar": "أكلمه بصراحة بأرقام السوق وأديله فرصة يقرب قبل ما أنقل جزءًا من الشراء",
    "en": "Talk honestly with market numbers and give him a chance to match before moving part of purchases",
    "points": 10,
    "simulatedPercent": 18
   },
   {
    "ar": "أنقل فجأة من غير ما أقول",
    "en": "Move suddenly without telling",
    "points": 2,
    "simulatedPercent": 38
   }
  ],
  "explanation": {
   "ar": "العلاقة الطويلة تستاهل كلامًا صريحًا وفرصة، مش ولاء أعمى ولا قطيعة مفاجئة.",
   "en": "A long relationship deserves honest talk and a chance — not blind loyalty or sudden cutoff."
  }
 },
 {
  "id": 51,
  "category": "marketing",
  "title": {
   "ar": "إعلان ممول ولا محتوى؟",
   "en": "Paid ads or content?"
  },
  "situation": {
   "ar": "معاك ميزانية صغيرة للتسويق الشهر ده. تصرفها فين؟",
   "en": "You have a small marketing budget this month. Where do you spend it?"
  },
  "choices": [
   {
    "ar": "إعلان ممول واسع لكل الناس",
    "en": "A broad paid ad to everyone",
    "points": 4,
    "simulatedPercent": 15
   },
   {
    "ar": "محتوى قصير بيحل مشكلة زبونك + إعلان صغير موجه للحي بتاعك",
    "en": "Short content solving your customer's problem + a small ad targeted to your neighborhood",
    "points": 10,
    "simulatedPercent": 61
   },
   {
    "ar": "أطبع فلايرات وأوزعها عشوائيًا",
    "en": "Print flyers and distribute randomly",
    "points": 2,
    "simulatedPercent": 24
   }
  ],
  "explanation": {
   "ar": "الميزانية الصغيرة بتكسب بالتركيز: مشكلة واضحة وجمهور قريب، مش انتشار واسع.",
   "en": "Small budgets win by focus: a clear problem and nearby audience, not broad reach."
  }
 },
 {
  "id": 52,
  "category": "marketing",
  "title": {
   "ar": "صفحة سوشيال نايمة",
   "en": "A sleeping social page"
  },
  "situation": {
   "ar": "صفحة محلك على فيسبوك ما اتنشرش عليها من شهرين.",
   "en": "Your shop's Facebook page hasn't posted in two months."
  },
  "choices": [
   {
    "ar": "أنشر 10 بوستات النهاردة مرة واحدة",
    "en": "Post 10 times today at once",
    "points": 2,
    "simulatedPercent": 29
   },
   {
    "ar": "جدول ثابت: 3 بوستات أسبوعيًا من شغل حقيقي وعروض واضحة",
    "en": "A steady schedule: 3 posts weekly from real work and clear offers",
    "points": 10,
    "simulatedPercent": 47
   },
   {
    "ar": "أشتري متابعين عشان الصفحة تكبر",
    "en": "Buy followers to grow the page",
    "points": 4,
    "simulatedPercent": 24
   }
  ],
  "explanation": {
   "ar": "الانتظام بيبني ثقة، والدفعة الواحدة بتتنسي. ومتابعين مشترين ما بيشتروش.",
   "en": "Consistency builds trust; one burst is forgotten. Bought followers don't buy."
  }
 },
 {
  "id": 53,
  "category": "marketing",
  "title": {
   "ar": "عرض بيجيب زحمة بلا بيع",
   "en": "Offer brings crowds, no sales"
  },
  "situation": {
   "ar": "عملت عرضًا جاب زحمة كبيرة بس المبيعات ما زادتش.",
   "en": "You ran an offer that brought crowds but sales didn't rise."
  },
  "choices": [
   {
    "ar": "أكرر العرض أكبر",
    "en": "Repeat it bigger",
    "points": 2,
    "simulatedPercent": 35
   },
   {
    "ar": "أراجع: العرض جذب مين؟ وأربط الخصم بشراء فعلي أو حد أدنى",
    "en": "Review who it attracted and tie the discount to actual purchase or a minimum",
    "points": 10,
    "simulatedPercent": 20
   },
   {
    "ar": "ألغي كل العروض نهائيًا",
    "en": "Cancel all offers forever",
    "points": 4,
    "simulatedPercent": 45
   }
  ],
  "explanation": {
   "ar": "الزحمة مش مبيعات. اربط العرض بفعل شراء واضح وقِس النتيجة بالفلوس مش بالعدد.",
   "en": "Crowds aren't sales. Tie offers to a clear purchase action and measure money, not heads."
  }
 },
 {
  "id": 54,
  "category": "marketing",
  "title": {
   "ar": "زبون بيصور منتجك وينشره",
   "en": "Customer posts your product"
  },
  "situation": {
   "ar": "زبون نشر صورة منتجك وكتب كلامًا حلوًا عن محلك.",
   "en": "A customer posted your product photo with kind words about your shop."
  },
  "choices": [
   {
    "ar": "أتجاهل، ده عادي",
    "en": "Ignore it, that's normal",
    "points": 4,
    "simulatedPercent": 14
   },
   {
    "ar": "أشكره علنًا وأطلب إذنه أعيد النشر وأديله تقديرًا بسيطًا",
    "en": "Thank him publicly, ask permission to repost, and give a small appreciation",
    "points": 10,
    "simulatedPercent": 34
   },
   {
    "ar": "أعيد النشر فورًا من غير إذن",
    "en": "Repost immediately without permission",
    "points": 2,
    "simulatedPercent": 52
   }
  ],
  "explanation": {
   "ar": "كلام الزبون أصدق من إعلانك. اشكر واستأذن وحوّله لعلاقة دائمة.",
   "en": "A customer's words beat your ad. Thank, ask permission, and turn it into a lasting relationship."
  }
 },
 {
  "id": 55,
  "category": "marketing",
  "title": {
   "ar": "اسم المحل مش بيتلقط",
   "en": "Shop name isn't sticking"
  },
  "situation": {
   "ar": "الناس بتوصف محلك بـ«اللي عند الناصية» ومش فاكرة اسمه.",
   "en": "People describe your shop as “the one at the corner” and don't remember its name."
  },
  "choices": [
   {
    "ar": "أغير الاسم فورًا",
    "en": "Change the name immediately",
    "points": 4,
    "simulatedPercent": 57
   },
   {
    "ar": "أثبّت الاسم والشعار على اليافطة والأكياس والفواتير والسوشيال بشكل واحد",
    "en": "Unify name and logo on signage, bags, invoices and social in one look",
    "points": 10,
    "simulatedPercent": 28
   },
   {
    "ar": "أعمل يافطة أكبر بس",
    "en": "Just make a bigger sign",
    "points": 6,
    "simulatedPercent": 15
   }
  ],
  "explanation": {
   "ar": "الاسم بيتلقط بالتكرار الموحد في كل نقطة تواصل، مش بتغييره كل شوية.",
   "en": "Names stick through unified repetition at every touchpoint, not by changing them."
  }
 },
 {
  "id": 56,
  "category": "marketing",
  "title": {
   "ar": "منافس فتح جنبك",
   "en": "Competitor opened next door"
  },
  "situation": {
   "ar": "محل منافس فتح في نفس الشارع وبيعمل عروض افتتاح قوية.",
   "en": "A competitor opened on your street with strong opening offers."
  },
  "choices": [
   {
    "ar": "أنسخ عروضه بالحرف",
    "en": "Copy his offers exactly",
    "points": 2,
    "simulatedPercent": 39
   },
   {
    "ar": "أبرز نقطة قوتك المختلفة: تخصص، خدمة، أو سرعة، وأخاطب زبائنك الحاليين",
    "en": "Highlight your different strength — specialty, service, or speed — and address your current customers",
    "points": 10,
    "simulatedPercent": 20
   },
   {
    "ar": "أستنى لما عروضه تخلص من غير ما أتحرك",
    "en": "Wait for his offers to end without moving",
    "points": 4,
    "simulatedPercent": 41
   }
  ],
  "explanation": {
   "ar": "النسخ بيخليك الأصل التاني. اختلافك الواضح هو سبب اختيارك.",
   "en": "Copying makes you the second original. Your clear difference is why people choose you."
  }
 },
 {
  "id": 57,
  "category": "marketing",
  "title": {
   "ar": "واتساب للطلبات",
   "en": "WhatsApp for orders"
  },
  "situation": {
   "ar": "زبائن كتير بتسأل على واتساب بس قليل اللي بيطلب فعلًا.",
   "en": "Many customers ask on WhatsApp but few actually order."
  },
  "choices": [
   {
    "ar": "أرد على كل رسالة بكلام طويل",
    "en": "Reply to every message with long text",
    "points": 4,
    "simulatedPercent": 17
   },
   {
    "ar": "قائمة أسعار جاهزة، رد سريع، وخطوة طلب واحدة واضحة بسعر نهائي شامل التوصيل",
    "en": "Ready price list, fast reply, and one clear order step with final price including delivery",
    "points": 10,
    "simulatedPercent": 52
   },
   {
    "ar": "أطلب منهم ييجوا المحل أحسن",
    "en": "Tell them to come to the shop instead",
    "points": 2,
    "simulatedPercent": 31
   }
  ],
  "explanation": {
   "ar": "الزبون بيضيع بين الأسئلة. سعر نهائي واضح وخطوة واحدة بيحوّلوا السؤال لطلب.",
   "en": "Customers get lost between questions. A clear final price and one step turn chats into orders."
  }
 },
 {
  "id": 58,
  "category": "marketing",
  "title": {
   "ar": "موسم ركود",
   "en": "Slow season"
  },
  "situation": {
   "ar": "المبيعات نزلت 30% في موسم الركود المعتاد.",
   "en": "Sales dropped 30% in the usual slow season."
  },
  "choices": [
   {
    "ar": "أخصم على كل حاجة لحد ما الموسم يعدي",
    "en": "Discount everything until the season passes",
    "points": 2,
    "simulatedPercent": 38
   },
   {
    "ar": "أستغل الوقت في ترتيب المحل وتدريب الفريق وبناء محتوى للموسم الجاي",
    "en": "Use the time to organize the shop, train the team, and build content for next season",
    "points": 10,
    "simulatedPercent": 44
   },
   {
    "ar": "أقفل أيام أكتر لتوفير المصاريف",
    "en": "Close more days to save expenses",
    "points": 4,
    "simulatedPercent": 18
   }
  ],
  "explanation": {
   "ar": "الركود وقت بناء مش حرق أسعار. اللي بيجهز في الهدوء بيكسب في الزحمة.",
   "en": "Slow season is building time, not price-burning time. Who prepares in quiet wins in the rush."
  }
 },
 {
  "id": 59,
  "category": "marketing",
  "title": {
   "ar": "تعاون مع محل جنبك",
   "en": "Partnering with a neighboring shop"
  },
  "situation": {
   "ar": "محل جنبك بيبيع منتجًا مكملًا لمنتجك. تتعاونوا؟",
   "en": "A neighboring shop sells a product complementary to yours. Partner up?"
  },
  "choices": [
   {
    "ar": "لا، كل واحد في حاله",
    "en": "No, everyone on their own",
    "points": 4,
    "simulatedPercent": 24
   },
   {
    "ar": "عرض مشترك أو إحالة متبادلة باتفاق واضح ومكتوب",
    "en": "A joint offer or mutual referral with a clear written agreement",
    "points": 10,
    "simulatedPercent": 15
   },
   {
    "ar": "أبيع منتجه عندي من وراه",
    "en": "Sell his product behind his back",
    "points": 2,
    "simulatedPercent": 61
   }
  ],
  "explanation": {
   "ar": "المكمل مش منافس. اتفاق واضح بيجيب زبائن للطرفين من غير تكلفة إعلان.",
   "en": "Complementary isn't competing. A clear agreement brings customers to both with no ad cost."
  }
 },
 {
  "id": 60,
  "category": "marketing",
  "title": {
   "ar": "قصة المحل",
   "en": "Your shop's story"
  },
  "situation": {
   "ar": "عايز الناس ترتبط بمحلك مش بس تشتري منه. تبدأ منين؟",
   "en": "You want people to connect with your shop, not just buy. Where to start?"
  },
  "choices": [
   {
    "ar": "أكتب شعارات كبيرة عن الجودة",
    "en": "Write big slogans about quality",
    "points": 4,
    "simulatedPercent": 24
   },
   {
    "ar": "أحكي مواقف حقيقية: أول زبون، غلطة اتعلمت منها، زبون رجع بعد سنين",
    "en": "Tell real moments: first customer, a mistake you learned from, a customer who returned after years",
    "points": 10,
    "simulatedPercent": 29
   },
   {
    "ar": "أنسخ قصة براند مشهور",
    "en": "Copy a famous brand's story",
    "points": 2,
    "simulatedPercent": 47
   }
  ],
  "explanation": {
   "ar": "القصص الحقيقية الصغيرة بتبني ارتباطًا ما بيعملوش الشعار. احكي اللي حصل فعلًا.",
   "en": "Small true stories build connection slogans can't. Tell what actually happened."
  }
 }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = MERCHANT_SCENARIOS; }
