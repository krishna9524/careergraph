import logging
from typing import Any, Dict, List, Optional
from neo4j import GraphDatabase, Driver, Session
from backend.app.core.config import settings

logger = logging.getLogger(__name__)

class DatabaseManager:
    _instance: Optional["DatabaseManager"] = None
    _driver: Optional[Driver] = None

    def __new__(cls):
        if cls._instance is None:
            cls._instance = super(DatabaseManager, cls).__new__(cls)
        return cls._instance

    def connect(self) -> None:
        if not self._driver:
            try:
                self._driver = GraphDatabase.driver(
                    settings.COGNODB_URI,
                    auth=(settings.COGNODB_USERNAME, settings.COGNODB_PASSWORD),
                    max_connection_lifetime=3600,
                    max_connection_pool_size=50,
                    connection_acquisition_timeout=60.0
                )
                self.verify_connectivity()
                logger.info("Successfully established connection to CognoDB.")
            except Exception as e:
                logger.error(f"Failed to connect to CognoDB: {str(e)}")
                raise e

    def verify_connectivity(self) -> bool:
        if not self._driver:
            return False
        try:
            self._driver.verify_connectivity()
            return True
        except Exception as e:
            logger.error(f"CognoDB connectivity check failed: {str(e)}")
            return False

    def close(self) -> None:
        if self._driver:
            self._driver.close()
            self._driver = None
            logger.info("CognoDB connection pool closed.")

    def execute_read(self, query: str, parameters: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        if not self._driver:
            self.connect()
        
        parameters = parameters or {}
        with self._driver.session() as session:
            result = session.read_transaction(lambda tx: tx.run(query, parameters).data())
            return result

    def execute_write(self, query: str, parameters: Optional[Dict[str, Any]] = None) -> List[Dict[str, Any]]:
        if not self._driver:
            self.connect()
            
        parameters = parameters or {}
        with self._driver.session() as session:
            result = session.write_transaction(lambda tx: tx.run(query, parameters).data())
            return result

db = DatabaseManager()