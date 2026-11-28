const colors = ["#1e3a8a", "#7f1d1d", "#14532d", "#581c87", "#9a3412", "#134e4a", "#831843", "#374151"];

export const makeCover = (title, author, i) => {
    const color = colors[i % colors.length];
    const words = title.split(" ");
    let lines = [];
    let current = "";
    words.forEach((w) => {
        if ((current + " " + w).trim().length > 14) {
            lines.push(current.trim());
            current = w;
        } else {
            current = current + " " + w;
        }
    });
    lines.push(current.trim());
    const text = lines
        .map((l, idx) => `<text x="150" y="${150 + idx * 34}" font-size="28" font-family="Georgia, serif" fill="white" text-anchor="middle">${l}</text>`)
        .join("");
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400"><rect width="300" height="400" fill="${color}"/><rect x="15" y="15" width="270" height="370" fill="none" stroke="white" stroke-width="2"/>${text}<text x="150" y="360" font-size="16" font-family="Georgia, serif" fill="white" text-anchor="middle">${author}</text></svg>`;
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
};

const list = [
    ["The Great Gatsby", "F. Scott Fitzgerald", 12.99],
    ["To Kill a Mockingbird", "Harper Lee", 14.5],
    ["1984", "George Orwell", 11.99],
    ["Pride and Prejudice", "Jane Austen", 9.99],
    ["The Hobbit", "J.R.R. Tolkien", 15.75],
    ["Moby Dick", "Herman Melville", 13.25],
    ["The Alchemist", "Paulo Coelho", 10.5],
    ["Brave New World", "Aldous Huxley", 12.0],
    ["The Catcher in the Rye", "J.D. Salinger", 11.25],
    ["Crime and Punishment", "Fyodor Dostoevsky", 16.99],
    ["The Little Prince", "Antoine de Saint-Exupery", 8.99],
    ["Animal Farm", "George Orwell", 7.99],
    ["Jane Eyre", "Charlotte Bronte", 10.99],
    ["Frankenstein", "Mary Shelley", 9.5],
    ["The Odyssey", "Homer", 14.0],
    ["Don Quixote", "Miguel de Cervantes", 17.5],
];

const localBooks = list.map(([title, author, price], i) => ({
    id: i + 1,
    title,
    author,
    price,
    image: makeCover(title, author, i),
}));

export default localBooks;
