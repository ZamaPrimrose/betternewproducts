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
        if (productName === 'Better Life Essential Oil') {
            productDetails = `
                <p>Premium quality essential oil for a healthier lifestyle and improved wellbeing.</p>
                <ul>
                    <li>100% Pure Essential Oil</li>
                    <li>200ml Bottle</li>
                    <li>Natural Ingredients</li>
                    <li>Promotes Relaxation & Wellness</li>
                </ul>
            `;
        } else if (productName === 'Better Life Aromatherapy Blend') {
            productDetails = `
                <p>Specialty aromatherapy blend to enhance your daily routine and promote relaxation.</p>
                <ul>
                    <li>Expertly Crafted Blend</li>
                    <li>200ml Premium Bottle</li>
                    <li>Multiple Scent Options</li>
                    <li>Ideal for Diffusers</li>
                </ul>
            `;
        } else if (productName === 'Daily Wellness Capsules') {
            productDetails = `
                <p>Comprehensive daily supplement for optimal health and vitality.</p>
                <ul>
                    <li>30-day Supply</li>
                    <li>All-natural Ingredients</li>
                    <li>Easy-to-swallow Capsules</li>
                    <li>Third-party Tested</li>
                </ul>
            `;
        } else if (productName === 'Smart Fitness Kit') {
            productDetails = `
                <p>Advanced fitness equipment with smart tracking technology.</p>
                <ul>
                    <li>Smart Tracking Sensors</li>
                    <li>Mobile App Integration</li>
                    <li>Adjustable Resistance</li>
                    <li>Portable Design</li>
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