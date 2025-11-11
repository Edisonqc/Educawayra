// Chatbot Inteligente para EducaWayra
class EducaWayraChatbot {
    constructor() {
        this.isOpen = false;
        this.messages = [];
        this.initializeChatbot();
    }

    initializeChatbot() {
        this.createChatbotHTML();
        this.bindEvents();
        this.showWelcomeMessage();
    }

    createChatbotHTML() {
        const chatbotHTML = `
            <div id="chatbotContainer" class="chatbot-container">
                <div class="chatbot-header">
                    <div class="chatbot-avatar">🤖</div>
                    <div class="chatbot-info">
                        <h4>Asistente EducaWayra</h4>
                        <p>En línea • Te ayuda con información</p>
                    </div>
                    <button class="chatbot-close" id="chatbotClose">×</button>
                </div>
                
                <div class="chatbot-messages" id="chatbotMessages"></div>
                
                <div class="chatbot-input">
                    <input type="text" id="chatbotInput" placeholder="Escribe tu pregunta..." maxlength="500">
                    <button id="chatbotSend">➤</button>
                </div>
            </div>

            <button id="chatbotToggle" class="chatbot-toggle">
                <span class="chatbot-icon">💬</span>
                <span class="chatbot-notification"></span>
            </button>
        `;

        document.body.insertAdjacentHTML('beforeend', chatbotHTML);
    }

    bindEvents() {
        // Toggle del chatbot
        document.getElementById('chatbotToggle').addEventListener('click', () => {
            this.toggleChatbot();
        });

        // Cerrar chatbot
        document.getElementById('chatbotClose').addEventListener('click', () => {
            this.closeChatbot();
        });

        // Enviar mensaje
        document.getElementById('chatbotSend').addEventListener('click', () => {
            this.sendMessage();
        });

        // Enviar con Enter
        document.getElementById('chatbotInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.sendMessage();
            }
        });

        // Cerrar al hacer clic fuera
        document.addEventListener('click', (e) => {
            const chatbot = document.getElementById('chatbotContainer');
            const toggle = document.getElementById('chatbotToggle');
            
            if (this.isOpen && !chatbot.contains(e.target) && !toggle.contains(e.target)) {
                this.closeChatbot();
            }
        });
    }

    toggleChatbot() {
        const chatbot = document.getElementById('chatbotContainer');
        this.isOpen = !this.isOpen;
        
        if (this.isOpen) {
            chatbot.classList.add('active');
            document.getElementById('chatbotInput').focus();
            this.hideNotification();
        } else {
            chatbot.classList.remove('active');
        }
    }

    closeChatbot() {
        this.isOpen = false;
        document.getElementById('chatbotContainer').classList.remove('active');
    }

    showWelcomeMessage() {
        const welcomeMessage = `
            <div class="message bot-message">
                <p>¡Hola! 👋 Soy tu asistente de <strong>EducaWayra</strong>. ¿En qué puedo ayudarte hoy?</p>
                <div class="quick-replies">
                    <div class="quick-reply" data-question="cursos">📚 Ver Cursos</div>
                    <div class="quick-reply" data-question="idiomas">🌍 Centro de Idiomas</div>
                    <div class="quick-reply" data-question="certificados">📜 Certificados</div>
                    <div class="quick-reply" data-question="inscripcion">💰 Precios e Inscripción</div>
                </div>
            </div>
        `;

        this.addMessageToChat(welcomeMessage);
        this.bindQuickReplies();
    }

    bindQuickReplies() {
        document.querySelectorAll('.quick-reply').forEach(reply => {
            reply.addEventListener('click', () => {
                const question = reply.getAttribute('data-question');
                this.addUserMessage(reply.textContent);
                this.processMessage(question);
            });
        });
    }

    addUserMessage(text) {
        const messageHTML = `
            <div class="message user-message">
                <p>${text}</p>
            </div>
        `;
        this.addMessageToChat(messageHTML);
        this.scrollToBottom();
    }

    addBotMessage(text, showQuickReplies = false) {
        let quickRepliesHTML = '';
        
        if (showQuickReplies) {
            quickRepliesHTML = `
                <div class="quick-replies">
                    <div class="quick-reply" data-question="cursos">📚 Más Cursos</div>
                    <div class="quick-reply" data-question="whatsapp">💬 Contactar por WhatsApp</div>
                    <div class="quick-reply" data-question="otra cosa">🔍 Otra consulta</div>
                </div>
            `;
        }

        const messageHTML = `
            <div class="message bot-message">
                <p>${text}</p>
                ${quickRepliesHTML}
            </div>
        `;

        // Simular typing
        this.showTypingIndicator();
        
        setTimeout(() => {
            this.hideTypingIndicator();
            this.addMessageToChat(messageHTML);
            this.scrollToBottom();
            
            if (showQuickReplies) {
                setTimeout(() => this.bindQuickReplies(), 100);
            }
        }, 1500);
    }

    showTypingIndicator() {
        const typingHTML = `
            <div class="typing-indicator" id="typingIndicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <span>Escribiendo...</span>
            </div>
        `;
        this.addMessageToChat(typingHTML);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }

    sendMessage() {
        const input = document.getElementById('chatbotInput');
        const message = input.value.trim();
        
        if (message) {
            this.addUserMessage(message);
            this.processMessage(message.toLowerCase());
            input.value = '';
        }
    }

    processMessage(message) {
        const responses = {
            'hola': '¡Hola! 😊 ¿En qué puedo ayudarte? Puedo informarte sobre cursos, idiomas, certificados o el proceso de inscripción.',
            
            'cursos': '📚 <strong>Nuestros Cursos:</strong><br><br>'
                    + '• <strong>Administración:</strong> Gestión Pública, RRHH, Empresas<br>'
                    + '• <strong>Tecnología:</strong> Desarrollo Web, Diseño, Marketing Digital<br>'
                    + '• <strong>Educación:</strong> Didáctica, Evaluación, Gestión Educativa<br>'
                    + '• <strong>Contabilidad:</strong> General, Tributación, Finanzas<br>'
                    + '• <strong>Salud:</strong> Farmacia, Primeros Auxilios, Gestión<br>'
                    + '• <strong>Derecho:</strong> Administrativo, Laboral, Contratos<br><br>'
                    + '💡 <em>Todos incluyen certificación internacional</em>',
            
            'idiomas': '🌍 <strong>Centro de Idiomas:</strong><br><br>'
                     + '🇬🇧 <strong>Inglés:</strong> Niveles A1-C2 (6 meses por nivel)<br>'
                     + '🇫🇷 <strong>Francés:</strong> Niveles A1-C1 (6 meses por nivel)<br>'
                     + '🇩🇪 <strong>Alemán:</strong> Niveles A1-B2 (6 meses por nivel)<br>'
                     + '🇮🇹 <strong>Italiano:</strong> Niveles A1-B2 (5 meses por nivel)<br><br>'
                     + '🎓 <em>Certificación internacional incluida</em>',
            
            'certificados': '📜 <strong>Buscar Certificado:</strong><br><br>'
                          + '1. Ve a la página "Certificados"<br>'
                          + '2. Ingresa tu número de documento (DNI, CI, etc.)<br>'
                          + '3. Encuentra y descarga tus certificados<br><br>'
                          + '⏱️ <em>Los certificados se emiten en 48 horas</em>',
            
            'inscripcion': '💰 <strong>Proceso de Inscripción:</strong><br><br>'
                         + '1. <strong>Escanear QR</strong> de pago<br>'
                         + '2. <strong>Adjuntar captura</strong> del comprobante<br>'
                         + '3. <strong>Completar</strong> la inscripción<br><br>'
                         + '📸 <em>La captura es tu único comprobante</em><br>'
                         + '💬 <em>¿Necesitas el enlace de WhatsApp para más info?</em>',
            
            'precio': '💰 <strong>Información de Precios:</strong><br><br>'
                    + 'Los precios varían según el curso/idioma y duración.<br><br>'
                    + '💬 <strong>Te recomiendo:</strong><br>'
                    + '• Unirte al grupo de WhatsApp para precios actualizados<br>'
                    + '• Consultar por el curso específico que te interesa<br><br>'
                    + '🎯 <em>Tenemos cursos gratuitos y promociones especiales</em>',
            
            'whatsapp': '💬 <strong>Contactar por WhatsApp:</strong><br><br>'
                      + 'Puedes unirte a nuestro grupo para:<br>'
                      + '• Información actualizada de cursos<br>'
                      + '• Precios y promociones<br>'
                      + '• Proceso de inscripción<br>'
                      + '• Consultas específicas<br><br>'
                      + '👉 <a href="https://wa.me/TUNUMERO" target="_blank" style="color: #25D366; text-decoration: none; font-weight: bold;">Haz clic aquí para unirte al grupo</a>',
            
            'gracias': '¡De nada! 😊<br>Si tienes más preguntas, estoy aquí para ayudarte.<br><br>'
                     + '🎓 <em>¡Te deseo mucho éxito en tu aprendizaje!</em>'
        };

        // Buscar respuesta
        let response = '¡Gracias por tu mensaje! 💫<br><br>'
                     + 'Puedo ayudarte con información sobre:<br>'
                     + '• 📚 Cursos disponibles<br>'
                     + '• 🌍 Centro de idiomas<br>'
                     + '• 📜 Certificados<br>'
                     + '• 💰 Precios e inscripción<br><br>'
                     + '¿En qué específicamente necesitas ayuda?';

        for (const [key, value] of Object.entries(responses)) {
            if (message.includes(key)) {
                response = value;
                break;
            }
        }

        this.addBotMessage(response, true);
    }

    addMessageToChat(html) {
        document.getElementById('chatbotMessages').insertAdjacentHTML('beforeend', html);
    }

    scrollToBottom() {
        const messages = document.getElementById('chatbotMessages');
        messages.scrollTop = messages.scrollHeight;
    }

    hideNotification() {
        const notification = document.querySelector('.chatbot-notification');
        if (notification) notification.style.display = 'none';
    }

    showNotification() {
        const notification = document.querySelector('.chatbot-notification');
        if (notification) notification.style.display = 'block';
    }
}

// Inicializar chatbot cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    new EducaWayraChatbot();
});

// Mostrar notificación después de 10 segundos
setTimeout(() => {
    const chatbot = document.querySelector('.chatbot-notification');
    if (chatbot) chatbot.style.display = 'block';
}, 10000);