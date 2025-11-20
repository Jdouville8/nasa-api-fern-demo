import { NasaApiClient } from './sdks/typescript/Client.ts';
import dotenv from 'dotenv';

dotenv.config();

const NASA_API_KEY = process.env.NASA_API_KEY || '';

async function main(): Promise<void> {
  const client = new NasaApiClient({});

  try {
    const data = await client.getApod({
      api_key: NASA_API_KEY,
      date: '2024-11-19'
    });

    console.log('✅ Success!');
    console.log('─────────────────────────────────────');
    console.log('Title:', data.title);
    console.log('Date:', data.date);
    console.log('Media Type:', data.media_type);
    console.log('Image URL:', data.url);
    if (data.hdurl) {
      console.log('HD URL:', data.hdurl);
    }
    if (data.copyright) {
      console.log('Copyright:', data.copyright);
    }
    console.log('─────────────────────────────────────');
    console.log('\nExplanation:');
    console.log(data.explanation);

  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error('❌ Error:', error.message);
    } else {
      console.error('❌ Unknown error occurred');
    }
  }
}

main();
