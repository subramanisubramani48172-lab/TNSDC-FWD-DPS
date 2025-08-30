// Wait until DOM is fully loaded

document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('contactForm');

  const message = document.getElementById('formMessage');

  form.addEventListener('submit', function (e) {

    e.preventDefault();

    // Simulate sending data (you can replace this with real fetch logic)

    const formData = {

      name: form.elements[0].value.trim(),

      email: form.elements[1].value.trim(),

      message: form.elements[2].value.trim()

    };

    console.log('Form submitted:', formData); // For debugging

    // Display success message

    message.textContent = 'Message sent!';

    message.classList.remove('hidden');

    message.classList.add('text-green-600');

    // Reset form fields

    form.reset();

    // Hide the message after 3 seconds

    setTimeout(() => {

      message.classList.add('hidden');

    }, 3000);

  });

});