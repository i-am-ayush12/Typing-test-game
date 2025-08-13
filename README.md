# ⌨️ Typing Speed Test Game

A modern, interactive typing speed test application built with vanilla JavaScript, HTML, and CSS. Test your typing speed and accuracy with multiple difficulty levels and customizable timer settings.

## ✨ Features

### 🎯 Core Functionality
- **Real-time WPM Calculation** - See your words per minute as you type
- **Accuracy Tracking** - Monitor your typing accuracy with visual feedback
- **Multiple Difficulty Levels** - Choose from Easy, Medium, or Hard text samples
- **Customizable Timers** - Select from 30s, 1min, 2min, or 5min sessions
- **Visual Text Highlighting** - Color-coded feedback for correct/incorrect/current characters

### 🎨 User Experience
- **Modern UI Design** - Beautiful gradient backgrounds with smooth animations
- **Responsive Layout** - Works perfectly on desktop and mobile devices
- **Performance Feedback** - Motivational messages based on your results
- **Keyboard Shortcuts** - Quick controls (Escape to reset, Enter to start)
- **Real-time Statistics** - Live updates of your typing performance

### 📱 Responsive Design
- Mobile-friendly interface
- Adaptive layout for different screen sizes
- Touch-friendly controls for mobile users

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional installations required!

### Installation
1. **Clone or Download** the project files
2. **Open** `index.html` in your web browser
3. **Start Typing!** 🎉

```bash
# If using git
git clone <repository-url>
cd typing-text

# Or simply download and extract the files
```

## 🎮 How to Play

1. **Select Difficulty** 📊
   - **Easy**: Simple words and short sentences
   - **Medium**: Moderate complexity text
   - **Hard**: Complex sentences with punctuation

2. **Choose Timer** ⏱️
   - 30 seconds for quick tests
   - 1-5 minutes for comprehensive assessment

3. **Start Typing** ✍️
   - Click in the text area or press Enter
   - Type the highlighted text as accurately as possible
   - Watch your WPM and accuracy in real-time

4. **View Results** 📈
   - See your final WPM, accuracy, and performance message
   - Use the reset button or press Escape to try again

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic structure and accessibility
- **CSS3** - Modern styling with animations and gradients
- **Vanilla JavaScript** - Object-oriented programming with ES6+ features
- **Font Awesome** - Beautiful icons
- **Google Fonts** - Inter font family for optimal readability

### File Structure
```
typing-text/
├── 📄 index.html      # Main HTML structure
├── 🎨 style.css       # Styling and animations
├── ⚡ script.js       # JavaScript functionality
└── 📖 README.md       # This documentation
```

### Key Features Implementation
- **Class-based Architecture** - Clean, maintainable JavaScript code
- **Real-time Updates** - Efficient DOM manipulation
- **Performance Optimization** - Smooth animations and responsive interactions
- **Error Handling** - Robust input validation and error management

## 📊 Performance Metrics

The application tracks several key metrics:

| Metric | Description |
|--------|-------------|
| **WPM** | Words Per Minute - Standard typing speed measurement |
| **Accuracy** | Percentage of correctly typed characters |
| **Errors** | Count of incorrect keystrokes |
| **Time** | Elapsed time during the test |

### Performance Levels
- 🐌 **Beginner**: 0-20 WPM
- 🚶 **Average**: 21-40 WPM
- 🏃 **Good**: 41-60 WPM
- 🚀 **Excellent**: 61+ WPM

## 🎨 Customization

### Modifying Difficulty Levels
Edit the text arrays in `script.js`:
```javascript
const texts = {
    easy: ["Your easy texts here..."],
    medium: ["Your medium texts here..."],
    hard: ["Your hard texts here..."]
};
```

### Styling Changes
Customize the appearance by modifying `style.css`:
- Change color schemes
- Adjust animations
- Modify layout and spacing

## 🔧 Browser Compatibility

| Browser | Version | Support |
|---------|---------|---------|
| Chrome | 60+ | ✅ Full |
| Firefox | 55+ | ✅ Full |
| Safari | 12+ | ✅ Full |
| Edge | 79+ | ✅ Full |

## 📱 Mobile Support

The application is fully responsive and optimized for:
- 📱 Smartphones (iOS/Android)
- 📟 Tablets
- 💻 Desktop computers
- 🖥️ Large displays

## 🤝 Contributing

Contributions are welcome! Here are some ways you can help:

1. **Add more text samples** for different difficulty levels
2. **Improve the UI/UX** with new animations or layouts
3. **Add new features** like themes, sound effects, or multiplayer
4. **Fix bugs** or improve performance
5. **Enhance accessibility** features

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Font Awesome** for the beautiful icons
- **Google Fonts** for the Inter font family
- **CSS Gradient** inspiration from various design resources

## 📞 Support

If you encounter any issues or have suggestions:
1. Check the browser console for error messages
2. Ensure you're using a modern browser
3. Try refreshing the page or clearing browser cache

---

**Happy Typing!** ⌨️✨

*Made with ❤️ for typing enthusiasts*
