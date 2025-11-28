#!/usr/bin/env python3
"""
TEAM-RED-AI: Advanced Penetration Testing Guidance Assistant
Simple, clean entry point that stays aligned with OpenAI Agents SDK
"""
#!/usr/bin/env python3
"""
TEAM-RED-AI: Advanced Penetration Testing Guidance Assistant
Following OpenAI Agents SDK documentation exactly
"""
import asyncio
import sys
from pathlib import Path

# Add src to path for our local modules FIRST
sys.path.insert(0, str(Path(__file__).parent / "src"))

# Load environment variables if available
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass  # python-dotenv is optional

# Now import everything after path is set
try:
    from agents import Runner  # OpenAI Agents package
    from red_agents.triage_agent import triage_agent  # Our local agent
except ImportError as e:
    print(f"❌ Import Error: {e}")
    print("Make sure openai-agents is installed: pip install openai-agents")
    sys.exit(1)


class TeamRedAI:
    """Simple TEAM-RED-AI Application"""
    
    def __init__(self):
        self.agent = triage_agent
        print("🔴 TEAM-RED-AI initialized successfully")
    
    async def get_guidance(self, user_input: str):
        """Get penetration testing guidance"""
        try:
            # Use Runner.run() exactly as shown in documentation
            result = await Runner.run(triage_agent, user_input)
            return result.final_output
        except Exception as e:
            return f"Error: {str(e)}"
    
    async def interactive_mode(self):
        """Interactive mode"""
        print("🔴 TEAM-RED-AI: Advanced Penetration Testing Guidance Assistant")
        print("=" * 60)
        print("Type 'quit' to exit, 'help' for commands")
        print()
        
        while True:
            try:
                user_input = input("TEAM-RED-AI> ").strip()
                
                if user_input.lower() in ['quit', 'exit']:
                    print("Goodbye! Stay ethical! 🛡️")
                    break
                    
                elif user_input.lower() == 'help':
                    print("""
🔴 TEAM-RED-AI Help:
- Ask for methodology guidance
- Paste scan outputs for analysis
- Get exploitation advice
- CTF and pentesting help

Examples:
- "I need help with enumeration on 10.10.10.100"
- "Here's my nmap output: [paste scan]"
- "How do I approach Windows privilege escalation?"
                    """)
                    continue
                    
                elif not user_input:
                    continue
                
                print("\n🤖 Processing...")
                result = await self.get_guidance(user_input)
                print(f"\n📋 Response:\n{result}\n")
                
            except KeyboardInterrupt:
                print("\nGoodbye! Stay ethical! 🛡️")
                break
            except Exception as e:
                print(f"\n❌ Error: {str(e)}\n")


async def main():
    """Main entry point"""
    app = TeamRedAI()
    await app.interactive_mode()


if __name__ == "__main__":
    asyncio.run(main())
