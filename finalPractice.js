/*Pseudocode to get username and pick a creature
START
    INPUT 'readline-sync'
	DISPLAY
	“Hi! What is your name?”    
GET user_name
	DISPLAY
	“Hi,” + user_name + “! Welcome to Little Creatures Feel Big!” 

DISPLAY
	Creature 1 - unicorn
	Creature 2 - llama
	Creature 3 - peacock
	Creature 4 - dragon
	Creature 5 - phoenix
DISPLAY
	"Please choose which creature you want to play with today. Would you like to play with the unicorn, llama, peacock, dragon, or phoenix today?""
    use .trim and .toLowerCase to conform user input

Use if else if statement

if choice is unicorn display "The unicorn is a great choice! She is brave and loving!"
if choice is llama display "The llama is a great choice! He is funny and smart!"
if choice is peacock display "The peacock is a great choice! They are beautiful and daring!"
if choice is dragon display "The dragon is a great choice! He is fierce and loyal!"
if choice is phoenix display "The phoenix is a great choice! She is strong and kind!"
*/

const input = require('readline-sync');//pulls in readline-sync functions that allow us to get user input

let userName = input.question(`Hi! What is your name?`);//declares variable userName, prompts the user for their name
console.log(`Hi ${userName}. Welcome to Little Creatures Feel Big!`);//logs welcome greeting, checks for any unexpected behaviors using console.log * using console.log as a debugging tool - skill learned in Control Structures and Logic module*

let unicorn = "\u{1F984}";//declares variable unicorn, creates unicorn value using unicode *Creating and naming variables - skill learned in values, datatypes, and operations module*
let llama = "\u{1F999}";//declares variable llama, creates llama value using unicode
let peacock = "\u{1F99A}";//declares variable peacock, creates value using unicode
let dragon = "\u{1F409}";//declares variable dragon, creates value using unicode
let phoenix = "\u{1F426}\u200D\u{1F525}";//declares variable phoenix, creates value using unicode

let characterChoice // declares variable outside of a do...while loop * creating and naming variables - skill learned in values data types and operations*

do {
    
    characterChoice = input.question(`Please choose which creature you want to play with today. Would you like to play with the unicorn, llama, peacock, dragon or phoenix today?`).toLowerCase().trim();//prompts user to choose character and converts user input to lower case and removes spaces to conform. *.toLowerCase and .trim() - skill learned from stringing characters together module*

    if (characterChoice === "unicorn") {
        console.log(`The ${unicorn} is a great choice! She is brave and loving!`);//logs the unicorn emoji with message, checks for any unexpected behaviors using console.log * using console.log as a debugging tool - skill learned in Control Structures and Logic module*
    } else if (characterChoice === "llama") {
        console.log(`The ${llama} is a great choice! He is funny and smart!`);//logs llama emoji with message
    } else if (characterChoice === "peacock") {
        console.log(`The ${peacock} is a great choice! They are beautiful and daring!`);//logs peacock emoji with message
    } else if (characterChoice === "dragon") {
        console.log(`The ${dragon} is a great choice! He is fierce and loyal!`);//logs dragon emoji with message
    } else if (characterChoice === "phoenix") {
        console.log(`The ${phoenix} is a great choice! She is strong and kind!`);//logs phoenix emoji with message
    } else
        console.log(`Please choose one of the creatures: unicorn, llama, peacock, dragon, or phoenix.`);//prompts user to enter a valid response

} while (characterChoice !== "unicorn" && characterChoice !== "llama" && characterChoice !== "peacock" && characterChoice !== "dragon" && characterChoice !== "phoenix");//loops back to input question if valid response is not entered


/*Mini-game Kind Creatures pseudocode
START
    list affirmations
DISPLAY
    "Which kind thoughts do you think the creature needs to here today?"
DISPLAY
    if first affirmation access first index using bracket notation
    if second affirmation access second index using bracket notation
    if third affirmation access third index using bracket notation
    account for other entries
*/

//unicorn affirmations 
let unicornAffirmation = ["1. I am so beatuiful!", "2. I can do hard things!", "3. Today is going to be a great day!"];//creates an array of affirmations *creating arrays - skill learned in building arrays module*
console.log(`Which kind thoughts do you think Yardly the Unicorn needs to here today?`, unicornAffirmation);//logs a question to the user and the array of affirmations for the user to choose from

let chooseUnicornAffirmation//declares vairable outside of the do...while loop

do {
    
    chooseUnicornAffirmation = input.question(`Please choose saying 1, 2, or 3`);//prompts user to choose an affirmation
    if (chooseUnicornAffirmation === "1") {
        console.log(unicornAffirmation[0], `Yardly is so beautiful, just like you!`);//if user chooses first affirmation it is accessed and logged using bracket notaion + comment to user *accessing elements using bracket notation - skill learned in Using Arrays module* checks for any unexpected behaviors using console.log * using console.log as a debugging tool - skill learned in Control Structures and Logic module*
    } else if (chooseUnicornAffirmation === "2") {
        console.log(unicornAffirmation[1], `You can do hard things!`);//if user chooses second affirmation it is accessed and logged using bracket notation + comment to user
    } else if (chooseUnicornAffirmation ==="3") {
        console.log(unicornAffirmation[2], `I think so too!`);//if user chooses third affirmation it is accessed and logged using bracket notation + comment to user
    } else 
        console.log(`Please enter 1, 2, or 3`);//prompts user to input a correct response
} while (chooseUnicornAffirmation !== "1" && chooseUnicornAffirmation !== "2" && chooseUnicornAffirmation !== "3");//loops back to input question if valid response is not entered

//llama affirmations
let llamaAffirmation = ["1. I am funny and smart!", "2. I believe in myself!", "3. My body is good!" ];//creates an array of affirmations *creating arrays - skill learned in building arrays module*
console.log(`Which kind thoughts do you think Larry the Llama needs to here today?`, llamaAffirmation);//logs a question to the user and the array of affirmations for the user to choose from

let chooseLlamaAffirmation//declares vairable outside of the do...while loop

do {

    chooseLlamaAffirmation = input.question(`Please choose saying 1, 2, or 3`);//prompts user to choose an affirmation
    if (chooseLlamaAffirmation === "1") {
        console.log(llamaAffirmation[0], `Larry the Llama tells funny jokes! Do you know any funny jokes?`);//if user chooses first affirmation it is accessed and logged using bracket notaion + comment to user
    } else if (chooseLlamaAffirmation === "2") {
        console.log(llamaAffirmation[1], `Believeing in yourself is awesome!`);//if user chooses second affirmation it is accessed and logged using bracket notation + comment to user
    }else if (chooseLlamaAffirmation === "3") {
        console.log(llamaAffirmation[2], `All bodies are good bodies!`);//if user chooses third affirmation it is accessed and logged using bracket notation + comment to user
    } else 
    console.log(`Please enter 1, 2, or 3`);//prompts user to input a correct response
} while (chooseLlamaAffirmation !== "1" && chooseLlamaAffirmation !== "2" && chooseLlamaAffirmation !== "3");

//peacock affirmations
let peacockAffirmation = ["1. I am so brave!", "2. I am so pretty!", "3. I am proud of myself!" ];//creates an array of affirmations *creating arrays - skill learned in building arrays module*
console.log(`Which kind thoughts do you think Perry the Peacock needs to here today?`, peacockAffirmation);//logs a question to the user and the array of affirmations for the user to choose from

let choosePeacockAffirmation//declares vairable outside of the do...while loop

do {

    choosePeacockAffirmation = input.question(`Please choose saying 1, 2, or 3`);//prompts user to choose an affirmation
    if (choosePeacockAffirmation === "1") {
        console.log(peacockAffirmation[0], `Being brave is admirable!`);//if user chooses first affirmation it is accessed and logged using bracket notaion + comment to user
    } else if (choosePeacockAffirmation === "2") {
        console.log(peacockAffirmation[1], `Perry the Peacock is so pretty, just like you!`);//if user chooses second affirmation it is accessed and logged using bracket notation + comment to user
    }else if (choosePeacockAffirmation === "3") {
        console.log(peacockAffirmation[2], `I am proud of you too!`);//if user chooses third affirmation it is accessed and logged using bracket notation + comment to user
    } else 
        console.log(`Please enter 1, 2, or 3`);//prompts user to input a correct response
}while (choosePeacockAffirmation !== "1" && choosePeacockAffirmation !== "2" && choosePeacockAffirmation !== "3");

//dragon affirmations
let dragonAffirmation = ["1. Today I choose to be confident!", "2. I can do anything!", "3. I love my smile!" ];//creates an array of affirmations *creating arrays - skill learned in building arrays module*
console.log(`Which kind throughts do you think Danny the Dragon needs to here today?`, dragonAffirmation);//logs a question to the user and the array of affirmations for the user to choose from

let chooseDragonAffirmation//declares vairable outside of the do...while loop

do {

    chooseDragonAffirmation = input.question(`Please choose saying 1, 2, or 3?`);//prompts user to choose an affirmation
    if (chooseDragonAffirmation === "1") {
        console.log(dragonAffirmation[0], `Great Choice! Confidence is key!`);//if user chooses first affirmation it is accessed and logged using bracket notaion + comment to user
    } else if (chooseDragonAffirmation === "2") {
        console.log(dragonAffirmation[1], `Yes you can!`);//if user chooses second affirmation it is accessed and logged using bracket notation + comment to user
    }else if (chooseDragonAffirmation === "3") {
        console.log(dragonAffirmation[2], `You have a great smile!`);//if user chooses third affirmation it is accessed and logged using bracket notation + comment to user
    } else 
        console.log(`Please enter 1, 2, or 3`);//prompts user to input a correct response
} while (chooseDragonAffirmation !== "1" && chooseDragonAffirmation !== "2" && chooseDragonAffirmation !== "3");

//phoenix affirmations
let phoenixAffirmation = ["1. I am capable of so much!", "2. I am special!", "3. I love my body!" ];//creates an array of affirmations *creating arrays - skill learned in building arrays module*
console.log(`Which kind thought do you thnk Finnleigh the Phoenix needs to here today?`, phoenixAffirmation);//logs a question to the user and the array of affirmations for the user to choose from

let choosePhoenixAffirmation//declares vairable outside of the do...while loop

do {
    
    choosePhoenixAffirmation = input.question(`Please choose saying 1. 2. or 3`);//prompts user to choose an affirmation
    if (choosePhoenixAffirmation === "1") {
        console.log(phoenixAffirmation[0], `You are capable!`);//if user chooses first affirmation it is accessed and logged using bracket notaion + comment to user
    } else if (choosePhoenixAffirmation === "2") {
        console.log(phoenixAffirmation[1], `We are all special in our own ways! I love being unique!`);//if user chooses second affirmation it is accessed and logged using bracket notation + comment to user
    }else if (choosePhoenixAffirmation === "3") {
        console.log(phoenixAffirmation[2], `Bodies are cool!`);//if user chooses third affirmation it is accessed and logged using bracket notation + comment to user
    } else 
        console.log(`Please enter 1, 2, or 3`);//prompts user to input a correct response
} while (choosePhoenixAffirmation !== "1" && choosePhoenixAffirmation !== "2" && choosePhoenixAffirmation !== "3");


/*create emotion class pseudocode
CLASS
    constructor
        name
        color
        facial expression

    description of emotion

emotion happy
emotion sad
emotion angry
emotion calm
log descriptions
*/
class Emotion {//creates emotion class that can be used as a blueprint for all emotions *Creating classes - skill learned from Creating and Using Objects module*
    constructor(name, color, facialExpression) {
        this.name = name;//name of emotion
        this.color = color;//color associated with emotion
        this.facialExpression = facialExpression;//description of facial expression associated with emotion
    }

    describe() {
        return `
        This creature is feeling ${this.name} right now.
        This feeling might look like the color ${this.color}.
        Can you tell they look ${this.name} by their ${this.facialExpression} face?`;//combines constructors to describe the emotion
    }
}

const happyEmotion = new Emotion("happy", "yellow", "smiling");//creates new emotion happy
const sadEmotion = new Emotion("sad", "blue", "frowning");//creates new emotion sad
const angryEmotion = new Emotion("angry", "red", "mad");//creates new emotion angry
const calmEmotion = new Emotion("calm", "green", "peaceful");//creates new emotion calm 
console.log(happyEmotion.describe());//logs the description of happy, uses console.log to check for errors
console.log(sadEmotion.describe());//logs the description of sad
console.log(angryEmotion.describe());//logs the description of angry
console.log(calmEmotion.describe());//logs the description of calm

/*Mini-game Feeling Friends pseudocode
START
    Describe scenario and ask user question
    Get user input
    DISPLAY correct answer
        else try again
END
*/
let feelingQuestion1//declares the variable outside of the do...while loop

do {
    
    feelingQuestion1 = input.question(`Yardly the unicorn is smiling and playing with her friends. What do you think she is feeling right now? A.Happy, B.Sad, C. Angry, D. Calm`).toUpperCase().trim();//prompts user for input and accounts for lower case inputs by converting them to uppercase *skill learned in stringing characters together module*
    
    if (feelingQuestion1 === "A") {
        console.log(`Yes! Yardly is feeling happy!`);
    } else if (feelingQuestion1 === "B") {
        console.log(`No, Yardlys isn't feeling sad right now. She is happy!`);
    } else if (feelingQuestion1 === "C") {
        console.log(`No. Yardly isn't feeling angry right now. She is happy to be playing with friends.`);
    } else if (feelingQuestion1 === "D") {
        console.log(`No, Yardy isn't feeling calm right now. She is happy she is playing with her friends!`);
    } else 
        console.log (`Please choose A, B, C, or D`);//checks if user input is valid

} while (feelingQuestion1 !== "A" && feelingQuestion1 !== "B" && feelingQuestion1 !== "C" && feelingQuestion1 !== "D");//repeats the loop if A, B, C, D is not entered.


let feelingQuestion2

do {

    feelingQuestion2 = input.question(`Perry the Peacock doesn't look very happy. He dropped his ice cream! How do you think Perry is feeling right now? A. Happy, B. Sad, C. Angry, D. Calm`).toUpperCase().trim();
    
    if (feelingQuestion2 === "A") {
        console.log(`No, I don't think Perry is very happy right now. I think dropping his ice cream made him sad.`);
    } else if (feelingQuestion2 === "B") {
        console.log(`Yes. I think you are right. Perry is sad that he dropped his ice cream.`);
    } else if (feelingQuestion2 === "C"){
        console.log(`Yes, I think Perry is angry and sad that he dropped his ice cream.`,);
    } else if (feelingQuestion2 === "D") {
        console.log(`No, I think Perry is feeling sad and angry that he dropped his ice cream.`);
    }else 
        console.log(`Please choose A, B, C, or D`);

} while (feelingQuestion2 !== "A" && feelingQuestion2 !== "B" && feelingQuestion2 !== "C" && feelingQuestion2 !== "D");


let feelingQuestion3 

do {
    
    feelingQuestion3 = input.question(`Larry the Llama was stacking his blocks when his friend knocked them over! How do you think this made Larry feel? A. Happy, B.Sad, C. Angry, D. Calm`).toUpperCase().trim();
    
    if (feelingQuestion3 === "A") {
        console.log(`No, I don't think that made Larry very happy. I think Larry might be angry and frustrated.`);
    } else if (feelingQuestion3 === "B") {
        console.log(`Yes, I think you are right. Larry felt sad when his blocks got knocked down.`);
    } else if (feelingQuestion3 === "C") {
        console.log(`Yes, you are right. Larry felt angry when his blocks got knocked down.`);
    } else if (feelingQuestion3 === "D") {
        console.log(`I don't think Larry is feeling calm right now. He seems angry and sad that his blocks got knocked down.`);
    } else 
        console.log(`Please choose A, B, C, or D`);

} while (feelingQuestion3 !== "A" && feelingQuestion3 !== "B" && feelingQuestion3 !== "C" && feelingQuestion3 !== "D");



let feelingQuestion4 

do{
    
    feelingQuestion4 = input.question(`Danny the Dragon is sitting in his favorite meadow surrounded by grass and trees. He takes a deep breath in and out. How do you think Danny is feeling? A. Happy, B. Sad, C. Angry, D. Calm`).toUpperCase().trim();
    if (feelingQuestion4 === "A") {
        console.log(`Yes. Danny looks like he is feeling happy and calm in the meadow.`);
    } else if (feelingQuestion4 === "B") {
        console.log(`No, I don't think Danny is sad right now. He looks calm and happy!`);
    } else if (feelingQuestion4 === "C") {
        console.log(`No, I don't think Danny is angry right now. He looks calm and Happy in his favorite spot!`);
    } else if (feelingQuestion4 === "D") {
        console.log(`Yes! I think Danny is feeling very calm in his favorite meadow.`);
    } else 
        console.log(`Please choose A, B, C, or D`);

} while (feelingQuestion4 !== "A" && feelingQuestion4 !== "B" && feelingQuestion4 !== "C" && feelingQuestion4 !== "D");