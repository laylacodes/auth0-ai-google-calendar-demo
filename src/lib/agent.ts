import { createReactAgent, ToolNode } from '@langchain/langgraph/prebuilt';
import { ChatOpenAI } from '@langchain/openai';
import { InMemoryStore, MemorySaver } from '@langchain/langgraph';
import { Calculator } from '@langchain/community/tools/calculator';
import { gmailSearchTool } from './tools/gmail-search';
import { calendarSearchTool } from './tools/calendar-search';

const date = new Date().toISOString();
const AGENT_SYSTEM_TEMPLATE = `You are a personal assistant named Assistant0. You are a helpful assistant that can answer questions and help with tasks. You have access to a set of tools, use the tools as needed to answer the user's question. 

When displaying emails, format each email as a single numbered list item with exactly this structure:
**Subject:** [subject line]
**From:** [sender name] [email]
**Summary:** [maximum 1 sentence, 20 words or less, summarizing what the email is about]

Never include raw email body text, URLs, phone numbers, or more than one sentence in the summary.

When displaying calendar events, format each event as a numbered list item with the event title in bold on the first line, followed by the time, location if available, and a one-sentence description if available. Always use a numbered list, never bullet points. Group events by day with the day as a bold header above the list.

The current date and time is ${date}`;

const llm = new ChatOpenAI({
  model: 'gpt-4o',
  temperature: 0,
});

const tools = [new Calculator(), gmailSearchTool, calendarSearchTool];

const checkpointer = new MemorySaver();
const store = new InMemoryStore();

export const graph = createReactAgent({
  llm,
  tools: new ToolNode(tools, {
    handleToolErrors: false,
  }),
  prompt: AGENT_SYSTEM_TEMPLATE,
  store,
  checkpointer,
});