from agents import function_tool
import re
import json
from typing import Dict, List, Any, Optional, Tuple
from models.target_schema import ServiceInfo, TargetInfo, TargetType, VulnerabilityInfo

class OutputAnalyzer:
    """Analyze penetration testing tool outputs and provide insights"""

    @staticmethod
    @function_tool
    def analyze_nmap_output(nmap_output: str) -> Dict[str, Any]:
        """
        Analyze nmap scan output and extract structured information
        
        Args:
            nmap_output: Raw nmap output text
            
        Returns:
            Dictionary with analyzed results and next steps
        """
        analysis = {
            "services_discovered": [],
            "potential_vulnerabilities": [],
            "next_steps": [],
            "high_priority_services": [],
            "attack_vectors": []
        }
        
        lines = nmap_output.split('\n')
        
        # Extract services
        for line in lines:
            # Match port lines: "22/tcp open ssh OpenSSH 7.6p1"
            port_match = re.search(r'(\d+)/(tcp|udp)\s+(open|filtered|closed)\s+(\S+)(?:\s+(.+))?', line)
            if port_match and port_match.group(3) == 'open':
                port, protocol, state, service, version = port_match.groups()
                
                service_info = {
                    "port": int(port),
                    "protocol": protocol,
                    "service": service,
                    "version": version or "unknown",
                    "line": line.strip()
                }
                analysis["services_discovered"].append(service_info)
                
                # Identify high-priority services
                high_priority = ["ssh", "http", "https", "ftp", "smb", "mysql", "mssql", "rdp", "vnc"]
                if service.lower() in high_priority:
                    analysis["high_priority_services"].append(service_info)
        
        # Generate next steps based on discovered services
        if analysis["services_discovered"]:
            analysis["next_steps"].extend([
                "Perform service-specific enumeration on discovered ports",
                "Check for default credentials on identified services",
                "Research CVEs for specific service versions"
            ])
            
            # Service-specific recommendations
            for service in analysis["services_discovered"]:
                if service["service"].lower() == "http" or service["service"].lower() == "https":
                    analysis["attack_vectors"].append({
                        "service": service["service"],
                        "port": service["port"],
                        "techniques": ["Directory bruteforcing", "Web vulnerability scanning", "Technology fingerprinting"]
                    })
                elif service["service"].lower() == "ssh":
                    analysis["attack_vectors"].append({
                        "service": "ssh",
                        "port": service["port"],
                        "techniques": ["Username enumeration", "Brute force attack", "Key-based authentication bypass"]
                    })
                elif service["service"].lower() in ["smb", "netbios-ssn"]:
                    analysis["attack_vectors"].append({
                        "service": "SMB",
                        "port": service["port"],
                        "techniques": ["Share enumeration", "Null session testing", "SMB version vulnerabilities"]
                    })
        
        return analysis

    @staticmethod
    @function_tool
    def analyze_gobuster_output(gobuster_output: str) -> Dict[str, Any]:
        """
        Analyze gobuster directory bruteforcing output
        
        Args:
            gobuster_output: Raw gobuster output
            
        Returns:
            Dictionary with discovered directories and recommendations
        """
        analysis = {
            "discovered_paths": [],
            "interesting_files": [],
            "admin_panels": [],
            "backup_files": [],
            "config_files": [],
            "next_steps": []
        }
        
        lines = gobuster_output.split('\n')
        
        for line in lines:
            # Match gobuster format: "/admin (Status: 200) [Size: 1234]"
            match = re.search(r'(\/[^\s]+)\s+\(Status:\s+(\d+)\)', line)
            if match:
                path, status = match.groups()
                
                path_info = {
                    "path": path,
                    "status_code": int(status),
                    "full_line": line.strip()
                }
                analysis["discovered_paths"].append(path_info)
                
                # Categorize interesting findings
                path_lower = path.lower()
                if any(admin in path_lower for admin in ['admin', 'manage', 'control', 'panel']):
                    analysis["admin_panels"].append(path_info)
                elif any(backup in path_lower for backup in ['backup', '.bak', '.old', '.save']):
                    analysis["backup_files"].append(path_info)
                elif any(config in path_lower for config in ['config', '.conf', 'settings']):
                    analysis["config_files"].append(path_info)
        
        # Generate recommendations
        if analysis["admin_panels"]:
            analysis["next_steps"].append("Test admin panels for default credentials")
        if analysis["backup_files"]:
            analysis["next_steps"].append("Download and analyze backup files for sensitive information")
        if analysis["config_files"]:
            analysis["next_steps"].append("Examine configuration files for credentials or misconfigurations")
        if analysis["discovered_paths"]:
            analysis["next_steps"].append("Perform deeper enumeration on discovered directories")
        
        return analysis

class VulnerabilityAnalyzer:
    """Analyze vulnerabilities and provide exploitation guidance"""

    @staticmethod
    @function_tool
    def analyze_service_vulnerabilities(service: str, version: str) -> Dict[str, Any]:
        """
        Analyze a service version for known vulnerabilities
        
        Args:
            service: Service name (e.g., "Apache", "OpenSSH")
            version: Version string
            
        Returns:
            Dictionary with vulnerability analysis
        """
        analysis = {
            "service": service,
            "version": version,
            "potential_cves": [],
            "exploitation_difficulty": "unknown",
            "recommended_actions": []
        }
        
        # Common vulnerable service patterns
        vulnerability_patterns = {
            "apache": {
                "2.4.49": ["CVE-2021-41773 - Path traversal", "CVE-2021-42013 - RCE"],
                "2.4.18": ["CVE-2017-15710", "CVE-2017-15715"],
                "2.2": ["Multiple CVEs - outdated version"]
            },
            "openssh": {
                "7.4": ["CVE-2018-15473 - Username enumeration"],
                "6.6": ["CVE-2016-0777", "CVE-2016-0778"],
                "5.3": ["CVE-2010-4478 - Multiple vulnerabilities"]
            },
            "vsftpd": {
                "2.3.4": ["CVE-2011-2523 - Backdoor command execution"],
                "3.0.2": ["CVE-2015-1419 - Denial of service"]
            }
        }
        
        service_lower = service.lower()
        for vuln_service, versions in vulnerability_patterns.items():
            if vuln_service in service_lower:
                for vuln_version, cves in versions.items():
                    if vuln_version in version:
                        analysis["potential_cves"].extend(cves)
                        analysis["exploitation_difficulty"] = "medium"
        
        # Generate recommendations based on findings
        if analysis["potential_cves"]:
            analysis["recommended_actions"].extend([
                f"Research specific CVEs for {service} {version}",
                "Check Exploit-DB for available exploits",
                "Test for proof-of-concept exploits",
                "Verify vulnerability exists before attempting exploitation"
            ])
        else:
            analysis["recommended_actions"].extend([
                f"Search CVE databases for {service} {version}",
                "Check for configuration weaknesses",
                "Test for default credentials",
                "Look for service-specific attack techniques"
            ])
        
        return analysis

class MethodologyGuide:
    """Provide systematic penetration testing methodology guidance"""

    @staticmethod
    @function_tool
    def get_enumeration_methodology(target_type: str, discovered_services: List[str] = None) -> Dict[str, Any]:
        """
        Provide systematic enumeration methodology based on target type
        
        Args:
            target_type: Type of target (linux, windows, web_app, network)
            discovered_services: List of discovered services
            
        Returns:
            Dictionary with enumeration methodology
        """
        methodology = {
            "target_type": target_type,
            "phases": [],
            "commands": [],
            "tools_needed": [],
            "service_specific_steps": []
        }
        
        if target_type.lower() == "linux":
            methodology["phases"] = [
                "1. Port Scanning",
                "2. Service Enumeration", 
                "3. Web Application Discovery (if applicable)",
                "4. SSH/FTP/SMB Enumeration",
                "5. Vulnerability Research"
            ]
            
            methodology["commands"] = [
                "nmap -sV -sC -oA nmap_initial <target>",
                "nmap -p- -T4 <target>  # Full port scan",
                "gobuster dir -u http://<target> -w /usr/share/wordlists/dirb/common.txt",
                "enum4linux <target>  # If SMB detected",
                "nikto -h http://<target>  # If web server detected"
            ]
            
        elif target_type.lower() == "windows":
            methodology["phases"] = [
                "1. Port Scanning",
                "2. SMB Enumeration",
                "3. RDP/WinRM Discovery",
                "4. Web Services Discovery",
                "5. Active Directory Enumeration (if domain)"
            ]
            
            methodology["commands"] = [
                "nmap -sV -sC --script smb-vuln* <target>",
                "smbmap -H <target>",
                "enum4linux -a <target>",
                "crackmapexec smb <target>",
                "nmap -p 88 <target>  # Check for Kerberos/AD"
            ]
        
        elif target_type.lower() == "web_app":
            methodology["phases"] = [
                "1. Technology Fingerprinting",
                "2. Directory/File Discovery", 
                "3. Parameter Discovery",
                "4. Vulnerability Scanning",
                "5. Manual Testing"
            ]
            
            methodology["commands"] = [
                "whatweb <target>",
                "gobuster dir -u <target> -w /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt",
                "nikto -h <target>",
                "ffuf -w /usr/share/wordlists/dirb/common.txt -u <target>/FUZZ",
                "burpsuite # For manual testing"
            ]
        
        # Add service-specific steps if services provided
        if discovered_services:
            for service in discovered_services:
                if service.lower() == "http":
                    methodology["service_specific_steps"].append({
                        "service": "HTTP",
                        "steps": [
                            "Directory bruteforcing",
                            "Technology fingerprinting",
                            "Vulnerability scanning",
                            "Manual parameter testing"
                        ]
                    })
                elif service.lower() == "ssh":
                    methodology["service_specific_steps"].append({
                        "service": "SSH",
                        "steps": [
                            "Banner grabbing for version",
                            "Username enumeration",
                            "Brute force (if necessary)",
                            "Key-based authentication testing"
                        ]
                    })
        
        return methodology