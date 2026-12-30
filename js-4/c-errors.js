// ג‎ - מצאי את השגיאות‎
class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  describe() {
    return (`${"המחיר: "}+this.price`);
    //  וכן גם ההוספה של ה this.price זה לא היה כתוב נכון ההדפסה 
  }
}

const item = {
  price: 12,
  amount: 3,
 total() {
    return this.price * this.amount;// הפעולה בתוך בניית אובייקט זה לא היה כתוב נכון (עם חץ....)
}
};

const bread = new Product("חלה", 12); //חסר הניו הבניי ת אובייקט חדש 
const sale = { ...bread };
sale.price = 10;// השתמשנו ב-spread כדי ליצור עותק נפרד של האובייקט.
const text = JSON.stringify(bread);
const data = JSON.parse(text);

console.log(bread.describe());
console.log(item.total());
console.log(bread.price);
console.log(sale.price);
const newBread = new Product(data.name, data.price);
console.log(newBread.describe());// JSON.parse מחזיר אובייקט רגיל ולכן יצרנו ממנו מופע חדש של Product.