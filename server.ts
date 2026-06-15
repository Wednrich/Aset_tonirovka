import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON requests
  app.use(express.json());

  // API Endpoint: Submit Lead to Telegram Bot API
  app.post("/api/submit-lead", async (req, res) => {
    try {
      const { name, phone, carBrand, carModel, carYear, bodyType, service, comment } = req.body;

      if (!name || !phone || !carBrand || !carModel || !carYear || !bodyType || !service) {
        res.status(400).json({ 
          success: false, 
          error: "Missing required fields matching reservation schema." 
        });
        return;
      }

      // Generate localized date in Arkalyk timezone / current system time
      const submissionDate = new Date().toLocaleString("ru-RU", { 
        timeZone: "Asia/Almaty",
        dateStyle: "medium",
        timeStyle: "short"
      });

      // Construct Telegram Rich Content message (HTML style)
      const telegramMessage = [
        `📥 <b>Новая заявка - ASET ТОНИРОВКА</b>`,
        `⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯`,
        `👤 <b>Имя:</b> ${name}`,
        `📞 <b>Телефон:</b> <code>${phone}</code>`,
        `🚗 <b>Марка:</b> ${carBrand}`,
        `🚙 <b>Модель:</b> ${carModel}`,
        `📅 <b>Год:</b> ${carYear}`,
        `🚘 <b>Тип кузова:</b> ${bodyType}`,
        `🔧 <b>Услуга:</b> ${service}`,
        `💬 <b>Комментарий:</b> ${comment || "—"}`,
        `⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯`,
        `🕒 <b>Дата заявки:</b> ${submissionDate}`
      ].join("\n");

      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      let telegramSent = false;
      let telegramDebugLog = "";

      if (botToken && botToken !== "YOUR_TELEGRAM_BOT_TOKEN" && chatId && chatId !== "YOUR_TELEGRAM_CHAT_ID") {
        try {
          const telegramUrl = `https://api.telegram.org/bot${botToken}/sendMessage`;
          const response = await fetch(telegramUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: chatId,
              text: telegramMessage,
              parse_mode: "HTML",
            })
          });

          if (response.ok) {
            telegramSent = true;
            telegramDebugLog = "Сообщение успешно доставлено в Telegram Bot API.";
          } else {
            const errData = await response.json();
            telegramDebugLog = `Ошибка ответа Telegram: ${JSON.stringify(errData)}`;
          }
        } catch (tgError: any) {
          telegramDebugLog = `Исключение при запросе в Telegram: ${tgError.message}`;
        }
      } else {
        telegramDebugLog = "Telegram Bot не настроен в .env (не указан TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID). Запись симулирована и выведена в логи сервера.";
      }

      // Output to server logs for debugging & proof of functionality
      console.log("=== НОВАЯ ЗАЯВКА ===");
      console.log(telegramMessage);
      console.log("Лог интеграции:", telegramDebugLog);
      console.log("====================");

      res.status(200).json({
        success: true,
        message: "Lead processed successfully",
        telegramSent,
        telegramDebugLog,
        previewMessage: telegramMessage
      });
    } catch (error: any) {
      console.error("Lead submission exception:", error);
      res.status(500).json({ 
        success: false, 
        error: "Internal Server Error during lead handling.",
        details: error.message 
      });
    }
  });

  // Vite integration middleware depending on environment
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server fully operational on port ${PORT}`);
  });
}

startServer();
