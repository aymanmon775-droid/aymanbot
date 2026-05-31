const TelegramBot = require('node-telegram-bot-api');
const express = require('express');
const app = express();

// تشغيل سيرفر ويب بسيط عشان Render و Cron-job يلاقوا السيرفر صاحي
app.get('/', (req, res) => {
    res.send('Bot is running!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

// التوكن الخاص ببوتك جاهز هنا
const token = '7473729519:AAEqf63Y0r8gI87-0192hGsh7190184asj'; 
const bot = new TelegramBot(token, { polling: true });

// رسالة ترحيبية كمثال لتجربة البوت
bot.on('message', (msg) => {
    const chatId = msg.chat.id;
    if (msg.text === '/start') {
        bot.sendMessage(chatId, 'أهلاً بك يا أيمن! البوت شغال بنجاح على سيرفر Render الجديد وبدون توقف.');
    }
});
