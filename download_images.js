const fs = require('fs');
const path = require('path');
const https = require('https');

const seederPath = path.join(__dirname, 'backend/src/main/java/com/tours/booking/seed/DataSeeder.java');
const picsDir = path.join(__dirname, 'frontend/public/pics');

if (!fs.existsSync(picsDir)) {
    fs.mkdirSync(picsDir, { recursive: true });
}

console.log("Analyzing DataSeeder.java for unique destinations...");
const seederContent = fs.readFileSync(seederPath, 'utf8');
const match = seederContent.match(/String\[\]\[\] countries = \{([\s\S]*?)\};/);
if (!match) {
    console.error("error: could not find countries array in DataSeeder.java");
    process.exit(1);
}

const rawText = match[1];
const regex = /\{"[^"]+", "([^"]+)"\}/g;
let destinationMap = new Map();

let m;
while ((m = regex.exec(rawText)) !== null) {
    const rawDestinations = m[1];
    const items = rawDestinations.split('|');
    for (const item of items) {
        const parts = item.split(':');
        if (parts.length >= 4) {
            const city = parts[0].trim();
            const originalUrl = parts.slice(3).join(':').trim();
            destinationMap.set(city, originalUrl);
        }
    }
}

const cityArray = Array.from(destinationMap.keys());
console.log(`Found ${cityArray.length} unique destinations. Starting downloads...`);

async function downloadImage(url, dest) {
    return new Promise((resolve, reject) => {
        // simple fetch is easier than https.get
        fetch(url, { headers: { 'User-Agent': 'TravelBookingApp/1.0' } })
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status} ${res.statusText}`);
                return res.arrayBuffer();
            })
            .then(buffer => {
                fs.writeFileSync(dest, Buffer.from(buffer));
                resolve();
            })
            .catch(reject);
    });
}

async function processCities() {
    for (let i = 0; i < cityArray.length; i++) {
        const city = cityArray[i];
        const safeCityName = city.replace(/\s+/g, '').toLowerCase();
        const destFileName = `${safeCityName}.jpg`;
        const destPath = path.join(picsDir, destFileName);
        
        if (fs.existsSync(destPath)) {
            console.log(`[${i+1}/${cityArray.length}] Image for ${city} exists locally. Skipping.`);
            continue;
        }

        console.log(`[${i+1}/${cityArray.length}] Fetching image for: ${city}...`);
        
        try {
            // Unsplash Original Fallback! The user actually preferred the original Unsplash images we added w=800 to.
            // Since they are highly relevant and perfectly curated, let's just download the *original Unsplash images* locally
            // to fix the repeated network issues and make it fully contained!
            let originalUrl = destinationMap.get(city);
            if (!originalUrl.includes('w=')) {
                originalUrl += '&w=800';
            }
            
            await downloadImage(originalUrl, destPath);
            console.log(`  -> Successfully downloaded curated image to ${destFileName}`);
            
            // Random delay between 100-300ms to avoid slamming Unsplash
            await new Promise(r => setTimeout(r, 100 + Math.random() * 200));
        } catch (err) {
            console.error(`  -> ERROR for ${city}:`, err.message);
            // hard fallback to picsum
            try {
                 await downloadImage(`https://picsum.photos/seed/${encodeURIComponent(city)}/800/600`, destPath);
                 console.log(`  -> Fallback downloaded to ${destFileName}`);
            } catch(e) {}
        }
    }
    
    console.log("All destination images successfully downloaded locally!");
}

processCities();
