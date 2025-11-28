#!/usr/bin/env python3
"""
FastAPI server for TEAM-RED-AI
Provides REST API for the Next.js frontend
"""
import asyncio
import sys
import os
from pathlib import Path
from typing import Optional
from datetime import datetime

# Add src to path for our local modules
sys.path.insert(0, str(Path(__file__).parent / "src"))

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from openai import OpenAI

# Load environment variables
try:
    from dotenv import load_dotenv
    load_dotenv()
except ImportError:
    pass

# Initialize OpenAI client for vision
openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Import database module
from database import (
    add_message,
    get_conversation as db_get_conversation,
    list_conversations as db_list_conversations
)

# Import OpenAI Agents
try:
    from agents import Runner
    from red_agents.triage_agent import triage_agent
    from red_agents.vision_agent import vision_agent, VISION_ANALYSIS_PROMPT
except ImportError as e:
    print(f"❌ Import Error: {e}")
    print("Make sure openai-agents is installed: pip install openai-agents")
    sys.exit(1)


# ===== Request/Response Models =====
class ChatMessage(BaseModel):
    role: str = Field(..., description="Message role: 'user' or 'assistant'")
    content: str = Field(..., description="Message content")
    timestamp: Optional[str] = Field(default=None, description="ISO timestamp")


class ImageData(BaseModel):
    base64: str = Field(..., description="Base64 encoded image data")
    mimeType: str = Field(..., description="Image MIME type (e.g., image/png)")


class ChatRequest(BaseModel):
    message: str = Field(..., description="User message")
    conversation_id: Optional[str] = Field(default=None, description="Optional conversation ID")
    images: Optional[list[ImageData]] = Field(default=None, description="Optional images for vision analysis")


class ChatResponse(BaseModel):
    message: str = Field(..., description="Assistant response")
    conversation_id: str = Field(..., description="Conversation ID")
    timestamp: str = Field(..., description="ISO timestamp")
    agent_name: Optional[str] = Field(default=None, description="Which agent handled this")


class HealthResponse(BaseModel):
    status: str
    message: str
    timestamp: str


# ===== FastAPI Application =====
app = FastAPI(
    title="TEAM-RED-AI API",
    description="Advanced AI-Powered Penetration Testing Guidance Assistant",
    version="1.0.0"
)

# Configure CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",  # Next.js dev server
        "http://localhost:3001",  # Alternative port
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ===== API Endpoints =====
@app.get("/", response_model=HealthResponse)
async def root():
    """Health check endpoint"""
    return HealthResponse(
        status="healthy",
        message="TEAM-RED-AI API is running",
        timestamp=datetime.utcnow().isoformat()
    )


@app.get("/health", response_model=HealthResponse)
async def health():
    """Detailed health check"""
    return HealthResponse(
        status="healthy",
        message="All systems operational",
        timestamp=datetime.utcnow().isoformat()
    )


@app.post("/api/chat", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """
    Main chat endpoint - processes user messages and returns AI guidance
    Supports vision analysis when images are included
    """
    try:
        # Generate conversation ID if not provided
        conversation_id = request.conversation_id or f"conv_{int(datetime.utcnow().timestamp() * 1000)}"
        
        # Store user message in database
        add_message(
            conversation_id=conversation_id,
            role="user",
            content=request.message
        )
        
        # Check if we have images - use vision model with expert analysis
        if request.images and len(request.images) > 0:
            print(f"🔴 Processing message with {len(request.images)} image(s): {request.message[:100]}...")
            
            # Build vision message content with expert system prompt
            vision_messages = [
                {
                    "role": "system",
                    "content": VISION_ANALYSIS_PROMPT
                },
                {
                    "role": "user",
                    "content": []
                }
            ]
            
            # Add user's text message
            vision_messages[1]["content"].append({
                "type": "text",
                "text": f"Analyze these screenshots from my penetration test and provide expert guidance.\n\nMy question/context: {request.message}"
            })
            
            # Add images
            for img in request.images:
                vision_messages[1]["content"].append({
                    "type": "image_url",
                    "image_url": {
                        "url": f"data:{img.mimeType};base64,{img.base64}",
                        "detail": "high"
                    }
                })
            
            # Call OpenAI vision API with expert system prompt
            vision_response = openai_client.chat.completions.create(
                model="gpt-4o",  # GPT-4o has vision capabilities
                messages=vision_messages,
                max_tokens=4096,
                temperature=0.7  # Slightly creative for better recommendations
            )
            
            response_text = vision_response.choices[0].message.content
            agent_name = "Vision Analyst"
            
        else:
            # No images - use regular agent flow
            print(f"🔴 Processing message: {request.message[:100]}...")
            result = await Runner.run(triage_agent, request.message)
            
            # Extract response - handle both string and Pydantic model outputs
            final_output = result.final_output if hasattr(result, 'final_output') else result
            
            # Convert Pydantic models to JSON string for storage
            if hasattr(final_output, 'model_dump_json'):
                response_text = final_output.model_dump_json(indent=2)
            elif hasattr(final_output, 'json'):
                response_text = final_output.json(indent=2)
            else:
                response_text = str(final_output)
                
            agent_name = result.agent.name if hasattr(result, 'agent') and hasattr(result.agent, 'name') else "Triage Agent"
        
        # Store assistant message in database
        add_message(
            conversation_id=conversation_id,
            role="assistant",
            content=response_text,
            agent_name=agent_name
        )
        
        print(f"✅ Response generated by: {agent_name}")
        
        return ChatResponse(
            message=response_text,
            conversation_id=conversation_id,
            timestamp=datetime.utcnow().isoformat(),
            agent_name=agent_name
        )
        
    except Exception as e:
        print(f"❌ Error processing chat: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing message: {str(e)}")


@app.get("/api/conversations/{conversation_id}")
async def get_conversation_endpoint(conversation_id: str):
    """
    Retrieve a conversation history by ID
    """
    conversation = db_get_conversation(conversation_id)
    if not conversation:
        raise HTTPException(status_code=404, detail="Conversation not found")
    
    return conversation


@app.get("/api/conversations")
async def list_conversations_endpoint():
    """
    List all conversations with metadata
    """
    conversations_list = db_list_conversations()
    return {"conversations": conversations_list}


# ===== Server Startup =====
if __name__ == "__main__":
    import uvicorn
    
    print("🔴 Starting TEAM-RED-AI API Server...")
    print("📡 Server will be available at: http://localhost:8000")
    print("📚 API docs at: http://localhost:8000/docs")
    print("=" * 60)
    
    uvicorn.run(
        "api_server:app",
        host="0.0.0.0",
        port=8000,
        reload=True,  # Auto-reload on code changes
        log_level="info"
    )
