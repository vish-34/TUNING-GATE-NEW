function loaderanimation() {
    // document.addEventListener('DOMContentLoaded', function(){
    //     setTimeout(function() {
    //         document.getElementById('logo-animation').style.display = 'none';
    //         const textContainer = document.getElementById('text-container');
    //         const fadeText = document.getElementById('fade-text')
    //         textContainer.style.display = 'block';
    //         textContainer.querySelector('h1').style.opacity = '1';
          
    //         setTimeout (function(){
    //             fadeText.style.animation = 'moveUpFadeOut 3s ease forwards'
    //         },2000)
    
    //         const fadeText2 = document.getElementById('fade-text2')
    //         textContainer.style.display = 'block';
    //         textContainer.querySelector('h2').style.opacity = '1';
          
    //         setTimeout (function(){
    //             fadeText2.style.animation = 'moveUpFadeOut 3s ease forwards'
    //         },2000)
    //     },2000);
    // });    

    //load contetn
    // window.addEventListener('load', function () {
    //     //hide the loader
    //     const loader = this.document.getElementById('loader-animation');
    //     loader.style.display = 'none';

    //     //fade in main content
    //     const mainContent = document.getElementById("main-content");
    //     mainContent.style.opacity = 1 ;
    // });
}
loaderanimation()

function slideranimation () {
const items = document.querySelectorAll('.slider .list .item');
const next = document.getElementById('next');
const prev = document.getElementById('prev');
// const boxes = document.getElementById('.boxes');
// const scrollAmount = 1000;
// const boxes = document.getElementById('.boxes');

//config param
let countItem = items.length;
let ItemActive = 0;

//event next click
next.onclick = function () {
    ItemActive = (ItemActive + 1) % countItem;
    showSlider();
}

//event prev click

prev.onclick = function () {
    ItemActive = (ItemActive - 1) % countItem
    showSlider();
}

// auto run slider

let refreshInterval = setInterval(() => {
    next.click();
},5000)

function showSlider () {
    //remove item active old
    let ItemActiveOld = document.querySelector('.slider .list .item.active');
    ItemActiveOld.classList.remove('active');

    //active new item

items [ItemActive].classList.add('active');

//clear auto time run slider
clearInterval(refreshInterval);
refreshInterval = setInterval(() => {
    next.click();
},5000);
}

}
slideranimation()

function scrollboxes () {
    // scroll boxes 

document.addEventListener('DOMContentLoaded', () => {

    const Thirdsection = document.querySelector('.third-section');
    const Forthsection = document.querySelector('.forth-section');
    const Fifthsection = document.querySelector('.fifth-section');
    const Sixthsection = document.querySelector('.sixth-section');
    const Seventhsection = document.querySelector('.seventh-section');
    const Eightsection = document.querySelector('.eight-section');

    // scroll for the third section 
    const prevButton = Thirdsection.querySelector('#scroll-left');
    const nextButton = Thirdsection.querySelector('#scroll-right');
    const boxesContainer = Thirdsection.querySelector('.boxes');

    // Calculation for third
    const boxWidth = Thirdsection.querySelector('.box').offsetWidth;
    const gap = parseInt(getComputedStyle(boxesContainer).gap, 10);
    const scrollAmount = boxWidth + gap + 500;

    // Handle scrolling left
    prevButton.addEventListener('click', () => {
        boxesContainer.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });

    // Handle scrolling right
    nextButton.addEventListener('click', () => {
        boxesContainer.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });

    
     // scroll for the forth section 
     const prevButtonForth = Forthsection.querySelector('#scroll-left');
     const nextButtonForth = Forthsection.querySelector('#scroll-right');
     const boxesContainerForth = Forthsection.querySelector('.boxes');
 
     // Calculation for forth
     const boxWidthForth = Forthsection.querySelector('.box').offsetWidth;
     const gapForth = parseInt(getComputedStyle(boxesContainerForth).gap, 10);
     const scrollAmountForth = boxWidthForth + gapForth + 500;
 
     // Handle scrolling left
     prevButtonForth.addEventListener('click', () => {
         boxesContainerForth.scrollBy({
             left: -scrollAmountForth,
             behavior: 'smooth'
         });
     });
 
     // Handle scrolling right
     nextButtonForth.addEventListener('click', () => {
         boxesContainerForth.scrollBy({
             left: scrollAmountForth,
             behavior: 'smooth'
         });
     });

       // scroll for the fifth section 
       const prevButtonFifth = Fifthsection.querySelector('#scroll-left');
       const nextButtonFifth = Fifthsection.querySelector('#scroll-right');
       const boxesContainerFifth = Fifthsection.querySelector('.boxes');
   
       // Calculation for fifth
       const boxWidthFifth = Forthsection.querySelector('.box').offsetWidth;
       const gapFifth = parseInt(getComputedStyle(boxesContainerFifth).gap, 10);
       const scrollAmountFifth = boxWidthFifth + gapFifth + 500;
   
       // Handle scrolling left
       prevButtonFifth.addEventListener('click', () => {
           boxesContainerFifth.scrollBy({
               left: -scrollAmountForth,
               behavior: 'smooth'
           });
       });
   
       // Handle scrolling right
       nextButtonFifth.addEventListener('click', () => {
           boxesContainerFifth.scrollBy({
               left: scrollAmountForth,
               behavior: 'smooth'
           });
       });

        // scroll for the sixth section 
        const prevButtonSixth = Sixthsection.querySelector('#scroll-left');
        const nextButtonSixth = Sixthsection.querySelector('#scroll-right');
        const boxesContainerSixth = Sixthsection.querySelector('.boxes');
    
        // Calculation for fifth
        const boxWidthSixth = Sixthsection.querySelector('.box').offsetWidth;
        const gapSixth = parseInt(getComputedStyle(boxesContainerSixth).gap, 10);
        const scrollAmountSixth = boxWidthSixth + gapSixth + 500;
    
        // Handle scrolling left
        prevButtonSixth.addEventListener('click', () => {
            boxesContainerSixth.scrollBy({
                left: -scrollAmountForth,
                behavior: 'smooth'
            });
        });
    
        // Handle scrolling right
        nextButtonSixth.addEventListener('click', () => {
            boxesContainerSixth.scrollBy({
                left: scrollAmountForth,
                behavior: 'smooth'
            });
        });

            // scroll for the seventh section 
            const prevButtonSeventh = Seventhsection.querySelector('#scroll-left');
            const nextButtonSeventh = Seventhsection.querySelector('#scroll-right');
            const boxesContainerSeventh = Seventhsection.querySelector('.boxes');
        
            // Calculation for fifth
            const boxWidthSeventh = Seventhsection.querySelector('.box').offsetWidth;
            const gapSeventh = parseInt(getComputedStyle(boxesContainerSeventh).gap, 10);
            const scrollAmountSeventh = boxWidthSeventh + gapSeventh + 500;
        
            // Handle scrolling left
            prevButtonSeventh.addEventListener('click', () => {
                boxesContainerSeventh.scrollBy({
                    left: -scrollAmountForth,
                    behavior: 'smooth'
                });
            });
        
            // Handle scrolling right
            nextButtonSeventh.addEventListener('click', () => {
                boxesContainerSeventh.scrollBy({
                    left: scrollAmountForth,
                    behavior: 'smooth'
                });
            });

             // scroll for the eight section 
             const prevButtonEight = Eightsection.querySelector('#scroll-left');
             const nextButtonEight = Eightsection.querySelector('#scroll-right');
             const boxesContainerEight = Eightsection.querySelector('.boxes');
         
             // Calculation for fifth
             const boxWidthEight = Eightsection.querySelector('.box').offsetWidth;
             const gapEight = parseInt(getComputedStyle(boxesContainerEight).gap, 10);
             const scrollAmountEight = boxWidthEight + gapEight + 500;
         
             // Handle scrolling left
             prevButtonEight.addEventListener('click', () => {
                 boxesContainerEight.scrollBy({
                     left: -scrollAmountEight,
                     behavior: 'smooth'
                 });
             });
         
             // Handle scrolling right
             nextButtonEight.addEventListener('click', () => {
                 boxesContainerEight.scrollBy({
                     left: scrollAmountEight,
                     behavior: 'smooth'
                 });
             });
       
});

}
scrollboxes()

function randompicker () {
    // random playlist picker 

document.getElementById("shuffleBtn").addEventListener("click", function() {
    // Get all visible playlist covers (the ones user can see)
    const visibleCovers = Array.from (document.querySelectorAll(".playlist-container .playlist-cover"));
    
    // Get all hidden playlist covers (the ones in the backend)
    const hiddenCovers = Array.from(document.querySelectorAll(".hidden-playlist .playlist-cover"));
    
    // Combine both visible and hidden covers into one array
    const allCovers = [...visibleCovers, ...hiddenCovers];

    //randomly pick a cover
    const randomIndex = Math.floor(Math.random () * allCovers.length);
    const selectedCover = allCovers[randomIndex];

    //remove any existing selection
    visibleCovers.forEach(cover => {
        cover.style.width = "100px";
        cover.style.height = "100px";
     
    //initiial position
        cover.style.position = "absolute";
        cover.style.top = Math.random () * 80 + "%";
        cover.style.left = Math.random () * 80 + "%";
        cover.classList.remove("selected");
        cover.classList.add("fade-out");
    });

    // if the selected is hidden bring it in the grid
    if(hiddenCovers.includes(selectedCover)) {
        const coverGrid = document.querySelector(".playlist-container");
        coverGrid.appendChild(selectedCover);
        selectedCover.style.display = "block" ;
    }

    //fade out rest of the covers
    allCovers.forEach(cover => {
        if(cover !== selectedCover) {
            cover.classList.add("fade-out");
        }
    });

    //reset selected cover to 100x100
    selectedCover.style.width = "100px";
    selectedCover.style.height = "100px";
    selectedCover.classList.remove("fade-out");
   
    setTimeout(function() {
        selectedCover.style.width = "200px"; // Enlarge to 200px
        selectedCover.style.height = "200px";
        // Set position to center the selected cover within the container
        selectedCover.style.top = "50%";  // Move to middle vertically
        selectedCover.style.left = "50%"; // Move to middle horizontally
        selectedCover.style.transform = "translate(-50%, -50%)"; // Adjust centering
        selectedCover.style.zIndex = "10"; // Bring to the front
        selectedCover.classList.add("selected-cover");

    }); 
});
}
randompicker()

function playsongfromImg() {
    // Create and append the audio element to the body
const audio = document.createElement('audio');
document.body.appendChild(audio);

// Get the play button and other elements
const masterPlay = document.getElementById('masterPlay');
const progressBar = document.querySelector('.progress-bar');
const progress = document.querySelector('.progress');
const currentTimeElement = document.getElementById('current-time');
const totalDurationElement = document.getElementById('total-duration');

// Function to play/pause the audio
masterPlay.addEventListener('click', () => {
    if (audio.paused || audio.currentTime <= 0) {
        audio.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
    } else {
        audio.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
    }
});

// Update the progress bar as the audio plays
audio.addEventListener('timeupdate', () => {
    const progressPercent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = `${progressPercent}%`;
    const currentTime = formatTime(audio.currentTime);
    currentTimeElement.textContent = currentTime;
});

// Seek functionality
progressBar.addEventListener('click', (e) => {
    const progressBarWidth = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / progressBarWidth) * duration;
});

// Initialize time elements
currentTimeElement.textContent = "0:00";
totalDurationElement.textContent = "0:00";

audio.addEventListener('loadedmetadata', () => {
    const duration = formatTime(audio.duration);
    totalDurationElement.textContent = duration;
});

// Format time function
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secondsPart = Math.floor(seconds % 60);
    return `${minutes}:${secondsPart < 10 ? '0' : ''}${secondsPart}`;
}

// Play song function
function playSong(imgElement) {
    const songSrc = imgElement.getAttribute('data-song'); // Get the song URL from the data attribute
    if (songSrc) {
        audio.src = songSrc; // Set the audio src to the song URL
        audio.play(); // Play the song
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
    }
}

// Add event listeners to all cover images
document.querySelectorAll('.cover-image').forEach(img => {
    img.addEventListener('click', () => playSong(img));
});

// Add event listeners to all cover images in the shuffle box
document.querySelectorAll('.playlist-cover').forEach(img => {
    img.addEventListener('click', () => playSong(img));
});

// Function to play song when a slide is clicked
function playSongFromSlide(slideElement) {
    const songSrc = slideElement.getAttribute('data-song'); // Get the song URL from the data attribute
    if (songSrc) {
        audio.src = songSrc; // Set the audio source to the song URL
        audio.play(); // Play the song
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
    }
}

// Add event listeners to all slide elements inside #playlistPage
document.querySelectorAll('#playlistPage .slide').forEach(slide => {
    slide.addEventListener('click', () => playSongFromSlide(slide));
});


}
playsongfromImg()

function moodclickPLaylistchange() {
document.getElementById("lovePlaylist").style.display = "none";
document.getElementById("happyPlaylist").style.display = "none";
document.getElementById("rockPlaylist").style.display = "none";
document.getElementById("sadPlaylist").style.display = "none";


    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("love").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var lovePlaylist = document.getElementById("lovePlaylist");
            lovePlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });

            //  //back btn function
            //  document.getElementById('playlist-back').addEventListener('click' ,function () {
            //     const  mainContent = document.getElementById("main-content");
            //     mainContent.style.display = "block";

            //     const  lovePlaylist = document.getElementById("lovePlaylist");
            //     lovePlaylist.style.display = "none";

                
            //  });
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("happy").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var happyPlaylist = document.getElementById("happyPlaylist");
            happyPlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });

              //back btn function
              document.getElementById('playlist-back').addEventListener('click' ,function () {
                const  mainContent = document.getElementById("main-content");
                mainContent.style.display = "block";

                const  happyPlaylist = document.getElementById("happyPlaylist");
                happyPlaylist.style.display = "none";

                
             });
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("rock").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var happyPlaylist = document.getElementById("rockPlaylist");
            happyPlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });

              //back btn function
              document.getElementById('playlist-back').addEventListener('click' ,function () {
                var mainContent = document.getElementById("main-content");
                mainContent.style.display = "block";

                var rockPlaylist = document.getElementById("rockPlaylist");
                rockPlaylist.style.display = "none";
             });
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("sad").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var happyPlaylist = document.getElementById("sadPlaylist");
            happyPlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });

              //back btn function
              document.getElementById('playlist-back').addEventListener('click' ,function () {
                var mainContent = document.getElementById("main-content");
                mainContent.style.display = "block";

                var sadPlaylist = document.getElementById("sadPlaylist");
                sadPlaylist.style.display = "none";
             });
        });
    });


   
}
moodclickPLaylistchange()

function clicktosignin () {
    document.addEventListener("DOMContentLoaded", function () {
        document.getElementById('sign-in-now').addEventListener("click", function() {
            const mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";

            const signIn = document.getElementById("sign-in-page");
            signIn.style.display = "block";
        })
    })

    const container = document.getElementById('container');
    const overlayCon = document.getElementById('overlayCon');
    const overlayBtn = document.getElementById('overlayBtn');

    overlayBtn.addEventListener('click', () => {
        container.classList.toggle('right-panel-active');

        overlayBtn.classList.remove('btnScaled');
        window.requestAnimationFrame( ()=> {
            overlayBtn.classList.add('btnScaled');
        })
    });

}
clicktosignin()

function clickplaylist(){
    const playlistIdsToHide = ['kingPlaylist','divinePlaylist','anuvjainPlaylist','arijitPlaylist','jubinPlaylist','guruPlaylist','kkPlaylist','sonuPlaylist',
        'atifPlaylist','raftaarPlaylist','talhaPlaylist','honeyPlaylist','vilenPlaylist','beyoncePlaylist','arianaPlaylist','2pacPlaylist','drakePlaylist',
        'duapilaPlaylist','eminemPlaylist','harryPlaylist','justinPlaylist','kanyePlaylist','rihannaPlaylist','selenaPlaylist','shawnPlaylist','taylorPlaylist',
        'weekPlaylist'
    ];

    function hidePlaylist() {
        playlistIdsToHide.forEach(id => {
            const playlistElement = document.getElementById(id);
            if(playlistElement){
                playlistElement.style.display = 'none';
            }
        });
    }

    hidePlaylist();

    // Array of playlist IDs and their corresponding image IDs
const playlists = [
    { imgId: "king", playlistId: "kingPlaylist" },
    { imgId: "divine", playlistId: "divinePlaylist" },
    { imgId: "anuv", playlistId: "anuvjainPlaylist" },
    { imgId: "arijit", playlistId: "arijitPlaylist" },
    { imgId: "jubin", playlistId: "jubinPlaylist" },
    { imgId: "guru", playlistId: "guruPlaylist" },
    { imgId: "kk", playlistId: "kkPlaylist" },
    { imgId: "atif", playlistId: "atifPlaylist" },
    { imgId: "raftaar", playlistId: "raftaarPlaylist" },
    { imgId: "talha", playlistId: "talhaPlaylist" },
    { imgId: "honey", playlistId: "honeyPlaylist" },
    { imgId: "vilen", playlistId: "vilenPlaylist" },
    { imgId: "shawn", playlistId: "shawnPlaylist" },
    { imgId: "selena", playlistId: "selenaPlaylist" },
    { imgId: "taylor", playlistId: "taylorPlaylist" },
    { imgId: "drake", playlistId: "drakePlaylist" },
    { imgId: "beyonce", playlistId: "beyoncePlaylist" },
    { imgId: "week", playlistId: "weekPlaylist" },
    { imgId: "ariana", playlistId: "arianaPlaylist" },
    { imgId: "justin", playlistId: "justinPlaylist" },
    { imgId: "harry", playlistId: "harryPlaylist" },
    { imgId: "rihanna", playlistId: "rihannaPlaylist" },
    { imgId: "dualipa", playlistId: "dualipaPlaylist" },
    { imgId: "kanye", playlistId: "kanyePlaylist" },
    { imgId: "eminem", playlistId: "eminemPlaylist" },
    { imgId: "2pac", playlistId: "2pacPlaylist" },
    // Add more playlists here as needed
];

document.addEventListener("DOMContentLoaded", function() {
    playlists.forEach(({ imgId, playlistId }) => {
        document.getElementById(imgId).addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";

            // Show the selected playlist
            document.getElementById(playlistId).style.display = "block";

            // Scroll to the top of the page
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    

    // PlaylistIdsToHide.forEach(playlistId => {
    //     const backbtn = document.querySelector(`#${playlistId} #playlist-back`);
    //     if(backbtn) {
    //         backbtn.addEventListener('click', function () {
    //             document.getElementById(playlistId).style.display = 'none';
    //             document.getElementById(main-content).style.display = 'block';
    //         });
    //     }
    // }); 
});

}
clickplaylist()

function sliderplaylist() {

 document.getElementById("1directionPlaylist").style.display = "none";
 document.getElementById("edPlaylist").style.display = "none";
 document.getElementById("karanPlaylist").style.display = "none";
 document.getElementById("hanumanPlaylist").style.display = "none";
 document.getElementById("eilishPlaylist").style.display = "none";


    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("be").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var lovePlaylist = document.getElementById("eilishPlaylist");
            lovePlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });

             
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("1direction").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var happyPlaylist = document.getElementById("1directionPlaylist");
            happyPlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("ed").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var happyPlaylist = document.getElementById("edPlaylist");
            happyPlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("karan").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var happyPlaylist = document.getElementById("karanPlaylist");
            happyPlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });

    document.addEventListener("DOMContentLoaded", function() {
        document.getElementById("hanuman").addEventListener("click", function () {
            var mainContent = document.getElementById("main-content");
            mainContent.style.display = "none";
    
            var happyPlaylist = document.getElementById("hanumanPlaylist");
            happyPlaylist.style.display = "block";

             // Scroll to the top of the page
             window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });


}
sliderplaylist()

