addEventListener("DOMContentLoaded", () => {
    const info = document.getElementById("info");
    const btn = document.getElementById("btn");


    function addInfo(condition, temperature, tMin, tMax) {
        // Affichage Condition
        const conditionElement = document.createElement("p");
        conditionElement.textContent = condition;

        info.append(conditionElement);
        // Affichage Temp
        const tempElement = document.createElement("p");
        tempElement.textContent = `maintenant : ${temperature}°`;

        info.append(tempElement);
        // Affichage Min Max
        const minMax = document.createElement("div");

        const minElement = document.createElement("p");
        minElement.textContent = `minimum : ${tMin}°`;

        const maxElement = document.createElement("p");
        maxElement.textContent = `maximum : ${tMax}°`;

        minMax.append(minElement);
        minMax.append(maxElement);
        info.append(minMax);
        // Couleur Bouton (consigne lu jusqu'au bout...)
        bouton();
    }
    // Fonction pour le bouton
    function bouton() {
        btn.classList.add("button__cardMeteo");
    }
    // Fonction pour récupérer la météo
    async function getMeteo() {
        try {
            const response = await fetch("https://prevision-meteo.ch/services/json/toulouse");
            const data = await response.json();
            const condition = data.current_condition.condition;
            const temperature = data.current_condition.tmp;
            const tMin = data.fcst_day_0.tmin;
            const tMax = data.fcst_day_0.tmax;
            addInfo(condition, temperature, tMin, tMax);
        } catch (error) {
            console.error(error);
        }
    }
    // Evenement mousedown pour le bouton
    btn.addEventListener("mousedown", () => {
        btn.classList.add("button__cardMeteo--active");
    })
    // Evenement mouseup partout ailleurs
    addEventListener("mouseup", () => {
        btn.classList.remove("button__cardMeteo--active");
    })
    // Evenement click sur le bouton
    btn.addEventListener("click", getMeteo);
})