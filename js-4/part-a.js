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