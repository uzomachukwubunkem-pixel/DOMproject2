    
        document.addEventListener('DOMContentLoaded', function() {
            // Get DOM elements
            const colorBox = document.getElementById('color-box');
            const changeColorBtn = document.getElementById('change-color-btn');
            const currentColorElement = document.getElementById('current-color');
            const historyContainer = document.getElementById('history-container');
            const colorCountElement = document.getElementById('color-count');
            
            // Initialize variables
            let colorHistory = [];
            let colorCount = 0;
            
            // Function to generate a random color in hex format
            function getRandomColor() {
                const letters = '0123456789ABCDEF';
                let color = '#';
                for (let i = 0; i < 6; i++) {
                    color += letters[Math.floor(Math.random() * 16)];
                }
                return color;
            }
            
            // Function to update the color box with a new color
            function updateColor(newColor) {
                // Update the color box background
                colorBox.style.backgroundColor = newColor;
                
                // Update the color text
                currentColorElement.textContent = newColor;
                
                // Update text color for better contrast
                const rgb = parseInt(newColor.substring(1), 16);
                const r = (rgb >> 16) & 0xff;
                const g = (rgb >> 8) & 0xff;
                const b = (rgb >> 0) & 0xff;
                
                // Calculate relative luminance to determine if color is dark or light
                const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
                currentColorElement.style.color = luminance < 140 ? 'white' : '#2c3e50';
                currentColorElement.style.backgroundColor = luminance < 140 ? 'rgba(0, 0, 0, 0.7)' : 'rgba(255, 255, 255, 0.9)';
                
                // Add to history if it's a new color
                if (!colorHistory.includes(newColor)) {
                    colorHistory.unshift(newColor); // Add to beginning
                    
                    // Keep only the last 12 colors in history
                    if (colorHistory.length > 12) {
                        colorHistory.pop();
                    }
                    
                    // Update history display
                    updateHistoryDisplay();
                }
                
                // Update counter
                colorCount++;
                colorCountElement.textContent = colorCount;
            }
            
            // Function to update the history display
            function updateHistoryDisplay() {
                // Clear current history display
                historyContainer.innerHTML = '';
                
                // Create color elements for each color in history
                colorHistory.forEach(color => {
                    const colorElement = document.createElement('div');
                    colorElement.className = 'history-color';
                    colorElement.style.backgroundColor = color;
                    colorElement.title = color;
                    
                    // Add click event to apply the color from history
                    colorElement.addEventListener('click', function() {
                        updateColor(color);
                    });
                    
                    historyContainer.appendChild(colorElement);
                });
            }
            
            // Function to handle button click
            function handleColorChange() {
                const randomColor = getRandomColor();
                updateColor(randomColor);
                
                // Add a subtle animation to the button
                changeColorBtn.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    changeColorBtn.style.transform = '';
                }, 150);
            }
            
            // Add click event listener to the button
            changeColorBtn.addEventListener('click', handleColorChange);
            
            // Initialize with a random color
            const initialColor = getRandomColor();
            updateColor(initialColor);
            
            // Add keyboard shortcut (Spacebar) to change color
            document.addEventListener('keydown', function(event) {
                if (event.code === 'Space') {
                    event.preventDefault(); // Prevent spacebar from scrolling the page
                    handleColorChange();
                }
            });
            
            // Add click event to the color box to also change color
            colorBox.addEventListener('click', handleColorChange);
            
            // Instructions for keyboard shortcut
            console.log('Tip: Press the Spacebar to change colors quickly!');
        });
    