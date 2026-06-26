const questions = [
{
question:"Which language is used for web page structure?",
answers:[
{text:"HTML", correct:true},
{text:"CSS", correct:false},
{text:"Java", correct:false},
{text:"Python", correct:false}
]
},
{
question:"Which language is used for styling?",
answers:[
{text:"HTML", correct:false},
{text:"CSS", correct:true},
{text:"Python", correct:false},
{text:"Java", correct:false}
]
},
{
question:"Which language makes web pages interactive?",
answers:[
{text:"C++", correct:false},
{text:"JavaScript", correct:true},
{text:"SQL", correct:false},
{text:"PHP", correct:false}
]
}
];

const questionElement=document.getElementById("question");
const answerButtons=document.getElementById("answer-buttons");
const nextButton=document.getElementById("next-btn");

let currentQuestionIndex=0;
let score=0;

function startQuiz(){
currentQuestionIndex=0;
score=0;
showQuestion();
}

function showQuestion(){
resetState();

let currentQuestion=questions[currentQuestionIndex];
questionElement.innerText=currentQuestion.question;

currentQuestion.answers.forEach(answer=>{
const button=document.createElement("button");
button.innerText=answer.text;
button.classList.add("btn");
button.addEventListener("click",()=>selectAnswer(button,answer.correct));
answerButtons.appendChild(button);
});
}

function resetState(){
nextButton.style.display="none";
answerButtons.innerHTML="";
}

function selectAnswer(button,correct){
if(correct){
button.classList.add("correct");
score++;
}else{
button.classList.add("wrong");
}
Array.from(answerButtons.children).forEach(btn=>btn.disabled=true);
nextButton.style.display="block";
}

nextButton.addEventListener("click",()=>{
currentQuestionIndex++;
if(currentQuestionIndex<questions.length){
showQuestion();
}else{
document.getElementById("quiz").classList.add("hide");
document.getElementById("score-container").classList.remove("hide");
document.getElementById("score").innerText=score+" / "+questions.length;
}
});

startQuiz();