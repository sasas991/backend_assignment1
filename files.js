const fs=require('fs');
fs.writeFileSync('practice.txt', 'First line\nSecond line\n');

let content=fs.readFileSync('practice.txt', 'utf8');
console.log('Initial content:');
console.log(content);

fs.appendFileSync('practice.txt', 'Third line\n');

content = fs.readFileSync('practice.txt', 'utf8');
console.log('Updated content:');
console.log(content);

const lines = content.split('\n');
const nonEmptyLines = lines.filter(line => line.trim() !== '');
console.log('Number of non-empty lines:', nonEmptyLines.length);

try {
    fs.readFileSync('missing.txt', 'utf8');
} catch (error) {
    console.log('Error code:', error.code);
}
