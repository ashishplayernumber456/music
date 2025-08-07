let now_playing = document.querySelector('.now-playing');
let track_art = document.querySelector('.track-art');
let track_name = document.querySelector('.track-name');
let track_artist = document.querySelector('.track-artist');

let playpause_btn = document.querySelector('.playpause-track');
let next_btn = document.querySelector('.next-track');
let prev_btn = document.querySelector('.prev-track');

let seek_slider = document.querySelector('.seek_slider');
let volume_slider = document.querySelector('.volume_slider');
let curr_time = document.querySelector('.current-time');
let total_duration = document.querySelector('.total-duration');
let wave = document.getElementById('wave');
let randomIcon = document.querySelector('.fa-random');
let curr_track = document.createElement('audio');

let track_index = 0;
let isPlaying = false;
let isRandom = false;
let updateTimer;

const music_list = [
    {
        img : '6228_4.jpg',
        name : 'Ram Aayenge',
        artist : 'Urvashi Kiran Sharma',
        music : 'Ram-Aayenge-to-Angana-Sajaungi-(Female-Version)(PaglaSongs.Com.Se).mp3'
    },
    {
        img : 'Har-Har-Bhole-Namah-Shivay.jpg',
        name : 'Har Har Bhole',
        artist : 'various',
        music : 'Har-Har-Bhole-Namah-Shivay.mp3'
    },
    {
        img : 'Tum-Prem-Ho-Tum-Preet-Ho.jpg',
        name : 'Tum-Prem',
        artist : 'Tum-Prem-Ho-Tum-Preet-Ho',
        music : 'Tum-Prem-Ho-Tum-Preet-Ho.mp3'
    },
    {
        img : 'ashish1.jpeg',
        name : 'Deva Deva',
        artist : 'Arijit Singh',
        music : 'Deva Deva (Lyrics) - Brahmāstra Arijit Singh Om Deva Deva namah.mp3'
    },
    
    {
        img : 'I-Tried-So-Hard.jpg',
        name : 'I Tried So Hard',
        artist : 'Mellen Gi & Tommee Profitt Remix',
        music : 'I-Tried-So-Hard.mp3'
    },
    {
        img : 'ashish.jpeg',
        name : '.....',
        artist : '---',
        music : 'Coldplay - Hymn For The Weekend.mp3'
    },
     {
        img : 'ashish2.jpeg',
        name : 'Despacito',
        artist : '---',
        music : 'Despacito.mp3'
    },
    {
        img : 'ashish3.jpeg',
        name : '---',
        artist : '...',
        music : 'David_Guetta_-_2U_ft_Justin_Bieber.mp3'
    },
    {
        img : 'ashish4.jpeg',
        name : 'Don Omar Ft',
        artist : '...',
        music : 'Don Omar Ft. Lucenzo - Danza Kuduro.mp3'
    },
    {
        img : 'ashish.jpeg',
        name : 'Despacito',
        artist : '---',
        music : 'Despacito.mp3'
    },
    {
        img : 'Tu-Aata-Hai-Seene-Mein.jpg',
        name : 'Tu-Aata-Hai-Seene-Mein',
        artist : 'Tu-Aata-Hai-Seene-Mein',
        music : 'Tu-Aata-Hai-Seene-Mein.mp3'
    },
    {
        img : 'vaaste.jpg',
        name : 'vaaste',
        artist : 'Vaaste Nikhil Dsouza',
        music : 'Vaaste Nikhil Dsouza 320 Kbps.mp3'
    },

    {
        img : 'ashish.jpeg',
        name : 'channa Mereya',
        artist : 'Channa Mereya',
        music : 'Channa Mereya.mp3'
    },
     {
        img : 'ashish2.jpeg',
        name : 'Chaand Mera Naraaz Hai',
        artist : 'Tony Kakkar  Neha Kakkar',
        music : 'Chaand Mera Naraaz Hai - Tony Kakkar  Neha Kakkar.mp3'
    },

     {
        img : 'ashish4.jpeg',
        name : 'Chal Wahan Jaate Hain',
        artist : '---',
        music : 'Chal Wahan Jaate Hain.mp3'
    },

     {
        img : 'ashish.jpeg',
        name : 'Chan Kitthan',
        artist : '---',
        music : 'Chan Kitthan Song  Ayushmann Khurrana  Pranitha Subhash  Rochak Kohli.mp3'
    },

     {
        img : 'ashish2.jpeg',
        name : 'Channa Mereya',
        artist : '---',
        music : 'Channa Mereya.mp3'
    },

    {
        img : 'ashish3.jpeg',
        name : 'Bawara Mann',
        artist : '---',
        music : 'Bawara Mann.mp3'
    },
    {
        img : 'ashish4.jpeg',
        name : 'bekhayali',
        artist : '---',
        music : 'bekhayali_kabir_singh.mp3'
    },
    {
        img : 'ashish.jpeg',
        name : 'Bewafa Tera Masoom Chehra',
        artist : '---',
        music : 'Bewafa Tera Masoom Chehra (LYRICAL) Rochak Kohli Feat. Jubin Nautiyal, Rashmi V _ Karan Mehra, Ihana.mp3'
    },
    {
        img : 'ashish2.jpeg',
        name : '....',
        artist : '---',
        music : 'Bholenath - Sumit Goswami  Kaka  Shanky Goswami.mp3'
    },
    {
        img : 'ashish3.jpeg',
        name : 'Dard Dilo Ke',
        artist : '---',
        music : 'Dard Dilo Ke (Remix).mp3'
    },
    {
        img : 'ashish4.jpeg',
        name : '....',
        artist : '---',
        music : 'David_Guetta_-_2U_ft_Justin_Bieber.mp3'
    },
    {
        img : 'ashish.jpeg',
        name : 'andeya',
        artist : '---',
        music : 'Bandeya_(From_Dil_Juunglee)_-_320kbps.mp3'
    },
    {
        img : 'ashish2.jpeg',
        name : 'Dekhate Dekhate',
        artist : '---',
        music : 'dekhate.mp3'
    },
   
    {
        img : 'ashish3.jpeg',
        name : 'Dheere Dheere',
        artist : 'Yo Yo Honey Singh ',
        music : 'Dheere Dheere - Yo Yo Honey Singh  Mashup.mp3'
    },
    {
        img : 'ashish4.jpeg',
        name : 'Dil Diyan Gallan',
        artist : '---',
        music : 'Dil_Diyan_Gallan-.mp3'
    },
    {
        img : 'ashish2.jpeg',
        name : 'Diye Jalte Hain',
        artist : '---',
        music : 'Diye Jalte Hain.mp3'
    },
    {
        img : 'ashish3.jpeg',
        name : 'Do Pal',
        artist : '---',
        music : 'Do Pal - Veer-Zaara.mp3'
    },
    {
        img : 'ashish4.jpeg',
        name : 'Do Pal',
        artist : '---',
        music : 'Do Pal.mp3'
    },
    {
        img : 'ashish.jpeg',
        name : 'Aap Jo Is Tarah Se Tadapayenge',
        artist : '---',
        music : 'Aap Jo Is Tarah Se Tadapayenge.mp3'
    },
    {
        img : 'ashish2.jpeg',
        name : 'channa Mereya',
        artist : '---',
        music : 'Channa Mereya.mp3'
    },
    {
        img : 'ashish3.jpeg',
        name : 'Bandeya',
        artist : '---',
        music : 'Bandeya_(From_Dil_Juunglee)_-_320kbps.mp3'
    },

    {
        img : 'ashish4.jpeg',
        name : 'Arijit Singh DJ',
        artist : '---',
        music : 'Arijit Singh Mashup 2016 - DJ Gaurav GRS .mp3'
    },
    {
        img : 'ashish2.jpeg',
        name : 'DJ',
        artist : '---',
        music : 'EMIWAY - FIRSE MACHAYENGE.mp3'
    },
    
    {
        img : 'ashish3.jpeg',
        name : 'DJ',
        artist : '---',
        music : 'Breakup Mashup 2018  Vizzkid  Sunix Thakor.mp3'
    },
    {
        img : 'ashish4.jpeg',
        name : 'Billian Billian',
        artist : '---',
        music : 'Billian Billian_320(DjPaji.Com).mp3'
    },
    
    {
        img : 'ashish.jpeg',
        name : 'DJ',
        artist : '---',
        music : 'Breakup Mashup 2018  Vizzkid  Sunix Thakor.mp3'
    },
    {
        img : 'ashish2.jpeg',
        name : 'DJ',
        artist : '---',
        music : 'Breakup Mashup 2018  Vizzkid  Sunix Thakor.mp3'
    },
    {
        img : 'ashish3.jpeg',
        name : 'Bholenath',
        artist : '---',
        music : 'Bholenath - Sumit Goswami  Kaka  Shanky Goswami.mp3'
    },
    {
        img : 'Jale-Sapna-Choudhary-500-500.jpg',
        name : 'Unstoppable',
        artist : 'Sapna Choudhary',
        music : 'Jale Sapna Choudhary 128 Kbps.mp3'
    },
    {
        img : 'kallo-komal-choudhary-500-500.jpg',
        name : 'kallo',
        artist : 'Komal Chaudhary, Harjeet Deewana',
        music : 'Kallo Komal Choudhary 128 Kbps.mp3'
    },
    {
        img : 'Zaroori.jpg',
        name : 'Zaroori Tha',
        artist : 'Zaroori Tha',
        music : 'Zaroori Tha-(SambalpuriStar.In).mp3'
    },
    {
        img : '15736_4.jpg',
        name : 'Trailer',
        artist : 'Not The End',
        music : 'Chaal-Chal-Tu-Apni-Main-Tujhe-Pahchan-Lunga_320(PaglaSongs).mp3'
    }
   

];

loadTrack(track_index);

function loadTrack(track_index){
    clearInterval(updateTimer);
    reset();

    curr_track.src = music_list[track_index].music;
    curr_track.load();

    track_art.style.backgroundImage = "url(" + music_list[track_index].img + ")";
    track_name.textContent = music_list[track_index].name;
    track_artist.textContent = music_list[track_index].artist;
    now_playing.textContent = "Playing music " + (track_index + 1) + " of " + music_list.length;

    updateTimer = setInterval(setUpdate, 1000);

    curr_track.addEventListener('ended', nextTrack);
    random_bg_color();
}

function random_bg_color(){
    let hex = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'a', 'b', 'c', 'd', 'e'];
    let a;

    function populate(a){
        for(let i=0; i<6; i++){
            let x = Math.round(Math.random() * 14);
            let y = hex[x];
            a += y;
        }
        return a;
    }
    let Color1 = populate('#');
    let Color2 = populate('#');
    var angle = 'to right';

    let gradient = 'linear-gradient(' + angle + ',' + Color1 + ', ' + Color2 + ")";
    document.body.style.background = gradient;
}
function reset(){
    curr_time.textContent = "00:00";
    total_duration.textContent = "00:00";
    seek_slider.value = 0;
}
function randomTrack(){
    isRandom ? pauseRandom() : playRandom();
}
function playRandom(){
    isRandom = true;
    randomIcon.classList.add('randomActive');
}
function pauseRandom(){
    isRandom = false;
    randomIcon.classList.remove('randomActive');
}
function repeatTrack(){
    let current_index = track_index;
    loadTrack(current_index);
    playTrack();
}
function playpauseTrack(){
    isPlaying ? pauseTrack() : playTrack();
}
function playTrack(){
    curr_track.play();
    isPlaying = true;
    track_art.classList.add('rotate');
    wave.classList.add('loader');
    playpause_btn.innerHTML = '<i class="fa fa-pause-circle fa-5x"></i>';
}
function pauseTrack(){
    curr_track.pause();
    isPlaying = false;
    track_art.classList.remove('rotate');
    wave.classList.remove('loader');
    playpause_btn.innerHTML = '<i class="fa fa-play-circle fa-5x"></i>';
}
function nextTrack(){
    if(track_index < music_list.length - 1 && isRandom === false){
        track_index += 1;
    }else if(track_index < music_list.length - 1 && isRandom === true){
        let random_index = Number.parseInt(Math.random() * music_list.length);
        track_index = random_index;
    }else{
        track_index = 0;
    }
    loadTrack(track_index);
    playTrack();
}
function prevTrack(){
    if(track_index > 0){
        track_index -= 1;
    }else{
        track_index = music_list.length -1;
    }
    loadTrack(track_index);
    playTrack();
}
function seekTo(){
    let seekto = curr_track.duration * (seek_slider.value / 100);
    curr_track.currentTime = seekto;
}
function setVolume(){
    curr_track.volume = volume_slider.value / 100;
}
function setUpdate(){
    let seekPosition = 0;
    if(!isNaN(curr_track.duration)){
        seekPosition = curr_track.currentTime * (100 / curr_track.duration);
        seek_slider.value = seekPosition;

        let currentMinutes = Math.floor(curr_track.currentTime / 60);
        let currentSeconds = Math.floor(curr_track.currentTime - currentMinutes * 60);
        let durationMinutes = Math.floor(curr_track.duration / 60);
        let durationSeconds = Math.floor(curr_track.duration - durationMinutes * 60);

        if(currentSeconds < 10) {currentSeconds = "0" + currentSeconds; }
        if(durationSeconds < 10) { durationSeconds = "0" + durationSeconds; }
        if(currentMinutes < 10) {currentMinutes = "0" + currentMinutes; }
        if(durationMinutes < 10) { durationMinutes = "0" + durationMinutes; }

        curr_time.textContent = currentMinutes + ":" + currentSeconds;
        total_duration.textContent = durationMinutes + ":" + durationSeconds;
    }
}