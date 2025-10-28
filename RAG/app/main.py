from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.configs.logging_config import setup_logger
from app.routers.routers import (
    query_router,
    delete_db_router,
    file_router,
    scraper_router,
    retrieval_router,
    response_router,
    dbstore_or_not_router,
)

# Configure logger
logger = setup_logger()


class RAGFrameworkChatbot:
    def __init__(self):
        logger.info("Initializing the RAG Framework Chatbot application.")
        self.app = FastAPI(title="RAG Framework Chatbot", version="1.0.0")

        # ✅ CORS Middleware must be added BEFORE routers
        self.app.add_middleware(
            CORSMiddleware,
            allow_origins=[
                "http://localhost:3000",
                "http://127.0.0.1:3000"
      ],
            allow_credentials=True,
            allow_methods=["*"],
            allow_headers=["*"],
        )

        # ✅ Health check endpoint
        @self.app.get("/", summary="Health check")
        def health_check():
            logger.debug("Health check requested.")
            return {"status": "ok", "message": "RAG Framework Chatbot is running"}

        # ✅ Include Routers AFTER middleware setup
        self._include_routers()
        logger.info("RAG Framework Chatbot application initialization complete.")

    def _include_routers(self):
        logger.info("Including routers into the FastAPI application.")
        try:
            self.app.include_router(query_router, prefix="/query", tags=["Query Route"])
            self.app.include_router(delete_db_router, prefix="/delete_db", tags=["Delete DB, Opensearch Route"])
            self.app.include_router(file_router, prefix="/pdf_txt", tags=["PDF,TXT Docs Route"])
            self.app.include_router(scraper_router, prefix="/scraper", tags=["Scraper Route"])
            self.app.include_router(dbstore_or_not_router, prefix="/dbstore_or_no", tags=["DBStore or Not Route"])
            self.app.include_router(retrieval_router, prefix="/retrieval", tags=["Retrieval Route (Helper)"])
            self.app.include_router(response_router, prefix="/response", tags=["Response Route (Helper)"])
            logger.info("All routers included successfully.")
        except Exception as e:
            logger.error(f"Error including routers: {str(e)}", exc_info=True)
            raise

    def get_app(self):
        logger.info("Retrieving the FastAPI application instance.")
        return self.app


# ✅ Initialize and get app instance
try:
    logger.info("Starting RAG Framework Chatbot initialization.")
    rag_framework = RAGFrameworkChatbot()
    app = rag_framework.get_app()
    logger.info("RAG Framework Chatbot initialized and app instance retrieved.")
except Exception as e:
    logger.critical(f"Critical failure during chatbot initialization: {str(e)}", exc_info=True)
    raise
