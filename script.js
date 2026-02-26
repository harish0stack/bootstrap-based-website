
var alerts = document.querySelectorAll('.alert-container .alert');
alerts.forEach(function (alert, i) {
    setTimeout(function () {
        alert.classList.add('show');
    }, 3000 + i * 1000);
});

document.querySelectorAll('.alert-container .btn-close').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        var alert = btn.closest('.alert');
        alert.classList.add('slide-out');
        alert.addEventListener('animationend', function () {
            alert.remove();
        });
    });
});

// Initialize tooltips
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(function (el) {
    new bootstrap.Tooltip(el);
});

// Initialize popovers
document.querySelectorAll('[data-bs-toggle="popover"]').forEach(function (el) {
    new bootstrap.Popover(el);
});

// Form validation
(function () {
    'use strict';
    var form = document.getElementById('registrationForm');
    form.addEventListener('submit', function (e) {
        var pw = document.getElementById('password');
        var cpw = document.getElementById('confirmPassword');

        cpw.setCustomValidity(pw.value !== cpw.value ? 'Passwords do not match' : '');

        if (!form.checkValidity()) {
            e.preventDefault();
            e.stopPropagation();
        } else {
            e.preventDefault();
            form.insertAdjacentHTML('afterend',
                '<div class="alert alert-success alert-dismissible fade show mt-3">' +
                '<i class="bi bi-check-circle-fill me-2"></i><strong>Registration successful!</strong> Welcome aboard.' +
                '<button class="btn-close" data-bs-dismiss="alert"></button></div>'
            );
            form.reset();
            form.classList.remove('was-validated');
        }
        form.classList.add('was-validated');
    });
})();