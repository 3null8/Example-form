document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('exampleForm');
    const submitButton = form.querySelector('button');
    const needCountSpan = document.getElementById('need-count');
    const errorCountSpan = document.getElementById('error-count');
    const successCountSpan = document.getElementById('success-count');

    form.addEventListener('submit', function (event) {
        event.preventDefault();

        let hasErrors = false;
        let currentErrorCount = 0;

        const requiredFields = [
            { id: 'name', message: 'Please enter your name' },
            { id: 'age', message: 'Please enter your age' },
            { id: 'aboutYou', message: 'Please tell us about you' },
            { id: 'email', message: 'Please enter your email address' },
            { id: 'javascript', message: 'Please answer the question' },
            { id: 'html', message: 'Please answer the question' },
            { id: 'css', message: 'Please answer the question' },
            { id: 'phoneNumber', message: 'Please enter your phone number' }
        ];

        requiredFields.forEach(field => {
            const input = document.getElementById(field.id);
            const group = document.getElementById(field.id + '-group');
            const errorMessageDiv = group.querySelector('.error-message');

            if (!input.value.trim()) {
                group.classList.add('error');
                errorMessageDiv.textContent = field.message;
                hasErrors = true;
                currentErrorCount++;
            } else {
                group.classList.remove('error');
            }
        });

        const emailInput = document.getElementById('email');
        const emailGroup = document.getElementById('email-group');
        const emailErrorMessageDiv = emailGroup.querySelector('.error-message');
        if (emailInput.value.trim() && !isValidEmail(emailInput.value.trim())) {
            emailGroup.classList.add('error');
            emailErrorMessageDiv.textContent = 'Please enter a valid email address';
            hasErrors = true;
            currentErrorCount++;
        } else if (emailInput.value.trim()) {
            emailGroup.classList.remove('error');
        }

        const totalRequiredFields = requiredFields.length;
        needCountSpan.textContent = totalRequiredFields;
        errorCountSpan.textContent = `${currentErrorCount}/${totalRequiredFields}`;
        successCountSpan.textContent = `${totalRequiredFields - currentErrorCount}/${totalRequiredFields}`;

        if (hasErrors) {
            submitButton.classList.add('error');
            submitButton.textContent = 'Please fix the errors';
        } else {
            submitButton.classList.remove('error');
            submitButton.textContent = 'Save changes';

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const age = document.getElementById("age").value.trim();
            const phone = document.getElementById("phoneNumber").value.trim();
            const html = document.getElementById("html").value.trim();
            const css = document.getElementById("css").value.trim();
            const javascript = document.getElementById("javascript").value.trim();
            const surname = document.getElementById("surname").value.trim();
            const aboutYou = document.getElementById("aboutYou").value.trim();
            const momsName = document.getElementById("momsName").value.trim();
            const papsName = document.getElementById("papsName").value.trim();
            const favouriteCar = document.getElementById("favouriteCar").value.trim();


            const message = `📬 New Application:\n👤 Full name: ${name} ${surname}\n📧 Email: ${email}\n📱 Phone number: ${phone}\n🎂 Age: ${age}\n📝 About You: ${aboutYou}\n📚 What is HTML?: ${html}\n🎨 What is CSS?: ${css}\n💡 What is JavaScript?: ${javascript}\n👩‍👧 Mom's Name: ${momsName}\n👨‍👦 Pap's Name: ${papsName}\n🚗 Favourite Car: ${favouriteCar}`;

            const token = '7572424112:AAE7A_7SO9CT_QXUgXJL97uLOJkKjru1Snw';
            const chat_id = '1939933728';
            const url = `https://api.telegram.org/bot${token}/sendMessage`;

            fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    chat_id: chat_id,
                    text: message
                })
            })
                .then(response => response.json())
                .then(data => {
                    if (data.ok) {
                        alert('Form submitted successfully!');
                        document.getElementById('exampleForm').reset();
                    } else {
                        alert('Failed to send message: ' + data.description);
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert('An error occurred while submitting the form.');
                });
        }
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
});