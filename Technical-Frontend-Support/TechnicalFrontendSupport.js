 document.querySelectorAll('.expandable-box').forEach(box => {
            box.addEventListener('click', (e) => {
                // Check if the click is on a dropdown or its options
                if (e.target.tagName === 'SELECT' || e.target.tagName === 'OPTION') {
                    e.stopPropagation();
                    return;
                }
                box.classList.toggle('expanded');
            });
        });

        document.querySelectorAll('.color-select').forEach(select => {
            select.addEventListener('change', (e) => {
                e.stopPropagation();
                const color = e.target.value;
                const parentBox = e.target.closest('.expandable-box');
                parentBox.style.borderColor = color; // Apply color to all four borders
            });
        });

        document.querySelectorAll('.size-select').forEach(select => {
            select.addEventListener('change', (e) => {
                e.stopPropagation();
                const size = e.target.value;
                const parentBox = e.target.closest('.expandable-box');

                parentBox.classList.remove('small', 'medium', 'large');
                parentBox.classList.add(size);
            });
        });



         document.addEventListener('DOMContentLoaded', () => {
            const bundleOptions = document.querySelectorAll('.bundle-option');
            const totalDisplay = document.getElementById('total-price');

            function updateDisplay(selectedBundle) {
                bundleOptions.forEach(option => {
                    option.classList.remove('selected');
                    const radio = option.querySelector('input[type="radio"]');
                    if (radio) radio.checked = false;
                });

                selectedBundle.classList.add('selected');
                const radio = selectedBundle.querySelector('input[type="radio"]');
                if (radio) radio.checked = true;

                const price = selectedBundle.dataset.price;
                totalDisplay.textContent = parseFloat(price).toFixed(2);
            }

            bundleOptions.forEach(box => {
                box.addEventListener('click', (e) => {
                    if (e.target.tagName === 'SELECT' || e.target.tagName === 'OPTION' || e.target.tagName === 'INPUT') {
                        e.stopPropagation();
                        return;
                    }
                    updateDisplay(box);
                });

                const radio = box.querySelector('input[type="radio"]');
                if (radio) {
                    radio.addEventListener('change', (e) => {
                        e.stopPropagation();
                        updateDisplay(box);
                    });
                }
            });
            const mostPopular = document.querySelector('.bundle-option[data-price="345"]');
            if (mostPopular) {
                updateDisplay(mostPopular);
            } else {
                updateDisplay(bundleOptions[0]);
            }
        });

        document.addEventListener('DOMContentLoaded', () => {
            // ... (existing code)

            // Add event listeners for color and size changes
            const colorSelects = document.querySelectorAll('.color-select');
            colorSelects.forEach(select => {
                select.addEventListener('change', (event) => {
                    const selectedColor = event.target.value.toLowerCase();
                    const selectElement = event.target;

                    // Remove any previous color-based data attributes
                    selectElement.removeAttribute('data-color');

                    // Add the new data attribute to change the border color
                    if (selectedColor !== 'colour') { // 'colour' is the default
                        selectElement.setAttribute('data-color', selectedColor);
                    }
                });
            });

            const sizeSelects = document.querySelectorAll('.size-select');
            sizeSelects.forEach(select => {
                select.addEventListener('change', (event) => {
                    const selectedSize = event.target.value.toLowerCase();
                    const selectElement = event.target;

                    // This part of the code would handle the "move" logic.
                    // You can adjust the width or position based on the selected size.
                    // For example:
                    if (selectedSize === 's') {
                        selectElement.style.width = '50px';
                    } else if (selectedSize === 'm') {
                        selectElement.style.width = '70px';
                    } else if (selectedSize === 'l') {
                        selectElement.style.width = '90px';
                    }
                });
            });

            // ... (rest of the existing code)
        });