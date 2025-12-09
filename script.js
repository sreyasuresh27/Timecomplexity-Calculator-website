function calculateComplexity() {
    let code = document.getElementById("codeInput").value;
    let result = document.getElementById("result");
    document.body.classList.remove("shake");
    document.getElementById("progressBar").style.display = "none";

    let loopCount = (code.match(/for|while/g) || []).length;
    let recursionCount = (code.match(/return .*?\(/g) || []).length;

    let msg = "";

    // O(1)
    if (loopCount === 0 && recursionCount === 0) {
        msg = "🟢 O(1) – Ultra speed! Faster than student running home on last exam day 😎";
        fireConfetti();
        speak(msg);
    }
    // O(n)
    else if (loopCount === 1) {
        msg = "🟡 O(n) – Slow growth like your CPU opening Chrome with 20 tabs.";
        showProgress();
        speak(msg);
    }
    // O(n²)
    else if (loopCount === 2) {
        msg = "🟠 O(n²) – Nested loops gossiping all day. CPU tired but still alive 😂";
        speak(msg);
    }
    // O(n³)
    else if (loopCount >= 3) {
        msg = "🔴 O(n³) – BRUHH 💀 Your PC just became a spaceship.";
        boom();
        shakeScreen();
        speak(msg);
    }

    if (recursionCount > 0) {
        msg += "<br>🌀 Recursion detected – Either O(n log n)… or infinite loop if you forgot base case 😭";
        speak("Recursion detected. Prepare for pain!");
    }

    result.innerHTML = msg;
}

// 🎉 CONFETTI
function fireConfetti() {
    confetti({
        particleCount: 250,
        spread: 90,
        origin: { y: 0.6 }
    });
}

// 💥 BOOM sound
function boom() {
    document.getElementById("boomSound").play();
}

// 😭 Screen shake
function shakeScreen() {
    document.body.classList.add("shake");
    setTimeout(() => document.body.classList.remove("shake"), 600);
}

// 🔊 Funny Text-to-Speech
function speak(text) {
    let speech = new SpeechSynthesisUtterance(text);
    speech.pitch = 1.1;
    speech.rate = 1;
    speech.volume = 1;
    speechSynthesis.speak(speech);
}

// ⏳ CPU Loading progress bar
function showProgress() {
    let bar = document.getElementById("progressBar");
    let fill = document.getElementById("progressFill");
    bar.style.display = "block";
    fill.style.width = "0%";
    setTimeout(() => (fill.style.width = "100%"), 100);
}

// Pre-written code examples
function loadExample(type) {
    const examples = {
        even: `function evenOdd(n){ if(n % 2 == 0) return "even"; return "odd"; }`,
        max: `for(i=0;i<n;i++){ sum += arr[i]; }`,
        binary: `while(l <= r){ mid = (l+r)/2; }`,
        merge: `function mergeSort(arr){ if(arr.length<=1) return arr; mid=Math.floor(arr.length/2); mergeSort(arr.slice(0,mid)); mergeSort(arr.slice(mid)); }`,
        bubble: `for(i=0;i<n;i++){ for(j=0;j<n;j++){ } }`,
        three: `for(i=0;i<n;i++){ for(j=i+1;j<n;j++){ for(k=j+1;k<n;k++){ } } }`
    };
    document.getElementById("codeInput").value = examples[type];
}

