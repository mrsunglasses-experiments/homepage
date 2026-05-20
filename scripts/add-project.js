import fs from 'fs';
import path from 'path';
import { input } from '@inquirer/prompts';

const PROJECTS_FILE = path.join(process.cwd(), 'src/data/projects.json');

async function main() {
  console.log('--- Add New Project to Mr-Sunglasses Experiments ---');

  const title = await input({ message: 'Project Title:' });
  const description = await input({ message: 'Short Description:' });
  const link = await input({ message: 'Project URL/Link:' });
  const tagsInput = await input({ message: 'Tags (comma-separated, e.g., GenAI, LLM):' });

  const tags = tagsInput.split(',').map(tag => tag.trim()).filter(tag => tag !== '');

  const newProject = {
    id: Date.now().toString(),
    title,
    description,
    link,
    tags,
    date: new Date().toISOString().split('T')[0]
  };

  try {
    const data = fs.readFileSync(PROJECTS_FILE, 'utf8');
    const projects = JSON.parse(data);
    projects.push(newProject);
    fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2));
    console.log('\n✔ Project added successfully!');
  } catch (error) {
    console.error('Error updating projects.json:', error);
  }
}

main().catch(console.error);
