document.getElementById('callBtn').addEventListener('click', function() {
	window.location.href = 'tel:0562661500';
});

document.getElementById('whatsappBtn').addEventListener('click', function() {
	// Assuming UAE number with country code 971 and removing the leading 0
	window.open('https://wa.me/971562661500', '_blank');
});

// You can add JavaScript functionality here if needed.