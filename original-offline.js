(()=>{
"use strict";
const units=Object.create(null);
units["src/story.js"] = (()=>{
// Canonical Egyptian Arabic script and ordered story cues.
const scenes = [
  {
    "id": "scene_01_intro",
    "chapter": 1,
    "place": "dawn",
    "steps": [
      {
        "speaker": "",
        "text": "كان يوم عادي جدًا..."
      },
      {
        "speaker": "",
        "text": "بس لما بيكون فيه حد مميز..."
      },
      {
        "speaker": "",
        "text": "حتى أبسط التفاصيل بتبقى حكاية."
      },
      {
        "speaker": "",
        "text": "ودي حكاية يومنا سوا."
      }
    ]
  },
  {
    "id": "scene_02_meeting",
    "chapter": 1,
    "place": "street",
    "steps": [
      {
        "speaker": "Anas",
        "text": "أخيرًااا! أنا مستنيكي من بدري على فكرة."
      },
      {
        "speaker": "Sama",
        "text": "يا سلام؟ هو أنا اتأخرت أوي كده؟"
      },
      {
        "speaker": "Anas",
        "text": "لا خالص... ده أنا بس عديت كل بلاط الشارع من كتر الانتظار."
      },
      {
        "speaker": "Sama",
        "text": "ههههه طب معلش يا سيدي."
      },
      {
        "speaker": "Anas",
        "text": "طب استني... قبل ما نبدأ يومنا."
      },
      {
        "speaker": "Anas",
        "text": "هتسلمي عليا إزاي؟"
      },
      {
        "id": "scene_02_meeting_1",
        "options": [
          {
            "id": "scene_02_meeting_1_A",
            "label": "أجري عليه وأحضنه ♡",
            "motion": "hug",
            "lines": [
              {
                "speaker": "Anas",
                "text": "إيه الجمال ده كله؟ كده اليوم بدأ صح."
              },
              {
                "speaker": "Sama",
                "text": "وحشتني يا أنس."
              },
              {
                "speaker": "Anas",
                "text": "وإنتِ وحشتيني أكتر."
              }
            ]
          },
          {
            "id": "scene_02_meeting_1_B",
            "label": "أقربله وأبتسم بخجل",
            "motion": "shy",
            "lines": [
              {
                "speaker": "Anas",
                "text": "إيه الضحكة الحلوة دي؟"
              },
              {
                "speaker": "Sama",
                "text": "مفيش..."
              },
              {
                "speaker": "Anas",
                "text": "طب خليها موجودة طول اليوم."
              }
            ]
          },
          {
            "id": "scene_02_meeting_1_C",
            "label": "أهزر معاه وأعمل نفسي مش شايفاه",
            "motion": "prank",
            "lines": [
              {
                "speaker": "Anas",
                "text": "إيه ده؟ أنا بقيت هوا؟"
              },
              {
                "speaker": "Sama",
                "text": "ههههه بهزر معاك."
              },
              {
                "speaker": "Anas",
                "text": "ماشي يا ستي... هفتكرلك دي."
              }
            ]
          }
        ],
        "prompt": "تعملي إيه أول ما تشوفي أنس؟"
      },
      {
        "speaker": "Anas",
        "text": "جاهزة لأحلى يوم؟"
      },
      {
        "speaker": "Sama",
        "text": "جاهزة."
      },
      {
        "speaker": "Anas",
        "text": "يبقى يلا بينا."
      }
    ]
  },
  {
    "id": "scene_03_street_walk",
    "chapter": 1,
    "place": "street",
    "steps": [
      {
        "speaker": "Sama",
        "text": "هو إحنا رايحين فين أصلًا؟"
      },
      {
        "speaker": "Anas",
        "text": "لو قولتلك تبقى مفاجأة إزاي؟"
      },
      {
        "speaker": "Sama",
        "text": "طب اديني تلميح."
      },
      {
        "speaker": "Anas",
        "text": "المكان حلو... بس مش أحلى منك."
      },
      {
        "speaker": "Sama",
        "text": "يا عم بطل كلامك ده."
      },
      {
        "speaker": "Anas",
        "text": "يعني مكمّلش؟"
      },
      {
        "speaker": "Sama",
        "text": "لا... كمّل."
      },
      {
        "id": "scene_03_street_walk_1",
        "options": [
          {
            "id": "scene_03_street_walk_1_A",
            "label": "أمسك إيده ♡",
            "motion": "walkHands",
            "lines": [
              {
                "speaker": "Anas",
                "text": "كده المشوار بقى أحلى بكتير."
              },
              {
                "speaker": "Sama",
                "text": "إحنا لسه في أوله."
              }
            ]
          },
          {
            "id": "scene_03_street_walk_1_B",
            "label": "أمشي جنبه وأبصله",
            "motion": "glance",
            "lines": [
              {
                "speaker": "Anas",
                "text": "بتبصيلي كده ليه؟"
              },
              {
                "speaker": "Sama",
                "text": "عادي."
              },
              {
                "speaker": "Anas",
                "text": "طب بصي براحتك."
              }
            ]
          },
          {
            "id": "scene_03_street_walk_1_C",
            "label": "أجري قدامه وأستناه",
            "motion": "race",
            "lines": [
              {
                "speaker": "Anas",
                "text": "استنييي، هو إحنا بنتسابق؟"
              },
              {
                "speaker": "Sama",
                "text": "يلا وريني هتلحقني ولا لأ."
              }
            ]
          }
        ],
        "prompt": "نكمّل المشي إزاي؟"
      },
      {
        "speaker": "Anas",
        "text": "على فكرة أنا مبسوط إننا ماشيين سوا كده."
      },
      {
        "speaker": "Sama",
        "text": "وأنا كمان."
      }
    ]
  },
  {
    "id": "scene_04_street_memory",
    "chapter": 1,
    "place": "street",
    "steps": [
      {
        "speaker": "Anas",
        "text": "استني هنا ثانية."
      },
      {
        "speaker": "Sama",
        "text": "ليه؟"
      },
      {
        "speaker": "Anas",
        "text": "عشان اليوم ده لازم نفتكره."
      },
      {
        "speaker": "Sama",
        "text": "ونفتكره إزاي بقى؟"
      },
      {
        "speaker": "Anas",
        "text": "إنتِ اختاري."
      },
      {
        "id": "scene_04_street_memory_1",
        "options": [
          {
            "id": "scene_04_street_memory_1_A",
            "label": "ناخد سيلفي سوا 📸",
            "motion": "selfie",
            "lines": [
              {
                "speaker": "Anas",
                "text": "دي أحلى صورة في الموبايل."
              },
              {
                "speaker": "Sama",
                "text": "وريني كده!"
              },
              {
                "speaker": "Anas",
                "text": "استني، هخليها خلفية."
              }
            ]
          },
          {
            "id": "scene_04_street_memory_1_B",
            "label": "أديله قلب صغير ♡",
            "motion": "sendHeart",
            "lines": [
              {
                "speaker": "Anas",
                "text": "ده ليا أنا؟"
              },
              {
                "speaker": "Sama",
                "text": "آه، بس خليه معاك."
              },
              {
                "speaker": "Anas",
                "text": "ده مكانه عندي خلاص."
              }
            ]
          },
          {
            "id": "scene_04_street_memory_1_C",
            "label": "نقف ونضحك سوا",
            "motion": "laugh",
            "lines": [
              {
                "speaker": "Anas",
                "text": "إنتِ عارفة إن ضحكتك بتضحكني؟"
              },
              {
                "speaker": "Sama",
                "text": "وأنت أصلًا بتضحك على أي حاجة."
              },
              {
                "speaker": "Anas",
                "text": "خصوصًا وأنا معاكي."
              }
            ]
          }
        ],
        "prompt": "نعمل ذكرى إيه؟"
      },
      {
        "speaker": "Sama",
        "text": "طب والمفاجأة اللي قولتلي عليها؟"
      },
      {
        "speaker": "Anas",
        "text": "قربنا نوصل."
      }
    ]
  },
  {
    "id": "scene_05_cafe_arrival",
    "chapter": 2,
    "place": "cafeOut",
    "steps": [
      {
        "speaker": "Anas",
        "text": "وصلنااا."
      },
      {
        "speaker": "Sama",
        "text": "كافيه؟"
      },
      {
        "speaker": "Anas",
        "text": "أيوه، بس اختارتلك مكان كيوت."
      },
      {
        "speaker": "Sama",
        "text": "ده حلو أوي!"
      },
      {
        "speaker": "Anas",
        "text": "طب يلا ندخل."
      },
      {
        "motion": "cafeDoor"
      },
      {
        "speaker": "Anas",
        "text": "تحبي نقعد عند الشباك؟"
      },
      {
        "speaker": "Sama",
        "text": "آه، المكان هناك حلو."
      },
      {
        "motion": "cafeSit"
      },
      {
        "speaker": "Anas",
        "text": "كده بقى نبدأ الديت رسمي."
      },
      {
        "speaker": "Sama",
        "text": "ههههه ماشي يا سيدي."
      }
    ]
  },
  {
    "id": "scene_06_cafe_talk",
    "chapter": 2,
    "place": "cafe",
    "steps": [
      {
        "speaker": "Anas",
        "text": "قوليلي بقى... اليوم عاجبك لحد دلوقتي؟"
      },
      {
        "speaker": "Sama",
        "text": "آه جدًا."
      },
      {
        "speaker": "Anas",
        "text": "لسه فيه حاجات كتير."
      },
      {
        "speaker": "Sama",
        "text": "إنت محضر كل ده؟"
      },
      {
        "speaker": "Anas",
        "text": "طبعًا، هو أنا كل يوم بقضي يوم كامل معاكي؟"
      },
      {
        "speaker": "Sama",
        "text": "طب إيه أكتر حاجة مستنيها؟"
      },
      {
        "speaker": "Anas",
        "text": "كل حاجة وإنتِ موجودة فيها."
      },
      {
        "id": "scene_06_cafe_talk_1",
        "options": [
          {
            "id": "scene_06_cafe_talk_1_A",
            "label": "أبصله في عينيه وأبتسم",
            "motion": "eyeContact",
            "lines": [
              {
                "speaker": "Sama",
                "text": "إنت بتعرف تخليني أبتسم بسهولة."
              },
              {
                "speaker": "Anas",
                "text": "وأنا عايز أفضل أشوف الضحكة دي."
              }
            ]
          },
          {
            "id": "scene_06_cafe_talk_1_B",
            "label": "أضحك وأقوله يا رخم",
            "motion": "tease",
            "lines": [
              {
                "speaker": "Sama",
                "text": "ههههه يا رخم."
              },
              {
                "speaker": "Anas",
                "text": "طب والله رخم بس بحب أشوفك مبسوطة."
              }
            ]
          },
          {
            "id": "scene_06_cafe_talk_1_C",
            "label": "أتكسف وأبص في الكوباية",
            "motion": "cup",
            "lines": [
              {
                "speaker": "Anas",
                "text": "اتكسفتي؟"
              },
              {
                "speaker": "Sama",
                "text": "لا!"
              },
              {
                "speaker": "Anas",
                "text": "آه طبعًا، واضح جدًا."
              }
            ]
          }
        ],
        "prompt": "تردّي عليه إزاي؟"
      },
      {
        "speaker": "Sama",
        "text": "طب وإحنا هنعمل إيه بعد كده؟"
      },
      {
        "speaker": "Anas",
        "text": "استني بس، لسه عندي حاجة صغيرة."
      }
    ]
  },
  {
    "id": "scene_07_flower",
    "chapter": 2,
    "place": "cafe",
    "steps": [
      {
        "speaker": "Anas",
        "text": "سما..."
      },
      {
        "speaker": "Sama",
        "text": "نعم؟"
      },
      {
        "speaker": "Anas",
        "text": "دي ليكي."
      },
      {
        "speaker": "Sama",
        "text": "إيه ده؟ وردة؟"
      },
      {
        "speaker": "Anas",
        "text": "آه، شوفتها وافتكرتك."
      },
      {
        "speaker": "Sama",
        "text": "ليه يعني؟"
      },
      {
        "speaker": "Anas",
        "text": "عشان حلوة وهادية كده."
      },
      {
        "id": "scene_07_flower_1",
        "options": [
          {
            "id": "scene_07_flower_1_A",
            "label": "أخدها وأبتسم 🌸",
            "motion": "flower",
            "lines": [
              {
                "speaker": "Sama",
                "text": "ميرسي يا أنس، حلوة أوي."
              },
              {
                "speaker": "Anas",
                "text": "هي حلوة عشان بقت معاكي."
              }
            ]
          },
          {
            "id": "scene_07_flower_1_B",
            "label": "أحضنه ♡",
            "motion": "flowerHug",
            "lines": [
              {
                "speaker": "Sama",
                "text": "إنت كيوت أوي."
              },
              {
                "speaker": "Anas",
                "text": "ده أحلى رد فعل كنت ممكن أخده."
              }
            ]
          },
          {
            "id": "scene_07_flower_1_C",
            "label": "أهزر وأقوله دي بس؟",
            "motion": "flowerTease",
            "lines": [
              {
                "speaker": "Sama",
                "text": "دي بس؟"
              },
              {
                "speaker": "Anas",
                "text": "يا نهار أبيض! طب استني أشوف محل الورد كله."
              },
              {
                "speaker": "Sama",
                "text": "ههههه بهزر معاك."
              },
              {
                "speaker": "Anas",
                "text": "عارف يا ستي."
              }
            ]
          }
        ],
        "prompt": "هتعملي إيه بالوردة؟"
      },
      {
        "speaker": "Anas",
        "text": "خليها معاكي بقى."
      },
      {
        "speaker": "Sama",
        "text": "هحتفظ بيها."
      },
      {
        "speaker": "Anas",
        "text": "طب جاهزة نكمل اليوم؟"
      },
      {
        "speaker": "Sama",
        "text": "يلا."
      }
    ]
  },
  {
    "id": "scene_08_leave_cafe",
    "chapter": 2,
    "place": "cafeOut",
    "steps": [
      {
        "speaker": "Sama",
        "text": "الكافيه كان حلو أوي."
      },
      {
        "speaker": "Anas",
        "text": "مبسوط إنه عجبك."
      },
      {
        "speaker": "Sama",
        "text": "بس أنا لسه مش عارفة إحنا رايحين فين."
      },
      {
        "speaker": "Anas",
        "text": "المرة دي هديكي تلميح بجد."
      },
      {
        "speaker": "Sama",
        "text": "قول."
      },
      {
        "speaker": "Anas",
        "text": "مكان فيه هوا حلو... وصوت مريح... ومنظره ميتملش."
      },
      {
        "speaker": "Sama",
        "text": "البحر؟!"
      },
      {
        "speaker": "Anas",
        "text": "عرفتيها بسرعة أوي!"
      },
      {
        "speaker": "Sama",
        "text": "يلاااا!"
      },
      {
        "id": "scene_08_leave_cafe_1",
        "options": [
          {
            "id": "scene_08_leave_cafe_1_A",
            "label": "نمشي ماسكين إيد بعض",
            "motion": "walkHands",
            "lines": [
              {
                "speaker": "Anas",
                "text": "أهو كده الطريق هيبقى حلو."
              }
            ]
          },
          {
            "id": "scene_08_leave_cafe_1_B",
            "label": "نجري شوية من الحماس",
            "motion": "jog",
            "lines": [
              {
                "speaker": "Anas",
                "text": "استني يا بنتي، البحر مش هيطير!"
              },
              {
                "speaker": "Sama",
                "text": "ههههه يلا بسرعة."
              }
            ]
          }
        ],
        "prompt": "نروح البحر إزاي؟"
      }
    ]
  },
  {
    "id": "scene_09_beach_arrival",
    "chapter": 3,
    "place": "sea",
    "steps": [
      {
        "speaker": "Sama",
        "text": "واااو... البحر!"
      },
      {
        "speaker": "Anas",
        "text": "كنت عارف إنه هيعجبك."
      },
      {
        "speaker": "Sama",
        "text": "المنظر حلو أوي."
      },
      {
        "speaker": "Anas",
        "text": "طب استني لما الشمس تبدأ تغرب."
      },
      {
        "speaker": "Sama",
        "text": "هنفضل هنا للغروب؟"
      },
      {
        "speaker": "Anas",
        "text": "آه، عايز أوريكي حاجة حلوة."
      },
      {
        "motion": "breeze"
      },
      {
        "speaker": "Sama",
        "text": "الجو هنا مريح أوي."
      },
      {
        "speaker": "Anas",
        "text": "خصوصًا وإحنا سوا."
      }
    ]
  },
  {
    "id": "scene_10_beach_walk",
    "chapter": 3,
    "place": "sea",
    "steps": [
      {
        "speaker": "Anas",
        "text": "عارفة أنا بحب إيه في البحر؟"
      },
      {
        "speaker": "Sama",
        "text": "إيه؟"
      },
      {
        "speaker": "Anas",
        "text": "إن الواحد بيقدر ينسى دوشة الدنيا شوية."
      },
      {
        "speaker": "Sama",
        "text": "صح."
      },
      {
        "speaker": "Anas",
        "text": "بس النهارده أحلى حاجة مش البحر."
      },
      {
        "speaker": "Sama",
        "text": "أومال إيه؟"
      },
      {
        "speaker": "Anas",
        "text": "إنك هنا."
      },
      {
        "id": "scene_10_beach_walk_1",
        "options": [
          {
            "id": "scene_10_beach_walk_1_A",
            "label": "أمسك إيده ونكمل المشي ♡",
            "motion": "walkHands",
            "lines": [
              {
                "speaker": "Sama",
                "text": "طب يلا نتمشى شوية كمان."
              },
              {
                "speaker": "Anas",
                "text": "يلا، أنا مش مستعجل."
              }
            ]
          },
          {
            "id": "scene_10_beach_walk_1_B",
            "label": "أجري قدامه وأستناه",
            "motion": "race",
            "lines": [
              {
                "speaker": "Anas",
                "text": "إيه النشاط ده كله؟"
              },
              {
                "speaker": "Sama",
                "text": "ههههه الحقني بقى."
              },
              {
                "speaker": "Anas",
                "text": "جايلك أهو."
              }
            ]
          },
          {
            "id": "scene_10_beach_walk_1_C",
            "label": "نقف نتفرج على البحر",
            "motion": "watch",
            "lines": [
              {
                "speaker": "Sama",
                "text": "بحب المنظر ده."
              },
              {
                "speaker": "Anas",
                "text": "وأنا مبسوط إني بشوفه معاكي."
              }
            ]
          }
        ],
        "prompt": "نقضي اللحظة دي إزاي؟"
      },
      {
        "speaker": "Sama",
        "text": "الشمس بدأت تنزل."
      },
      {
        "speaker": "Anas",
        "text": "تعالي نقعد في مكان أحلى."
      }
    ]
  },
  {
    "id": "scene_11_sunset",
    "chapter": 3,
    "place": "sunset",
    "steps": [
      {
        "speaker": "Sama",
        "text": "ياااه... الغروب تحفة."
      },
      {
        "speaker": "Anas",
        "text": "كنت مستني اللحظة دي."
      },
      {
        "speaker": "Sama",
        "text": "ليه؟"
      },
      {
        "speaker": "Anas",
        "text": "عشان كنت عايز نقف هنا سوا."
      },
      {
        "speaker": "Sama",
        "text": "أنا مبسوطة أوي النهارده."
      },
      {
        "speaker": "Anas",
        "text": "وأنا كمان... أكتر مما تتخيلي."
      },
      {
        "speaker": "Anas",
        "text": "طب قوليلي..."
      },
      {
        "speaker": "Anas",
        "text": "نخلي اللحظة دي ذكرى إزاي؟"
      },
      {
        "id": "scene_11_sunset_1",
        "options": [
          {
            "id": "scene_11_sunset_1_A",
            "label": "أحضنه ♡",
            "motion": "longHug",
            "lines": [
              {
                "speaker": "Sama",
                "text": "مبسوطة إننا هنا سوا."
              },
              {
                "speaker": "Anas",
                "text": "وأنا مبسوط إنك معايا."
              }
            ]
          },
          {
            "id": "scene_11_sunset_1_B",
            "label": "أمسك إيده ونتفرج على الغروب",
            "motion": "sunHands",
            "lines": [
              {
                "speaker": "Sama",
                "text": "نفسي اللحظة دي تطول."
              },
              {
                "speaker": "Anas",
                "text": "خليها من الذكريات الحلوة عندنا."
              }
            ]
          },
          {
            "id": "scene_11_sunset_1_C",
            "label": "أبعتله قلب وأضحك",
            "motion": "sendHeart",
            "lines": [
              {
                "speaker": "Anas",
                "text": "إيه ده؟ هدية تانية؟"
              },
              {
                "speaker": "Sama",
                "text": "آه، مخصوص ليك."
              },
              {
                "speaker": "Anas",
                "text": "طب ده هحتفظ بيه."
              }
            ]
          }
        ],
        "prompt": "اختاري لحظتنا عند الغروب ♡"
      },
      {
        "speaker": "Anas",
        "text": "عارفة إيه أحلى حاجة في اليوم؟"
      },
      {
        "speaker": "Sama",
        "text": "إيه؟"
      },
      {
        "speaker": "Anas",
        "text": "إن كل لحظة عادية بقت مميزة عشان قضيناها سوا."
      },
      {
        "speaker": "Sama",
        "text": "كلامك حلو النهارده."
      },
      {
        "speaker": "Anas",
        "text": "بس النهارده؟"
      },
      {
        "speaker": "Sama",
        "text": "ههههه خلاص، كل يوم."
      },
      {
        "motion": "bench"
      },
      {
        "speaker": "Sama",
        "text": "الدنيا بدأت تليل."
      },
      {
        "speaker": "Anas",
        "text": "تعالي نرجع ونكمل آخر جزء من يومنا."
      }
    ]
  },
  {
    "id": "scene_12_return_home",
    "chapter": 4,
    "place": "evening",
    "steps": [
      {
        "speaker": "Sama",
        "text": "أنا مش مصدقة إن اليوم قرب يخلص."
      },
      {
        "speaker": "Anas",
        "text": "استني، لسه مخلصش."
      },
      {
        "speaker": "Sama",
        "text": "لسه فيه مفاجأة؟"
      },
      {
        "speaker": "Anas",
        "text": "حاجة بسيطة... بس كيوت."
      },
      {
        "speaker": "Sama",
        "text": "أنا بقيت خايفة من مفاجآتك."
      },
      {
        "speaker": "Anas",
        "text": "ههههه ليه بس؟"
      },
      {
        "speaker": "Sama",
        "text": "عشان كل شوية بتطلعلي بحاجة."
      },
      {
        "speaker": "Anas",
        "text": "طب آخر واحدة، وعد."
      },
      {
        "id": "scene_12_return_home_1",
        "options": [
          {
            "id": "scene_12_return_home_1_A",
            "label": "أمسك إيده",
            "motion": "walkHands",
            "lines": [
              {
                "speaker": "Anas",
                "text": "إحنا كده تقريبًا وصلنا."
              }
            ]
          },
          {
            "id": "scene_12_return_home_1_B",
            "label": "أمشي جنبه وأهزر معاه",
            "motion": "walkLaugh",
            "lines": [
              {
                "speaker": "Sama",
                "text": "آخر مفاجأة بجد؟"
              },
              {
                "speaker": "Anas",
                "text": "بجد... تقريبًا."
              },
              {
                "speaker": "Sama",
                "text": "أنس!"
              },
              {
                "speaker": "Anas",
                "text": "ههههه خلاص خلاص."
              }
            ]
          }
        ],
        "prompt": "نكمل الطريق إزاي؟"
      },
      {
        "motion": "houseReveal"
      },
      {
        "speaker": "Sama",
        "text": "إيه البيت الكيوت ده؟"
      },
      {
        "speaker": "Anas",
        "text": "تعالي أوريكي."
      }
    ]
  },
  {
    "id": "scene_13_living_room",
    "chapter": 4,
    "place": "living",
    "steps": [
      {
        "speaker": "Sama",
        "text": "الأوضة دي كيوت أوي!"
      },
      {
        "speaker": "Anas",
        "text": "عارف إنها هتعجبك."
      },
      {
        "speaker": "Sama",
        "text": "بحب الإضاءة دي."
      },
      {
        "speaker": "Anas",
        "text": "طب تعالي نقعد شوية."
      },
      {
        "motion": "sofa"
      },
      {
        "speaker": "Anas",
        "text": "تعبتي من المشي؟"
      },
      {
        "speaker": "Sama",
        "text": "شوية بس."
      },
      {
        "speaker": "Anas",
        "text": "طب نرتاح هنا."
      },
      {
        "id": "scene_13_living_room_1",
        "options": [
          {
            "id": "scene_13_living_room_1_A",
            "label": "أقعد جنبه وأمسك إيده",
            "motion": "sitHands",
            "lines": [
              {
                "speaker": "Sama",
                "text": "كده أحسن."
              },
              {
                "speaker": "Anas",
                "text": "أهو ارتحنا أخيرًا."
              }
            ]
          },
          {
            "id": "scene_13_living_room_1_B",
            "label": "أسند على كتفه ♡",
            "motion": "lean",
            "lines": [
              {
                "speaker": "Anas",
                "text": "مرتاحه كده؟"
              },
              {
                "speaker": "Sama",
                "text": "آه."
              },
              {
                "speaker": "Anas",
                "text": "طب خليكي براحتك."
              }
            ]
          },
          {
            "id": "scene_13_living_room_1_C",
            "label": "نقعد ونضحك على اللي حصل النهارده",
            "motion": "sitLaugh",
            "lines": [
              {
                "speaker": "Sama",
                "text": "فاكر لما كنت بتجري ورايا؟"
              },
              {
                "speaker": "Anas",
                "text": "آه، وإنتِ كنتِ فاكرة إني مش هلحقك."
              },
              {
                "speaker": "Sama",
                "text": "ههههه."
              }
            ]
          }
        ],
        "prompt": "نقعد إزاي؟"
      },
      {
        "speaker": "Anas",
        "text": "اليوم كان مليان حاجات حلوة."
      },
      {
        "speaker": "Sama",
        "text": "أكتر حاجة حبيتها إننا كنا سوا."
      },
      {
        "speaker": "Anas",
        "text": "وده عندي أهم من أي مكان رحناه."
      }
    ]
  },
  {
    "id": "scene_14_bedroom",
    "chapter": 4,
    "place": "bedroom",
    "steps": [
      {
        "speaker": "Sama",
        "text": "ياااه، الأوضة دي كيوت أوي!"
      },
      {
        "speaker": "Anas",
        "text": "استني بس، شوفي النور."
      },
      {
        "motion": "lights"
      },
      {
        "speaker": "Sama",
        "text": "واااو!"
      },
      {
        "speaker": "Anas",
        "text": "عجبتك؟"
      },
      {
        "speaker": "Sama",
        "text": "جدااا."
      },
      {
        "speaker": "Anas",
        "text": "كنت عايز آخر اليوم يبقى هادي وجميل."
      },
      {
        "speaker": "Sama",
        "text": "هو فعلًا جميل."
      },
      {
        "motion": "bedSit"
      },
      {
        "speaker": "Anas",
        "text": "طب عندي سؤال أخير."
      },
      {
        "speaker": "Sama",
        "text": "قول."
      },
      {
        "speaker": "Anas",
        "text": "إيه أكتر لحظة حبيتيها النهارده؟"
      },
      {
        "id": "scene_14_bedroom_1",
        "options": [
          {
            "id": "scene_14_bedroom_1_A",
            "label": "أول ما شوفتك ♡",
            "motion": "first",
            "lines": [
              {
                "speaker": "Sama",
                "text": "أول ما شوفتك."
              },
              {
                "speaker": "Anas",
                "text": "طب كده بداية اليوم كسبت."
              }
            ]
          },
          {
            "id": "scene_14_bedroom_1_B",
            "label": "لما كنا عند البحر",
            "motion": "bubble",
            "lines": [
              {
                "speaker": "Sama",
                "text": "لما كنا قاعدين عند البحر."
              },
              {
                "speaker": "Anas",
                "text": "أنا كمان حبيت اللحظة دي أوي."
              }
            ]
          },
          {
            "id": "scene_14_bedroom_1_C",
            "label": "كل اليوم",
            "motion": "celebrate",
            "lines": [
              {
                "speaker": "Sama",
                "text": "كل اليوم كان حلو."
              },
              {
                "speaker": "Anas",
                "text": "طب دي أحلى إجابة ممكن أسمعها."
              }
            ]
          }
        ],
        "prompt": "إيه أحلى لحظة في يومنا؟"
      },
      {
        "speaker": "Anas",
        "text": "عارفة يا سما؟"
      },
      {
        "speaker": "Sama",
        "text": "إيه؟"
      },
      {
        "speaker": "Anas",
        "text": "مش مهم عندي اليوم كان طويل ولا قصير."
      },
      {
        "speaker": "Anas",
        "text": "المهم إنه كان فيه ضحك وذكريات حلوة معاكي."
      },
      {
        "speaker": "Sama",
        "text": "وأنا اتبسطت أوي."
      },
      {
        "speaker": "Anas",
        "text": "طب نختم اليوم بإيه؟"
      },
      {
        "id": "scene_14_bedroom_4",
        "options": [
          {
            "id": "scene_14_bedroom_4_A",
            "label": "حضن صغير",
            "motion": "bedHug",
            "lines": [
              {
                "speaker": "Anas",
                "text": "تصبحي على خير يا سما."
              },
              {
                "speaker": "Sama",
                "text": "وإنت من أهله."
              }
            ]
          },
          {
            "id": "scene_14_bedroom_4_B",
            "label": "أسند على كتفه ونتفرج على النجوم",
            "motion": "stars",
            "lines": [
              {
                "speaker": "Anas",
                "text": "شايفة النجوم؟"
              },
              {
                "speaker": "Sama",
                "text": "آه."
              },
              {
                "speaker": "Anas",
                "text": "خلي الليلة دي ذكرى حلوة."
              }
            ]
          },
          {
            "id": "scene_14_bedroom_4_C",
            "label": "نضحك ونقول لبعض تصبح على خير",
            "motion": "wave",
            "lines": [
              {
                "speaker": "Sama",
                "text": "تصبح على خير يا أنس."
              },
              {
                "speaker": "Anas",
                "text": "وإنتِ من أهله يا سما."
              }
            ]
          }
        ],
        "prompt": "اختاري آخر لحظة ♡"
      }
    ]
  },
  {
    "id": "scene_15_ending",
    "chapter": 4,
    "place": "bedroom",
    "steps": [
      {
        "speaker": "",
        "text": "كان يوم بسيط..."
      },
      {
        "speaker": "",
        "text": "مش لازم يكون فيه حاجات كبيرة عشان يبقى مميز."
      },
      {
        "speaker": "",
        "text": "كفاية ضحكة..."
      },
      {
        "speaker": "",
        "text": "ومشوار صغير..."
      },
      {
        "speaker": "",
        "text": "ولحظات حلوة بنفتكرها."
      },
      {
        "speaker": "",
        "text": "وأحلى حاجة في اليوم كله..."
      },
      {
        "speaker": "",
        "text": "إننا قضيناه سوا."
      }
    ]
  }
];

return { scenes };
})();
units["src/art.js"] = (()=>{
const W=480,H=270;
const palettes={
 dawn:['#5d5281','#9574a4','#e599a8','#ffce9f','#a582a1','#cfa4a4'],
 street:['#79adc6','#adcadd','#e5d7d3','#fff0c1','#a89bad','#ddaf95'],
 cafeOut:['#83afc0','#b6cbd0','#efdbc6','#ffe3b7','#b7a5ae','#d9ac91'],
 sea:['#518db2','#86b8cc','#c9ddda','#fff0c7','#7199ab','#e5bd93'],
 sunset:['#47517d','#936b98','#e1859e','#ffbb88','#80698d','#bf8e97'],
 evening:['#332f54','#52466f','#816b8a','#d2979b','#615978','#8e7384']
};
const noise=n=>{const a=Math.sin(n*159.37+2.72)*43758.5453;return a-Math.floor(a)};
function art(ctx){
 const box=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)};
 const poly=(pts,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(...pts[0].map(Math.round));for(const p of pts.slice(1))ctx.lineTo(...p.map(Math.round));ctx.closePath();ctx.fill()};
 const oval=(x,y,rx,ry,c)=>{for(let j=-ry;j<=ry;j++){const a=Math.floor(rx*Math.sqrt(1-(j/(ry+.3))**2));box(x-a,y+j,a*2+1,1,c)}};
 const texture=(n,x,y,w,h,cs,seed=0)=>{for(let i=0;i<n;i++){const k=i+seed;box(x+noise(k)*w,y+noise(k+800)*h,1+Math.floor(noise(k+44)*5),1,cs[i%cs.length])}};
 function glow(x,y,rx,ry,color){
  for(const layer of [1,.74,.51,.29])oval(x,y,Math.round(rx*layer),Math.round(ry*layer),color);
 }
 function cloud(x,y,s,c,d){
  const shape=[[0,5,12,2],[7,2,24,5],[14,-1,22,8],[22,-5,16,10],[29,-8,13,13],[38,-4,17,12],[50,0,17,7],[61,4,16,3],[13,7,51,3],[27,10,35,2]];
  for(const [a,b,w,h] of shape)box(x+a*s,y+b*s,Math.max(1,Math.round(w*s)),Math.max(1,Math.round(h*s)),c);
  for(const [a,b,w] of [[10,7,23],[29,10,34],[37,7,32],[50,5,23],[4,13,24],[62,11,19]])box(x+a*s,y+b*s,Math.round(w*s),Math.max(1,Math.round(s)),d);
 }
 function stars(x,y,w,h,t,n=38){
  for(let i=0;i<n;i++){const a=x+noise(i+72)*w,b=y+noise(i+144)*h;box(a,b,1+(i%7===0),1+(i%7===0),Math.sin(t*1.5+i)>.2?'#ffe0b2':'#a297bc');if(i%11===0){box(a-2,b+1,6,1,'#d7b5bc');box(a+1,b-2,1,6,'#d7b5bc')}}
 }
 function birds(t,cam,color){
  for(let i=0;i<5;i++){
   const x=(450-t*13+i*23+960)%520-cam*.17,y=71+i*4+Math.sin(t+i)*6;
   const wing=Math.sin(t*6+i)>0?1:-1;
   box(x,y,2,1,color);box(x-2,y-wing,2,1,color);box(x+2,y-wing,2,1,color);
   box(x-3,y-wing*2,1,1,color);box(x+4,y-wing*2,1,1,color);
  }
 }
 function sky(place,t,cam, dusk=0){
  const p=palettes[place];for(let y=0;y<160;y+=3){const ratio=y/159*(p.length-3), i=Math.min(2,Math.floor(ratio));const a=p[i],b=p[i+1],f=ratio-i;const rgb=[1,3,5].map(j=>Math.round(parseInt(a.slice(j,j+2),16)*(1-f)+parseInt(b.slice(j,j+2),16)*f));box(0,y,W,3,'rgb('+rgb.join(',')+')')}
  const night=place==='evening', sunset=place==='sunset';
  if(night||dusk>.18){ctx.save();ctx.globalAlpha*=night?1:dusk;stars(3,5,474,106,t);ctx.restore()}
  const x=sunset?317:night?372:place==='dawn'?152:385,y=sunset?111+dusk*29:night?42:place==='dawn'?66:38;
  glow(x,y,sunset?104:65,sunset?66:48,night?'#c5b7f209':'#ffce9420');
  oval(x,y,sunset?39:night?12:24,sunset?39:night?12:24,night?'#eee0d0':sunset?'#ffd59e':'#ffebbf');
  if(sunset)for(let i=0;i<6;i++)box(x-36+i*2,y+13+i*3,72-i*4,1,'#f59e7d55');
  if(night)oval(x+5,y-4,10,10,'#494164');
  for(let i=0;i<9;i++){const cx=((i*109+t*(1+i%2)-cam*.14)%680+680)%680-100;cloud(cx,24+(i*27)%95,.43+noise(i)*1.22,night?'#6d5c84':sunset?(i%2?'#b877a0':'#e29bad'):'#f9e4d8',night?'#877197':sunset?'#f6adaf':'#eec6c2')}
  if(sunset||place==='sea')for(let i=0;i<12;i++)box(i*47-cam*.06,121+(i*7)%14,14+i%4*8,1,sunset?'#ffce9a5c':'#fff2d57c');
 }
 function skyline(p,cam){
  for(let i=-2;i<27;i++){let x=i*26-Math.round(cam*.32),h=16+noise(i+38)*35,y=153-h;
   box(x,y,23,h+8,p[4]);poly([[x-2,y+2],[x+9,y-7],[x+24,y+2]],p[4]);
   for(let j=0;j<3;j++)box(x+4+j*6,y+9,2,4,p[3]);
  }
 }
 function flowers(x,y,w,seed,t){
  for(let i=0;i<w/4;i++){const a=x+i*4,b=y-3-Math.round(noise(i+seed)*10), dx=Math.round(Math.sin(t*2+i)*1.2);
   box(a,b,1,y-b,'#708376');box(a-2,b+3,3,1,'#9da279');box(a+dx-1,b-1,3,3,['#ec9aae','#ffcaac','#d382a5','#f3c7bf'][i%4]);box(a+dx,b,1,1,'#ffe3a7');
  }
 }
 function tree(x,y,seed,t){
  oval(x+4,y+1,24,4,'#714a5a36');
  poly([[x-11,y],[x-6,y-18],[x-5,y-50],[x-13,y-72],[x-8,y-86],[x+4,y-59],[x+10,y-84],[x+15,y-78],[x+7,y-46],[x+5,y-14],[x+13,y]],'#734f5b');
  poly([[x-3,y-4],[x-1,y-28],[x-3,y-49],[x-9,y-72],[x-4,y-70],[x+3,y-48],[x+3,y-15],[x+6,y-3]],'#a87772');
  box(x-3,y-30,1,16,'#c59583');
  poly([[x-28,y-79],[x-7,y-53],[x+2,y-52],[x-19,y-83]],'#93636c');
  const canopy=['#9d647e','#b97190','#d4859e','#e69baa','#f4b9bd','#ffd1c5'];
  for(let i=0;i<27;i++){
   const a=x+(noise(seed+i)-.5)*86,b=y-63-noise(seed+i+95)*62;
   oval(a,b,10+i%9,8+i%7,canopy[i%5]);
   oval(a-2,b-3,6+i%5,4+i%5,canopy[1+i%5]);
   for(let j=0;j<5;j++){const u=a+(noise(seed+i*4+j)-.5)*20,v=b+(noise(j+i*8)-.6)*13;box(u,v,j%2+1,1,canopy[3+j%3])}
  }
  for(let i=0;i<5;i++){let a=x+Math.sin(t*.55+i)*35,b=y-90+(t*5+i*13)%80;box(a,b,2,1,'#f2a8b7')}
 }
 function lamp(x,y,lit){
  if(lit){glow(x,y-94,36,38,'#ffb97818');oval(x,y-1,25,4,'#ffd89f37')}
  box(x-5,y-3,11,4,'#4d4355');box(x-2,y-90,4,90,'#514452');box(x,y-77,1,72,'#a07b7a');
  poly([[x-9,y-101],[x,y-110],[x+9,y-101]],'#4a3b50');box(x-7,y-101,15,13,'#56465a');box(x-5,y-99,11,9,lit?'#ffe0a1':'#f0c3a7');box(x,y-100,1,12,'#77565d');
 }
 function windowAt(x,y,w,h,night){
  box(x-3,y-3,w+6,h+7,'#775768');box(x,y,w,h,night?'#f6bd87':'#aec4c6');box(x+2,y+2,w-4,h-4,night?'#fbd8a0':'#bfd7d5');
  poly([[x+3,y+4],[x+10,y+4],[x+w-3,y+h-7],[x+w-3,y+h-3]],night?'#ffe6a8':'#e0e6da');
  box(x+w/2-1,y,2,h,'#906c76');box(x,y+h/2, w,2,'#906c76');box(x-5,y+h+1,w+10,3,'#e6b5a5');
 }
 function door(x,y,open=0){
  box(x-4,y-76,45,77,'#805d6e');box(x,y-72,37,72,'#4d384d');
  const w=37-Math.floor(open*32);
  box(x,y-72,w,72,'#a87c84');box(x+2,y-69,Math.max(1,w-4),66,'#bd9290');
  if(w>13){box(x+5,y-64,w-10,23,'#775969');box(x+7,y-62,w-14,19,'#edbc91');box(x+w-7,y-31,3,3,'#ffda9a')}
 }
 function facade(x,y,w,h,i,night,shop,open){
  const cs=['#cb9499','#e9c3a9','#bca4b6','#9eafa9','#dea894'];
  box(x,y,w,h,cs[i%cs.length]);box(x+w-5,y,5,h,'#9e7b8b');box(x-5,y-4,w+10,6,'#9f7280');box(x-3,y+2,w+6,3,'#f5c1ac');
  poly([[x-5,y-4],[x+w+4,y-4],[x+w-8,y-18-i*2],[x+9,y-18-i*2]],['#875b71','#9e6b77','#816880','#738785','#ac7581'][i]);
  for(let j=7;j<w-2;j+=9){box(x+j,y-13,6,1,'#eab4aa65');box(x+j+3,y-8,7,1,'#593c5850')}
  box(x+3,y+8,2,h-9,'#ffe0bc5e');box(x+3,y+h-5,w-11,4,'#78566542');
  for(let j=14;j<h-3;j+=13)box(x+2,y+j,w-9,1,'#fff3d22a');
  texture(29,x+4,y+8,w-12,h-12,['#9b657f42','#fff0c179','#7f596c30'],i*19);
  if(shop){
   windowAt(x+14,y+47,48,31,true);windowAt(x+w-68,y+48,49,31,true);
   glow(x+174,y+66,29,21,'#ffd59316');
   door(x+70,y+h,open);box(x+58,y+7,77,18,'#724e60');box(x+60,y+9,73,14,'#543b50');
   ctx.fillStyle='#ffe3bd';ctx.font='bold 9px monospace';ctx.fillText('PETIT CAFE',x+69,y+20);
   for(let k=0;k<Math.floor((w-10)/8);k++){
    const a=x+5+k*8;poly([[a+4,y+30],[a+11,y+30],[a+8,y+43],[a,y+43]],k%2?'#fae0c8':'#bd718c');
    box(a,y+43,8,4,k%2?'#e6af9f':'#a35c78');box(a+1,y+47,6,2,k%2?'#e6af9f':'#a35c78');
   }
   for(let j=0;j<5;j++){oval(x+155+j*9,y+72,3,2,'#ae765f');box(x+154+j*9,y+70,3,1,'#fff0bf')}
   box(x+137,y+56,4,8,'#6e4a62');box(x+134,y+57,10,5,'#94758c');
   flowers(x+13,y+83,46,7,0);box(x+11,y+82,50,5,'#947182');
  }else{
   for(let j=0;j<Math.floor(w/36);j++){windowAt(x+11+j*34,y+15,19,25,night);flowers(x+10+j*34,y+47,20,j+8,0);box(x+9+j*34,y+46,23,4,'#9a6f7a')}
   if(w>55)door(x+w/2-16,y+h,open);
  }
 }
 function bench(x,y,w=82){
  box(x-4,y-20,w+8,5,'#88596a');box(x-4,y-13,w+8,5,'#aa7072');box(x,y-25,3,30,'#644b5c');box(x+w-3,y-25,3,30,'#644b5c');box(x-6,y-4,w+12,5,'#cb937e');box(x-4,y+1,w+8,3,'#7f5966');box(x+2,y+4,4,12,'#604859');box(x+w-6,y+4,4,12,'#604859');
 }
 function street(place,t,cam,state){
  const p=palettes[place],night=place==='evening';sky(place,t,cam);skyline(p,cam);
  if(place==='street')birds(t,cam,'#7f8298');
  box(0,148,W,62,night?'#716178':'#c3a3a4');
  if(place!=='dawn'){
   if(place==='cafeOut'){facade(120-cam,90,216,102,1,night,true,state.door);facade(348-cam,109,103,83,3,night,false,0)}
   else for(let i=-1;i<9;i++){const x=i*95-55-cam;const house=night&&i===3;facade(x,103+(i%3)*8,house?112:88,89-(i%3)*8,((i+5)%5),night||house,false,house?state.door:0)}
  }
  box(0,192,W,9,night?'#93798c':'#e6c0ac');box(0,201,W,31,p[5]);box(0,232,W,3,night?'#635567':'#b89494');box(0,235,W,35,night?'#544d64':'#a78995');
  for(let y=206;y<232;y+=8)for(let x=-42;x<W;x+=36){const a=x-((cam+(y%3)*13)%36);box(a,y,29,1,'#f6d0b36b');box(a+28,y+1,1,5,'#7e596c35')}
  texture(134,0,202,W,29,['#efd0ac62','#a7777040','#fff1c552'],89);
  texture(135,0,237,W,32,night?['#695b70','#61556a']:['#b899a1','#9b818f'],8);
  box(0,235,W,2,'#4f3d5460');box(0,243,W,1,'#efc6bb38');
  if(place==='dawn'){tree(55-cam*.4,212,81,t);lamp(371-cam,217,true);bench(34-cam,207,64)}
  else{
   if(place==='street'){tree(51-cam,210,200,t);tree(360-cam,209,380,t);bench(340-cam,207);if(state.scene===3){for(let y=136;y<186;y+=12)flowers(292-cam,y,95,y,t)}}
   lamp((night?306:410)-cam,215,night);lamp(104-cam,217,night);
   for(let i=0;i<4;i++){const x=40+i*122-cam;flowers(x,199,27,i+8,t);box(x-2,198,32,5,'#956b77')}
  }
 }
 function shore(place,t,cam,state){
  const dusk=state.dusk||0,sunset=place==='sunset';sky(place,t,cam,dusk);
  if(!sunset)birds(t,cam,'#6a829a');
  box(0,137,W,3,sunset?'#ffc39e':'#e5e3c9');
  const bands=sunset?['#775b83','#926984','#ae7a89','#be8b92','#d09a9b']:['#4e84a1','#5895ad','#60a3b4','#6cb2ba','#83c1c1'];
  for(let i=0;i<bands.length;i++)box(0,140+i*12,W,12,bands[i]);
  if(!sunset)poly([[11,138],[22,134],[35,135],[54,130],[68,130],[82,135],[114,138]],'#8da9ad');
  for(let i=0;i<15;i++){
   const y=141+i*4;
   for(let j=0;j<15;j++){
    const a=((noise(i*15+j)*520+t*(j%2?5:-2)-cam*.25)%520+520)%520-20;
    const width=3+noise(i+j+18)*(12+i*.9);
    box(a,y+(j%3===1),width,1,sunset?(j%4?'#f7aea064':'#ffd3ab8a'):(j%4?'#caebe085':'#e1f0d3b6'));
    if(j%3===1)box(a+width*.3,y+2,width*.6,1,sunset?'#684f786f':'#508fa888');
   }
  }
  for(let i=0;i<40;i++){
   const y=140+i*1.22, center=sunset?318:385, a=center+(noise(i+54)-.5)*(i*2.1+12)+Math.sin(t*1.7+i)*6;
   const width=2+noise(i+26)*(9+i*.55);
   box(a-width/2,y,width,1,sunset?(i%3?'#f9ae91':'#ffdc9c'):(i%3?'#d6e5bb83':'#fff1c0b0'));
  }
  const wave=x=>188+Math.sin(t*1.35+x*.023)*2.7+Math.sin(x*.055-t*.85)*1.5;
  const shorePoints=Array.from({length:25},(_,i)=>[i*20,wave(i*20)]);
  poly([...shorePoints,[480,270],[0,270]],sunset?'#aa7e8e':'#c49a82');
  poly([...shorePoints.map(([x,y])=>[x,y+10]),[480,270],[0,270]],sunset?'#c3919b':'#e9bf97');
  for(let x=0;x<W;x+=4){
   const y=wave(x);
   box(x,y-1,4,2,sunset?'#eec0b3':'#edf0d0');
   if(Math.sin(x*.08+t*2)>.15)box(x,y+2,3,1,sunset?'#ffd8ba':'#fff0d4');
   if(Math.cos(x*.13-t*2)>.65)box(x,y+5,2,1,sunset?'#f6c8b2':'#f7dfb7');
  }
  texture(310,0,199,W,68,sunset?['#ae8090','#ca9aa0','#d3a4a2']:['#d3a982','#edcba6','#f4d6af'],90);
  if(state.scene===8){box(0,182,W,3,'#886c77');box(0,196,W,2,'#a88487');for(let x=-cam%57;x<W;x+=57)box(x,182,3,22,'#886c77')}
  for(let i=0;i<12;i++){
   const x=(i*83+40-cam)%540,y=207+noise(i+77)*50,scale=2+i%4;
   oval(x+2,y+1,scale+3,2,'#89677948');
   if(i%3===0){
    poly([[x-scale,y],[x-scale+2,y-4],[x+scale-1,y-5],[x+scale+2,y-1],[x+scale,y+1]],sunset?'#8c6e87':'#a78e90');
    box(x-scale+2,y-4,5,1,sunset?'#c9a5a7':'#e0b9a3');
   }else{
    oval(x,y,scale,2,'#b88a8a');box(x-2,y-2,4,1,'#ffe1bc');box(x-1,y-1,1,1,'#f7d2ad');box(x+1,y-1,1,1,'#f7d2ad');
   }
  }
  for(const x of [28,51,426,464]){
   const a=x-cam*.72,y=258+(x%7);
   for(let j=0;j<6;j++)poly([[a,y],[a+(j-3)*4+Math.sin(t*1.9+j)*2,y-12-j%3*4],[a+(j-3)*4+3,y-9-j%3*4],[a+3,y]],sunset?'#76677e':'#788479');
  }
  if(sunset){
   for(const p of state.people||[])poly([[p.x-cam-8,222],[p.x-cam+9,222],[p.x-cam-43,246],[p.x-cam-65,247]],'#68466545');
   if(!state.hideBench)bench(202-cam,214,68);
  }
 }
 function plant(x,y,t){
  box(x-9,y-11,17,11,'#a46777');box(x-10,y-13,19,3,'#dc9e8a');
  box(x-7,y-10,3,8,'#c18485');box(x+4,y-10,2,8,'#8f596d');
  for(let i=0;i<7;i++){
   const a=x+(i-3)*4+Math.sin(t*1.4+i)*1.4,b=y-22-noise(i+10)*17;
   poly([[x,y-10],[a-3,b+6],[a-2,b+1],[a,b],[a+4,b+3],[x+2,y-10]],['#637568','#829474','#a0a97e'][i%3]);
   box(a-1,b+3,4,1,'#c3b98b');
  }
 }
 function picture(x,y,w,h,kind){
  box(x+2,y+3,w,h,'#7650655a');box(x,y,w,h,'#94707c');box(x+2,y+2,w-4,h-4,'#e9c2af');
  box(x+4,y+4,w-8,h-8,kind?'#e4aca7':'#9d9bb6');
  if(kind){pixelHeart(x+w/2-4,y+h/2-3,1,'#b77a91')}
  else{
   oval(x+w-11,y+10,4,4,'#f7d4a6');
   poly([[x+4,y+h-5],[x+11,y+13],[x+20,y+h-6],[x+w-4,y+10],[x+w-4,y+h-4]],'#777993');
  }
 }
 function curtain(x,y,mirror,night){
  ctx.save();ctx.translate(x,y);ctx.scale(mirror,1);
  const base=night?'#9b7595':'#d69c92', highlight=night?'#c69db4':'#e9bab0';
  poly([[0,0],[24,0],[20,14],[13,32],[8,38],[13,46],[17,64],[19,78],[-3,78],[-3,3]],base);
  poly([[4,1],[9,1],[9,23],[6,39],[10,49],[13,74],[8,75],[3,50],[2,39]],highlight);
  box(-3,37,13,3,'#efc78f');box(8,40,2,5,'#bd8b77');
  ctx.restore();
 }
 function room(place,t,cam,state){
  const cafe=place==='cafe', bed=place==='bedroom', light=state.light??1;
  box(0,0,W,196,cafe?'#b98584':bed?'#c49bae':'#d09b95');
  box(0,0,W,16,'#875f7955');box(0,16,W,2,'#f6c8b1a8');box(0,19,W,3,'#905f7454');
  for(let x=-cam%26;x<W;x+=26){
   box(x,22,1,145,'#f8c5ae63');box(x+2,22,1,145,'#9e6d8750');
   for(let y=34;y<165;y+=24){box(x+13,y,1,4,'#ffe1ba40');box(x+12,y+1,3,2,'#ffe1ba40')}
  }
  box(0,165,W,29,cafe?'#805765':bed?'#98758c':'#a37281');box(0,164,W,3,'#ebbb9d');box(0,191,W,4,'#674d62');box(0,195,W,75,cafe?'#9d7173':'#a57882');
  for(let x=-cam%42;x<W;x+=42){box(x+4,171,34,15,'#653f573f');box(x+5,172,32,12,'#d5a09361')}
  for(let y=203;y<270;y+=12){box(0,y,W,1,'#684c5d');box(0,y+1,W,1,'#dfad9266');for(let x=-(y%20)*4;x<W;x+=60)box(x,y,1,12,'#7e596a')}
  texture(140,0,198,W,72,['#bd8e88','#c4948c','#9b727b'],69);
  const d=31-cam;door(d,193,state.door);
  const wx=(cafe?190:bed?309:137)-cam, wy=51;
  box(wx-7,wy-7,113,86,'#79576e');box(wx,wy,99,72,cafe?'#a6c5cf':'#514b77');
  if(cafe){
   cloud(wx+6+(t%8),wy+20,.7,'#ece1da','#e0c8bf');box(wx,wy+62,99,10,'#b7a3a5');
   for(let i=0;i<6;i++){const x=wx+3+i*16,y=wy+47+(i%3)*4;box(x,y,15,72+wy-y,'#9a889e');box(x+4,y+4,3,5,'#dec2aa')}
  }else{
   box(wx,wy+52,99,20,'#645780');glow(wx+69,wy+23,25,21,'#e9c5cd16');
   stars(wx+3,wy+4,93,64,t,24);oval(wx+68,wy+23,11,11,'#f7dcb5');oval(wx+72,wy+19,9,9,'#514b77');
  }
  box(wx+47,wy,4,72,'#9a7386');box(wx,wy+41,99,3,'#9a7386');box(wx-10,wy+73,119,4,'#e8b2a1');
  curtain(wx-4,wy-2,1,!cafe);curtain(wx+103,wy-2,-1,!cafe);
  box(wx-9,wy-4,118,2,'#f4caa1');
  if(!cafe){
   for(let i=0;i<27;i++){
    const x=88+i*12-cam,y=28+Math.sin(i*.36)*8;
    const nextY=28+Math.sin((i+1)*.36)*8;
    poly([[x,y],[x+12,nextY],[x+12,nextY+1],[x,y+1]],'#8c667e');
    const bright=Math.sin(t*1.8+i*.9)>.3;
    if(light>.4&&bright)oval(x,y+3,6,5,'#ffda9b38');
    oval(x,y+3,2,2,light>.46?['#ffdf9c','#ffe4b7','#f5c4ce'][i%3]:'#ae8199');
   }
  }
  oval(246-cam,225,109,20,'#62445865');oval(246-cam,224,104,18,cafe?'#794f65':'#ad7b91');oval(246-cam,224,97,16,cafe?'#b88381':'#e1acae');
  oval(246-cam,224,83,12,cafe?'#956675':'#ca8fa4');oval(246-cam,224,75,9,cafe?'#a8757b':'#d79cad');
  for(let i=0;i<18;i++){const x=160+i*10-cam,y=224+7*Math.sin(i*.7);box(x,y,3,1,'#f5ccb388');box(x+1,y-1,1,3,'#efd0bc75')}
  if(cafe){
   picture(90-cam,88,35,31,0);picture(130-cam,96,24,21,1);
   for(const x of [125,239,351]){
    box(x-cam,0,2,49,'#765565');
    poly([[x-14-cam,61],[x+15-cam,61],[x+64-cam,180],[x-60-cam,180]],'#ffd19b1f');
    glow(x-cam,65,31,24,'#ffd19b20');oval(x-cam,56,19,9,'#855862');
    box(x-11-cam,51,20,1,'#cf8d81');box(x-14-cam,58,29,3,'#ffd2a1');box(x-8-cam,60,16,2,'#fff0b4');
   }
   box(355-cam,143,85,46,'#795061');box(360-cam,123,75,24,'#bac5c5');box(363-cam,126,69,17,'#86768c');
   box(364-cam,140,67,2,'#c9947c');
   for(let i=0;i<7;i++){
    const x=368+i*9-cam;oval(x,138,4,3,i%2?'#ce806e':'#dba678');
    box(x-2,135,4,1,i%2?'#f8c5b3':'#f8d5a4');box(x,137,1,1,'#9f6265');
   }
   poly([[366-cam,127],[372-cam,127],[384-cam,140],[379-cam,140]],'#fff6d955');
   box(357-cam,147,81,3,'#bc8a80');
   for(let i=0;i<5;i++){box(361-cam+i*15,153,12,31,'#b17c7955');box(363-cam+i*15,154,1,28,'#d39a8655')}
   bench(166-cam,211,27);bench(281-cam,211,27);
  }else if(bed){
   picture(115-cam,70,29,29,1);picture(153-cam,62,39,35,0);
   box(98-cam,137,64,4,'#9d6b82');box(103-cam,141,2,7,'#79556f');box(154-cam,141,2,7,'#79556f');
   for(let i=0;i<5;i++){box(105+i*7-cam,121+(i%3)*2,5,16-(i%3)*2,['#b87f95','#e2ae99','#9a8daf'][i%3]);box(106+i*7-cam,124+(i%3)*2,3,1,'#f1c7aa')}
   box(177-cam,152,114,51,'#926d88');box(180-cam,155,108,46,'#a37b93');box(172-cam,186,144,39,'#875f77');box(175-cam,182,136,23,'#f2c5c6');box(175-cam,193,136,26,'#b98fad');
   box(173-cam,151,122,4,'#b1839a');box(178-cam,156,3,32,'#ba90a3');box(285-cam,156,3,30,'#825f7e');
   for(let y=197;y<220;y+=5)box(176-cam,y,135,1,'#cd9bb7');
   for(let x=185;x<300;x+=14)for(let y=198;y<218;y+=7){box(x-cam,y,2,2,'#e8bfd0');box(x-2-cam,y+2,1,1,'#e8bfd0');box(x+3-cam,y-1,1,1,'#f4cbd2')}
   box(176-cam,218,134,2,'#845f80');box(178-cam,222,5,6,'#704f70');box(305-cam,222,5,6,'#704f70');
   oval(199-cam,179,18,8,'#f6dad1');box(185-cam,182,25,2,'#d8a8ae');oval(234-cam,181,16,7,'#e4acc0');box(222-cam,184,24,2,'#bc839f');
   oval(273-cam,177,9,8,'#a88379');oval(269-cam,168,4,4,'#a88379');oval(278-cam,168,4,4,'#a88379');oval(273-cam,171,6,5,'#c39a87');box(272-cam,172,3,2,'#6a515e');
   box(270-cam,170,1,1,'#654957');box(276-cam,170,1,1,'#654957');
   if(light<.83)poly([[352-cam,126],[391-cam,126],[443-cam,250],[303-cam,243]],'#d4c6ec19');
  }else{
   picture(274-cam,77,34,33,1);picture(313-cam,61,39,37,0);
   box(179-cam,165,116,42,'#9b6f83');box(183-cam,162,108,34,'#ba8797');box(172-cam,183,130,34,'#875e75');box(184-cam,191,107,22,'#d4a0a7');box(176-cam,211,122,8,'#ab7a89');
   box(187-cam,164,98,2,'#dfabb0');box(230-cam,168,1,22,'#996d84');box(183-cam,203,109,1,'#a87489');
   for(const x of [204,221,246,263])box(x-cam,174,2,2,'#9d7088');
   oval(197-cam,182,12,11,'#e2b3a6');oval(275-cam,181,12,11,'#ca9eb5');
   for(let i=0;i<4;i++)box(189+i*4-cam,178+i*2,3,1,'#f0cfb0');
   box(175-cam,187,9,20,'#bc8898');box(291-cam,187,8,20,'#bc8898');
   box(181-cam,219,6,6,'#6c4c62');box(287-cam,219,6,6,'#6c4c62');
   box(341-cam,134,54,60,'#8b6170');for(let i=0;i<3;i++){box(345-cam,138+i*15,45,12,'#705065');for(let j=0;j<6;j++)box(349+j*6-cam,141+i*15,4,8,['#d4a296','#a186a4','#d1ae90'][j%3])}
  }
  if(!cafe){
   const lx=(bed?338:321)-cam;
   box(lx-12,193,28,27,'#8b616f');box(lx-11,193,25,4,'#cc978d');box(lx-8,202,19,9,'#a6757f');box(lx,206,3,1,'#e9b88c');
   box(lx-2,147,4,47,'#9b646d');box(lx-5,190,10,3,'#b68079');
   if(light>.38)glow(lx,156,48,39,'#ffd29c20');
   poly([[lx-10,142],[lx+10,142],[lx+16,158],[lx-16,158]],light>.5?'#ffdca5':'#be9299');
   box(lx-13,156,26,2,light>.5?'#fff1c0':'#d1a8ab');
  }
  plant(92-cam,201,t);plant(426-cam,206,t);
 }
 function cafeTable(cam,t){
  const x=238-cam;oval(x+2,222,20,3,'#69495b50');box(x-3,183,6,36,'#79545f');box(x-2,187,2,27,'#ba867e');box(x-15,217,30,3,'#694e61');box(x-31,180,62,6,'#9b626f');box(x-32,177,64,4,'#d8a48e');
  for(const a of [x-17,x+17]){
   oval(a,176,7,1,'#f0c9ac');box(a-3,169,7,6,'#ffe0c4');box(a-2,169,5,1,'#a46a65');box(a+4,170,2,3,'#f5ccb5');box(a-2,172,2,2,'#fff0d1');
   for(let i=0;i<4;i++)box(a+Math.sin(t*2.8+i*.7)*2,166-i*3-(t*4%3),1,2,'#fff2dc77');
  }
  oval(x,176,8,1,'#f3ccb3');oval(x,174,5,2,'#b87467');box(x-2,172,4,1,'#f3be8f');box(x+1,174,1,1,'#885664');
 }
 function pixelHeart(x,y,s=1,c='#f6a2bd'){
  for(const [a,b,w] of [[1,0,2],[4,0,2],[0,1,7],[0,2,7],[1,3,5],[2,4,3],[3,5,1]])box(x+a*s,y+b*s,w*s,s,c);
 }
 function world(place,t,cam,state){
  if(['cafe','living','bedroom'].includes(place))room(place,t,cam,state);
  else if(place==='sea'||place==='sunset')shore(place,t,cam,state);
  else street(place,t,cam,state);
  if(place==='dawn'||place==='street'||place==='sunset')for(let i=0;i<15;i++){const x=(noise(i+600)*500+t*(4+i%3))%500,y=(noise(i+710)*220+t*2)%215;if(i%7===0&&place==='dawn')pixelHeart(x,y,1,'#ffd3ce');else box(x,y,2,1,'#ffd4bc')}
  if(state.dusk)box(0,0,W,H,'rgba(53,36,84,'+state.dusk*.31+')');
  if((state.light??1)<.98&&['living','bedroom'].includes(place))box(0,0,W,H,'rgba(47,34,82,'+(1-state.light)*.63+')');
 }
 return {box,poly,oval,world,cafeTable,pixelHeart};
}

return { W, art, H };
})();
units["assets/anas-profile.js"] = (()=>{
// Source pixels sampled from the supplied right-side character views.
const anasProfile = {
  "colors": [
    "#383831",
    "#0e0e0e",
    "#150e15",
    "#1c151c",
    "#1c1515",
    "#070707",
    "#3f3831",
    "#706962",
    "#544d4d",
    "#545454",
    "#464646",
    "#afa8a1",
    "#150e0e",
    "#9a8c8c",
    "#8c857e",
    "#2a1c23",
    "#3f2a2a",
    "#312323",
    "#231c1c",
    "#2a1c1c",
    "#7e7e77",
    "#9a9393",
    "#8c8585",
    "#3f3f3f",
    "#857e77",
    "#151515",
    "#2a2323",
    "#23151c",
    "#312a2a",
    "#38312a",
    "#382a2a",
    "#2a231c",
    "#000000",
    "#5b463f",
    "#3f3131",
    "#312a23",
    "#382a31",
    "#8c8c8c",
    "#afa8a8",
    "#232323",
    "#15150e",
    "#3f312a",
    "#694d46",
    "#70544d",
    "#705b4d",
    "#624d46",
    "#463838",
    "#0e070e",
    "#777069",
    "#696262",
    "#31232a",
    "#775b54",
    "#4d3f38",
    "#7e625b",
    "#7e5b54",
    "#5b4646",
    "#776962",
    "#69544d",
    "#a18577",
    "#0e0707",
    "#313131",
    "#3f3838",
    "#7e7777",
    "#5b4d46",
    "#54463f",
    "#543123",
    "#2a1515",
    "#e0d9d2",
    "#fcfcfc",
    "#383131",
    "#d99362",
    "#ee8c4d",
    "#4d2a1c",
    "#625b5b",
    "#f5eeee",
    "#070007",
    "#1c0e0e",
    "#31231c",
    "#f59a5b",
    "#af704d",
    "#afa19a",
    "#1c0e15",
    "#624638",
    "#ee9a62",
    "#231515",
    "#463831",
    "#382323",
    "#b6774d",
    "#230e0e",
    "#311c1c",
    "#8c6246",
    "#f5a169",
    "#2a2a2a",
    "#150707",
    "#4d3f3f",
    "#4d3838",
    "#625446",
    "#705446",
    "#543838",
    "#231c15",
    "#2a1c15",
    "#38231c",
    "#e09362",
    "#0e0e07",
    "#62463f",
    "#462a23",
    "#774631",
    "#623123",
    "#311515",
    "#bd6946",
    "#a84d38",
    "#c4774d",
    "#ee9362",
    "#857e7e",
    "#694d38",
    "#e79a70",
    "#a87054",
    "#a8a19a",
    "#703f31",
    "#381c1c",
    "#d27746",
    "#d2855b",
    "#d28562",
    "#f5e0c4",
    "#d2a17e",
    "#fca870",
    "#774d38",
    "#afafaf",
    "#31312a",
    "#f5f5f5",
    "#a16246",
    "#7e3f2a",
    "#46231c",
    "#8c4d38",
    "#85543f",
    "#623f2a",
    "#ee9a69",
    "#e79a69",
    "#93623f",
    "#938c85",
    "#463131",
    "#a85b3f",
    "#934623",
    "#5b2a23",
    "#f59a62",
    "#3f231c",
    "#70382a",
    "#fca169",
    "#f59a69",
    "#706969",
    "#f5a162",
    "#e7935b",
    "#e79369",
    "#f5a170",
    "#ee935b",
    "#5b3f38",
    "#cbcbc4",
    "#bd7e54",
    "#b6704d",
    "#935438",
    "#af623f",
    "#f5a870",
    "#eea169",
    "#8c7777",
    "#cbc4bd",
    "#cb7046",
    "#d27046",
    "#d27e54",
    "#af5438",
    "#541c15",
    "#544d46",
    "#bd704d",
    "#93857e",
    "#704638",
    "#cb7e54",
    "#a8623f",
    "#93543f",
    "#bd7754",
    "#c47754",
    "#381c15",
    "#23150e",
    "#854d31",
    "#a15b38",
    "#9a5431",
    "#9a9385",
    "#46463f",
    "#3f3f38",
    "#7e7062",
    "#c4704d",
    "#625b54",
    "#9a5b3f",
    "#b6afa8",
    "#693f2a",
    "#e0935b",
    "#62382a",
    "#69382a",
    "#fcaf77",
    "#eea170",
    "#5b382a"
  ],
  "matrix": [
    "................................................................",
    "....................00....010203040506070108090a0b..............",
    "..................0c0d0e050f0g0f0h0h0c0i0j040k0l080m............",
    "............0n0o..0p0c0i0h0q0r0i02040s0t0u0i0i0j0v0i............",
    "..........0w....070c0x0x0u0q0h0c0i0t0y0h040z0h10040i1112........",
    "..........130114151617181919010u0y0y0u0c0q0u1a051b0i04150y1c....",
    "........1d0q010j1e0r040u1f1g1h1i1f1j1k051l1j1m01010v0y1n051o....",
    "......1p1q1k0f0u0q041a0x1r04190y0u041s1n0y0y1h0i1t1u0c040h1v0y..",
    "......0p1w040i0h0c0i0i0q0q0q1x0u0t0q0y0c0c0h0h151y1z200j0u210s..",
    "........22041e0u0c0j0j0i230i0s0u240r0u0u1b050h250126270c0h0i0i..",
    "....28..1x290s0u040i0i0r1n0j0q0j0j0z0r0u0h02250j2a262b050h0i0q..",
    "..0q......050j0q04040i0c2c0j0c2d040c0h0h2e2f2g2h2i2j2b1b0q0c2k..",
    "..0i1n2l0i0s1a2m2n2o0g2p2q160g0u0h0q0q2r241u1u2s1u2t2u2v0i0m2v..",
    "....0c0c0v0i0c040i2w0h0r0i0s0h0h0h0q042x2y2z30313233341n011313..",
    "....35050c0i0i0i2d0u0h0f1e0s04011n1n053136052v011b3738040q......",
    "..390c0u0h0i040u0g0f040c020c3a3b1n040c3c3d3e3f0u3g3h3i3j1p3k....",
    "..0w3l0r040i1b0g0c020j0r013m3n3o3p2r3q3r3d3s3s3r3t2j3u3v........",
    "..0w2204240j023w1n0p0i011n3x3y3z404142432j2j444040443h1t........",
    "....350c452c040h0q0c0i0c010c46472b2u48492j2j442j2j2j2j4a4b......",
    "......1n4c04040i0u2c0c0i011b1b4d4e2j49492j2j2j2j492j402z........",
    "............1n2c04042c29040c1n4f4g432j2j2j2j2j4h4h2j4i4j........",
    "..........4k0c0i040404040i2c2h4l4m2b442j2j2j2j494n4o4p..........",
    "........4q0101..0c0i2c042c2c1u4r26314a2j492j444044340j..........",
    "............4s..01141n0c044t2y4h2j4u4v4w4i494440404e............",
    "............070p01052404042t4x492j4h4y4f4z50513t4i3r............",
    "..................0p0i0c50522j2j2j444y5305..545556..............",
    "......................571t3s4440444034580p......................",
    "......................594e4a2b2b2b2b3s5a5b......................",
    "....................01055c5c5d402b444i5e........................",
    "..................0c1x100s0s0q0c5f5g5h5i........................"
  ]
};

return { anasProfile };
})();
units["assets/sama-profile.js"] = (()=>{
const samaProfile = {
  "colors": [
    "#8c857e",
    "#939385",
    "#9a938c",
    "#9a9a93",
    "#a1a19a",
    "#85857e",
    "#706969",
    "#4d4646",
    "#3f3838",
    "#4d3f3f",
    "#4d463f",
    "#1c151c",
    "#695b5b",
    "#706962",
    "#a8a19a",
    "#707069",
    "#151515",
    "#46383f",
    "#624d4d",
    "#857069",
    "#7e6969",
    "#7e6962",
    "#463f3f",
    "#070707",
    "#c4bdbd",
    "#0e0e0e",
    "#231c1c",
    "#776262",
    "#776962",
    "#856969",
    "#7e7069",
    "#776969",
    "#857070",
    "#383131",
    "#938c8c",
    "#544646",
    "#705b5b",
    "#625454",
    "#463838",
    "#54544d",
    "#2a2323",
    "#8c7777",
    "#70625b",
    "#070007",
    "#150e0e",
    "#0e0707",
    "#69545b",
    "#776269",
    "#312a23",
    "#2a1c1c",
    "#4d3f38",
    "#c4bdb6",
    "#1c1515",
    "#706262",
    "#31231c",
    "#e7b68c",
    "#fcbd9a",
    "#a1775b",
    "#3f3131",
    "#695454",
    "#312323",
    "#fcc4a1",
    "#fcc49a",
    "#f5bd93",
    "#2a2a2a",
    "#5b4d4d",
    "#382323",
    "#eebd9a",
    "#f5cba8",
    "#fcbd93",
    "#f5b68c",
    "#312a2a",
    "#d9a17e",
    "#7e5446",
    "#624631",
    "#704d3f",
    "#fccb9a",
    "#382a31",
    "#2a1515",
    "#624638",
    "#936954",
    "#9a694d",
    "#704638",
    "#3f1c15",
    "#fcc493",
    "#8c5b46",
    "#313131",
    "#0e070e",
    "#705b62",
    "#624d54",
    "#e7a88c",
    "#f5b685",
    "#c47754",
    "#c47e62",
    "#a15b3f",
    "#4d3123",
    "#4d383f",
    "#3f231c",
    "#bd704d",
    "#855b46",
    "#311c15",
    "#cb9377",
    "#f5c49a",
    "#382a23",
    "#23150e",
    "#1c0e0e",
    "#857062",
    "#775b46",
    "#1c150e",
    "#543831",
    "#fcb693",
    "#d9af8c",
    "#1c0e15",
    "#f59a70",
    "#bd7054",
    "#eed2b6",
    "#4d2a23",
    "#2a231c",
    "#eeb693",
    "#f5b693",
    "#462a23",
    "#695b54",
    "#7e5b4d",
    "#f5a177",
    "#eea87e",
    "#7e4d31",
    "#543f31",
    "#f5af85",
    "#f5af8c",
    "#382a2a",
    "#3f3138",
    "#62544d",
    "#93624d",
    "#fca170",
    "#ee9a70",
    "#fcaf7e",
    "#fcaf85",
    "#fcb68c",
    "#e7af8c",
    "#3f312a",
    "#543f46",
    "#5b4646",
    "#150e15",
    "#9a6954",
    "#f5a17e",
    "#ee9369",
    "#f5a170",
    "#e7a170",
    "#773123",
    "#4d3f46",
    "#5b464d",
    "#9a705b",
    "#fcaf8c",
    "#f5a87e",
    "#7e4631",
    "#fcb685",
    "#e0a17e",
    "#4d3831",
    "#d2704d",
    "#cb5b38",
    "#70382a",
    "#2a1c23",
    "#eea177",
    "#937770",
    "#150e07",
    "#cb8c69",
    "#7e5b46",
    "#4d4d46",
    "#383838",
    "#0e0700",
    "#0e0e07",
    "#623f31",
    "#bd9377",
    "#775446",
    "#9a8c8c",
    "#bdbdb6",
    "#54464d",
    "#3f3f38",
    "#232323",
    "#23151c",
    "#706254",
    "#77695b",
    "#7e7062",
    "#54463f",
    "#937e70",
    "#463138",
    "#777770",
    "#5b544d",
    "#7e5b54",
    "#856254",
    "#705446",
    "#e08c4d"
  ],
  "matrix": [
    "........................0001010203040305..................",
    "....................06070809090909090a0b0c0d..............",
    "..............0e0f0g0h0i0j0j0k0l0k0k0k0k0m080n............",
    "............0o0p0q0r0s0r0k0k0k0k0t0u0k0v0l0r0w0x0n........",
    "..........0y0z100r0r0r0r0r0r0k0j0w110v0s0r0r0l0l0j12......",
    "........1314150r100r160r0s0r0r0k0m0k0l0s0k0k0l170g1819....",
    "........0n1a1b0s0r0r100r0r0r0r0r120s0k0s0l0k1c0q1d1d1e....",
    "......1f1g0r1b0c0k0r0k1010101012101h100v0r1d1i1j1k1l1214..",
    "......0e1m0r0s110k1h0r1010100r0m101n100r0z1o1p1p1q1r0q1s..",
    "......181h100r1t0v10101610100l0x0v1n101n1u1v1w1q1x1y0n1z..",
    "......180r0r0v1t110c1010100r0l0x161h101o20212223241y211z..",
    "....0n0r0r1h0k110910101n1n100r251h1009262728292a2b2c2d2e..",
    "....2f2g0c101a0r0x102h16110c0s1z10100g2i2j2k2l2m1x1q2n2e..",
    "....0p0c1n1016161m1t100c0c160u1z1n2o2p2q2r19182s2t2u2v1z..",
    "..0n1h10100c0c0c1m0z0c0c0c1n1608111m2w2x2y2z303132330n....",
    "..190r0c1a0c100c0r0m11101n11101m113435363738393a3b3c0n....",
    "..190k1h101a16100s070z1h1n1t3d0x0z3e353f3g3h3i3j3k2n......",
    "..0p0z0z0r0c0c100r3l3m101t1t1t3n1m3o3p353f3q3r3s3t3u3v....",
    "..0p3w09090c0c0c10111o110z0z3x103y3z403f413f423s3t3t4344..",
    "..0n09451h3m11111t4612140z3w0z3d0q4748493f3f3s483s3j4a....",
    "....18451t0m121t46461t140a09091n1g28323t3t3t3t3t4b4c......",
    "....0g09091t0x120i1t0i1h140z09091n4d3t3t1x1x1r4e4f4g......",
    "......1g1212091z0x2h0i112g4h0z463x3y1y3t1x1x1x1x4i4j......",
    "......07141209094h1z0z1a0k1h090z0z0z4k4l2c1x1k1q4m........",
    "........4n4o12090i0z1z0x1t1h1n090c3x4p2x4q4r4s4t4u........",
    "..............190z1n100c25250c1n3l0z142x..................",
    "..............193y0q12120z0z1m1m4h1z0c2f..................",
    "............4h122g0r0v0r1n3d1n1n11094h0x4v................",
    "..........0m0z2h0c104w0h0h1m1m1t0h11100c0q................",
    "..........4x0m0x4h250c1a1n11110c103n121t4y................",
    "........1h0q1d143n11111t4z5051523l3d0i0z1c................",
    "........1z1z090i0i3x4z53..........54551t3x0n..............",
    "........1z11090z1t4z..................2v460z1z............",
    "......563m3m461t3l......................121m57............",
    "......0p121t1t0z........58....59595a......595b............"
  ]
};

return { samaProfile };
})();
units["assets/anas-body.js"] = (()=>{
// Sampled from the supplied full-length right-side view.
const anasBody = {
  "colors": [
    "#150e15",
    "#383131",
    "#2a2323",
    "#231c1c",
    "#1c1515",
    "#694631",
    "#bd7e54",
    "#f5a170",
    "#f5a870",
    "#231c23",
    "#382a31",
    "#382a2a",
    "#312a2a",
    "#312323",
    "#623f2a",
    "#070707",
    "#625b54",
    "#31232a",
    "#9a9393",
    "#d2c4bd",
    "#150e0e",
    "#1c1c1c",
    "#0e0e0e",
    "#3f3138",
    "#23151c",
    "#000007",
    "#000000",
    "#5b5454",
    "#0e070e",
    "#3f3131",
    "#625b5b",
    "#544d4d",
    "#1c151c",
    "#070007",
    "#2a1c23",
    "#0e0707",
    "#5b5b5b",
    "#463f3f",
    "#070000",
    "#2a1c1c",
    "#151515",
    "#777070",
    "#69625b",
    "#b6afaf",
    "#46463f",
    "#a8a19a",
    "#a19a9a",
    "#1c1c15",
    "#3f3838",
    "#a8a1a1",
    "#311c15",
    "#e08554",
    "#af7754",
    "#463838",
    "#707069",
    "#230e0e",
    "#ee9a69",
    "#f59a69",
    "#230e07",
    "#696962",
    "#38312a",
    "#f5a162",
    "#f5a169",
    "#fca877",
    "#706969",
    "#e09369",
    "#ee9a62",
    "#f59a62",
    "#ee9362",
    "#2a232a",
    "#d2855b",
    "#d9855b",
    "#d97e54",
    "#bd6238",
    "#e79a69",
    "#777770",
    "#23150e",
    "#c4774d",
    "#e79362",
    "#a8623f",
    "#5b382a",
    "#938c8c",
    "#463f38",
    "#696262",
    "#777069",
    "#000707",
    "#857e77",
    "#232323",
    "#463831",
    "#9a938c",
    "#3f3f3f",
    "#313131",
    "#312a23",
    "#a19a93",
    "#afa193",
    "#15150e",
    "#3f3831",
    "#d9c4b6",
    "#fce7d9",
    "#eed9cb",
    "#857069",
    "#cbb6a8",
    "#f5e7d9",
    "#d2bda8",
    "#54463f",
    "#3f2a2a",
    "#7e6962",
    "#af9385",
    "#c4a193",
    "#d2b6a8",
    "#fce7d2",
    "#f5e0cb",
    "#f5e0d2",
    "#f5e0d9",
    "#a8938c",
    "#9a9385",
    "#9a7e77",
    "#b69a8c",
    "#af8c7e",
    "#bda193",
    "#c4a89a",
    "#c4afa1",
    "#bda89a",
    "#a88c7e",
    "#af9a8c",
    "#b6a193",
    "#b6a19a",
    "#b6a89a",
    "#1c150e",
    "#5b4d46",
    "#cba893",
    "#f5d9c4",
    "#e7cbb6",
    "#937e77",
    "#937e70",
    "#e0bda8",
    "#d9bda8",
    "#fceed9",
    "#f5e7e0",
    "#cbb6a1",
    "#77625b",
    "#1c0e0e"
  ],
  "matrix": [
    "....................0001020304050607070802........................",
    "..................090a0b0b0c020d0c0b030e0f0g......................",
    "................0f0h0c0b0b0b0b0b0b0c020303040i....................",
    "............0j0k0b0c0c0c0c0c0b0c0c0c0c0c0c0c0l....................",
    "............0m0n010b0o030h02020c0c0c0c0c0c0d0d0f..................",
    "............0f0h030c0c0c0c0c0c0b020c040b0c0c0h020l................",
    "..........0p0c040b020c0c0b0c0c0c020h03030b0b0b0104................",
    "..........0q0h0k0b030a0b0b0c0c0h0d0k030f0c0c0b010c0r..............",
    "..........0q020h03090b0b0c0c0c0h0c0k030s0b0b010t010u..............",
    "..........0f030d040h0c0c0c0c0l0d0d0c0m0c0b0b030b0b0v..............",
    "..........0f0302040c0c0c0c0c0w020c0b0m0c0c0c0l0b0103..............",
    "..........0x0w0s0c0c0c0c0c0c0y020b0b0z0c0b03020b0b0f..............",
    "............000f0c0c0c0c0c0c0b0l0c0c030b030w0h0c0c0q..............",
    "............0f040c0c0c0c0c0c0c03040c0c030w040c0c0c0f..............",
    "............0f0c0c0c0c0b0c0c0c0c03030w0w0w0h0b0c0c0x..............",
    "............0z0c0c0c0b0c0c0c0c0c0c0s0o0w020b0b0c0b0f..............",
    "............0z0a0b0c0c0c0c0c0c0c0c02000w0c0c0c0w090k..............",
    "..........100z020c0h0c0c0c0c0b0b0c0c0f0d0h0h090303020m............",
    "..........11021202040w0c0c0c0c0c0c0b02130c00140l0c0c0315..........",
    "........0g03020k030y0303030c0c0c0c0d030k040w030b0b0b0b16..........",
    "........11020h0c0s0h0h03030303030c0d0l0k0o0b0a0b0b0c0b0v..........",
    "........170k0w0o0f0b0b0a0c030000020c0c0z0404040303020218..........",
    "............180s0f0b0c0c0c0c0b0b0b0c0c0c0s0c0c0b020k0q............",
    "............0f0y0y0s0w040c0c0b0o0w0w040k0s020c010b04..............",
    "............0f0w0w0w0x0d0b040w0w0w040c0s140w03030k0z19............",
    "..............0f1404040k0m0b0c0b0b0b0b0b0s0c010c00001a............",
    "............1b0c0t1c0o030f090c0c0c0c0b010z010n0b0w141d............",
    "............0q0t0t0t0t09040f010104121e1f1g0k1h1h041i..............",
    "............0q0n1h0n0n1c1c0c1j1k081l1l1l1l1m0d1h001n..............",
    "............1o0l0t0t0t0t0t020z1p1q070707071r041h0k1s..............",
    "..............0f011c1c021h0t031t1u071q1v1w1q0m01141i..............",
    "..............0k1c1h1x111h1h0t1y1z1q2021220z0b020323..............",
    "..............0q0102031h1h0t0t0024252627280d1h130315..............",
    "..............0q090l0b0n1h1c1h0c0w090303030t0t000l29..............",
    "............0k0h02090t1h1h1h1h1h040303020n0n0n0w04................",
    "............0q02030d1h1h1h1c1h1h031c0t1c1c1h0n0400................",
    "............0f03091h1h1c1h1h1c2a0y0n0t0t0t0t0a0w0m................",
    "............0f040c1h1h1h1c1h0t091h0n0n1h1c0t010y14................",
    "............0f0k0t0t0n1h1h1h1c031c0t1h1h1h1h090314................",
    "............0m1h1c0t0n0t1c0t1c1c1c0t1h1c1h1h0l0904................",
    "..........0f0t1h1h0t010b0b0c090n1h0t1c0t1c1h090y0g................",
    "..........0f1c1c0t0t01010c0c041h1c1h1c1h1h1h0c032b................",
    "..........0f1h0n0t0t0a0c1c2a030t1c1h1h2a1h0z0c032c................",
    "..........2d1h1h0t0b0c1c1c1h0c111h1h1c0t0t0f020w2e................",
    "..........0f0t0b1h0h1c0t0t0y0c1h1c0t0t0n0d0w0h0m..................",
    "..........2f0t0t0t0t1h1c0c021h0t0t0t0t2g0c0w020r..................",
    "..........2f0h010n1h0t0c02010t1h0t0t0n0t010304....................",
    "..........030n0n0n0t0h0h031c0t0t0t1c0n1h010904....................",
    "........2h0c1h1h0c0c0c020c0n1c0n1c0t1h1h0f030k....................",
    "......190m010t0h0h0h0h1h0h0n011c0t0t1h020s042i....................",
    "......0u14010h0h0h020n0n0h0n0t1h020t010m0k000u....................",
    "......010k0c0c0c0c1c1c0t0y1c1c0c020t0t0k000m0v....................",
    "......2j040c0c021c0n0t2k0t0t1c0909090t0x1419......................",
    "......010o0c030t0t0t0t020t0t0a00021x0c000k1a......................",
    "......0c00020t0t0t0b0w040t0t0t0n0m0904040s2l......................",
    "........0k0101010w0w0w0w03091c1c0t020f040w0z......................",
    "......040t0n040w0w0w040k0t0t1c1c1c1c1h0z04140c....................",
    "....0m0203030303030201131c0t030k0k0k030x000z......................",
    "....2h0f030303021h1h1h0c0m020c0101010a0f0k03......................",
    "......0k0x030c010y0y0l020n020t010m1c0t110d2m0d2n..................",
    "........2i020b1h0h020d000t0k2o2p2q2r2s2t2u2v2w0m0f0g2x16..........",
    "........0f0403020d042s2y2z303132333334353634342u2u2u2n37..........",
    "........0g38392z3a3a3b3b3c3d3e3b3f393g3g2z3b3h3i3j3i3k3l..........",
    "........0r1o2z3m3n3n3o3p3q3c3o3r3s3s3r3t2u3u343v2y3w3x14..........",
    ".................................................................."
  ]
};

return { anasBody };
})();
units["assets/sama-body.js"] = (()=>{
// Sampled from the supplied full-length right-side view.
const samaBody = {
  "colors": [
    "#c4bdb6",
    "#151515",
    "#3f3138",
    "#31232a",
    "#5b4d4d",
    "#3f2a2a",
    "#af937e",
    "#77544d",
    "#704d46",
    "#775446",
    "#af8c7e",
    "#382a23",
    "#230e0e",
    "#cbc4bd",
    "#3f3838",
    "#312a2a",
    "#695b5b",
    "#bda89a",
    "#856254",
    "#eed9bd",
    "#f5e0cb",
    "#fce0d2",
    "#fce0cb",
    "#fce0c4",
    "#af8c77",
    "#8c705b",
    "#af9385",
    "#703f23",
    "#31150e",
    "#070707",
    "#62544d",
    "#624d4d",
    "#382a2a",
    "#fce7d2",
    "#fceed9",
    "#fce7d9",
    "#c4af9a",
    "#937062",
    "#cba177",
    "#38150e",
    "#0e0707",
    "#625454",
    "#544646",
    "#4d3f3f",
    "#eee0cb",
    "#e0cbaf",
    "#7e6254",
    "#eed2bd",
    "#fceee0",
    "#d2b6a1",
    "#c4a193",
    "#85695b",
    "#d9af93",
    "#2a0e07",
    "#a1857e",
    "#b69385",
    "#4d312a",
    "#e7cbb6",
    "#cbafa1",
    "#eed9c4",
    "#d2bda8",
    "#9a7769",
    "#c4a18c",
    "#a17e69",
    "#9a7762",
    "#774d3f",
    "#2a2323",
    "#1c151c",
    "#bd9a8c",
    "#eed9cb",
    "#d2b6a8",
    "#e0cbbd",
    "#9a7e70",
    "#bd9a85",
    "#a17e70",
    "#230700",
    "#1c1515",
    "#150e07",
    "#937769",
    "#a88c7e",
    "#c4a89a",
    "#eecbb6",
    "#eed2b6",
    "#f5d9c4",
    "#f5d9bd",
    "#bda193",
    "#b69a85",
    "#a88577",
    "#fce7e0",
    "#150e0e",
    "#af9a85",
    "#d9bda8",
    "#d9bdaf",
    "#c4a893",
    "#c4afa1",
    "#8c6254",
    "#1c0707",
    "#cbaf9a",
    "#f5e0d2",
    "#8c7062",
    "#f5eee0",
    "#f5e7d2",
    "#5b4638",
    "#d9b6a8",
    "#937069",
    "#f5e0c4",
    "#e0cbb6",
    "#4d2a23",
    "#a18c85",
    "#0e0700",
    "#cba89a",
    "#d9b6a1",
    "#70544d",
    "#d2afa1",
    "#311c15",
    "#1c150e",
    "#d2af9a",
    "#775b4d",
    "#c49a85",
    "#e7d2b6",
    "#856962",
    "#f5e7d9",
    "#e7c4a8",
    "#695446",
    "#fcf5e0",
    "#705446",
    "#bda18c",
    "#705b4d",
    "#3f3131",
    "#775b54",
    "#e0c4af",
    "#23150e",
    "#938c85",
    "#eed2c4",
    "#e0bda8",
    "#fce7cb",
    "#a88c77",
    "#a88570",
    "#230e07",
    "#231515",
    "#d9bda1",
    "#e7d2c4",
    "#150700",
    "#857770",
    "#d2bdaf",
    "#e7d2bd",
    "#8c7e77",
    "#b6938c",
    "#e0b6a1",
    "#694d3f",
    "#e7cbaf",
    "#38312a",
    "#cba893",
    "#b69a8c",
    "#937770",
    "#624638",
    "#937762",
    "#d2c4b6",
    "#8c857e",
    "#e7cbbd",
    "#7e624d",
    "#5b3f31",
    "#e7c4af",
    "#d9c4af",
    "#cbbdaf",
    "#7e7777",
    "#463838",
    "#fcf5e7",
    "#f5d9cb",
    "#544d46",
    "#383131",
    "#231c1c",
    "#b6a8a1",
    "#23151c",
    "#2a1c1c",
    "#31231c",
    "#4d3831",
    "#62463f",
    "#543f3f",
    "#4d3f38",
    "#5b463f",
    "#4d3838",
    "#312323",
    "#382323",
    "#9a624d",
    "#af705b",
    "#d29370",
    "#f5af93",
    "#fcbd9a",
    "#705b54",
    "#312a23",
    "#3f3831",
    "#77625b",
    "#5b4646",
    "#150707",
    "#fcbd93",
    "#fcb685",
    "#fcb68c",
    "#f5af8c",
    "#1c0e15",
    "#69544d",
    "#7e625b",
    "#000000",
    "#9a7e77",
    "#cb7754",
    "#fca87e",
    "#eea885",
    "#fcc49a",
    "#38231c",
    "#46312a",
    "#bdb6af",
    "#8c7069",
    "#463831",
    "#3f231c",
    "#5b3123",
    "#bd7754",
    "#a1775b",
    "#2a231c",
    "#bdafaf",
    "#0e0e0e",
    "#9a7770",
    "#624d46",
    "#cbbdb6",
    "#0e070e",
    "#54463f",
    "#7e695b",
    "#231c15",
    "#070700",
    "#5b4d46",
    "#624646",
    "#543f38",
    "#4d463f",
    "#544d4d",
    "#857062",
    "#776254",
    "#706962",
    "#8c6962",
    "#5b3f3f",
    "#bdb6b6",
    "#7e6962",
    "#705454",
    "#0e0e07",
    "#937e70",
    "#463131",
    "#070000",
    "#d9c4c4",
    "#a88c85",
    "#e7d9d2",
    "#9a8c7e",
    "#5b5b5b",
    "#f5e0d9",
    "#f5e7e0",
    "#eee0d9",
    "#fceee7",
    "#f5f5ee",
    "#b6a193",
    "#bda19a",
    "#d9cbb6",
    "#eee7e0",
    "#eeeee0",
    "#eeeed9",
    "#f5eee7",
    "#4d3f31",
    "#cbb6a1",
    "#eeeee7",
    "#d2a185",
    "#150000"
  ],
  "matrix": [
    "........00010203040405......060708090a........0b0c..................",
    "........0d0e0f0g0g0h....0i0j0k0l0m0m0n0o0p0q....0r0s................",
    "........0t0u0v040w....0i0x0m0k0m0x0x0x0y0z1011....1213..............",
    "......140g15161718191a1b0m0m0m0x0x0x0x1c1d0l1e1f0i..1g1h............",
    "......011617171i1j1k1l0m0x1m1n0k181o0x0k1p0m1q1r0k1s..1t............",
    "........1u171v1w071p0z1x1y0z0x0m0m0m0x1z201n21220l0x09..23..........",
    "..........24012526270x280z0x0m0k292a2b2c2d192e2f0y2g27..23..........",
    "..............2h1d2i0k1d0x0x0x0m2j292b2b2k2l2e271c1c2m2n2o..........",
    "..............142p0a1d2q0k0k0k2q0z1d2q0z182r2s0k0x2t0k1k............",
    "..............2u2v2w112x0k0k2q0x0z2k1m0y2t1f2y1y0k0m2c2z30..........",
    "............313233340k0k0k2q2q0x0x2q1q352b1a2e0k2t0k0m0k36..........",
    "............373338390x2t0x0x0x2t0x0m1b3a3b3c2e0m0m2q0x3d36..........",
    "............0o3e3f0k0k0k0k0l0l0x0l0k0k3g1e3h1c1c0z1m2l3i3j..........",
    "..........3k1b1b3l3g0l0m2j1l0x0m0m0k0x0x2t3h3d0x2l1n0x3m1w3n........",
    "........3o0b3p2v1a2t2t0x3m3q3q1l3r0x0x0x0x0x3s0l3t0k0k1l1n3u........",
    "........3v3g0x392t2q0k0k0k2b1n3w3q1b0k0x2t0x2r1e0x0x2t1x3x3y........",
    "......3z402q0x090k0k0k0k2q2q2t2q2q0x0x2t0l2t2t080m0k0k0m413y........",
    "......42433q440721383m2t0z0x0l2t0x0x0x0l0k0k0k450z2t1n2v4614........",
    "........474838381j062j1d330k0x0x0z0z0z0m2b2c39483m1d1d1m3n..........",
    "..........14491y4a3p0m0m0l0z0y0a493i1q1e2l064b224c2l1n4d4e..........",
    "............0t4f2l4g4h4i3q4j0y0k2c2j2l0z2t4h380k0x1l1b4k4l..........",
    "............0t1n321e484m4n2v0x0m0k2b4o0x0z0z3c2q4p4p4q4r4s..........",
    "..............24244t4u4v0y1b1b0x0x0k0x264w4x054y4y4z4u16............",
    "................0t504y5152531k545556575858145034593l5a5b............",
    "................0t20265c4y5d5e585f5g5h5h5i5j34265k5l5a42............",
    "................5m2626205n594r5g5o5p5q5r5s5t262w0v2r525u............",
    "................5m2w264a265v345w5x5y5z604z5v5v5v4y5v6162............",
    "................6326262w266420344y514y655v262626502w4u66............",
    "..............675n4a262w2w346826113l3c5v4a264a4a655v61..............",
    "..............0t4a4a2626694y3c264a5l2r2w262626205k264r..............",
    "..............0t262w261p5d5d642w265l262626264a3c3j696a..............",
    "..............6b2r3c5v4y505l262w5v6c264a264a4a6d2w654r..............",
    "..............63262r504y5t262626265k4a265v5v5v6e26686f..............",
    "............6g3c2r1f50502026265v266h64262w2w6i51264z6j..............",
    "............5m2r6k6l50596426262w5v5k262w2w5v65595v5w6m..............",
    "............5m2r656d3l265v2r5v5v263c5v2w2w5l4y264a3k0d..............",
    "............0t655d4y5v2w5v2r5v5v2r6n5v26266550264a47................",
    "............0t4y512r5v5v2w2w263c2r2626265k686n2r2r6a................",
    "............5m4z262626265v262w3c5l264a5v654y2r262r14................",
    "............5m5c5v2w26262w26265k5v2w5v6e4y3l3c3c14..................",
    "............0t2w644a26265v2r695c5v265v655l262w4a63..................",
    "..........4e6e5v2w26262w5v3c506926266d4y5v264a5n63..................",
    "..........632r2r2w5v5v266h656d4a20644m2w26262w4y14..................",
    "........0d2426262626265l656551202016262r26262w2h....................",
    "........0d6a261p262w346d6d6d2069685v5v2w2w5v6l0t....................",
    "........005a2626262r6550503l6h3c505v5v5v2626670t....................",
    "........243c26266o5d5d506h5v5v2r6n5c2626265v6p6852..................",
    "........3711115c5d506q5v5v26262w6h5c2r2r5v2r6k3k0t..................",
    "........635v655d65644a26265v5v5v595l1751514y5c6r2h..................",
    "........144y513l26264a4a4a3c655251515c2r2r2r0u0t....................",
    "........145d684y5v2w2r504x6d4x512w112w2w5a6s6s0t14..................",
    "..........6365650v6k59505050206r1a2h2m6t6u6v6w302t16636p............",
    "..........6x5m5d652626266e526q2p490k2t2q6y3d6z701c714n717231........",
    "............0t2e1w2d2d2d2d3i3i2d0h28282d2d737473494928287514........",
    "............6p3c7677777877797a347b7c2s0k2q2s79792s3d1b7d7e63........",
    "...................................................................."
  ]
};

return { samaBody };
})();
units["assets/characters.js"] = (()=>{
const { anasProfile } = units["assets/anas-profile.js"];
const { samaProfile } = units["assets/sama-profile.js"];
const { anasBody } = units["assets/anas-body.js"];
const { samaBody } = units["assets/sama-body.js"];

const palettes = {
 Anas:{ink:'#231b20', skin:'#d79064', light:'#edaa79', blush:'#ba6a55', shadow:'#a96047', eyes:'#623d2c', top:'#342c2f', fold:'#272124', trim:'#504345', pants:'#45393c', seam:'#635156', shoe:'#e5d4c1'},
 Sama:{ink:'#30262c', skin:'#f2b18a', light:'#ffd1a7', blush:'#d98471', shadow:'#c58169', eyes:'#886540', top:'#f2dfc9', fold:'#bda28e', trim:'#fff0da', pants:'#8b7267', seam:'#ad9281', shoe:'#e9d6c1'}
};

const necklace = [
 '  +   +  ',
 '   + +   ',
 '    +    ',
 '+   +  + ',
 ' ++ + ++ ',
 '  +++++  ',
 '++  +  ++',
 ' +++++++ ',
 '    +    ',
 '   +++   '
];

const walkFrames = [
 {foot:-9,lift:0,knee:-3,arm:6,rise:0},
 {foot:-5,lift:0,knee:0,arm:3,rise:-1},
 {foot:-1,lift:0,knee:2,arm:0,rise:0},
 {foot:5,lift:0,knee:4,arm:-3,rise:1},
 {foot:9,lift:0,knee:5,arm:-6,rise:0},
 {foot:4,lift:4,knee:8,arm:-3,rise:-1},
 {foot:-3,lift:8,knee:4,arm:0,rise:0},
 {foot:-8,lift:4,knee:-1,arm:3,rise:1}
];
function compileProfile(profile){
 return profile.matrix.map(row=>{
  const runs=[];
  for(let x=0;x<row.length/2;){
   const code=row.slice(x*2,x*2+2);
   let end=x+1;
   while(row.slice(end*2,end*2+2)===code)end++;
   if(code!=='..')runs.push([x,end-x,profile.colors[parseInt(code,36)]]);
   x=end;
  }
  return runs;
 });
}

const profiles={Anas:compileProfile(anasProfile),Sama:compileProfile(samaProfile)};
const bodies={Anas:compileProfile(anasBody),Sama:compileProfile(samaBody)};
function shadedRows(rows){
 return rows.map(row=>row.map(([x,width,color])=>{
  const channel=offset=>Math.round(parseInt(color.slice(offset,offset+2),16)*.78).toString(16).padStart(2,'0');
  return [x,width,'#'+channel(1)+channel(3)+channel(5)];
 }));
}
const shadowBodies={Anas:shadedRows(bodies.Anas),Sama:shadedRows(bodies.Sama)};
const mix=(a,b,t)=>a+(b-a)*t;
function gait(person,t){
 const run=person.pose==='run';
 const moving=run||person.pose==='walk';
 if(!moving)return {front:walkFrames[2],back:walkFrames[2],bob:0,scale:1,moving:false};
 const phase=person.stridePhase??(t*(run?2.6:1.75)+(person.phase||0)/8);
 const index=((Math.floor(phase*8)%8)+8)%8;
 return {front:walkFrames[index],back:walkFrames[(index+4)%8],bob:walkFrames[index].rise,scale:run?1.35:1,moving:true};
}

function posture(person,t){
 const movement=gait(person,t);
 const sit=person.seat??(person.pose==='sit'?1:person.pose==='kneel'?.72:0);
 const breath=Math.sin(t*2.2+(person.name==='Sama'?1.4:0));
 const laugh=person.emotion==='laugh'?Math.abs(Math.sin(t*11))*1.6:0;
 const motion=movement.moving?-movement.bob:Math.max(0,breath)*1.2;
 const rise=Math.round(motion+laugh);
 const sama=person.name==='Sama';
 return {sit,movement,shoulder:(sama?-59:-64)+sit*23-rise,hip:-35+sit*16};
}

function handAnchor(person,t,far=false){
 const {sit,shoulder,movement}=posture(person,t);
 const custom=far?person.farHand:person.hand;
 if(custom)return {x:custom.x,y:custom.y};
 const arm=far?0:person.arm;
 if(arm)return {x:arm+2,y:sit>.5?-23:arm>17?-45:-32};
 const swing=movement.moving?(far?movement.back.arm:movement.front.arm)*movement.scale*.78:0;
 return {x:(far?-4:-2)+swing+sit*(far?12:16),y:shoulder+31-sit*13+(far?2:0)};
}

function sprite(ctx,art,person,t) {
 const {x,y,face,emotion,lean=0}=person;
 const sama=person.name==='Sama';
 const p=palettes[person.name], {sit,movement,shoulder,hip}=posture(person,t);
 const body=bodies[person.name];
 const straight=!movement.moving&&!sit&&!person.hand&&!person.farHand&&!person.arm;
 const {box,poly,oval}=art;
 oval(x+1,y-1,17,3,'#37263b38');
 oval(x+2,y-1,11,2,'#37263b43');
 ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.scale(face,1);

 function leg(far){
  const frame=far?movement.back:movement.front;
  const stride=movement.moving?frame.foot*movement.scale:0;
  const step=movement.moving?frame.lift*(movement.scale+.1):0;
  const root=far?-5:1;
  const knee=root+(movement.moving?frame.knee:1)+sit*14;
  const ankle=root+stride+sit*(far?8:11);
  const startY=Math.round(hip-2), bendY=Math.round(-18+sit*5-step*.55), soleY=Math.round(-step);
  const first=sama?28:34, middle=sama?40:47, cuff=sama?50:59, last=sama?54:63;
  const rows=far?shadowBodies[person.name]:body;
  if(sit>0){
   const thigh=Math.round(mix(root+3,knee,sit));
   const width=Math.round(7+sit*9);
   for(let i=0;i<5;i++){
    const color=far?p.fold:[p.ink,p.pants,p.seam,p.pants,p.ink][i];
    box(thigh-width+i/2,bendY-4+i,width+2-i/2,1,color);
   }
  }
  for(let y=startY;y<soleY;y++){
   const lower=y>=bendY;
   const shoe=y>=soleY-5;
   const t=lower?(y-bendY)/Math.max(1,soleY-5-bendY):(y-startY)/Math.max(1,bendY-startY);
   const sample=shoe?Math.round(mix(cuff,last,(y-soleY+5)/4)):Math.round(lower?mix(middle,cuff-1,t):mix(first,middle,t));
   const center=lower?mix(knee,ankle,Math.min(t,1)):mix(root,knee,t);
   const cropCenter=sama?16:14;
   const scale=shoe?.75:mix(.67,.57,sit);
   for(const [col,width,color] of rows[sample]){
    const left=Math.round(center+(col-cropCenter)*scale);
    const right=Math.round(center+(col+width-cropCenter)*scale);
    if(right>left)box(left,y,right-left,1,color);
   }
  }
 }

 function sleeve(far){
  const {x:hx,y:hy}=handAnchor(person,t,far);
  const sx=far?2:-5, sy=shoulder+5+(far?2:0);
  const ex=Math.round(mix(sx,hx,.36))-(far?0:2), ey=Math.round(mix(sy,hy,.57)+3);
  const lifting=hx>sx+6;
  const wx=hx-(lifting?3:0), wy=hy-(lifting?0:3);
  poly([[sx-3,sy],[sx-1,sy-2],[sx+3,sy-2],[sx+4,sy+1],[ex+3,ey-1],[wx+2,wy-3],[wx+3,wy],[wx+2,wy+2],[ex+1,ey+3],[ex-2,ey+3],[sx-3,sy+4]],p.ink);
  poly([[sx-2,sy+1],[sx-1,sy-1],[sx+2,sy-1],[ex+2,ey],[wx+2,wy-2],[wx+2,wy+1],[ex+1,ey+2],[ex-1,ey+2],[sx-2,sy+4]],far?p.fold:p.top);
  if(!far){
   box(sx-1,sy,2,4,p.trim);box(ex-1,ey,3,1,p.fold);
   if(lifting)box(wx-1,wy-2,2,5,p.fold);
   else box(wx-3,wy,6,2,p.fold);
  }
  box(hx-2,hy-1,5,3,p.shadow);
  box(hx-1,hy-1,3,2,p.skin);
  box(hx+1,hy-1,1,1,p.light);
 }
 if(person.pose==='kneel'){
  poly([[-9,hip-4],[2,hip-3],[12,-16],[17,-13],[13,-8],[3,-10],[-3,-3],[-15,-3],[-17,-6],[-10,-8]],p.ink);
  poly([[-7,hip-2],[2,hip-1],[12,-15],[14,-12],[12,-10],[3,-12],[-4,-5],[-13,-5],[-14,-6],[-7,-9]],p.pants);
  poly([[10,-13],[15,-11],[14,-4],[20,-3],[22,-1],[13,0],[9,-2]],p.ink);
  box(13,-3,7,2,p.shoe);box(-17,-5,9,2,p.shoe);
  sleeve(true);
 }else if(!straight){leg(true);leg(false);sleeve(true)}
 const bodyLeft=-18;
 if(straight){
  for(let row=0;row<body.length;row++){
   for(const [col,width,color] of body[row])box(bodyLeft+col,row-body.length,width,1,color);
  }
 }else{
  // Retain the reference jacket and sweater folds when the joints move.
  const torsoRows=sama?24:29;
  const height=Math.round(hip-shoulder+4);
  for(let row=0;row<height;row++){
   const sample=Math.min(torsoRows-1,Math.floor(row*torsoRows/height));
   const offset=sit>0?Math.round(sit*2*row/height):0;
   for(const [col,width,color] of body[sample]){
    const pinch=sit>.5&&row>height*.67?1:0;
    const start=Math.max(col,7+pinch), end=Math.min(col+width,(sama?30:27)-pinch);
    if(end>start)box(bodyLeft+start+offset,shoulder+row,end-start,1,color);
   }
  }
 }
 const moodDrop=['shy','cup'].includes(emotion)?2:0;
 const clothSway=Math.round(Math.sin(t*(movement.moving?9:2.15))*1.4+(person.wind||0));
 const profile=profiles[person.name];
 const left=sama?-18:-19;
 const collar=straight?(sama?-54:-63):Math.round(shoulder)+(sama?3:1);
 const tilt=Math.round(lean);
 const top=collar-profile.length+(sama?5:4);
 if(sama){
  // The rear tail moves with the head. The lower fold stays on the jacket.
  const wrap=collar-2+moodDrop;
  poly([[-12+tilt,wrap-3],[-3+tilt,wrap-2],[5+tilt,wrap],[6,collar+3],[-2,collar+5],[-10,collar+3]],'#3c3136');
  poly([[-10+tilt,wrap-2],[-5+tilt,wrap],[4+tilt,wrap+1],[4,collar+2],[-2,collar+3],[-9,collar+2]],'#67585b');
 }else{
  const neck=collar-2+moodDrop;
  poly([[-9+tilt,neck-1],[tilt,neck],[1,collar+3],[-8,collar+3]],p.ink);
  poly([[-7+tilt,neck-1],[-1+tilt,neck],[-1,collar+1],[-6,collar+1]],p.shadow);
  box(-7,collar+2,7,1,p.fold);
 }
 ctx.save();ctx.translate(tilt,moodDrop);
 for(let row=0;row<profile.length;row++){
  const sway=sama&&row>28?Math.sign(clothSway):0;
  for(const [col,width,color] of profile[row])box(left+col+sway,top+row,width,1,color);
 }
 const blink=(t+(sama?.87:.19))%4.7<.12;
 if(blink||emotion==='laugh'||emotion==='wink'){
  const eyeY=top+(sama?14:15);
  box(left+22,eyeY,5,2,p.skin);box(left+22,eyeY,4,1,p.ink);
 }
 if(['shy','cup','blush'].includes(emotion)){
  box(left+21,top+19,3,1,p.blush);
 }
 if(emotion==='laugh'||emotion==='surprised'){
  const mx=left+(sama?25:27), my=top+21;
  box(mx,my,3,2,'#743d42');
  if(emotion==='laugh')box(mx,my,2,1,'#f5dacc');
 }
 ctx.restore();
 if(sama){
  for(let j=0;j<necklace.length;j++)for(let k=0;k<9;k++)if(necklace[j][k]==='+'){
   box(k-2,shoulder+7+j,1,1,j<3?'#d9cbd0':j%3?'#94939f':'#c1bcc4');
  }
 }
 if(!straight)sleeve(false);
 ctx.restore();
}

function flower(art,x,y){
 art.box(x,y,1,11,'#4f705b');art.box(x-3,y+6,4,1,'#6e986f');art.box(x+1,y+4,3,1,'#a0ae79');
 art.oval(x,y,4,3,'#ad6585');art.box(x-3,y-2,6,4,'#e58fa9');art.box(x-2,y-3,2,2,'#ffd2c7');
 art.box(x+1,y-2,2,2,'#fbb4bf');art.box(x,y,1,1,'#ffe4a9');
}



return { necklace, posture, handAnchor, sprite, flower };
})();
units["src/director.js"] = (()=>{
const { art, W, H } = units["src/art.js"];
const { sprite, flower, handAnchor } = units["assets/characters.js"];

const reactions = {
 hug:{gesture:'hug',effect:'heart',time:1.8}, shy:{gesture:'approach',a:'smile',s:'shy'},
 prank:{gesture:'prank',a:'surprised',s:'laugh',effect:'question'},
 walkHands:{gesture:'hands',walk:37}, glance:{walk:27,s:'smile',a:'smile',gesture:'glance'},
 race:{gesture:'race',a:'laugh',s:'laugh',effect:'dust'},
 selfie:{gesture:'selfie',a:'smile',s:'smile',effect:'photo',time:2.2},
 sendHeart:{gesture:'send',effect:'send',a:'surprised',s:'smile'},
 laugh:{a:'laugh',s:'laugh',effect:'spark'}, eyeContact:{gesture:'look',a:'shy',s:'blush'},
 tease:{a:'surprised',s:'laugh',effect:'spark'}, cup:{gesture:'look',a:'smile',s:'cup'},
 flower:{gesture:'flower',s:'smile',effect:'spark',time:1.8},
 flowerHug:{gesture:'flowerHug',s:'smile',effect:'heart',time:2.1},
 flowerTease:{gesture:'flower',s:'laugh',a:'surprised',effect:'question',time:1.8},
 jog:{gesture:'race',effect:'dust',s:'happy',a:'happy'},
 watch:{gesture:'watch',effect:'wind',time:1.6},
 longHug:{gesture:'hug',effect:'heart',time:2.7},
 sunHands:{gesture:'hands',pan:22,time:2}, walkLaugh:{walk:29,s:'wink',a:'laugh'},
 sitHands:{gesture:'hands',seated:true,effect:'heart'}, lean:{gesture:'lean',seated:true,time:1.6},
 sitLaugh:{gesture:'sit',seated:true,s:'laugh',a:'laugh',effect:'spark'},
 first:{gesture:'look',a:'shy',s:'smile',effect:'heart'}, bubble:{gesture:'watch',effect:'bubble',time:2.3},
 celebrate:{a:'happy',s:'happy',effect:'heart'}, bedHug:{gesture:'hug',seated:true,effect:'heart',time:2.3},
 stars:{gesture:'lean',seated:true,pan:28,time:2}, wave:{gesture:'wave',s:'laugh',a:'laugh',effect:'spark'}
};

const clamp=(v,min=0,max=1)=>Math.min(max,Math.max(min,v));
const lerp=(a,b,t)=>a+(b-a)*t;
const ease=t=>t*t*(3-2*t);
const persons=(a=255,s=214)=>[
 {name:'Anas',x:a,y:224,face:-1,pose:'idle',emotion:'smile'},
 {name:'Sama',x:s,y:224,face:1,pose:'idle',emotion:'smile',phase:3}
];
const indoor=['cafe','living','bedroom'];
const reducedTime=.34;

class Director {
 constructor(canvas,audio){
  this.canvas=canvas;this.ctx=canvas.getContext('2d');this.art=art(this.ctx);
  this.audio=audio;this.t=0;this.reduced=false;this.setScene(0,'dawn');
 }
 setScene(scene,place){
  this.scene=scene;this.place=place;this.cam=0;this.door=0;this.dusk=0;this.light=1;this.fade=0;this.zoom=1;
  this.people=persons();this.effect=null;this.flower=null;
  if(scene===0){this.people[0].x=344;this.people[1].hidden=true}
  if(scene===1){this.people[0].x=287;this.people[1].x=225}
  if(scene===4){this.people=persons(236,201)}
  if(scene===5||scene===6){this.people=persons(292,181);this.people[1].pose='sit';this.people[0].pose=scene===5?'sit':'idle'}
  if(scene===6)this.flower=0;
  if(scene===8||scene===9||scene===10)this.people=persons(248,215);
  if(scene===11)this.people=persons(252,218);
  if(scene===14){this.people=persons(249,222);this.people.forEach(p=>p.pose='sit');this.light=.58}
 }
 snapshot(){
  const {place,cam,dusk,light,zoom,people,flower}=this;
  return {place,cam,dusk,light,zoom,people:people.map(p=>({...p})),flower};
 }
 restore(value){if(value)Object.assign(this,value)}
 update(dt){
  this.t+=this.reduced?dt*.24:dt;
  if(!this.job)return;
  const job=this.job;
  job.elapsed+=dt;
  const f=clamp(job.elapsed/job.duration);
  job.step(f);
  if(f===1){this.job=null;job.done()}
 }
 tween(duration,step){
  return new Promise(done=>{this.job={duration:duration*(this.reduced?reducedTime:1),elapsed:0,step,done};step(0)});
 }
 async walk(targets,duration=1.15,{run=false,follow=false,hands=false,turn=true}={}){
  const from=this.people.map(p=>p.x);
  this.people.forEach((p,i)=>{
   if(targets[i]===null)return;
   p.pose=run?'run':'walk';delete p.seat;delete p.hand;delete p.farHand;p.arm=0;p.lean=0;
   if(turn)p.face=targets[i]>=p.x?1:-1;
  });
  const cam=this.cam;
  const tracking=clamp((targets.reduce((sum,x,i)=>sum+(x??from[i]),0))/2-250,-66,160);
  this.audio.effect('steps');
  await this.tween(duration,f=>{
   this.people.forEach((p,i)=>{
    if(targets[i]===null)return;
    p.x=lerp(from[i],targets[i],f*.58+ease(f)*.42);
    p.stridePhase=Math.abs(p.x-from[i])/(run?45:34)+(hands?0:i*.375);
   });
   if(follow)this.cam=lerp(cam,tracking,ease(f)*.86);
   if(hands)this.join(true);
  });
  this.people.forEach((p,i)=>{if(targets[i]!==null)p.pose='idle'});
 }
 faceEach(){
  this.people.forEach((p,i)=>p.face=p.x<=this.people[1-i].x?1:-1);
 }
 join(walking=false){
  if(!walking)this.faceEach();
  const mid=(this.people[0].x+this.people[1].x)/2;
  const y=(this.people[0].y+this.people[1].y)/2;
  const bothSeated=this.people.every(p=>p.pose==='sit');
  this.people.forEach((p,i)=>{
   const towards=Math.sign(this.people[1-i].x-p.x);
   p.hand={x:(mid-towards-p.x)*p.face,y:y-p.y-(bothSeated?19:28)};
  });
 }
 async sit(indices,duration=.44){
  await this.tween(duration,f=>{
   indices.forEach(i=>{const p=this.people[i];p.seat=ease(f);p.pose=f===1?'sit':'idle'});
  });
 }
 hug(f){
  this.people.forEach((p,i)=>{
   p.lean=-2*f;
   p.hand={x:lerp(3,24,f),y:lerp(-28,-39+i*4,f)};
   p.farHand={x:lerp(-4,17,f),y:lerp(-27,-46+i*3,f)};
  });
 }
 async doorMove(to){
  const entry=this.place==='cafeOut'?209:this.place==='evening'?268:51;
  this.people.forEach(p=>{p.arm=0;p.pose='idle'});
  await this.walk([entry-19,entry-43],.72);
  this.audio.effect('door');
  await this.tween(.36,f=>this.door=f);
  await this.walk([entry+16,entry+5],.63);
  await this.tween(.3,f=>this.fade=f);
  const scene=this.scene;
  this.setScene(scene,to);this.fade=1;this.door=1;
  const goal=to==='cafe'?[219,186]:to==='cafeOut'?[252,220]:to==='bedroom'?[206,174]:[216,185];
  this.people[0].x=to==='cafeOut'?211:53;
  this.people[1].x=to==='cafeOut'?202:23;
  if(to==='living'||to==='bedroom')this.light=.27;
  const crossing=this.walk(goal,1.32,{follow:false});
  const step=this.job.step;
  this.job.step=f=>{step(f);this.fade=Math.max(0,1-f*3);this.door=1-f};
  await crossing;this.faceEach();
  if(to==='living')await this.tween(.75,f=>this.light=lerp(.27,1,f));
 }
 async enter(scene,place,initial=false){
  const prior=this.place, old=this.people.map(p=>({...p})), cam=this.cam;
  if(initial){
   this.setScene(scene,place);this.fade=1;this.people[0].x=30;this.people[0].pose='walk';this.people[0].face=1;
   await this.tween(2.05,f=>{this.fade=Math.max(0,1-f*4);this.people[0].x=lerp(30,344,ease(f))});
   this.people[0].pose='idle';this.people[0].face=-1;return;
  }
  if(scene===12||scene===13){
   await this.doorMove(place);this.scene=scene;return;
  }
  if(scene===7){
   await this.doorMove('cafeOut');this.scene=scene;return;
  }
  if(scene===14){
   const previous=this.light;
   await this.tween(.95,f=>{this.light=lerp(previous,.57,f);this.fade=f});
   this.setScene(scene,place);this.fade=1;
   await this.tween(1.35,f=>{this.fade=1-f;this.cam=f*24});
   return;
  }
  if(prior===place&&scene===5){this.scene=scene;return}
  if(prior===place&&scene===6){
   this.scene=scene;this.people[0].pose='idle';await this.tween(.72,f=>{this.people[0].arm=8*Math.sin(f*Math.PI);if(f>.55)this.flower=0});return;
  }
  if(prior===place){
   this.scene=scene;const lead=this.people[0].x>this.people[1].x;
   const offset=scene===2||scene===3||scene===9?75:0;
   await this.walk(lead?[286+offset,251+offset]:[251+offset,286+offset],1.25,{follow:true});
   this.faceEach();return;
  }
  if(scene===1){
   this.setScene(scene,place);this.people[0].x=344;this.people[1].x=-24;this.cam=-24;this.fade=.75;
   const entering=this.walk([null,275],1.65);
   const step=this.job.step;
   this.job.step=f=>{step(f);this.fade=Math.max(0,.75-f*3);this.cam=lerp(-24,29,ease(f))};
   await entering;this.faceEach();return;
  }
  this.people.forEach(p=>{p.arm=0;p.lean=0});
  const lead=old[0].x>=old[1].x;
  await this.walk(lead?[W+cam-28,W+cam-63]:[W+cam-63,W+cam-28],1.36,{follow:true});
  if(scene===4){
   const starting=this.cam;
   const positions=this.people.map(p=>p.x-starting);
   this.people.forEach(p=>{p.pose='walk';p.face=1});
   await this.tween(.9,f=>{
    const slide=ease(f);
    this.slide={next:place,offset:slide*W};
    this.people.forEach((p,i)=>p.x=starting+positions[i]+(52-W)*slide);
   });
   this.slide=null;this.setScene(scene,place);
   this.people.forEach((p,i)=>p.x=positions[i]+52-W);
   await this.walk([236,201],1.35);this.faceEach();return;
  }
  await this.tween(.36,f=>this.fade=f);
  this.setScene(scene,place);this.fade=1;
  const goals=this.people.map(p=>p.x);
  this.people[0].x=lead?15:-18;this.people[1].x=lead?-18:15;
  const entering=this.walk(goals,scene===8?1.9:1.42,{follow:!indoor.includes(place)});
  const step=this.job.step;
  this.job.step=f=>{step(f);this.fade=Math.max(0,1-f*3)};
  await entering;this.faceEach();
 }
 async cue(id){
  if(id==='cafeDoor'){await this.doorMove('cafe');return}
  if(id==='cafeSit'){
   await this.walk([292,181],.9);this.faceEach();this.people[0].arm=9;
   await this.sit([1],.32);this.people[0].arm=0;await this.sit([0],.36);return;
  }
  if(id==='sofa'){await this.walk([245,209],.7);this.faceEach();await this.sit([0]);return}
  if(id==='bedSit'){await this.walk([248,218],.75);this.faceEach();await this.sit([0,1]);return}
  if(id==='bench'){
   await this.walk([248,218],.75);this.people.forEach(p=>p.face=1);await this.sit([0,1]);
   await this.tween(2.8,f=>{this.dusk=f*.82;this.cam=f*10});return;
  }
  if(id==='breeze'){
   this.audio.effect('wind');await this.tween(1.35,f=>this.people.forEach(p=>p.wind=Math.sin(f*12)*3));return;
  }
  if(id==='lights'){
   this.audio.effect('spark');await this.tween(1.2,f=>{this.light=.27+.73*ease(f);this.effect={type:'spark',f,x:290,y:100}});this.effect=null;return;
  }
  if(id==='houseReveal'){await this.tween(.9,f=>this.cam=23*ease(f));return}
  if(id==='final'){
   await this.tween(.46,f=>this.people.forEach(p=>{p.pose='idle';p.seat=1-ease(f)}));
   this.join();this.audio.effect('ending');
   await this.tween(2.0,f=>{this.zoom=1-.1*f;this.effect={type:'final',f,x:235,y:144}});return;
  }
  const r=reactions[id];
  if(!r)return;
  let [a,s]=this.people;
  this.people.forEach(p=>{p.arm=0;p.lean=0;delete p.hand;delete p.farHand});
  a.emotion=r.a||'smile';s.emotion=r.s||'smile';
  const order=a.x<s.x?-1:1;
  const middle=clamp((a.x+s.x)/2,100,363);
  const spaced=gap=>[middle+order*gap/2,middle-order*gap/2];
  if(['hug','hands','lean','selfie','flower','flowerHug','approach','sit'].includes(r.gesture)){
   const gap=r.gesture==='hands'?30:r.gesture==='lean'?27:r.gesture==='flower'?38:r.gesture==='selfie'?24:27;
   if(r.seated&&id!=='bedHug'){
    const target=spaced(gap), start=[a.x,s.x];
    const initial=this.people.map(p=>p.pose==='sit'?1:0);
    await this.tween(.43,f=>this.people.forEach((p,i)=>{p.x=lerp(start[i],target[i],ease(f));p.seat=lerp(initial[i],1,ease(f));p.pose=f===1?'sit':'idle'}));
   }else await this.walk(spaced(gap),id==='hug'?.42:.57);
  }
  if(r.gesture==='prank'){
   await this.walk([null,a.x+38],.93,{run:false});a.emotion='surprised';
  }
  if(r.gesture==='race'){
   await this.walk([null,s.x+62],.57,{run:true,follow:true});
   await this.walk([s.x-27,null],.7,{run:true,follow:true});
  }
  if(['flower','flowerHug'].includes(r.gesture)){
   this.faceEach();
   await this.tween(.67,f=>{
    const reach=ease(Math.min(1,f*1.7));
    const gap=Math.abs(a.x-s.x)/2;
    a.hand={x:lerp(4,gap-1,reach),y:lerp(-24,-34,reach)};
    s.hand={x:lerp(3,gap+1,reach),y:lerp(-26,-34,reach)};
    if(f>.68)this.flower=1;
   });
  }
  if(r.walk){
   const [na,ns]=r.gesture==='hands'?spaced(30):[a.x,s.x];
   a.x=na;s.x=ns;
   await this.walk([a.x+r.walk,s.x+r.walk],.88,{hands:r.gesture==='hands',follow:true});
  }
  this.faceEach();
  if(r.gesture==='watch')this.people.forEach(p=>p.face=1);
  if(r.effect==='wind')this.people.forEach(p=>p.wind=2);
  if(r.gesture==='hands')this.join();
  if(r.gesture==='selfie'){a.face=s.face=Math.sign(a.x-s.x)}
  if(r.gesture==='lean'){a.face=s.face=Math.sign(a.x-s.x)}
  const cam=this.cam;
  this.audio.effect(r.effect||'spark');
  await this.tween(r.time||1.12,f=>{
   if(r.effect)this.effect={type:r.effect,f,x:middle,y:Math.min(a.y,s.y)-72,from:s.x,to:a.x};
   if(r.gesture==='flower'){
    a.hand={x:lerp(a.hand.x,3,f*.18),y:lerp(-34,-27,f)};
    s.hand={x:lerp(s.hand.x,10,f*.12),y:lerp(-34,-31,f)};
   }
   if(r.gesture==='hug'||r.gesture==='flowerHug'){
    this.hug(ease(clamp(f*5))*ease(clamp((1-f)*5)));
    if(r.gesture==='flowerHug')s.hand={x:7,y:-31};
   }
   if(r.gesture==='lean'){s.lean=8*ease(Math.min(1,f*2.5));a.lean=1.5*ease(f)}
   if(r.gesture==='selfie'){a.hand={x:lerp(4,28,ease(Math.min(1,f*4))),y:lerp(-29,-52,ease(Math.min(1,f*4)))};s.lean=3}
   if(r.gesture==='wave')this.people.forEach(p=>p.arm=13+Math.sin(f*28)*5);
   if(r.gesture==='look')s.lean=Math.sin(f*Math.PI)*2;
   if(r.pan)this.cam=cam+r.pan*ease(f);
  });
  if(id==='bedHug')await this.sit([0,1],.42);
  if(r.effect==='wind')this.people.forEach(p=>p.wind=0);
  if(['selfie','wave','hug','flowerHug'].includes(r.gesture))this.people.forEach(p=>{p.arm=0;p.lean=0;delete p.hand;delete p.farHand});
  if(r.effect!=='photo')this.effect=null;
 }
 draw(){
  const {ctx,art:draw,cam,t}=this;
  ctx.save();ctx.imageSmoothingEnabled=false;
  if(this.zoom!==1){draw.box(0,0,W,H,'#392b42');ctx.translate(W/2,H/2);ctx.scale(this.zoom,this.zoom);ctx.translate(-W/2,-H/2)}
  if(this.slide){
   ctx.save();ctx.translate(-Math.round(this.slide.offset),0);
   for(const [place,camera] of [[this.place,cam],[this.slide.next,0]]){
    ctx.save();ctx.beginPath();ctx.rect(0,0,W,H);ctx.clip();
    draw.world(place,t,camera,this);
    ctx.restore();ctx.translate(W,0);
   }
   ctx.restore();
  }else draw.world(this.place,t,cam,this);
  const flowerForeground=this.scene===6&&this.people.every(p=>p.pose!=='sit');
  if(this.place==='cafe'&&flowerForeground)draw.cafeTable(cam,t);
  for(const p of this.people)if(!p.hidden)sprite(ctx,draw,{...p,x:p.x-cam},t);
  if(this.place==='cafe'&&!flowerForeground)draw.cafeTable(cam,t);
  if(this.flower!==null){
   const p=this.people[this.flower], hand=handAnchor(p,t);
   flower(draw,p.x-cam+p.face*hand.x,p.y+hand.y-9);
  }
  if(this.effect)this.drawEffect(this.effect);
  else if(this.scene===14&&this.zoom<1)this.drawEffect({type:'final',f:(Math.sin(t*.8)+1)/2,x:235,y:144});
  if(this.fade)draw.box(-70,-40,W+140,H+80,'rgba(29,21,41,'+this.fade+')');
  ctx.restore();
 }
 drawEffect(e){
  const {box,oval,pixelHeart}=this.art;
  const x=e.x-this.cam, y=e.y, f=e.f;
  if(e.type==='question'){this.ctx.font='bold 18px monospace';this.ctx.fillStyle='#ffe5ae';this.ctx.fillText('?',e.to-this.cam-3,y-10);return}
  if(e.type==='send'){pixelHeart(lerp(e.from,e.to,ease(f))-this.cam-4,y-13-Math.sin(f*Math.PI)*25,2);return}
  if(e.type==='photo'){
   if(f<.45){
    const p=this.people[0], hand=handAnchor(p,this.t), px=p.x-this.cam+p.face*hand.x,py=p.y+hand.y-8;
    box(px-4,py-3,8,12,'#38273d');box(px-3,py-2,6,9,'#a995ac');box(px-2,py-1,2,2,'#49364b');box(px+1,py,1,1,'#f4d8b4');return;
   }
   if(f<.54&&!this.reduced)box(0,0,W,H,'#ffe8bc32');
   box(x-28,47,56,63,'#fff0dc');box(x-24,51,48,45,'#d8a3ad');box(x-24,82,48,14,'#e2b994');oval(x-10,73,7,10,'#625366');oval(x+9,73,8,11,'#594359');box(x-12,75,8,5,'#e5b498');box(x+5,74,8,5,'#bc8067');pixelHeart(x-3,58);
   return;
  }
  if(e.type==='bubble'){
   oval(x,83,34,22,'#f5dad2');oval(x,83,31,19,'#a97b9b');oval(x+7,83,9,9,'#ffc39a');box(x-24,85,48,8,'#9e7f9b');box(x-19,89,37,1,'#f6bca4');return;
  }
  if(e.type==='wind'){
   for(let i=0;i<6;i++)box(x-63+f*96+i*10,y+10+(i%3)*12,5+i%3,1,'#fff1c990');
   return;
  }
  for(let i=0;i<7;i++){
   const px=x+(i-3)*10+Math.sin(f*4+i)*7,py=e.type==='dust'?224-f*10:y-9-f*42+(i%3)*10;
   if(e.type==='heart'||e.type==='final'){pixelHeart(px,py,1,i%2?'#ffbed1':'#ee91b1')}
   else{box(px-2,py,5,1,e.type==='dust'?'#e2b993':'#ffda9f');box(px,py-2,1,5,'#fff0cb')}
  }
  if(e.type==='final'){
   box(x-6,y-20,13,2,'#f9d895');box(x-1,y-25,3,12,'#f9d895');box(x-2,y-21,5,4,'#fff0c4');
  }
 }
}

function thumbnail(canvas,scene,place){
 const director=new Director(canvas,{effect(){}});
 director.setScene(scene,place);director.t=1.8;
 if(scene===12||scene===13)director.people.forEach(p=>p.pose='sit');
 director.draw();
}

return { reactions, Director, thumbnail };
})();
units["src/audio.js"] = (()=>{
const themes={
 dawn:[60,64,67,72,69,67,64,62],street:[65,69,72,76,74,72,69,67],
 cafeOut:[60,64,67,71,69,67,64,62],cafe:[57,60,64,67,65,64,60,62],
 sea:[62,66,69,74,73,69,66,64],sunset:[57,60,64,69,67,64,62,60],
 evening:[55,59,62,67,66,62,59,57],living:[60,65,69,72,71,69,65,64],
 bedroom:[55,60,64,67,65,64,60,59],ending:[60,64,67,72,71,67,64,72]
};
const effects={
 click:[79], type:[69], steps:[43,40,43],door:[49,42,53],photo:[92,51],
 heart:[74,81,86],send:[69,76,83],spark:[81,86,90],question:[62,68,71],
 wind:[55,57],dust:[43,46],bubble:[65,72,77],ending:[60,64,67,72,76]
};
class Audio {
 constructor(preferences){this.preferences=preferences;this.place='dawn';this.beat=0}
 unlock(){
  const Context=window.AudioContext||window.webkitAudioContext;
  if(!Context)return;
  if(!this.context){
   this.context=new Context();
   this.timer=setInterval(()=>this.music(),430);
  }
  if(this.context.state==='suspended')this.context.resume().catch(()=>{});
 }
 note(midi,delay,duration,volume,type='sine'){
  const context=this.context;
  if(!context||context.state!=='running'||!volume)return;
  const osc=context.createOscillator(),gain=context.createGain(),at=context.currentTime+delay;
  osc.type=type;osc.frequency.value=440*2**((midi-69)/12);
  gain.gain.setValueAtTime(.0001,at);gain.gain.exponentialRampToValueAtTime(volume,at+.035);
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  osc.connect(gain).connect(context.destination);osc.start(at);osc.stop(at+duration+.01);
 }
 noise(duration,frequency,volume){
  const context=this.context;
  if(!context||context.state!=='running'||!volume)return;
  const samples=context.createBuffer(1,Math.ceil(context.sampleRate*duration),context.sampleRate);
  const data=samples.getChannelData(0);
  for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
  const source=context.createBufferSource(),filter=context.createBiquadFilter(),gain=context.createGain(),at=context.currentTime;
  source.buffer=samples;filter.type='lowpass';filter.frequency.value=frequency;gain.gain.setValueAtTime(.0001,at);
  gain.gain.exponentialRampToValueAtTime(volume,at+duration*.25);gain.gain.exponentialRampToValueAtTime(.0001,at+duration);
  source.connect(filter).connect(gain).connect(context.destination);source.start();
 }
 music(){
  if(this.paused||document.hidden)return;
  const {music,sound,volume}=this.preferences;
  const theme=themes[this.place]||themes.dawn,n=this.beat++%8;
  if(music){
   if(n%4===0)this.note(theme[0]-12,0,1.4,.045*volume);
   if(n%2===0||n===7)this.note(theme[n],.025,.76,.036*volume,'triangle');
  }
  if(sound&&(this.place==='sea'||this.place==='sunset')&&n%4===0)this.noise(1.5,650,.08*volume);
 }
 effect(name){
  if(!this.preferences.sound||this.paused)return;
  const volume=this.preferences.volume;
  if(name==='wind'||name==='steps'||name==='photo')this.noise(name==='wind'?.9:.16,name==='photo'?3100:420,volume*.12);
  for(const [i,n] of (effects[name]||[]).entries())this.note(n,i*.09,name==='type'?.045:.18,volume*(name==='type'?.009:.028),name==='steps'?'triangle':'sine');
 }
}

return { Audio };
})();
units["src/save.js"] = (()=>{
const { scenes } = units["src/story.js"];

const memoryCards=[
 [1,'أول مقابلة','وأخيرًا شوفنا بعض ♡'],
 [2,'مشينا سوا','أحلى مشوار هو اللي بنمشيه سوا.'],
 [3,'ذكرى صغيرة','ضحكة وصورة وذكرى.'],
 [5,'الديت في الكافيه','قعدة صغيرة وكلام كتير.'],
 [6,'وردة','وردة ليكي.'],
 [9,'مشية ع البحر','خطواتنا جنب البحر.'],
 [10,'الغروب','غروب مش هيتنسي.'],
 [12,'ركننا الهادي','آخر اليوم... وأحلى هدوء.']
];
const saveKey='our-day-together:v1';
const optionsKey='our-day-together:options';
const defaultPreferences={music:true,sound:true,volume:.45,reduced:false};
const fresh=()=>({version:1,scene:0,index:0,branch:-1,picks:{},completed:[],memories:[],chapter:1,visual:null});
function read(storage,key){
 try{return JSON.parse(storage.getItem(key))}catch{return null}
}
function write(storage,key,value){
 try{storage.setItem(key,JSON.stringify(value))}catch{/* Storage may be unavailable. */}
}
function remove(storage,key){
 try{storage.removeItem(key)}catch{/* Storage may be unavailable. */}
}
function validate(value){
 if(!value||value.version!==1||!Number.isInteger(value.scene)||!Number.isInteger(value.index)||!Number.isInteger(value.branch))return null;
 const s=scenes[value.scene],step=s?.steps[value.index];
 if(!s||value.index<0||value.index>s.steps.length||value.branch< -1)return null;
 if(!value.picks||typeof value.picks!=='object'||Array.isArray(value.picks)||!Array.isArray(value.completed)||!Array.isArray(value.memories))return null;
 const picks={};
 for(const c of scenes.flatMap(s=>s.steps.filter(x=>x.options))){
  if(c.options.some(o=>o.id===value.picks[c.id]))picks[c.id]=value.picks[c.id];
 }
 if(value.branch>=0&&!step?.options?.find(o=>o.id===picks[step.id])?.lines[value.branch])return null;
 const v=value.visual;
 if(v&&(!['dawn','street','cafeOut','cafe','sea','sunset','evening','living','bedroom'].includes(v.place)
  || !Array.isArray(v.people)||v.people.length!==2
  || v.people.some((p,i)=>!p||p.name!==['Anas','Sama'][i]||!Number.isFinite(p.x)||!Number.isFinite(p.y)||![1,-1].includes(p.face))
  || ![v.cam,v.dusk,v.light,v.zoom].every(Number.isFinite) || ![null,0,1].includes(v.flower)))return null;
 const completed=[...new Set(value.completed.filter(n=>Number.isInteger(n)&&n>=0&&n<=value.scene))];
 return {...fresh(),...value,visual:v||null,chapter:s.chapter,picks,completed,memories:memoryCards.map(c=>c[0]).filter(n=>completed.includes(n))};
}
function markComplete(progress){
 if(!progress.completed.includes(progress.scene))progress.completed.push(progress.scene);
 progress.memories=memoryCards.map(c=>c[0]).filter(n=>progress.completed.includes(n));
}

return { memoryCards, saveKey, optionsKey, defaultPreferences, fresh, read, write, remove, validate, markComplete };
})();
units["src/main.js"] = (()=>{
const { scenes } = units["src/story.js"];
const { Director, thumbnail } = units["src/director.js"];
const { Audio } = units["src/audio.js"];
const { defaultPreferences, fresh, markComplete, memoryCards, optionsKey, read, remove, saveKey, validate, write } = units["src/save.js"];

const $=id=>document.getElementById(id);
const hud=$('hud'),title=$('title'),overlay=$('overlay'),content=$('modal-content');
let storage;
try{storage=window.localStorage}catch{/* Keep playing without persistence. */}
const storedOptions=read(storage,optionsKey);
const preferences={...defaultPreferences,reduced:matchMedia('(prefers-reduced-motion: reduce)').matches};
for(const key of ['music','sound','reduced'])if(typeof storedOptions?.[key]==='boolean')preferences[key]=storedOptions[key];
if(typeof storedOptions?.volume==='number')preferences.volume=Math.min(1,Math.max(0,storedOptions.volume));
const audio=new Audio(preferences),director=new Director($('world'),audio);
director.reduced=preferences.reduced;
let progress=validate(read(storage,saveKey));
let mode='boot',lockedUntil=0,typing=null,last=0;
const chapterLabels=['المقابلة','الديت','ع البحر','في البيت'];
const select=(tag,txt='',cls='')=>{const node=document.createElement(tag);node.textContent=txt;node.className=cls;return node};
function button(text,click,cls=''){
 const result=select('button',text,cls);
 result.type='button';result.addEventListener('click',()=>{audio.unlock();click()});
 return result;
}
function actions(...buttons){
 const row=select('div','','actions');row.append(...buttons);return row;
}
function checkpoint(){
 progress.visual=director.snapshot();write(storage,saveKey,progress);
}
function setChapter(index){
 const chapter=scenes[index].chapter;
 $('chapter').textContent='الفصل '+['١','٢','٣','٤'][chapter-1]+' · '+chapterLabels[chapter-1];
}
function pauseWorld(enabled){
 audio.paused=enabled;
}
function open(label){
 $('overlay-title').textContent=label;
 content.replaceChildren();pauseWorld(true);overlay.showModal();
}
$('close').onclick=()=>overlay.close();
overlay.addEventListener('close',()=>pauseWorld(overlay.open));
$('settings').onclick=()=>{
 audio.unlock();open('الإعدادات');
 const list=select('div','','settings-list');
 for(const [key,label] of [['music','الموسيقى'],['sound','المؤثرات الصوتية'],['reduced','حركة أقل'],['volume','مستوى الصوت']]){
  const row=select('label',label),input=document.createElement('input');
  if(key==='volume'){input.type='range';input.min=0;input.max=1;input.step=.05;input.value=preferences[key]}
  else{input.type='checkbox';input.checked=preferences[key]}
  input.addEventListener('input',()=>{preferences[key]=key==='volume'?Number(input.value):input.checked;director.reduced=preferences.reduced;write(storage,optionsKey,preferences)});
  row.append(input);list.append(row);
 }
 if(progress?.memories.length)list.append(button('ذكريات يومنا ✨',()=>{overlay.close();queueMicrotask(gallery)}));
 if(['typing','ready','choice'].includes(mode))list.append(button('ارجعي للبداية',()=>{
  overlay.close();typing=null;director.setScene(0,'dawn');audio.place='dawn';menu();
 }));
 content.append(list);
};
function gallery(){
 open('ذكريات يومنا ✨');pauseWorld(true);
 const grid=select('div','','gallery');
 for(const [index,name,caption] of memoryCards){
  const card=select('article'), unlocked=progress?.memories.includes(index);
  if(unlocked){
   const canvas=document.createElement('canvas');canvas.width=480;canvas.height=270;
   canvas.setAttribute('role','img');canvas.setAttribute('aria-label',name);
   thumbnail(canvas,index,scenes[index].place);card.append(canvas);
  }
  card.append(select('h3',name),select('p',unlocked?caption:'لسه مقفولة'));grid.append(card);
 }
 content.append(grid);
}
function secondChapterLink(){
 const link=select('a','شابتر ٢ — المشوار ده ليكي','chapter-link');
 link.href='./chapter2.html';return link;
}
function menu(){
 mode='menu';$('chapter').textContent='';title.hidden=false;
 const choices=progress?[button('كمّلي حكايتنا ♡',()=>start(false),'primary'),button('ابدئي من الأول',()=>start(true))]:[button('ابدئي حكايتنا ♡',()=>start(true),'primary')];
 if(progress?.memories.length)choices.push(button('ذكريات يومنا ✨',gallery));
 hud.replaceChildren(select('p','يوم صغير... وذكريات كتير مستنيانا ♡'),actions(...choices,secondChapterLink()));
}
function start(restart){
 if(!['menu','ending'].includes(mode))return;
 mode='busy';title.hidden=true;audio.effect('click');
 if(restart){
  remove(storage,saveKey);progress=fresh();director.setScene(0,'dawn');
  director.effect={type:'heart',f:.2,x:344,y:148};
 }else{
  director.setScene(progress.scene,scenes[progress.scene].place);director.restore(progress.visual);
 }
 setChapter(progress.scene);audio.place=director.place;show();
}
function line(entry){
 mode='typing';
 const text=select('p');text.setAttribute('aria-label',entry.text);
 const speaker=entry.speaker?select('p',entry.speaker==='Anas'?'أنس':'سما','speaker '+(entry.speaker==='Sama'?'sama':'')):null;
 hud.replaceChildren(...(speaker?[speaker]:[]),text,actions(button('كمّلي ›',advance,'primary')));
 const chars=Array.from(entry.text);
 typing={text,chars,start:performance.now(),shown:0};
 if(director.reduced)finishTyping();
}
function finishTyping(){
 if(!typing)return;
 typing.text.textContent=typing.chars.join('');typing=null;mode='ready';
}
function ending(){
 markComplete(progress);checkpoint();
 mode='ending';title.hidden=false;title.querySelector('h1').innerHTML='Our Day<br>Together ♡';
 hud.replaceChildren(select('p','يمكن اليوم خلص...'),select('p','بس لسه عندنا حكايات كتير.'),select('p','شكرًا على أحلى يوم يا سما ♡'),
  actions(button('نعيش اليوم من أول وجديد ♡',()=>{
   mode='boot';progress=null;remove(storage,saveKey);hud.replaceChildren();title.hidden=true;
   title.querySelector('h1').innerHTML='Our Day<br>Together';audio.place='dawn';
   director.enter(0,'dawn',true).then(menu);
  },'primary'),button('ذكريات يومنا ✨',gallery),secondChapterLink()));
}
async function show(){
 if(progress.scene!==0)director.effect=director.effect?.type==='photo'?director.effect:null;
 const scene=scenes[progress.scene],step=scene.steps[progress.index];
 if(!step){
  mode='busy';hud.replaceChildren();
  if(progress.scene===scenes.length-1){
   if(!progress.completed.includes(progress.scene)){audio.place='ending';await director.cue('final')}
   ending();return;
  }
  markComplete(progress);checkpoint();
  const next=progress.scene+1;
  await director.enter(next,scenes[next].place);
  progress.scene=next;progress.index=0;progress.branch=-1;progress.chapter=scenes[next].chapter;
  audio.place=director.place;setChapter(next);checkpoint();show();return;
 }
 if(step.motion){
  mode='busy';hud.replaceChildren();await director.cue(step.motion);
  audio.place=director.place;progress.index++;checkpoint();show();return;
 }
 checkpoint();
 if(step.text){line(step);return}
 if(progress.branch>=0){
  const option=step.options.find(o=>o.id===progress.picks[step.id]);
  line(option.lines[progress.branch]);return;
 }
 mode='choice';
 const menu=actions(...step.options.map(o=>button(o.label,()=>choose(step,o))));
 menu.classList.add('choices');hud.replaceChildren(select('p',step.prompt,'speaker'),menu);
}
async function choose(step,option){
 if(mode!=='choice'||overlay.open)return;
 mode='busy';hud.replaceChildren();audio.effect('click');
 await director.cue(option.motion);
 progress.picks[step.id]=option.id;
 progress.branch=0;checkpoint();show();
}
function advance(){
 if(overlay.open||!['typing','ready'].includes(mode)||performance.now()<lockedUntil)return;
 audio.unlock();audio.effect('click');lockedUntil=performance.now()+170;
 if(mode==='typing'){finishTyping();return}
 const step=scenes[progress.scene].steps[progress.index];
 if(progress.branch>=0){
  const option=step.options.find(o=>o.id===progress.picks[step.id]);
  progress.branch++;
  if(progress.branch>=option.lines.length){progress.branch=-1;progress.index++}
 }else progress.index++;
 show();
}
hud.addEventListener('click',event=>{if(!event.target.closest('button')&&event.target.closest('p'))advance()});
document.addEventListener('keydown',event=>{
 if(event.repeat||overlay.open)return;
 if(event.key==='Escape'){$('settings').click();return}
 if(['Enter',' '].includes(event.key)&&!event.target.closest('button,input')&&['typing','ready'].includes(mode)){
  event.preventDefault();advance();
 }
 if(mode==='choice'&&/^[1-3]$/.test(event.key))hud.querySelectorAll('button')[Number(event.key)-1]?.click();
});
function frame(now){
 const delta=last?Math.min(.05,(now-last)/1000):0;last=now;
 if(!overlay.open&&!document.hidden){
  director.update(delta);
  if(typing){
   const n=Math.floor((now-typing.start)/31);
   if(n>=typing.chars.length)finishTyping();
   else if(n>typing.shown){
    typing.shown=n;typing.text.textContent=typing.chars.slice(0,n).join('');
    if(n%4===0)audio.effect('type');
   }
  }
  director.draw();
 }else if(typing)typing.start+=delta*1000;
 requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
director.enter(0,'dawn',true).then(menu);


return {  };
})();
})();
