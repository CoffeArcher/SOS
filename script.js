const chapters = [
    {
        text: "Du vaknar i ett krossat skepp. Metall gnistrar runt dig. En främmande planet breder ut sig utanför.",
        choices: [
            { text: "Gå ut ur skeppet", next: 1 },
            { text: "Sök igenom skeppet", next: 2 }
        ]
    },
    {
        text: "Du kliver ut i ett öde landskap. Himlen är lila, marken glöder svagt. Du hör ett avlägset vrål.",
        choices: [
            { text: "Följ ljudet", next: 3 },
            { text: "Gå mot bergen", next: 4 }
        ]
    },
    {
        text: "Du hittar en laserpistol i ett skåp. Du lägger den i din inventarie.",
        item: "Laserpistol",
        choices: [
            { text: "Gå ut ur skeppet", next: 1 }
        ]
    },
    {
        text: "Du närmar dig ett monster med tentakler. Den stirrar på dig.",
        choices: [
            { text: "Använd laserpistol", next: 5, requires: "Laserpistol" },
            { text: "Spring därifrån", next: 6 }
        ]
    },
    {
        text: "Du når bergen. En grotta syns i fjärran.",
        choices: [
            { text: "Gå in i grottan", next: 7 },
            { text: "Sök efter föremål", next: 8 }
        ]
    },
    {
        text: "Du besegrar monstret med laserpistolen. Du hittar ett nyckelkort.",
        item: "Nyckelkort",
        choices: [
            { text: "Gå mot bergen", next: 4 }
        ]
    },
    {
        text: "Du springer och gömmer dig bakom ett stenblock. Monstret försvinner.",
        choices: [
            { text: "Gå mot bergen", next: 4 }
        ]
    },
    {
        text: "Grottan är mörk. Du ser en dörr med kortläsare.",
        choices: [
            { text: "Använd nyckelkort", next: 9, requires: "Nyckelkort" },
            { text: "Gå tillbaka", next: 4 }
        ]
    },
    {
        text: "Du hittar ett energicell bakom en sten.",
        item: "Energicell",
        choices: [
            { text: "Gå in i grottan", next: 7 }
        ]
    },
    {
        text: "Dörren öppnas. Du hittar ett kommunikationsrum. Du skickar ett SOS.",
        choices: [
            { text: "Vänta på svar", next: 10 }
        ]
    },
    {
        text: "Du får kontakt med en räddningspatrull. De är på väg!",
        choices: [
            { text: "Avsluta spelet", next: null }
        ]
    }
];

let currentChapter = 0;
let inventory = [];

function updateGame() {
    const chapter = chapters[currentChapter];
    document.getElementById("description").innerText = chapter.text;

    if (chapter.item && !inventory.includes(chapter.item)) {
        inventory.push(chapter.item);
    }

    document.getElementById("items").innerText = inventory.length ? inventory.join(", ") : "Inga";

    const choicesDiv = document.getElementById("choices");
    choicesDiv.innerHTML = "";

    chapter.choices.forEach(choice => {
        if (choice.requires && !inventory.includes(choice.requires)) return;

        const btn = document.createElement("button");
        btn.innerText = choice.text;
        btn.onclick = () => {
            if (choice.next !== null) {
                currentChapter = choice.next;
                updateGame();
            } else {
                document.getElementById("description").innerText = "Spelet är slut. Du har skickat ett SOS och räddningen är på väg!";
                document.getElementById("choices").innerHTML = "";
            }
        };
        choicesDiv.appendChild(btn);
    });
}

updateGame();
