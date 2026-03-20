function process(text, shift) {
    let result = "";
    for (let ch of text) {
        if (ch >= 'a' && ch <= 'z') {
            result += String.fromCharCode((ch.charCodeAt(0) - 97 + shift + 26) % 26 + 97);
        } else if (ch >= 'A' && ch <= 'Z') {
            result += String.fromCharCode((ch.charCodeAt(0) - 65 + shift + 26) % 26 + 65);
        } else {
            result += ch;
        }
    }
    return result;
}

function encrypt() {
    let text = document.getElementById("text").value;
    let shift = parseInt(document.getElementById("shift").value);

    if (isNaN(shift)) {
        alert("Enter a valid shift value");
        return;
    }

    document.getElementById("result").innerText = process(text, shift);
}

function decrypt() {
    let text = document.getElementById("text").value;
    let shift = parseInt(document.getElementById("shift").value);

    document.getElementById("result").innerText = process(text, -shift);
}

function copyText() {
    let result = document.getElementById("result").innerText;
    navigator.clipboard.writeText(result);
    alert("Copied to clipboard");
}