//ב
//1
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

//ב2
const catalog = [
    new GameInfo("משחק ניחושים", "🔢", 1, "https://veredmazuz.github.io/js-1/part-c.html"),
    new GameInfo("משחק ניחושים משודרג", "🔟", 1, "https://veredmazuz.github.io/js-1/part-d.html"),
    new GameInfo("איש תלוי", "🔤", 3, "https://veredmazuz.github.io/js-3/"),
    new GameInfo("איש תלוי משודרג", "🔠", 3, "https://veredmazuz.github.io/js-3-2/")
];

 function  fromLesson(list, lesson){

    const arr =[]
     for (let game of list) {
    
    
       if(game.isFromLesson(lesson) ) {
        arr.push(game);
       }
    }   
    return arr;
}

const ALL = 0;

function render(list, selected) {

    let cards = "";

    // יצירת הכרטיסים
    for (let game of list) {
        cards += game.card();
    }

    // יצירת הדף
    document.body.innerHTML = `
        <h1>קטלוג המשחקים שלי 📚</h1>

        <div class="filters">
            <button class="${selected === ALL ? 'active' : ''}"
                onclick="showLesson(ALL)">הכול</button>

            <button class="${selected === 1 ? 'active' : ''}"
                onclick="showLesson(1)">שיעור 1</button>

            <button class="${selected === 3 ? 'active' : ''}"
                onclick="showLesson(3)">שיעור 3</button>
        </div>

        <div class="games">
            ${cards}
        </div>
    `;
}

function showLesson(n) {

    if (n === ALL) {
        render(catalog, ALL);
    }
    else {
        render(fromLesson(catalog, n), n);
    }


}

showLesson(ALL);