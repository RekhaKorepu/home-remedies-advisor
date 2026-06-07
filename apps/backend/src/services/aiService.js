const { GoogleGenerativeAI } = require("@google/generative-ai");

// Move initialization inside the action to ensure process.env is ready
const getModel = () => {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  // Using gemini-3.1-flash-lite on v1beta API as requested
  return genAI.getGenerativeModel(
    { model: "gemini-3.1-flash-lite" },
    { apiVersion: "v1beta" }
  );
};

const REMEDIES_DATABASE = {
  "cold": {
    summary: "For a standard common cold, the priority is to relieve congestion, reduce inflammation, and stay hydrated.",
    remedies: [
      {
        name: "Warm Ginger Honey Tea",
        ingredients: ["Fresh Ginger", "Organic Honey", "Hot Water", "Lemon"],
        steps: [
          "Grate a small piece of fresh ginger into a cup.",
          "Add boiling water and let it steep for 5 minutes.",
          "Stir in one tablespoon of honey and a squeeze of lemon juice.",
          "Sip slowly while warm."
        ],
        dosage: "Drink 2-3 times a day",
        reliefTime: "within 30-60 minutes"
      },
      {
        name: "Steam Inhalation with Eucalyptus Oil",
        ingredients: ["Hot Water", "2-3 drops Eucalyptus Oil", "Large Towel"],
        steps: [
          "Fill a large bowl with steaming hot water.",
          "Add 2-3 drops of eucalyptus oil.",
          "Cover your head with a towel, lean over the bowl, and close your eyes.",
          "Breathe deeply through your nose for 5-10 minutes."
        ],
        dosage: "Perform 1-2 times daily, especially before bedtime",
        reliefTime: "Immediate nasal relief"
      }
    ],
    dietaryAdvice: [
      "Drink warm fluids like herbal teas, broths, and warm water.",
      "Avoid cold beverages, dairy products, and sugary drinks which can thicken mucus.",
      "Consume vitamin C-rich fruits like oranges and strawberries if tolerated."
    ],
    lifestyleTips: [
      "Get plenty of rest and sleep at least 8 hours a day.",
      "Use an extra pillow to elevate your head while sleeping to ease congestion.",
      "Keep a room humidifier running to moisten the air."
    ],
    doctorWarning: "Seek immediate medical attention if you experience difficulty breathing, chest pain, a high fever that won't come down, or if symptoms persist beyond 10 days."
  },
  "fever": {
    summary: "Fever is a natural response of the body fighting infection. Focus on preventing dehydration and keeping the body comfortable.",
    remedies: [
      {
        name: "Cool Sponge Bath",
        ingredients: ["Lukewarm Water", "Soft Washcloth"],
        steps: [
          "Soak a clean washcloth in lukewarm water (never use cold water or rubbing alcohol).",
          "Wring out the excess water and gently sponge the forehead, underarms, and groin area.",
          "Re-dampen the cloth as it warms up."
        ],
        dosage: "Apply for 15-20 minutes at a time",
        reliefTime: "within 20-30 minutes"
      },
      {
        name: "Hydration Therapy",
        ingredients: ["Water", "Coconut Water", "Electrolyte Solution"],
        steps: [
          "Drink small sips of water or electrolyte-rich fluids continuously.",
          "Avoid drinking large amounts at once to prevent nausea."
        ],
        dosage: "Drink 8-10 ounces every hour while awake",
        reliefTime: "Helps prevent dehydration immediately"
      }
    ],
    dietaryAdvice: [
      "Eat simple, light foods such as chicken broth, crackers, or applesauce.",
      "Avoid heavy, fatty, or highly seasoned foods that require extra energy to digest."
    ],
    lifestyleTips: [
      "Dress in a single layer of loose, breathable clothing.",
      "Use a light sheet instead of heavy blankets unless experiencing chills.",
      "Keep the room temperature cool and comfortable (around 68-70°F)."
    ],
    doctorWarning: "Consult a doctor immediately if the fever exceeds 103°F (39.4°C) for adults, or 100.4°F (38°C) for infants under 3 months, or if accompanied by a stiff neck, confusion, or breathing trouble."
  },
  "headache": {
    summary: "Headaches can be caused by tension, dehydration, or stress. Relaxation and targeted pressure relief are key home treatments.",
    remedies: [
      {
        name: "Cold or Warm Compress",
        ingredients: ["Ice Pack", "Heating Pad"],
        steps: [
          "If you have a migraine, place a cold pack on your forehead or temples.",
          "If you have a tension headache, place a warm heating pad on your neck or the back of your head.",
          "Keep in place and rest quietly."
        ],
        dosage: "Apply for 15 minutes, then take a 15-minute break",
        reliefTime: "within 15-30 minutes"
      },
      {
        name: "Peppermint Oil Massage",
        ingredients: ["2 drops Peppermint Essential Oil", "1 teaspoon Carrier Oil (like Coconut or Almond oil)"],
        steps: [
          "Mix the peppermint oil with the carrier oil.",
          "Gently massage the mixture onto your forehead, temples, and the back of your neck.",
          "Wash your hands thoroughly after application and avoid contact with eyes."
        ],
        dosage: "Apply once at the onset of headache",
        reliefTime: "within 20-30 minutes"
      }
    ],
    dietaryAdvice: [
      "Drink a large glass of water immediately, as dehydration is a primary trigger.",
      "Avoid aged cheeses, chocolate, processed meats, and artificial sweeteners which can trigger headaches.",
      "Consider a small cup of tea or coffee, as a little caffeine can sometimes help alleviate headache pain."
    ],
    lifestyleTips: [
      "Rest in a quiet, dark, and well-ventilated room.",
      "Practice deep breathing exercises to relieve tension.",
      "Limit screen time on phones, computers, and TVs."
    ],
    doctorWarning: "Seek urgent care if the headache is sudden and extremely severe ('thunderclap' headache), or if it follows a head injury, or is accompanied by fever, stiff neck, confusion, or difficulty speaking."
  },
  "cough": {
    summary: "A cough is the body's way of clearing the airways. Soothing the irritated throat tissues and thinning mucus are the primary goals.",
    remedies: [
      {
        name: "Warm Salt Water Gargle",
        ingredients: ["1/2 teaspoon Salt", "8 oz Warm Water"],
        steps: [
          "Dissolve the salt fully in the warm water.",
          "Gargle a mouthful of the solution for 30 seconds, then spit it out.",
          "Do not swallow the water."
        ],
        dosage: "Gargle 3-4 times a day",
        reliefTime: "Temporary relief within 5-10 minutes"
      },
      {
        name: "Honey and Black Pepper Syrup",
        ingredients: ["1 tablespoon Organic Honey", "A pinch of freshly ground Black Pepper"],
        steps: [
          "Mix the honey and black pepper together in a small bowl.",
          "Consume the mixture directly and swallow slowly to coat the throat."
        ],
        dosage: "Take 1-2 times daily as needed",
        reliefTime: "within 15-30 minutes"
      }
    ],
    dietaryAdvice: [
      "Drink warm herbal teas (like chamomile or thyme) and warm broths.",
      "Avoid dry, crumbly, or spicy foods that can trigger coughing fits.",
      "Limit dairy products if you feel they increase mucus production."
    ],
    lifestyleTips: [
      "Use a cool-mist humidifier in your bedroom to keep the air moist.",
      "Prop your head up with extra pillows when lying down to reduce coughing.",
      "Avoid exposure to cigarette smoke, dust, and chemical fumes."
    ],
    doctorWarning: "Consult a healthcare provider if your cough lasts longer than 3 weeks, is accompanied by a persistent fever, or if you cough up blood or thick, foul-smelling mucus."
  },
  "indigestion": {
    summary: "Indigestion (dyspepsia) involves discomfort in the upper abdomen. Focus on soothing the stomach lining and promoting digestion.",
    remedies: [
      {
        name: "Chamomile or Peppermint Tea",
        ingredients: ["1 Chamomile or Peppermint Tea Bag", "Hot Water"],
        steps: [
          "Steep the tea bag in hot water for 5-7 minutes.",
          "Remove the bag and let it cool to a comfortable drinking temperature.",
          "Sip slowly after meals."
        ],
        dosage: "Drink 1 cup after heavy meals or at onset of discomfort",
        reliefTime: "within 20-40 minutes"
      },
      {
        name: "Baking Soda Solution",
        ingredients: ["1/2 teaspoon Baking Soda", "4 oz Warm Water"],
        steps: [
          "Stir the baking soda into the water until completely dissolved.",
          "Drink the solution slowly to help neutralize excess stomach acid."
        ],
        dosage: "Use occasionally for acute indigestion (do not exceed 2 doses per day)",
        reliefTime: "within 10-15 minutes"
      }
    ],
    dietaryAdvice: [
      "Eat smaller, more frequent meals instead of large ones.",
      "Avoid triggers like fried foods, carbonated drinks, citrus, caffeine, and chocolate.",
      "Incorporate ginger or fennel seeds into your diet to naturally aid digestion."
    ],
    lifestyleTips: [
      "Do not lie down immediately after eating; wait at least 2-3 hours.",
      "Avoid tight clothing that constricts your abdomen.",
      "Go for a gentle 15-minute walk after meals to encourage digestion."
    ],
    doctorWarning: "Seek immediate medical attention if indigestion is accompanied by shortness of breath, sweating, chest pain radiating to the jaw/arm, or black tarry stools."
  },
  "sore throat": {
    summary: "Sore throats are usually viral in origin. Soothing the throat and reducing inflammation can provide significant comfort.",
    remedies: [
      {
        name: "Warm Turmeric Gargle",
        ingredients: ["1/2 teaspoon Turmeric Powder", "1/2 teaspoon Salt", "8 oz Warm Water"],
        steps: [
          "Mix the turmeric and salt into the warm water.",
          "Gargle for 30 seconds and spit it out.",
          "Turmeric acts as a natural anti-inflammatory and antiseptic."
        ],
        dosage: "Gargle 2-3 times daily",
        reliefTime: "within 15-30 minutes"
      },
      {
        name: "Honey Lemon Warm Drink",
        ingredients: ["1 tablespoon Organic Honey", "Juice of half a Lemon", "8 oz Warm Water"],
        steps: [
          "Mix the honey and lemon juice into the warm water.",
          "Sip the mixture slowly while warm to coat and soothe the throat."
        ],
        dosage: "Drink 2-3 times daily",
        reliefTime: "within 10-20 minutes"
      }
    ],
    dietaryAdvice: [
      "Stick to soft foods like soups, oatmeal, mashed potatoes, and yogurt.",
      "Avoid spicy foods, acidic fruits (like oranges or grapefruits), and dry, scratchy foods."
    ],
    lifestyleTips: [
      "Rest your voice as much as possible.",
      "Avoid inhaling secondhand smoke or chemical fumes.",
      "Stay hydrated to keep the throat membranes moist."
    ],
    doctorWarning: "Consult a doctor if you experience difficulty swallowing or breathing, a high fever, a stiff neck, or if the sore throat lasts for more than 5-7 days."
  },
  "acidity": {
    summary: "Acidity or heartburn is caused by stomach acid flowing back into the esophagus. Neutralizing the acid and cooling the system helps.",
    remedies: [
      {
        name: "Cold Milk Sip",
        ingredients: ["4 oz Cold Skim or Low-fat Milk"],
        steps: [
          "Sip the cold milk slowly.",
          "The calcium in milk helps absorb acid, and the cold temperature soothes the burning throat."
        ],
        dosage: "Drink at the onset of heartburn",
        reliefTime: "within 5-10 minutes"
      },
      {
        name: "Fennel Seed Infusion",
        ingredients: ["1 teaspoon Fennel Seeds", "8 oz Water"],
        steps: [
          "Boil the fennel seeds in water for 5 minutes.",
          "Strain the liquid and let it cool slightly.",
          "Sip slowly after meals."
        ],
        dosage: "Drink 1-2 times daily after meals",
        reliefTime: "within 20-30 minutes"
      }
    ],
    dietaryAdvice: [
      "Avoid trigger foods like garlic, onions, spicy food, citrus fruits, tomatoes, and caffeine.",
      "Eat non-citrus fruits like bananas, melons, and apples which are alkaline.",
      "Include fiber-rich foods like whole grains, oatmeal, and green vegetables."
    ],
    lifestyleTips: [
      "Elevate the head of your bed by 6-9 inches if acidity occurs during sleep.",
      "Avoid lying down or sleeping for at least 3 hours after a meal.",
      "Eat slowly and chew your food thoroughly."
    ],
    doctorWarning: "See a physician if you experience difficulty swallowing, unexplained weight loss, persistent vomiting, or if you require antacids more than twice a week."
  },
  "back pain": {
    summary: "For mild-to-moderate back pain, combining gentle heat/cold therapies with light movement can reduce muscle spasms and speed recovery.",
    remedies: [
      {
        name: "Alternating Hot and Cold Pack",
        ingredients: ["Ice Pack", "Heating Pad"],
        steps: [
          "For the first 48 hours of pain, apply a cold pack to the painful area to reduce inflammation.",
          "After 48 hours, switch to a warm heating pad to relax tight muscles and improve blood flow."
        ],
        dosage: "Apply for 15-20 minutes every 3-4 hours",
        reliefTime: "within 20-30 minutes"
      },
      {
        name: "Epsom Salt Soak",
        ingredients: ["2 cups Epsom Salt", "Warm Bath Water"],
        steps: [
          "Dissolve the Epsom salt in a tub of warm water.",
          "Soak your back in the bath. The magnesium in Epsom salt absorbs through the skin to ease muscle tension."
        ],
        dosage: "Soak for 15-20 minutes, 2-3 times a week",
        reliefTime: "within 1 hour"
      }
    ],
    dietaryAdvice: [
      "Consume anti-inflammatory foods like fatty fish, olive oil, leafy greens, and turmeric.",
      "Stay hydrated to keep spinal discs healthy.",
      "Maintain adequate intake of calcium and Vitamin D for bone health."
    ],
    lifestyleTips: [
      "Avoid bed rest; try to stay gently active with walks and light stretches.",
      "Practice good posture when sitting (use a lumbar support if necessary) and standing.",
      "Sleep on your side with a pillow between your knees, or on your back with a pillow under your knees."
    ],
    doctorWarning: "Seek immediate medical attention if back pain is accompanied by numbness, tingling, or weakness in the legs, bowel or bladder incontinence, a fever, or if the pain is constant and severe."
  },
  "muscle ache": {
    summary: "Muscle aches often result from exertion or minor strain. Soothing the muscle fibers and promoting circulation will ease soreness.",
    remedies: [
      {
        name: "Warm Mustard Oil Massage",
        ingredients: ["2 tablespoons Mustard Oil", "1 clove Garlic"],
        steps: [
          "Warm the mustard oil slightly with a crushed garlic clove for its anti-inflammatory properties.",
          "Gently massage the warm oil onto the sore muscles in circular motions.",
          "Leave it on for 30 minutes before washing off with warm water."
        ],
        dosage: "Massage once daily before taking a shower",
        reliefTime: "within 30-45 minutes"
      },
      {
        name: "Warm Turmeric Compress",
        ingredients: ["1 tablespoon Turmeric Powder", "Water", "Clean Cotton Bandage"],
        steps: [
          "Mix turmeric powder with a tiny amount of water to make a thick paste.",
          "Apply the paste to the sore muscle area.",
          "Cover with a clean cotton bandage to avoid staining.",
          "Leave it for 30 minutes, then rinse with warm water."
        ],
        dosage: "Apply once daily as needed",
        reliefTime: "within 1 hour"
      }
    ],
    dietaryAdvice: [
      "Incorporate turmeric and ginger into your meals for their natural anti-inflammatory benefits.",
      "Eat potassium-rich foods like bananas, spinach, and sweet potatoes to prevent muscle cramps."
    ],
    lifestyleTips: [
      "Do light stretching to release muscle tension.",
      "Ensure you drink plenty of water to flush out lactic acid.",
      "Take warm baths or showers to help relax the muscle tissue."
    ],
    doctorWarning: "Consult a doctor if your muscle pain is accompanied by swelling, redness, a fever, or if the ache persists for more than a week without improvement."
  },
  "allergy": {
    summary: "Mild allergies can cause congestion, sneezing, or itchy eyes. Flushing out allergens and using natural antihistamines can help.",
    remedies: [
      {
        name: "Saline Nasal Rinse",
        ingredients: ["1/4 teaspoon Non-iodized Salt", "8 oz Distilled or Sterilized Warm Water", "Neti Pot"],
        steps: [
          "Mix the salt thoroughly into the sterile warm water.",
          "Lean over a sink and gently pour the solution into one nostril while tilting your head, letting it drain out the other.",
          "Blow your nose gently after the rinse."
        ],
        dosage: "Perform once daily during allergy season",
        reliefTime: "within 15-30 minutes"
      },
      {
        name: "Stinging Nettle Infusion",
        ingredients: ["1 teaspoon Dried Stinging Nettle Leaves", "8 oz Hot Water"],
        steps: [
          "Steep the nettle leaves in hot water for 10 minutes.",
          "Strain and drink. Stinging nettle acts as a natural antihistamine."
        ],
        dosage: "Drink 1-2 cups daily",
        reliefTime: "within 1-2 hours"
      }
    ],
    dietaryAdvice: [
      "Eat local raw honey (for ages 2+) as it may help build tolerance to local pollens.",
      "Eat spicy foods like horseradish or hot peppers to help clear nasal passages.",
      "Avoid foods that increase histamine levels if symptoms are active (e.g., fermented foods, aged cheese, alcohol)."
    ],
    lifestyleTips: [
      "Keep windows closed during high pollen seasons and use air conditioning.",
      "Wash your hair and clothes after spending time outdoors to remove pollen.",
      "Vacuum regularly with a HEPA filter vacuum cleaner."
    ],
    doctorWarning: "Seek emergency medical care immediately if you experience signs of anaphylaxis, such as difficulty breathing, swelling of the throat or tongue, hives, dizziness, or a rapid pulse."
  },
  "constipation": {
    summary: "Constipation can be managed by increasing dietary fiber, fluid intake, and using gentle natural laxatives.",
    remedies: [
      {
        name: "Flaxseed Infusion",
        ingredients: ["1 tablespoon Flaxseeds", "8 oz Warm Water"],
        steps: [
          "Soak flaxseeds in warm water for 2-3 hours.",
          "Drink the mucilaginous water along with the seeds before bedtime."
        ],
        dosage: "Take once daily before sleep",
        reliefTime: "within 12-24 hours"
      },
      {
        name: "Prune Juice Drink",
        ingredients: ["6 oz Organic Prune Juice"],
        steps: [
          "Warm the prune juice slightly if preferred.",
          "Drink it slowly in the morning on an empty stomach."
        ],
        dosage: "Drink once daily in the morning",
        reliefTime: "within 4-8 hours"
      }
    ],
    dietaryAdvice: [
      "Eat fiber-rich foods like whole grains, beans, apples, prunes, and leafy vegetables.",
      "Avoid highly processed foods, cheese, and fast food which can harden stool."
    ],
    lifestyleTips: [
      "Drink at least 8-10 glasses of water daily.",
      "Engage in regular light exercise, like a 20-minute daily walk, to stimulate digestion.",
      "Never ignore the urge to have a bowel movement."
    ],
    doctorWarning: "Consult a physician if you experience severe abdominal pain, fever, vomiting, blood in your stool, or if constipation persists for more than 2 weeks."
  },
  "nausea": {
    summary: "Nausea can be relieved by soothing the stomach lining, smelling refreshing essential oils, and consuming ginger or peppermint.",
    remedies: [
      {
        name: "Fresh Ginger Tea",
        ingredients: ["Grated Ginger", "Hot Water", "Lemon Juice"],
        steps: [
          "Steep grated ginger in hot water for 10 minutes.",
          "Strain the tea and add a few drops of lemon juice.",
          "Sip slowly while warm."
        ],
        dosage: "Drink small sips as needed, up to 3 times a day",
        reliefTime: "within 15-30 minutes"
      },
      {
        name: "Peppermint Inhalation",
        ingredients: ["2 drops Peppermint Essential Oil", "Cotton ball"],
        steps: [
          "Place 2 drops of peppermint oil on a cotton ball.",
          "Inhale the scent gently from a short distance."
        ],
        dosage: "Inhale at the onset of nausea",
        reliefTime: "within 5-10 minutes"
      }
    ],
    dietaryAdvice: [
      "Follow the BRAT diet (Bananas, Rice, Applesauce, Toast).",
      "Avoid greasy, fried, extremely sweet, or strong-smelling foods."
    ],
    lifestyleTips: [
      "Rest with your head elevated; do not lie down flat immediately after eating.",
      "Get fresh air by opening a window or using a fan.",
      "Avoid tight clothing that constricts your stomach."
    ],
    doctorWarning: "Seek medical help if you cannot keep liquids down for 24 hours, show signs of dehydration, vomit blood, or have a severe headache or stiff neck."
  },
  "diarrhea": {
    summary: "The primary focus when managing diarrhea is replacing lost fluids and electrolytes to prevent dehydration.",
    remedies: [
      {
        name: "Homemade ORS (Oral Rehydration Solution)",
        ingredients: ["6 teaspoons Sugar", "1/2 teaspoon Salt", "1 liter Clean Drinking Water"],
        steps: [
          "Dissolve the sugar and salt fully into the water.",
          "Drink small sips throughout the day, especially after each loose stool."
        ],
        dosage: "Drink continuously in small amounts",
        reliefTime: "Helps prevent dehydration immediately"
      },
      {
        name: "Chamomile Tea",
        ingredients: ["1 Chamomile Tea Bag", "Hot Water"],
        steps: [
          "Steep the tea bag in hot water for 5 minutes.",
          "Remove the bag and let it cool slightly.",
          "Drink slowly to help calm bowel spasms."
        ],
        dosage: "Drink 2-3 cups daily",
        reliefTime: "within 30-60 minutes"
      }
    ],
    dietaryAdvice: [
      "Eat binding foods like bananas, white rice, applesauce, and toast (BRAT diet).",
      "Avoid dairy products, high-fat foods, spicy spices, caffeine, and alcohol."
    ],
    lifestyleTips: [
      "Get plenty of physical rest to help your body recover.",
      "Wash hands frequently to prevent the spread of infections.",
      "Keep a warm compress on your abdomen if experiencing cramping."
    ],
    doctorWarning: "Seek immediate medical attention if diarrhea lasts longer than 2 days, is accompanied by a high fever, signs of dehydration (excessive thirst, dry mouth, little to no urination), or if stools are black or bloody."
  },
  "insomnia": {
    summary: "For sleeplessness, focus on relaxing the nervous system, establishing a calming pre-bed routine, and avoiding stimulants.",
    remedies: [
      {
        name: "Warm Chamomile & Lavender Tea",
        ingredients: ["1 Chamomile Tea Bag", "1/2 teaspoon Dried Lavender Buds", "Hot Water"],
        steps: [
          "Steep the chamomile and lavender in hot water for 5-7 minutes.",
          "Strain and drink warm 30 minutes before bedtime."
        ],
        dosage: "Drink 1 cup before bed",
        reliefTime: "within 30-45 minutes"
      },
      {
        name: "Warm Milk with Nutmeg",
        ingredients: ["Warm Milk", "Ground Nutmeg"],
        steps: [
          "Warm the milk to a comfortable temperature.",
          "Stir in a tiny pinch of ground nutmeg."
        ],
        dosage: "Drink once daily before bedtime",
        reliefTime: "within 30-60 minutes"
      }
    ],
    dietaryAdvice: [
      "Avoid caffeine (coffee, tea, soda, chocolate) after 2:00 PM.",
      "Avoid eating large, heavy, or spicy meals within 3 hours of bedtime."
    ],
    lifestyleTips: [
      "Go to bed and wake up at the same time every day, even on weekends.",
      "Keep the bedroom dark, quiet, and cool.",
      "Avoid using screens (phones, tablets, TV) for at least 1 hour before sleeping."
    ],
    doctorWarning: "Consult a physician if insomnia lasts for more than 4 weeks, or if it interferes with your ability to perform daily tasks safely."
  },
  "toothache": {
    summary: "A toothache indicates dental irritation or infection. Natural remedies provide temporary pain relief and reduce inflammation.",
    remedies: [
      {
        name: "Warm Salt Water Mouth Rinse",
        ingredients: ["1/2 teaspoon Salt", "8 oz Warm Water"],
        steps: [
          "Mix the salt in the warm water.",
          "Swish the solution around in your mouth for 30 seconds, targeting the sore area, then spit it out.",
          "Do not swallow."
        ],
        dosage: "Rinse 3-4 times a day",
        reliefTime: "within 5-10 minutes"
      },
      {
        name: "Clove Oil Application",
        ingredients: ["Clove Essential Oil", "Olive Oil", "Cotton Swab"],
        steps: [
          "Dilute the clove oil in a few drops of olive oil.",
          "Soak a cotton swab in the mixture.",
          "Gently apply the swab directly to the affected tooth and surrounding gum area."
        ],
        dosage: "Apply 2-3 times daily as needed for acute pain",
        reliefTime: "within 10-15 minutes"
      }
    ],
    dietaryAdvice: [
      "Eat soft, lukewarm, or cool foods like applesauce, yogurt, or soup.",
      "Avoid extremely hot, cold, sugary, or hard foods that irritate sensitive teeth."
    ],
    lifestyleTips: [
      "Elevate your head with extra pillows when sleeping to reduce pressure in the jaw.",
      "Apply a cold compress wrapped in a towel to the outside of your cheek for 15 minutes."
    ],
    doctorWarning: "See a dentist as soon as possible. Seek immediate medical attention if you experience facial swelling, fever, or difficulty breathing or swallowing."
  }
};

const getMockResponse = (userData) => {
  const normalizedIllness = (userData.illness || "").toLowerCase().trim();
  
  // Find match in our database
  let matchedKey = Object.keys(REMEDIES_DATABASE).find(key => 
    normalizedIllness.includes(key) || key.includes(normalizedIllness)
  );

  let dataTemplate;
  if (matchedKey) {
    // Deep clone matched data template
    dataTemplate = JSON.parse(JSON.stringify(REMEDIES_DATABASE[matchedKey]));
  } else {
    // Default fallback if illness is not recognized
    dataTemplate = {
      summary: `Standard natural support plan for ${userData.illness}. Focus on hydration, physical rest, and monitoring symptoms.`,
      remedies: [
        {
          name: "Hydration and Rest",
          ingredients: ["Water", "Electrolyte drink"],
          steps: [
            "Drink plenty of room temperature water.",
            "Rest in a quiet, comfortable space."
          ],
          dosage: "Ongoing throughout the day",
          reliefTime: "Gradual improvement over 24 hours"
        }
      ],
      dietaryAdvice: [
        "Stick to soft, easily digestible foods.",
        "Avoid heavy, high-fat, or sugary foods."
      ],
      lifestyleTips: [
        "Ensure you get 8+ hours of sleep.",
        "Monitor your symptoms and seek rest."
      ],
      doctorWarning: "Since this illness is not in our standard database, please consult a healthcare professional for an accurate diagnosis."
    };
  }

  // Safety checks
  const allergiesInput = (userData.allergies || "").toLowerCase();
  const age = parseFloat(userData.age);
  const isInfant = !isNaN(age) && age < 2;

  // 1. Process Remedies for Allergies & Infant Warnings
  dataTemplate.remedies = dataTemplate.remedies.map(rem => {
    // Check allergies
    const matchedAllergens = [];
    if (allergiesInput) {
      rem.ingredients.forEach(ing => {
        const ingLower = ing.toLowerCase();
        // Check if any word from allergies is in ingredient or vice versa
        const allergiesList = allergiesInput.split(/,|\band\b/).map(s => s.trim()).filter(Boolean);
        allergiesList.forEach(allergy => {
          if (ingLower.includes(allergy) || allergy.includes(ingLower)) {
            matchedAllergens.push(ing);
          }
        });
      });
    }

    // Check infant honey safety
    const containsHoney = rem.ingredients.some(ing => ing.toLowerCase().includes('honey'));
    const honeyRisk = isInfant && containsHoney;

    if (matchedAllergens.length > 0 || honeyRisk) {
      const warnings = [];
      if (matchedAllergens.length > 0) {
        warnings.push(`Contains possible allergen: ${matchedAllergens.join(', ')}`);
      }
      if (honeyRisk) {
        warnings.push(`Honey is contraindicated for children under 1 year of age due to risk of infant botulism`);
      }

      return {
        ...rem,
        name: `⚠️ ${rem.name} (Safety Warning)`,
        dosage: "DO NOT USE - " + warnings.join(". "),
        steps: ["This remedy has been flagged as unsafe based on your health profile."]
      };
    }

    return rem;
  });

  // 2. Escalate Doctor Warning for severe/prolonged cases
  if (userData.severity === 'Severe') {
    dataTemplate.doctorWarning = `🚨 URGENT: Your severity is marked as Severe. Home remedies are NOT a substitute for professional medical care. Please contact a doctor or visit an emergency room immediately. ` + dataTemplate.doctorWarning;
  } else if (userData.severity === 'Moderate' && parseFloat(userData.duration) > 5) {
    dataTemplate.doctorWarning = `⚠️ WARNING: Your symptoms are Moderate and have lasted for ${userData.duration} days. It is recommended to consult a doctor. ` + dataTemplate.doctorWarning;
  }

  return dataTemplate;
};

const logRemedyResponse = (userData, response) => {
  console.log('\n==================================================');
  console.log(`📋 REMEDY REPORT FOR: ${userData.patientName || 'Patient'} (${userData.age || 'N/A'}yo ${userData.gender || ''})`);
  console.log(`   Illness:  ${userData.illness}`);
  console.log(`   Severity: ${userData.severity} | Duration: ${userData.duration} days`);
  console.log(`   Source:   ${response.generationSource} ${response.isMock ? '(Local Fallback Database)' : '(Gemini 3.1 AI)'}`);
  console.log('==================================================');
  console.log(`📝 Summary:\n   ${response.summary}`);
  console.log('--------------------------------------------------');
  console.log('💊 Recommended Remedies:');
  
  if (response.remedies && Array.isArray(response.remedies)) {
    response.remedies.forEach((rem, idx) => {
      console.log(`   ${idx + 1}. ${rem.name} [Relief: ${rem.reliefTime || 'N/A'}]`);
      console.log(`      • Ingredients: ${Array.isArray(rem.ingredients) ? rem.ingredients.join(', ') : rem.ingredients}`);
      console.log(`      • Dosage:      ${rem.dosage}`);
      console.log(`      • Prep Steps:`);
      if (Array.isArray(rem.steps)) {
        rem.steps.forEach((step, sIdx) => {
          console.log(`        ${sIdx + 1}) ${step}`);
        });
      } else {
        console.log(`        - ${rem.steps}`);
      }
    });
  }
  
  console.log('--------------------------------------------------');
  if (response.dietaryAdvice && response.dietaryAdvice.length > 0) {
    console.log('🥗 Dietary Advice:');
    response.dietaryAdvice.forEach(item => console.log(`   • ${item}`));
  }
  if (response.lifestyleTips && response.lifestyleTips.length > 0) {
    console.log('🧘 Lifestyle Tips:');
    response.lifestyleTips.forEach(item => console.log(`   • ${item}`));
  }
  console.log('--------------------------------------------------');
  console.log(`⚠️ Medical Warning:\n   ${response.doctorWarning}`);
  console.log('==================================================\n');
};

const generateRemediesAction = async (userData) => {
  try {
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.startsWith('your_')) {
      const fallbackResponse = {
        ...getMockResponse(userData),
        isMock: true,
        generationSource: 'Fallback',
        reason: 'Gemini API Key is not configured in the backend environment. Using local remedies database.'
      };
      logRemedyResponse(userData, fallbackResponse);
      return fallbackResponse;
    }

    const model = getModel();
    const prompt = `
      You are an expert in natural home remedies and traditional medicine. 
      Generate a personalized home remedy plan based on the following patient data:
      
      Name: ${userData.patientName}
      Age: ${userData.age}
      Gender: ${userData.gender}
      Primary Illness: ${userData.illness}
      Symptoms: ${userData.symptoms}
      Duration: ${userData.duration} days
      Severity: ${userData.severity}
      Known Allergies: ${userData.allergies}
      Other Notes: ${userData.notes}

      Please provide the response in a structured JSON format with the following keys:
      1. "summary": A brief 2-3 sentence overview of the patient's condition and approach.
      2. "remedies": An array of 3-5 remedy objects, each with: "name", "ingredients" (array), "steps" (array), "dosage", "reliefTime".
      3. "dietaryAdvice": An array of strings.
      4. "lifestyleTips": An array of strings.
      5. "doctorWarning": A strong warning about when to seek professional medical attention.

      Ensure the remedies are safe, common, and use easily accessible ingredients. 
      IMPORTANT: Return ONLY the JSON object. No Markdown headers, no explaining.
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text();
    
    // Attempt to parse JSON. Sometimes AI adds markdown code blocks, so we strip them.
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    const parsedData = JSON.parse(cleanText);
    parsedData.generationSource = 'AI';
    logRemedyResponse(userData, parsedData);
    return parsedData;
  } catch (error) {
    console.error('Gemini AI Service Error:', error);
    const errorMessage = error.message || '';
    
    // Fall back due to regional block, rate limits, or any general exception
    let reason = 'Unable to connect to the AI service. Providing safety-vetted local remedies.';
    
    if (errorMessage.includes('location is not supported') || error.status === 403) {
      reason = 'AI service is currently unavailable in your region. Providing standard high-quality advice.';
    } else if (errorMessage.includes('quota') || error.status === 429) {
      reason = 'AI service limit reached for today. Providing standard high-quality advice.';
    } else if (
      errorMessage.includes('ENOTFOUND') || 
      errorMessage.includes('fetch failed') || 
      error.code === 'ENOTFOUND' ||
      errorMessage.includes('network')
    ) {
      reason = 'You are currently offline or the AI server is unreachable. Providing safety-vetted offline remedies.';
    }

    const fallbackResponse = {
      ...getMockResponse(userData),
      isMock: true,
      generationSource: 'Fallback',
      reason: reason
    };
    logRemedyResponse(userData, fallbackResponse);
    return fallbackResponse;
  }
};

module.exports = { generateRemediesAction };
