// Aura Fitness App Logic

// Exercises Database
const EXERCISES_DATABASE = [
    {
        id: 1,
        title: "Barbell Squat",
        category: "legs",
        level: "intermediate",
        target: "Quads & Glutes",
        equipment: "Barbell & Rack",
        description: "The king of lower body movements. Keep your feet shoulder-width apart, break at the hips, keep chest high, and squat down until thighs are parallel to the floor."
    },
    {
        id: 2,
        title: "Incline Bench Press",
        category: "chest",
        level: "intermediate",
        target: "Upper Chest & Anterior Deltoid",
        equipment: "Incline Bench & Barbell",
        description: "Set bench angle to 30-45 degrees. Lower the bar slowly to your upper chest, keep elbows slightly tucked, then drive upwards with control."
    },
    {
        id: 3,
        title: "Weighted Pull-Ups",
        category: "back",
        level: "advanced",
        target: "Lats & Biceps",
        equipment: "Pull-Up Bar & Belt",
        description: "Hang with a grip slightly wider than shoulder-width. Pull your chest up to the bar, squeeze your shoulder blades, and return slowly to a dead hang."
    },
    {
        id: 4,
        title: "Hanging Leg Raises",
        category: "core",
        level: "intermediate",
        target: "Lower Abs & Hip Flexors",
        equipment: "Pull-Up Bar",
        description: "Hang from the bar, contract your abs, and raise your legs straight out in front of you until they are perpendicular to your body. Avoid swinging."
    },
    {
        id: 5,
        title: "Battle Ropes Intervals",
        category: "cardio",
        level: "beginner",
        target: "Cardiorespiratory & Shoulders",
        equipment: "Battle Ropes",
        description: "Stand in athletic stance, slam ropes alternately creating waves. Maintain high intensity for 30s followed by 30s rest. Excellent high-calorie burner."
    },
    {
        id: 6,
        title: "Romanian Deadlift",
        category: "legs",
        level: "intermediate",
        target: "Hamstrings & Glutes",
        equipment: "Dumbbells or Barbell",
        description: "Soft bend in knees, hinge forward at hips pushing your glutes backward. Maintain flat back, feel deep stretch in hamstrings, pull back to upright."
    },
    {
        id: 7,
        title: "Dumbbell Row",
        category: "back",
        level: "beginner",
        target: "Middle Back & Lats",
        equipment: "Bench & Dumbbell",
        description: "Place one knee and hand on bench. Hold dumbbell with opposite arm, pull elbow back and up towards hips while keeping your back level and steady."
    },
    {
        id: 8,
        title: "Cable Crossovers",
        category: "chest",
        level: "beginner",
        target: "Pectoralis Major",
        equipment: "Cable Machine",
        description: "Stand between cables, chest forward. Bring hands together in wide sweeping motion in front of body, squeeze chest at peak contraction."
    },
    {
        id: 9,
        title: "Ab Wheel Rollouts",
        category: "core",
        level: "advanced",
        target: "Rectus Abdominis & Transverse Ab",
        equipment: "Ab Wheel",
        description: "Kneel on floor, roll wheel forward keeping core fully braced and back slightly rounded. Roll back in using only your abs. High core strength required."
    },
    {
        id: 10,
        title: "Rowing Machine Sprint",
        category: "cardio",
        level: "beginner",
        target: "Full Body Endurance",
        equipment: "Rowing Ergometer",
        description: "Push with your legs first, lean back slightly, then pull handle to upper abdomen. Return arms, hinge torso, then bend knees to slide forward."
    }
];

// App State
let bookings = JSON.parse(localStorage.getItem('aura_bookings')) || [];

// DOM Elements
const exercisesContainer = document.getElementById('exercises-container');
const exerciseSearch = document.getElementById('exercise-search');
const filterBtns = document.querySelectorAll('.filter-btn');
const bookingForm = document.getElementById('booking-form');
const bookingsList = document.getElementById('bookings-list');
const bookingCount = document.getElementById('booking-count');
const contactForm = document.getElementById('contact-form');
const toastContainer = document.getElementById('toast-container');
const navLinks = document.querySelectorAll('.nav-link');

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    // Render exercises
    renderExercises(EXERCISES_DATABASE);

    // Setup date picker input constraint (prevent booking in past)
    const bookingDateInput = document.getElementById('booking-date');
    if (bookingDateInput) {
        const today = new Date().toISOString().split('T')[0];
        bookingDateInput.min = today;
    }

    // Render client bookings
    renderBookings();

    // Event Listeners
    setupSearchAndFilters();
    setupForms();
    setupNavigationScrollHighlight();
});

// Toast System
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Icon selection
    let icon = '';
    if (type === 'success') {
        icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: var(--accent-secondary);"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    } else {
        icon = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="color: #ef4444;"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;
    }

    toast.innerHTML = `
        ${icon}
        <span style="font-size: 0.9rem; font-weight: 500;">${message}</span>
    `;

    toastContainer.appendChild(toast);
    
    // Trigger slide-in animation
    setTimeout(() => toast.classList.add('show'), 50);

    // Clear after 3.5s
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// Exercises Rendering
function renderExercises(exercises) {
    exercisesContainer.innerHTML = '';
    
    if (exercises.length === 0) {
        exercisesContainer.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; color: var(--text-muted); padding: 4rem 1rem; border: 1px dashed var(--border-glass); border-radius: var(--radius-md);">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                <p>No matching exercises found. Try refining your search terms.</p>
            </div>
        `;
        return;
    }

    exercises.forEach(ex => {
        const card = document.createElement('div');
        card.className = 'glass-card exercise-card';
        
        card.innerHTML = `
            <div>
                <span class="exercise-level level-${ex.level}">${ex.level}</span>
                <h3 class="exercise-title">${ex.title}</h3>
                <p class="exercise-desc">${ex.description}</p>
            </div>
            <div class="exercise-meta">
                <span class="exercise-target">${ex.target}</span>
                <span class="exercise-equipment">${ex.equipment}</span>
            </div>
        `;
        
        exercisesContainer.appendChild(card);
    });
}

function setupSearchAndFilters() {
    let currentCategory = 'all';
    let searchQuery = '';

    function filterData() {
        const filtered = EXERCISES_DATABASE.filter(ex => {
            const matchesCategory = currentCategory === 'all' || ex.category === currentCategory;
            const matchesSearch = ex.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                  ex.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                  ex.target.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });
        renderExercises(filtered);
    }

    // Search input handler
    exerciseSearch.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        filterData();
    });

    // Category Buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            currentCategory = btn.getAttribute('data-filter');
            filterData();
        });
    });
}

// Session Booking State Management
function renderBookings() {
    bookingsList.innerHTML = '';
    bookingCount.textContent = `${bookings.length} Session${bookings.length === 1 ? '' : 's'}`;

    if (bookings.length === 0) {
        bookingsList.innerHTML = `
            <div class="no-bookings">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 0.75rem; color: var(--text-muted);"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                <p>No upcoming sessions scheduled.</p>
            </div>
        `;
        return;
    }

    // Sort bookings by date and time
    const sorted = [...bookings].sort((a, b) => new Date(a.date) - new Date(b.date));

    sorted.forEach(booking => {
        const item = document.createElement('div');
        item.className = 'booking-item';
        
        // Format date to human readable safely
        let dateObj = new Date(booking.date + 'T00:00:00');
        if (isNaN(dateObj.getTime())) {
            // Fallback: parse YYYY-MM-DD manually
            const parts = booking.date.split('-');
            if (parts.length === 3) {
                dateObj = new Date(parts[0], parts[1] - 1, parts[2]);
            }
        }

        const formattedDate = !isNaN(dateObj.getTime()) 
            ? dateObj.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
              })
            : booking.date;

        item.innerHTML = `
            <div class="booking-info">
                <h4>${booking.service}</h4>
                <p>Scheduled for ${booking.clientName}</p>
                <div class="booking-date-time">
                    <span style="display: flex; align-items: center; gap: 0.25rem;">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                        ${formattedDate}
                    </span>
                    <span>|</span>
                    <span style="display: flex; align-items: center; gap: 0.25rem;">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                        ${booking.time}
                    </span>
                </div>
            </div>
            <button class="btn-cancel" onclick="cancelBooking('${booking.id}')">Cancel</button>
        `;
        
        bookingsList.appendChild(item);
    });
}

// Global scope cancel function so it can be triggered by onclick attribute
window.cancelBooking = function(id) {
    bookings = bookings.filter(b => b.id !== id);
    localStorage.setItem('aura_bookings', JSON.stringify(bookings));
    renderBookings();
    showToast("Session cancelled successfully.", "success");
};

function setupForms() {
    // Booking Form
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('booking-name');
        const serviceSelect = document.getElementById('booking-service');
        const dateInput = document.getElementById('booking-date');
        const timeSelect = document.getElementById('booking-time');

        // Simple Validation Check
        if (!nameInput.value.trim() || !serviceSelect.value || !dateInput.value || !timeSelect.value) {
            showToast("Please fill in all booking fields.", "error");
            return;
        }

        // Verify date is not in the past
        const selectedDate = new Date(dateInput.value + 'T00:00:00');
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
            showToast("Cannot book sessions in the past.", "error");
            return;
        }

        // Check for double bookings on same date/time
        const doubleBooked = bookings.some(b => b.date === dateInput.value && b.time === timeSelect.value);
        if (doubleBooked) {
            showToast("Time slot already booked for this day. Please select another.", "error");
            return;
        }

        const newBooking = {
            id: Date.now().toString(),
            clientName: nameInput.value.trim(),
            service: serviceSelect.value,
            date: dateInput.value,
            time: timeSelect.value
        };

        bookings.push(newBooking);
        localStorage.setItem('aura_bookings', JSON.stringify(bookings));
        
        // Reset and Update UI
        bookingForm.reset();
        renderBookings();
        showToast(`Successfully booked session with ${newBooking.service.split('(')[0]}!`, "success");
    });

    // Contact Form
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const messageInput = document.getElementById('contact-message');

        if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
            showToast("Please fill in all contact fields.", "error");
            return;
        }

        // Mimic API post delay
        showToast("Submitting your inquiry...", "success");
        
        setTimeout(() => {
            contactForm.reset();
            showToast("Message sent successfully! We will contact you soon.", "success");
        }, 1200);
    });
}

// Navigation Highlight Scroll Spy
function setupNavigationScrollHighlight() {
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let current = 'home';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}
