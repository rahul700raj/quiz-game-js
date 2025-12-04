# 🎯 JavaScript Quiz Game

A multiple-choice quiz game built with vanilla JavaScript demonstrating advanced concepts like IIFE, callbacks, and nested functions.

## ✨ Key Features

- **Questions stored in array of objects** - Structured data management
- **Callbacks to check answers** - Asynchronous answer validation
- **Code wrapped in IIFE** - Encapsulated logic with private scope
- **Nested functions** - Modular code organization
- **Visual feedback** - Color-coded correct/incorrect answers
- **Score tracking** - Real-time score calculation
- **Responsive design** - Works on all devices

## ⚙️ Tech Stack

- **JavaScript** (ES6+)
  - IIFE (Immediately Invoked Function Expression)
  - Callbacks
  - Nested functions
  - Closures
  - DOM manipulation
- **HTML5**
- **CSS3** (Flexbox, Gradients, Animations)

## 📚 Learning Outcomes

This project demonstrates:

1. **IIFE Pattern** - Encapsulating code to avoid global scope pollution
2. **Callback Functions** - Passing functions as arguments for answer validation
3. **Nested Functions** - Functions defined inside other functions with access to outer scope
4. **Closures** - Inner functions accessing outer function variables
5. **Event Handling** - Managing user interactions
6. **DOM Manipulation** - Dynamic content updates

## 🚀 Getting Started

### Option 1: Direct File Access
1. Clone the repository:
   ```bash
   git clone https://github.com/rahul700raj/quiz-game-js.git
   cd quiz-game-js
   ```

2. Open `index.html` in your browser

### Option 2: Live Server (Recommended)
1. Install Live Server extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 📁 Project Structure

```
quiz-game-js/
│
├── index.html          # Main HTML structure
├── style.css           # Styling and animations
├── script.js           # Quiz logic with IIFE, callbacks
└── README.md           # Project documentation
```

## 🎮 How to Play

1. Read each question carefully
2. Click on your answer choice
3. Get instant feedback (green = correct, red = incorrect)
4. Click "Next Question" to continue
5. View your final score at the end
6. Click "Restart Quiz" to play again

## 💡 Code Highlights

### IIFE Pattern
```javascript
const QuizGame = (function() {
    // Private variables and functions
    let score = 0;
    
    function privateFunction() {
        // Logic here
    }
    
    return {
        start: init  // Public API
    };
})();
```

### Callback Usage
```javascript
function checkAnswer(selectedIndex, correctIndex, callback) {
    const isCorrect = selectedIndex === correctIndex;
    callback(isCorrect);  // Execute callback
}
```

### Nested Functions
```javascript
function handleAnswer(selectedIndex, correctIndex) {
    checkAnswer(selectedIndex, correctIndex, function(isCorrect) {
        // Nested callback function
        updateScore(isCorrect);
    });
}
```

## 🎨 Customization

### Add More Questions
Edit the `questions` array in `script.js`:

```javascript
const questions = [
    {
        question: "Your question here?",
        options: ["Option 1", "Option 2", "Option 3", "Option 4"],
        correctAnswer: 0  // Index of correct answer
    },
    // Add more questions...
];
```

### Change Styling
Modify `style.css` to customize:
- Colors
- Fonts
- Animations
- Layout

## 🔧 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 License

MIT License - feel free to use this project for learning purposes!

## 👨‍💻 Author

**Rahul Mishra**
- GitHub: [@rahul700raj](https://github.com/rahul700raj)

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📖 Learn More

- [MDN - IIFE](https://developer.mozilla.org/en-US/docs/Glossary/IIFE)
- [MDN - Callbacks](https://developer.mozilla.org/en-US/docs/Glossary/Callback_function)
- [MDN - Closures](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures)

---

⭐ Star this repo if you found it helpful!