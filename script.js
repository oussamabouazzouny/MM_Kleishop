document.addEventListener('DOMContentLoaded', () => {

    // --- CONFIGURATION ---
    // !!! IMPORTANT: Remplacez ces informations par les vôtres
    const whatsappNumber = "212644835983"; // Mettez votre numéro WhatsApp (indicatif pays sans le "+")
    const yourEmailAddress = "obou13132@gmail.com"; // Mettez votre adresse email de contact

    // --- FONCTION DE COMMANDE WHATSAPP ---
    function orderViaWhatsApp(productName) {
        const message = `Bonjour, je suis intéressé(e) par le produit suivant : *${productName}*. Pouvez-vous me donner plus d'informations ?`;
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappURL, '_blank');
    }

    // --- NOUVELLE FONCTION DE COMMANDE PAR EMAIL ---
    function orderViaEmail(productName) {
        const subject = `Demande d'information pour le produit : ${productName}`;
        const body = `Bonjour, \n\nJe souhaiterais avoir plus d'informations concernant le produit "${productName}".\n\nMerci.`;
        const emailURL = `mailto:${yourEmailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = emailURL;
    }

    // Attacher les événements aux boutons de commande
    document.querySelectorAll('.whatsapp-button').forEach(button => {
        button.addEventListener('click', (e) => {
            const productContainer = e.target.closest('[data-product-name]');
            if (productContainer) {
                orderViaWhatsApp(productContainer.dataset.productName);
            }
        });
    });

    document.querySelectorAll('.email-button').forEach(button => {
        button.addEventListener('click', (e) => {
            const productContainer = e.target.closest('[data-product-name]');
            if (productContainer) {
                orderViaEmail(productContainer.dataset.productName);
            }
        });
    });

    // --- FONCTION DE SUIVI DE COMMANDE WHATSAPP ---
    const trackButton = document.getElementById('track-order-button');
    const orderInput = document.getElementById('order-number-input');

    if (trackButton && orderInput) {
        trackButton.addEventListener('click', () => {
            const orderNumber = orderInput.value;
            if (orderNumber.trim() === "") {
                alert("Veuillez entrer un numéro de commande.");
                return;
            }
            const message = `Bonjour, je souhaite avoir des informations sur le statut de ma commande numéro : *${orderNumber}*.`;
            const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
            window.open(whatsappURL, '_blank');
        });
    }

    // --- NOTE : Le code pour la rotation 360° a été supprimé car il n'est plus utilisé. ---

});