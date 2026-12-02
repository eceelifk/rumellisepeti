
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const productsPath = path.join(__dirname, '../src/data/products.json');
const publicPath = path.join(__dirname, '../public');

const products = JSON.parse(fs.readFileSync(productsPath, 'utf-8'));

let errors = 0;

console.log('Verifying product images...');

products.forEach(product => {
    if (product.image) {
        const imagePath = path.join(publicPath, product.image);
        if (!fs.existsSync(imagePath)) {
            console.error(`[ERROR] Image not found for product "${product.name}" (${product.id}): ${product.image}`);
            errors++;
        } else {
            // console.log(`[OK] ${product.name}: ${product.image}`);
        }
    } else {
        console.warn(`[WARN] Product "${product.name}" (${product.id}) has no image.`);
    }
});

if (errors === 0) {
    console.log('All product images verified successfully!');
} else {
    console.error(`Found ${errors} missing images.`);
    process.exit(1);
}
