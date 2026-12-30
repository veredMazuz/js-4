// ב3 – JSON

// דוגמה: אובייקט לטקסט וחזרה

const cookies = {
    name: "עוגיות",
    price: 20,
    describe() {
        return `${this.name} | ${this.price}`;
    }
};

const text = JSON.stringify(cookies);

console.log(text);
console.log(typeof text);

const copy = JSON.parse(text);

console.log(copy.price);
console.log(copy.describe);


// עבודה עם catalog

const INDENT = 2;

// 1. הפיכת הקטלוג למחרוזת JSON

const jsonText = JSON.stringify(catalog, null, INDENT);

console.log(jsonText);
console.log(typeof jsonText);


// 2. החזרת הטקסט לאובייקטים

const parsedCatalog = JSON.parse(jsonText);

console.log(parsedCatalog[0].title);
console.log(typeof parsedCatalog[0].addedAt);

// התאריך הפך למחרוזת לאחר ההמרה ל-JSON.


// 3. בדיקת המתודה describe

// parsedCatalog[0].describe();

// לא עובד כי JSON שומר נתונים בלבד ולא מתודות.


// 4. יצירת מופע חדש של GameInfo

const firstGame = new GameInfo(
    parsedCatalog[0].title,
    parsedCatalog[0].emoji,
    parsedCatalog[0].lesson,
    parsedCatalog[0].link
);

console.log(firstGame.describe());