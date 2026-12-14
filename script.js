document.addEventListener('DOMContentLoaded', () => {
    // Car Data
    const cars = [
        {
            id: 1,
            name: 'Tesla Model S',
            price: 299,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Electric'
        },
        {
            id: 2,
            name: 'BMW M5',
            price: 399,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 3,
            name: 'Mercedes AMG GT',
            price: 459,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 4,
            name: 'Porsche 911 Carrera',
            price: 499,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800',
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 5,
            name: 'Audi R8',
            price: 479,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1606152421802-db97b9c7a3ee?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 6,
            name: 'Lamborghini Huracán',
            price: 699,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 7,
            name: 'Ferrari Roma',
            price: 749,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 8,
            name: 'Range Rover Autobiography',
            price: 449,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Diesel'
        },
        {
            id: 9,
            name: 'Bentley Continental GT',
            price: 579,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800',
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 10,
            name: 'Rolls-Royce Ghost',
            price: 799,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1631295868223-63265b8b6c1b?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 11,
            name: 'Mercedes-Benz S-Class',
            price: 429,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 12,
            name: 'BMW XM',
            price: 469,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1556189250-72ba954cfc2b?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Hybrid'
        },
        {
            id: 13,
            name: 'Audi e-tron GT',
            price: 389,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Electric'
        },
        {
            id: 14,
            name: 'Porsche Taycan',
            price: 529,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1614165936126-2ed95e6f78a1?auto=format&fit=crop&w=800',
            seats: 4,
            transmission: 'Auto',
            fuel: 'Electric'
        },
        {
            id: 15,
            name: 'Tesla Model X',
            price: 349,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=800',
            seats: 7,
            transmission: 'Auto',
            fuel: 'Electric'
        },
        {
            id: 16,
            name: 'Jaguar F-Type',
            price: 399,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 17,
            name: 'Maserati GranTurismo',
            price: 549,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?auto=format&fit=crop&w=800',
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 18,
            name: 'Aston Martin Vantage',
            price: 629,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 19,
            name: 'Lexus LC 500',
            price: 419,
            rating: 4.8,
            image: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=800',
            seats: 4,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 20,
            name: 'Mercedes-Benz G-Class',
            price: 489,
            rating: 4.9,
            image: 'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=800',
            seats: 5,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 21,
            name: 'BMW i8',
            price: 459,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1556800572-1b8aeef2c8d7?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Hybrid'
        },
        {
            id: 22,
            name: 'Cadillac Escalade',
            price: 379,
            rating: 4.7,
            image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800',
            seats: 7,
            transmission: 'Auto',
            fuel: 'Petrol'
        },
        {
            id: 23,
            name: 'Volvo XC90',
            price: 319,
            rating: 4.6,
            image: 'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=800',
            seats: 7,
            transmission: 'Auto',
            fuel: 'Hybrid'
        },
        {
            id: 24,
            name: 'McLaren 720S',
            price: 689,
            rating: 5.0,
            image: 'https://images.unsplash.com/photo-1621135802920-133df287f8c3?auto=format&fit=crop&w=800',
            seats: 2,
            transmission: 'Auto',
            fuel: 'Petrol'
        }
    ];

    // Render Cars
    const carGrid = document.querySelector('.car-grid');
    if (carGrid) {
        const carsHTML = cars.map(car => `
            <div class="car-card" data-car-id="${car.id}">
                <img src="${car.image}" alt="${car.name}" class="car-image">
                <div class="car-info">
                    <h3 class="car-name">${car.name}</h3>
                    <div class="features">
                        <span class="feature">👥 ${car.seats} seats</span>
                        <span class="feature">⚙️ ${car.transmission}</span>
                        <span class="feature">⛽ ${car.fuel}</span>
                    </div>
                    <div class="car-rating">
                        ${'★'.repeat(Math.floor(car.rating))}${car.rating % 1 >= 0.5 ? '½' : ''} ${car.rating}
                    </div>
                    <div class="car-price">$${car.price}/day</div>
                    <button class="book-btn">Book Now</button>
                </div>
            </div>
        `).join('');
        carGrid.innerHTML = carsHTML;
    }

    // Modal Handling
    const modal = document.getElementById('bookingModal');
    const closeModal = document.querySelector('.close-modal');
    let selectedCar = null;

    // Close modal when clicking the close button or outside the modal
    closeModal.onclick = () => modal.style.display = 'none';
    window.onclick = (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    };

    // Handle Booking Buttons
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('book-btn')) {
            const carCard = e.target.closest('.car-card');
            if (carCard) {
                const carId = parseInt(carCard.dataset.carId);
                selectedCar = cars.find(c => c.id === carId);
                if (selectedCar) {
                    // Update booking form with car details
                    document.getElementById('selectedCar').textContent = `Selected Car: ${selectedCar.name}`;
                    document.getElementById('totalPrice').textContent = `Daily Rate: $${selectedCar.price}`;
                    modal.style.display = 'block';
                }
            }
        }
    });

    // Booking Form Handling
    const bookingForm = document.getElementById('bookingForm');
    const pickupDate = document.getElementById('pickupDate');
    const returnDate = document.getElementById('returnDate');

    // Set minimum date to today
    const today = new Date().toISOString().split('T')[0];
    pickupDate.min = today;
    returnDate.min = today;

    // Update return date min value when pickup date changes
    pickupDate.addEventListener('change', () => {
        returnDate.min = pickupDate.value;
        if (returnDate.value < pickupDate.value) {
            returnDate.value = pickupDate.value;
        }
        updateTotalPrice();
    });

    returnDate.addEventListener('change', updateTotalPrice);

    function updateTotalPrice() {
        if (selectedCar && pickupDate.value && returnDate.value) {
            const start = new Date(pickupDate.value);
            const end = new Date(returnDate.value);
            const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
            const total = selectedCar.price * days;
            document.getElementById('totalPrice').textContent = 
                `Daily Rate: $${selectedCar.price}\nTotal for ${days} days: $${total}`;
        }
    }

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(bookingForm);
        const bookingDetails = {
            car: selectedCar.name,
            customerName: formData.get('fullName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            pickupDate: formData.get('pickupDate'),
            returnDate: formData.get('returnDate'),
            pickupLocation: formData.get('pickupLocation')
        };
        
        // Here you would typically send this data to a server
        console.log('Booking Details:', bookingDetails);
        alert('Thank you for your booking! We will contact you shortly to confirm the details.');
        
        modal.style.display = 'none';
        bookingForm.reset();
    });

    // Mobile Menu Toggle
    const mobileMenu = document.querySelector('.mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu if open
                if (window.innerWidth <= 768) {
                    navLinks.classList.remove('active');
                }
            }
        });
    });

});