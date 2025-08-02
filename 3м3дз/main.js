const root = document.createElement("root");
root.setAttribute('class', 'root')
const btn = document.createElement("button");
const btnDefault = document.createElement('button');
btnDefault.textContent = 'Сбросить';
btn.textContent = 'Сгенирировать';
const text = document.createElement("h2");
text.textContent = '#FFFFFF'
root.appendChild(btn);
root.appendChild(btnDefault);
root.appendChild(text);
document.body.append(root);
const defaultC = '#ffffff'.toUpperCase();
text.style.color = defaultC

const generatorColor = () => {
    const randomColor = `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0')}`;
    text.textContent = randomColor;
    text.style.color = randomColor;
};
const defaultColor = () => {
    text.textContent = defaultC;
    text.style.color = defaultC;
};

btnDefault.addEventListener('click', defaultColor)

btn.addEventListener('click', generatorColor);

document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        generatorColor();
    }
});


document.addEventListener('keydown', (event) => {
    if (event.key === 'Shift') {
        defaultColor()
    }
});
