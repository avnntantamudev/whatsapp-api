const wppconnect = require('@wppconnect-team/wppconnect');
const express = require('express');

const app = express();
app.use(express.json());

let client = null;

// Cria a sessão do WhatsApp
wppconnect.create({
    session: 'sgme',
    puppeteerOptions: { headless: false } // para aparecer o QR code
})
    .then((cli) => {
        client = cli;
        console.log("✅ WhatsApp conectado");
    })
    .catch((error) => console.log("❌ Erro ao conectar WhatsApp:", error));


// Rota para enviar mensagem 
app.post('/enviar', async (req, res) => {

    if (!client) return res.json({ status: "erro", mensagem: "WhatsApp não conectado" });

    const numero = req.body.numero;
    const mensagem = req.body.mensagem;

    try {
        await client.sendText(numero, mensagem);
        res.json({ status: "enviado" });
    } catch (e) {
        res.json({ status: "erro", erro: e.message });
    }

});


// Rota para listar todos os grupos http://localhost:3000/grupos
app.get('/grupos', async (req, res) => {

    if (!client) return res.json({ status: "erro", mensagem: "WhatsApp não conectado" });

    try {
        const grupos = await client.getAllGroups();
        const lista = grupos.map(g => ({ nome: g.name, id: g.id }));
        res.json(lista);
    } catch (e) {
        res.json({ status: "erro", erro: e.message });
    }

});


app.listen(3000, () => {
    console.log("🚀 API WhatsApp rodando na porta 3000");
});