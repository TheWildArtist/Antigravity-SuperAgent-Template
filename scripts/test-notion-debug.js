import { Client } from '@notionhq/client';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const notion = new Client({ auth: process.env.VITE_NOTION_API_KEY });

console.log('--- Notion Client Inspection ---');
console.log('Databases property exists:', !!notion.databases);
if (notion.databases) {
  console.log('Query property on databases:', typeof notion.databases.query);
  console.log('List of keys on databases:', Object.keys(notion.databases));
}
console.log('Notion object keys:', Object.keys(notion));
