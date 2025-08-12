const { createWorker } = require('tesseract.js');

const worker =  createWorker('eng');

(async () => {
  const { data: { text } } = await worker.recognize('./download (19).jpeg');
  console.log(text);
  await worker.terminate();
})();