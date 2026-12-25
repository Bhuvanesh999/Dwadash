const POSES = [
  [200,72,198,108,196,145,198,186,196,152,224,132,201,250,200,314,195,250,192,314],
  [176,82,186,113,209,145,205,187,158,80,136,48,204,251,200,314,198,251,192,314],
  [228,264,232,228,240,172,182,188,224,268,216,312,198,250,200,314,192,250,192,314],
  [252,200,234,228,196,234,180,272,238,270,242,314,246,262,232,314,128,312,70,314],
  [296,216,264,230,229,246,194,262,267,272,270,314,136,287,80,312,132,287,74,312],
  [290,297,254,298,224,262,188,272,228,278,262,314,146,313,96,312,140,313,90,312],
  [266,210,250,244,240,298,192,308,236,280,262,314,128,313,66,314,122,313,60,314],
  [246,278,245,246,219,215,188,194,270,281,292,314,158,250,128,314,152,250,120,314]
];

const PARTS = [
  ['ground', 3, 11, 12],
  ['pant far leg', 23, 3, 8],
  ['pant far leg', 16, 8, 9],
  ['skin far arm', 13, 1, 4, -9],
  ['skin far arm', 10, 4, 5, -9],
  ['top core', 36, 1, 3, 0, 2],
  ['pant leg', 27, 3, 6],
  ['pant leg', 18, 6, 7],
  ['skin', 14, 1, 0],
  ['hair', 19, 10, 10],
  ['skin', 37, 0, 0],
  ['skin arm', 15, 1, 4],
  ['skin arm', 11, 4, 5]
];

const INFO = [
  ['Pranamasana', 'प्रणामासन', 'Prayer Pose', 'Posture muscles of the legs and trunk', 'Settles attention and balance', 'Locked knees or raised shoulders', 'Stand with feet hip-width apart', 'Spread your weight evenly through both feet.|Soften the shoulders and lengthen the neck.'],
  ['Hasta Uttanasana', 'हस्त उत्तानासन', 'Raised Arms Pose', 'Shoulders, upper back, abdomen, glutes', 'Opens the front of the body', 'Crunching the lower back or neck', 'Reach straight up without a backbend', 'Press the feet down and firm the thighs.|Lift through the chest before arching.'],
  ['Padahastasana', 'पादहस्तासन', 'Standing Forward Bend', 'Hamstrings, calves, back', 'Lengthens the back of the body', 'Forcing the knees straight', 'Bend the knees and rest hands on shins or blocks', 'Hinge from the hips.|Let the head and neck relax.'],
  ['Ashwa Sanchalanasana', 'अश्व संचालनासन', 'Equestrian Pose', 'Hip flexors, thighs, glutes', 'Hip mobility and balance', 'Front knee falling inward', 'Pad the back knee and guide the foot by hand', 'Keep the front knee over the ankle.|Open the chest without straining the neck.'],
  ['Dandasana', 'दण्डासन', 'Plank Pose', 'Abdomen, shoulders, arms, thighs', 'Trunk and shoulder endurance', 'Sagging or lifted hips', 'Rest the knees on the floor', 'Stack the shoulders over the wrists.|Press the floor away and reach through the heels.'],
  ['Ashtanga Namaskara', 'अष्टाङ्ग नमस्कार', 'Eight-Point Salute', 'Arms, chest, shoulders, back', 'Controlled strength while lowering', 'Dropping weight onto the chin or neck', 'Lower in stages onto a folded blanket', 'Touch toes, knees, palms, chest and chin to the floor.|Keep the elbows close to the ribs.'],
  ['Bhujangasana', 'भुजङ्गासन', 'Cobra Pose', 'Back muscles, chest, arms', 'Spinal extension and chest opening', 'Shrugging and pushing with the arms alone', 'Stay low with bent elbows', 'Keep the hips and legs grounded.|Draw the shoulders back and down.'],
  ['Adho Mukha Svanasana', 'अधोमुख श्वानासन', 'Downward-Facing Dog', 'Shoulders, arms, hamstrings, calves', 'Shoulder strength and leg stretch', 'Rounding the back to force the heels down', 'Bend the knees and keep the heels lifted', 'Spread the fingers and send the hips up and back.|Let the head rest between the arms.']
];

const STEPS = [
  [0, 'Exhale', 'Stand tall with feet together and palms joined at the heart.'],
  [1, 'Inhale', 'Sweep the arms up, lift the chest and arch gently.'],
  [2, 'Exhale', 'Fold forward and bring the hands beside the feet.'],
  [3, 'Inhale', 'Step one leg back, lower that knee and lift the chest.'],
  [4, 'Hold or exhale', 'Step the other leg back and form one line from head to heels.'],
  [5, 'Exhale', 'Lower knees, chest and chin while the hips stay raised.'],
  [6, 'Inhale', 'Slide forward and lift the chest with elbows close.'],
  [7, 'Exhale', 'Tuck the toes and raise the hips into an inverted V.'],
  [3, 'Inhale', 'Step one foot forward between the hands. Alternate the leading side between sets.'],
  [2, 'Exhale', 'Bring the back foot forward and fold.'],
  [1, 'Inhale', 'Rise with a long spine and reach up and back.'],
  [0, 'Exhale', 'Return the palms to the heart and pause.']
];

const MANTRAS = [
  ['मित्राय', 'Mitraya', 'the friend of all', 'Sunlight is given to everyone alike.'],
  ['रवये', 'Ravaye', 'the radiant one', 'Praise for the Sun’s brilliance.'],
  ['सूर्याय', 'Suryaya', 'Surya, who stirs all to action', 'The Sun that wakes the world.'],
  ['भानवे', 'Bhanave', 'the illuminator', 'Light as an image of knowledge.'],
  ['खगाय', 'Khagaya', 'the one who crosses the sky', 'The daily journey that measures time.'],
  ['पूष्णे', 'Pushne', 'the nourisher', 'Pushan sustains life and guards travellers.'],
  ['हिरण्यगर्भाय', 'Hiranyagarbhaya', 'the golden womb', 'The Sun as a symbol of creation.'],
  ['मरीचये', 'Marichaye', 'the ray of light', 'The first beams that end the night.'],
  ['आदित्याय', 'Adityaya', 'the son of Aditi', 'Links the Sun to the boundless mother of the gods.'],
  ['सवित्रे', 'Savitre', 'the awakener', 'Savitr, invoked in the Gayatri mantra.'],
  ['अर्काय', 'Arkaya', 'the one worthy of praise', 'Reverence for radiant energy.'],
  ['भास्कराय', 'Bhaskaraya', 'the maker of light', 'Clarity that completes the round.']
];

const DATA = {
  history: [
    ['Vedic age, about 1500–500 BCE', 'Rigvedic hymns praise Surya and Savitr, and the Gayatri mantra invokes Savitr. These record reverence for the Sun, not a posture sequence.'],
    ['Epic and temple traditions', 'The Ramayana includes the Aditya Hridayam, a Sun hymn taught to Rama. The 13th-century Konark temple is shaped as Surya’s great chariot.'],
    ['Daily rites', 'Offering water at sunrise, Sandhyavandana prayers and repeated bows joined the Sun to everyday routine.'],
    ['1920s and 1930s', 'Bhawanrao Pant Pratinidhi, ruler of Aundh, championed Surya Namaskara as exercise for all. The 1938 book The Ten-Point Way to Health carried his method abroad.'],
    ['Modern practice', 'Teachers refined breath-led versions. The 12-position form, taught by schools such as the Bihar School of Yoga, is now practised worldwide.']
  ],
  science: [
    ['Muscles and joints', 'Lunges and folds work the thighs, glutes and hamstrings. Plank and lowering load the shoulders, arms and trunk. Spine, hips, knees, shoulders and wrists move through wide ranges, and repetition builds endurance.'],
    ['Heart and circulation', 'Continuous rounds raise heart rate and energy use. A gentle pace is light activity, while faster and longer sets demand much more, depending on your fitness.'],
    ['Breathing', 'Opening movements usually pair with inhaling and folding ones with exhaling, which sets the rhythm. Breathe comfortably and never force a hold.'],
    ['Brain and awareness', 'Linking breath to position calls on coordination, balance, body awareness and attention. Many people find it relaxing, though responses vary.']
  ],
  benefits: [
    ['For the body', 'Flexibility, mobility, muscular endurance, balance, coordination and general fitness, with many muscle groups working in turn.'],
    ['For the mind', 'A space to concentrate, notice the body, practise mindfulness and unwind.'],
    ['For daily life', 'A short, equipment-free morning structure that encourages regular activity and connects tradition with modern wellness.']
  ],
  guide: [
    ['Prepare', 'Wear easy clothing and use a non-slip mat in an airy space.'],
    ['Warm up', 'Spend five minutes on neck, shoulder, wrist, hip and knee circles, then march on the spot.'],
    ['Learn slowly', 'Rehearse the lunge and the lowering on their own, then join all 12. Keep technique smooth rather than fast.'],
    ['Start small', 'Begin with 2 to 4 sets of 12, swapping the leading leg. Add more only while your form stays steady.'],
    ['Rest', 'Stop for pain, dizziness or unusual breathlessness. Chest pain needs medical help straight away.'],
    ['Modify', 'Lower the knees in plank, bend them in folds, or place your hands on blocks.']
  ],
  mantras: MANTRAS.map(([word, roman, meaning, note]) => [
    `<span class="sa">ॐ ${word} नमः</span>`,
    `<b>Om ${roman} Namah</b><br>Salutations to ${meaning}. ${note}`
  ])
};

const TIMES = [
  ['Sunrise', 'The traditional favourite: face east and greet the rising Sun. Morning daylight helps set your body clock, so step outdoors when you can. Never stare at the Sun.'],
  ['Morning', 'A practical choice. Joints may feel stiff after sleep, so warm up well.'],
  ['Afternoon', 'Possible on a settled stomach. Avoid heat and harsh sunlight.'],
  ['Evening', 'Perfectly fine if it suits your day. Keep the pace easy if vigorous movement disturbs your sleep.']
];

const MUSCLES = [
  ['Legs', 3, 'hl-leg', 'Thighs, glutes and calves, shown in the lunge.'],
  ['Core', 4, 'hl-core', 'Abdominal and back muscles hold the plank steady.'],
  ['Arms', 7, 'hl-arm', 'Shoulders and arms support the downward-facing dog.']
];

const NS = 'http://www.w3.org/2000/svg';
const $ = selector => document.querySelector(selector);

function figure(host) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Figure practising Surya Namaskara');
  const paths = PARTS.map(([name, width]) => {
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('class', name);
    path.setAttribute('stroke-width', width);
    svg.append(path);
    return path;
  });
  host.replaceChildren(svg);
  return (pose, groups = '') => {
    const dx = pose[0] - pose[2];
    const dy = pose[1] - pose[3];
    const length = Math.hypot(dx, dy) || 1;
    const xs = [0, 1, 3, 4, 5, 6, 7, 8, 9].map(i => pose[i * 2]);
    const middle = (Math.min(...xs) + Math.max(...xs)) / 2;
    svg.setAttribute('viewBox', `${middle - 170} 10 340 326`);
    const points = [...pose, pose[0] + dx / length * 19, pose[1] + dy / length * 19, middle - 150, 328, middle + 150, 328];
    const at = (i, shift = 0) => `${points[i * 2] + shift} ${points[i * 2 + 1]}`;
    PARTS.forEach(([, , a, b, shift = 0, bend], i) => {
      let d = `M${at(a, shift)}L${at(b, shift)}`;
      if (bend !== undefined) d = `M${at(a)}Q${at(bend)} ${at(b)}`;
      if (a === b) d = `M${at(a)}h.1`;
      paths[i].setAttribute('d', d);
    });
    svg.setAttribute('class', 'figure ' + groups);
  };
}

function tabs(host, labels, show) {
  const pick = index => {
    [...host.children].forEach((button, i) => button.classList.toggle('on', i === index));
    show(index);
  };
  labels.forEach((label, i) => {
    const button = document.createElement('button');
    button.textContent = label;
    button.onclick = () => pick(i);
    host.append(button);
  });
  pick(0);
}

document.querySelectorAll('[data-list]').forEach(host => {
  host.innerHTML = DATA[host.dataset.list]
    .map(([heading, text]) => `<article><h3>${heading}</h3><p>${text}</p></article>`)
    .join('');
});

document.querySelectorAll('[data-pose]').forEach(host => {
  figure(host)(POSES[host.dataset.pose]);
});

const main = figure($('#main'));
const journey = $('#journey');
const view = $('.view');
const dots = $('.dots');
let current = -1;

STEPS.forEach((step, i) => {
  const dot = document.createElement('button');
  dot.setAttribute('aria-label', 'Go to posture ' + (i + 1));
  dot.onclick = () => {
    const distance = journey.offsetHeight - innerHeight;
    scrollTo({ top: journey.offsetTop + i / 11 * distance + 1 });
  };
  dots.append(dot);
});

function onScroll() {
  const box = journey.getBoundingClientRect();
  const t = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight))) * 11;
  const i = Math.min(10, Math.floor(t));
  const f = Math.min(1, Math.max(0, (t - i - 0.25) / 0.5));
  const ease = f * f * (3 - 2 * f);
  const from = POSES[STEPS[i][0]];
  const to = POSES[STEPS[i + 1][0]];
  main(from.map((value, k) => value + (to[k] - value) * ease));
  const lift = Math.sin(Math.PI * t / 11);
  $('#rising').style.transform = `translateY(${8 - lift * 16}%)`;
  view.style.setProperty('--h', 6 + lift * 24);
  view.style.setProperty('--l', 11 + lift * 18 + '%');
  const n = ease < 0.5 ? i : i + 1;
  if (n === current) return;
  current = n;
  const [pose, breath, text] = STEPS[n];
  $('#count').textContent = `POSTURE ${String(n + 1).padStart(2, '0')} / 12`;
  $('#name').textContent = INFO[pose][0];
  $('#dev').textContent = INFO[pose][1];
  $('#en').textContent = INFO[pose][2];
  $('#text').textContent = text;
  $('#breath').textContent = 'Breath: ' + breath;
  [...dots.children].forEach((dot, k) => dot.classList.toggle('on', k <= n));
  [$('#title'), $('#info')].forEach(panel => {
    panel.animate([{ opacity: 0 }, { opacity: 1 }], 450);
  });
}

addEventListener('scroll', onScroll, { passive: true });
addEventListener('resize', onScroll);
onScroll();

const big = figure($('#big'));
tabs($('#tabs'), STEPS.map((step, i) => i + 1), n => {
  const [pose, breath, text] = STEPS[n];
  const [name, dev, english, muscles, purpose, mistake, easier, cues] = INFO[pose];
  big(POSES[pose]);
  $('#detail').innerHTML = `
    <h3>${n + 1}. ${name}</h3>
    <p class="sa">${dev}</p>
    <p>${english}</p>
    <ol>${[text, ...cues.split('|')].map(cue => `<li>${cue}</li>`).join('')}</ol>
    <p><b>Breathing:</b> ${breath}</p>
    <p><b>Muscles and areas:</b> ${muscles}</p>
    <p><b>Purpose:</b> ${purpose}</p>
    <p><b>Common mistake:</b> ${mistake}</p>
    <p><b>Beginner option:</b> ${easier}</p>`;
});

const demo = figure($('#demo'));
tabs($('#muscles'), MUSCLES.map(item => item[0]), i => {
  const [, pose, group, text] = MUSCLES[i];
  demo(POSES[pose], group);
  $('#muscleText').textContent = text;
});

tabs($('#times'), TIMES.map(item => item[0]), i => {
  $('#timeText').textContent = TIMES[i][1];
});

const orb = $('#orb');
let inhaling = false;

function breathe() {
  inhaling = !inhaling;
  orb.textContent = inhaling ? 'Inhale' : 'Exhale';
  orb.style.transform = `scale(${inhaling ? 1.35 : 1})`;
}

breathe();
setInterval(breathe, 4000);

document.querySelectorAll('header, footer').forEach(host => {
  for (let i = 0; i < 22; i++) {
    const particle = document.createElement('i');
    particle.className = 'p';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = -Math.random() * 12 + 's';
    host.append(particle);
  }
});

let audio;
let loop;
let note = 0;

function pluck() {
  const now = audio.currentTime;
  const tone = audio.createOscillator();
  const filter = audio.createBiquadFilter();
  const volume = audio.createGain();
  tone.type = 'sawtooth';
  tone.frequency.value = [207.65, 277.18, 277.18, 138.59][note++ % 4];
  filter.type = 'lowpass';
  filter.frequency.value = 850;
  volume.gain.setValueAtTime(0.001, now);
  volume.gain.linearRampToValueAtTime(0.035, now + 0.3);
  volume.gain.exponentialRampToValueAtTime(0.001, now + 4);
  tone.connect(filter);
  filter.connect(volume);
  volume.connect(audio.destination);
  tone.start(now);
  tone.stop(now + 4.1);
}

$('#sound').onclick = event => {
  if (loop) {
    clearInterval(loop);
    loop = null;
    audio.suspend();
  } else {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    pluck();
    loop = setInterval(pluck, 1200);
  }
  event.target.textContent = loop ? 'Music: on' : 'Music: off';
};
