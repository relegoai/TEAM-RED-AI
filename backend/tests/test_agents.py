import sys
import os
import pytest

import sys
import os
import pytest

# Add src directory to path so we can import from red_agents
project_root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(project_root, 'src'))

# Now import after path is set
from red_agents.triage_agent import triage_agent
from red_agents.enumeration_agent import enumeration_agent


class TestAgents:
    """Test suite for TEAM-RED-AI agents"""
    
    @pytest.mark.asyncio
    async def test_triage_agent_initialization(self):
        """Test that triage agent initializes correctly"""
        assert triage_agent.name == "Red Team Triage Agent"
        assert len(triage_agent.handoffs) == 4
    
    @pytest.mark.asyncio
    async def test_enumeration_agent_initialization(self):
        """Test that enumeration agent initializes correctly"""
        assert enumeration_agent.name == "Enumeration Specialist"
        assert enumeration_agent.output_type is not None

    @pytest.mark.asyncio
    async def test_triage_routing_logic(self):
        """Test basic triage agent routing"""
        # This would require actual API calls in a real test
        # For now, just test agent structure
        assert hasattr(triage_agent, 'instructions')
        assert hasattr(triage_agent, 'handoffs')


if __name__ == "__main__":
    pytest.main([__file__])