# Color Vision Deficiency Simulator

A web application that allows users to upload images and preview how they appear under different types of color vision deficiencies (color blindness).

## Features

- **Image Upload**: Supports JPG, PNG, GIF, and WebP image formats
- **5 Vision Modes**:
  - Normal Vision
  - Protanopia (Red-blind)
  - Deuteranopia (Green-blind)
  - Tritanopia (Blue-blind)
  - Achromatopsia (Total color blindness)
- **Side-by-Side Comparison**: Toggle to compare original and simulated images
- **Real-time Processing**: Instant simulation using canvas-based pixel manipulation
- **Responsive Design**: Works on desktop and mobile devices
- **Information Modal**: Learn about each type of color vision deficiency

## How to Use

1. **Upload an Image**: Click the upload area or drag and drop an image
2. **Select Vision Type**: Choose from the available vision deficiency modes
3. **View Results**: See how the image appears with the selected vision type
4. **Compare (Optional)**: Enable side-by-side comparison to see original vs simulated
5. **Cancel**: Click the Cancel button to remove the image and start over
6. **Learn More**: Click "About Vision Types" to learn about each condition

## Vision Types Explained

### Protanopia
- **Red-blind**: Difficulty distinguishing red and green colors
- Affects approximately 1% of males

### Deuteranopia
- **Green-blind**: Most common form of color blindness
- Affects approximately 5% of males

### Tritanopia
- **Blue-blind**: Rare condition affecting blue and yellow perception
- Affects less than 0.01% of population

### Achromatopsia
- **Total color blindness**: Seeing only in shades of gray
- Extremely rare condition

## Technical Details

### Color Simulation Algorithm
The application uses transformation matrices to simulate each type of color blindness by modifying the RGB values of each pixel in the image.

### Technologies Used
- **HTML5**: Structure and layout
- **CSS3**: Styling with modern gradients and responsive design
- **JavaScript (Vanilla)**: Image processing and interactivity
- **Canvas API**: Pixel-level image manipulation

## File Structure

```
color-vision-simulator/
├── index.html      # Main HTML structure
├── styles.css      # Styling and responsive design
├── script.js       # JavaScript logic and image processing
└── README.md       # This file
```

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 Canvas API
- ES6 JavaScript
- CSS Grid and Flexbox

## Getting Started

1. Clone or download the project files
2. Open `index.html` in a web browser
3. No build process or dependencies required

## Customization

### Adjusting Simulation Matrices
The color transformation matrices can be modified in `script.js` under the `cvdMatrices` object to fine-tune the simulation accuracy.

### Styling
All visual styles are contained in `styles.css`. You can customize:
- Color scheme (gradients, accent colors)
- Layout and spacing
- Typography
- Responsive breakpoints

## License

This project is open source and available for educational purposes.

## Credits

Created as a tool to help designers and developers understand how color choices affect users with different types of color vision deficiencies.
