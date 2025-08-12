import jsPDF from 'jspdf';
const selectBtn = document.querySelector("#selectBtn");
const generateBtn = document.querySelector("#generate");
const previewArea = document.querySelector("#previewArea");
const ans=document.querySelector(".ans");
let selectedFile;
const pdf=document.querySelector("#pdf");
const go=document.querySelector(".go");
const input=document.querySelector("#myTextarea");
const ai=document.querySelector(".ai");
const para=document.querySelector(".para");
const select= document.querySelector('#new');

const languages = {
  afr: "Afrikaans",
  amh: "Amharic",
  ara: "Arabic",
  asm: "Assamese",
  aze: "Azerbaijani",
  aze_cyrl: "Azerbaijani - Cyrilic",
  bel: "Belarusian",
  ben: "Bengali",
  bod: "Tibetan",
  bos: "Bosnian",
  bre: "Breton",
  bul: "Bulgarian",
  cat: "Catalan; Valencian",
  ceb: "Cebuano",
  ces: "Czech",
  chi_sim: "Chinese - Simplified",
  chi_tra: "Chinese - Traditional",
  chr: "Cherokee",
  cos: "Corsican",
  cym: "Welsh",
  dan: "Danish",
  dan_frak: "Danish - Fraktur (contrib)",
  deu: "German",
  deu_frak: "German - Fraktur (contrib)",
  dzo: "Dzongkha",
  ell: "Greek, Modern (1453-)",
  eng: "English",
  enm: "English, Middle (1100-1500)",
  epo: "Esperanto",
  equ: "Math / equation detection module",
  est: "Estonian",
  eus: "Basque",
  fao: "Faroese",
  fas: "Persian",
  fil: "Filipino (old - Tagalog)",
  fin: "Finnish",
  fra: "French",
  frk: "German - Fraktur",
  frm: "French, Middle (ca.1400-1600)",
  fry: "Western Frisian",
  gla: "Scottish Gaelic",
  gle: "Irish",
  glg: "Galician",
  grc: "Greek, Ancient (to 1453) (contrib)",
  guj: "Gujarati",
  hat: "Haitian; Haitian Creole",
  heb: "Hebrew",
  hin: "Hindi",
  hrv: "Croatian",
  hun: "Hungarian",
  hye: "Armenian",
  iku: "Inuktitut",
  ind: "Indonesian",
  isl: "Icelandic",
  ita: "Italian",
  ita_old: "Italian - Old",
  jav: "Javanese",
  jpn: "Japanese",
  kan: "Kannada",
  kat: "Georgian",
  kat_old: "Georgian - Old",
  kaz: "Kazakh",
  khm: "Central Khmer",
  kir: "Kirghiz; Kyrgyz",
  kmr: "Kurmanji (Kurdish - Latin Script)",
  kor: "Korean",
  kor_vert: "Korean (vertical)",
  kur: "Kurdish (Arabic Script)",
  lao: "Lao",
  lat: "Latin",
  lav: "Latvian",
  lit: "Lithuanian",
  ltz: "Luembourgish",
  mal: "Malayalam",
  mar: "Marathi",
  mkd: "Macedonian",
  mlt: "Maltese",
  mon: "Mongolian",
  mri: "Maori",
  msa: "Malay",
  mya: "Burmese",
  nep: "Nepali",
  nld: "Dutch; Flemish",
  nor: "Norwegian",
  oci: "Occitan (post 1500)",
  ori: "Oriya",
  osd: "Orientation and script detection module",
  pan: "Panjabi; Punjabi",
  pol: "Polish",
  por: "Portuguese",
  pus: "Pushto; Pashto",
  que: "Quechua",
  ron: "Romanian; Moldavian; Moldovan",
  rus: "Russian",
  san: "Sanskrit",
  sin: "Sinhala; Sinhalese",
  slk: "Slovak",
  slk_frak: "Slovak - Fraktur (contrib)",
  slv: "Slovenian",
  snd: "Sindhi",
  spa: "Spanish; Castilian",
  spa_old: "Spanish; Castilian - Old",
  sqi: "Albanian",
  srp: "Serbian",
  srp_latn: "Serbian - Latin",
  sun: "Sundanese",
  swa: "Swahili",
  swe: "Swedish",
  syr: "Syriac",
  tam: "Tamil",
  tat: "Tatar",
  tel: "Telugu",
  tgk: "Tajik",
  tgl: "Tagalog (new - Filipino)",
  tha: "Thai",
  tir: "Tigrinya",
  ton: "Tonga",
  tur: "Turkish",
  uig: "Uighur; Uyghur",
  ukr: "Ukrainian",
  urd: "Urdu",
  uzb: "Uzbek",
  uzb_cyrl: "Uzbek - Cyrilic",
  vie: "Vietnamese",
  yid: "Yiddish",
  yor: "Yoruba"
};

select.addEventListener('change', function() {
  // Retrieve the selected language code
  const selectedLanguageCode = select.value;
  
  // Log the selected language code to the console
  console.log(selectedLanguageCode);
});

Object.entries(languages).forEach(([code, name]) => {
  const option = document.createElement('option');
  option.value = code;
  option.textContent = name;
  if (code === 'eng') {
      option.selected = true;
      // Move the English option to the top of the select element
      select.insertBefore(option, select.firstChild);
  } else {
      // Append other language options normally
      select.appendChild(option);
  }

});



//click go button of chatbot
go.addEventListener("click",chatbot);

function chatbot(){
    const not=input.value;
    console.log(not);
    run2(not);
    
    

}


//click listen for button select
selectBtn.addEventListener("click", openFileDialog);

function openFileDialog() {
    var input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';

    input.click();

    input.addEventListener('change', function () {
        selectedFile = input.files[0];
        previewImage(selectedFile);
    });
}
//lets preview the image
function previewImage(imageFile) {
    const reader = new FileReader();

    reader.onload = function (e) {
        const img = new Image();
        img.width = 300;
        img.height = 400;
        img.src = e.target.result;
        img.classList.add("img-fluid");
        previewArea.innerHTML = '';
        previewArea.appendChild(img);
    }

    reader.readAsDataURL(imageFile);
}
//click the generte button 
generateBtn.addEventListener("click", () => {
    if (!selectedFile) {
        console.error('No file selected.');
        return;
    }
    ans.style.fontSize = '40px'
    ans.innerHTML="Please wait..... :)";
    extractTextFromImage(selectedFile);

});

//here tesseract extraction happen

async function extractTextFromImage(imageFile) {
    try {
        Tesseract.recognize(
            imageFile,
            select.value,
            { logger: m => console.log(m) }
        ).then(({ data: { text } }) => {
           // console.log('Extracted Text:', text);
            // Call the function to process the extracted text
            ans.innerHTML="Text is extracted...";
            processExtractedText(text);
            
        });

        function processExtractedText(extractedText) {
            // Placeholder function for processing the extracted text
            console.log('Processing Extracted Text:', extractedText);
             run(extractedText);
        }

    } catch (error) {
        console.error('Error extracting text:', error);
    }
}

// function generatePDF() {
//     // Create a new jsPDF instance
//     const doc = new jsPDF();
  
//     // Get the text from the div with class "myDiv"
//     const text = document.querySelector(".myDiv").textContent;
  
//     // Add the text to the PDF
//     doc.text(text, 10, 10); // (text, x, y)
  
//     // Save the PDF
//     doc.save('generated.pdf');
// }
  

// pdf.addEventListener("click",generatePDF());
//this help use to see the ans comong from gemini ai
function showit(output){
        // Replace asterisks (*) with an empty string to remove them
        let formattedText = output.replace(/\*/g, '');
    
        // Add a new line before "polic stop"
        formattedText = formattedText.replace(/polic stop/gi, '\nPOLICE STOP');
    
    
    ans.innerHTML=formattedText;
    const doc = new jsPDF();
  
    // Get the text from the div with class "myDiv"
    //const text = document.querySelector(".myDiv").textContent;
  
    // Add the text to the PDF
    doc.text(formattedText, 10, 10); // (text, x, y)
  
    // Save the PDF
    doc.save('generated.pdf');
    
}
//print the loaded text form tessearact

// function processExtractedText(extractedText) {
//     // Placeholder function for processing the extracted text
//     console.log('Processing Extracted Text:', extractedText);
// }
//
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Access your API key as an environment variable (see "Set up your API key" above)
const genAI = new GoogleGenerativeAI("AIzaSyAF3cp5upiX6WUcx9IdCw9APmEr4bEKIEw");

async function run(extractedText) {
    
    ans.innerHTML="Hello gemini here....";
  // For text-only input, use the gemini-pro model
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash"});

  const prompt = extractedText+" "+" **generte long notes per heading"


  const result = await model.generateContent(prompt);
  const response = await result.response;
  const text = response.text();
  ans.innerHTML="Your final text is ..";
  ans.style.fontSize = '10px'
  showit(text);
  console.log(text);
}
//chatbot code
// const { GoogleGenerativeAI } = require("@google/generative-ai");

// Access your API key as an environment variable (see "Set up your API key" above)
const genaAI = new GoogleGenerativeAI("AIzaSyAF3cp5upiX6WUcx9IdCw9APmEr4bEKIEw");

async function run2(not) {
  // For text-only input, use the gemini-pro model
  const model = genaAI.getGenerativeModel({ model: "gemini-2.5-flash"});

  const chat = model.startChat({
    history: [
      {
        role: "user",
        parts: [{ text: "hello" }],
      },
      {
        role: "model",
        parts: [{ text: "hello" }],
      },
    ],
    generationConfig: {

      maxOutputTokens: 1000,
    },
  });

  const msg = not;

  const result = await chat.sendMessage(msg);
  const response = await result.response;
  const text = response.text();
  console.log(text);
  //para.innerHTML=text;
  ai.innerHTML=text;

  
}

//run();

//run();


