const functions = require("firebase-functions");
const admin = require("firebase-admin");
const cors = require('cors')({ origin: true });

admin.initializeApp();

exports.webhook_kount = functions.https.onRequest((req, res) => {
    cors(req, res, async () => {
        const webhookData = req.body;

        const fechaHora = new Date().toISOString(); // Formato ISO 8601
        webhookData.fecha_hora = fechaHora;
        console.log("requestRecibido: " + JSON.stringify(webhookData));

        try {
            // Guarda el body recibido en Firebase
            const ref = await admin.database().ref("webhooks_digital").push(webhookData);
            console.log("Webhook guardado correctamente con ID:", ref.key);
            // Extrae el valor de "AUTO" del campo "response" de forma segura
            const autoValue = webhookData.response?.AUTO || "Valor_no_encontrado";
            // Devuelve el JSON con el valor de "AUTO" y un status 200
            res.status(200).json({ AUTO: autoValue });
        } catch (error) {

            console.error("Error al guardar el webhook:", error);
            res.status(500).send("Error al procesar la solicitud");

        }
    });
});