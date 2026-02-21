function getElementWidth(content, padding, border) {
    const nContent = Number.parseFloat(content);
    const nPadding = Number.parseFloat(padding);
    const nBorder = Number.parseFloat(border);
    return nContent + nPadding * 2 + nBorder * 2;
}

console.log(getElementWidth("50px", "8px", "4px")); // 74
console.log(getElementWidth("60px", "12px", "8.5px")); // 101
console.log(getElementWidth("200px", "0px", "0px")); // 200
