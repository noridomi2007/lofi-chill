/* GDGoC DUT — Lofi Chill Study Space (Enhanced Offline Edition)
   - 57 Built-in Tracks (Piano, Lofi Chill, Chill) + Unlimited Local Audio Import
   - 5 Unlocked Pixel-Art Scenes + Pure-CSS Atmospheric Animations
   - Customizable Countdown & Pomodoro Timer with Presets, H:M:S Input, Nudge & Chime */
(function () {
  "use strict";

  const STORAGE_KEY = "gdgoc_lofi_offline_prefs_v2";
  const DEFAULT_TITLE = "Test GDGoC - Lofi Chill Study Space (Offline)";

  const SCENES = [
    {
      id: "dusk",
      name: "Hoàng hôn",
      wide: "./assets/han-river-DzZX7I-w.png",
      portrait: "./assets/han-river-portrait-CBec9ZXT.png",
      ambient: "./assets/ambient-dusk-BCek0dSk.mp3",
      sound: "Sóng vỗ bờ",
    },
    {
      id: "night",
      name: "Đêm sao",
      wide: "./assets/night-B3bww2H3.png",
      portrait: "./assets/night-portrait-B30X68MS.png",
      ambient: "./assets/ambient-night-DwD7b4Hd.mp3",
      sound: "Dế đêm",
    },
    {
      id: "rain",
      name: "Mưa bên sông",
      wide: "./assets/rain-DRIVCS1K.png",
      portrait: "./assets/rain-portrait-BLK-IsZL.png",
      ambient: "./assets/ambient-rain-BZzODct1.mp3",
      sound: "Tiếng mưa",
    },
    {
      id: "spring",
      name: "Mùa hoa",
      wide: "./assets/spring-B0z8TadW.png",
      portrait: "./assets/spring-portrait-jC0oRt-j.png",
      ambient: "./assets/ambient-spring-LJ63lpQz.mp3",
      sound: "Chim hót",
    },
    {
      id: "snow",
      name: "Tuyết đầu mùa",
      wide: "./assets/snow-DDYM-mhI.png",
      portrait: "./assets/snow-portrait-pdFPApDZ.png",
      ambient: "./assets/ambient-snow-DxpA3R3l.mp3",
      sound: "Gió mùa đông",
    },
  ];

  // 57 Built-in Tracks categorized across 'lofi', 'piano', and 'chill' (+ user 'custom' tracks)
  const TRACKS = [
    // Original Flagship Procedural & Lofi Tracks + New Procedural Compositions
    { id: "synth-han-river", name: "Hàn River", detail: "GDGoC Synth · 75 BPM", synth: "han-river", category: "lofi" },
    { id: "synth-dem-song-han", name: "Đêm Sông Hàn (Solo Piano)", detail: "Felt Piano · 62 BPM", synth: "piano-han", category: "piano" },
    { id: "synth-mua-pho-co", name: "Mưa Trên Phố Cổ (Soft Piano)", detail: "Nocturne Piano · 58 BPM", synth: "piano-rain", category: "piano" },
    { id: "synth-duong-cam-thu", name: "Khúc Dương Cầm Mùa Thu", detail: "Dreamy Piano · 66 BPM", synth: "piano-autumn", category: "piano" },
    { id: "synth-cau-rong-khuya", name: "Cầu Rồng Về Khuya", detail: "Jazz Lofi · 72 BPM", synth: "lofi-dragon", category: "lofi" },
    { id: "synth-gio-my-khe", name: "Gió Biển Mỹ Khê", detail: "Ambient Chill · 64 BPM", synth: "chill-ocean", category: "chill" },

    // Newly Added Piano MP3s
    { id: "ex-piano-08", name: "Journey Serenity (Piano)", detail: "Janevo · 1:33", url: "./assets/extra/extra-piano-08-jamendo-623091.mp3", category: "piano" },
    { id: "ex-piano-09", name: "Important Love (Solo Piano)", detail: "nikproteus · 2:35", url: "./assets/extra/extra-piano-09-jamendo-624383.mp3", category: "piano" },
    { id: "ex-piano-10", name: "Fisso Il Volto (Solo Piano)", detail: "nikproteus · 2:10", url: "./assets/extra/extra-piano-10-jamendo-625615.mp3", category: "piano" },
    { id: "ex-piano-07", name: "First Twilight", detail: "Nargo · 1:02", url: "./assets/extra/extra-piano-07-jamendo-617554.mp3", category: "piano" },
    { id: "ex-piano-23", name: "Concerto Per Solo Piano", detail: "Oliviero Belleri · 4:31", url: "./assets/extra/extra-piano-23-jamendo-083576.mp3", category: "piano" },

    // Newly Added Lofi Chill MP3s
    { id: "ex-lofi-04", name: "Pink Sky", detail: "Cephas · 2:07", url: "./assets/extra/extra-lofi-04-jamendo-619320.mp3", category: "lofi" },
    { id: "ex-lofi-05", name: "Soft Love", detail: "Cephas · 2:12", url: "./assets/extra/extra-lofi-05-jamendo-619425.mp3", category: "lofi" },
    { id: "ex-lofi-22", name: "Calm Air", detail: "Cephas · 2:15", url: "./assets/extra/extra-lofi-22-jamendo-619316.mp3", category: "lofi" },
    { id: "ex-lofi-01", name: "This Is Your Time", detail: "Infraction · 1:33", url: "./assets/extra/extra-lofi-01-jamendo-429834.mp3", category: "lofi" },
    { id: "ex-lofi-02", name: "Midnight Floor Lofi", detail: "passing party · 2:06", url: "./assets/extra/extra-lofi-02-jamendo-151597.mp3", category: "lofi" },
    { id: "ex-lofi-21", name: "Upbeat Chill Lofi", detail: "Dmytro Demchenko · 0:57", url: "./assets/extra/extra-lofi-21-jamendo-520254.mp3", category: "lofi" },

    // Newly Added Chill / Neo-Soul / Ambient MP3s
    { id: "ex-chill-20", name: "Neo Soul Mood", detail: "Janevo · 2:39", url: "./assets/extra/extra-chill-20-jamendo-522726.mp3", category: "chill" },
    { id: "ex-chill-13", name: "Intrigue (Chill Mix)", detail: "Nargo · 2:19", url: "./assets/extra/extra-chill-13-jamendo-599577.mp3", category: "chill" },
    { id: "ex-chill-25", name: "Alter Ego", detail: "Chill Blue · 3:22", url: "./assets/extra/extra-chill-25-jamendo-597441.mp3", category: "chill" },
    { id: "ex-chill-26", name: "Meet You Here", detail: "ONALDIN · 3:37", url: "./assets/extra/extra-chill-26-jamendo-600549.mp3", category: "chill" },
    { id: "ex-chill-27", name: "Campfire", detail: "Edward Khomych · 2:28", url: "./assets/extra/extra-chill-27-jamendo-603029.mp3", category: "chill" },

    // Original 35 GDGoC MP3 Tracks (Categorized into Piano, Lofi Chill, and Chill)
    { id: "orig-02", name: "Chill lofi inspired", detail: "omfgdude · 2:03", url: "./assets/chill-Cap0s76z.mp3", category: "lofi" },
    { id: "orig-03", name: "Chill Beat", detail: "Maddy · 1:36", url: "./assets/chill-beat-CXvE1clU.mp3", category: "lofi" },
    { id: "orig-04", name: "Birds", detail: "HoliznaCC0 · 2:50", url: "./assets/birds-DsN-N8Ir.mp3", category: "chill" },
    { id: "orig-05", name: "Rain on the Sill", detail: "WSOS · 1:07", url: "./assets/rain-on-the-sill-4pavNXsg.mp3", category: "lofi" },
    { id: "orig-06", name: "Library Hush", detail: "WSOS · 1:05", url: "./assets/library-hush-CNygmASV.mp3", category: "lofi" },
    { id: "orig-07", name: "Lofi Beat [67bpm]", detail: "Seth_Makes_Sounds · 1:58", url: "./assets/lofi-beat-67bpm-Ca3KgELj.mp3", category: "lofi" },
    { id: "orig-08", name: "Bubbles", detail: "HoliznaCC0 · 2:28", url: "./assets/bubbles-B_-Uw6zm.mp3", category: "chill" },
    { id: "orig-09", name: "Calm Currents", detail: "HoliznaCC0 · 2:28", url: "./assets/calm-currents-BUkv_J6A.mp3", category: "chill" },
    { id: "orig-10", name: "Window Seat Study", detail: "WSOS · 1:09", url: "./assets/window-seat-study-DJ-GWKf_.mp3", category: "lofi" },
    { id: "orig-11", name: "Chill Lofi Piano Beat", detail: "Seth_Makes_Sounds · 2:06", url: "./assets/chill-lofi-piano-beat-Dm2N9tVe.mp3", category: "piano" },
    { id: "orig-12", name: "Tea Gone Cold", detail: "WSOS · 1:03", url: "./assets/tea-gone-cold-C-l8zqWp.mp3", category: "lofi" },
    { id: "orig-13", name: "August Never Lasts", detail: "HoliznaCC0 · 2:38", url: "./assets/august-never-lasts-gZDze-jM.mp3", category: "chill" },
    { id: "orig-14", name: "Chopped Piano Daydream", detail: "WSOS · 1:12", url: "./assets/chopped-piano-daydream-CikvYXd1.mp3", category: "piano" },
    { id: "orig-15", name: "Real Chill Beat", detail: "Seth_Makes_Sounds · 2:50", url: "./assets/real-chill-beat-DO9gkjXI.mp3", category: "lofi" },
    { id: "orig-16", name: "Lofi again", detail: "omfgdude · 1:28", url: "./assets/again-C0Q75qkH.mp3", category: "lofi" },
    { id: "orig-17", name: "Lofi music 001", detail: "Luisalvaz · 2:46", url: "./assets/lofi-music-001-DVJwVSbL.mp3", category: "lofi" },
    { id: "orig-18", name: "Tranquil Mindscape", detail: "HoliznaCC0 · 2:34", url: "./assets/tranquil-mindscape-C8luwAHA.mp3", category: "chill" },
    { id: "orig-19", name: "Margin Notes", detail: "WSOS · 1:00", url: "./assets/margin-notes-B23VqoNd.mp3", category: "piano" },
    { id: "orig-20", name: "Dusty Piano Daydream", detail: "WSOS · 1:05", url: "./assets/dusty-piano-daydream-7MsHdtFJ.mp3", category: "piano" },
    { id: "orig-21", name: "Ease into Night", detail: "HoliznaCC0 · 2:32", url: "./assets/ease-into-night-XCMLaL6d.mp3", category: "chill" },
    { id: "orig-22", name: "Bossa Lamp Light", detail: "WSOS · 1:09", url: "./assets/bossa-lamp-light-CdJLUSsI.mp3", category: "lofi" },
    { id: "orig-23", name: "Vanilla Lofi Beat", detail: "Seth_Makes_Sounds · 3:05", url: "./assets/vanilla-lofi-beat-CHa4fkgH.mp3", category: "lofi" },
    { id: "orig-24", name: "lofi hip hop", detail: "omfgdude · 2:30", url: "./assets/hiphop-udFy4TeC.mp3", category: "lofi" },
    { id: "orig-25", name: "Porchlight Tape", detail: "WSOS · 1:09", url: "./assets/porchlight-tape-zMl6RHHc.mp3", category: "lofi" },
    { id: "orig-26", name: "Waiting Around", detail: "HoliznaCC0 · 2:32", url: "./assets/waiting-around-B3fUGwWz.mp3", category: "chill" },
    { id: "orig-27", name: "Vinyl Trumpet Evening", detail: "WSOS · 0:59", url: "./assets/vinyl-trumpet-evening-CxqgMKtT.mp3", category: "lofi" },
    { id: "orig-28", name: "Rain Window Notes", detail: "WSOS · 1:11", url: "./assets/rain-window-notes-DG3zLEYa.mp3", category: "piano" },
    { id: "orig-29", name: "Ocean Memory", detail: "HoliznaCC0 · 2:31", url: "./assets/ocean-memory-DQa1EoBk.mp3", category: "chill" },
    { id: "orig-30", name: "Rainy Day Quartet", detail: "WSOS · 1:09", url: "./assets/rainy-day-quartet-2lAQNad1.mp3", category: "piano" },
    { id: "orig-31", name: "Still Life", detail: "HoliznaCC0 · 2:15", url: "./assets/still-life-BrlGLMr3.mp3", category: "chill" },
    { id: "orig-32", name: "Tranquil Lofi Beat", detail: "Seth_Makes_Sounds · 2:12", url: "./assets/tranquil-lofi-beat-DYRt39fM.mp3", category: "lofi" },
    { id: "orig-33", name: "Window Rain Notebook", detail: "WSOS · 1:03", url: "./assets/window-rain-notebook-BVgNvyaH.mp3", category: "lofi" },
    { id: "orig-34", name: "3 am West End", detail: "statusq · 4:51", url: "./assets/3-am-west-end-l1evIYSA.mp3", category: "lofi" },
    { id: "orig-35", name: "Tokyo Sunset", detail: "HoliznaCC0 · 2:19", url: "./assets/tokyo-sunset-CEnnfeg-.mp3", category: "lofi" },
    { id: "orig-36", name: "When Time Called Me Darling", detail: "HoliznaCC0 · 3:35", url: "./assets/when-time-called-me-darling-Dvo6G5yQ.mp3", category: "chill" },
  ];

  const CATEGORY_META = {
    all: { label: "Tất cả", badge: "" },
    piano: { label: "🎹 Piano", badge: "Piano" },
    lofi: { label: "🎧 Lofi Chill", badge: "Lofi" },
    chill: { label: "🌙 Chill", badge: "Chill" },
    custom: { label: "📁 Nhạc máy", badge: "Máy tính" },
  };

  // =========================================================================
  // Procedural Web Audio Synthesizers (Hàn River + 5 New Piano/Lofi/Chill)
  // =========================================================================

  const synthBufferCache = {};

  const SYNTH_PRESETS = {
    "han-river": {
      bpm: 75,
      drums: true,
      harmonics: [0, 1, 0.28, 0.08, 0.05],
      chords: [
        [41, [57, 60, 64, 67], [76, 74, 72], [72, 76]],
        [40, [55, 59, 62, 67], [71], [79, 76, 74]],
        [38, [53, 57, 60, 64], [69, 72, 76], [77, 76, 72]],
        [43, [53, 57, 59, 64], [74, 71], [71]],
        [36, [52, 55, 59, 62], [72, 71, 67], [76, 79, 83]],
        [45, [55, 59, 60, 64], [69], [81, 76]],
        [38, [53, 57, 60, 64], [72, 69, 65], [74, 72, 69]],
        [43, [53, 57, 59, 62], [67, 71], [71, 74, 79]],
      ],
    },
    "piano-han": {
      bpm: 62,
      drums: false,
      style: "piano",
      harmonics: [0, 1, 0.34, 0.12, 0.04, 0.015],
      chords: [
        [41, [53, 57, 60, 64], [72, 76, 79], [77, 76, 72]],
        [40, [52, 55, 59, 64], [71, 74, 76], [79, 76, 71]],
        [38, [50, 53, 57, 60], [69, 72, 76], [74, 72, 69]],
        [36, [48, 52, 55, 59], [67, 71, 74], [72, 71, 67]],
        [41, [53, 57, 60, 65], [77, 76, 72], [69, 72, 76]],
        [36, [52, 55, 60, 64], [76, 74, 72], [79, 76, 72]],
        [38, [50, 57, 60, 65], [74, 76, 77], [76, 72, 69]],
        [43, [55, 59, 62, 65], [74, 71, 67], [71, 74, 76]],
      ],
    },
    "piano-rain": {
      bpm: 58,
      drums: false,
      style: "piano",
      harmonics: [0, 1, 0.26, 0.09, 0.03],
      chords: [
        [45, [57, 60, 64, 67], [76, 74, 72], [69, 72, 76]],
        [41, [53, 57, 60, 64], [77, 76, 72], [74, 72, 69]],
        [36, [48, 55, 59, 64], [76, 72, 71], [72, 76, 79]],
        [43, [50, 55, 59, 62], [74, 71, 67], [69, 71, 74]],
        [38, [50, 53, 57, 60], [72, 69, 65], [69, 72, 74]],
        [40, [52, 56, 59, 64], [76, 74, 71], [74, 71, 68]],
        [45, [52, 57, 60, 64], [72, 71, 69], [76, 72, 69]],
        [45, [57, 60, 64, 69], [81, 79, 76], [72, 74, 76]],
      ],
    },
    "piano-autumn": {
      bpm: 66,
      drums: false,
      style: "piano",
      harmonics: [0, 1, 0.3, 0.11, 0.035],
      chords: [
        [38, [54, 57, 61, 66], [74, 76, 78], [81, 78, 74]],
        [47, [54, 59, 62, 66], [78, 76, 74], [71, 74, 78]],
        [43, [55, 59, 62, 66], [74, 71, 69], [71, 74, 76]],
        [45, [55, 57, 61, 64], [73, 74, 76], [73, 69]],
        [38, [50, 57, 61, 66], [78, 81, 78], [76, 74, 73]],
        [42, [54, 57, 61, 64], [76, 73, 69], [73, 76, 78]],
        [43, [55, 59, 62, 67], [79, 78, 74], [76, 74, 71]],
        [45, [57, 62, 64, 69], [76, 74, 73], [74]],
      ],
    },
    "lofi-dragon": {
      bpm: 72,
      drums: true,
      harmonics: [0, 1, 0.22, 0.06, 0.02],
      chords: [
        [38, [53, 57, 60, 64], [72, 74, 76], [79, 76, 72]],
        [43, [53, 56, 59, 62], [74, 72, 71], [67, 71, 74]],
        [36, [52, 55, 59, 62], [71, 72, 76], [74, 72, 67]],
        [45, [55, 57, 60, 64], [72, 69, 67], [69, 72, 76]],
        [38, [53, 57, 60, 65], [77, 76, 74], [72, 69]],
        [43, [55, 59, 62, 65], [74, 76, 79], [76, 74, 71]],
        [40, [55, 59, 62, 64], [76, 74, 71], [72, 71, 67]],
        [45, [55, 58, 61, 64], [73, 76, 79], [76, 73, 69]],
      ],
    },
    "chill-ocean": {
      bpm: 64,
      drums: false,
      style: "ambient",
      harmonics: [0, 1, 0.16, 0.04],
      chords: [
        [36, [52, 55, 59, 64], [72, 76], [79, 76]],
        [45, [52, 57, 60, 64], [76, 72], [71, 72]],
        [41, [53, 57, 60, 65], [77, 76], [72, 69]],
        [43, [55, 59, 62, 67], [74, 79], [76, 74]],
        [40, [52, 55, 59, 62], [71, 74], [76, 71]],
        [45, [55, 57, 60, 64], [72, 76], [74, 72]],
        [38, [53, 57, 60, 64], [69, 72], [76, 74]],
        [43, [53, 55, 59, 62], [71, 74], [72]],
      ],
    },
  };

  function renderSynthBuffer(synthId) {
    if (synthBufferCache[synthId]) return synthBufferCache[synthId];
    const preset = SYNTH_PRESETS[synthId] || SYNTH_PRESETS["han-river"];
    const beat = 60 / preset.bpm;
    const sampleRate = 22050;
    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    const ctx = new OfflineCtx(1, Math.floor(sampleRate * beat * 64), sampleRate);

    const real = new Float32Array(preset.harmonics.length);
    const imag = new Float32Array(preset.harmonics);
    const wave = ctx.createPeriodicWave(real, imag);

    const noiseBuf = ctx.createBuffer(1, sampleRate, sampleRate);
    const noiseData = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseData.length; i++) {
      noiseData[i] = Math.random() * 2 - 1;
    }

    const attackSec = preset.style === "ambient" ? 0.14 : preset.style === "piano" ? 0.018 : 0.009;

    function scheduleEnv(node, start, dur, peak, customAttack) {
      const att = customAttack !== undefined ? customAttack : attackSec;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(peak, start + att);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
      node.connect(gain).connect(ctx.destination);
      node.start(start);
      node.stop(start + dur);
    }

    function playNote(midi, start, beats, peak, customAttack) {
      const osc = ctx.createOscillator();
      osc.setPeriodicWave(wave);
      osc.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
      scheduleEnv(osc, start, beats * beat, peak, customAttack);
    }

    for (let bar = 0; bar < 16; bar++) {
      const [bass, chord, melA, melB] = preset.chords[bar % preset.chords.length];
      const barStart = bar * 4 * beat;

      if (preset.style === "piano") {
        // Gentle arpeggiated left-hand accompaniment + lyrical right-hand piano
        playNote(bass, barStart, 3.8, 0.17, 0.016);
        playNote(bass + 7, barStart + beat * 0.5, 3.2, 0.11, 0.018);
        chord.forEach((n, idx) => {
          playNote(n, barStart + beat * (1.0 + idx * 0.5), 2.8, 0.088, 0.018);
        });
        const mel = bar < 8 ? melA : melB;
        mel.forEach((n, idx) => {
          const pos = barStart + beat * [0.5, 1.75, 2.75][idx % 3];
          playNote(n, pos, 2.3, 0.125, 0.015);
          playNote(n + 12, pos + 0.01, 1.6, 0.022, 0.02);
        });
      } else if (preset.style === "ambient") {
        // Warm sustained chill pad + gentle bell plucks
        playNote(bass, barStart, 4.1, 0.18, 0.25);
        chord.forEach((n, idx) => {
          playNote(n, barStart + idx * 0.04, 4.1, 0.085, 0.3);
        });
        const mel = bar < 8 ? melA : melB;
        mel.forEach((n, idx) => {
          const pos = barStart + beat * [0.75, 2.25, 3.25][idx % 3];
          playNote(n, pos, 2.4, 0.085, 0.03);
        });
      } else {
        // Classic Lofi Rhodes + Boom-bap swing
        chord.forEach((n, idx) => playNote(n, barStart + 0.02 + idx * 0.013, 3.8, 0.084));
        playNote(bass, barStart, 2.4, 0.21);
        playNote(bass + 7, barStart + beat * 2.56, 1.3, 0.13);
        (bar < 8 ? melA : melB).forEach((n, idx) => {
          const pos = barStart + beat * [0.56, 1.58, 2.04][idx];
          playNote(n, pos, 1.55, 0.105);
          playNote(n, pos + beat * 0.75, 1.1, 0.025);
        });
      }

      if (preset.drums) {
        for (const kPos of [0, bar % 2 ? 2 : 2.56]) {
          const t = barStart + beat * kPos;
          const kick = ctx.createOscillator();
          kick.frequency.setValueAtTime(124, t);
          kick.frequency.exponentialRampToValueAtTime(48, t + 0.075);
          scheduleEnv(kick, t, 0.48, 0.32, 0.006);
        }
        for (let step = 0; step < 8; step++) {
          const isSnare = step === 2 || step === 6;
          const src = ctx.createBufferSource();
          src.buffer = noiseBuf;
          src.playbackRate.value = isSnare ? 0.24 : 0.74;
          const swing = step % 2 ? 0.06 : 0.02;
          scheduleEnv(
            src,
            barStart + beat * (step / 2 + swing),
            isSnare ? 0.35 : 0.12,
            isSnare ? 0.13 : 0.039,
            0.006
          );
        }
      }
    }

    synthBufferCache[synthId] = ctx.startRendering();
    return synthBufferCache[synthId];
  }

  // Gentle Singing-Bowl Bell Chime when Countdown Timer completes
  function playBellChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      const ctx = new Ctx();
      const now = ctx.currentTime;
      const freqs = [528, 792, 1056];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(f, now + idx * 0.16);
        gain.gain.setValueAtTime(0, now + idx * 0.16);
        gain.gain.linearRampToValueAtTime(0.2 / (idx + 1), now + idx * 0.16 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.16 + 2.8);
        osc.connect(gain).connect(ctx.destination);
        osc.start(now + idx * 0.16);
        osc.stop(now + idx * 0.16 + 2.9);
      });
      setTimeout(() => ctx.close().catch(() => {}), 3600);
    } catch (_) {}
  }

  // =========================================================================
  // Audio Player Controller (Supports MP3/Audio URLs + Procedural Synths + Auto-Next)
  // =========================================================================

  function createPlayer(initialVolume, onChange, onTrackEnded) {
    let playing = false;
    let loading = false;
    let failed = false;
    let volume = initialVolume;
    let loopSingle = true;
    let audioCtx = null;
    let gainNode = null;
    let bufSource = null;
    let synthAdvanceTimer = null;
    let currentSource = null; // { url?: string, synth?: string }
    let audioEl = null;
    let token = 0;
    let desiredPlay = false;

    function notify() {
      if (onChange) onChange();
    }

    function setVolume(v) {
      volume = Math.max(0, Math.min(1, Number(v) || 0));
      if (audioEl) audioEl.volume = volume;
      if (gainNode && audioCtx) {
        gainNode.gain.setTargetAtTime(volume, audioCtx.currentTime, 0.015);
      }
      notify();
    }

    function setLoopSingle(flag) {
      loopSingle = Boolean(flag);
      if (audioEl) {
        audioEl.loop = loopSingle;
      }
      clearTimeout(synthAdvanceTimer);
      if (!loopSingle && playing && bufSource && bufSource.buffer && onTrackEnded) {
        const cycleMs = Math.max(20000, Math.round(bufSource.buffer.duration * 2 * 1000));
        synthAdvanceTimer = setTimeout(() => {
          if (!loopSingle && playing && onTrackEnded) onTrackEnded();
        }, cycleMs);
      }
    }

    function cleanup() {
      token++;
      desiredPlay = false;
      loading = false;
      clearTimeout(synthAdvanceTimer);
      if (audioEl) {
        audioEl.onplay = null;
        audioEl.onpause = null;
        audioEl.onerror = null;
        audioEl.onended = null;
        audioEl.pause();
        audioEl.removeAttribute("src");
        audioEl.load();
        audioEl = null;
      }
      if (audioCtx) {
        audioCtx.close().catch(() => {});
        audioCtx = null;
        gainNode = null;
        bufSource = null;
      }
      playing = false;
      notify();
    }

    function handleFailure() {
      cleanup();
      failed = true;
      notify();
    }

    function isSameSource(a, b) {
      if (!a || !b) return false;
      return a.url === b.url && a.synth === b.synth;
    }

    function selectSource(sourceObj, forcePlay) {
      if (isSameSource(sourceObj, currentSource) && !forcePlay) return;
      const shouldPlay = forcePlay || desiredPlay || playing;
      cleanup();
      currentSource = sourceObj;
      failed = false;
      notify();
      if (shouldPlay) {
        toggle();
      }
    }

    async function toggle() {
      if (loading || !currentSource) return;
      const myToken = token;
      desiredPlay = !playing;
      loading = true;
      failed = false;
      notify();

      try {
        if (currentSource.url) {
          if (!audioEl) {
            audioEl = new Audio();
            audioEl.loop = loopSingle;
            audioEl.volume = volume;
            audioEl.onerror = handleFailure;
            audioEl.onended = () => {
              if (!loopSingle && myToken === token && onTrackEnded) {
                onTrackEnded();
              }
            };
            audioEl.onplay = audioEl.onpause = () => {
              if (audioEl && myToken === token) {
                playing = desiredPlay = !audioEl.paused;
                notify();
              }
            };
            audioEl.src = currentSource.url;
          }
          if (desiredPlay) {
            await audioEl.play();
          } else {
            audioEl.pause();
          }
        } else {
          const synthId = currentSource.synth || "han-river";
          if (audioCtx) {
            if (playing) {
              clearTimeout(synthAdvanceTimer);
              await audioCtx.suspend();
            } else {
              await audioCtx.resume();
            }
          } else {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            audioCtx = new Ctx();
            const [, buf] = await Promise.all([audioCtx.resume(), renderSynthBuffer(synthId)]);
            if (myToken !== token) return;
            bufSource = audioCtx.createBufferSource();
            bufSource.buffer = buf;
            bufSource.loop = true;
            gainNode = audioCtx.createGain();
            gainNode.gain.value = volume;
            bufSource.connect(gainNode).connect(audioCtx.destination);
            bufSource.start();
          }
          if (myToken === token && !loopSingle && audioCtx && audioCtx.state === "running" && bufSource) {
            clearTimeout(synthAdvanceTimer);
            const cycleMs = Math.max(20000, Math.round(bufSource.buffer.duration * 2 * 1000));
            synthAdvanceTimer = setTimeout(() => {
              if (!loopSingle && playing && myToken === token && onTrackEnded) {
                onTrackEnded();
              }
            }, cycleMs);
          }
        }
        if (myToken === token) {
          playing = audioEl ? !audioEl.paused : Boolean(audioCtx && audioCtx.state === "running");
        }
      } catch (_) {
        if (myToken === token) handleFailure();
      } finally {
        if (myToken === token) {
          loading = false;
          notify();
        }
      }
    }

    return {
      get playing() { return playing; },
      get loading() { return loading; },
      get failed() { return failed; },
      get volume() { return volume; },
      setVolume,
      setLoopSingle,
      selectSource,
      toggle,
    };
  }

  // =========================================================================
  // Customizable Countdown & Pomodoro Timer
  // =========================================================================

  function createCustomTimer(initialSec, onChange, onComplete) {
    let targetSec = Math.max(10, Number(initialSec) || 1500);
    let remainingMs = targetSec * 1000;
    let running = false;
    let deadline = 0;
    let timerId = null;

    function stopInternal() {
      clearTimeout(timerId);
      document.removeEventListener("visibilitychange", tick);
      running = false;
      onChange();
    }

    function tick() {
      clearTimeout(timerId);
      remainingMs = Math.max(0, deadline - Date.now());
      onChange();
      if (remainingMs > 0) {
        if (!document.hidden) {
          timerId = setTimeout(tick, remainingMs % 1000 || 1000);
        }
      } else {
        stopInternal();
        if (onComplete) onComplete();
      }
    }

    function toggle() {
      if (running) {
        remainingMs = Math.max(0, deadline - Date.now());
        stopInternal();
      } else {
        if (remainingMs <= 0) remainingMs = targetSec * 1000;
        deadline = Date.now() + remainingMs;
        document.addEventListener("visibilitychange", tick);
        running = true;
        tick();
      }
    }

    function reset() {
      stopInternal();
      remainingMs = targetSec * 1000;
      onChange();
    }

    function setDurationSec(newSec, autoStart) {
      stopInternal();
      targetSec = Math.max(5, Math.min(12 * 3600 + 3599, Math.round(Number(newSec) || 1500)));
      remainingMs = targetSec * 1000;
      onChange();
      if (autoStart) toggle();
    }

    function nudgeSec(deltaSec) {
      const currentMs = running ? Math.max(0, deadline - Date.now()) : remainingMs;
      const nextMs = Math.max(5000, Math.min(12 * 3600 * 1000, currentMs + deltaSec * 1000));
      remainingMs = nextMs;
      if (running) {
        deadline = Date.now() + nextMs;
      } else if (remainingMs > targetSec * 1000) {
        targetSec = Math.round(remainingMs / 1000);
      }
      onChange();
    }

    return {
      get targetSec() { return targetSec; },
      get remainingSec() { return Math.ceil(remainingMs / 1000); },
      get running() { return running; },
      get paused() { return !running && remainingMs > 0 && remainingMs < targetSec * 1000; },
      toggle,
      reset,
      setDurationSec,
      nudgeSec,
    };
  }

  // =========================================================================
  // Preferences & Application State
  // =========================================================================

  function loadPrefs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  function savePrefs(prefs) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  const saved = loadPrefs();
  const prefersReduced =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let activeScene = SCENES.find((s) => s.id === saved.sceneId) || SCENES[0];
  let activeTrack = TRACKS.find((t) => t.id === saved.trackId || t.name === saved.trackName) || TRACKS[0];
  let motionEnabled = typeof saved.motion === "boolean" ? saved.motion : !prefersReduced;
  let activeCategory = saved.category || "all"; // 'all' | 'piano' | 'lofi' | 'chill' | 'custom'
  let trackSearch = "";
  let playMode = saved.playMode || "next"; // 'next' | 'loop1' | 'shuffle'
  let dialogMode = "tracks"; // 'tracks' | 'scenes'
  let zenHidden = false;

  // Timer settings
  let focusDurationSec = typeof saved.focusDurationSec === "number" ? saved.focusDurationSec : 25 * 60;
  let sessionLabel = saved.sessionLabel || "Tập trung";
  let bellEnabled = typeof saved.bellEnabled === "boolean" ? saved.bellEnabled : true;
  let autoPomodoro = Boolean(saved.autoPomodoro);
  let breakMinutes = typeof saved.breakMinutes === "number" ? saved.breakMinutes : 5;
  let isBreakPhase = false;

  const musicPlayer = createPlayer(
    typeof saved.musicVol === "number" ? saved.musicVol : 0.4,
    syncUI,
    () => stepTrack(1, true)
  );
  musicPlayer.setLoopSingle(playMode === "loop1");

  const ambientPlayer = createPlayer(
    typeof saved.ambientVol === "number" ? saved.ambientVol : 0.22,
    syncUI,
    null
  );
  ambientPlayer.setLoopSingle(true);

  const timer = createCustomTimer(focusDurationSec, syncTimerUI, handleTimerFinished);

  function persistPrefs() {
    savePrefs({
      sceneId: activeScene.id,
      trackId: activeTrack.id,
      trackName: activeTrack.name,
      motion: motionEnabled,
      musicVol: musicPlayer.volume,
      ambientVol: ambientPlayer.volume,
      category: activeCategory === "custom" ? "all" : activeCategory,
      playMode,
      focusDurationSec,
      sessionLabel,
      bellEnabled,
      autoPomodoro,
      breakMinutes,
    });
  }

  function handleTimerFinished() {
    if (bellEnabled) {
      playBellChime();
    }
    if (autoPomodoro) {
      isBreakPhase = !isBreakPhase;
      const nextSec = isBreakPhase ? breakMinutes * 60 : focusDurationSec;
      timer.setDurationSec(nextSec, true);
    } else {
      syncTimerUI();
    }
  }

  function getActivePool() {
    if (activeCategory === "all") return TRACKS;
    const sub = TRACKS.filter((t) => t.category === activeCategory);
    return sub.length > 0 ? sub : TRACKS;
  }

  function stepTrack(direction, fromAutoEnd) {
    const pool = getActivePool();
    if (pool.length === 0) return;

    let nextTrack = pool[0];
    if (playMode === "shuffle" && pool.length > 1) {
      const candidates = pool.filter((t) => t.id !== activeTrack.id);
      nextTrack = candidates[Math.floor(Math.random() * candidates.length)];
    } else {
      const idx = pool.findIndex((t) => t.id === activeTrack.id);
      const nextIdx = idx === -1 ? 0 : (idx + direction + pool.length) % pool.length;
      nextTrack = pool[nextIdx];
    }

    activeTrack = nextTrack;
    persistPrefs();
    musicPlayer.selectSource(
      { url: activeTrack.url, synth: activeTrack.synth },
      fromAutoEnd || musicPlayer.playing
    );
    syncUI();
  }

  // =========================================================================
  // DOM References
  // =========================================================================

  const elSourcePortrait = document.getElementById("sceneSourcePortrait");
  const elImgWide = document.getElementById("sceneImgWide");
  const elEffectsRoot = document.getElementById("sceneEffectsRoot");
  const elZenBtn = document.getElementById("zenToggleBtn");
  const elZenIconPath = document.getElementById("zenIconPath");
  const elFullscreenBtn = document.getElementById("fullscreenBtn");
  const elFullscreenIconPath = document.getElementById("fullscreenIconPath");
  const elControlsBar = document.getElementById("controlsBar");

  const elPrevTrackBtn = document.getElementById("prevTrackBtn");
  const elNextTrackBtn = document.getElementById("nextTrackBtn");
  const elMusicPlayBtn = document.getElementById("musicPlayBtn");
  const elMusicPlayIconPath = document.getElementById("musicPlayIconPath");
  const elOpenTracksBtn = document.getElementById("openTracksBtn");
  const elPlaylistSubHeader = document.getElementById("playlistSubHeader");
  const elCurrentTrackLabel = document.getElementById("currentTrackLabel");
  const elMusicVolWavePath = document.getElementById("musicVolWavePath");
  const elMusicVolSlider = document.getElementById("musicVolumeSlider");

  const elOpenScenesBtn = document.getElementById("openScenesBtn");
  const elCurrentSceneLabel = document.getElementById("currentSceneLabel");
  const elAmbientToggleBtn = document.getElementById("ambientToggleBtn");
  const elCurrentSoundLabel = document.getElementById("currentSoundLabel");
  const elMotionToggleBtn = document.getElementById("motionToggleBtn");
  const elMotionIconPath = document.getElementById("motionIconPath");

  const elTimerStatus = document.getElementById("timerStatusLabel");
  const elTimerClockBtn = document.getElementById("timerClockBtn");
  const elTimerEditBtn = document.getElementById("timerEditBtn");
  const elTimerStartBtn = document.getElementById("timerStartBtn");
  const elTimerResetBtn = document.getElementById("timerResetBtn");

  const elMusicError = document.getElementById("musicErrorAlert");
  const elAmbientError = document.getElementById("ambientErrorAlert");
  const elLocalAudioInput = document.getElementById("localAudioInput");

  // Playlist / Scene Dialog
  const elDialog = document.getElementById("libraryDialog");
  const elDialogTitle = document.getElementById("dialogTitleText");
  const elDialogCount = document.getElementById("dialogCountText");
  const elDialogCloseBtn = document.getElementById("dialogCloseBtn");
  const elDialogPlaylistTools = document.getElementById("dialogPlaylistTools");
  const elCategoryPillsRoot = document.getElementById("categoryPillsRoot");
  const elTrackSearchInput = document.getElementById("trackSearchInput");
  const elPlayModeBtn = document.getElementById("playModeBtn");
  const elImportAudioBtn = document.getElementById("importAudioBtn");
  const elDialogAmbientSec = document.getElementById("dialogAmbientSection");
  const elDialogAmbientToggle = document.getElementById("dialogAmbientToggleBtn");
  const elAmbientVolSlider = document.getElementById("ambientVolumeSlider");
  const elDialogAmbientError = document.getElementById("dialogAmbientError");
  const elDialogChoices = document.getElementById("dialogChoicesList");

  // Timer Settings Dialog
  const elTimerDialog = document.getElementById("timerDialog");
  const elTimerDialogClose = document.getElementById("timerDialogCloseBtn");
  const elTimerCancelBtn = document.getElementById("timerCancelBtn");
  const elTimerForm = document.getElementById("timerConfigForm");
  const elTimerPresetsRoot = document.getElementById("timerPresetsRoot");
  const elInputHours = document.getElementById("inputHours");
  const elInputMinutes = document.getElementById("inputMinutes");
  const elInputSeconds = document.getElementById("inputSeconds");
  const elInputSessionLabel = document.getElementById("inputSessionLabel");
  const elChkTimerBell = document.getElementById("chkTimerBell");
  const elTestChimeBtn = document.getElementById("testChimeBtn");
  const elChkAutoPomodoro = document.getElementById("chkAutoPomodoro");
  const elInputBreakMinutes = document.getElementById("inputBreakMinutes");

  function esc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatClock(sec) {
    const s = Math.max(0, Math.floor(sec));
    const hh = Math.floor(s / 3600);
    const mm = Math.floor((s % 3600) / 60);
    const ss = s % 60;
    if (hh > 0) {
      return `${hh}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
    }
    return `${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  }

  // Render Pure-CSS Pixel Effects matching LofiScene (data-v-b8ffa5c3)
  let lastEffectsKey = "";

  function renderSceneVisuals() {
    elSourcePortrait.setAttribute("srcset", activeScene.portrait);
    if (elImgWide.getAttribute("src") !== activeScene.wide) {
      elImgWide.setAttribute("src", activeScene.wide);
    }

    const showEffects = motionEnabled && document.visibilityState === "visible";
    const nextKey = showEffects ? activeScene.id : "off";
    if (nextKey === lastEffectsKey) return;
    lastEffectsKey = nextKey;

    if (!showEffects) {
      elEffectsRoot.className = "";
      elEffectsRoot.innerHTML = "";
      return;
    }

    elEffectsRoot.className = `effects ${activeScene.id}`;
    const parts = [];
    for (let n = 1; n <= 3; n++) {
      parts.push(`<i data-v-b8ffa5c3="" class="steam" style="--n: ${n};"></i>`);
    }
    for (let n = 1; n <= 11; n++) {
      parts.push(`<i data-v-b8ffa5c3="" class="glint" style="--n: ${n};"></i>`);
    }

    if (activeScene.id === "night") {
      parts.push(`<i data-v-b8ffa5c3="" class="meteor"></i>`);
    } else if (activeScene.id === "rain") {
      const rainParts = [];
      for (let n = 1; n <= 16; n++) {
        rainParts.push(`<i data-v-b8ffa5c3="" class="shower" style="--n: ${n};"></i>`);
      }
      for (let n = 1; n <= 4; n++) {
        rainParts.push(`<i data-v-b8ffa5c3="" class="drop" style="--n: ${n};"></i>`);
      }
      parts.push(`<div data-v-b8ffa5c3="" class="pane">${rainParts.join("")}</div>`);
    } else {
      const count = activeScene.id === "snow" ? 32 : 12;
      for (let n = 1; n <= count; n++) {
        parts.push(`<i data-v-b8ffa5c3="" class="particle" style="--n: ${n};"></i>`);
      }
    }
    elEffectsRoot.innerHTML = parts.join("");
  }

  function syncTimerUI() {
    const sec = timer.remainingSec;
    const clockStr = formatClock(sec);
    elTimerClockBtn.textContent = clockStr;

    const activeLabel = isBreakPhase ? "Nghỉ giải lao" : sessionLabel;
    elTimerStatus.textContent = sec > 0 ? activeLabel : "Đã hoàn thành phiên học";
    elTimerStartBtn.textContent = timer.running
      ? "Tạm dừng"
      : timer.paused
      ? "Tiếp tục"
      : "Bắt đầu";

    if (timer.running) {
      document.title = `${clockStr} · ${activeLabel} — Lofi Chill`;
    } else if (document.title !== DEFAULT_TITLE) {
      document.title = DEFAULT_TITLE;
    }
  }

  function playModeText() {
    if (playMode === "loop1") return "🔂 Lặp 1 bài";
    if (playMode === "shuffle") return "🔀 Ngẫu nhiên";
    return "🔁 Tự chuyển";
  }

  function renderCategoryPills() {
    const counts = {
      all: TRACKS.length,
      piano: TRACKS.filter((t) => t.category === "piano").length,
      lofi: TRACKS.filter((t) => t.category === "lofi").length,
      chill: TRACKS.filter((t) => t.category === "chill").length,
      custom: TRACKS.filter((t) => t.category === "custom").length,
    };

    const keys = ["all", "piano", "lofi", "chill"];
    if (counts.custom > 0 || activeCategory === "custom") {
      keys.push("custom");
    }

    elCategoryPillsRoot.innerHTML = keys
      .map((k) => {
        const active = activeCategory === k;
        return `
          <button
            type="button"
            class="cat-pill"
            aria-pressed="${active}"
            data-cat-key="${k}"
          >${esc(CATEGORY_META[k].label)} (${counts[k]})</button>
        `;
      })
      .join("");

    elCategoryPillsRoot.querySelectorAll("[data-cat-key]").forEach((btn) => {
      btn.onclick = () => {
        activeCategory = btn.getAttribute("data-cat-key");
        persistPrefs();
        renderDialogChoices();
      };
    });
  }

  function getFilteredTracksForDialog() {
    const q = trackSearch.trim().toLowerCase();
    return TRACKS.filter((t) => {
      if (activeCategory !== "all" && t.category !== activeCategory) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        (t.detail && t.detail.toLowerCase().includes(q)) ||
        (t.category && t.category.toLowerCase().includes(q))
      );
    });
  }

  function renderDialogChoices() {
    const isScenes = dialogMode === "scenes";
    elDialogTitle.textContent = isScenes ? "Đổi cảnh" : "Danh sách nhạc";
    elDialogAmbientSec.hidden = !isScenes;
    elDialogPlaylistTools.hidden = isScenes;

    if (!isScenes) {
      renderCategoryPills();
      elPlayModeBtn.textContent = playModeText();
    }

    const items = isScenes ? SCENES : getFilteredTracksForDialog();
    elDialogCount.textContent = isScenes
      ? `${SCENES.length}/${SCENES.length}`
      : `${items.length}/${TRACKS.length}`;

    if (!isScenes && items.length === 0) {
      elDialogChoices.innerHTML = `
        <div class="py-8 text-center text-sm text-[#d1bbd6]">
          Không tìm thấy bài nhạc phù hợp. Bạn có thể bấm <strong>+ Nhạc máy</strong> để thêm file nhạc từ máy tính.
        </div>
      `;
      return;
    }

    elDialogChoices.innerHTML = items
      .map((item, idx) => {
        const isSelected = isScenes ? item.id === activeScene.id : item.id === activeTrack.id;
        const leftIcon = isScenes
          ? `<span data-v-f5998b1f="" class="swatch ${esc(item.id)}"></span>`
          : `<svg data-v-f5998b1f="" aria-hidden="true" class="inline-block shrink-0 text-[var(--section-ink)]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 17V5l11-2v12 M9 17a3 3 0 1 1-3-3h3 M20 15a3 3 0 1 1-3-3h3"></path></svg>`;
        const checkIcon = isSelected
          ? `<svg data-v-f5998b1f="" aria-hidden="true" class="inline-block shrink-0 text-[var(--section-ink)]" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"></path></svg>`
          : "";
        const subText = isScenes ? item.sound : item.detail;
        const catBadge =
          !isScenes && item.category && CATEGORY_META[item.category]
            ? `<span class="cat-tag ${esc(item.category)}">${esc(CATEGORY_META[item.category].badge)}</span>`
            : "";

        return `
          <button
            data-v-f5998b1f=""
            type="button"
            class="choice"
            aria-pressed="${isSelected}"
            data-choice-idx="${idx}"
          >
            ${leftIcon}
            <span data-v-f5998b1f="" class="flex-1 min-w-0">
              <strong data-v-f5998b1f="" class="block truncate text-sm">${esc(item.name)}${catBadge}</strong>
              <span data-v-f5998b1f="" class="block truncate text-xs text-[#d1bbd6]">${esc(subText)}</span>
            </span>
            ${checkIcon}
          </button>
        `;
      })
      .join("");

    elDialogChoices.querySelectorAll("[data-choice-idx]").forEach((btn) => {
      btn.onclick = () => {
        const idx = Number(btn.getAttribute("data-choice-idx"));
        const chosen = items[idx];
        if (!chosen) return;
        if (isScenes) {
          activeScene = chosen;
          ambientPlayer.selectSource({ url: activeScene.ambient }, false);
        } else {
          activeTrack = chosen;
          musicPlayer.selectSource({ url: activeTrack.url, synth: activeTrack.synth }, true);
        }
        persistPrefs();
        syncUI();
        if (elDialog.open) elDialog.close();
      };
    });
  }

  function syncUI() {
    renderSceneVisuals();

    const musicLabel = musicPlayer.loading
      ? "Đang tải…"
      : musicPlayer.playing
      ? "Tạm dừng nhạc"
      : "Phát nhạc";
    elMusicPlayBtn.disabled = musicPlayer.loading;
    elMusicPlayBtn.setAttribute("aria-label", musicLabel);
    elMusicPlayBtn.setAttribute("title", musicLabel);

    if (musicPlayer.loading) {
      elMusicPlayIconPath.setAttribute("d", "M3 10h4v4H3zm7 0h4v4h-4zm7 0h4v4h-4z");
    } else if (musicPlayer.playing) {
      elMusicPlayIconPath.setAttribute("d", "M5 4h5v16H5zm9 0h5v16h-5z");
    } else {
      elMusicPlayIconPath.setAttribute(
        "d",
        "M6 3.9a1 1 0 0 1 1.5-.85l13 8.1a1 1 0 0 1 0 1.7l-13 8.1A1 1 0 0 1 6 20.1Z"
      );
    }

    const catInfo = CATEGORY_META[activeTrack.category];
    elPlaylistSubHeader.textContent = catInfo && catInfo.badge
      ? `Danh sách nhạc · ${catInfo.badge}`
      : "Danh sách nhạc";
    elCurrentTrackLabel.textContent = activeTrack.name;

    elMusicVolSlider.value = String(musicPlayer.volume);
    elMusicVolWavePath.setAttribute(
      "d",
      musicPlayer.volume > 0 ? "M15 8q4 4 0 8m3-11q7 7 0 14" : "m16 9 6 6m0-6-6 6"
    );

    elCurrentSceneLabel.textContent = activeScene.name;
    elOpenScenesBtn.setAttribute("aria-label", `Đổi cảnh · ${activeScene.name}`);

    const ambTitle = `Âm thanh môi trường · ${activeScene.sound}`;
    elCurrentSoundLabel.textContent = activeScene.sound;
    elAmbientToggleBtn.setAttribute("aria-label", ambTitle);
    elAmbientToggleBtn.setAttribute("title", ambTitle);
    elAmbientToggleBtn.setAttribute("aria-pressed", String(ambientPlayer.playing));
    elAmbientToggleBtn.setAttribute("aria-busy", String(ambientPlayer.loading));

    elDialogAmbientToggle.setAttribute("aria-pressed", String(ambientPlayer.playing));
    elDialogAmbientToggle.setAttribute("aria-busy", String(ambientPlayer.loading));
    elAmbientVolSlider.value = String(ambientPlayer.volume);

    elMotionToggleBtn.setAttribute("aria-pressed", String(motionEnabled));
    elMotionToggleBtn.setAttribute(
      "title",
      motionEnabled ? "Tắt chuyển động" : "Bật chuyển động"
    );
    elMotionIconPath.setAttribute(
      "d",
      motionEnabled
        ? "M2 8h10a3 3 0 1 0-3-3 M2 12h17a3 3 0 1 0-3-3 M4 16h10a3 3 0 1 1-3 3"
        : "m3 3 18 18 M2 8h2 M2 12h6 M4 16h10a3 3 0 1 1-3 3 M14 12h5a3 3 0 1 0-3-3"
    );

    elMusicError.hidden = !musicPlayer.failed;
    elAmbientError.hidden = !ambientPlayer.failed;
    elDialogAmbientError.hidden = !ambientPlayer.failed;

    elControlsBar.style.display = zenHidden ? "none" : "";
    elZenBtn.setAttribute(
      "title",
      zenHidden ? "Hiện thanh điều khiển (Phím H)" : "Ẩn thanh điều khiển (Phím H)"
    );
    elZenIconPath.setAttribute(
      "d",
      zenHidden
        ? "m3 3 18 18 M10.6 10.6a2 2 0 0 0 2.8 2.8 M9.9 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.3 M6.2 6.2C3.6 8.1 2 12 2 12s3.5 7 10 7c1.6 0 3-.4 4.3-1"
        : "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"
    );

    const isFs = Boolean(document.fullscreenElement);
    const fsLabel = isFs ? "Thoát toàn màn hình" : "Toàn màn hình";
    elFullscreenBtn.setAttribute("aria-label", fsLabel);
    elFullscreenBtn.setAttribute("title", fsLabel);
    elFullscreenIconPath.setAttribute(
      "d",
      isFs
        ? "M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6"
        : "M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"
    );

    if (elDialog.open && document.activeElement !== elTrackSearchInput) {
      renderDialogChoices();
    }
  }

  // =========================================================================
  // Timer Configuration Dialog Logic
  // =========================================================================

  const TIMER_PRESETS_MIN = [5, 10, 15, 20, 25, 30, 45, 50, 60, 90];

  function populateTimerInputsFromSeconds(totalSec) {
    const s = Math.max(0, Math.round(totalSec));
    elInputHours.value = String(Math.floor(s / 3600));
    elInputMinutes.value = String(Math.floor((s % 3600) / 60));
    elInputSeconds.value = String(s % 60);
    highlightMatchingPreset(s);
  }

  function highlightMatchingPreset(totalSec) {
    elTimerPresetsRoot.querySelectorAll("[data-preset-min]").forEach((btn) => {
      const m = Number(btn.getAttribute("data-preset-min"));
      btn.classList.toggle("active", m * 60 === totalSec);
    });
  }

  function renderTimerPresets() {
    elTimerPresetsRoot.innerHTML = TIMER_PRESETS_MIN.map(
      (m) => `<button type="button" class="preset-btn" data-preset-min="${m}">${m}p</button>`
    ).join("");

    elTimerPresetsRoot.querySelectorAll("[data-preset-min]").forEach((btn) => {
      btn.onclick = () => {
        const mins = Number(btn.getAttribute("data-preset-min"));
        const sec = mins * 60;
        isBreakPhase = false;
        focusDurationSec = sec;
        populateTimerInputsFromSeconds(sec);
        timer.setDurationSec(sec, false);
        persistPrefs();
      };
    });
  }

  function openTimerDialog() {
    renderTimerPresets();
    populateTimerInputsFromSeconds(focusDurationSec);
    elInputSessionLabel.value = sessionLabel;
    elChkTimerBell.checked = bellEnabled;
    elChkAutoPomodoro.checked = autoPomodoro;
    elInputBreakMinutes.value = String(breakMinutes);

    if (!elTimerDialog.open) {
      elTimerDialog.showModal();
    }
    setTimeout(() => {
      elInputMinutes.focus();
      elInputMinutes.select();
    }, 20);
  }

  function openLibraryDialog(mode) {
    dialogMode = mode;
    renderDialogChoices();
    if (!elDialog.open) {
      elDialog.showModal();
    }
    const activeBtn = elDialogChoices.querySelector('[aria-pressed="true"]');
    if (activeBtn) {
      activeBtn.scrollIntoView({ block: "nearest" });
    }
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================

  musicPlayer.selectSource({ url: activeTrack.url, synth: activeTrack.synth }, false);
  ambientPlayer.selectSource({ url: activeScene.ambient }, false);

  elMusicPlayBtn.onclick = () => musicPlayer.toggle();
  elPrevTrackBtn.onclick = () => stepTrack(-1, false);
  elNextTrackBtn.onclick = () => stepTrack(1, false);
  elOpenTracksBtn.onclick = () => openLibraryDialog("tracks");
  elOpenScenesBtn.onclick = () => openLibraryDialog("scenes");

  elMusicVolSlider.oninput = () => {
    musicPlayer.setVolume(elMusicVolSlider.value);
    persistPrefs();
  };

  elAmbientToggleBtn.onclick = () => ambientPlayer.toggle();
  elDialogAmbientToggle.onclick = () => ambientPlayer.toggle();

  elAmbientVolSlider.oninput = () => {
    ambientPlayer.setVolume(elAmbientVolSlider.value);
    persistPrefs();
  };

  elMotionToggleBtn.onclick = () => {
    motionEnabled = !motionEnabled;
    persistPrefs();
    syncUI();
  };

  // Playlist toolbar events
  elTrackSearchInput.oninput = () => {
    trackSearch = elTrackSearchInput.value;
    renderDialogChoices();
  };

  elPlayModeBtn.onclick = () => {
    playMode = playMode === "next" ? "loop1" : playMode === "loop1" ? "shuffle" : "next";
    musicPlayer.setLoopSingle(playMode === "loop1");
    persistPrefs();
    renderDialogChoices();
  };

  elImportAudioBtn.onclick = () => elLocalAudioInput.click();

  elLocalAudioInput.onchange = () => {
    const files = Array.from(elLocalAudioInput.files || []);
    if (files.length === 0) return;
    let firstAdded = null;
    files.forEach((f, i) => {
      const cleanName = f.name.replace(/\.[a-zA-Z0-9]{2,5}$/, "");
      const sizeMB = (f.size / (1024 * 1024)).toFixed(1);
      const trackObj = {
        id: `custom-${Date.now()}-${i}`,
        name: cleanName,
        detail: `Nhạc từ máy · ${sizeMB} MB`,
        url: URL.createObjectURL(f),
        category: "custom",
      };
      TRACKS.unshift(trackObj);
      if (!firstAdded) firstAdded = trackObj;
    });
    elLocalAudioInput.value = "";
    activeCategory = "custom";
    if (firstAdded) {
      activeTrack = firstAdded;
      musicPlayer.selectSource({ url: activeTrack.url }, true);
    }
    renderDialogChoices();
    syncUI();
  };

  // Timer controls
  elTimerClockBtn.onclick = openTimerDialog;
  elTimerEditBtn.onclick = openTimerDialog;
  elTimerStartBtn.onclick = () => timer.toggle();
  elTimerResetBtn.onclick = () => {
    isBreakPhase = false;
    timer.setDurationSec(focusDurationSec, false);
  };

  elTimerDialogClose.onclick = () => elTimerDialog.close();
  elTimerCancelBtn.onclick = () => elTimerDialog.close();
  elTimerDialog.onclick = (e) => {
    if (e.target === elTimerDialog) elTimerDialog.close();
  };

  elTimerDialog.querySelectorAll("[data-nudge-sec]").forEach((btn) => {
    btn.onclick = () => {
      const delta = Number(btn.getAttribute("data-nudge-sec"));
      timer.nudgeSec(delta);
      focusDurationSec = timer.remainingSec;
      populateTimerInputsFromSeconds(timer.remainingSec);
      persistPrefs();
    };
  });

  document.getElementById("sessionLabelChips").querySelectorAll("[data-pick-label]").forEach((btn) => {
    btn.onclick = () => {
      elInputSessionLabel.value = btn.getAttribute("data-pick-label");
    };
  });

  elTestChimeBtn.onclick = playBellChime;

  elTimerForm.onsubmit = (e) => {
    e.preventDefault();
    const hh = Math.max(0, Math.min(12, Number(elInputHours.value) || 0));
    const mm = Math.max(0, Math.min(599, Number(elInputMinutes.value) || 0));
    const ss = Math.max(0, Math.min(59, Number(elInputSeconds.value) || 0));
    const totalSec = Math.max(5, hh * 3600 + mm * 60 + ss);

    isBreakPhase = false;
    focusDurationSec = totalSec;
    sessionLabel = (elInputSessionLabel.value || "").trim() || "Tập trung";
    bellEnabled = elChkTimerBell.checked;
    autoPomodoro = elChkAutoPomodoro.checked;
    breakMinutes = Math.max(1, Math.min(60, Number(elInputBreakMinutes.value) || 5));

    timer.setDurationSec(focusDurationSec, false);
    persistPrefs();
    syncTimerUI();
    elTimerDialog.close();
  };

  // Library Dialog Close
  elDialogCloseBtn.onclick = () => elDialog.close();
  elDialog.onclick = (e) => {
    if (e.target === elDialog) elDialog.close();
  };

  elZenBtn.onclick = () => {
    zenHidden = !zenHidden;
    syncUI();
  };

  elFullscreenBtn.onclick = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  document.addEventListener("fullscreenchange", syncUI);
  document.addEventListener("visibilitychange", renderSceneVisuals);

  window.addEventListener("keydown", (e) => {
    if (elDialog.open || elTimerDialog.open) return;
    const tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "BUTTON" || tag === "TEXTAREA") return;
    if (e.key === "h" || e.key === "H") {
      zenHidden = !zenHidden;
      syncUI();
    } else if (e.key === "f" || e.key === "F") {
      elFullscreenBtn.click();
    } else if (e.key === "t" || e.key === "T") {
      openTimerDialog();
    } else if (e.code === "Space") {
      e.preventDefault();
      musicPlayer.toggle();
    } else if (e.key === "ArrowRight") {
      stepTrack(1, false);
    } else if (e.key === "ArrowLeft") {
      stepTrack(-1, false);
    }
  });

  syncTimerUI();
  syncUI();
})();
