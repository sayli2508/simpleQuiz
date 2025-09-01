let questionBox=[{
    id : "qa-1",
    question:"Which is the stable version of js?",
    option:["ES4","ES8","ES6","none of the above"],
    correctAnswer:"ES6",

},{
id : "qa-2",
    question:"White light is the combination of how many colors?",
    option:[7,8,9,10],
    correctAnswer:7,

},{
    id : "qa-3",
    question:"DOM stands for?",
    option:["Document object mode","Document object model","Document object method","None of the above"],
    correctAnswer:"Document object model",
}]
let questionElement=document.getElementById("question")
let optionElement=document.getElementById("option")
let scoreElement=document.getElementById("score")

let score=0;
let currentQUestion=0;

function showQuestion() {
    //!---destruction
    let {question,option,correctAnswer}=questionBox[currentQUestion]
    questionElement.textContent=question;

    console.log(option);

    //!--option---
    option.map((opt)=>{
        let btn=document.createElement("button");
        btn.setAttribute("id","btn")
        btn.textContent=opt;
        optionElement.appendChild(btn);
        scoreElement.textContent=`Score:${score}/${questionBox.length}`;
        btn.addEventListener("click",()=>{
            if(opt==correctAnswer){
                btn.style.backgroundColor="green";
                score +=1;
            }else{
                
                btn.style.backgroundColor="red";
                score -=0.25;
            }
            // console.log(score);
            setTimeout(()=>{
                 nextQuestion();
            },2000)
          
            
        })
    });
    
}
showQuestion();

function nextQuestion() {
    currentQUestion++;
    optionElement.textContent=" ";
    if(currentQUestion == questionBox.length){
        questionElement.textContent = "Quiz Completed";
        scoreElement.textContent =`Score:${score}/${questionBox.length}`;
    }else{
        showQuestion();
    }
    
}

