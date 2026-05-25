import { create } from 'ipfs-http-client';
import fs from 'fs';
import dotenv from 'dotenv';

dotenv.config();

const projectId = process.env.INFURA_PROJECT_ID;
const projectSecret = process.env.INFURA_PROJECT_SECRET;

const auth =
  'Basic ' + Buffer.from(projectId + ':' + projectSecret).toString('base64');

const client = create({
  url: `https://ipfs.infura.io:5001`,
  headers: { 
    authorization: auth 
  },
});

const uploadFile = async () => {
  try {
    const file = fs.readFileSync('sample.txt');
    console.log('Uploading file to Infura IPFS...');
    
    const result = await client.add(file);
    console.log("✅ CID:", result.cid.toString());
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
};

uploadFile();
