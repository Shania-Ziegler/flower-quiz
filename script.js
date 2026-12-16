// ===== Settings =====
const ROUND_SIZE = 8;      // questions per round
const CHOICE_COUNT = 4;    // answer buttons per question

// ===== The flower collection =====
// Each flower has: a common name, a photo file on Wikimedia, a description, and a fun fact.
// The photographer and license for each photo are loaded from Wikimedia (see loadPhotoCredits).
const flowers = [
  { name: 'Sunflower', file: 'Sunflower_sky_backdrop.jpg',
    clue: 'A tall stem topped by a huge head of golden petals around a dark center packed with seeds.',
    fact: 'A sunflower head is actually made up of hundreds to thousands of tiny flowers, called florets, packed together.' },
  { name: 'Rose', file: 'Rosa_Peace_1945.jpg',
    clue: 'Soft, layered petals spiral around the center of this classic garden bloom, on a stem with prickles.',
    fact: 'Rose hips, the fruit left after the flower fades, are rich in vitamin C and are used to make tea and jam.' },
  { name: 'Tulip', file: 'צבעונים.JPG',
    clue: 'A smooth, cup-shaped spring flower with six petals, growing on a single stem from a bulb.',
    fact: 'In the 1630s the Netherlands went through "tulip mania," when single tulip bulbs sold for extraordinary prices.' },
  { name: 'Daisy', file: 'Bellis_perennis_sl1.jpg',
    clue: 'Small white petals around a bright yellow center, often dotting lawns.',
    fact: 'The name "daisy" comes from the Old English for "day\'s eye," because the flower opens in the morning and closes at night.' },
  { name: 'Lavender', file: 'Single_lavender_flower02.jpg',
    clue: 'A slender spike of tiny purple flowers above narrow gray-green leaves with a strong, calming scent.',
    fact: 'Lavender has been used for centuries to scent soaps, baths and laundry.' },
  { name: 'Daffodil', file: 'Narcissus_pseudonarcissus_flower_300303.jpg',
    clue: 'A trumpet-shaped center surrounded by six petals, often bright yellow in early spring.',
    fact: 'The daffodil is a national symbol of Wales and is worn on St. David\'s Day, March 1.' },
  { name: 'Lotus', file: 'Sacred_lotus_Nelumbo_nucifera.jpg',
    clue: 'Large pink petals rise above the water, around a flat seed head that looks like a shower head.',
    fact: 'In Hinduism and Buddhism the lotus symbolizes purity, because it blooms clean above muddy water.' },
  { name: 'Cherry blossom', file: 'Sakura_and_Moss_Pink_-_桜(さくら)と芝桜(しばざくら).jpg',
    clue: 'Clouds of delicate pale pink, five-petaled flowers covering tree branches in spring.',
    fact: 'In Japan, people gather under blooming cherry trees for hanami, a centuries-old tradition of flower viewing.' },
  { name: 'Hibiscus', file: 'Hibiscus_Brilliant.jpg',
    clue: 'A large, trumpet-shaped tropical bloom with a long stalk sticking out of the center.',
    fact: 'This hibiscus is the national flower of Malaysia, where it is called bunga raya.' },
  { name: 'Poppy', file: 'Papaver_rhoeas_Lincolnshire_2026.jpg',
    clue: 'Thin, crinkled scarlet petals around a dark center, often growing wild in fields.',
    fact: 'Red poppies are worn in many countries to remember soldiers who died in war, inspired by the poem "In Flanders Fields."' },
  { name: 'Orchid', file: 'Phalaenopsis_philippinensis_NationalOrchidGarden-Singapore.jpg',
    clue: 'Flat, wide petals arranged along an arching stem, each flower with a distinctive lip in the middle.',
    fact: 'Vanilla flavoring comes from the seed pods of a vanilla orchid.' },
  { name: 'Easter lily', file: 'Lilium_longiflorum_(Easter_Lily).JPG',
    clue: 'Large, white trumpet-shaped flowers with a strong sweet fragrance.',
    fact: 'Lilies are highly toxic to cats; even a little pollen or water from the vase can make them seriously ill.' },
  { name: 'Marigold', file: 'Tagetes_x_erecta1.jpg',
    clue: 'Dense, ruffled pom-pom blooms in bright orange or yellow.',
    fact: 'In Mexico, orange marigolds called cempasúchil decorate altars for Día de los Muertos; in that tradition, their color and scent are said to guide spirits home.' },
  { name: 'Lilac', file: 'Lilac_Flower&Leaves,_SC,_Vic,_13.10.2007.jpg',
    clue: 'Cone-shaped clusters of tiny, fragrant purple flowers on a shrub.',
    fact: 'The purple lilac is the state flower of New Hampshire.' },
  { name: 'Bird of paradise', file: 'Ave-do-paraíso,_Strelitzia_reginae,_em_Bagé,_Rio_Grande_do_Sul,_Brasil_-_55211233712.jpg',
    clue: 'Orange and blue petals rise from a beak-like sheath, so the flower looks like a bird\'s head.',
    fact: 'In South Africa, sunbirds perch on the flower, and their weight opens the blue petals to dust their feet with pollen.' },
  { name: 'Foxglove', file: 'Digitalis_purpurea_LC0101.jpg',
    clue: 'Tall spikes of drooping, tube-shaped purple flowers with spotted insides.',
    fact: 'Foxglove is poisonous, yet compounds from foxglove plants were developed into digitalis heart medicines.' },
  { name: 'Water lily', file: '2016_Kwiat_grzybieni_białych_2.jpg',
    clue: 'A star-like bloom resting on a pond, surrounded by floating round leaves.',
    fact: 'The painter Claude Monet made about 250 paintings of the water lilies in his garden pond at Giverny.' },
  { name: 'Iris', file: 'Iris_Germanica_2012-2.jpg',
    clue: 'Three upright petals and three drooping petals called falls, often with a fuzzy "beard."',
    fact: 'The iris is named after Iris, the Greek goddess of the rainbow, because irises come in so many colors.' },
  { name: 'Peony', file: 'Lactiflora1b.UME.jpg',
    clue: 'A large, round bloom with soft petals around a cluster of golden stamens.',
    fact: 'Ants often crawl on peony buds to drink their sugary nectar, but they don\'t help the buds open.' },
  { name: 'Hydrangea', file: '(Natural)_Hydrangea_macrophylla,_Iwafune,_Isumi,_Chiba,_Japan_2.jpg',
    clue: 'Big rounded clusters of small flowers in blue, pink or purple on a leafy shrub.',
    fact: 'The color of some hydrangeas depends on the soil: acidic soil tends to make blue flowers and alkaline soil makes pink.' },
  { name: 'Carnation', file: 'W_carnation4051.jpg',
    clue: 'Frilly petals with jagged edges and a spicy, clove-like scent.',
    fact: 'Carnations are a traditional Mother\'s Day flower in the United States.' },
  { name: 'Chrysanthemum', file: 'Chrysanthemumclose.jpg',
    clue: 'Many layers of narrow petals forming a full, rounded bloom, often seen in autumn.',
    fact: 'The chrysanthemum is a symbol of Japan\'s imperial family, and the emperor\'s throne is called the Chrysanthemum Throne.' },
  { name: 'Magnolia', file: 'Magnòlia_a_Verbania.JPG',
    clue: 'Large, creamy white cup-shaped blossoms among thick, glossy green leaves.',
    fact: 'Magnolias are so ancient that they appeared before bees, and beetles became their main pollinators.' },
  { name: 'Zinnia', file: 'Zinnienblüte_Zinnia_elegans_stack15_20190722-RM-7222254.jpg',
    clue: 'Bright, neatly layered flower heads on stiff stems, a favorite of summer gardens.',
    fact: 'In 2016 a zinnia bloomed aboard the International Space Station, one of the first flowers grown in space.' },
  { name: 'Pansy', file: 'PansyScan_(cropped).jpg',
    clue: 'Flat, rounded petals with dark markings in the middle that look like a little face.',
    fact: 'Pansy flowers are edible, and their petals are often used to decorate salads and desserts.' },
  { name: 'Bluebell', file: 'Hyacinthoides_non-scripta_(Common_Bluebell).jpg',
    clue: 'Drooping, bell-shaped violet-blue flowers hanging from one side of a curved stem.',
    fact: 'In British folklore, bluebell woods were said to be enchanted, and some believed picking the flowers would anger the fairies.' },
  { name: 'Black-eyed Susan', file: 'Rudbeckia_hirta_kz03.jpg',
    clue: 'Golden petals surround a raised, dark brown center on this bright wildflower.',
    fact: 'The black-eyed Susan is the state flower of Maryland.' },
  { name: 'Queen Anne\'s lace', file: 'Daucus_carota_Aberystwyth_2024_Far.jpg',
    clue: 'Flat, lacy white clusters made of many tiny flowers, growing in meadows and along roads.',
    fact: 'It is the wild ancestor of the garden carrot, and its root smells like carrot.' },
  { name: 'Poinsettia', file: 'Weihnachtsstern_-_groß.jpg',
    clue: 'Bright red, leaf-like "petals" around tiny yellow buds, popular at Christmas.',
    fact: 'The red parts are actually leaves called bracts; the real flowers are the small yellow buds in the middle.' },
  { name: 'Sweet pea', file: 'Sweet_Pea-7.jpg',
    clue: 'Ruffled, butterfly-shaped flowers on a climbing vine with curly tendrils.',
    fact: 'Despite the name, sweet pea seeds are poisonous and should not be eaten.' },
  { name: 'Lupine', file: 'Lupinus_polyphyllus.JPG',
    clue: 'Tall spikes packed with small pea-like flowers in purple, pink or blue.',
    fact: 'Lupines add nitrogen to the soil through bacteria in their roots, which helps other plants grow.' },
  { name: 'Morning glory', file: 'Ipomoea_purpurea,_2021-08-31,_Beechview,_05.jpg',
    clue: 'Funnel-shaped flowers on a twining vine that open in the morning and close by afternoon.',
    fact: 'Morning glories are named for their habit of opening early in the day and closing as the day goes on.' },
  { name: 'Camellia', file: 'Camellia_japonica_\'Pink_Perfection\'.jpg',
    clue: 'Waxy, rose-like blooms with perfectly layered petals among glossy dark leaves.',
    fact: 'Tea comes from a close relative of this flower, the tea plant Camellia sinensis.' },
  { name: 'Plumeria', file: 'Plumeria_rubra-4.JPG',
    clue: 'Five waxy, overlapping petals with a sweet tropical scent.',
    fact: 'Plumeria flowers are commonly strung into leis in Hawaii.' },
  { name: 'Gerbera daisy', file: 'Gerbera_jamesonii_(Asteraceae).jpg',
    clue: 'A large, flat flower with neat rows of bright petals around its center.',
    fact: 'The gerbera is native to South Africa and was named after the German botanist Traugott Gerber.' },
  { name: 'Snowdrop', file: 'Galanthus_nivalis.jpg',
    clue: 'A small, nodding white bell with green markings that blooms while snow may still be on the ground.',
    fact: 'Snowdrops contain galantamine, a compound used in a medicine for the symptoms of Alzheimer\'s disease.' },
  { name: 'Calla lily', file: 'Zantedeschia_aethiopica_-1.jpg',
    clue: 'A single white, funnel-shaped wrap around a yellow spike in the middle.',
    fact: 'Despite its name, the calla lily is not a true lily; it is native to southern Africa.' },
  { name: 'Dahlia', file: 'Dahlia_x_hybrida.jpg',
    clue: 'Tightly layered petals forming a bold, geometric bloom.',
    fact: 'The dahlia is the national flower of Mexico.' },
  { name: 'Passion flower', file: 'Passiflora_caerulea_(2019-06-24)_frontal-view.jpg',
    clue: 'An intricate flower with a ring of thin, wavy filaments over pale petals.',
    fact: 'Spanish missionaries named it after the Passion of Christ, seeing parts of the flower as symbols of the crucifixion.' },
  { name: 'Edelweiss', file: 'Alpen_Edelweiß,_Leontopodium_alpinum_2.JPG',
    clue: 'Small star-shaped flowers covered in white fuzz, growing high in the mountains.',
    fact: 'Edelweiss is a symbol of the Alps, and a famous song about it appears in The Sound of Music.' },
  { name: 'Wisteria', file: 'Chinesischer_Blauregen_Detail_Blütentraube.JPG',
    clue: 'Long, hanging clusters of purple flowers draping from a woody vine.',
    fact: 'Wisteria vines can live for a very long time, and some famous ones in Japan are more than 150 years old.' },
  { name: 'Saffron crocus', file: 'Crocus_sativus2.jpg',
    clue: 'A lilac-purple cup with long, bright red threads in the center.',
    fact: 'Saffron spice is made from the dried red threads, and it takes around 150 flowers to make a single gram.' },
  { name: 'Jasmine', file: 'Arabian_jasmin,_Tunisia_2010.jpg',
    clue: 'Small white star-like flowers with a strong, sweet scent.',
    fact: 'This jasmine is the national flower of the Philippines, where it is called sampaguita.' },
];

// ===== Finding parts of the page =====
const photo = document.querySelector('#flower-photo');
const photoCredit = document.querySelector('#photo-credit');
const clueText = document.querySelector('#clue');
const answerList = document.querySelector('#answer-list');
const feedback = document.querySelector('#feedback');
const feedbackResult = document.querySelector('#feedback-result');
const feedbackFact = document.querySelector('#feedback-fact');
const nextButton = document.querySelector('#next-button');
const questionNumber = document.querySelector('#question-number');
const scoreText = document.querySelector('#score');
const progressTrack = document.querySelector('#progress-track');
const progressFill = document.querySelector('#progress-fill');
const quizCard = document.querySelector('#quiz-card');
const resultsCard = document.querySelector('#results-card');
const resultsScore = document.querySelector('#results-score');
const resultsMessage = document.querySelector('#results-message');
const replayButton = document.querySelector('#replay-button');
const reviewList = document.querySelector('#review-list');
const settingsButton = document.querySelector('#settings-button');
const settingsMenu = document.querySelector('#settings-menu');
const darkModeToggle = document.querySelector('#dark-mode-toggle');
const hardModeToggle = document.querySelector('#hard-mode-toggle');
const startOverButton = document.querySelector('#start-over-button');

// ===== Quiz state: what changes as you play =====
let round = [];          // the 8 flowers in this round
let questionIndex = 0;   // which question we're on (0 to 7)
let score = 0;           // how many answers were correct
let answered = false;    // has the player answered this question yet?
let choices = [];        // the 4 names on the answer buttons, in order
let chosenName = '';     // the answer the player picked
let finished = false;    // is the final score showing?
let answers = [];        // every name the player picked this round, in order
let photoCredits = {};   // photographer and license for each photo file

// Helpers 

// Shuffle a copy of a list into random order (Fisher–Yates shuffle).
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// The address of a photo. It's sized for the quiz card unless you ask for another width.
function photoUrl(file, width = 900) {
  return 'https://en.wikipedia.org/wiki/Special:FilePath/' + encodeURIComponent(file) + '?width=' + width;
}

//wiki page info
function photoPageUrl(file) {
  return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file);
}

// sessionStorage remembers things for this browser tab, even after a refresh.
function readList(key) {
  try { return JSON.parse(sessionStorage.getItem(key)) || []; } catch { return []; }
}
function saveList(key, list) {
  try { sessionStorage.setItem(key, JSON.stringify(list)); } catch { /* storage unavailable */ }
}

// ===== Choosing the 8 flowers for a round =====
// 1. Never reuse a flower from the round you just played.
// 2. Prefer flowers you haven't seen yet in this tab.
// 3. If fewer than 8 unseen flowers are left, fill the round with older ones.
function drawRound() {
  const lastRound = readList('flowerQuizLastRound');
  let seen = readList('flowerQuizSeenFlowers');

  const allowed = flowers.filter((flower) => !lastRound.includes(flower.name));
  const unseen = shuffle(allowed.filter((flower) => !seen.includes(flower.name)));
  const older = shuffle(allowed.filter((flower) => seen.includes(flower.name)));

  const newRound = [...unseen, ...older].slice(0, ROUND_SIZE);
  const newNames = newRound.map((flower) => flower.name);

  // Once every flower has been seen, start a fresh cycle.
  if (unseen.length < ROUND_SIZE) seen = [];
  saveList('flowerQuizSeenFlowers', [...seen, ...newNames]);
  saveList('flowerQuizLastRound', newNames);

  return newRound;
}

// Pick 4 names: the right answer plus 3 random wrong ones, in random order.
function makeChoices(correctFlower) {
  const wrongNames = shuffle(
    flowers.filter((flower) => flower.name !== correctFlower.name)
  ).slice(0, CHOICE_COUNT - 1).map((flower) => flower.name);
  return shuffle([correctFlower.name, ...wrongNames]);
}

// ===== Showing things on the page =====

function showCredit(file) {
  const credit = photoCredits[file];
  if (credit) {
    photoCredit.innerHTML = '';
    photoCredit.append('Photo by ', link(credit.artist, photoPageUrl(file)), ' · ',
      credit.licenseUrl ? link(credit.license, credit.licenseUrl) : credit.license);
  } else {
    photoCredit.innerHTML = '';
    photoCredit.append('Photo: ', link('Wikimedia Commons', photoPageUrl(file)));
  }
}

function link(text, url) {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener';
  a.textContent = text;
  return a;
}

function updateStatus() {
  questionNumber.textContent = String(questionIndex + 1).padStart(2, '0');
  scoreText.textContent = score + ' / ' + ROUND_SIZE;
  const answeredCount = questionIndex + (answered ? 1 : 0);
  progressFill.style.width = (answeredCount / ROUND_SIZE) * 100 + '%';
  progressTrack.setAttribute('aria-valuenow', answeredCount);
}

// Set up a question the player hasn't seen yet, then show it and save.
function newQuestion() {
  answered = false;
  chosenName = '';
  choices = makeChoices(round[questionIndex]);
  renderQuestion();
  saveGame();
}

// Show the current flower: photo, description and 4 answer buttons.
function renderQuestion() {
  const flower = round[questionIndex];

  photo.src = photoUrl(flower.file);
  photo.alt = 'Photo of the mystery flower';
  showCredit(flower.file);
  clueText.textContent = flower.clue;

  answerList.innerHTML = '';
  const letters = ['A', 'B', 'C', 'D'];
  choices.forEach((name, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.dataset.name = name;
    button.innerHTML = '<span class="answer-letter">' + letters[i] + '</span>';
    button.append(name);
    // When the player clicks this button, check their answer.
    button.addEventListener('click', () => submitAnswer(name));
    answerList.append(button);
  });

  feedback.hidden = true;
  nextButton.textContent = questionIndex === ROUND_SIZE - 1 ? 'See my score →' : 'Next flower →';
  updateStatus();
}

// Check the player's answer, update the score and save.
function submitAnswer(name) {
  if (answered) return;   // only one answer per question
  answered = true;
  chosenName = name;
  answers.push(name);
  if (chosenName === round[questionIndex].name) score++;

  showFeedback();
  saveGame();
  nextButton.focus();
}

// Color the answer buttons and show the fun fact. This never changes the score,
// so it's safe to run again after a refresh.
function showFeedback() {
  const flower = round[questionIndex];
  const isCorrect = chosenName === flower.name;

  // Color the buttons: green for the right answer, red for a wrong pick.
  answerList.querySelectorAll('.answer').forEach((button) => {
    button.disabled = true;
    if (button.dataset.name === flower.name) button.classList.add('correct');
    else if (button.dataset.name === chosenName) button.classList.add('incorrect');
  });

  feedbackResult.textContent = isCorrect
    ? 'Correct! The answer is ' + flower.name + '.'
    : 'Not quite. The answer is ' + flower.name + '.';
  feedbackResult.className = 'feedback-result ' + (isCorrect ? 'is-right' : 'is-wrong');
  feedbackFact.textContent = 'Fun fact: ' + flower.fact;
  feedback.hidden = false;
  updateStatus();
}

// Move to the next flower, or show results after the last one.
function goToNext() {
  if (questionIndex < ROUND_SIZE - 1) {
    questionIndex++;
    newQuestion();
  } else {
    finished = true;
    showResults();
    saveGame();
  }
}

function showResults() {
  quizCard.hidden = true;
  resultsCard.hidden = false;
  resultsScore.textContent = score + ' / ' + ROUND_SIZE;

  if (score === ROUND_SIZE) resultsMessage.textContent = 'Perfect round! You really know your flowers. 🌸';
  else if (score >= 6) resultsMessage.textContent = 'Great job! You\'re in full bloom.';
  else if (score >= 3) resultsMessage.textContent = 'Nice work! You\'re growing your flower know-how.';
  else resultsMessage.textContent = 'Every expert starts as a seed. Try another round!';

  renderReview();
}

// Build the right vs. wrong list: one row for each flower in the round.
function renderReview() {
  reviewList.innerHTML = '';
  round.forEach((flower, i) => {
    const picked = answers[i];   // answer 0 goes with flower 0, and so on
    const isCorrect = picked === flower.name;

    const item = document.createElement('li');
    item.className = 'review-item ' + (isCorrect ? 'correct' : 'incorrect');

    const image = document.createElement('img');
    image.src = photoUrl(flower.file, 250);
    image.alt = flower.name;

    const result = document.createElement('p');
    result.className = 'review-result';
    result.textContent = isCorrect ? '✓ Right' : '✗ Wrong';

    const detail = document.createElement('p');
    detail.textContent = isCorrect
      ? 'You picked: ' + picked
      : 'You picked: ' + picked + '. It was ' + withArticle(flower.name) + '.';

    const text = document.createElement('div');
    text.append(result, detail);
    item.append(image, text);
    reviewList.append(item);
  });
}

// "an Orchid" but "a Rose": use "an" when the name starts with a vowel.
function withArticle(name) {
  return (/^[AEIOU]/.test(name) ? 'an ' : 'a ') + name;
}

function startNewRound() {
  round = drawRound();
  questionIndex = 0;
  score = 0;
  answers = [];
  finished = false;
  resultsCard.hidden = true;
  quizCard.hidden = false;
  newQuestion();
}

// The "Start over" button: close the menu and begin a new round.
function startOver() {
  toggleSettings();
  startNewRound();
}

// ===== Keeping your place after a refresh =====

// Save everything needed to rebuild the screen. sessionStorage survives a refresh,
// but it's cleared when the tab is closed.
function saveGame() {
  const game = {
    flowerNames: round.map((flower) => flower.name),
    questionIndex, score, answered, choices, chosenName, finished, answers,
  };
  try { sessionStorage.setItem('flowerQuizGame', JSON.stringify(game)); } catch { /* storage unavailable */ }
}

// Put a saved game back on the screen. Returns false if there isn't one.
function loadGame() {
  let game = null;
  try { game = JSON.parse(sessionStorage.getItem('flowerQuizGame')); } catch { /* storage unavailable */ }
  if (!game || !game.answers) return false;

  // Turn the saved names back into full flowers from the collection.
  round = game.flowerNames.map((name) => flowers.find((flower) => flower.name === name));
  questionIndex = game.questionIndex;
  score = game.score;
  answered = game.answered;
  choices = game.choices;
  chosenName = game.chosenName;
  finished = game.finished;
  answers = game.answers;

  renderQuestion();
  if (answered) showFeedback();
  if (finished) showResults();
  return true;
}

// ===== Photo credits =====
// Ask Wikimedia who took each photo and under which license, all in one request.
async function loadPhotoCredits() {
  const titles = flowers.map((flower) => 'File:' + flower.file).join('|');
  const url = 'https://en.wikipedia.org/w/api.php?action=query&format=json&origin=*' +
    '&prop=imageinfo&iiprop=extmetadata&iiextmetadatafilter=Artist|LicenseShortName|LicenseUrl' +
    '&titles=' + encodeURIComponent(titles);
  try {
    const response = await fetch(url);
    const data = await response.json();
    const nameFix = {};
    (data.query.normalized || []).forEach((n) => { nameFix[n.to] = n.from; });

    Object.values(data.query.pages).forEach((page) => {
      const meta = page.imageinfo && page.imageinfo[0].extmetadata;
      if (!meta) return;
      const title = nameFix[page.title] || page.title;
      const file = title.replace(/^File:/, '').replace(/ /g, '_');
      photoCredits[file] = {
        artist: plainText(meta.Artist && meta.Artist.value) || 'Unknown',
        license: plainText(meta.LicenseShortName && meta.LicenseShortName.value) || 'See source',
        licenseUrl: meta.LicenseUrl && meta.LicenseUrl.value,
      };
    });
    if (round.length) showCredit(round[questionIndex].file);
  } catch {
    // If Wikimedia can't be reached, credits fall back to a link to the photo's page.
  }
}

// Wikimedia sends the photographer's name as HTML; keep only the text.
function plainText(html) {
  if (!html) return '';
  const div = document.createElement('div');
  div.innerHTML = html;
  return div.textContent.trim().replace(/\s+/g, ' ').slice(0, 60);
}

// ===== Settings menu, dark mode and hard mode =====

// Open the menu if it's closed, or close it if it's open.
function toggleSettings() {
  settingsMenu.hidden = !settingsMenu.hidden;
  settingsButton.setAttribute('aria-expanded', !settingsMenu.hidden);
}

// Add or remove the "dark" class on <html>. The CSS does the color change.
function setDarkMode(isDark) {
  document.documentElement.classList.toggle('dark', isDark);
  darkModeToggle.checked = isDark;
}

// When the checkbox changes, switch the colors and remember the choice.
// localStorage keeps it even after the browser is closed.
function changeDarkMode() {
  setDarkMode(darkModeToggle.checked);
  try { localStorage.setItem('flowerQuizDarkMode', darkModeToggle.checked); } catch { /* storage unavailable */ }
}

// Use the saved choice when the page opens. localStorage only stores text, so compare to 'true'.
function loadDarkMode() {
  try { setDarkMode(localStorage.getItem('flowerQuizDarkMode') === 'true'); } catch { /* storage unavailable */ }
}

// Hard mode: add or remove the "hard" class on the quiz card. The CSS hides the photo.
function setHardMode(isHard) {
  quizCard.classList.toggle('hard', isHard);
  hardModeToggle.checked = isHard;
}

// When the checkbox changes, hide or show the photo and remember the choice.
function changeHardMode() {
  setHardMode(hardModeToggle.checked);
  try { localStorage.setItem('flowerQuizHardMode', hardModeToggle.checked); } catch { /* storage unavailable */ }
}

// Use the saved choice when the page opens.
function loadHardMode() {
  try { setHardMode(localStorage.getItem('flowerQuizHardMode') === 'true'); } catch { /* storage unavailable */ }
}

// ===== Start =====
// Match each flower's file name to the format Wikimedia uses (spaces → underscores).
flowers.forEach((flower) => { flower.file = flower.file.replace(/ /g, '_'); });

nextButton.addEventListener('click', goToNext);
replayButton.addEventListener('click', startNewRound);
settingsButton.addEventListener('click', toggleSettings);
darkModeToggle.addEventListener('change', changeDarkMode);
hardModeToggle.addEventListener('change', changeHardMode);
startOverButton.addEventListener('click', startOver);
photo.addEventListener('error', () => { photoCredit.textContent = 'Photo could not load. Check your internet connection.'; });

loadDarkMode();
loadHardMode();
if (!loadGame()) startNewRound();   // continue a saved game, or start a new one
loadPhotoCredits();
