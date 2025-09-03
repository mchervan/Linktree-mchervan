document.addEventListener('DOMContentLoaded', function() {
    // Get the modals
    const portfolioModal = document.getElementById('portfolioModal');
    const websiteModal = document.getElementById('websiteModal');
    
    // Get the links
    const portfolioLink = document.getElementById('portfolioLink');
    const personalWebsiteBtn = document.getElementById('personalWebsiteBtn');
    
    // Get close buttons
    const closeBtns = document.querySelectorAll('.close');
    
    // When portfolio link is clicked, show modal
    portfolioLink.addEventListener('click', function(e) {
        e.preventDefault();
        portfolioModal.style.display = 'flex';
    });
    
    // When personal website link is clicked, show modal
    personalWebsiteBtn.addEventListener('click', function(e) {
        // Jika sudah ada URL website, biarkan link bekerja normal
        if (personalWebsiteBtn.getAttribute('href') !== '#') {
            return; // Biarkan link bekerja normal
        }
        
        // Jika belum ada URL website, tampilkan modal
        e.preventDefault();
        websiteModal.style.display = 'flex';
    });
    
    // When close buttons are clicked, hide modals
    closeBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            portfolioModal.style.display = 'none';
            websiteModal.style.display = 'none';
        });
    });
    
    // When user clicks anywhere outside of the modal, close it
    window.addEventListener('click', function(e) {
        if (e.target === portfolioModal) {
            portfolioModal.style.display = 'none';
        }
        if (e.target === websiteModal) {
            websiteModal.style.display = 'none';
        }
    });
    
    // Add subtle animation to link buttons on hover
    const linkButtons = document.querySelectorAll('.link-button');
    linkButtons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Cek jika ada URL website yang disimpan di local storage
    const savedWebsite = localStorage.getItem('personalWebsite');
    if (savedWebsite) {
        personalWebsiteBtn.href = savedWebsite;
        personalWebsiteBtn.querySelector('span').textContent = 'Visit Website';
    }
});