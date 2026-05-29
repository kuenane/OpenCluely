require('dotenv').config();
const llmService = require('../src/services/llm.service');

async function main() {
  console.log('Testing LLM Connection...');
  try {
    const result = await llmService.testConnection();
    console.log('LLM Connection Result:', JSON.stringify(result, null, 2));
    if (result.success) {
      console.log('LLM test PASSED');
    } else {
      console.log('LLM test FAILED');
      process.exit(1);
    }
  } catch (error) {
    console.error('LLM test error:', error);
    process.exit(1);
  }
}

main();
