"""
SQLite database module for conversation storage
"""
import sqlite3
import json
from datetime import datetime
from pathlib import Path
from typing import List, Dict, Optional
from contextlib import contextmanager


# Database file location
DB_PATH = Path(__file__).parent.parent / "conversations.db"


@contextmanager
def get_db_connection():
    """Context manager for database connections"""
    conn = sqlite3.connect(str(DB_PATH))
    conn.row_factory = sqlite3.Row  # Access columns by name
    try:
        yield conn
        conn.commit()
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def init_database():
    """Initialize the database with required tables"""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        
        # Create conversations table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS conversations (
                id TEXT PRIMARY KEY,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                title TEXT
            )
        ''')
        
        # Create messages table
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                conversation_id TEXT NOT NULL,
                role TEXT NOT NULL,
                content TEXT NOT NULL,
                timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                agent_name TEXT,
                FOREIGN KEY (conversation_id) REFERENCES conversations (id)
            )
        ''')
        
        # Create indexes for faster queries
        cursor.execute('''
            CREATE INDEX IF NOT EXISTS idx_messages_conversation 
            ON messages(conversation_id)
        ''')
        
        cursor.execute('''
            CREATE INDEX IF NOT EXISTS idx_conversations_updated 
            ON conversations(updated_at DESC)
        ''')
        
        print("✅ Database initialized successfully")


def create_conversation(conversation_id: str, title: Optional[str] = None) -> None:
    """Create a new conversation"""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        cursor.execute(
            'INSERT INTO conversations (id, title) VALUES (?, ?)',
            (conversation_id, title or 'New Conversation')
        )


def add_message(
    conversation_id: str,
    role: str,
    content: str,
    agent_name: Optional[str] = None
) -> None:
    """Add a message to a conversation"""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        
        # Ensure conversation exists
        cursor.execute('SELECT id FROM conversations WHERE id = ?', (conversation_id,))
        if not cursor.fetchone():
            create_conversation(conversation_id)
        
        # Add message
        cursor.execute('''
            INSERT INTO messages (conversation_id, role, content, agent_name)
            VALUES (?, ?, ?, ?)
        ''', (conversation_id, role, content, agent_name))
        
        # Update conversation timestamp
        cursor.execute('''
            UPDATE conversations 
            SET updated_at = CURRENT_TIMESTAMP 
            WHERE id = ?
        ''', (conversation_id,))
        
        # Auto-generate title from first user message
        cursor.execute('''
            SELECT title FROM conversations WHERE id = ?
        ''', (conversation_id,))
        current_title = cursor.fetchone()['title']
        
        if current_title == 'New Conversation' and role == 'user':
            # Use first 50 chars of message as title
            title = content[:50] + ('...' if len(content) > 50 else '')
            cursor.execute('''
                UPDATE conversations 
                SET title = ? 
                WHERE id = ?
            ''', (title, conversation_id))


def get_conversation(conversation_id: str) -> Optional[Dict]:
    """Get a full conversation with all messages"""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        
        # Get conversation metadata
        cursor.execute('''
            SELECT id, title, created_at, updated_at 
            FROM conversations 
            WHERE id = ?
        ''', (conversation_id,))
        
        conv = cursor.fetchone()
        if not conv:
            return None
        
        # Get all messages
        cursor.execute('''
            SELECT role, content, timestamp, agent_name
            FROM messages 
            WHERE conversation_id = ?
            ORDER BY timestamp ASC
        ''', (conversation_id,))
        
        messages = [dict(msg) for msg in cursor.fetchall()]
        
        return {
            'id': conv['id'],
            'title': conv['title'],
            'created_at': conv['created_at'],
            'updated_at': conv['updated_at'],
            'messages': messages
        }


def list_conversations(limit: int = 50) -> List[Dict]:
    """List all conversations with metadata"""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT 
                c.id,
                c.title,
                c.updated_at,
                COUNT(m.id) as message_count
            FROM conversations c
            LEFT JOIN messages m ON c.id = m.conversation_id
            GROUP BY c.id
            ORDER BY c.updated_at DESC
            LIMIT ?
        ''', (limit,))
        
        return [dict(row) for row in cursor.fetchall()]


def delete_conversation(conversation_id: str) -> bool:
    """Delete a conversation and all its messages"""
    with get_db_connection() as conn:
        cursor = conn.cursor()
        
        # Delete messages first (foreign key constraint)
        cursor.execute('DELETE FROM messages WHERE conversation_id = ?', (conversation_id,))
        
        # Delete conversation
        cursor.execute('DELETE FROM conversations WHERE id = ?', (conversation_id,))
        
        return cursor.rowcount > 0


# Initialize database on module import
init_database()
