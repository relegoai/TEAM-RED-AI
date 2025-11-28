from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from enum import Enum

class TargetType(str, Enum):
    LINUX = "linux"
    WINDOWS = "windows"
    WEB_APPLICATION = "web_app"
    NETWORK = "network"
    MOBILE = "mobile"
    UNKNOWN = "unknown"

class ServiceInfo(BaseModel):
    port: int
    protocol: str
    service: str
    version: Optional[str] = None
    banner: Optional[str] = None
    is_vulnerable: bool = False

class VulnerabilityInfo(BaseModel):
    cve_id: Optional[str] = None
    severity: str
    description: str
    service: str
    exploit_available: bool = False

class TargetInfo(BaseModel):
    ip_address: str
    hostname: Optional[str] = None
    target_type: TargetType = TargetType.UNKNOWN
    operating_system: Optional[str] = None
    open_ports: List[ServiceInfo] = []
    discovered_services: List[ServiceInfo] = []
    potential_vulnerabilities: List[VulnerabilityInfo] = []
    enumeration_complete: bool = False
    exploitation_attempted: bool = False
    compromised: bool = False
    privilege_escalated: bool = False
    notes: str = ""