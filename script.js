document.addEventListener('DOMContentLoaded', function() {
    // Login functionality
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userId = document.getElementById('userId').value;
        const password = document.getElementById('password').value;
        
        if (userId === '228765' && password === '09567218') {
            // Store login time in localStorage
            localStorage.setItem('lastLogin', new Date().toLocaleString());
            window.location.href = 'dashboard.html';
        } else {
            errorMessage.textContent = 'Veuillez vérifier les informations saisies';
            errorMessage.classList.remove('hidden');
        }
    });
});

// Function to show blocked account modal
function showBlockedAccountModal() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="flex justify-between items-center mb-4">
                <h3 class="text-lg font-bold text-red-600">Avertissement</h3>
                <i data-feather="alert-triangle" class="text-red-600"></i>
            </div>
            <p class="mb-4">Votre compte est actuellement bloqué. Toutes les opérations sont suspendues jusqu'à nouvel ordre.</p>
            <button onclick="this.closest('.modal-overlay').remove()" class="w-full bg-bcc-blue text-white py-2 rounded-md hover:bg-blue-800">
                OK
            </button>
        </div>
    `;
    document.body.appendChild(modal);
    feather.replace();
}

// Function to create blinking red bar
function createBlinkingRedBar() {
    const bar = document.createElement('div');
    bar.className = 'blinking-red';
    bar.textContent = 'COMPTE BLOQUÉ';
    document.body.insertBefore(bar, document.body.firstChild);
}
