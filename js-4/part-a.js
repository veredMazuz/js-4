//א
const hangman= {
    title:"איש תלוי",
    lesson: 3,
    emoji: "🔤",
    plays: 0,

    describe(){
        return `${this.title} ${this.emoji} | "שיעור" ${this.lesson} ` 
    },

    play(){
    
        return  this.plays+=1
    }


}

console.log(hangman.describe())
hangman.play()
hangman.play()
console.log(hangman.plays)

