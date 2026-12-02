/* 
import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const images = [
    // Kebaplar
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Adana_kebap_turco.JPG/800px-Adana_kebap_turco.JPG', dest: 'adana-kebap.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Urfa_kebab.jpg/800px-Urfa_kebab.jpg', dest: 'urfa-kebap.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Beyti_Kebab.jpg/800px-Beyti_Kebab.jpg', dest: 'beyti-sarma.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Iskender_kebap.jpg/800px-Iskender_kebap.jpg', dest: 'iskender-kebap.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Cop_shish.jpg/800px-Cop_shish.jpg', dest: 'cop-sis.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Alinazik.jpg/800px-Alinazik.jpg', dest: 'ali-nazik.jpg' },

    // Pideler & Lahmacun
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Ac%C4%B1l%C4%B1_Lahmacun.jpg/800px-Ac%C4%B1l%C4%B1_Lahmacun.jpg', dest: 'lahmacun.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Kiymali_Pide.jpg/800px-Kiymali_Pide.jpg', dest: 'kiymali-pide.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Pide_with_cheese.jpg/800px-Pide_with_cheese.jpg', dest: 'kasarli-pide.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Kusbasili_Pide.jpg/800px-Kusbasili_Pide.jpg', dest: 'kusbasili-pide.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Karisik_Pide.jpg/800px-Karisik_Pide.jpg', dest: 'karisik-pide.jpg' },

    // Tatlılar
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Künefe_from_Turkey.jpg/800px-Künefe_from_Turkey.jpg', dest: 'kunefe.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Baklava%281%29.png/800px-Baklava%281%29.png', dest: 'fistikli-baklava.png' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F%C4%B1r%C4%B1n_s%C3%BCtla%C3%A7_2024.jpg/800px-F%C4%B1r%C4%B1n_s%C3%BCtla%C3%A7_2024.jpg', dest: 'firin-sutlac.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Kazandibi.jpg/800px-Kazandibi.jpg', dest: 'kazandibi.jpg' },

    // Çorbalar
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Mercimek_%C3%A7orba.jpg/800px-Mercimek_%C3%A7orba.jpg', dest: 'mercimek-corbasi.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Ezogelin_soup.jpg/800px-Ezogelin_soup.jpg', dest: 'ezogelin-corbasi.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Kelle_Pa%C3%A7a.jpg/800px-Kelle_Pa%C3%A7a.jpg', dest: 'kelle-paca.jpg' },

    // İçecekler & Hero
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/90/Fresh_Ayran.jpg/800px-Fresh_Ayran.jpg', dest: 'ayran.jpg' },
    { url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/Salgam_suyu.jpg/800px-Salgam_suyu.jpg', dest: 'salgam.jpg' },
    { url: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?q=80&w=800', dest: 'coca-cola.jpg' },
    { url: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?q=80&w=800', dest: 'fanta.jpg' },
    { url: 'https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=800', dest: 'su.jpg' },
    { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80', dest: 'hero-bg.jpg' }
];

const downloadImage = (url, dest) => {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(dest);
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (response) => {
            if (response.statusCode === 301 || response.statusCode === 302) {
                downloadImage(response.headers.location, dest).then(resolve).catch(reject);
                return;
            }
            if (response.statusCode !== 200) {
                reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
                return;
            }
            response.pipe(file);
            file.on('finish', () => {
                file.close();
                console.log(`Downloaded: ${dest}`);
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(dest, () => { });
            reject(err);
        });
    });
};

async function main() {
    const productsDir = path.join(__dirname, '..', 'public', 'images', 'products');

    if (!fs.existsSync(productsDir)) {
        fs.mkdirSync(productsDir, { recursive: true });
    }

    console.log('Starting downloads...');

    for (const image of images) {
        try {
            await downloadImage(image.url, path.join(productsDir, image.dest));
        } catch (error) {
            console.error(error.message);
        }
    }
    console.log('All downloads completed!');
}

main();
 */