
// script.js - basit YouTube iframe kontrolü
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const yt1 = document.getElementById('yt1');
const yt2 = document.getElementById('yt2');

// YouTube embed URLs (autoplay)
const videos = [
  'https://www.youtube.com/embed/qIbQqf369QI?autoplay=1&rel=0',
  'https://www.youtube.com/embed/XbIj-EuUHtQ?autoplay=1&rel=0'
];
let current = 0;
let isPlaying = false;

function loadPlayer(index){
  // set src for the selected iframe, clear the other to stop it
  if(index === 0){
    yt1.src = videos[0];
    yt2.src = '';
  } else {
    yt2.src = videos[1];
    yt1.src = '';
  }
  isPlaying = true;
  playBtn.textContent = 'Dur: Şarkı Çalıyor';
}

function stopPlayers(){
  yt1.src = '';
  yt2.src = '';
  isPlaying = false;
  playBtn.textContent = 'Play';
}

// Toggle play - each click moves to next song
playBtn.addEventListener('click', () => {
  if(!isPlaying){
    loadPlayer(current);
  } else {
    // if already playing, switch to next track
    current = (current + 1) % videos.length;
    loadPlayer(current);
  }
});

pauseBtn.addEventListener('click', () => {
  stopPlayers();
});
