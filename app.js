(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toastEl = $('#appToast');
  const toast = window.bootstrap ? bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2600 }) : null;
  const reportModal = window.bootstrap ? bootstrap.Modal.getOrCreateInstance($('#reportModal')) : null;
  const infoModal = window.bootstrap ? bootstrap.Modal.getOrCreateInstance($('#infoModal')) : null;
  let language = 'en';

  function icons() { if (window.lucide) lucide.createIcons(); }
  function notify(message) {
    $('#toastMessage').textContent = message;
    if (toast) toast.show();
  }
  function say(en, bn) { return language === 'bn' ? bn : en; }
  icons();

  $('#languageToggle').addEventListener('click', () => {
    language = language === 'en' ? 'bn' : 'en';
    document.documentElement.lang = language;
    $('#languageToggle span').textContent = language.toUpperCase();
    $$('[data-en][data-bn]').forEach(node => {
      node.textContent = node.dataset[language];
    });
    notify(say('Language changed to English', 'ভাষা বাংলায় পরিবর্তন করা হয়েছে'));
  });

  $('#locationButton').addEventListener('click', () => {
    const next = window.prompt(say('Enter your village or district', 'আপনার গ্রাম বা জেলার নাম লিখুন'), $('#locationName').textContent);
    if (next && next.trim()) {
      $('#locationName').textContent = next.trim();
      notify(say('Location updated for this demo', 'ডেমোর জন্য অবস্থান বদলানো হয়েছে'));
    }
  });

  $('#refreshButton').addEventListener('click', event => {
    const button = event.currentTarget;
    button.classList.add('is-refreshing');
    window.setTimeout(() => {
      button.classList.remove('is-refreshing');
      notify(say('Field snapshot refreshed · sample data', 'জমির তথ্য রিফ্রেশ হয়েছে · নমুনা ডেটা'));
    }, 650);
  });

  const showGuide = (title, text) => {
    $('#infoTitle').textContent = title;
    $('#infoText').textContent = text;
    infoModal?.show();
    icons();
  };
  $('#alertDetails').addEventListener('click', () => showGuide(
    say('Heavy rain watch', 'ভারী বৃষ্টির সতর্কতা'),
    say('Rain is forecast in this demo. Before a heavy shower, check that field drains and outlets are clear. Watch low-lying plots for standing water and follow local agriculture advice for your crop.', 'এই ডেমোতে বৃষ্টির পূর্বাভাস দেখানো হয়েছে। ভারী বৃষ্টির আগে জমির নালা ও জল বেরোনোর পথ পরিষ্কার আছে কি না দেখুন। নিচু জমিতে জল জমছে কি না নজর রাখুন এবং ফসলের জন্য স্থানীয় কৃষি পরামর্শ মেনে চলুন।')
  ));
  $('#cropAdvice').addEventListener('click', () => showGuide(
    say('Aman paddy · growing stage', 'আমন ধান · বৃদ্ধির পর্যায়'),
    say('For this demo, the next step is to monitor water depth around young plants after rain and keep a clear route for excess water to leave the plot. Crop-specific actions should be confirmed with your local agriculture officer or Krishi Vigyan Kendra.', 'এই ডেমোতে পরামর্শ: বৃষ্টির পর ছোট গাছের চারপাশে জলের গভীরতা দেখুন এবং অতিরিক্ত জল বেরোনোর পথ পরিষ্কার রাখুন। ফসলের নির্দিষ্ট পরামর্শ স্থানীয় কৃষি আধিকারিক বা কৃষি বিজ্ঞান কেন্দ্রের সঙ্গে যাচাই করুন।')
  ));

  const checks = $$('.task-check');
  const updateTasks = () => {
    const done = checks.filter(input => input.checked).length;
    $('#taskCount').textContent = `${done} of ${checks.length} done`;
    localStorage.setItem('cropshield-tasks', JSON.stringify(checks.map(input => input.checked)));
  };
  try {
    const saved = JSON.parse(localStorage.getItem('cropshield-tasks') || '[]');
    checks.forEach((input, i) => { input.checked = Boolean(saved[i]); });
  } catch (_) { /* Start with the default checklist if saved state is unavailable. */ }
  checks.forEach(input => input.addEventListener('change', updateTasks));
  updateTasks();

  $('#openReport').addEventListener('click', () => { reportModal?.show(); icons(); });
  $('#fieldPhoto').addEventListener('change', event => {
    const file = event.target.files?.[0];
    const preview = $('#photoPreview');
    preview.replaceChildren();
    if (!file) { preview.classList.add('d-none'); $('#uploadLabel').textContent = 'Add a field photo'; return; }
    const image = document.createElement('img');
    image.alt = 'Selected field photo preview';
    image.src = URL.createObjectURL(file);
    preview.append(image);
    preview.classList.remove('d-none');
    $('#uploadLabel').textContent = file.name;
  });

  const voiceButton = $('#voiceButton');
  voiceButton.addEventListener('click', () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      notify(say('Voice input is not available in this browser. You can type your note.', 'এই ব্রাউজারে ভয়েস ইনপুট নেই। আপনি লিখে নোট দিতে পারেন।'));
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = language === 'bn' ? 'bn-IN' : 'en-IN';
    recognition.interimResults = false;
    voiceButton.classList.add('recording');
    voiceButton.querySelector('span').textContent = say('Listening… tap to finish', 'শুনছি… শেষ করতে আবার চাপুন');
    recognition.onresult = event => {
      const transcript = event.results[0][0].transcript;
      $('#fieldNote').value = `${$('#fieldNote').value}${$('#fieldNote').value ? ' ' : ''}${transcript}`;
    };
    recognition.onerror = () => notify(say('Could not capture speech. Please try again or type your note.', 'কথা রেকর্ড করা যায়নি। আবার চেষ্টা করুন বা লিখে জানান।'));
    recognition.onend = () => {
      voiceButton.classList.remove('recording');
      voiceButton.querySelector('span').textContent = say('Speak your note', 'আপনার কথা বলুন');
    };
    recognition.start();
  });

  $('#submitReport').addEventListener('click', () => {
    const note = $('#fieldNote').value.trim();
    const hasPhoto = $('#fieldPhoto').files?.length;
    if (!note && !hasPhoto) {
      notify(say('Add a photo or note before saving', 'সংরক্ষণের আগে ছবি বা নোট যোগ করুন'));
      return;
    }
    $('#fieldNote').value = '';
    $('#fieldPhoto').value = '';
    $('#photoPreview').replaceChildren();
    $('#photoPreview').classList.add('d-none');
    $('#uploadLabel').textContent = 'Add a field photo';
    reportModal?.hide();
    window.setTimeout(() => notify(say('Field check-in saved on this device', 'জমির তথ্য এই ডিভাইসে সংরক্ষিত হয়েছে')), 250);
  });

  // Concept-only sensor stream: illustrates how a paired field device could feed decisions.
  // Replace this timer with a real Bluetooth/IoT gateway feed in a deployed product.
  const sensorBase = { moisture: 68, temp: 27.4, ph: 6.4, ec: 0.8, rain: 8.2, water: 3.0 };
  const vary = (value, step, min, max, decimals = 0) => Math.min(max, Math.max(min, value + (Math.random() * 2 - 1) * step)).toFixed(decimals);
  const updateFarmActions = () => {
    const moisture = Number($('#sensorMoisture').textContent.replace(/[^0-9.]/g, '')) || 0;
    const waterDepth = Number($('#sensorWater').textContent.replace(/[^0-9.]/g, '')) || 0;
    const nextDayRain = Number($('.forecast-day .day-rain').textContent.replace(/[^0-9.]/g, '')) || 0;
    const wetRisk = nextDayRain >= 60 || waterDepth >= 5;
    const waterTitle = $('#actionWaterTitle');
    const waterText = $('#actionWaterText');
    const waterState = $('#actionWaterState');
    if (wetRisk || moisture >= 75) {
      waterTitle.textContent = 'Hold irrigation; prioritize drainage';
      waterText.textContent = `FieldNode sample: ${moisture}% soil moisture and ${waterDepth.toFixed(1)} cm water depth; forecast sample: ${nextDayRain}% rain chance. Recheck standing water after rain. This threshold is illustrative and should be calibrated to crop and soil.`;
      waterState.textContent = 'HOLD';
    } else if (moisture <= 45 && nextDayRain < 30) {
      waterTitle.textContent = 'Check whether a life-saving irrigation is needed';
      waterText.textContent = `FieldNode sample moisture is ${moisture}% with ${nextDayRain}% rain chance. Inspect crop stage and root-zone soil before irrigating; the demo cannot set a water volume.`;
      waterState.textContent = 'CHECK';
    } else {
      waterTitle.textContent = 'No immediate irrigation signal';
      waterText.textContent = `FieldNode sample: ${moisture}% soil moisture; forecast sample: ${nextDayRain}% rain chance. Recheck crop stage and soil before adding water.`;
      waterState.textContent = 'RECHECK';
    }
    $('#actionFertilizerTitle').textContent = nextDayRain >= 60
      ? 'Delay top-dressing until after rain and drainage'
      : 'Use crop stage + soil test before top-dressing';
    $('#actionFertilizerText').textContent = nextDayRain >= 60
      ? `The sample forecast shows ${nextDayRain}% rain chance. No dose is inferred from sensor readings; wait until water has drained, then use a crop-stage and soil-test recommendation.`
      : 'No NPK sensor is connected in this demo. Use a soil test and local crop-stage recommendation; never infer a fertilizer dose from weather alone.';
  };
  updateFarmActions();
  window.setInterval(() => {
    sensorBase.moisture = Number(vary(sensorBase.moisture, 1.4, 55, 79));
    sensorBase.temp = Number(vary(sensorBase.temp, .3, 25.5, 30.5, 1));
    sensorBase.ph = Number(vary(sensorBase.ph, .08, 6.0, 6.9, 1));
    sensorBase.ec = Number(vary(sensorBase.ec, .03, .6, 1.1, 1));
    sensorBase.rain = Number(vary(sensorBase.rain, .15, 7.5, 9.2, 1));
    sensorBase.water = Number(vary(sensorBase.water, .2, 2.4, 4.2, 1));
    $('#sensorMoisture').innerHTML = `${sensorBase.moisture}<em>%</em>`;
    $('#sensorTemp').innerHTML = `${sensorBase.temp.toFixed(1)}<em>°C</em>`;
    $('#sensorPh').textContent = sensorBase.ph.toFixed(1);
    $('#sensorEc').innerHTML = `${sensorBase.ec.toFixed(1)}<em>dS/m</em>`;
    $('#sensorRain').innerHTML = `${sensorBase.rain.toFixed(1)}<em>mm</em>`;
    $('#sensorWater').innerHTML = `${sensorBase.water.toFixed(1)}<em>cm</em>`;
    $('#sensorUpdated').textContent = say('Updating just now', 'এইমাত্র আপডেট');
    updateFarmActions();
  }, 5000);

  const cropGuides = {
    'flood-rice': [say('Flood-tolerant Aman paddy', 'বন্যা-সহনশীল আমন ধান'), say('ICAR’s West Bengal advisory lists Swarna Sub-1, CR Dhan 801 and Ranjit Sub-1 for lowlands with temporary water stagnation. The right variety depends on flood depth and duration, soil, salinity and local seed availability. Ask your local KVK which option fits your plot before buying seed.', 'পশ্চিমবঙ্গের জন্য ICAR-এর পরামর্শে সাময়িক জলমগ্ন নিচু জমির জন্য Swarna Sub-1, CR Dhan 801 এবং Ranjit Sub-1-এর উল্লেখ আছে। সঠিক জাত নির্ভর করে জলের গভীরতা ও স্থায়িত্ব, মাটি, লবণাক্ততা এবং স্থানীয় বীজের প্রাপ্যতার ওপর। বীজ কেনার আগে স্থানীয় কৃষি বিজ্ঞান কেন্দ্রে আপনার জমির উপযুক্ত জাত জেনে নিন।')],
    pulse: [say('Green gram / black gram', 'মুগ / মাসকলাই'), say('Pulses can be considered after rice on suitable drained plots in the post-monsoon window. Local contingency plans mention pulses in rice-fallow systems. Check sowing timing, seed availability and residual soil moisture locally.', 'জল নেমে যাওয়া উপযুক্ত জমিতে ধানের পর শীতের শুরুতে ডাল বিবেচনা করা যায়। স্থানীয় দুর্যোগ-পরিকল্পনায় ধান-পতিত জমিতে ডালের উল্লেখ রয়েছে। বপনের সময়, বীজের প্রাপ্যতা এবং মাটির অবশিষ্ট আর্দ্রতা স্থানীয়ভাবে যাচাই করুন।')],
    mustard: [say('Mustard', 'সরিষা'), say('Mustard may fit a well-drained post-rice field in the winter season. If the rice harvest is delayed or the soil remains too wet, the planting window may be missed. Confirm the local calendar and variety before choosing it.', 'শীতকালে ধান কাটার পর জল নেমে যাওয়া জমিতে সরিষা মানাতে পারে। ধান কাটতে দেরি হলে বা মাটি ভেজা থাকলে বপনের সময় পেরিয়ে যেতে পারে। বেছে নেওয়ার আগে স্থানীয় ক্যালেন্ডার ও জাত যাচাই করুন।')],
    vegetables: [say('Seasonal vegetables', 'মৌসুমি সবজি'), say('Vegetables can be grown on suitable raised beds or pond bunds where drainage, fresh water, salinity and market access work for the household. CropShield would rank options after the farmer selects the plot and season; this demo does not prescribe a specific vegetable or input rate.', 'জল বেরোনোর ব্যবস্থা, মিষ্টি জল, লবণাক্ততা এবং বাজার সুবিধা থাকলে উঁচু বেড বা পুকুরের পাড়ে সবজি চাষ বিবেচনা করা যায়। জমি ও মরসুম বাছলে CropShield উপযুক্ত বিকল্প সাজাবে; এই ডেমো নির্দিষ্ট সবজি বা সার/কীটনাশকের মাত্রা দেয় না।')]
  };
  $$('[data-crop]').forEach(button => button.addEventListener('click', () => {
    const guide = cropGuides[button.dataset.crop];
    if (guide) showGuide(guide[0], guide[1]);
  }));


  // West Bengal pin is a standalone local SVG so the prototype does not depend on map tiles.

  // Small, inspectable rule set for the concept; it is not a calibrated yield model.
  const cropNames = { rice: 'flood-tolerant Aman rice', pulse: 'green/black gram', mustard: 'mustard', vegetables: 'seasonal vegetables' };
  $('#recalculateCrops')?.addEventListener('click', () => {
    const height = $('#fieldHeight').value;
    const salinity = $('#fieldSalinity').value;
    const season = $('#fieldSeason').value;
    const water = $('#fieldWater').value;
    const factors = {
      rice: (season === 'kharif' ? 2 : -1) + (water === 'wet' ? 2 : 0) + (height === 'low' || height === 'medium' ? 1 : -1) + (salinity === 'saline' ? -2 : 0),
      pulse: (season === 'rabi' ? 2 : -1) + (water === 'dry' ? 1 : 0) + (height !== 'low' ? 1 : -1) + (salinity === 'saline' ? -2 : 0) + (water === 'wet' ? -1 : 0),
      mustard: (season === 'rabi' ? 2 : -2) + (height === 'upland' || height === 'medium' ? 1 : -1) + (water === 'wet' ? -2 : 0) + (salinity === 'saline' ? -2 : 0),
      vegetables: (season === 'rabi' ? 1 : 0) + (height !== 'low' ? 1 : -1) + (water === 'wet' ? -2 : 0) + (salinity === 'saline' ? -2 : 0)
    };
    const cards = $$('.suggestion-card[data-candidate]').sort((a,b) => factors[b.dataset.candidate] - factors[a.dataset.candidate]);
    cards.forEach((card, index) => {
      const crop = card.dataset.candidate;
      const score = factors[crop];
      const badge = $('.fit-badge', card);
      card.classList.toggle('recommended', index === 0 && score >= 1);
      badge.className = `fit-badge ${score >= 2 ? 'fit-green' : score >= 0 ? 'fit-gold' : 'fit-purple'}`;
      badge.textContent = score >= 2 ? 'MORE SIGNALS MATCH · VERIFY' : score >= 0 ? 'MIXED FIT · CHECK LOCALLY' : 'LOW MATCH IN THIS SCENARIO';
      const positive = [];
      const caution = [];
      if (crop === 'rice') {
        if (season === 'kharif') positive.push('monsoon calendar'); else caution.push('outside the Kharif rice window');
        if (water === 'wet') positive.push('heavy-rain exposure');
        if (height === 'low' || height === 'medium') positive.push(`${height} land`); else caution.push('upland drains quickly');
        if (salinity === 'saline') caution.push('salinity risk');
      } else {
        if (season === 'rabi') positive.push('post-monsoon/winter calendar'); else caution.push('not the selected season');
        if (height !== 'low') positive.push('better-drained land'); else caution.push('low-lying plot');
        if (water === 'wet') caution.push('heavy-rain risk');
        if (water === 'dry' && crop === 'pulse') positive.push('limited-water scenario');
        if (salinity === 'saline') caution.push('salinity risk');
      }
      const salinityText = salinity === 'unknown' ? ' Salinity is untested.' : '';
      $('.crop-why p', card).textContent = `${positive.length ? 'Matches: ' + positive.join(', ') + '.' : ''}${caution.length ? ' Check: ' + caution.join(', ') + '.' : ''}${salinityText} This is a screening rule, not a yield prediction.`;
    });
    const top = cards[0]?.dataset.candidate;
    const contextText = `Rule match order: ${cards.map(card => cropNames[card.dataset.candidate]).join(' → ')}. Inputs: ${height} land, ${salinity === 'unknown' ? 'salinity untested' : salinity + ' soil'}, ${season} season, ${water} water outlook. This is a transparent screening demo, not a field-validated yield or profit forecast.`;
    $('#matchExplanation small').textContent = contextText;
    notify(`Matches recalculated · ${cropNames[top]} has the strongest demo rule match`);
  });

  const cropControl = $('#protectionCrop');
  const pestControl = $('#protectionPest');
  const countControl = $('#hopperCount');
  const endemicControl = $('#endemicStatus');
  const updateProtection = () => {
    const crop = cropControl.value;
    const pest = pestControl.value;
    const count = Math.max(0, Number(countControl.value) || 0);
    const endemic = endemicControl.value;
    const riceBph = crop === 'rice' && pest === 'bph';
    $('#countLabel').classList.toggle('d-none', !riceBph);
    const result = $('#pestResult');
    const resultTitle = $('#pestResultTitle');
    const resultText = $('#pestResultText');
    const chemical = $('.chemical-details');
    chemical.open = false;
    if (!riceBph) {
      result.className = 'pest-result needs-review';
      resultTitle.textContent = crop === 'rice' && pest === 'stem' ? 'Possible stem borer · confirm before action' : 'No chemical match in this demo';
      resultText.textContent = crop !== 'rice'
        ? 'This prototype only contains a sourced rice BPH decision path. Capture clear photos of the pest and damage, record crop stage, then confirm the pest and crop-specific package with the local KVK before selecting a pesticide.'
        : 'Symptoms can look similar across pests and diseases. Scout the crop and ask the local KVK to confirm identification. No pesticide is suggested from a photo or weather reading alone.';
      return;
    }
    const threshold = endemic === 'endemic' ? 2 : endemic === 'nonendemic' ? 5 : null;
    const thresholdText = endemic === 'endemic' ? '2 insects/hill (endemic reference)' : endemic === 'nonendemic' ? '5–10 insects/hill (non-endemic reference)' : '2 endemic / 5–10 non-endemic insects per hill';
    const reached = threshold !== null && count >= threshold;
    if (reached) {
      result.className = 'pest-result threshold-reached';
      resultTitle.textContent = 'Local reference threshold may be reached · verify scouting';
      resultText.textContent = `${count} hoppers/hill recorded; selected reference is ${thresholdText}. Recheck several hills and crop stage with a local adviser. The PPQS package limits chemical action to need-based cases at late vegetative/panicle initiation; no chemical is recommended at maturity/grain hardening.`;
      chemical.open = true;
    } else if (count >= 3) {
      result.className = 'pest-result scout-first';
      resultTitle.textContent = 'Scout and use IPM first · threshold not confirmed';
      resultText.textContent = `${count} hoppers/hill recorded. PPQS guidance mentions botanical/IPM measures around 3–5/hill; chemical threshold differs by endemic status (${thresholdText}). Confirm local status with KVK; do not treat this count alone as a spray instruction.`;
    } else {
      result.className = 'pest-result scout-first';
      resultTitle.textContent = 'Keep scouting · sample is below the selected reference';
      resultText.textContent = `${count} hoppers/hill recorded against ${thresholdText}. Check the plant base and beneficial insects again in 3–5 days. Avoid prophylactic spray; preserve natural enemies and follow local IPM advice.`;
    }
  };
  cropControl.addEventListener('change', () => {
    const choices = {
      rice: [['bph','Brown planthopper (BPH)'],['stem','Possible stem borer'],['leaf','Possible leaf folder'],['unknown','Not sure / unknown pest']],
      mustard: [['aphid','Possible mustard aphid'],['unknown','Not sure / unknown pest']],
      vegetables: [['aphid','Possible aphid'],['whitefly','Possible whitefly'],['unknown','Not sure / unknown pest']]
    }[cropControl.value];
    pestControl.replaceChildren(...choices.map(([value,label]) => new Option(label,value)));
    updateProtection();
  });
  [pestControl, countControl, endemicControl].forEach(el => el.addEventListener('change', updateProtection));
  updateProtection();

  $('#alertDetails').setAttribute('aria-label', 'View action recommendation');
})();
