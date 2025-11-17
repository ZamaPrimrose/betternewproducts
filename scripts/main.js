// Mobile menu toggle
document.querySelector('.mobile-menu-btn').addEventListener('click', function() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
});

// Newsletter form submission
document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input').value;
    alert(`Thank you for subscribing with ${email}! You'll receive our latest updates soon.`);
    this.reset();
});

// Contact form submission
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;
    
    alert(`Thank you, ${name}! Your message has been sent. We'll get back to you at ${email} soon.`);
    this.reset();
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                document.querySelector('.nav-links').classList.remove('active');
            }
        }
    });
});

// Product details modal
const productModal = document.getElementById('productModal');
const modalProductName = document.getElementById('modalProductName');
const modalProductContent = document.getElementById('modalProductContent');
const closeModalButtons = document.querySelectorAll('.close-modal');

document.querySelectorAll('.view-product-btn').forEach(button => {
    button.addEventListener('click', function() {
        const productName = this.getAttribute('data-product');
        modalProductName.textContent = productName;
        
        // Generate product details based on product name
        let productDetails = '';
        if (productName === 'Quantum Sound Pro Earbuds') {
            productDetails = `
                <p>Experience crystal-clear audio with our noise-cancelling wireless earbuds.</p>
                <ul>
                    <li>Active Noise Cancellation</li>
                    <li>30-hour battery life</li>
                    <li>Wireless charging case</li>
                    <li>Water and sweat resistant (IPX7)</li>
                </ul>
            `;
        } else if (productName === 'Aura Smart Fitness Watch') {
            productDetails = `
                <p>Track your health and stay connected with this advanced smartwatch.</p>
                <ul>
                    <li>Heart rate monitoring</li>
                    <li>Sleep tracking</li>
                    <li>GPS and activity tracking</li>
                    <li>7-day battery life</li>
                </ul>
            `;
        } else if (productName === 'Nexus Home Controller') {
            productDetails = `
                <p>Control your entire home with this intuitive smart home hub.</p>
                <ul>
                    <li>Voice control compatible</li>
                    <li>Supports 100+ smart devices</li>
                    <li>Easy setup with mobile app</li>
                    <li>Energy usage monitoring</li>
                </ul>
            `;
        } else if (productName === 'Bass Boost Portable Speaker') {
            productDetails = `
                <p>Powerful sound in a compact, waterproof design for any adventure.</p>
                <ul>
                    <li>360-degree sound</li>
                    <li>24-hour playtime</li>
                    <li>Bluetooth 5.0</li>
                    <li>IP67 waterproof and dustproof</li>
                </ul>
            `;
        }
        
        modalProductContent.innerHTML = productDetails;
        productModal.style.display = 'flex';
    });
});

// Category cards functionality
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', function() {
        const category = this.getAttribute('data-category');
        alert(`You selected the ${category} category! We'll show you all products in this category.`);
    });
});

// About modal
const aboutModal = document.getElementById('aboutModal');
document.getElementById('learn-more-btn').addEventListener('click', function() {
    aboutModal.style.display = 'flex';
});

// Call us button
document.getElementById('call-us-btn').addEventListener('click', function() {
    alert('Calling +1 (555) 123-4567...');
});

// Add to cart button
document.getElementById('add-to-cart-btn').addEventListener('click', function() {
    const productName = modalProductName.textContent;
    alert(`Added ${productName} to your cart!`);
    productModal.style.display = 'none';
});

// Close modals
closeModalButtons.forEach(button => {
    button.addEventListener('click', function() {
        productModal.style.display = 'none';
        aboutModal.style.display = 'none';
    });
});

// Close modals when clicking outside
window.addEventListener('click', function(e) {
    if (e.target === productModal) {
        productModal.style.display = 'none';
    }
    if (e.target === aboutModal) {
        aboutModal.style.display = 'none';
    }
});