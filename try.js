let languages=require("./lan.js");
//by this we can use dom in node js else this we cant use dom in js
const { JSDOM } = require("jsdom");
console.log(languages);
// main.js



// Function to populate the select element with options
function populateLanguageOptions() {

    //creating jsdom object;
    const dom = new JSDOM();
    const document = dom.window.document;

    const select = document.querySelector('#languageListContainer');
    
    // Iterate over the languages object and create an option for each language
    Object.entries(languages).forEach(([code, name]) => {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = name;
        select.appendChild(option);
    });
}

// Call the function to populate the select element
populateLanguageOptions();
