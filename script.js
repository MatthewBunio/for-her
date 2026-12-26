
let player;
let playerReady = false;


// Load YouTube video

function onYouTubeIframeAPIReady() {

    player = new YT.Player('player', {

        height: '200',
        width: '200',

        videoId: 'bCW15UFuocE',

        playerVars: {
            playsinline: 1,
            controls: 1
        },

        events: {

            onReady: function() {
                playerReady = true;
                console.log("Music player ready!");
            },

            onError: function(event) {
                console.log("YouTube error:", event.data);
            }

        }

    });

}


// Typing animation

function typeLine(text, speed = 45) {

    return new Promise(resolve => {

        const messages = document.getElementById("messages");

        const terminalContent = messages.parentElement;

        const line = document.createElement("div");

        line.className = "line";

        messages.appendChild(line);

        let i = 0;

        function type() {

            if (i < text.length) {

                line.textContent += text.charAt(i);

                i++;

                // Automatically scroll as text appears

                terminalContent.scrollTop =
                    terminalContent.scrollHeight;

                setTimeout(type, speed);

            } else {

                resolve();

            }

        }

        type();

    });

}


// Start the surprise

async function startSurprise() {

    if (!playerReady) {

        alert("The music is still loading. Try again in a moment!");

        return;

    }

    // Start music

    player.playVideo();

    // Hide opening screen

    document.getElementById("opening").style.display = "none";

    // Show terminal

    document.getElementById("terminal").style.display = "block";


    // Opening

    await typeLine("> Initializing feelings...");

    await new Promise(resolve => setTimeout(resolve, 1800));

    await typeLine("> Loading memories...");

    await new Promise(resolve => setTimeout(resolve, 1800));

    await typeLine("> Searching for My Love...");

    await new Promise(resolve => setTimeout(resolve, 2500));

    await typeLine("> Someone was found. ❤️");

    await new Promise(resolve => setTimeout(resolve, 2500));

    await typeLine("> Preparing a message for you...");

    await new Promise(resolve => setTimeout(resolve, 3000));


    // Reason 1

    await typeLine("");

    await typeLine("> Reason #001: Your determination.");

    await new Promise(resolve => setTimeout(resolve, 1200));

    await typeLine("I love how hardworking you are.");

    await new Promise(resolve => setTimeout(resolve, 1500));

    await typeLine("I love watching you put your heart");

    await typeLine("into the things that matter to you.");

    await new Promise(resolve => setTimeout(resolve, 1800));

    await typeLine("I hope you know how proud I am of you.");

    await new Promise(resolve => setTimeout(resolve, 3500));


    // Reason 2

    await typeLine("");

    await typeLine("> Reason #002: The way you love me.");

    await new Promise(resolve => setTimeout(resolve, 1500));

    await typeLine("You make me feel loved in ways");

    await typeLine("I can't always put into words.");

    await new Promise(resolve => setTimeout(resolve, 1800));

    await typeLine("I never have to wonder how you feel");

    await typeLine("about me, and that means more");

    await typeLine("than you'll ever know.");

    await new Promise(resolve => setTimeout(resolve, 3500));


    // Reason 3

    await typeLine("");

    await typeLine("> Reason #003:You're my favourite person.");

    await new Promise(resolve => setTimeout(resolve, 1500));

    await typeLine("No matter what we're doing,");

    await typeLine("where we are, or what's going on...");

    await new Promise(resolve => setTimeout(resolve, 1800));

    await typeLine("there's nobody else I'd rather");

    await typeLine("spend my time with.");

    await new Promise(resolve => setTimeout(resolve, 1800));

    await typeLine("You're my favourite person,");

    await typeLine("and I hope you never forget that.");

    await new Promise(resolve => setTimeout(resolve, 3500));


    // Final message

    await typeLine("");

    await typeLine("> One last thing...");

    await new Promise(resolve => setTimeout(resolve, 1500));

    await typeLine("I loved having you as my friend.");

    await typeLine("But getting to love you like this");

    await typeLine("is something I'll never take for granted.");

    await new Promise(resolve => setTimeout(resolve, 2500));

    await typeLine("");

    await typeLine("> I love you Tati. ❤️");

}
