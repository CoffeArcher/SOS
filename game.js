const storyElement = document.getElementById('story');
const choicesElement = document.getElementById('choices');

const gameData = {
    start: {
        text: "Du vaknar upp i ett krossat skepp på en okänd planet. Vad gör du?",
        choices: [
            { text: "Utforska området", next: "explore" },
            { text: "Försök kontakta basen", next: "contact" }
        ]
    },
    explore: {
        text: "Du hittar konstiga spår i sanden och ett glittrande objekt.",
        choices: [
            { text: "Följ spåren", next: "tracks" },
            { text: "Plocka upp objektet", next: "artifact" }
        ]
    },
    contact: {
        text: "Kommunikationen är död. Du hör ett ljud utanför skeppet.",
        choices: [
            { text: "Gå ut och undersök", next: "outside" },
            { text: "Stanna kvar och barrikadera", next: "barricade" }
        ]
    },
    tracks: {
        text: "Spåren leder till en främmande struktur. Du går in och möts av en varelse.",
        choices: [
            { text: "Försök kommunicera", next: "communicate" },
            { text: "Spring därifrån", next: "runaway" }
        ]
    },
    artifact: {
        text: "Objektet börjar lysa och visar en karta över planeten.",
        choices: [
            { text: "Följ kartan", next: "map" },
            { text: "Försök aktivera en signal", next: "signal" }
        ]
    },
    outside: {
        text: "Du ser en grupp varelser närma sig. De verkar nyfikna.",
        choices: [
            { text: "Hälsa dem", next: "greet" },
            { text: "Göm dig", next: "hide" }
        ]
    },
    barricade: {
        text: "Du barrikaderar dörren. Något försöker ta sig in.",
        choices: [
            { text: "Försvara dig", next: "defend" },
            { text: "Fly genom bakluckan", next: "escape" }
        ]
    },
    communicate: {
        text: "Varelsen förstår dig och erbjuder hjälp. Du räddas.",
        choices: []
    },
    runaway: {
        text: "Du springer vilse och förlorar medvetandet. Spelet är slut.",
        choices: []
    },
    map: {
        text: "Kartan leder dig till en gammal bas där du kan skicka nödsignal.",
        choices: []
    },
    signal: {
        text: "Signalen skickas. Du blir räddad efter några timmar.",
        choices: []
    },
    greet: {
        text: "Varelserna är vänliga och hjälper dig reparera skeppet.",
        choices: []
    },
    hide: {
        text: "Du gömmer dig men blir upptäckt. De är inte fientliga.",
        choices: []
    },
    defend: {
        text: "Du lyckas hålla dem ute tills hjälp anländer.",
        choices: []
    },
    escape: {
        text: "Du flyr genom bakluckan och hittar en säker plats.",
        choices: []
    }
};

let currentScene = 'start';

function showScene(sceneKey) {
    const scene = gameData[sceneKey];
    currentScene = sceneKey;
    storyElement.textContent = scene.text;
    choicesElement.innerHTML = '';
    scene.choices.forEach(choice => {
        const button = document.createElement('button');
        button.textContent = choice.text;
        button.onclick = () => showScene(choice.next);
        choicesElement.appendChild(button);
    });
}

showScene(currentScene);
