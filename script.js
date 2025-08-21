let currentLevel = 0;
let progress = 0;
let currentStep = 0;
let levelData = {
  'a': 'images/a.png',
  'b': 'images/b.png',
  'c': 'images/c.png',
  'd': 'images/d.png',
  'e': 'images/e.png',
  'f': 'images/f.png',
  'g': 'images/g.png',
  'h': 'images/h.png',
  'i': 'images/i.png',
  'j': 'images/j.png',
  'k': 'images/k.png',
  'l': 'images/l.png',
  'm': 'images/m.png',
  'n': 'images/n.png',
  'o': 'images/o.png',
  'p': 'images/p.png',
  'q': 'images/q.png',
  'r': 'images/r.png',
  's': 'images/s.png',
  't': 'images/t.png',
  'u': 'images/u.png',
  'v': 'images/v.png',
  'w': 'images/w.png',
  'x': 'images/x.png',
  'y': 'images/y.png',
  'z': 'images/z.png',
  '0': 'images/0.png',
  '1': 'images/1.png',
  '2': 'images/2.png',
  '3': 'images/3.png',
  '4': 'images/4.png',
  '5': 'images/5.png',
  '6': 'images/6.png',
  '7': 'images/7.png',
  '8': 'images/8.png',
  '9': 'images/9.png',
  'hi': 'images/hi.png',
  'hello': 'images/hello.png',
  'bye': 'images/bye.png',
  'thank you': 'images/thankyou.png',
  'please': 'images/please.png',
  'excuse me': 'images/excuseme.png',
  'beautiful': 'images/beautiful.png',
  'pretty': 'images/beautiful.png',
  'sorry': 'images/sorry.png',
  'eat': 'images/eat.png',
  'more': 'images/more.png',
  'help': 'images/help.png',
  'stop': 'images/stop.png',
  'welcome': 'images/welcome.png',
  'good morning': 'images/goodmorning.png',
  'good night': 'images/goodnight.png',
  'what is your name?': 'images/yourname.png',
  'my name is...': 'images/myname.png',
  'how are you?': 'images/howareyou.png',
  'are you okay?': 'images/fine.png',
  'nice to meet you': 'images/nicemeetyou.png',
  'everything is great': 'images/everythingsgreat.png'
};

function navigateTo(pageId) {
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  document.getElementById(pageId).classList.add('active');
}

function searchSign() {
  const searchInput = document.getElementById('searchInput').value.toLowerCase();
  const searchResult = document.getElementById('searchResult');
  searchResult.innerHTML = '';
  if (levelData[searchInput]) {
    searchResult.innerHTML = `<img src="${levelData[searchInput]}" alt="Sign for ${searchInput}" style="max-width: 150px; height: auto;">`;
  } else {
    searchResult.innerHTML = `<p>Sign not found for "${searchInput}"</p>`;
  }
}

function startLevel(level) {
  currentLevel = level;
  currentStep = 0;
  const levelTitle = document.getElementById('levelTitle');
  switch (level) {
    case 1:
      levelData = {
        'A': 'images/a.png',
        'B': 'images/b.png',
        'C': 'images/c.png',
        'D': 'images/d.png',
        'E': 'images/e.png',
        'F': 'images/f.png',
        'G': 'images/g.png',
        'H': 'images/h.png',
        'I': 'images/i.png',
        'J': 'images/j.png',
        'K': 'images/k.png',
        'L': 'images/l.png',
        'M': 'images/m.png',
        'N': 'images/n.png',
        'O': 'images/o.png',
        'P': 'images/p.png',
        'Q': 'images/q.png',
        'R': 'images/r.png',
        'S': 'images/s.png',
        'T': 'images/t.png',
        'U': 'images/u.png',
        'V': 'images/v.png',
        'W': 'images/w.png',
        'X': 'images/x.png',
        'Y': 'images/y.png',
        'Z': 'images/z.png'
      };
      break;
    case 2:
      levelData = {
        '0': 'images/0.png',
        '1': 'images/1.png',
        '2': 'images/2.png',
        '3': 'images/3.png',
        '4': 'images/4.png',
        '5': 'images/5.png',
        '6': 'images/6.png',
        '7': 'images/7.png',
        '8': 'images/8.png',
        '9': 'images/9.png'
      };
      break;
    case 3:
      levelData = {
        'Hi': 'images/hi.png',
        'Hello': 'images/hello.png',
        'Bye': 'images/bye.png',
        'Thank You': 'images/thankyou.png',
        'Please': 'images/please.png',
        'Excuse Me': 'images/excuseme.png',
        'Beautiful': 'images/beautiful.png',
        'Sorry': 'images/sorry.png',
        'Eat': 'images/eat.png',
        'More': 'images/more.png',
        'Help': 'images/help.png',
        'Stop': 'images/stop.png',
        'Welcome': 'images/welcome.png',
        'Good Morning': 'images/goodmorning.png',
        'Good Night': 'images/goodnight.png'
      };
      break;
    case 4:
      levelData = {
        'What is Your Name?': 'images/yourname.png',
        'My Name is...': 'images/myname.png',
        'How are you': 'images/howareyou.png',
        'Are you Okay?': 'images/fine.png',
        'Nice to Meet You!': 'images/nicemeetyou.png',
        'Everything is Great!': 'images/everythingsgreat.png'
      };
      break;
    default:
      levelData = {};
      break;
  }
  levelTitle.innerText = `Level ${level}`;
  updateLevelContent();
  navigateTo('levelPage');
}

function updateLevelContent() {
  const levelContent = document.getElementById('levelContent');
  const keys = Object.keys(levelData);
  const currentItem = keys[currentStep];
  const itemImageSrc = levelData[currentItem];
  levelContent.innerHTML = `<img src="${itemImageSrc}" alt="Sign for ${currentItem}" style="max-width: 200px; height: auto;"><p>${currentItem}</p>`;
}

function navigateLevel(direction) {
  const keys = Object.keys(levelData);
  currentStep += direction;
  if (currentStep < 0) currentStep = 0;
  if (currentStep >= keys.length) currentStep = keys.length - 1;
  updateLevelContent();
}

function completeLevel() {
  progress += 25;
  if (progress > 100) progress = 100;
  document.getElementById('progress').style.width = `${progress}%`;
  document.getElementById('progressText').innerText = `Progress: ${progress}%`;
  navigateTo('learningPage');
}

navigateTo('homepage');
