//ב
class GameInfo{
    constructor(title, emoji, lesson, link){
        this.lesson=lesson;
        this.emoji=emoji;
        this.title=title;
        this.link=link;
        this.addedAt = new Date();
    }

    describe() {
        return `${this.title} ${this.emoji} | שיעור ${this.lesson} `
    }

    isFromLesson(lesson){
         return this.lesson === lesson;
    }

    card(){
        return `
        <div class="game-card"> 
            <div class="game-icon"> ${this.emoji} </div>
            <h2 > ${this.title} </h2>
            <span class="badge"> ${this.lesson}</span>
            <span class="date" > ${this.addedAt.toLocaleDateString("he-IL")} </span>
            <a class="play" href="${this.link}">למשחק</a>        </div>

        `
    }


}