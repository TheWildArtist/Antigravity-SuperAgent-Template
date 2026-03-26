import { Client } from '@notionhq/client';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const notion = new Client({ auth: process.env.VITE_NOTION_API_KEY });
const databaseId = '2fb104a7-6a54-80c9-a53e-cdf141380497';

async function fetchNotionTasks() {
  try {
    console.log('📡 Fetching Notion Tasks from Inbox...');
    const response = await notion.dataSources.query({
      data_source_id: databaseId,
      filter: {
        property: 'Status',
        status: {
          does_not_equal: 'Done'
        }
      },
      sorts: [
        {
          property: 'Priority',
          direction: 'descending'
        }
      ]
    });

    console.log(`✅ Success! Found ${response.results.length} active tasks.`);
    response.results.forEach((page, index) => {
      const title = page.properties.Name?.title[0]?.plain_text || 'Untitled';
      const status = page.properties.Status?.status?.name || 'No Status';
      const atomicStep = page.properties['Atomic Next Step']?.rich_text[0]?.plain_text || 'None';
      console.log(`${index + 1}. [${status}] ${title} - Next: ${atomicStep}`);
    });
  } catch (error) {
    console.error('❌ Error fetching Notion tasks:', error.message);
  }
}

fetchNotionTasks();
