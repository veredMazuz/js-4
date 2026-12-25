//א
//א1
const hangman = {
    title: "איש תלוי",
    lesson: 3,
    emoji: "🔤",
    plays: 0,

    describe() {
        return `${this.title} ${this.emoji} | "שיעור" ${this.lesson} `
    },

    play() {

        return this.plays += 1
    }
}

console.log(hangman.describe())
hangman.play()
hangman.play()
console.log(hangman.plays)

//א2
function withTitle(game, title) {
    const newItem = { ...game }
    newItem.title = title
    return newItem
}
const upgraded = withTitle(hangman, "איש תלוי משודרג")

console.log(upgraded.describe())
console.log(hangman.describe())
console.log(upgraded == hangman)//false

//א3
function printDetails(obj){

    const k = Object.keys(obj);
    const v= Object.values(obj);
    let count = 0 
    for (let i = 0; i < k.length; i++) {
     if (  typeof v[i]!== 'function')
       { console.log(`${k[i]} : ${v[i]}`)
        count +=1}
    }

    return count
}

console.log(printDetails(hangman))
console.log(`יש `,printDetails(hangman), ` שדות של נתונים`)

//א4
const games = [
   { title: " משחק ניחושים" ,lesson: 1, minutes: 35},
    {title: " משחק ניחושים משודרג" ,lesson: 1, minutes: 25},
    {title: " איש תלוי " ,lesson: 3 ,minutes: 40},
   { title: "איש תלוי משודרג" ,lesson: 3 ,minutes: 30}
];


let count = 0;
let count1=0
let max = games[0];
const LONG_MINUTES = 35;

for(const game of games){

    if(game.minutes>= LONG_MINUTES)
        count1++;

    if(max.minutes < game.minutes)
        max= game;

    count+= game.minutes;

}

console.log(count);
console.log(max.title);
console.log(count1);

