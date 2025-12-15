let paidAmount = 0;
let earnedAmount = 0;
let remaining = 0;
let score = 0;
let timeLeft = 30;
let timer;
let hasSpun = false;

let isMember = localStorage.getItem("isMember") === "true";
let savedBalance = localStorage.getItem("savedBalance") ? parseInt(localStorage.getItem("savedBalance")) : 0;

const colors = ["red","green","blue","yellow"];
const collectedItemsArr = [];

const foodItems = [
  { name:"Chips", price:20, img:"https://www.mashed.com/img/gallery/what-all-dressed-potato-chips-actually-are/l-intro-1693431742.jpg" },
  { name:"Donut", price:35, img:"https://tse3.mm.bing.net/th/id/OIP.PgH5XEGM2HsdRAOBucBsVAAAAA?cb=ucfimg2&ucfimg=1&w=467&h=700&rs=1&pid=ImgDetMain&o=7&rm=3" },
  { name:"Chocolate", price:25, img:"https://as2.ftcdn.net/v2/jpg/07/61/70/65/1000_F_761706594_qqqpfCEDzC91qj2RGmwrwhzBl0Q85wM5.jpg" },
  { name:"Fruit Juice", price:20, img:"https://i.pinimg.com/originals/cf/b0/1f/cfb01fca5581661ccfccfe0d1b22f7fe.jpg" },
  { name:"Soft Drink", price:30, img:"https://preview.redd.it/whats-everyones-opinion-on-the-sippy-cup-lids-v0-hbagjoi24t5a1.jpg?auto=webp&s=c96d4a7c4a0c11cd270b309fb10d163839a0466b" },
  { name:"Sandwich", price:30, img:"https://www.tasteofhome.com/wp-content/uploads/2025/04/Turkey-Club-Sandwich_EXPS_FT25_278726_EC_0408_5.jpg" },
  { name:"Veg Puff", price:25, img:"https://www.easycookingwithmolly.com/wp-content/uploads/2016/10/indian-vegetable-puff-recipe.jpg" },
  { name:"Nachos", price:40, img:"https://www.humboldtplaza.com/wp-content/uploads/2020/03/Nachos-and-Cheese.jpg" },
  { name:"Burger", price:50, img:"https://png.pngtree.com/thumb_back/fh260/background/20240730/pngtree-a-juicy-cheeseburger-with-perfectly-grilled-beef-patty-melted-cheddar-cheese-image_16115410.jpg" },
  { name:"Pizza", price:50, img:"https://thumbs.dreamstime.com/b/close-up-image-hand-pulling-slice-cheesy-pepperoni-pizza-stringy-cheese-pull-delicious-melty-313521825.jpg" },
  { name:"Fries", price:40, img:"https://images.squarespace-cdn.com/content/v1/59ee041ba803bbaf4b845eb0/1508774434372-K00KUPD7U3CYRPRU3BXI/Home_Featured_Recipes.jpg" },
  { name:"Ice Cream", price:30, img:"https://img.freepik.com/premium-photo/three-ice-cream-scoops-with-chocolate-sauce-top_170984-33688.jpg" }
];

const quizQ=[{q:"Which fruit is red?",a:["Apple","Banana","Orange","Grapes"],c:"Apple"},{q:"2+2=?",a:["3","4","5","6"],c:"4"},{q:"Which is healthy?",a:["Burger","Salad","Pizza","Fries"],c:"Salad"}];

// ---------------- START / PAYMENT / MEMBERSHIP ----------------
function gotoPayment(){ hideAll(); document.getElementById("paymentScreen").classList.add("visible"); }
function gotoMembership(){ hideAll(); document.getElementById("membershipScreen").classList.add("visible"); }
function signUp(){ isMember=true; savedBalance=0; localStorage.setItem("isMember","true"); localStorage.setItem("savedBalance",savedBalance); alert("Membership activated! Start playing."); startGameSelect(); }
function signIn(){ isMember=true; savedBalance=localStorage.getItem("savedBalance")?parseInt(localStorage.getItem("savedBalance")):0; alert(`Welcome back! Balance: ₹${savedBalance}`); startGameSelect(); }
function startGameSelect(){ hideAll(); document.getElementById("gameSelectScreen").classList.add("visible"); }
function selectPayment(amount){ paidAmount=amount; startGameSelect(); }
function goBack(screenId){ hideAll(); document.getElementById(screenId).classList.add("visible"); }
function exitGame(){ alert("Thank you! Closing the game."); window.close(); }

// ---------------- COLOUR GAME ----------------
let quizIndex=0;
function startColourGame(){ hideAll(); document.getElementById("colourGameScreen").classList.add("visible"); score=0; timeLeft=30; document.getElementById("score").innerText=score; document.getElementById("time").innerText=timeLeft; showNewWord(); timer=setInterval(()=>{timeLeft--; document.getElementById("time").innerText=timeLeft; if(timeLeft===0) endColourGame();},1000); }
function showNewWord(){ const word=document.getElementById("word"); const textColor=colors[Math.floor(Math.random()*colors.length)]; const wordText=colors[Math.floor(Math.random()*colors.length)]; word.innerText=wordText.toUpperCase(); word.style.color=textColor; word.style.transform=`scale(1.2)`; setTimeout(()=>word.style.transform=`scale(1)`,200); word.dataset.correct=textColor; }
function checkColourAnswer(color){ const word=document.getElementById("word"); if(color===word.dataset.correct) earnedAmount+=10; else earnedAmount-=5; document.getElementById("score").innerText=earnedAmount; showNewWord(); }
function endColourGame(){ clearInterval(timer); openVending(); }

// ---------------- SPIN WHEEL ----------------
function startSpinGame(){ hideAll(); document.getElementById("spinScreen").classList.add("visible"); document.getElementById("spinPoints").innerText="0"; hasSpun=false; }
function spinWheel(){ if(hasSpun){ alert("You can spin only once per session!"); return; } hasSpun=true; const wheel=document.getElementById("wheel"); const deg=Math.floor(Math.random()*360 + 720); wheel.style.transform=`rotate(${deg}deg)`; const points=[10,20,30,40,50,60,70]; const won=points[Math.floor(Math.random()*points.length)]; setTimeout(()=>{ alert(`You won ${won} points!`); earnedAmount+=won; openVending(); },2000); }

// ---------------- QUIZ ----------------
function startQuizGame(){ hideAll(); document.getElementById("quizScreen").classList.add("visible"); quizIndex=0; loadQuiz(); }
function loadQuiz(){ if(quizIndex>=quizQ.length){ openVending(); return; } document.getElementById("quizQuestion").innerText=quizQ[quizIndex].q; const optionsDiv=document.getElementById("quizOptions"); optionsDiv.innerHTML=""; quizQ[quizIndex].a.forEach(opt=>{ const btn=document.createElement("button"); btn.innerText=opt; btn.onclick=()=>{ if(opt===quizQ[quizIndex].c) earnedAmount+=10; quizIndex++; loadQuiz(); }; optionsDiv.appendChild(btn); }); }

// ---------------- VENDING MACHINE ----------------
function openVending(){ hideAll(); document.getElementById("vendingScreen").classList.add("visible"); remaining=isMember?savedBalance+earnedAmount:paidAmount+earnedAmount; document.getElementById("balance").innerText=remaining; document.getElementById("remaining").innerText=remaining; const container=document.getElementById("foodContainer"); container.innerHTML=""; foodItems.forEach((item,i)=>{ const div=document.createElement("div"); div.classList.add("food"); div.innerHTML=`<img src="${item.img}"/><p>${item.name}</p><p>₹${item.price}</p><button onclick="addItem(${i})">Add</button>`; container.appendChild(div); }); }
function addItem(idx){ const item=foodItems[idx]; if(item.price<=remaining){ collectedItemsArr.push(item); remaining-=item.price; document.getElementById("remaining").innerText=remaining; }else alert("Not enough balance!"); }
function proceedCollect(){ hideAll(); document.getElementById("exitScreen").classList.add("visible"); const container=document.getElementById("collectedItems"); container.innerHTML=""; let total=0; collectedItemsArr.forEach(item=>{ const div=document.createElement("div"); div.classList.add("food"); div.innerHTML=`<img src="${item.img}"/><p>${item.name}</p><p>₹${item.price}</p>`; container.appendChild(div); total+=item.price; }); document.getElementById("invoice").innerHTML=`<p>Total Items: ${collectedItemsArr.length}</p><p>Total Amount Spent: ₹${total}</p><p>Points Earned: ${earnedAmount}</p>`; if(isMember) localStorage.setItem("savedBalance",remaining); }

// ---------------- UTILS ----------------
function hideAll(){ document.querySelectorAll(".screen").forEach(s=>s.classList.remove("visible")); }
function restartGame(){ earnedAmount=0; score=0; hasSpun=false; collectedItemsArr.length=0; gotoPayment(); }
