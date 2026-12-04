// Campus Cafe menu data. main.js draws every card and the detail page from this array.
// Each item has: id, title, category, description, image, plus price, calories,
// prepMinutes, dietary, highlights and details (my own fields).
// Add a new object here and a new card appears with no HTML change.
// I only wrote the first item, for the rest of the items I ask AI to generate them.//
const items = [
  {
    id: 1,
    title: "Oat Milk Latte",
    category: "Drinks",
    description: "Double espresso with steamed oat milk and a light foam.",
    image: "Images/oat-milk-latte.jpg",
    price: 4.75,
    calories: 190,
    prepMinutes: 4,
    dietary: "Vegan",
    highlights: ["Double shot of espresso", "Steamed oat milk, no dairy", "Available hot or iced"],
    details: "Our house espresso is pulled as a double shot and topped with oat milk steamed until silky. The oat milk keeps the drink naturally sweet, so it works well without any added sugar. Ask for it iced on warm days, or add a pump of vanilla or caramel syrup for a small extra charge."
  },
  {
    id: 2,
    title: "Cold Brew",
    category: "Drinks",
    description: "Slow-steeped coffee served over ice, smooth and low in acid.",
    image: "Images/cold-brew.jpg",
    price: 4.25,
    calories: 5,
    prepMinutes: 2,
    dietary: "Vegan",
    highlights: ["Steeped for 16 hours", "Smooth and low in acid", "Free refills of ice"],
    details: "We steep coarsely ground beans in cold water for sixteen hours, then filter the concentrate and cut it with fresh water. The result is a smooth, chocolatey cup with much less bitterness than hot coffee. It is poured over ice, and you can add a splash of milk at the counter."
  },
  {
    id: 3,
    title: "Iced Matcha",
    category: "Drinks",
    description: "Ceremonial-grade matcha whisked with milk over ice.",
    image: "Images/iced-matcha.jpg",
    price: 5.25,
    calories: 140,
    prepMinutes: 5,
    dietary: "Vegetarian",
    highlights: ["Whisked to order", "Lightly sweetened", "Swap in oat or soy milk"],
    details: "The matcha powder is whisked by hand with a little hot water to remove any lumps, then poured over ice and cold milk. It has a grassy, slightly sweet flavour and a steady kind of caffeine that suits a long study session. Choose oat, soy or dairy milk when you order."
  },
  {
    id: 4,
    title: "Chai Latte",
    category: "Drinks",
    description: "Black tea simmered with cinnamon, cardamom and ginger.",
    image: "Images/chai-latte.jpg",
    price: 4.5,
    calories: 210,
    prepMinutes: 4,
    dietary: "Vegetarian",
    highlights: ["Spiced in-house", "Cinnamon, cardamom and ginger", "Warm and filling"],
    details: "Black tea is simmered with whole spices until the cafe smells like cinnamon, then mixed with steamed milk. It is warming without being too sweet, and one of the most popular orders on cold mornings. Ask for it with less sugar or with oat milk if you prefer."
  },
  {
    id: 5,
    title: "Blueberry Muffin",
    category: "Snacks",
    description: "Baked each morning with whole blueberries and a crunchy top.",
    image: "Images/blueberry-muffin.jpg",
    price: 3.25,
    calories: 380,
    prepMinutes: 1,
    dietary: "Vegetarian",
    highlights: ["Baked fresh every morning", "Whole blueberries", "Sugar-crusted top"],
    details: "The muffins come out of the oven before the doors open, so the first customers get them still warm. Each one is packed with whole blueberries and finished with a sugar crust. They sell out by mid-afternoon, so come early if you want one."
  },
  {
    id: 6,
    title: "Chocolate Chip Cookie",
    category: "Snacks",
    description: "Large, soft cookie with dark chocolate chunks and sea salt.",
    image: "Images/chocolate-chip-cookie.jpg",
    price: 2.5,
    calories: 320,
    prepMinutes: 1,
    dietary: "Vegetarian",
    highlights: ["Dark chocolate chunks", "Finished with sea salt", "Soft in the middle"],
    details: "A big cookie with crisp edges and a soft centre, made with dark chocolate chunks instead of chips so every bite has a melted pocket. A pinch of sea salt on top balances the sweetness. It is the cheapest thing on the menu and pairs well with any of the coffees."
  },
  {
    id: 7,
    title: "Granola Parfait",
    category: "Snacks",
    description: "Greek yogurt layered with granola, berries and honey.",
    image: "Images/granola-parfait.jpg",
    price: 4.5,
    calories: 290,
    prepMinutes: 2,
    dietary: "Vegetarian",
    highlights: ["High in protein", "Layered to order", "Honey on request"],
    details: "Thick Greek yogurt is layered with crunchy granola and a mix of berries, and it is assembled when you order so the granola stays crisp. It is a good light breakfast between morning classes. Ask for no honey if you want it less sweet."
  },
  {
    id: 8,
    title: "Veggie Wrap",
    category: "Meals",
    description: "Hummus, roasted vegetables and greens in a toasted wrap.",
    image: "Images/veggie-wrap.jpg",
    price: 8.95,
    calories: 480,
    prepMinutes: 6,
    dietary: "Vegan",
    highlights: ["Roasted peppers and zucchini", "House hummus", "Toasted to order"],
    details: "Roasted peppers, zucchini and red onion are rolled with hummus, spinach and a squeeze of lemon, then pressed on the grill until the wrap is crisp outside. It is filling enough for lunch and easy to eat on the go. The wrap is vegan as it comes."
  },
  {
    id: 9,
    title: "Chicken Burrito Bowl",
    category: "Meals",
    description: "Grilled chicken, rice, black beans, corn and fresh salsa.",
    image: "Images/chicken-burrito-bowl.jpg",
    price: 11.5,
    calories: 650,
    prepMinutes: 8,
    dietary: "Contains meat",
    highlights: ["Grilled chicken thigh", "Rice, beans and corn", "Mild or hot salsa"],
    details: "Marinated chicken is grilled and served over cilantro-lime rice with black beans, sweet corn, lettuce and salsa. It is the biggest meal on the menu and the one students order before a long afternoon of classes. You can swap the chicken for extra beans and avocado."
  },
  {
    id: 10,
    title: "Grilled Cheese and Tomato Soup",
    category: "Meals",
    description: "Cheddar on sourdough with a cup of roasted tomato soup.",
    image: "Images/grilled-cheese-soup.jpg",
    price: 9.25,
    calories: 590,
    prepMinutes: 7,
    dietary: "Vegetarian",
    highlights: ["Aged cheddar on sourdough", "Roasted tomato soup", "Good on cold days"],
    details: "Aged cheddar is melted between two slices of buttered sourdough until the outside is golden, and it comes with a cup of soup made from roasted tomatoes and basil. It is the comfort-food order for a cold or rainy day. The soup is also sold on its own."
  }
];
