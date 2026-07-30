// Inventory (Anbar) modulu
function checkStock(productId) {
  console.log(`📦 Anbar yoxlanılır: məhsul #${productId}`);
  return true; // mövcuddur
}

// Payment (Ödəniş) modulu
function processPayment(amount) {
  console.log(`💳 ${amount} AZN ödəniş edilir...`);
  return true; // uğurlu
}

// Shipping (Çatdırılma) modulu
function scheduleDelivery(address) {
  console.log(`🚚 Çatdırılma planlaşdırılır: ${address}`);
}

// Notification (Bildiriş) modulu
function sendConfirmation(email) {
  console.log(`📧 Təsdiq email-i göndərilir: ${email}`);
}

function placeOrder(productId, amount, address, email) {
  if (!checkStock(productId)) {
    throw new Error("There is no any item in store");
  }
  const isPaymentProcesed = processPayment(amount);
  if (!isPaymentProcesed) {
    throw new Error("Payment didn't completed successfuly!");
  }

  scheduleDelivery(address);
  sendConfirmation(email);
}

// Media file facade

function loadFile(filename) {
  console.log(`📁 Fayl yüklənir: ${filename}`);
  if (!filename) return null; // fayl adı yoxdursa
  return { name: filename, size: 1024 };
}

function detectCodec(file) {
  console.log(`🔍 Codec müəyyən edilir: ${file.name}`);
  const supportedFormats = ["mp4", "mp3", "avi"];
  const extension = file.name.split(".").pop();
  return supportedFormats.includes(extension) ? extension : null;
}

function bufferFile(file) {
  console.log(`⏳ Buferə alınır: ${file.name}`);
  return true;
}

function startPlayback(file, codec) {
  console.log(`▶️ Oxudulur: ${file.name} (${codec} formatında)`);
}

function playMedia(filename) {
  const file = loadFile(filename);
  if (!file) {
    throw new Error("Filename should give");
  }
  const detectedCodec = detectCodec(file);
  if(!detectedCodec){
    console.log("This is unsupported file format!")
    return
  }
  bufferFile(file);
  startPlayback(file, detectedCodec);
}
