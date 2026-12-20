import type { DayOfWeek, MealType, StudentReview, WeeklyMessMenu } from "../types/mess";

export const DAYS_OF_WEEK: DayOfWeek[] = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const MEAL_TYPES: MealType[] = [
  "Breakfast",
  "Lunch",
  "Evening Snacks",
  "Dinner",
];

export const MEAL_TIMINGS: Record<MealType, string> = {
  Breakfast: "7:30 AM – 9:30 AM",
  Lunch: "12:30 PM – 2:15 PM",
  "Evening Snacks": "5:00 PM – 6:15 PM",
  Dinner: "7:45 PM – 9:45 PM",
};

export const MEAL_IMAGES: Record<MealType, string> = {
  Breakfast: "/src/assets/images/meal_breakfast_dosa_1797576918916.jpg",
  Lunch: "/src/assets/images/meal_lunch_thali_1797576919170.jpg",
  "Evening Snacks": "/src/assets/images/meal_snacks_samosa_1797576919380.jpg",
  Dinner: "/src/assets/images/meal_dinner_pulao_1797576918076.jpg",
};

export const WEEKLY_MESS_MENU: WeeklyMessMenu = {
  Monday: {
    Breakfast: {
      meal: "Breakfast",
      timings: MEAL_TIMINGS.Breakfast,
      items: [
        "Aloo Paratha with Curd & Pickle",
        "Poha with Roasted Peanuts",
        "Boiled Eggs / Moong Sprouts",
        "Bread Butter & Jam",
        "Ginger Chai & Milk",
      ],
      specialNote: "Served hot at live tawa counter",
      imagePath: MEAL_IMAGES.Breakfast,
    },
    Lunch: {
      meal: "Lunch",
      timings: MEAL_TIMINGS.Lunch,
      items: [
        "Rajma Masala",
        "Jeera Rice",
        "Aloo Gobhi Dry",
        "Tawa Phulka Roti",
        "Boondi Raita & Onion Salad",
      ],
      specialNote: "Extra ghee available on counter",
      imagePath: MEAL_IMAGES.Lunch,
    },
    "Evening Snacks": {
      meal: "Evening Snacks",
      timings: MEAL_TIMINGS["Evening Snacks"],
      items: [
        "Crispy Aloo Samosa",
        "Mint Coriander Chutney",
        "Tamarind Chutney",
        "Masala Chai & Coffee",
      ],
      imagePath: MEAL_IMAGES["Evening Snacks"],
    },
    Dinner: {
      meal: "Dinner",
      timings: MEAL_TIMINGS.Dinner,
      items: [
        "Dal Tadka (Toor & Moong)",
        "Bhindi Masala",
        "Steamed Basmati Rice",
        "Butter Phulka",
        "Hot Gulab Jamun",
      ],
      specialNote: "Sweet served after 8:15 PM",
      imagePath: MEAL_IMAGES.Dinner,
    },
  },
  Tuesday: {
    Breakfast: {
      meal: "Breakfast",
      timings: MEAL_TIMINGS.Breakfast,
      items: [
        "Idli & Medu Vada",
        "Drumstick Sambar",
        "Fresh Coconut Chutney",
        "Banana & Cornflakes",
        "Filter Coffee & Milk",
      ],
      specialNote: "Unlimited sambar refill",
      imagePath: MEAL_IMAGES.Breakfast,
    },
    Lunch: {
      meal: "Lunch",
      timings: MEAL_TIMINGS.Lunch,
      items: [
        "Kadhi Pakora",
        "Steamed Rice",
        "Bhuna Aloo Jeera",
        "Whole Wheat Roti",
        "Roasted Papad & Green Salad",
      ],
      imagePath: MEAL_IMAGES.Lunch,
    },
    "Evening Snacks": {
      meal: "Evening Snacks",
      timings: MEAL_TIMINGS["Evening Snacks"],
      items: [
        "Bread Pakora",
        "Tomato Ketchup & Green Chutney",
        "Cardamom Tea",
      ],
      imagePath: MEAL_IMAGES["Evening Snacks"],
    },
    Dinner: {
      meal: "Dinner",
      timings: MEAL_TIMINGS.Dinner,
      items: [
        "Matar Paneer",
        "Yellow Dal Fry",
        "Plain Paratha & Roti",
        "Jeera Rice",
        "Kheer",
      ],
      imagePath: MEAL_IMAGES.Dinner,
    },
  },
  Wednesday: {
    Breakfast: {
      meal: "Breakfast",
      timings: MEAL_TIMINGS.Breakfast,
      items: [
        "Crispy Masala Dosa",
        "Tomato & Coconut Chutney",
        "Hot Vegetable Sambar",
        "Omelette / Paneer Bhurji",
        "Tea & Bournvita Milk",
      ],
      specialNote: "Student favorite morning counter",
      imagePath: MEAL_IMAGES.Breakfast,
    },
    Lunch: {
      meal: "Lunch",
      timings: MEAL_TIMINGS.Lunch,
      items: [
        "Chole Masala",
        "Bhature / Tawa Roti",
        "Matar Pulao",
        "Cucumber Raita",
        "Pickled Onion & Lemon",
      ],
      specialNote: "Mid-week special lunch",
      imagePath: MEAL_IMAGES.Lunch,
    },
    "Evening Snacks": {
      meal: "Evening Snacks",
      timings: MEAL_TIMINGS["Evening Snacks"],
      items: [
        "Veg Chowmein / Hakka Noodles",
        "Chilli Vinegar & Soy Dip",
        "Iced Lemon Tea / Masala Chai",
      ],
      imagePath: MEAL_IMAGES["Evening Snacks"],
    },
    Dinner: {
      meal: "Dinner",
      timings: MEAL_TIMINGS.Dinner,
      items: [
        "Egg Curry / Kadai Paneer",
        "Masoor Dal",
        "Steamed Rice",
        "Tawa Roti",
        "Fruit Custard",
      ],
      imagePath: MEAL_IMAGES.Dinner,
    },
  },
  Thursday: {
    Breakfast: {
      meal: "Breakfast",
      timings: MEAL_TIMINGS.Breakfast,
      items: [
        "Kanda Poha & Sev",
        "Hot Jalebi",
        "Moong Dal Chilla",
        "Boiled Eggs / Sprouted Chana",
        "Ginger Masala Chai",
      ],
      specialNote: "Freshly fried jalebi batch every 15 mins",
      imagePath: MEAL_IMAGES.Breakfast,
    },
    Lunch: {
      meal: "Lunch",
      timings: MEAL_TIMINGS.Lunch,
      items: [
        "Dal Makhani",
        "Palak Paneer",
        "Jeera Rice",
        "Butter Tawa Roti",
        "Kachumber Salad & Curd",
      ],
      imagePath: MEAL_IMAGES.Lunch,
    },
    "Evening Snacks": {
      meal: "Evening Snacks",
      timings: MEAL_TIMINGS["Evening Snacks"],
      items: [
        "Bhel Puri & Sev",
        "Roasted Corn Chaat",
        "Ginger Tea & Coffee",
      ],
      imagePath: MEAL_IMAGES["Evening Snacks"],
    },
    Dinner: {
      meal: "Dinner",
      timings: MEAL_TIMINGS.Dinner,
      items: [
        "Veg Pulao",
        "Punjabi Chole",
        "Aloo Methi Dry",
        "Soft Butter Roti",
        "Cucumber Raita & Gulab Jamun",
      ],
      specialNote: "Fresh raita served chilled",
      imagePath: MEAL_IMAGES.Dinner,
    },
  },
  Friday: {
    Breakfast: {
      meal: "Breakfast",
      timings: MEAL_TIMINGS.Breakfast,
      items: [
        "Bedmi Poori & Aloo Sabzi",
        "Suji Upma",
        "Bread Toast & Butter",
        "Seasonal Fruit Bowl",
        "Tea & Milk",
      ],
      imagePath: MEAL_IMAGES.Breakfast,
    },
    Lunch: {
      meal: "Lunch",
      timings: MEAL_TIMINGS.Lunch,
      items: [
        "South Indian Sambar & Rasam",
        "Mix Veg Poriyal",
        "Steamed Rice & Curd Rice",
        "Phulka Roti",
        "Appalam Papad",
      ],
      imagePath: MEAL_IMAGES.Lunch,
    },
    "Evening Snacks": {
      meal: "Evening Snacks",
      timings: MEAL_TIMINGS["Evening Snacks"],
      items: [
        "Pav Bhaji",
        "Chopped Onion & Lemon",
        "Masala Chai",
      ],
      specialNote: "Toasted butter pav counter",
      imagePath: MEAL_IMAGES["Evening Snacks"],
    },
    Dinner: {
      meal: "Dinner",
      timings: MEAL_TIMINGS.Dinner,
      items: [
        "Paneer Butter Masala",
        "Arhar Dal Tadka",
        "Garlic Naan / Tawa Roti",
        "Steamed Rice",
        "Moong Dal Halwa",
      ],
      imagePath: MEAL_IMAGES.Dinner,
    },
  },
  Saturday: {
    Breakfast: {
      meal: "Breakfast",
      timings: MEAL_TIMINGS.Breakfast,
      items: [
        "Onion Uttapam",
        "Sambar & Peanut Chutney",
        "Vegetable Sandwich",
        "Boiled Eggs / Sprouts",
        "Filter Coffee & Milk",
      ],
      imagePath: MEAL_IMAGES.Breakfast,
    },
    Lunch: {
      meal: "Lunch",
      timings: MEAL_TIMINGS.Lunch,
      items: [
        "Khichdi & Kadhi",
        "Aloo Chokha",
        "Baingan Bharta",
        "Tawa Roti",
        "Masala Chaas & Papad",
      ],
      specialNote: "Light Saturday comfort menu",
      imagePath: MEAL_IMAGES.Lunch,
    },
    "Evening Snacks": {
      meal: "Evening Snacks",
      timings: MEAL_TIMINGS["Evening Snacks"],
      items: [
        "Paneer Pakora",
        "Mint Chutney",
        "Tea & Coffee",
      ],
      imagePath: MEAL_IMAGES["Evening Snacks"],
    },
    Dinner: {
      meal: "Dinner",
      timings: MEAL_TIMINGS.Dinner,
      items: [
        "Hyderabadi Veg Dum Biryani / Chicken Biryani",
        "Mirchi Ka Salan",
        "Boondi Raita",
        "Ice Cream Cup",
      ],
      specialNote: "Weekend special dinner",
      imagePath: MEAL_IMAGES.Dinner,
    },
  },
  Sunday: {
    Breakfast: {
      meal: "Breakfast",
      timings: MEAL_TIMINGS.Breakfast,
      items: [
        "Chole Bhature",
        "Pickled Chilli & Onion",
        "Fresh Fruit Salad",
        "Sweet Lassi & Masala Chai",
      ],
      specialNote: "Extended Sunday timing till 10:00 AM",
      imagePath: MEAL_IMAGES.Breakfast,
    },
    Lunch: {
      meal: "Lunch",
      timings: MEAL_TIMINGS.Lunch,
      items: [
        "Shahi Paneer",
        "Dal Tadka",
        "Kashmiri Pulao",
        "Tandoori Roti",
        "Pineapple Raita & Salad",
      ],
      imagePath: MEAL_IMAGES.Lunch,
    },
    "Evening Snacks": {
      meal: "Evening Snacks",
      timings: MEAL_TIMINGS["Evening Snacks"],
      items: [
        "Aloo Tikki Chaat",
        "Curd, Sev & Sweet Chutney",
        "Ginger Masala Chai",
      ],
      imagePath: MEAL_IMAGES["Evening Snacks"],
    },
    Dinner: {
      meal: "Dinner",
      timings: MEAL_TIMINGS.Dinner,
      items: [
        "Mix Veg Korma",
        "Moong Dal Khichdi",
        "Tawa Roti",
        "Vegetable Soup",
        "Rasgulla",
      ],
      imagePath: MEAL_IMAGES.Dinner,
    },
  },
};

export const INITIAL_SAMPLE_REVIEWS: StudentReview[] = [
  {
    id: "rev-01",
    studentName: "Rohan Sharma",
    hostelBlock: "Block A",
    day: "Wednesday",
    meal: "Breakfast",
    rating: 5,
    comment:
      "The masala dosa was crisp even at 9 AM and the coconut chutney tasted freshly ground. Best breakfast of the week by far.",
    createdAt: "2026-12-16T08:45:00.000Z",
  },
  {
    id: "rev-02",
    studentName: "Ananya Iyer",
    hostelBlock: "Block C",
    day: "Monday",
    meal: "Breakfast",
    rating: 4,
    comment:
      "Aloo paratha had good stuffing and curd was thick and fresh. Could serve slightly hotter chai at the second counter.",
    createdAt: "2026-12-14T09:10:00.000Z",
  },
  {
    id: "rev-03",
    studentName: "Kabir Verma",
    hostelBlock: "Block B",
    day: "Thursday",
    meal: "Breakfast",
    rating: 4,
    comment:
      "Poha and jalebi combination was great! Sprouts bowl was clean and fresh, though coffee ran out early around 9:15.",
    createdAt: "2026-12-17T08:55:00.000Z",
  },
  {
    id: "rev-04",
    studentName: "Meera Nair",
    hostelBlock: "Block D",
    day: "Sunday",
    meal: "Breakfast",
    rating: 5,
    comment:
      "Sunday chole bhature and sweet lassi felt just like home. Extra half hour on Sunday morning really helps.",
    createdAt: "2026-12-13T09:40:00.000Z",
  },
  {
    id: "rev-05",
    studentName: "Siddharth Patel",
    hostelBlock: "Block A",
    day: "Monday",
    meal: "Lunch",
    rating: 4,
    comment:
      "Rajma chawal had rich gravy and wasn't watery like last month. Boondi raita helped balance the spice.",
    createdAt: "2026-12-14T13:20:00.000Z",
  },
  {
    id: "rev-06",
    studentName: "Priya Deshmukh",
    hostelBlock: "Block C",
    day: "Thursday",
    meal: "Lunch",
    rating: 5,
    comment:
      "Dal makhani and palak paneer were well cooked and less oily than usual. Rotis stayed soft in the hot case.",
    createdAt: "2026-12-17T13:15:00.000Z",
  },
  {
    id: "rev-07",
    studentName: "Arjun Menon",
    hostelBlock: "Block B",
    day: "Tuesday",
    meal: "Lunch",
    rating: 3,
    comment:
      "Kadhi pakora was tasty, but the steamed rice was slightly overcooked and clumpy. Salad tray needed refilling faster.",
    createdAt: "2026-12-15T13:50:00.000Z",
  },
  {
    id: "rev-08",
    studentName: "Neha Gupta",
    hostelBlock: "Block D",
    day: "Friday",
    meal: "Lunch",
    rating: 4,
    comment:
      "Rasam and curd rice were comforting in the afternoon. Would appreciate slightly crispier papad.",
    createdAt: "2026-12-11T13:30:00.000Z",
  },
  {
    id: "rev-09",
    studentName: "Vikram Joshi",
    hostelBlock: "Block A",
    day: "Monday",
    meal: "Evening Snacks",
    rating: 4,
    comment:
      "Samosas were hot and flaky with fresh mint chutney. Tea counter gets very crowded at 5:15 PM—two kettles would help.",
    createdAt: "2026-12-14T17:35:00.000Z",
  },
  {
    id: "rev-10",
    studentName: "Tanvi Kulkarni",
    hostelBlock: "Block C",
    day: "Friday",
    meal: "Evening Snacks",
    rating: 5,
    comment:
      "Pav bhaji on Friday evening is unbeatable! Generous butter on pav and great masala balance.",
    createdAt: "2026-12-11T17:45:00.000Z",
  },
  {
    id: "rev-11",
    studentName: "Devansh Kapoor",
    hostelBlock: "Block B",
    day: "Wednesday",
    meal: "Evening Snacks",
    rating: 3,
    comment:
      "Veg chowmein was too oily and slightly salty today. Iced lemon tea was refreshing though.",
    createdAt: "2026-12-16T17:30:00.000Z",
  },
  {
    id: "rev-12",
    studentName: "Ishita Chatterjee",
    hostelBlock: "Block D",
    day: "Sunday",
    meal: "Evening Snacks",
    rating: 4,
    comment:
      "Aloo tikki chaat was crunchy and well-garnished, though portions were a bit small for hungry post-sports students.",
    createdAt: "2026-12-13T17:50:00.000Z",
  },
  {
    id: "rev-13",
    studentName: "Harshvardhan Rao",
    hostelBlock: "Block A",
    day: "Monday",
    meal: "Dinner",
    rating: 2,
    comment:
      "Rotis turned dry and chewy by 9:00 PM and dal tadka was lukewarm. Gulab jamun was the only saving grace.",
    createdAt: "2026-12-14T21:10:00.000Z",
  },
  {
    id: "rev-14",
    studentName: "Sanya Malhotra",
    hostelBlock: "Block C",
    day: "Tuesday",
    meal: "Dinner",
    rating: 3,
    comment:
      "Matar paneer gravy had decent flavor, but paneer cubes were hard. Kheer was nice and not overly sweet.",
    createdAt: "2026-12-15T20:40:00.000Z",
  },
  {
    id: "rev-15",
    studentName: "Pranav Kulkarni",
    hostelBlock: "Block B",
    day: "Thursday",
    meal: "Dinner",
    rating: 4,
    comment:
      "Veg pulao and chole tasted balanced and aromatic. Raita was chilled properly, though butter rotis ran short around 9:15.",
    createdAt: "2026-12-17T20:30:00.000Z",
  },
  {
    id: "rev-16",
    studentName: "Ritika Sen",
    hostelBlock: "Block D",
    day: "Wednesday",
    meal: "Dinner",
    rating: 2,
    comment:
      "Masoor dal lacked seasoning and rotis were cold when served late. Please keep a live tawa active till 9:30 PM.",
    createdAt: "2026-12-16T21:15:00.000Z",
  },
];
