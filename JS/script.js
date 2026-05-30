let numbers = [15, 42, 7, 88, 31, 65, 99, 23];

let divisions = 0;
let comparisons = 0;

const arrayView = document.getElementById("arrayView");
const process = document.getElementById("process");

renderArray();

function renderArray() {

    arrayView.innerHTML = "";

    numbers.forEach(num => {

        const box = document.createElement("div");
        box.classList.add("number-box");
        box.textContent = num;

        arrayView.appendChild(box);

    });

}

function addNumber() {

    const input = document.getElementById("numberInput");

    const value = Number(input.value);

    if (!isNaN(value)) {

        numbers.push(value);

        renderArray();

        input.value = "";
    }

}

function generateRandomArray() {

    numbers = [];

    for (let i = 0; i < 12; i++) {

        numbers.push(
            Math.floor(Math.random() * 100)
        );

    }

    renderArray();

}

function log(message) {

    const div = document.createElement("div");

    div.classList.add("log");

    div.textContent = message;

    process.appendChild(div);

}

function findMaxDivideConquer(arr, left, right) {

    if (left === right) {

        log(
            `Caso base -> [${arr[left]}]`
        );

        return arr[left];
    }

    divisions++;

    const mid =
        Math.floor((left + right) / 2);

    log(
        `Dividiendo: [${arr.slice(left, right + 1)}]
         -> izquierda(${left}-${mid})
         derecha(${mid + 1}-${right})`
    );

    const leftMax =
        findMaxDivideConquer(
            arr,
            left,
            mid
        );

    const rightMax =
        findMaxDivideConquer(
            arr,
            mid + 1,
            right
        );

    comparisons++;

    const max =
        Math.max(leftMax, rightMax);

    log(
        `Comparando ${leftMax} vs ${rightMax}
         => Máximo: ${max}`
    );

    return max;
}

function findMaximum() {

    if (numbers.length === 0) return;

    process.innerHTML = "";

    divisions = 0;
    comparisons = 0;

    const maximum =
        findMaxDivideConquer(
            numbers,
            0,
            numbers.length - 1
        );

    document.getElementById("result")
        .innerHTML =
        `🏆 Máximo encontrado: ${maximum}`;

    document.getElementById("divisions")
        .textContent = divisions;

    document.getElementById("comparisons")
        .textContent = comparisons;

    document
        .querySelectorAll(".number-box")
        .forEach(box => {

            if (
                Number(box.textContent)
                === maximum
            ) {
                box.classList.add(
                    "max-found"
                );
            } else {
                box.classList.remove(
                    "max-found"
                );
            }

        });

}