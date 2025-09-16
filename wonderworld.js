// Task 1: Using forEach()
const favoriteCities = ['Tokyo', 'Paris', 'Barcelona', 'New York', 'Sydney'];
favoriteCities.forEach(city => {
  console.log(city.toUpperCase());
});

// Output:
// TOKYO
// PARIS
// BARCELONA
// NEW YORK
// SYDNEY

// Task 2: Transforming with map()
const numbers = [1, 2, 3, 4, 5];
const squares = numbers.map(num => num * num);
console.log(squares);
// Output:
// [1, 4, 9, 16, 25]

// Task 3: Filtering with filter()
const scores = [85, 42, 90, 75, 30, 100];
const highScores = scores.filter(score => score >= 80);
console.log(highScores);
// Output:
// [85, 90, 100]

// Task 4: Finding with find() and findIndex()
const favoriteFood = ['pizza', 'ramen', 'taco', 'sushi', 'burger', 'naan'];
const firstLongFood = favoriteFood.find(food => food.length > 4);
const firstLongFoodIndex = favoriteFood.findIndex(food => food.length > 4);
console.log(firstLongFood);       // Output: pizza
console.log(firstLongFoodIndex);  // Output: 0

