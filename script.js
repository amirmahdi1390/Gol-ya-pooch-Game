let leftButton = document.querySelector(".left");
let rightButton = document.querySelector(".right");
let emptyButton = document.querySelector(".empty");
let startButton = document.querySelector(".start"); 
let userScoreDisplay = document.querySelector(".user-score");
let systemScoreDisplay = document.querySelector(".system-score");
let emptyPlayDisplay = document.querySelector(".empthy-play");
let gameStateDisplay = document.querySelector(".game-state");
let timerDisplay = document.querySelector(".timer-value");
let videoElement = document.getElementById("gameVideo");
let videoContainer = document.querySelector(".video-container");
let gameModal = document.getElementById("gameModal");
let modalTitle = document.getElementById("modalTitle");
let modalMessage = document.getElementById("modalMessage");
let closedHandImage = document.getElementById("closedHandImage");
//================================================================================
//==================
let leftHand = 0;
let rightHand = 0;
let emptyPlaying = 0;
let isPlaying = false;
let userScore = 0;
let systemScore = 0;
let chosenHand = 0;

let user= null ;

let gameTimer = null;
let timeLeft = 60;

const videoList = [
 "./1.mp4",
 "./2.mp4",
 "./3.mp4",
 "./4.mp4",
 "./5.mp4",
 "./6.mp4",
 "./7.mp4",
];

function playRandomVideo() {
    
    closedHandImage.style.display = "none";
    videoElement.style.display = "block";
    const randomIndex = Math.floor(Math.random() * 7);
    videoElement.src = videoList[randomIndex];
    videoElement.load();
    videoElement.play();
}

function startTimer() {
    timeLeft = 60;
    updateTimerDisplay();
    
    if (gameTimer) {
        clearInterval(gameTimer);
    }
    
    gameTimer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay();
        
        if (timeLeft <= 0) {
            clearInterval(gameTimer);
            isPlaying = false;
            showModal("Time's Up!", "You Lost! Time ran out before you made your choice.");
            updateDiplay();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function showModal(title, message) {
    modalTitle.textContent = title;
    modalMessage.textContent = message;
    gameModal.classList.add("active");
}

function closeModal() {
    gameModal.classList.remove("active");
  
    timeLeft = 60;
    updateTimerDisplay();
   
    if (!isPlaying) {
        closedHandImage.style.display = "none";
        videoElement.style.display = "none";
    }
}

videoElement.addEventListener("ended", function() {
    videoElement.pause();
   
    videoElement.style.display = "none";
    closedHandImage.style.display = "block";
 
    if (isPlaying) {
        startTimer();
    }
})

startButton.addEventListener("click",()=>{
   if(isPlaying == false){
     isPlaying = true;
     videoContainer.classList.add("active");
     playRandomVideo();
   
     handleScore();
     choseRandomHand();
     console.log(isPlaying);
     updateDiplay()
   }
     
})

   
    leftButton.addEventListener("click", function() {
       if (isPlaying) {
        
           leftHand == 1 ? handleWin():handleLose();
        } 
    })
    rightButton.addEventListener("click", function() {
        if(isPlaying){
            rightHand == 1 ? handleWin():handleLose();
        }
    })
    emptyButton.addEventListener("click",()=>{
        if (isPlaying) {
            
            if (emptyPlaying != 3) {
                emptyPlaying++
                playRandomVideo();
                choseRandomHand()
            }else{
                showModal("No More Tries", "You've used all your empty playing attempts!");
            }
        }
    })


function choseRandomHand() {
    chosenHand = 0
    rightHand = 0;
    leftHand = 0;
     chosenHand = Math.floor(Math.random() * 2);
  
    chosenHand ==1? rightHand =1:leftHand = 1;
        console.log(chosenHand);
        
    updateDiplay()
}
function handleWin() {
    if (emptyPlaying == 0){
        userScore = userScore +2
    }else{
        userScore++;
    }
    if (gameTimer) {
        clearInterval(gameTimer);
    }
    showModal("You Won!", "Congratulations! You guessed correctly!");
    isPlaying = false;
    handleScore()
    updateDiplay()
}
function handleLose() {
    systemScore++;
    if (gameTimer) {
        clearInterval(gameTimer);
    }
    const correctHand = rightHand == 1 ? "Right" : "Left";
    showModal("You Lost!", `${correctHand} hand was the correct answer.`);
    isPlaying = false;
    handleScore()
    updateDiplay()
}
function handleScore() {
    if (userScore > 9 || systemScore > 9) {
        isPlaying = false;
        if (gameTimer) {
            clearInterval(gameTimer);
        }
        if (userScore > systemScore) {
            showModal("Game Finished!", "User Won The Game!")
        }else{
            showModal("Game Finished!", "System Won The Game!")
        }
    }
    updateDiplay()
}
function updateDiplay() {
    isPlaying == false ? emptyPlaying = 0:null;
 userScoreDisplay.innerHTML = `user score:${userScore}`;
    systemScoreDisplay.innerHTML = `system score:${systemScore}`;
    emptyPlayDisplay.innerHTML = `empthy playing times:${emptyPlaying}`;
    gameStateDisplay.innerHTML = `game state:${isPlaying?"playing":"not playing"}`;
}