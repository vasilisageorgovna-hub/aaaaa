document.addEventListener('DOMContentLoaded', function() {

    // Theme Toggle with localStorage
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        if (localStorage.getItem('theme') === 'dark') {
            document.body.classList.add('dark-theme');
            themeToggle.textContent = '☀️';
        }
        
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            if (document.body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
                this.textContent = '☀️';
            } else {
                localStorage.setItem('theme', 'light');
                this.textContent = '🌙';
            }
        });
    }

    // Project Search
    const projectSearch = document.getElementById('projectSearch');
    if (projectSearch) {
        projectSearch.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            document.querySelectorAll('.row .col-md-4').forEach(cardCol => {
                const text = cardCol.textContent.toLowerCase();
                cardCol.style.display = text.includes(searchTerm) ? 'block' : 'none';
            });
        });
    }

    // Delete Project
    const projectsTable = document.getElementById('projectsTable');
    if (projectsTable) {
        projectsTable.addEventListener('click', function(e) {
            if (e.target.classList.contains('btn-outline-danger')) {
                if (confirm('Are you sure you want to delete this project?')) {
                    e.target.closest('tr').remove();
                }
            }
        });
    }

    // Add Project
    const addProjectBtn = document.querySelector('[data-bs-target="#addProjectModal"]');
    if (addProjectBtn) {
        addProjectBtn.addEventListener('click', function() {
            // Создаем модальное окно если его нет
            if (!document.getElementById('addProjectModal')) {
                createAddProjectModal();
            }
        });
    }

    // Gallery Filter
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (filterBtns.length > 0) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');
                
                // Update active button
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                // Filter items
                const galleryItems = document.querySelectorAll('.gallery-item');
                galleryItems.forEach(item => {
                    if (filter === 'all' || item.getAttribute('data-category') === filter) {
                        item.style.display = 'block';
                    } else {
                        item.style.display = 'none';
                    }
                });
            });
        });
    }

    // Password Strength Meter
    const passwordInput = document.querySelector('input[type="password"]');
    if (passwordInput) {
        passwordInput.addEventListener('input', function() {
            const strengthBar = document.getElementById('passwordStrength');
            if (strengthBar) {
                const password = this.value;
                let strength = 0;
                
                if (password.length >= 8) strength += 25;
                if (/[A-Z]/.test(password)) strength += 25;
                if (/[0-9]/.test(password)) strength += 25;
                if (/[^A-Za-z0-9]/.test(password)) strength += 25;
                
                strengthBar.style.width = strength + '%';
                
                // Change color based on strength
                if (strength < 50) {
                    strengthBar.className = 'progress-bar bg-danger';
                } else if (strength < 75) {
                    strengthBar.className = 'progress-bar bg-warning';
                } else {
                    strengthBar.className = 'progress-bar bg-success';
                }
            }
        });
    }

    // Contact Form Validation
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formMessage = document.getElementById('formMessage');
            const inputs = this.querySelectorAll('input[required], textarea[required]');
            let isValid = true;
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('is-invalid');
                } else {
                    input.classList.remove('is-invalid');
                }
            });
            
            if (isValid) {
                formMessage.innerHTML = '<div class="alert alert-success">Message sent successfully!</div>';
                this.reset();
                
                // Reset password strength
                const strengthBar = document.getElementById('passwordStrength');
                if (strengthBar) {
                    strengthBar.style.width = '0%';
                }
            } else {
                formMessage.innerHTML = '<div class="alert alert-danger">Please fill all required fields.</div>';
            }
        });
    }

    // Project Modal
    const projectModal = document.getElementById('projectModal');
    if (projectModal) {
        projectModal.addEventListener('show.bs.modal', function(event) {
            const button = event.relatedTarget;
            const card = button.closest('.card');
            const title = card.querySelector('.card-title').textContent;
            const text = card.querySelector('.card-text').textContent;
            const imgSrc = card.querySelector('img').src;
            
            const modal = this;
            modal.querySelector('.modal-title').textContent = title;
            modal.querySelector('.modal-body p').textContent = text;
            modal.querySelector('.modal-body img').src = imgSrc;
        });
    }

});

// Function to create Add Project Modal
function createAddProjectModal() {
    const modalHTML = `
        <div class="modal fade" id="addProjectModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Add New Project</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="mb-3">
                            <label class="form-label">Project Name</label>
                            <input type="text" class="form-control" required>
                        </div>
                        <div class="mb-3">
                            <label class="form-label">Project Type</label>
                            <select class="form-select" required>
                                <option value="">Select type</option>
                                <option value="Mobile">Mobile</option>
                                <option value="Web">Web</option>
                                <option value="Desktop">Desktop</option>
                            </select>
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                        <button type="button" class="btn btn-primary" id="confirmAddProject">Add Project</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Add event listener for the confirm button
    document.getElementById('confirmAddProject').addEventListener('click', function() {
        const nameInput = document.querySelector('#addProjectModal input[type="text"]');
        const typeSelect = document.querySelector('#addProjectModal select');
        const projectsTable = document.getElementById('projectsTable');
        
        if (!nameInput.value || !typeSelect.value) {
            alert('Please fill all fields');
            return;
        }

        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${nameInput.value}</td>
            <td>${typeSelect.value}</td>
            <td><span class="badge bg-warning">In Progress</span></td>
            <td>
                <button class="btn btn-sm btn-outline-primary me-1">Edit</button>
                <button class="btn btn-sm btn-outline-danger">Delete</button>
            </td>
        `;
        
        if (projectsTable) {
            projectsTable.appendChild(newRow);
        }

        // Close modal
        const modal = bootstrap.Modal.getInstance(document.getElementById('addProjectModal'));
        modal.hide();
        nameInput.value = '';
        typeSelect.value = '';
    });
}