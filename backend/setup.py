from setuptools import setup, find_packages

setup(
    name="team-red-ai",
    version="1.0.0",
    packages=find_packages(),
    install_requires=[
        "openai-agents-python>=0.1.0",
        "openai>=1.0.0", 
        "pydantic>=2.0.0",
        "python-dotenv>=1.0.0",
        "typing-extensions>=4.0.0",
    ],
    extras_require={
        "dev": [
            "pytest>=7.0.0",
            "pytest-asyncio>=0.21.0",
        ]
    },
    python_requires=">=3.8",
)