from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from datetime import datetime
from enum import Enum

class FindingSeverity(str, Enum):
    CRITICAL = "critical"
    HIGH = "high" 
    MEDIUM = "medium"
    LOW = "low"
    INFO = "info"

class Finding(BaseModel):
    title: str
    severity: FindingSeverity
    description: str
    impact: str
    remediation: str
    cve_references: List[str] = []
    proof_of_concept: Optional[str] = None

class PentestReport(BaseModel):
    target: str
    timestamp: datetime
    executive_summary: str
    methodology_used: List[str] = []
    findings: List[Finding] = []
    compromised_systems: List[str] = []
    privilege_escalation_achieved: bool = False
    recommendations: List[str] = []
    tools_used: List[str] = []