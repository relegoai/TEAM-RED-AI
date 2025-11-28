from agents import function_tool
from typing import Dict, List, Any, Optional

class NmapCommander:
    """Generate nmap command suggestions based on scenarios"""

    @staticmethod
    @function_tool
    def suggest_nmap_commands(target: str, scenario: str, discovered_ports: List[int] = None) -> Dict[str, Any]:
        """
        Suggest appropriate nmap commands based on penetration testing scenario
        
        Args:
            target: Target IP or hostname
            scenario: Scenario type (initial, stealth, aggressive, service_scan)
            discovered_ports: List of open ports if known
            
        Returns:
            Dictionary with suggested nmap commands
        """
        suggestions = {
            "scenario": scenario,
            "target": target,
            "commands": [],
            "explanations": [],
            "next_steps": []
        }
        
        if scenario.lower() == "initial":
            suggestions["commands"] = [
                f"nmap -sV -sC -oA initial_scan {target}",
                f"nmap -p- -T4 -oA full_port_scan {target}",
                f"nmap -sU --top-ports 1000 {target}"
            ]
            suggestions["explanations"] = [
                "Initial scan with version detection and default scripts",
                "Full TCP port scan to find all open ports", 
                "UDP scan of common ports"
            ]
            suggestions["next_steps"] = [
                "Analyze discovered services",
                "Perform service-specific enumeration",
                "Research vulnerabilities for identified versions"
            ]
            
        elif scenario.lower() == "stealth":
            suggestions["commands"] = [
                f"nmap -sS -T2 -f {target}",
                f"nmap -sF -T1 {target}",
                f"nmap -sN -T2 --source-port 53 {target}"
            ]
            suggestions["explanations"] = [
                "SYN stealth scan with slow timing",
                "FIN scan to bypass simple firewalls",
                "NULL scan with source port spoofing"
            ]
            
        elif scenario.lower() == "aggressive":
            suggestions["commands"] = [
                f"nmap -A -T4 -p- {target}",
                f"nmap -sV -sC --script vuln {target}",
                f"nmap -O -sV --traceroute {target}"
            ]
            suggestions["explanations"] = [
                "Aggressive scan with OS detection and scripts",
                "Vulnerability scanning with NSE scripts",
                "OS fingerprinting with traceroute"
            ]
            
        elif scenario.lower() == "service_scan" and discovered_ports:
            port_list = ",".join(map(str, discovered_ports))
            suggestions["commands"] = [
                f"nmap -sV -sC -p {port_list} {target}",
                f"nmap --script *enum* -p {port_list} {target}",
                f"nmap --script vuln -p {port_list} {target}"
            ]
            suggestions["explanations"] = [
                "Detailed service version detection on specific ports",
                "Enumeration scripts for discovered services",
                "Vulnerability detection scripts"
            ]
        
        return suggestions

class WebTestCommander:
    """Generate web application testing command suggestions"""

    @staticmethod
    @function_tool
    def suggest_web_commands(url: str, test_type: str, discovered_paths: List[str] = None) -> Dict[str, Any]:
        """
        Suggest web application testing commands
        
        Args:
            url: Target URL
            test_type: Type of testing (directory, vulnerability, technology)
            discovered_paths: Previously discovered paths
            
        Returns:
            Dictionary with suggested commands
        """
        suggestions = {
            "url": url,
            "test_type": test_type,
            "commands": [],
            "explanations": [],
            "wordlists": [],
            "next_steps": []
        }
        
        if test_type.lower() == "directory":
            suggestions["commands"] = [
                f"gobuster dir -u {url} -w /usr/share/wordlists/dirb/common.txt -x php,html,txt,asp,aspx,jsp",
                f"ffuf -w /usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt -u {url}/FUZZ",
                f"dirb {url} /usr/share/wordlists/dirb/common.txt -X .php,.html,.txt"
            ]
            suggestions["explanations"] = [
                "Directory bruteforcing with common extensions",
                "Fast fuzzing with medium wordlist",
                "Traditional dirb scanning with extensions"
            ]
            suggestions["wordlists"] = [
                "/usr/share/wordlists/dirb/common.txt",
                "/usr/share/wordlists/dirbuster/directory-list-2.3-medium.txt",
                "/usr/share/wordlists/SecLists/Discovery/Web-Content/raft-medium-directories.txt"
            ]
            
        elif test_type.lower() == "vulnerability":
            suggestions["commands"] = [
                f"nikto -h {url} -C all",
                f"whatweb -v {url}",
                f"nmap -p 80,443 --script http-vuln* {url.replace('http://', '').replace('https://', '')}"
            ]
            suggestions["explanations"] = [
                "Comprehensive web vulnerability scanning",
                "Technology fingerprinting and analysis", 
                "HTTP vulnerability scripts with nmap"
            ]
            
        elif test_type.lower() == "parameter":
            suggestions["commands"] = [
                f"ffuf -w /usr/share/wordlists/SecLists/Discovery/Web-Content/burp-parameter-names.txt -u {url}?FUZZ=test",
                f"wfuzz -w /usr/share/wordlists/SecLists/Discovery/Web-Content/common.txt {url}?FUZZ=test",
                f"paramspider -d {url.replace('http://', '').replace('https://', '')}"
            ]
            suggestions["explanations"] = [
                "Parameter fuzzing with common names",
                "Parameter discovery with wfuzz",
                "Parameter extraction from web archives"
            ]
        
        # Add specific suggestions based on discovered paths
        if discovered_paths:
            for path in discovered_paths:
                if "admin" in path.lower():
                    suggestions["next_steps"].append(f"Test default credentials on {path}")
                elif any(ext in path.lower() for ext in ['.php', '.asp', '.jsp']):
                    suggestions["next_steps"].append(f"Test for code injection in {path}")
        
        return suggestions

class PrivescCommander:
    """Generate privilege escalation command suggestions"""

    @staticmethod
    @function_tool
    def suggest_privesc_commands(os_type: str, current_user: str = None, discovered_info: str = None) -> Dict[str, Any]:
        """
        Suggest privilege escalation enumeration commands
        
        Args:
            os_type: Operating system type (linux, windows)
            current_user: Current user context
            discovered_info: Previously discovered system information
            
        Returns:
            Dictionary with privilege escalation commands
        """
        suggestions = {
            "os_type": os_type,
            "current_user": current_user,
            "enumeration_commands": [],
            "automated_tools": [],
            "manual_checks": [],
            "escalation_techniques": []
        }
        
        if os_type.lower() == "linux":
            suggestions["enumeration_commands"] = [
                "id",
                "uname -a",
                "cat /etc/passwd",
                "cat /etc/group", 
                "sudo -l",
                "find / -perm -4000 -type f 2>/dev/null",
                "find / -perm -2000 -type f 2>/dev/null",
                "find / -writable -type d 2>/dev/null",
                "crontab -l",
                "cat /etc/crontab",
                "ps aux"
            ]
            
            suggestions["automated_tools"] = [
                {
                    "tool": "LinPEAS",
                    "download": "curl -L https://github.com/carlospolop/PEASS-ng/releases/latest/download/linpeas.sh | sh",
                    "description": "Comprehensive Linux privilege escalation enumeration"
                },
                {
                    "tool": "LinEnum", 
                    "download": "wget https://raw.githubusercontent.com/rebootuser/LinEnum/master/LinEnum.sh",
                    "description": "Basic Linux enumeration script"
                }
            ]
            
            suggestions["escalation_techniques"] = [
                "SUID binary exploitation",
                "Sudo misconfigurations", 
                "Cron job hijacking",
                "Kernel exploits",
                "Capabilities abuse",
                "Docker escape (if applicable)"
            ]
            
        elif os_type.lower() == "windows":
            suggestions["enumeration_commands"] = [
                "whoami /all",
                "systeminfo",
                "net users",
                "net localgroup administrators",
                "wmic qfe list",
                "tasklist /svc",
                "sc query",
                "reg query HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows\\Installer\\AlwaysInstallElevated",
                "dir /s *pass* == *cred* == *vnc* == *.config*"
            ]
            
            suggestions["automated_tools"] = [
                {
                    "tool": "WinPEAS",
                    "download": "https://github.com/carlospolop/PEASS-ng/releases/latest/download/winPEAS.exe",
                    "description": "Windows privilege escalation enumeration"
                },
                {
                    "tool": "PowerUp",
                    "download": "https://raw.githubusercontent.com/PowerShellMafia/PowerSploit/master/Privesc/PowerUp.ps1",
                    "description": "PowerShell privilege escalation framework"
                }
            ]
            
            suggestions["escalation_techniques"] = [
                "Service permissions abuse",
                "Registry autoruns",
                "Unquoted service paths",
                "AlwaysInstallElevated",
                "Token impersonation",
                "Kernel exploits"
            ]
        
        return suggestions