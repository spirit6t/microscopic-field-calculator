# Microscopic Field Calculator

A professional web application designed for pathologists to calculate microscopic field measurements and count mitotic activity across multiple high power fields.

## Features

### Field Measurements
- **Field of View Calculation**: Calculate the diameter of the microscopic field in millimeters
- **Radius Calculation**: Determine the radius of the microscopic field
- **Area Calculation**: Calculate the area of the microscopic field in mm²
- **Field Count Calculations**: Determine how many microscopic fields are needed to cover 2 mm² and 5 mm² areas

### Mitotic Activity Counting
- **Sequential Field Counting**: Enter mitotic counts for each HPF one by one
- **10 HPF Mode**: Standard counting for most tumors (default)
- **50 HPF Mode**: Extended counting for research purposes
- **Real-time Progress**: Visual progress bar and field counter
- **Entry Tracking**: See all entered counts in a grid format
- **Results Display**: Total mitotic count, average per HPF, and fields analyzed

## How to Use

### Field Measurements
1. Enter the eyepiece field size in millimeters (usually marked on the eyepiece)
2. Enter the objective magnification (4x, 10x, 20x, 40x, etc.)
3. Click "Calculate Field Measurements" to get all measurements

### Mitotic Counting
1. Select number of HPFs to count (10 or 50)
2. Enter mitotic count for each field sequentially
3. Click "Add Count" after each field
4. Click "Calculate Mitotic Activity" when all fields are completed
5. View average and cumulative mitotic counts

## Calculations

### Basic Formula
```
Field of View (mm) = Eyepiece Size (mm) / Objective Magnification
```

### Derived Calculations
- **Radius**: Field of View / 2
- **Area**: π × (Radius)²
- **Fields per 2 mm²**: 2 / Area
- **Fields per 5 mm²**: 5 / Area

## Common Eyepiece Sizes

| Eyepiece Type | Typical Field Size |
|---------------|-------------------|
| 10x eyepiece  | 18-20 mm         |
| 12.5x eyepiece| 16-18 mm         |
| 15x eyepiece  | 14-16 mm         |

## Mitotic Counting Guidelines

- **High Power Field**: Typically 40x objective magnification
- **Count all mitoses**: Including prophase, metaphase, anaphase, telophase
- **Systematic counting**: Move systematically across the tissue
- **Standard practice**: Count 10 HPFs for most tumors, 50 HPFs for research

## Technical Details

- **Frontend**: Pure HTML, CSS, and JavaScript (no frameworks required)
- **Browser Support**: Modern browsers (Chrome, Firefox, Safari, Edge)
- **Responsive**: Mobile-first design with CSS Grid and Flexbox
- **Accessibility**: Semantic HTML with proper labels and keyboard navigation

## Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. No additional installation or dependencies required

## Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Author

Created for pathologists and medical professionals to streamline microscopic field calculations and mitotic counting workflows.
