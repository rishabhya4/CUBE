document.addEventListener('DOMContentLoaded', () => {

    /* --- Mobile Menu --- */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobile-menu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
        });
    }

    /* --- Gallery Logic --- */
    const mainImage = document.getElementById('main-image');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const thumbnails = document.querySelectorAll('.thumb');

    // Gather images from thumbnails
    let images = [];
    thumbnails.forEach((thumb, index) => {
        const src = thumb.getAttribute('data-src');
        if (src) images.push(src);
        thumb.addEventListener('click', () => setMainImage(index));
    });

    let currentIndex = 0;

    function setMainImage(index) {
        if (!mainImage || images.length === 0) return;

        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;

        currentIndex = index;
        mainImage.src = images[currentIndex];

        // Update Active State
        thumbnails.forEach((t, i) => {
            if (i === currentIndex) t.classList.add('active');
            else t.classList.remove('active');
        });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => setMainImage(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => setMainImage(currentIndex + 1));


    /* --- Product Options Logic --- */
    const subscriptionRadios = document.getElementsByName('subscription');
    const fragranceRadios = document.getElementsByName('fragrance');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const purchaseCards = document.querySelectorAll('.purchase-card');
    const totalPriceElement = document.getElementById('total-price');

    function updateCartLink() {
        // 1. Determine Subscription Selection
        let selectedSubscription = 'single';
        let selectedPrice = '$99.99';

        purchaseCards.forEach(card => {
            const radio = card.querySelector('input[type="radio"][name="subscription"]');
            if (radio && radio.checked) {
                selectedSubscription = radio.value;

                // Toggle expansion class
                card.classList.add('expanded');

                // Get Price from this card
                const priceEl = card.querySelector('.p-price');
                if (priceEl) selectedPrice = priceEl.textContent;

            } else {
                // Collapse others
                card.classList.remove('expanded');
                // Uncheck inner radios? No, keep state.
            }
        });

        // 2. Determine Fragrance (Only matters if single sub, but we track it glabally)
        let selectedFragrance = 'original';
        for (const radio of fragranceRadios) {
            if (radio.checked) {
                selectedFragrance = radio.value;
                break;
            }
        }

        // 3. Update Button Text
        if (addToCartBtn) {
            addToCartBtn.textContent = `Add to Cart - ${selectedPrice}`;
            // Construct pseudo-link
            const link = `#add-to-cart?subscription=${selectedSubscription}&fragrance=${selectedFragrance}&price=${selectedPrice}`;
            addToCartBtn.href = link; // If it's an <a> tag
        }

        // 4. Update Summary Line (if visible)
        if (totalPriceElement) {
            totalPriceElement.textContent = selectedPrice;
        }
    }

    // Listeners
    // Add Click listeners to the Card Headers to trigger the radio selection
    const cardHeaders = document.querySelectorAll('.card-header');
    cardHeaders.forEach(header => {
        header.addEventListener('click', (e) => {
            // Find the radio inside this header
            const radio = header.querySelector('input[type="radio"]');
            if (radio) {
                radio.checked = true;
                updateCartLink();
            }
        });
    });

    // Also listen to direct radio changes
    for (const r of subscriptionRadios) r.addEventListener('change', updateCartLink);
    for (const r of fragranceRadios) r.addEventListener('change', updateCartLink);

    // Initialize
    updateCartLink();


    /* --- Stats Counter Animation --- */
    const counters = document.querySelectorAll('.counter');
    const statsSection = document.getElementById('stats-counter-trigger');
    let hasCounted = false;

    if (statsSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasCounted) {
                startCounting();
                hasCounted = true;
            }
        }, { threshold: 0.5 });

        observer.observe(statsSection);

        function startCounting() {
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-val');
                const duration = 2000; // 2 seconds
                const increment = target / (duration / 16); // 60fps

                let current = 0;
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                updateCounter();
            });
        }
    }

    /* --- Accordion Logic --- */
    const accordionItems = document.querySelectorAll('.accordion-item');

    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        if (header) {
            header.addEventListener('click', () => {
                // Close other items
                accordionItems.forEach(i => {
                    if (i !== item) {
                        i.classList.remove('active');
                        const icon = i.querySelector('.acc-icon');
                        if (icon) icon.innerHTML = '&plus;';
                    }
                });

                // Toggle current
                item.classList.toggle('active');

                // Update Icon
                const icon = item.querySelector('.acc-icon');
                if (icon) {
                    if (item.classList.contains('active')) {
                        icon.innerHTML = '&minus;';
                    } else {
                        icon.innerHTML = '&plus;';
                    }
                }
            });
        }
    });

    /* --- Scroll Animations --- */
    const animatedElements = document.querySelectorAll('.fade-in-up');

    const scrollObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: Unobserve after animating if you want it to run only once
                scrollObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% is visible
        rootMargin: "0px 0px -50px 0px" // Slight offset
    });

    animatedElements.forEach(el => scrollObserver.observe(el));

});
