import https from 'https';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const images = {
  'hero.jpg': 'https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop',
  'model-sedan.jpg': 'https://images.unsplash.com/photo-1555215695-3004980adade?q=80&w=1000&auto=format&fit=crop',
  'model-suv.jpg': 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1000&auto=format&fit=crop',
  'model-gt.jpg': 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?q=80&w=1000&auto=format&fit=crop',
  'innovation.jpg': 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2000&auto=format&fit=crop',
  'interior.jpg': 'https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=1000&auto=format&fit=crop',
  'showroom.jpg': 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800&auto=format&fit=crop',
  'testdrive.jpg': 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop',
  'configurator.jpg': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
  'concierge.jpg': 'https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=800&auto=format&fit=crop',
  'cta-bg.jpg': 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=2000&auto=format&fit=crop',
};

const dir = path.join(__dirname, '..', 'public', 'images', 'cars');

// Create directory if it doesn't exist
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
  console.log('Created directory:', dir);
}

let completed = 0;
const total = Object.keys(images).length;

Object.entries(images).forEach(([filename, url]) => {
  const filepath = path.join(dir, filename);
  
  // Skip if already exists
  if (fs.existsSync(filepath)) {
    console.log(`Already exists: ${filename}`);
    completed++;
    if (completed === total) console.log('\nAll downloads complete!');
    return;
  }

  const file = fs.createWriteStream(filepath);
  
  https.get(url, (response) => {
    if (response.statusCode !== 200) {
      console.error(`Failed to download ${filename}: Status ${response.statusCode}`);
      file.close();
      fs.unlinkSync(filepath);
      completed++;
      return;
    }
    
    response.pipe(file);
    
    file.on('finish', () => {
      file.close();
      console.log(`✓ Downloaded: ${filename}`);
      completed++;
      if (completed === total) console.log('\nAll downloads complete!');
    });
  }).on('error', (err) => {
    console.error(`✗ Error downloading ${filename}:`, err.message);
    file.close();
    if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
    completed++;
  });
});